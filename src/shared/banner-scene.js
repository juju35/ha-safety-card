// ---------------------------------------------------------------------------
// The picture of the header: its wall, its floor and its detectors
// ---------------------------------------------------------------------------
import { safetyScene } from "./scene-detectors.js";
import { WALLS, countIds, floorSvg, mixHex, rectSvg, scenePalette, wallSvg } from "./scene-kit.js";

// The wall and the floor of each room; without a room, a plain wall over a parquet.
const SC_PLACES = {
  none: ["warm", "parquet"],
  living: ["warm", "parquet"],
  kitchen: ["cool", "tiles"],
  dining: ["peach", "parquet"],
  bedroom: ["lilac", "parquet"],
  kids: ["peach", "parquet"],
  bathroom: ["aqua", "tiles"],
  toilets: ["mint", "tiles"],
  hallway: ["hall", "parquet"],
  entry: ["warm", "tiles"],
  office: ["ice", "parquet"],
  laundry: ["cool", "tiles"],
  loggia: ["deck", "deck"],
  garage: ["ice", "concrete"],
  nursery: ["mint", "parquet"],
  teen: ["ice", "parquet"],
  guest: ["warm", "parquet"],
  cinema: ["lilac", "parquet"],
  gym: ["aqua", "concrete"],
  games: ["peach", "parquet"],
  workshop: ["hall", "concrete"],
  cellar: ["stone", "concrete"],
  attic: ["attic", "parquet"],
  veranda: ["deck", "tiles"],
  terrace: ["deck", "deck"],
  garden: ["deck", "lawn"],
  pool: ["deck", "concrete"],
};
const SC_FLOORS = { parquet: "warm", tiles: "cool", concrete: "front", deck: "deck", lawn: "sky" };
// In the open air: the detectors hang from the porch of the house.
const SC_OPEN_AIR = ["terrace", "garden", "pool"];

// The colour the state gives the wall, over the whole banner.
const SC_WASHES = { smoke: ["#e53935", 0.11, 0.2], heat: ["#ff7a1a", 0.1, 0.12], co: ["#f59e0b", 0.15, 0.17], gas: ["#7cb518", 0.16, 0.19], leak: ["#1e88e5", 0.09, 0.16] };

// A picture is drawn once for each state it is shown in: the cards are redrawn at every state change of the house.
const drawnScenes = new Map();
const drawOnce = (layer, key, draw) => {
  if (!drawnScenes.has(key)) {
    countIds(layer);
    // Half a hundredth of a pixel is enough.
    drawnScenes.set(key, draw().replace(/-?\d*\.\d{3,}/g, (v) => String(Number(Number(v).toFixed(2)))));
  }
  return drawnScenes.get(key);
};

// The whole picture for a scene state (scSceneState), with the kinds of detector shown and the kind of the one needing a
// look: the wall and the floor over the banner's width, then the scene at its right edge. `room`: a room type, null without.
export const scSceneSvg = (s, night, kinds = [], warn = undefined, room = null) => {
  const [place, floor] = Object.hasOwn(SC_PLACES, room ?? "") ? SC_PLACES[room] : ["mint", null];
  const ground = floor ? SC_FLOORS[floor] : "mint";
  const k = scenePalette([...WALLS[place].slice(0, 2), ...WALLS[ground].slice(2)], night);
  const state = kinds.length ? s : "none";
  const [color, day, dark] = SC_WASHES[state] || [];
  const walls = drawOnce("w", `${night} ${color} ${place} ${ground}`, () => `${wallSvg(k, place)}${color ? rectSvg(-1200, 0, 1656, 80, color, 0, `opacity="${k(day, dark)}"`) : ""}${floorSvg(k, ground)}`);
  // On a narrow card the scene is smaller: the ceiling its detectors hang from shows above it.
  const left = SC_OPEN_AIR.includes(room) ? 222 : -1200;
  const ceiling = rectSvg(left, -60, 456 - left, 61, mixHex(k.wall, k("#ffffff", "#8592a5"), k(0.75, 0.16))) + rectSvg(left, 0, 456 - left, 1, mixHex(k.wall, "#5b6778", 0.3));
  const art = drawOnce("s", [state, night, kinds, warn, room].join(" "), () => ceiling + safetyScene(k, state, kinds, warn, room));
  return `<svg class="sc-walls" width="100%" height="90" aria-hidden="true" focusable="false"><svg x="100%" overflow="visible"><g transform="translate(-456 0)">${walls}</g></svg></svg>
    <svg class="sc-scene" viewBox="200 -30 256 120" aria-hidden="true" focusable="false">${art}</svg>`;
};
