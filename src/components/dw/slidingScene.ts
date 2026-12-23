// Three.js scene for the realistic sliding window (SlidingWindow3D.tsx).
// Loaded only in the browser, through a dynamic import, so the site's
// prerender never touches WebGL. Units are metres. The profile sizes come
// from the selected system's catalogue data: the outer frame is as deep as
// the track frame width and shows the track frame height on its face, and
// the meeting stiles show the interlock sightline. The view outside is
// MADIO's own terrace installation, photographed on site.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface SceneSpec {
  tracks: number; // 2 or 3; one sliding panel per track
  frameDepthMm: number; // track frame width
  frameFaceMm: number; // track frame height
  interlockMm: number; // interlock sightline
  glassMm: number; // glass thickness used for the drawing
  openingHeightM: number;
  panelWidthM: number;
  sillM?: number; // height of the sill above the floor (0 for doors)
  finish: string; // hex colour of the aluminium
}

export interface SlidingScene {
  update(spec: SceneSpec): void;
  setOpen(target: number): void;
  dispose(): void;
}

const WALL = 0xe4ddd2;

export function createSlidingScene(container: HTMLElement, backdropUrl: string, initial: SceneSpec): SlidingScene {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.touchAction = "pan-y";

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a1a1a);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 60);
  camera.position.set(0.7, 1.4, 3.7);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1.25, 0);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 1.8;
  controls.maxDistance = 5.2;
  controls.minAzimuthAngle = -0.6;
  controls.maxAzimuthAngle = 0.6;
  controls.minPolarAngle = 1.15;
  controls.maxPolarAngle = 1.72;
  controls.update();

  // ---------- lights ----------
  scene.add(new THREE.HemisphereLight(0xfff3e2, 0x6e6458, 0.38));
  const sun = new THREE.DirectionalLight(0xfff1dc, 1.6);
  sun.position.set(-2.5, 4, -5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -4;
  sun.shadow.camera.right = 4;
  sun.shadow.camera.top = 4;
  sun.shadow.camera.bottom = -1;
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  const fill = new THREE.PointLight(0xffdcae, 4, 8, 2);
  fill.position.set(0, 2.9, 2.2);
  scene.add(fill);

  // ---------- static room ----------
  const room = new THREE.Group();
  scene.add(room);
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xbfae96, roughness: 0.3, metalness: 0.0 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, 3);
  floor.receiveShadow = true;
  room.add(floor);
  const ceilMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ec, roughness: 0.9 });
  const coveMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
  const wallMat = new THREE.MeshStandardMaterial({ color: WALL, roughness: 0.92 });

  // Backdrop: the terrace, far enough behind the glass for depth.
  const loader = new THREE.TextureLoader();
  const backTex = loader.load(backdropUrl, () => render());
  backTex.colorSpace = THREE.SRGBColorSpace;
  backTex.anisotropy = 4;
  const backMat = new THREE.MeshBasicMaterial({ map: backTex, toneMapped: false });
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), backMat);
  room.add(backdrop);

  // Parts rebuilt when the system changes.
  let built = new THREE.Group();
  scene.add(built);
  let panels: { mesh: THREE.Group; closedX: number; travel: number }[] = [];
  let spec = initial;
  let open = 0;
  let openTarget = 0;

  const aluMat = new THREE.MeshPhysicalMaterial({ color: initial.finish, metalness: 0.55, roughness: 0.38, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  const gasketMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd7e8e2,
    metalness: 0,
    roughness: 0.03,
    transmission: 0.9,
    thickness: 0.02,
    ior: 1.52,
    envMapIntensity: 2.2,
    transparent: true,
    opacity: 1,
    specularIntensity: 1,
  });

  const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  function disposeGroup(g: THREE.Object3D) {
    g.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
    });
  }

  function build() {
    scene.remove(built);
    disposeGroup(built);
    built = new THREE.Group();
    scene.add(built);
    panels = [];

    const T = Math.max(2, Math.min(3, spec.tracks));
    const D = spec.frameDepthMm / 1000;
    const F = Math.max(0.022, spec.frameFaceMm / 1000);
    const IL = Math.max(0.014, spec.interlockMm / 1000);
    const H = spec.openingHeightM;
    const PW = spec.panelWidthM;
    const W = PW * T - IL * (T - 1); // clear opening
    const sill = spec.sillM ?? 0;

    // Wall with the opening (wall plane at z = 0, frame sits in its reveal).
    const wallT = 0.23;
    const span = 8;
    const wallH = 3.2;
    const sideW = (span - W) / 2 - F;
    box(sideW, wallH, wallT, wallMat, -(W / 2 + F + sideW / 2), wallH / 2, 0, built);
    box(sideW, wallH, wallT, wallMat, W / 2 + F + sideW / 2, wallH / 2, 0, built);
    const headH = wallH - (H + F * 2 + sill);
    if (sill > 0) box(W + F * 2, sill, wallT, wallMat, 0, sill / 2, 0, built);
    if (headH > 0) box(W + F * 2, headH, wallT, wallMat, 0, H + F * 2 + sill + headH / 2, 0, built);
    // Side walls close the room at the widest viewing angles.
    const depth = 8;
    box(wallT, wallH, depth, wallMat, -span / 2, wallH / 2, depth / 2, built);
    box(wallT, wallH, depth, wallMat, span / 2, wallH / 2, depth / 2, built);
    // Ceiling, with a warm cove line along the wall.
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(span, 8), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, wallH, 4);
    built.add(ceil);
    const cove = new THREE.Mesh(new THREE.BoxGeometry(span, 0.03, 0.06), coveMat);
    cove.position.set(0, wallH - 0.12, wallT / 2 + 0.12);
    built.add(cove);

    // Outer frame: face F, depth D.
    const fz = 0; // centred in the wall
    box(W + F * 2, F, D, aluMat, 0, sill + H + F * 1.5, fz, built); // head
    box(W + F * 2, F, D, aluMat, 0, sill + F / 2, fz, built); // sill
    box(F, H + F * 2, D, aluMat, -(W / 2 + F / 2), sill + F + H / 2 - F / 2 + F / 2, fz, built);
    box(F, H + F * 2, D, aluMat, W / 2 + F / 2, sill + F + H / 2 - F / 2 + F / 2, fz, built);
    // Track rails on the sill.
    for (let t = 0; t < T; t++) {
      const z = fz - D / 2 + (D / T) * (t + 0.5);
      box(W, 0.012, 0.006, gasketMat, 0, sill + F + 0.006, z, built);
    }

    // Sliding panels: one per track, innermost track nearest the room.
    const stile = Math.max(IL * 1.6, 0.03);
    const rail = Math.max(IL * 2.2, 0.045);
    const sashD = Math.min(D / T - 0.006, 0.06);
    const glassT = Math.min(Math.max(spec.glassMm / 1000, 0.006), sashD * 0.6);
    const ph = H - 0.004;
    for (let i = 0; i < T; i++) {
      const g = new THREE.Group();
      const track = T - 1 - i; // panel 0 on the outer track
      const z = fz - D / 2 + (D / T) * (track + 0.5);
      // stiles: meeting stiles show half the interlock each
      const leftStile = i === 0 ? stile : IL;
      const rightStile = i === T - 1 ? stile : IL;
      box(leftStile, ph, sashD, aluMat, -PW / 2 + leftStile / 2, 0, 0, g);
      box(rightStile, ph, sashD, aluMat, PW / 2 - rightStile / 2, 0, 0, g);
      box(PW, rail, sashD, aluMat, 0, ph / 2 - rail / 2, 0, g);
      box(PW, rail, sashD, aluMat, 0, -ph / 2 + rail / 2, 0, g);
      const gw = PW - leftStile - rightStile;
      const gh = ph - rail * 2;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, glassT), glassMat);
      glass.position.set((leftStile - rightStile) / 2, 0, 0);
      g.add(glass);
      // gaskets round the glass
      box(gw, 0.006, glassT + 0.004, gasketMat, glass.position.x, gh / 2, 0, g);
      box(gw, 0.006, glassT + 0.004, gasketMat, glass.position.x, -gh / 2, 0, g);
      // handle on the leading stile of each moving panel
      if (i > 0) box(0.018, 0.22, 0.03, aluMat, -PW / 2 + IL / 2, 0, sashD / 2 + 0.018, g);
      const closedX = -W / 2 + PW / 2 + i * (PW - IL);
      g.position.set(closedX, sill + F + ph / 2, z);
      built.add(g);
      panels.push({ mesh: g, closedX, travel: i * (PW - IL) });
    }

    // Backdrop sized to fill the opening's view from any allowed angle.
    const dist = 3.2;
    const bh = (H + 1.2) * 1.9;
    const aspect = 867 / 544;
    backdrop.scale.set(bh * aspect, bh, 1);
    backdrop.position.set(0, sill + H / 2 + 0.35, -dist);

    controls.target.set(0, Math.min(1.45, sill + H / 2 + 0.2), 0);
    render();
  }

  function applyOpen() {
    for (const p of panels) p.mesh.position.x = p.closedX - open * p.travel;
  }

  let raf = 0;
  let running = false;
  function render() {
    renderer.render(scene, camera);
  }
  function loop() {
    raf = requestAnimationFrame(loop);
    const changed = controls.update();
    const diff = openTarget - open;
    if (Math.abs(diff) > 0.0005) {
      open += diff * 0.12;
      applyOpen();
      render();
    } else if (changed) {
      render();
    }
  }
  function start() {
    if (running) return;
    running = true;
    loop();
  }
  controls.addEventListener("change", render);

  function resize() {
    const w = container.clientWidth || 600;
    const h = container.clientHeight || 400;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  build();
  resize();
  start();

  return {
    update(next) {
      const rebuild =
        next.tracks !== spec.tracks ||
        next.frameDepthMm !== spec.frameDepthMm ||
        next.frameFaceMm !== spec.frameFaceMm ||
        next.interlockMm !== spec.interlockMm ||
        next.openingHeightM !== spec.openingHeightM ||
        next.panelWidthM !== spec.panelWidthM ||
        next.glassMm !== spec.glassMm ||
        next.sillM !== spec.sillM;
      spec = next;
      aluMat.color.set(next.finish);
      if (rebuild) {
        build();
        applyOpen();
      }
      render();
    },
    setOpen(target) {
      openTarget = Math.min(1, Math.max(0, target));
    },
    dispose() {
      cancelAnimationFrame(raf);
      running = false;
      ro.disconnect();
      controls.dispose();
      disposeGroup(built);
      disposeGroup(room);
      [aluMat, gasketMat, glassMat, floorMat, ceilMat, coveMat, wallMat, backMat].forEach((m) => m.dispose());
      backTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
