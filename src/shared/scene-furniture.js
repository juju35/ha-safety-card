// ---------------------------------------------------------------------------
// The furniture of the rooms, kept quiet behind the detectors
// ---------------------------------------------------------------------------
import { fadedIn, muted, nextId } from "./scene-kit.js";

// The furniture of each place, 230 × 80 (x 200 to 430): `{day|night}` where the two differ. Drawn in full colour here,
// muted towards the wall by decorSvg().
export const DECOR_PARTS = {
  bathroom: `<path d="M224 54h76v10q0 13 -12 13h-52q-12 0 -12 -13Z" fill="{#fff|#aeb8c6}" stroke="#c3ccd6"/>
    <rect x="220" y="51" width="84" height="5" fill="{#fff|#c4cdd8}" rx="2.5" stroke="#c3ccd6" stroke-width=".8"/>
    <path d="M232 77v3M292 77v3" stroke="#8b98a8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M232 51V26q0 -5 6 -5h6" stroke="#8b98a8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M240 21h10l2 5h-14Z" fill="#8b98a8"/>
    <path d="M241 29v14M245 30v15M249 29v14" stroke="#7cc4ee" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.5 3"/>
    <circle cx="258" cy="49" r="6" fill="#fff" opacity=".92" stroke="#cfe6f2" stroke-width=".6"/>
    <circle cx="268" cy="47" r="7" fill="#fff" opacity=".92" stroke="#cfe6f2" stroke-width=".6"/>
    <circle cx="279" cy="49" r="6" fill="#fff" opacity=".92" stroke="#cfe6f2" stroke-width=".6"/>
    <circle cx="288" cy="50" r="4" fill="#fff" opacity=".92" stroke="#cfe6f2" stroke-width=".6"/>
    <rect x="268" y="12" width="28" height="22" fill="{#cfeafb|#3c5678}" rx="10" stroke="#fff" stroke-width="1.6"/>`,
  bedroom: `<rect x="222" y="38" width="8" height="42" fill="{#a87447|#5b4130}" rx="2"/>
    <rect x="226" y="60" width="92" height="14" fill="{#8fa8e8|#4a5a94}" rx="3"/>
    <rect x="228" y="54" width="28" height="10" fill="#fff" rx="4"/>
    <path d="M254 56h60q5 0 5 6v8h-65Z" fill="{#5f7fd8|#38488a}"/>
    <path d="M254 63q30 5 65 0" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>
    <rect x="226" y="73" width="92" height="3" fill="{#a87447|#5b4130}" rx="1"/>
    <path d="M230 76v4M315 76v4" stroke="{#8a5a34|#3d2b1f}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="236" y="12" width="34" height="22" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <circle cx="253" cy="23" r="6" fill="#c9b8ff"/>`,
  hallway: `<rect x="228" y="14" width="20" height="24" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <path d="M230 36l6 -9l4 4l3 -3l4 8Z" fill="#e2574c"/>
    <circle cx="242" cy="21" r="2.2" fill="#ffd166"/>
    <rect x="254" y="10" width="20" height="24" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <path d="M256 32l6 -9l4 4l3 -3l4 8Z" fill="#4f86c6"/>
    <circle cx="268" cy="17" r="2.2" fill="#ffd166"/>
    <rect x="280" y="16" width="20" height="24" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <path d="M282 38l6 -9l4 4l3 -3l4 8Z" fill="#6bb04f"/>
    <circle cx="294" cy="23" r="2.2" fill="#ffd166"/>
    <rect x="236" y="56" width="66" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <path d="M242 60v20M296 60v20" stroke="{#a57a4e|#5b4130}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M262 56q-5 -8 0 -13h6q5 5 0 13Z" fill="#4fb3a4"/>
    <path d="M265 43q-4 -8 -8 -9M265 43v-12M265 43q4 -8 8 -9" stroke="#4aa564" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="278" y="51" width="14" height="5" fill="#8f6bd0" rx="1"/>
    <ellipse cx="270" cy="79.5" rx="44" ry="1.5" fill="#e8705a"/>`,
  kitchen: `<rect x="226" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="228" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="242" cy="23" r=".9" fill="#fff"/>
    <rect x="248" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="250" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="264" cy="23" r=".9" fill="#fff"/>
    <rect x="270" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="272" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="286" cy="23" r=".9" fill="#fff"/>
    <rect x="222" y="55" width="104" height="25" fill="{#a6cad4|#4b6a7d}"/>
    <rect x="219" y="52" width="110" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <rect x="226" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M233 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="251" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M258 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="276" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M283 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="301" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M308 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="277" y="59" width="22" height="20" fill="#2c3642" rx="1.5"/>
    <rect x="280" y="65" width="16" height="10" fill="#ff9d4a" rx="1"/>
    <rect x="279" y="49.5" width="18" height="2.5" fill="#20262e" rx="1"/>
    <rect x="282" y="42" width="12" height="8" fill="#e2503c" rx="1.5"/>
    <rect x="281" y="40.5" width="14" height="2.2" fill="#c23d2b" rx="1"/>
    <path d="M286 38q-2 -3 0 -5M291 38q-2 -3 0 -5" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M236 52V44q0 -4 5 -4t5 4" stroke="#8b98a8" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  laundry: `<rect x="224" y="40" width="31" height="40" fill="{#edf1f5|#95a0af}" rx="2.5" stroke="#b3bfca"/>
    <rect x="227" y="43" width="11" height="4" fill="#24303d" rx="1"/>
    <circle cx="249" cy="45" r="1.7" fill="#8b98a8"/>
    <circle cx="239.5" cy="63" r="10.5" fill="{#eef2f6|#c4cdd8}" stroke="#9fabb7" stroke-width="1.4"/>
    <circle cx="239.5" cy="63" r="7.5" fill="#24405f"/>
    <path d="M232 64q4 -3 7.5 0t7.5 0a7.5 7.5 0 0 1 -15 0Z" fill="#58c1ff"/>
    <rect x="258" y="40" width="31" height="40" fill="{#edf1f5|#95a0af}" rx="2.5" stroke="#b3bfca"/>
    <rect x="261" y="43" width="11" height="4" fill="#24303d" rx="1"/>
    <circle cx="283" cy="45" r="1.7" fill="#8b98a8"/>
    <circle cx="273.5" cy="63" r="10.5" fill="{#eef2f6|#c4cdd8}" stroke="#9fabb7" stroke-width="1.4"/>
    <circle cx="273.5" cy="63" r="7.5" fill="#24405f"/>
    <path d="M266 64q4 -3 7.5 0t7.5 0a7.5 7.5 0 0 1 -15 0Z" fill="#ffb36b"/>
    <rect x="222" y="22" width="70" height="3" fill="{#c99a68|#7a5a40}" rx="1"/>
    <rect x="228" y="10" width="9" height="12" fill="#3fb8e8" rx="2"/>
    <rect x="230.5" y="7" width="4" height="3" fill="#fff" rx="0.8"/>
    <rect x="240" y="10" width="9" height="12" fill="#ff7a90" rx="2"/>
    <rect x="242.5" y="7" width="4" height="3" fill="#fff" rx="0.8"/>
    <rect x="252" y="10" width="9" height="12" fill="#ffc531" rx="2"/>
    <rect x="254.5" y="7" width="4" height="3" fill="#fff" rx="0.8"/>
    <rect x="268" y="14" width="20" height="8" fill="#8fd0b0" rx="2"/>
    <path d="M296 62h28l-3 18h-22Z" fill="{#c99a68|#7a5a40}"/>
    <path d="M298 68h24M299 74h22" stroke="{#a57a4e|#5b4130}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M298 62q2 -8 9 -5q4 -5 9 0q6 -1 6 5Z" fill="#fff"/>`,
};

// The furniture of a place, muted, fading in after the text (`fade`), with a clearing behind the subject (`clear`:
// x, y and the two radii).
export const decorSvg = (k, name, dx = 0, m = undefined, clear = [344, 36, 82, 38], fade = true) => {
  const parts = DECOR_PARTS[name].replace(/\{([^{}|]*)\|([^{}|]*)\}/g, k("$1", "$2"));
  let g = `<g transform="translate(${dx} 0)">${muted(k, parts, m ?? undefined)}</g>`;
  if (fade) g = fadedIn(g);
  if (!clear) return g;
  const id = nextId();
  const [x, y, rx, ry] = clear;
  return `${g}<radialGradient id="${id}"><stop offset="0" stop-color="${k.wall}" stop-opacity=".95"/><stop offset=".62" stop-color="${k.wall}" stop-opacity=".8"/><stop offset="1" stop-color="${k.wall}" stop-opacity="0"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
};
