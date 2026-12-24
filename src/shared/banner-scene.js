// ---------------------------------------------------------------------------
// The picture of the header: its wall, its floor and its detectors
// ---------------------------------------------------------------------------
import { safetyScene } from "./scene-detectors.js";
import { WALLS, countIds, floorSvg, mixHex, rectSvg, scenePalette, wallSvg } from "./scene-kit.js";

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
// look: the wall and the floor over the banner's width, then the scene at its right edge.
export const scSceneSvg = (s, night, kinds = [], warn = undefined) => {
  const k = scenePalette(WALLS.mint, night);
  const state = kinds.length ? s : "none";
  const [color, day, dark] = SC_WASHES[state] || [];
  const walls = drawOnce("w", `${night} ${color}`, () => `${wallSvg(k)}${color ? rectSvg(-1200, 0, 1656, 80, color, 0, `opacity="${k(day, dark)}"`) : ""}${floorSvg(k)}`);
  // On a narrow card the scene is smaller: the ceiling its detectors hang from shows above it.
  const ceiling = rectSvg(-1200, -60, 1656, 61, mixHex(k.wall, k("#ffffff", "#8592a5"), k(0.75, 0.16))) + rectSvg(-1200, 0, 1656, 1, mixHex(k.wall, "#5b6778", 0.3));
  const art = drawOnce("s", [state, night, kinds, warn].join(" "), () => ceiling + safetyScene(k, state, kinds, warn));
  return `<svg class="sc-walls" width="100%" height="90" aria-hidden="true" focusable="false"><svg x="100%" overflow="visible"><g transform="translate(-456 0)">${walls}</g></svg></svg>
    <svg class="sc-scene" viewBox="200 -30 256 120" aria-hidden="true" focusable="false">${art}</svg>`;
};
