// ---------------------------------------------------------------------------
// The pictures of the header: the detectors in front, in full colour, for each state of the home
// ---------------------------------------------------------------------------
import { SC_OPEN_AIR } from "./scene-rooms.js";
import { decorSvg } from "./scene-furniture.js";
import { dotSvg, glowSvg, labelSvg, mixHex, muted, nextId, pairs, pathSvg, rectSvg, seq, shadowSvg } from "./scene-kit.js";

const ALARM_RED = "#e53935";
const QUIET_GREEN = "#2e9e44";
const LOOK_AMBER = "#f59e0b";
export const plantSvg = (k, x, m = 0.42, z = 1) =>
  muted(k, `<g transform="translate(${x} 80) scale(${z})"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="#4aa564"/><path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="#2f8048" stroke-width=".8" fill="none"/><path d="M-7 -11H7L5 0H-5Z" fill="#d0744a"/><rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="#e08a5e"/><path d="M-5.6 -6H5.6" stroke="#a8532f" stroke-width=".8"/></g>`, m);
export const shellOf = (k) =>
  k("#ffffff", "#c3ccd8");
export const sheenSvg = (x, y, w, h, rx = 0, a = 0.3, b = 0.16) => {
  const i = nextId();
  return `<linearGradient id="${i}"><stop offset="0" stop-color="#fff" stop-opacity="${a}"/><stop offset=".22" stop-color="#fff" stop-opacity="${a * 0.35}"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${b}"/></linearGradient><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${i})"/>`;
};
export const pilotLight = (x, y, r, c, b) =>
  (b ? `<g class="sc-blink">` : "<g>") + dotSvg(x, y, r * 2, c, 'opacity=".2"') + dotSvg(x, y, r, c) + dotSvg(x - r * 0.3, y - r * 0.35, r * 0.32, "#ffffff", 'opacity=".8"') +
    "</g>";

// A detector on the ceiling: smoke, or heat with its flame.
export const ceilingDetector = (k, x, z, heat, c, b) => {
  const w = shellOf(k);
  const ln = "#aab4c1";
  const red = c === ALARM_RED;
  let o = `<g transform="translate(${x} 0) scale(${z})">` + rectSvg(-52, 1, 104, 8, w, 2, `stroke="${ln}" stroke-width="1"`) +
    pathSvg("M-48 9h96l-9 13q-2 3 -6 3h-66q-4 0 -6 -3Z", w, ln, 1.2) + sheenSvg(-52, 1, 104, 8, 2, 0.4, 0.12) + pathSvg("M-52 9h104", "none", mixHex(w, "#5b6778", 0.3), 0.9);
  if (heat) {
    o += pathSvg("M-30 21q-7 -2 -3 -8.500q3 -2.500 2.500 -6q6.500 4.500 6 9.500q-.5 4.500 -5.500 5Z", red ? "#ff5a1f" : "#8d98a6") + rectSvg(14, 14, 20, 3, "#8d98a6", 1.4);
  } else {
    o += [0, 1, 2, 5, 6, 7].map((i) => rectSvg(-36 + i * 9, 13, 5, 5, "#8d98a6", 1)).join("");
  }
  return `${o + pilotLight(0, 16, red ? 6 : 5, c, b)}</g>`;
};
export const alarmRings = (x, y, c, r) => {
  let d, h;
  let o = "";
  for (const i of seq(2)) {
    d = r + i * 13;
    h = 12 + i * 8;
    o += `<path class="sc-ring r${i}" d="M${x - d} ${y - h}q${-9 - i * 4} ${h} 0 ${h * 2}M${x + d} ${y - h}q${9 + i * 4} ${h} 0 ${h * 2}" stroke="${c}"/>`;
  }
  return o;
};
export const screwSvg = (x, y, r = 1.5) =>
  dotSvg(x, y, r, "#dfe5eb", 'stroke="#7a8594" stroke-width=".5"') + pathSvg(`M${x - r * 0.6} ${y - r * 0.6}l${r * 1.2} ${r * 1.2}`, "none", "#5b6778", 0.5);

// A detector on the wall: carbon monoxide or gas.
export const wallDetector = (k, kind, x, y, s, c, b) => {
  const w = shellOf(k);
  const q = s / 68;
  const hot = c !== QUIET_GREEN;
  let o = rectSvg(x - s / 2 + 1, y + 2.5, s, s * 0.94, "#000000", 12 * q, 'opacity=".14"') + rectSvg(x - s / 2, y, s, s * 0.94, w, 12 * q, `stroke="${hot ? c : "#aab4c1"}" stroke-width="${hot ? 3 : 1.2}"`) +
    sheenSvg(x - s / 2, y, s, s * 0.94, 12 * q, 0.35, 0.12);
  o += labelSvg(x, y + s * 0.68, kind === "co" ? "CO" : "GAS", (kind === "co" ? 23 : 20) * q, "#232a34") + seq(5).map((j) => rectSvg(x - 15 * q + j * 6.4 * q, y + s * 0.77, 3 * q, 6 * q, "#8d98a6", 1.5 * q)).join("");
  if (s > 40) {
    o += screwSvg(x - s * 0.41, y + s * 0.09, 1.3) + screwSvg(x + s * 0.41, y + s * 0.09, 1.3);
  }
  return o + pilotLight(x, y + s * 0.24, hot ? 7 * q : 5.5 * q, c, b);
};

// A water leak sensor, on the floor.
export const floorSensor = (k, x, z, c, b) => {
  const w = shellOf(k);
  const hot = c !== QUIET_GREEN;
  return `<g transform="translate(${x} 80) scale(${z})">` + rectSvg(-22, -2, 4, 3, "#8d98a6") + rectSvg(18, -2, 4, 3, "#8d98a6") +
    rectSvg(-27, -20, 54, 18, w, 8, `stroke="${hot ? c : "#aab4c1"}" stroke-width="${hot ? 2.8 : 1.3}"`) + sheenSvg(-27, -20, 54, 18, 8, 0.35, 0.12) +
    pilotLight(0, -11, 4.8, c, b) + "</g>";
};
export const otherDetectors = (k, kinds, main) => {
  let o = "";
  const up = [...kinds].filter((q) => ["smoke", "heat"].includes(q) && q !== main).map((q) => q);
  const wall = [...kinds].filter((q) => ["co", "gas"].includes(q) && q !== main).map((q) => q);
  if (up) {
    o += ceilingDetector(k, 384, 0.54, up[0] === "heat", QUIET_GREEN, false);
  }
  for (const [i, q] of pairs([...wall])) {
    o += wallDetector(k, q, (wall.length > 1 ? 366 : 384) + i * 38, 27, 33, QUIET_GREEN, false);
  }
  if (kinds.includes("leak") && main !== "leak") {
    o += floorSensor(k, 396, 0.62, QUIET_GREEN, false);
  }
  return o;
};

// What the detector needs: a new battery, or a look (fault, end of life, unavailable).
export const needBubble = (k, s, x, y, up) => {
  const b = k("#ffffff", "#39415a");
  let o = up ? pathSvg(`M${x} ${y - 7}l-8 9h16Z`, b) : pathSvg(`M${x - 46} ${y + 16}l-9 -7v14Z`, b);
  o += rectSvg(x - 42, y, 84, 33, b, 10, `stroke="${LOOK_AMBER}" stroke-width="1.4"`);
  if (s === "battery") {
    return o + rectSvg(x - 29, y + 7, 46, 19, "none", 4, `stroke="${LOOK_AMBER}" stroke-width="3"`) + rectSvg(x + 18.5, y + 12.5, 4, 8, LOOK_AMBER, 1) +
      `<rect class="sc-blink" x="${x - 25}" y="${y + 11}" width="8" height="11" rx="1.500" fill="${ALARM_RED}"/>` + labelSvg(x + 31, y + 23, "!", 17, LOOK_AMBER);
  }
  return o + pathSvg(`M${x} ${y + 5}l13 22h-26Z`, "none", LOOK_AMBER, 3) + pathSvg(`M${x} ${y + 13}v6`, "none", LOOK_AMBER, 3) + dotSvg(x, y + 23.4, 1.7, LOOK_AMBER);
};

// How far the furniture of a room moves, when it is not as the others.
const ROOM_SHIFT = { none: -12 };

// The detectors for the state of the home. In alarm, the one sounding stands large in front of what it detects, the others
// stay in sight at rest. `kinds`: the kinds the card shows; `warn`: the one needing a look; `room`: the room they are in.
export const safetyScene = (k, s, kinds, warn, room = null) => {
  // The furniture of the room, easy to recognise; without a room, that of where such an alarm goes off, quieter.
  const decor = (name, dx, ...rest) => (room ? decorSvg(k, room, ROOM_SHIFT[room] ?? 0, k(0.3, 0.34), null) : decorSvg(k, name, dx, ...rest));
  let d, g, o, c, b, main;
  const up = [...kinds].filter((q) => ["smoke", "heat"].includes(q)).map((q) => q);
  const wall = [...kinds].filter((q) => ["co", "gas"].includes(q)).map((q) => q);
  const m = k(0.62, 0.68);
  if (s === "none") {
    d = k("#8d98a6", "#8592a5");
    return decor("hallway", -8, m) + pathSvg("M238 -2h104v11h-104ZM242 9h96l-9 13q-2 3 -6 3h-66q-4 0 -6 -3Z", mixHex(k.wall, "#ffffff", k(0.5, 0.06)), d, 1.6, 'stroke-dasharray="4 3.500"') +
      dotSvg(290, 16, 5, d) + pathSvg("M290 38v26M277 51h26", "none", d, 3.4) + rectSvg(262, 33, 56, 36, "none", 8, `stroke="${d}" stroke-width="1.8" stroke-dasharray="4 3.500"`) +
      plantSvg(k, 404);
  }
  if (s === "smoke") {
    g = k("#6d7683", "#98a2b2");
    o = decor("hallway", -4, m) + glowSvg(290, 14, 140, ALARM_RED, 0.5, 90) + ceilingDetector(k, 290, 1, false, ALARM_RED, true);
    o += pairs([[262, 64, 14, 0.78], [282, 54, 17, 0.82], [304, 62, 16, 0.78], [290, 70, 13, 0.86], [266, 45, 10, 0.58], [308, 43, 11, 0.58], [326, 70, 10, 0.62], [244, 72, 9, 0.52]]).map(([i, [x, y, r, a]]) => `<circle class="sc-puff p${i % 3}" cx="${x}" cy="${y}" r="${r}" fill="${g}" opacity="${a}"/>`).join("");
    return o + alarmRings(290, 18, ALARM_RED, 62) + otherDetectors(k, kinds, s);
  }
  if (s === "heat") {
    o = decor("kitchen", -6, m, [310, 40, 90, 34]) + glowSvg(276, 34, 130, "#ff7a1a", 0.6, 75) + ceilingDetector(k, 276, 0.8, true, ALARM_RED, true) +
      muted(k, rectSvg(208, 69, 136, 4, "#c99a68", 1) + rectSvg(212, 73, 128, 7, "#8fb8c4"), 0.2);
    o += rectSvg(236, 67, 74, 2.4, "#232a34", 1) + pathSvg("M246 68h54", "none", "#ff5a1f", 2) + rectSvg(243, 51, 60, 17, "#39424e", 4) +
      rectSvg(301, 53, 30, 5, "#39424e", 2.5) + rectSvg(304, 54, 24, 1.4, "#8d98a6", 0.7) + rectSvg(246, 53, 54, 2, "#8d98a6", 1, 'opacity=".7"') +
      sheenSvg(243, 51, 60, 17, 4, 0.25, 0.3) + pathSvg("M247 51q6 -4 26 -4t26 4Z", "#ffb300");
    o += seq(3).map((i) => `<path class="sc-wave w${i}" d="M${256 + i * 17} 46q-7 -6 0 -11t0 -11"/>`).join("");
    return o + alarmRings(276, 14, ALARM_RED, 54) + otherDetectors(k, kinds, s);
  }
  if (s === "co" || s === "gas") {
    c = s === "co" ? "#f59e0b" : "#7cb518";
    o = decor(s === "co" ? "laundry" : "kitchen", -10, m, [330, 38, 110, 44]) + glowSvg(290, 42, 140, c, 0.5, 85);
    if (s === "gas") {
      o += [0, 1, 3, 4].map((i) => `<path class="sc-fume f${i % 3}" d="M${216 + i * 30} 80q-12 -14 0 -26t0 -26"/>`).join("");
    } else {
      o += pairs([[222, 58, 9], [232, 30, 6], [350, 68, 8], [344, 16, 6], [214, 20, 5], [240, 72, 5]]).map(([i, [x, y, r]]) => `<circle class="sc-puff p${i % 3}" cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".5"/>`).join("");
    }
    return o + wallDetector(k, s, 290, 8, 68, ALARM_RED, true) + alarmRings(290, 40, ALARM_RED, 44) + otherDetectors(k, kinds, s);
  }
  if (s === "leak") {
    b = "#1e88e5";
    o = decor("bathroom", -8, m, [330, 40, 100, 44]) + glowSvg(276, 70, 130, b, 0.45, 60);
    o += pathSvg("M206 18H252q8 0 8 8v8", "none", mixHex(k("#8d98a6", "#66718c"), k.wall, 0.25), 10) + pathSvg("M206 15.500H251", "none", mixHex(k("#dfe5eb", "#98a2b2"), k.wall, 0.2), 2) +
      rectSvg(251, 32, 18, 6, mixHex(k("#8d98a6", "#66718c"), k.wall, 0.1), 2) + rectSvg(222, 7, 5, 8, k.t2) + rectSvg(214, 4, 21, 4.5, mixHex(ALARM_RED, k.wall, 0.35), 2);
    o += '<ellipse class="sc-puddle" cx="284" cy="81" rx="80" ry="7" fill="#4aa8f0"/><ellipse class="sc-puddle" cx="276" cy="80" rx="48" ry="3.400" fill="#a9d8fb"/>';
    o += seq(2).map((i) => `<path class="sc-drip d${i}" d="M260 42q5 6.500 0 11q-5 -4.500 0 -11Z" fill="${b}"/>`).join("");
    return o + floorSensor(k, 316, 1.15, ALARM_RED, true) + `<path class="sc-ring r0" d="M302 50q14 -12 28 0" stroke="${ALARM_RED}"/><path class="sc-ring r1" d="M294 41q22 -19 44 0" stroke="${ALARM_RED}"/>` +
      otherDetectors(k, kinds, s);
  }
  if (s === "battery" || s === "check") {
    main = warn || (kinds.length ? kinds[0] : "smoke");
    o = decor("bedroom", -8, m, [320, 38, 110, 44]) + glowSvg(284, 30, 110, LOOK_AMBER, 0.4, 66);
    if (["co", "gas"].includes(main)) {
      o += wallDetector(k, main, 268, 12, 58, LOOK_AMBER, true) + needBubble(k, s, 353, 24, false) + otherDetectors(k, [...kinds].filter((q) => ["smoke", "heat", "leak"].includes(q)).map((q) => q), main);
    } else {
      if (main === "leak") {
        o += floorSensor(k, 286, 1.3, LOOK_AMBER, true) + needBubble(k, s, 286, 11, true) + otherDetectors(k, kinds, main);
      } else {
        o += ceilingDetector(k, 286, 1, main === "heat", LOOK_AMBER, true) + needBubble(k, s, 286, 39, true) + otherDetectors(k, kinds, main);
      }
    }
    return o;
  }
  o = decor("hallway", -8, k(0.7, 0.74), [310, 40, 130, 46]) + (!room || room === "none" || SC_OPEN_AIR.includes(room) ? plantSvg(k, 432, 0.6) : "");
  if (up.length === 1) {
    o += ceilingDetector(k, 284, 1, up[0] === "heat", QUIET_GREEN, false);
  } else {
    o += pairs([...up]).map(([i, q]) => ceilingDetector(k, 254 + i * 92, 0.8, q === "heat", QUIET_GREEN, false)).join("");
  }
  const y = up.length ? 30 : 14;
  const n = wall.length;
  if (n) {
    o += pairs([...wall]).map(([i, q]) => wallDetector(k, q, up.length ? (n > 1 ? 338 : 356) + i * 52 : (n > 1 ? 286 : 330) + i * 66, y, up.length ? 42 : 52, QUIET_GREEN, false)).join("");
  }
  const lx = up.length ? 266 : n > 1 ? 236 : n ? 262 : 310;
  if (kinds.includes("leak")) {
    o += shadowSvg(lx, 30, k) + floorSensor(k, lx, n || up.length ? 1.25 : 1.8, QUIET_GREEN, false);
  }
  return o;
};
