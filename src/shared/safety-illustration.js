// ── Safety illustration ──────────────────────────────────────────────────────
// Shared by the safety cards and the overview.
// The state the header's picture shows, its day or night, and the banner's styles; the picture itself is drawn in
// banner-scene.js: the wall and the floor over the 90 px banner, the detectors at its right edge, fading in after the text.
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
  const to = Math.round(Math.min(Math.max(end - box.left + 14, 34), box.width * limit));
  banner.style.setProperty("--sf0", `${Math.max(0, to - 34)}px`);
  banner.style.setProperty("--sf1", `${to}px`);
};

// The banner: the scene, the ground strip, the title and the status on the wall at the left.
export const SC_SCENE_STYLE = `
  .hero { position: relative; overflow: hidden; height: 90px; margin: -12px -12px 0; color: #17202c; background: #e4f1e7; }
  .hero.night { color: #f2f5fa; background: #1f2b27; }
  .sc-walls { position: absolute; inset: 0; }
  /* The scene (256 × 90, and 30 more above) fades in after the text; --k is its scale, it stands on the floor's edge. */
  .sc-scene { position: absolute; right: 0; bottom: calc(10px * (1 - var(--k, 1))); width: calc(256px * var(--k, 1)); height: calc(120px * var(--k, 1)); overflow: hidden;
              -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); }
  .hero .htext { position: absolute; left: 12px; top: 6px; bottom: 16px; right: calc(196px * var(--k, 1)); display: flex; align-items: center; gap: 10px; min-width: 0; flex-wrap: nowrap; }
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
  .hero .sub { font-size: 12px; line-height: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #3f4b5b; }
  .hero.night .sub { color: #c3ccda; }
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
  @container (max-width: 419px) { .hero { --k: .84; } }
  @container (max-width: 359px) { .hero { --k: .7; } }
  @container (max-width: 300px) { .sc-scene { display: none; } .hero .htext { right: 36px; } }
  .sc-blink { animation: sc-blink 1.2s steps(2) infinite; }
  .sc-ring { fill: none; stroke-width: 3; stroke-linecap: round; animation: sc-ring 1.4s ease-out infinite; }
  .sc-ring.r1 { animation-delay: .25s; }
  .sc-puff { animation: sc-drift 4s ease-in-out infinite; }
  .sc-puff.p1 { animation-delay: -1.3s; } .sc-puff.p2 { animation-delay: -2.6s; }
  .sc-wave, .sc-fume { fill: none; stroke-width: 4; stroke-linecap: round; animation: sc-rise 2.4s ease-in infinite; }
  .sc-wave { stroke: #ff7a1a; } .sc-fume { stroke: #6fae12; stroke-width: 5; opacity: .6; }
  .sc-wave.w1, .sc-fume.f1 { animation-delay: -.8s; } .sc-wave.w2, .sc-fume.f2 { animation-delay: -1.6s; }
  .sc-drip { animation: sc-drip 1.6s ease-in infinite; } .sc-drip.d1 { animation-delay: -.8s; }
  .sc-puddle { transform-box: fill-box; transform-origin: center; animation: sc-spread 2.4s ease-in-out infinite; }
  @keyframes sc-ring { 0% { opacity: .25; } 35% { opacity: 1; } 100% { opacity: .25; } }
  @keyframes sc-blink { 50% { opacity: .15; } }
  @keyframes sc-drift { 50% { transform: translate(-4px, 2px); } }
  @keyframes sc-rise { 0% { opacity: 0; transform: translateY(5px); } 40% { opacity: .85; } 100% { opacity: 0; transform: translateY(-10px); } }
  @keyframes sc-drip { from { transform: translateY(0); opacity: 1; } to { transform: translateY(26px); opacity: 0; } }
  @keyframes sc-spread { 50% { transform: scaleX(1.05); } }
  .no-blink .sc-blink, .no-blink .sc-ring { animation: none; }
  @media (prefers-reduced-motion: reduce) { .hero * { animation: none !important; } }
`;
