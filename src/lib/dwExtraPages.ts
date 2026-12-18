// Doors & Windows pages that ship in a separate change (sliding windows and
// doors, mosquito mesh). Links to them appear in the menu and on the home
// page only once their page files exist in this build, so no link can point
// at a page that isn't live yet, whichever change is published first.
const present = import.meta.glob(["../pages/DWSliding.tsx", "../pages/DWMosquitoMesh.tsx"]);

const CANDIDATES = [
  {
    file: "../pages/DWSliding.tsx",
    path: "/doors-windows/sliding-windows-doors",
    label: "Sliding Windows & Doors",
  },
  {
    file: "../pages/DWMosquitoMesh.tsx",
    path: "/doors-windows/mosquito-mesh",
    label: "Mosquito Mesh",
  },
];

export const dwExtraLinks: { path: string; label: string }[] = CANDIDATES.filter(
  (c) => c.file in present,
).map(({ path, label }) => ({ path, label }));
