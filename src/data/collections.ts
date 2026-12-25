// The MAP range. Every figure here comes from the finish catalogues, the shade
// cards or the coat-by-coat material sheet MADIO works from. A field left ""
// means the figure has not been confirmed, and the pages leave it out.
//
// Coat-by-coat build-ups, application steps and care: src/data/mapSystems.ts
// Shade codes with indicative colours:                src/data/mapShades.ts
import cimentoHero from "../assets/products/cimento/travertine-beige.jpg";
import cimentoTexture from "../assets/products/cimento/coarse-raw.jpg";
import aarCoatHero from "../assets/products/aar-coat/1.jpeg";
import aarCoatTexture from "../assets/products/aar-coat/2.jpeg";
import exteriorStuccoHero from "../assets/products/exterior-stucco/1.jpeg";
import exteriorStuccoTexture from "../assets/products/exterior-stucco/5.jpeg";
import metallicsHero from "../assets/products/2d-metallics/5.jpg";
import metallicsTexture from "../assets/products/2d-metallics/8.jpg";
import oysterHero from "../assets/products/oyster/7.jpg";
import oysterTexture from "../assets/products/oyster/8.jpg";
import marbreHero from "../assets/products/marbre/10.jpg";
import marbreTexture from "../assets/products/marbre/5.jpg";
import textureBubblesHero from "../assets/products/texture-bubbles/8.jpg";
import textureBubblesTexture from "../assets/products/texture-bubbles/9.jpg";
import mattDecorHero from "../assets/products/matt-decor/1.jpg";
import mattDecorTexture from "../assets/products/matt-decor/5.jpg";
import pearlBurstHero from "../assets/products/pearl-burst/APB-06.jpg";
import pearlBurstTexture from "../assets/products/pearl-burst/APB-08.jpg";
// Texture studies: original artwork that shows the character of a finish until
// it is photographed. They are always captioned as studies on the page.
import earthcreteStudy from "../assets/map-textures/earthcrete.webp";
import gravonStudy from "../assets/map-textures/gravon.webp";
import limewashStudy from "../assets/map-textures/limewash.webp";
import marmarinoStudy from "../assets/map-textures/marmarino.webp";
import moderaLimeStudy from "../assets/map-textures/modera-lime.webp";
import moonDustStudy from "../assets/map-textures/moon-dust.webp";
import pearlDazzleStudy from "../assets/map-textures/pearl-dazzle-dunes.webp";
import pearlGlitterStudy from "../assets/map-textures/pearl-glitter.webp";
import pearlPoloStudy from "../assets/map-textures/pearl-polo.webp";
import sculpPasteStudy from "../assets/map-textures/sculp-paste.webp";
import silcolStudy from "../assets/map-textures/silcol.webp";
import tattvaStudy from "../assets/map-textures/tattva.webp";
import terraNaturaleStudy from "../assets/map-textures/terra-naturale.webp";
import urbanPlastStudy from "../assets/map-textures/urban-plast.webp";
// Plain wall areas cropped from the finish's own photos, for the layer drawing.
import oysterSwatch from "../assets/map-textures/swatch-oyster.webp";
import marbreSwatch from "../assets/map-textures/swatch-marbre.webp";
import mattDecorSwatch from "../assets/map-textures/swatch-matt-decor.webp";

export interface Collection {
  id: string;
  name: string;
  tagline: string;
  description: string;
  shadesCount: string;
  shadePrefix: string;
  specs: {
    application: string;
    thickness: string;
    substrate: string;
    coverage: string;
    voc: string;
    packageSizes: string;
    recommendedTools: string;
  };
  image: string;
  textureImage: string;
  // True while image/textureImage are texture studies, not photos.
  photoPending?: boolean;
  // Wall surface alone, where the room photo would show furnishings in the
  // layer drawing.
  swatch?: string;
  /** Sheen wording for the clause where there is no build-up to read it from. */
  sheen?: string;
}

export const collectionsData: Collection[] = [
  {
    id: "cimento",
    name: "Cimento",
    tagline: "Microcement Finish System",
    description:
      "A continuous, joint-free concrete surface for floors, walls and wet areas. One system gives five looks: the smooth base reads as concrete slab or plain concrete, and the semi-smooth base as travertine, rusted concrete or deep concrete. A tinted wash sets the tone and a PU coat protects it.",
    shadesCount: "27 shades",
    shadePrefix: "AMD-16 to AMD-52",
    specs: {
      application:
        "Two trowelled coats of Cimento, one Matt Decor colour wash and one clear PU coat. The smooth base gives concrete-slab and plain concrete looks; the semi-smooth base gives travertine, rust and deep concrete.",
      thickness: "2.0 mm to 3.0 mm (multi-layered)",
      substrate: "Concrete, cement screed, existing ceramic tiles, drywall, plywood",
      coverage: "1.5 - 1.8 kg / m² for 2 coats (6 to 7 sq ft per kg)",
      voc: "Ultra-low, water-based",
      packageSizes: "5 kg, 20 kg",
      recommendedTools: "Trowel, sea sponge, grain tool, texture roller",
    },
    image: cimentoHero,
    textureImage: cimentoTexture,
  },
  {
    id: "earthcrete",
    name: "EarthCrete",
    tagline: "Seamless Microcement System",
    description:
      "A polymer-modified cementitious microcement for joint-free walls, floors, bathrooms, furniture and exteriors, with the soft, cloudy movement of natural concrete. Walls and floors each have their own build-up. It can go over existing tiles once the glaze is sanded and the joints are filled, which cuts demolition, dust and time on a renovation.",
    shadesCount: "48 shades",
    shadePrefix: "ERTH 01 to ERTH 48",
    specs: {
      application:
        "Walls take a quartz base, two microcement coats and a 1K PU seal. Floors take an epoxy primer with sand, fibre mesh, two base coats, two microcement coats with polymer between layers, and three coats of 2K PU.",
      thickness: "0.5 - 1 mm on walls, 4 - 5 mm on floors",
      substrate:
        "Walls, ceilings, floors, bathrooms, furniture, panels and exteriors; existing tiles once the glaze is sanded off and joints are filled",
      coverage: "1.8 - 2.2 kg / m² on walls (100 to 120 sq ft per 20 kg, 2 coats)",
      voc: "Low VOC",
      packageSizes: "5 kg, 20 kg",
      recommendedTools: "Trowel, roller, sanding and buffing machine",
    },
    image: earthcreteStudy,
    textureImage: earthcreteStudy,
    photoPending: true,
  },
  {
    id: "aar-coat",
    name: "Aar Coat",
    tagline: "Lime Concrete Finish",
    description:
      "A breathable lime finish supplied as a powder, with the matt, slightly chalky face of cast lime concrete. The LC-13 card is smooth, LC-14 is rougher to the touch, and LC-07 is a lighter, thinner coat. It goes over a quartz base and is sealed with a PU coat from matt to high gloss.",
    shadesCount: "36 shades",
    shadePrefix: "LC-07, LC-13 and LC-14 (12 each)",
    specs: {
      application:
        "Over one quartz base coat, trowel on two thin layers and burnish them for a smooth lime-concrete surface, or leave them rougher for more texture. Seal with one PU coat by roller or spray.",
      thickness: "",
      substrate: "Cement plaster, brickwork and primed concrete blocks, inside or out",
      coverage: "0.7 - 2.2 kg / m² for 2 coats (5 to 15 sq ft per kg, by grade)",
      voc: "Zero VOC",
      packageSizes: "3 kg, 10 kg (LC-07); 5 kg, 20 kg (LC-13, LC-14)",
      recommendedTools: "Trowel, sea sponge, grain tool, texture roller",
    },
    image: aarCoatHero,
    textureImage: aarCoatTexture,
  },
  {
    id: "marbre",
    name: "Marbre",
    tagline: "Venetian Plaster Finish",
    description:
      "A lime-based paste for interior walls and ceilings, compressed by trowel into a hard, marble-like face. Marbre Gloss is buffed to a glass-like sheen. Marbre Matt, also known as Moroccan clay, keeps a soft mineral surface. Both follow columns, corbels and curved walls.",
    shadesCount: "25 shades",
    shadePrefix: "AMB-01 to AMB-25",
    specs: {
      application:
        "Three thin trowelled coats over a primed wall, each thinned with 5-10% clean water. Buff the last coat with a clean steel trowel for gloss, or finish Marbre Matt with one clear matt PU coat.",
      thickness: "",
      substrate: "Interior walls and ceilings, columns and curved surfaces",
      coverage: "0.43 - 0.54 kg / m² for 3 coats (20 to 25 sq ft per kg)",
      voc: "",
      packageSizes: "1 kg, 5 kg, 20 kg",
      recommendedTools: "Steel trowel; a buffing machine for large areas; sea sponge or comb for the matt version",
    },
    image: marbreHero,
    textureImage: marbreTexture,
    swatch: marbreSwatch,
  },
  {
    id: "marmarino",
    name: "Marmarino",
    tagline: "Matt Lime Plaster",
    description:
      "A lime plaster worked by hand with a steel trowel to a soft, stone-like matt face. Thin layers are compressed as they set, so the wall gains depth without heavy texture. Two coats give a smooth face, three a micro-rough one.",
    shadesCount: "32 shades",
    shadePrefix: "AVMN-01 to AVMN-32",
    specs: {
      application:
        "Two thin trowelled coats, lightly burnished, for a smooth finish; a third coat for a micro-rough one. Seal with one clear matt PU coat by roller or spray.",
      thickness: "",
      substrate: "",
      coverage: "0.67 kg / m² for 2 coats (16 sq ft per kg)",
      voc: "",
      packageSizes: "1 kg, 5 kg, 20 kg",
      recommendedTools: "Stainless steel trowel and scraper, roller, brush",
    },
    image: marmarinoStudy,
    textureImage: marmarinoStudy,
    photoPending: true,
  },
  {
    id: "modera-lime",
    name: "Modera Lime",
    tagline: "Trowelled Lime Plaster",
    description:
      "A fuller-bodied lime plaster for walls that should look built rather than painted. Two trowelled coats over a quartz base hold the marks of the tool, from a flat, compact face to a light grain.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application:
        "One fine quartz base coat, two trowelled coats of Modera Lime worked flat or with a grain tool, and one matt PU coat.",
      thickness: "",
      substrate: "",
      coverage: "1.8 kg / m² for 2 coats (6 sq ft per kg)",
      voc: "",
      packageSizes: "5 kg, 20 kg",
      recommendedTools: "Trowel, grain tool",
    },
    image: moderaLimeStudy,
    textureImage: moderaLimeStudy,
    photoPending: true,
  },
  {
    id: "limewash",
    name: "Limewash",
    tagline: "Lime-Based Wall Finish",
    description:
      "A breathable lime coating that gives interior walls a soft, cloudy matt surface with gentle tonal movement. It is brushed on in thin layers over its own base coat and stays under half a millimetre thick, so it follows the wall beneath it.",
    shadesCount: "24 shades",
    shadePrefix: "ARLW 01 to ARLW 24",
    specs: {
      application:
        "Limewash base coat, then two thin brushed coats of limewash in varied or circular strokes, sealed with a clear matt protective coat. A third, more diluted coat softens the effect further.",
      thickness: "Under 0.5 mm (2 coats)",
      substrate: "Interior walls; MDF and wood after two coats of oil-based primer",
      coverage: "0.27 - 0.36 kg / m² (30 to 40 sq ft per kg, 2 coats)",
      voc: "",
      packageSizes: "1 kg, 5 kg, 20 kg",
      recommendedTools: "Natural bristle brush, sponge, roller",
    },
    image: limewashStudy,
    textureImage: limewashStudy,
    photoPending: true,
  },
  {
    id: "moon-dust",
    name: "Moon Dust",
    tagline: "Metallic Limewash",
    description:
      "Limewash with a fine metallic glint. By day it reads as a soft, brushed lime wall; under warm light the strokes catch and glow. It uses the same base coat as Limewash, so the two can meet in one room.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application: "One limewash base coat, two to three thin coats of Moon Dust by brush, roller or sponge, and one matt PU coat.",
      thickness: "",
      substrate: "",
      coverage: "0.18 kg / m² for 2-3 coats (60 sq ft per kg)",
      voc: "",
      packageSizes: "1 kg, 5 kg, 20 kg",
      recommendedTools: "Brush, roller, sponge",
    },
    image: moonDustStudy,
    textureImage: moonDustStudy,
    photoPending: true,
  },
  {
    id: "urban-plast",
    name: "Urban Plast",
    tagline: "Lime-Based Decorative Plaster",
    description:
      "A lime-based decorative plaster in the MAP lime range, for walls that call for a hand-worked, mineral surface. Its data sheet is being prepared; samples and application advice are available at the Experience Center in Kondapur.",
    shadesCount: "",
    shadePrefix: "",
    specs: { application: "", thickness: "", substrate: "", coverage: "", voc: "", packageSizes: "", recommendedTools: "" },
    image: urbanPlastStudy,
    textureImage: urbanPlastStudy,
    photoPending: true,
  },
  {
    id: "silcol",
    name: "Silcol",
    tagline: "Mineral Stone-Grain Finish",
    description:
      "A mineral coating made with natural stone granules, for a grainy, cut-stone face indoors or out. Because the granules are natural, slight variation between batches is part of its character, so a facade is best ordered in one lot. Mica can be added to any shade for a light shimmer.",
    shadesCount: "40 shades",
    shadePrefix: "ASL 01 to ASL 40",
    specs: {
      application:
        "Matching primer, two coats of Silcol diluted with 10-15% water by trowel, then a clear protective coat. For spraying, use a 4 to 10 mm nozzle.",
      thickness: "2 - 3 mm (2 coats)",
      substrate: "Interior and exterior walls; MDF and wood after two coats of oil-based primer",
      coverage: "3.3 - 3.8 kg / m² (80 to 90 sq ft per 28 kg, 2 coats)",
      voc: "",
      packageSizes: "5 kg, 28 kg",
      recommendedTools: "Trowel, or spray gun",
    },
    image: silcolStudy,
    textureImage: silcolStudy,
    photoPending: true,
  },
  {
    id: "tattva",
    name: "Tattva",
    tagline: "Micro-Granite Finish",
    description:
      "A fine micro-granite surface: smaller in grain than Silcol, with the flecked look of honed stone. It goes over an exterior primer and is closed with a gloss protective coat, by spray or by trowel.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application: "One exterior primer coat, two coats of Tattva by spray or trowel, and one gloss protective coat.",
      thickness: "",
      substrate: "",
      coverage: "1.8 kg / m² for 2 coats (6 sq ft per kg)",
      voc: "",
      packageSizes: "5 kg, 20 kg",
      recommendedTools: "Spray gun, trowel",
    },
    image: tattvaStudy,
    textureImage: tattvaStudy,
    photoPending: true,
  },
  {
    id: "terra-naturale",
    name: "Terra Naturale",
    tagline: "Sprayed Earth Texture",
    description:
      "A sprayed texture with the dry, even grain of natural earth. Three light passes over a tinted base build a consistent surface across large walls and ceilings of rooms, lobbies and corridors, without trowel joints.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application: "One Terra base coat, three sprayed coats of Terra Naturale, and one matt PU coat.",
      thickness: "",
      substrate: "",
      coverage: "0.54 kg / m² for 3 coats (20 sq ft per kg)",
      voc: "",
      packageSizes: "5 kg, 20 kg",
      recommendedTools: "Spray gun",
    },
    image: terraNaturaleStudy,
    textureImage: terraNaturaleStudy,
    photoPending: true,
  },
  {
    id: "oyster",
    name: "Oyster",
    tagline: "Metallic Pearl Finish",
    description:
      "A smooth metallic pearl finish with the soft lustre of the inside of a shell. It is trowelled or rolled over a base coat tinted to match, in silver, gold-copper or snow-white tones, and changes as you walk past it.",
    shadesCount: "14 shades",
    shadePrefix: "AOY-01 to AOY-14",
    specs: {
      application:
        "Two base coats tinted to the chosen shade, then one to two thin coats of Oyster worked with a stainless steel trowel, roller, brush or swirl tool.",
      thickness: "",
      substrate: "Smooth, primed interior walls",
      coverage: "0.13 kg / m² (80 sq ft per kg)",
      voc: "",
      packageSizes: "1 kg, 4 kg",
      recommendedTools: "Stainless steel trowel, roller, brush, swirl tool, or spray",
    },
    image: oysterHero,
    textureImage: oysterTexture,
    swatch: oysterSwatch,
  },
  {
    id: "pearl-polo",
    name: "Pearl Polo",
    tagline: "Sanded Pearl Finish",
    description:
      "A pearl finish with a fine, sand-like body, so the metallic light breaks up softly rather than shining flat. Available in silver, snow-white and gold-copper bases, and as Crystal Floe, a brighter crystalline version.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application: "Two base coats, then one to two coats of Pearl Polo by roller, brush or trowel.",
      thickness: "",
      substrate: "",
      coverage: "0.13 kg / m² (80 sq ft per kg); Crystal Floe 0.15 kg / m²",
      voc: "",
      packageSizes: "1 kg, 4 kg",
      recommendedTools: "Roller, brush, trowel",
    },
    image: pearlPoloStudy,
    textureImage: pearlPoloStudy,
    photoPending: true,
  },
  {
    id: "pearl-dazzle-dunes",
    name: "Pearl Dazzle Dunes",
    tagline: "Dune-Pattern Pearl",
    description:
      "A pearl finish drawn into long, wind-blown ridges that shift with the light. The pattern comes from the tool, roller, brush, swirl or trowel, so each wall is its own drawing. Silver, or gold and copper bases.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application: "Two base coats, then one to two coats of Pearl Dazzle Dunes, patterned while wet.",
      thickness: "",
      substrate: "",
      coverage: "0.13 kg / m² (80 sq ft per kg)",
      voc: "",
      packageSizes: "1 kg, 4 kg",
      recommendedTools: "Roller, brush, swirl tool, trowel",
    },
    image: pearlDazzleStudy,
    textureImage: pearlDazzleStudy,
    photoPending: true,
  },
  {
    id: "metallics-2d",
    name: "2D Metallics",
    tagline: "High Pearl Gloss Finish",
    description:
      "Fine metallic and pearl pigments in a thin coating that shifts between two tones as you move. Brushes, sponges, trowels and rollers draw it into waves, swirls and rust effects over a base of the same colour.",
    shadesCount: "18 finishes",
    shadePrefix: "A2D-01 to A2D-18",
    specs: {
      application:
        "A base coat tinted with the same formula as the top coat, then the metallic top coat worked with brushes, sponges, trowel and roller into waves, swirls or rust effects.",
      thickness: "",
      substrate: "Smooth, acrylic-primed walls",
      coverage: "6.0 - 8.0 m² / liter",
      voc: "Low VOC",
      packageSizes: "250 g, 500 g, 1 kg",
      recommendedTools: "Brush, effect roller, sponge, spray",
    },
    image: metallicsHero,
    textureImage: metallicsTexture,
  },
  {
    id: "pearl-burst",
    name: "Pearl Burst",
    tagline: "Pearlescent Texture Finish",
    description:
      "A mica-based metallic paste that combines a rugged, brushed texture with a high pearl gloss, for one strong wall. Silver and gold bases, tintable to other colours, with two-tone iridescent versions.",
    shadesCount: "15 shades",
    shadePrefix: "APB-01 to APB-15",
    specs: {
      application:
        "Two base coats, then one coat of Pearl Burst worked with brush and trowel. Stencils can be used for patterned designs.",
      thickness: "",
      substrate: "Interior accent walls",
      coverage: "0.08 - 0.12 kg / m² (90 to 130 sq ft per kg, by design)",
      voc: "",
      packageSizes: "500 g, 1 kg",
      recommendedTools: "Decorative brush, C-brush, roller, trowel; stencils for patterned designs",
    },
    image: pearlBurstHero,
    textureImage: pearlBurstTexture,
  },
  {
    id: "pearl-glitter",
    name: "Pearl Glitter",
    tagline: "Glitter Finish Coat",
    description:
      "A fine silver or gold glitter coat, rolled straight over a finished wall as the last decorative layer. It adds small points of light to a niche, a ceiling or a single wall, and needs no separate base coat.",
    shadesCount: "2 bases",
    shadePrefix: "Silver, gold",
    specs: {
      application: "Two coats over the finished wall colour, by roller.",
      thickness: "",
      substrate: "",
      coverage: "0.13 L / m² for 2 coats (80 sq ft per litre)",
      voc: "",
      packageSizes: "200 ml, 500 ml, 1 L",
      recommendedTools: "Roller",
    },
    image: pearlGlitterStudy,
    textureImage: pearlGlitterStudy,
    photoPending: true,
  },
  {
    id: "texture-bubbles",
    name: "Texture Bubbles",
    tagline: "Soft Relief Texture",
    description:
      "A water-based paste that sets into a rounded, bubbled relief that stays smooth to the touch. The roller or tool sets the scale of the pattern, and the top coat sets the sheen.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application:
        "One coat, ready to use, worked with texture rollers, trowel, brush or comb; add a little water for easier working. Finish with one gloss PU coat, or a matt or satin top coat.",
      thickness: "",
      substrate: "Interior walls",
      coverage: "1.1 kg / m² for 1 coat (10 sq ft per kg)",
      voc: "",
      packageSizes: "1 kg, 5 kg, 20 kg",
      recommendedTools: "Texture rollers, grain tool, trowel, brush, comb",
    },
    image: textureBubblesHero,
    textureImage: textureBubblesTexture,
  },
  {
    id: "matt-decor",
    name: "Matt Decor",
    tagline: "Colour-Wash Finish",
    description:
      "A creamy paste for colour-washing, giving walls a mellow, time-worn tone inside or out. It is sponged over a contrasting base colour, and it is also the wash that tones Cimento microcement. A Dead Matt version leaves no sheen at all.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application: "One coat, applied with a sponge, sea sponge or roller over a contrasting base colour. Tintable to any colour.",
      thickness: "",
      substrate: "Interior and exterior walls",
      coverage: "0.08 kg / m² for 1 coat (130 sq ft per kg)",
      voc: "",
      packageSizes: "1 kg, 4 kg, 20 kg",
      recommendedTools: "Roller, sponge, sea sponge",
    },
    image: mattDecorHero,
    textureImage: mattDecorTexture,
    swatch: mattDecorSwatch,
  },
  {
    id: "exterior-stucco",
    name: "Exterior Stucco",
    tagline: "Facade Stucco",
    description:
      "A lime-based stucco for facades that also works indoors. The trowel decides the result, from a fine sanded face to a polished, stone-like one, and the protective coat takes it from matt to high gloss.",
    shadesCount: "16 shades",
    shadePrefix: "ES-01 to ES-16",
    specs: {
      application:
        "Mix with water to the consistency you need, then work it with trowels for anything from a fine stucco to a polished, stone-like finish. A clear protective coat gives matt, satin or gloss.",
      thickness: "2.0 mm to 3.0 mm",
      substrate: "External grade sand-faced cement plaster, exterior board",
      coverage: "2.2 - 2.6 kg / m²",
      voc: "Low VOC",
      packageSizes: "",
      recommendedTools: "Plastering trowel, spray gun (optional)",
    },
    image: exteriorStuccoHero,
    textureImage: exteriorStuccoTexture,
    sheen: "[matt / satin / gloss]",
  },
  {
    id: "gravon",
    name: "Gravon",
    tagline: "Exterior Venetian Plaster",
    description:
      "A trowelled exterior plaster with fine aggregate showing through a compressed, stone-like face. Two coats over a quartz base give facades, porches and boundary walls the depth of worked plaster, closed with a gloss protective coat.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application: "One quartz base coat, two trowelled coats of Gravon, and one gloss protective coat.",
      thickness: "",
      substrate: "",
      coverage: "2.2 kg / m² for 2 coats (5 sq ft per kg)",
      voc: "",
      packageSizes: "5 kg, 20 kg",
      recommendedTools: "Trowel",
    },
    image: gravonStudy,
    textureImage: gravonStudy,
    photoPending: true,
  },
  {
    id: "sculp-paste",
    name: "Sculp Paste",
    tagline: "Stamped Stone Effect",
    description:
      "A thick paste, laid 5 to 6 mm deep and pressed with stamps or carved by hand into stone, brick or relief patterns. Joints and faces are formed in place, then sealed with a gloss protective coat.",
    shadesCount: "",
    shadePrefix: "",
    specs: {
      application: "One thick coat, stamped or shaped by hand while it is workable, then one gloss protective coat.",
      thickness: "5 - 6 mm",
      substrate: "",
      coverage: "5.4 kg / m² (2 sq ft per kg at full depth)",
      voc: "",
      packageSizes: "20 kg",
      recommendedTools: "Stamps, trowel, brush, hand tools",
    },
    image: sculpPasteStudy,
    textureImage: sculpPasteStudy,
    photoPending: true,
  },
];
