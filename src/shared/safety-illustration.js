// ── Safety illustration ──────────────────────────────────────────────────────
// Shared by the safety cards and the overview.
// The header's picture: the foot of a staircase (a fire extinguisher, a boiler) at the right of a 90 px banner, on a
// 10 px parquet strip that runs under the whole banner. The 230 × 80 scene (x 200 to 430) sits on the strip at 1:1, its
// floor at y 80, and fades in after the text. The detectors are drawn big and change with the state of the home: all
// clear (green lights), smoke (a cloud, the ceiling detector in red with its alarm rings), heat (a kitchen, a pan steaming
// under the heat alarm), CO (amber air, the CO detector), gas (fumes, the gas detector), water leak (a sink dripping into a
// puddle, the floor sensor), battery low or another maintenance need (amber light, a bubble). Only the kinds of detector
// the card shows are drawn. No ids, so that two cards on a page never share one.
import { SC_KINDS, scWarnKey } from "./safety-detectors.js";

// Scene of a summary: the alarm's kind, a maintenance need, all clear, or no detector.
export const scSceneState = (sum, items) => {
  if (sum.level === "alert") return sum.top;
  if (sum.level === "warn") return items.some((i) => i.level === "warn" && !i.unavailable && scWarnKey(i) === "battery") ? "battery" : "check";
  return sum.level;
};

// Night picture: forced by illustration_theme, else Home Assistant's dark mode alone (a light theme keeps the day
// picture after sunset).
export const scIsNight = (hass, config) => {
  const theme = config.illustration_theme;
  if (theme === "night") return true;
  if (theme === "day") return false;
  return !!hass?.themes?.darkMode;
};

// The kinds of detector among the card's detectors, in SC_KINDS order.
export const scKindsOf = (items) => SC_KINDS.filter((k) => items.some((i) => i.kinds?.includes(k)));

// A quiet detector's light: amber and blinking for the one needing a look (the scene's --led), green for the others.
export const scLedCls = (s, kind, warn) => (s === "battery" || s === "check" ? (kind === warn ? "sc-led sc-blink" : "sc-led ok") : "sc-led");

// A detector on the ceiling (smoke, or heat with its flame), its light coloured by the scene (--led): red with its rings
// in alarm; `off`, greyed (no detector yet).
export const scCeilingDetector = (k, x, scale, { heat, alarm, off, led }) => `<g transform="translate(${x} 5) scale(${scale})">
      <path d="M-24 0h48v4q0 8.5 -9.5 8.5h-29q-9.5 0 -9.5 -8.5Z" fill="${off ? k("#e3e7eb", "#7b8694") : k("#fff", "#cfd7e0")}" stroke="${off ? "#8b98a8" : "#b3bfca"}"${off ? ' stroke-dasharray="3 2.5"' : ""}/>
      ${heat ? `<path d="M-15 9.5q-4.5 -1.5 -2 -5.2q1.8 -1.5 1.5 -3.3q4 2.8 3.8 5.6q-.3 2.7 -3.3 2.9Z" fill="${alarm ? "#ff5a1f" : "#8b98a8"}"/><path d="M7 6h10" stroke="#b3bfca" stroke-width="1.3"/>` : '<path d="M-16 6h10M6 6h10" stroke="#b3bfca" stroke-width="1.3"/>'}
      ${off ? '<circle cy="8.5" r="2.8" fill="#8b98a8"/>' : `<circle class="${led}" cy="8.5" r="8" opacity=".18"/><circle class="${led}" cy="8.5" r="2.8"/>`}
      ${alarm ? '<circle class="sc-ping" cy="8.5" r="6"/><circle class="sc-ping d2" cy="8.5" r="6"/>' : ""}
    </g>`;

// A detector on the wall, CO or gas; `alarm`: the colour of its outline, its sign and its light.
export const scWallBox = (k, kind, x, { alarm, led }) => `<g transform="translate(${x} 34)">${alarm ? `<circle class="sc-ping${kind === "co" ? " amber" : ""}" cx="12" cy="10" r="9"/>` : ""}
      <rect width="24" height="20" fill="${k("#fff", "#cfd7e0")}" rx="4" stroke="${alarm || "#b3bfca"}" stroke-width="${alarm ? 2 : 1}"/>
      ${
        kind === "co"
          ? `<text x="10.5" y="13.5" text-anchor="middle" font-size="8.5" font-weight="700" font-family="Roboto, Arial, sans-serif" fill="${alarm ? "#d96b00" : "#59636f"}">CO</text>`
          : `<path d="M10.5 4.5q6 4.5 5 8.500q-1 4.2 -5 4.200t-5 -4.200q0 -2.5 2.5 -4q1 1.5 2.5 -4.5" fill="${alarm || "#8b98a8"}"/>`
      }
      ${alarm ? `<circle class="sc-blink" cx="20" cy="4" r="1.8" fill="${alarm}"/>` : `<circle class="${led}" cx="20" cy="4" r="1.8"/>`}</g>`;

// The boiler, its pipes and, with a leak sensor, the one running to it along the floor.
export const scBoiler = (k, flame, pipe) => `<rect x="364" y="10" width="36" height="50" fill="${k("#edf1f5", "#95a0af")}" rx="3" stroke="#b3bfca"/><rect x="370" y="16" width="24" height="8" fill="#24303d" rx="1"/><text x="382" y="22.5" text-anchor="middle" font-size="6" font-weight="700" fill="#6ee7a0">1.4 bar</text><rect x="374" y="33" width="16" height="13" fill="#1c1411" rx="1.5"/>
    <path class="sc-flame" d="M378 46q-1.5 -6 4 -10q0 4 2.5 5q3.5 2 1.5 5Z" fill="${flame}"/><path d="M382 10V5" stroke="#8b98a8" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M372 60v20M382 60v20" stroke="#c0703a" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${pipe ? `<path d="M392 60v7h38" stroke="${k("#c0703a", "#a86036")}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`;

// Smoke: a cloud around the ceiling detector, drifting.
export const scSmoke = (k) => `<ellipse class="sc-glow" cx="320" cy="16" rx="56" ry="46" fill="#ff3b30" opacity=".16"/>
    ${[[292, 30, 9], [306, 24, 11], [322, 28, 13], [339, 23, 11], [352, 31, 9], [312, 38, 9], [333, 39, 10]]
      .map(([x, y, r], i) => `<circle class="sc-puff p${i % 3}" cx="${x}" cy="${y}" r="${r}" fill="${k("#7b828c", "#99a2ae")}"/>`)
      .join("")}`;

// Heat: a kitchen, a pan steaming on the cooker under the heat alarm, the air tinted orange.
export const scHeat = (k) => `<rect class="sc-haze heat" x="276" y="0" width="154" height="80"/>
    <rect x="296" y="46" width="52" height="34" fill="${k("#edf1f5", "#95a0af")}" rx="2" stroke="#b3bfca"/><rect x="296" y="46" width="52" height="5" fill="#2c3642" rx="1.5"/><rect x="302" y="56" width="40" height="19" fill="#1c222b" rx="2"/><rect x="304.5" y="58.5" width="35" height="14" fill="#f4822b" rx="1"/>
    <circle cx="304" cy="48.6" r="1.3" fill="#aeb8c4"/><circle cx="311" cy="48.6" r="1.3" fill="#ff5a1f"/><circle cx="318" cy="48.6" r="1.3" fill="#aeb8c4"/><circle cx="325" cy="48.6" r="1.3" fill="#aeb8c4"/>
    <rect x="350" y="50" width="76" height="30" fill="${k("#b98759", "#60412c")}" rx="1"/><rect x="348" y="47" width="80" height="4" fill="${k("#eef2f5", "#8b98a8")}" rx="1"/><path d="M388 52V79" stroke="${k("#8a6038", "#3d291b")}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="384" cy="64" r="1.3" fill="#ffe0b0"/><circle cx="392" cy="64" r="1.3" fill="#ffe0b0"/>
    <rect x="308" y="33" width="28" height="13" fill="#cc2f33" rx="2"/><rect x="304" y="35" width="36" height="2.6" fill="#8f1f1f" rx="1.3"/>
    <rect x="362" y="31" width="22" height="16" fill="${k("#8b98a8", "#aeb8c4")}" rx="2"/><rect x="366" y="27" width="14" height="4" fill="#59636f" rx="1"/><g transform="translate(410 47) scale(0.75)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="${k("#4aa564", "#2f7a4e")}"/><path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="${k("#2f8048", "#235e3b")}" stroke-width=".8" fill="none"/><path d="M-7 -11H7L5 0H-5Z" fill="${k("#d0744a", "#8a4a2c")}"/><rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="${k("#e08a5e", "#9b5635")}"/></g>
    ${[[310, 28], [322, 30], [334, 28], [352, 40], [398, 42]].map(([x, y], i) => `<path class="sc-wave w${i % 3}" d="M${x} ${y}q-5 -4 0 -8t0 -7"/>`).join("")}`;

// CO: the air tinted amber.
export const scCoAir = () => `<rect class="sc-haze co" x="276" y="0" width="154" height="80"/>
    ${[[300, 30], [330, 60], [352, 24], [346, 44]].map(([x, y], i) => `<path class="sc-air a${i % 3}" d="M${x} ${y}q5 -4 10 0t10 0"/>`).join("")}`;

// Gas: green fumes beside the detector.
export const scGasFumes = () => `<rect class="sc-haze gas" x="276" y="0" width="154" height="80"/>
    ${[[354, 64], [360, 50], [347, 74]].map(([x, y], i) => `<path class="sc-fume f${i}" d="M${x} ${y}q-5 -5 0 -10t0 -10"/>`).join("")}`;

// Water leak: a sink whose drain drips, the puddle spreading, the floor sensor in red.
export const scLeak = (k) => `<rect x="312" y="34" width="70" height="9" fill="${k("#edf1f5", "#aeb9c6")}" rx="3" stroke="#b3bfca"/><path d="M318 43h58q-2 13 -14 13h-30q-12 0 -14 -13Z" fill="${k("#f4f8fb", "#aeb8c6")}" stroke="#b3bfca" stroke-width=".8"/><path d="M347 34V22q0 -5 6 -5h5v5" stroke="#8b98a8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="326" y="4" width="42" height="9" fill="${k("#cfeafb", "#3c5678")}" rx="1" stroke="#b8895a" stroke-width="1.4"/><path d="M347 56v7q0 5 6 5h14v-8h63" stroke="${k("#c0703a", "#a86036")}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse class="sc-puddle" cx="356" cy="79.3" rx="42" ry="3.8" fill="#6bbdf5"/>
    <path class="sc-drip" d="M352 58q5 6 0 8.5q-5 -2.5 0 -8.5" fill="#3fa7ff"/><path class="sc-drip d2" d="M352 58q5 6 0 8.5q-5 -2.5 0 -8.5" fill="#3fa7ff"/>
    <circle class="sc-ping" cx="344" cy="74.5" r="9"/><rect x="330" y="70" width="28" height="9" fill="${k("#fff", "#cfd7e0")}" rx="4.5" stroke="#e5383b" stroke-width="2.2"/><circle class="sc-blink" cx="344" cy="74.5" r="2.3" fill="#e5383b"/>`;

// The CO and gas detectors of the kinds the card shows: the one needing a look first, by its bubble.
export const scWallBoxes = (kinds, warn) => {
  const wall = kinds.filter((x) => x === "co" || x === "gas").sort((a, b) => (b === warn) - (a === warn));
  return wall.map((x, i) => [x, 296 + 30 * i]);
};

// Maintenance: a bubble beside the detector needing a look, a low battery (battery) or an exclamation mark (fault, end of
// life, unavailable).
export const scBubble = (s, warn) => {
  const at = warn === "leak" ? "384 69" : warn === "co" || warn === "gas" ? "274 46" : "278 20";
  return `<g class="sc-bubble" transform="translate(${at})"><path d="M-10 -9H12a4 4 0 0 1 4 4V5a4 4 0 0 1 -4 4H-10a4 4 0 0 1 -4 -4V-5a4 4 0 0 1 4 -4Z" fill="#fff" stroke="#f0a43a" stroke-width="1.3"/><path d="M15 -4l7 -2.5l-7 7Z" fill="#fff" stroke="#f0a43a" stroke-width="1.3" stroke-linejoin="round"/><rect x="13.5" y="-4" width="2" height="4.5" fill="#fff"/>${
    s === "battery"
      ? `<rect x="-8.5" y="-4" width="16" height="8" fill="none" rx="1.5" stroke="#4a5563" stroke-width="1.3"/><rect x="8" y="-1.7" width="1.7" height="3.4" fill="#4a5563" rx="0.5"/><rect x="-7" y="-2.5" width="3.5" height="5" fill="#e5383b" rx="0.5"/>`
      : `<path d="M0 -5v5.5M0 5v.1" stroke="#d97800" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  }</g>`;
};

// The whole picture for a scene state, with the kinds of detector shown and the kind of the one needing a look. No
// detector at all: a ceiling one, greyed, and an empty frame on the wall.
export const scSceneSvg = (s, night, kinds = [], warn) => {
  const k = (day, dark) => (night ? dark : day);
  const steps = [0, 1, 2, 3, 4, 5]
    .map((i) => `<rect x="${222 + i * 10}" y="${73 - i * 10}" width="10" height="${7 + i * 10}" fill="${k("#d9a878", "#6b4d38")}"/><rect x="${220 + i * 10}" y="${71 - i * 10}" width="13" height="3" fill="${k("#f3e6d3", "#8b7355")}" rx=".6"/>`)
    .join("");
  const stairs = `${steps}<path d="M226 50L276 0M226 50V71" stroke="${k("#8a6038", "#4a3524")}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M238 40V60M249 29V50M260 18V40M271 7V30" stroke="${k("#8a6038", "#4a3524")}" stroke-width="1.5"/>`;
  const quiet = (kind) => (["smoke", "heat", "co", "gas", "leak"].includes(s) ? "sc-led ok" : scLedCls(s, kind, warn));
  const boxes = (alarm) => scWallBoxes(kinds, s === "co" || s === "gas" ? s : warn).map(([kind, x]) => scWallBox(k, kind, x, { alarm: kind === alarm ? (kind === "co" ? "#ff8a00" : "#e5383b") : "", led: quiet(kind) })).join("");
  const puck = kinds.includes("leak") ? `<rect x="402" y="72" width="22" height="7" fill="${k("#fff", "#cfd7e0")}" rx="3.5" stroke="#b3bfca" stroke-width="1"/><circle class="${quiet("leak")}" cx="413" cy="75.5" r="1.8"/>` : "";
  // On the ceiling: the smoke detector, the heat alarm, or both side by side.
  const up = s === "smoke" || s === "heat" ? [s] : ["smoke", "heat"].filter((x) => kinds.includes(x));
  const ceiling = kinds.length
    ? up.map((x, i) => scCeilingDetector(k, up.length > 1 ? 301 + i * 42 : 320, up.length > 1 ? 0.82 : 1, { heat: x === "heat", alarm: s === x, led: s === x ? "sc-led sc-blink" : quiet(x) })).join("")
    : scCeilingDetector(k, 320, 1, { off: true });
  const boiler = scBoiler(k, s === "co" ? "#ff9d2e" : "#3fa7ff", puck);
  const room = {
    smoke: () => `${boiler}${boxes()}${puck}${scSmoke(k)}${ceiling}`,
    heat: () => `${scHeat(k)}${ceiling}`,
    co: () => `${scCoAir()}${boiler}${ceiling}${boxes("co")}${puck}`,
    gas: () => `${scGasFumes()}${boiler}${ceiling}${boxes("gas")}${puck}`,
    leak: () => scLeak(k),
    none: () => `${ceiling}<rect x="330" y="30" width="60" height="30" fill="none" rx="4" stroke="${k("#8b98a8", "#7b8797")}" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M360 38v14M353 45h14" stroke="${k("#8b98a8", "#aeb8c4")}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(410 80)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="${k("#4aa564", "#2f7a4e")}"/><path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="${k("#2f8048", "#235e3b")}" stroke-width=".8" fill="none"/><path d="M-7 -11H7L5 0H-5Z" fill="${k("#d0744a", "#8a4a2c")}"/><rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="${k("#e08a5e", "#9b5635")}"/></g>`,
  }[s];
  return `<svg class="sc-scene" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    ${stairs}
    ${room ? room() : `${boiler}${ceiling}${boxes()}${puck}`}
    <g transform="translate(284 80)"><rect x="-7" y="-22" width="14" height="22" fill="#e5383b" rx="3"/><rect x="-3" y="-27" width="6" height="5" fill="#33302a" rx="1"/><path d="M3 -26q8 0 7 9" stroke="#33302a" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-4" y="-16" width="8" height="7" fill="#fff" rx="0.6"/></g>
    ${s === "battery" || s === "check" ? scBubble(s, warn) : ""}
  </svg>`;
};


// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".hero");
  const box = banner?.querySelector?.(".sc-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};

// The banner: the scene, the ground strip, the title and the status on the wall at the left.
export const SC_SCENE_STYLE = `
  .hero { position: relative; overflow: hidden; height: 90px; margin: -12px -12px 0; color: #2a2620;
          --led: #2fb457;
          background: linear-gradient(#fff, #fff) 0 0 / 100% 5px no-repeat, linear-gradient(#fff, #fff) 0 calc(100% - 10px) / 100% 6px no-repeat, linear-gradient(#edf5ee, #d3e6d7); }
  .hero.night { color: #fff; background: linear-gradient(#46554d, #46554d) 0 0 / 100% 5px no-repeat, linear-gradient(#3b4a57, #3b4a57) 0 calc(100% - 10px) / 100% 6px no-repeat, linear-gradient(#22302a, #2f4038); }
  .hero.sc-battery, .hero.sc-check { --led: #f08c1a; }
  .hero.sc-smoke, .hero.sc-heat { --led: #e5484d; }
  .hero.sc-none { --led: #9aa3ae; }
  /* The picture fades in after the text; --k is its scale. */
  .sc-scene { position: absolute; right: 0; bottom: 10px; width: calc(230px * var(--k, 1)); height: calc(80px * var(--k, 1)); overflow: hidden;
              -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); }
  .hero:has(.zoom) .sc-scene { right: 26px; --sf2: 14px; }
  .ground { position: absolute; left: 0; right: 0; bottom: 0; height: 10px; background: linear-gradient(#b98a5c, #b98a5c) 0 0 / 100% 1px no-repeat, repeating-linear-gradient(90deg, #dcb077 0 40px, #c79a5f 40px 41px); }
  .night .ground { background: linear-gradient(#6b5335, #6b5335) 0 0 / 100% 1px no-repeat, repeating-linear-gradient(90deg, #5b4630 0 40px, #4a3825 40px 41px); }
  .hero .htext { position: absolute; left: 12px; top: 6px; bottom: 16px; right: 152px; display: flex; align-items: center; gap: 10px; min-width: 0; flex-wrap: nowrap; }
  .hero .htext::after { content: none; }
  .hero .badge { position: relative; background: rgba(255,255,255,.72); box-shadow: 0 0 0 1px rgba(60,50,40,.14), 0 1px 3px rgba(60,50,40,.16); }
  .hero.night .badge { background: rgba(255,255,255,.12); box-shadow: 0 0 0 1px rgba(255,255,255,.14); }
  .hero .titles { flex: 1 1 auto; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; column-gap: 8px; row-gap: 2px; }
  .hero .titles > * { flex: 1 0 100%; min-width: 0; }
  /* The title, then its status pill 8 px after it, centred on it, while the whole title and the pill's whole label fit
     on that row; otherwise (measured by the card, see _fitPill) the pill on its own line under the subtitle
     (data-wrap), and its dot alone (data-dot) when even then the text would run into the floor strip. */
  .hero .trow { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .hero .title { flex: 0 1 auto; min-width: 0; color: inherit; font-weight: 600; line-height: 1.25;
                 white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .hero .hpill { flex: none; display: inline-flex; align-items: center; gap: 4px; max-width: none; min-width: 0; box-sizing: border-box;
                 padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; overflow: hidden;
                 background: color-mix(in srgb, var(--c) 18%, rgba(255,255,255,.78)); color: color-mix(in srgb, var(--c) 45%, #0d2a45); }
  .hero.night .hpill { background: color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color: color-mix(in srgb, var(--c) 35%, #ffffff); }
  .hero .hpill .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); flex: none; }
  .hero .hpill .pt { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .hero .sub { font-size: 12px; line-height: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #5b5346; }
  .hero.night .sub { color: rgba(255,255,255,.78); }
  :host([hide-title]) .hero .title { display: none; }
  .hero[data-wrap] .trow { display: contents; }
  .hero[data-wrap] .title { flex: 1 0 100%; }
  .hero[data-wrap] .sub { order: 1; }
  .hero[data-wrap] .hpill { order: 2; max-width: 100%; }
  .hero[data-dot] .hpill { padding: 5px; }
  .hero[data-dot] .hpill .pt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  /* Narrower still: only the pill's coloured dot, on the title line (its text stays its tooltip and label). */
  @container (max-width: 200px) {
    .hero .hpill { padding: 5px; }
    .hero .hpill .pt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  }
  /* The zoom button of the mini card: round, frosted, in the top right corner of the banner. */
  .hero .zoom { position: absolute; z-index: 2; top: 5px; right: 5px; margin: 0; width: 24px; height: 24px; border-radius: 50%;
                color: #33506b; background: rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7); backdrop-filter: blur(4px); }
  .hero .zoom:hover { background: rgba(255,255,255,.75); color: #33506b; }
  .hero.night .zoom { color: #fff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
  .hero.night .zoom:hover { background: rgba(255,255,255,.22); color: #fff; }
  /* Narrow card: no room for the scene beside the text, the wall alone stays. */
  @container (max-width: 340px) { .hero { --k: .75; } }
  @container (max-width: 300px) { .sc-scene { display: none; } .hero .htext { right: 36px; } }
  .sc-led { fill: var(--led); } .sc-led.ok { fill: #2fb457; }
  .sc-ping { fill: none; stroke: #e5383b; stroke-width: 1.3; transform-box: fill-box; transform-origin: center; animation: sc-ping 2s ease-out infinite; }
  .sc-ping.amber { stroke: #ff8a00; }
  .sc-ping.d2 { animation-delay: -1s; }
  .sc-glow { animation: sc-pulse 1.6s ease-in-out infinite; }
  .sc-blink { animation: sc-blink 1.2s steps(2) infinite; }
  .sc-puff { opacity: .55; animation: sc-drift 4s ease-in-out infinite; }
  .sc-puff.p1 { animation-delay: -1.3s; } .sc-puff.p2 { animation-delay: -2.6s; }
  .sc-haze { opacity: .2; animation: sc-pulse 3s ease-in-out infinite; } .sc-haze.co { fill: #ffb52e; } .sc-haze.gas { fill: #9ccc3c; } .sc-haze.heat { fill: #ff7a2e; }
  .sc-air { fill: none; stroke: #c77d00; stroke-width: 1.8; stroke-linecap: round; opacity: .55; animation: sc-drift 4s ease-in-out infinite; }
  .sc-air.a1 { animation-delay: -1.3s; } .sc-air.a2 { animation-delay: -2.6s; }
  .sc-wave, .sc-fume { fill: none; stroke-width: 2.4; stroke-linecap: round; animation: sc-rise 2.4s ease-in infinite; }
  .sc-wave { stroke: #ff6a1f; } .sc-fume { stroke: #7fae2e; }
  .sc-wave.w1, .sc-fume.f1 { animation-delay: -.8s; } .sc-wave.w2, .sc-fume.f2 { animation-delay: -1.6s; }
  .sc-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: sc-flicker .9s ease-in-out infinite alternate; }
  .sc-drip { animation: sc-drip 1.6s ease-in infinite; } .sc-drip.d2 { animation-delay: -.8s; }
  .sc-puddle { opacity: .85; transform-box: fill-box; transform-origin: center; animation: sc-spread 2.4s ease-in-out infinite; }
  @keyframes sc-ping { from { transform: scale(1); opacity: .9; } to { transform: scale(2.4); opacity: 0; } }
  @keyframes sc-pulse { 50% { opacity: .3; } }
  @keyframes sc-blink { 50% { opacity: .15; } }
  @keyframes sc-drift { 50% { transform: translate(-4px, 2px); } }
  @keyframes sc-flicker { from { transform: scaleY(.8); } to { transform: scaleY(1.1); } }
  @keyframes sc-rise { 0% { opacity: 0; transform: translateY(5px); } 40% { opacity: .85; } 100% { opacity: 0; transform: translateY(-10px); } }
  @keyframes sc-drip { from { transform: translateY(0); opacity: 1; } to { transform: translateY(14px); opacity: 0; } }
  @keyframes sc-spread { 50% { transform: scaleX(1.1); } }
  .no-blink .sc-blink, .no-blink .sc-ping, .no-blink .sc-glow { animation: none; }
  @media (prefers-reduced-motion: reduce) { .hero * { animation: none !important; } }
`;
