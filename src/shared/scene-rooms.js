// ── Room types ───────────────────────────────────────────────────────────────
// The room behind the detectors (`room_type`, guessed from the area's name or icon): its wall, its floor and its furniture;
// `none` for a neutral room.
export const SC_ROOM_TYPES = ["living", "bedroom", "kids", "kitchen", "dining", "bathroom", "toilets", "hallway", "entry", "office", "laundry", "loggia", "garage", "nursery", "teen", "guest", "cinema", "gym", "games", "workshop", "cellar", "attic", "veranda", "terrace", "garden", "pool"];
// In the open air: the detectors hang from the porch of the house.
export const SC_OPEN_AIR = ["terrace", "garden", "pool"];

// The room type from the area's name (any language the cards speak, French and English first), else its icon.
export const SC_ROOM_NAMES = [
  [/\bl[oó]gg?i[ae]\b|loggja|lod[žz]|\blo[žđ]a\b|лод[жђ]|лођ|λ[οό]τζ/i, "loggia"],
  [/nursery|\bbaby|b[ée]b[ée]|neonat|cameretta/i, "nursery"],
  [/enfant|kids?\b|child|playroom|jeux|kinder/i, "kids"],
  [/salle (de |d.)?(bains?|eau)|bath|douche|shower|bad\b|badezimmer|ba[ñn]o/i, "bathroom"],
  [/toilettes?|\bw\.?c\b|toilet|lavabo/i, "toilets"],
  [/\bado(s|lescente?s?)?\b|\bteen|jugendzimmer/i, "teen"],
  [/\bamis?\b|invit[ée]|\bguest|g[äa]stezimmer|hu[ée]sped|ospiti|logeer/i, "guest"],
  [/(sala (de |da )?|home ?)cin[eé]|home ?theat|heimkino/i, "cinema"],
  [/salle de (sport|gym|muscu)|sala (de )?(fitness|gimnasio)|fitness|\bgym\b|palestra|gimnasio/i, "gym"],
  [/billard|billiard|game ?room|games room|sala (de |da )?(juegos|jogos|giochi)/i, "games"],
  [/salle [àa] manger|dining|esszimmer|comedor/i, "dining"],
  [/buanderie|cellier|laundry|utility|waschk/i, "laundry"],
  [/cuisine|kitchen|k[üu]che|cocina|cucina|keuken/i, "kitchen"],
  [/entr[ée]e|entrance|entry|foyer|vestibul|eingang/i, "entry"],
  [/couloir|hall|corridor|palier|landing|flur|pasillo/i, "hallway"],
  [/chambre|bedroom|schlafzimmer|dormitorio|camera da letto|slaapkamer/i, "bedroom"],
  [/salon|s[ée]jour|living|lounge|wohnzimmer|sala/i, "living"],
  [/bureau|office|study|b[üu]ro|despacho|ufficio/i, "office"],
  [/garage|carport/i, "garage"],
  [/atelier|workshop|werkstatt|\btaller\b|officina|werkplaats/i, "workshop"],
  [/cin[ée]ma/i, "cinema"],
  [/\bcaves?\b|cellar|basement|sous-?sol|keller|cantina|bodega|s[óo]tano/i, "cellar"],
  [/grenier|combles|attic|\bloft\b|dachboden|desv[áa]n|\b[áa]tico\b|soffitta|zolder/i, "attic"],
  [/v[ée]randa|conservatory|sun ?room|winter ?g[aä]rten|winter ?garden|jardin d.hiver|jard[ií]n de invierno|serre\b/i, "veranda"],
  [/balc[oó]n|balk[oó]n|\bvaranda|\baltan|erk[ée]ly|балкон|μπαλκ[οό]ν/i, "loggia"],
  [/piscine|\bpool|swimming|schwimmbad|piscina|zwembad/i, "pool"],
  [/terras|terraza|terraz|\bpatio\b/i, "terrace"],
  [/jard[ií][nm]|garden|\bgarten|giardin|\btuin\b|back ?yard|\byard\b|potager/i, "garden"],
];
export const SC_ROOM_ICON_TYPES = [
  [/balcony/, "loggia"],
  [/baby|cradle/, "nursery"],
  [/teddy|toy|human-child/, "kids"],
  [/theater|projector/, "cinema"],
  [/dumbbell|weight-lifter/, "gym"],
  [/billiards|bullseye/, "games"],
  [/bed/, "bedroom"],
  [/sofa|television|tv/, "living"],
  [/silverware|stove|fridge|chef|pot-steam|kitchen/, "kitchen"],
  [/table-chair|table-furniture/, "dining"],
  [/shower|bathtub|bath/, "bathroom"],
  [/toilet/, "toilets"],
  [/washing-machine|tumble-dryer|hanger/, "laundry"],
  [/door/, "entry"],
  [/desk|laptop|monitor|briefcase/, "office"],
  [/garage|car\b|car-/, "garage"],
  [/hammer|toolbox|saw-blade/, "workshop"],
  [/barrel|bottle-wine/, "cellar"],
  [/home-roof/, "attic"],
  [/mdi:pool/, "pool"],
  [/umbrella-beach|grill|table-picnic/, "terrace"],
  [/tree|flower|grass|sprout|shovel/, "garden"],
];
export const scGuessRoomType = (area) => {
  if (!area) return null;
  const name = `${area.name || ""} ${area.area_id || ""}`;
  const byName = SC_ROOM_NAMES.find(([re]) => re.test(name));
  if (byName) return byName[1];
  const byIcon = area.icon && SC_ROOM_ICON_TYPES.find(([re]) => re.test(area.icon));
  return byIcon ? byIcon[1] : null;
};
// `room_type` when set (`auto` or unset: guessed). Null when there is no room to tell (the whole home, a name that says
// nothing): the picture then goes with what the detectors say.
export const scRoomType = (config, area) => {
  const t = config?.room_type;
  if (t === "none" || SC_ROOM_TYPES.includes(t)) return t;
  return scGuessRoomType(area);
};
