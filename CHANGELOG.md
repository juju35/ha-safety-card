# Changelog

## 1.12.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.11.0 - 2026-12-29

### Features
- **`fold`**: the detectors folds on its header, with the button of the mini cards. `auto` unfolds it when a detector rings or needs a look. House Card (1.12.0 or later) uses it for the open rooms; nothing changes without it.

## 1.10.1 - 2026-12-27

### Fixes
- **Header**: in a garage, the car of the picture is a new, more detailed green one.
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 1.10.0 - 2026-12-24

### Features

- `room_type`: the **terrace**, the **garden** and the **pool**, by day and by night, the detectors under the porch of the
  house (a shed, a pool house, a summer kitchen). Guessed from the area's name or icon, like the other rooms.
- An area named *Balcony* (in any language of the card) shows the loggia; only its icon did.
- `room_type: none` is called *Neutral* in the visual editor, as in the other cards.
- **The same rooms everywhere**: the furniture is the one of the banners of ha-dashboard-header, so that a room looks the same in every ha-* card: the purple sofa, the billiard table, the whole loggia with its two armchairs…

## 1.9.0 - 2026-12-24

### Features

- The detectors stand in **their room**: with an `area`, the header shows its wall, its floor and its furniture, guessed from
  the area's name or icon, by day and by night, in every state. It was the same wall for every room.
- `room_type` (both cards, the overview, also in the visual editor) picks one of twenty-three rooms, or `none` for a neutral
  one. A card for the whole home keeps its quiet wall.

## 1.8.0 - 2026-12-24

### Features

- The header puts the detectors first: drawn big, in full colour and in front of a quiet wall, instead of small ones
  around a staircase. Only the kinds of detector the card shows are drawn, and in alarm the one sounding takes the front
  of the picture with what it detects (smoke, flames, carbon monoxide, gas, water).
- A detector to look at is drawn in amber with its reason next to it: its battery, or the check it needs.

### Fixes

- The picture fades where the text begins, so that a long title or status stays readable over it.

## 1.7.0 - 2026-12-22

### Features
- The illustrated header is redrawn, day and night: the foot of a staircase with a fire extinguisher and a boiler, the detectors on the ceiling, on the wall and on the floor.
- Each state keeps its animation: smoke around the red ceiling detector, a pan steaming under the heat alarm, amber air for carbon monoxide, green fumes for gas, a sink dripping into a puddle, a bubble beside the detector needing a look. A home with smoke and heat alarms now shows both.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.6.3 - 2026-12-12

### Fixes
- **Several detectors on one gateway** (Ecowitt leak channels, Shelly inputs, alarm panel zones): they no longer merge into one tile in the gateway's room. Two or more alarms of the same kind on one device get a tile each, named after their sensor; a sensor given a room of its own in Home Assistant gets its tile in that room (overview card included); the `name` of an `entities` entry names its tile. A smoke detector's smoke, heat and gas sensors stay one tile (#39).

## 1.6.2 - 2026-12-12

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards before attaching them (one by one in the masonry view, a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded. Every card and visual editor configured so far is now redrawn, attached or not; the visual editor sets its labels and lists again once the translations are in; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load (a cold start, a network hiccup) is fetched again a few times, with a growing delay.
- **Buttons follow the ha-* charter**: Silence, Details and Test are an outline on a see-through face (no frosted fill), radius 18 px; Silence shows by a red outline, icon and text, the armed test by amber ones.

## 1.6.1 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the pill.
- Status pill: a label cut by less than a pixel is now seen — its line no longer allows half a pixel of slack (0.05 px), so the pill keeps its dot alone instead.

## 1.6.0 - 2026-12-05

### Features
- Heat detectors: binary sensors with the `heat` device class (kitchen heat alarms such as the X-Sense XH02-M) are now detectors of their own in the three cards — discovered, kept when listed under `entities`, ranked right after smoke for the banner and the alert order, with their battery, end of life, fault, test and silence read from the device like the others. The illustrated header gets a heat scene: the ceiling detector in red, the air shimmering orange and heat waves rising (#34).

## 1.5.5 - 2026-12-03

### Fixes
- **Child devices** (Home Assistant 2026.12 splits multi-outlet and multi-channel devices of Matter, ZHA, HomeKit and UniFi into child devices): an entity whose child device has no area of its own takes the area of its parent device in the area filter, so it no longer drops out of its room.

## 1.5.4 - 2026-11-27

### Fixes
- Tiles have the 10 px corner radius shared by the ha-* cards.

### Maintenance
- Dead code inherited from the light cards removed (`hide_when_off`, `only_on`, the toggle base card): nothing changes for users.

## 1.5.3 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/shared/` (entry `src/shared/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.5.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.5.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.5.0 - 2026-11-20

### Features
- Safety Mini Card visual editor: the **alarm banner** (`banner`) of its detail view can now be switched off there too, like on the full card.

### Fixes
- **The dashboard no longer jumps on state updates**: the cards were rewritten from scratch whenever one of their detectors changed (a battery level, a CO reading) — the banner's picture redrawn and its animations restarted, every tile replaced. They are now patched in place: only the changed texts and colours are written, the picture and tiles stay the same, and an update of an entity the card does not show changes nothing.
- The status pill is placed again once Home Assistant's card frame has rendered: measured in a still-empty frame, it went to a line of its own after each rewrite (the mini card jumped between 72 and 100 px) and, after the first display, could stay on the wrong line until the next update.

- Safety card: excluding one alarm sensor of a combined detector (`exclude`) now leaves the whole detector out, as on the overview card (a sensor of it listed in `include` brings it back); it used to keep the detector with its other sensors.
- Safety Mini Card: half a section wide (6 columns) by default, like the other ha-* mini cards; it still takes the full card's width once zoomed in.

### Maintenance
- New browser test: state updates leave the cards' nodes and height alone, and a tile still opens its details once.
- Tests: each source file is evaluated as its own script, so coverage is reported per file (shared code, safety card, overview card); new test of the overview's room details.

## 1.4.0 - 2026-11-18

### Features
- Safety overview card: new `hide_when_clear` option (also in the visual editor), as on the safety card — the whole card hides while every detector of the home is fine and shows again on its own at the first alarm or maintenance need; it stays visible in the card editor preview.

## 1.3.2 - 2026-11-18

### Fixes
- Safety overview card with the illustrated header: no more empty strip under the banner when no room is shown (nothing to report).

## 1.3.1 - 2026-11-18

### Fixes
- Safety mini card with the illustrated header: no more empty white strip under the banner when there is no chip to show (nothing to report).

## 1.3.0 - 2026-11-18

### Features
- **Illustrated header on the safety overview card**, left out of 1.2.0: the same animated hallway as the safety card (90 px, parquet strip, night picture, `blink`/reduced motion), drawn for every detector of the home. The status pill sits after the title; under it, the rooms sounding or, without an alarm, the chips counting the maintenance needs; the detail button is the round frosted button in the banner's top right corner. `illustration` and `illustration_theme` work as on the safety card and are in the visual editor; `illustration: false` keeps the classic header.

## 1.2.3 - 2026-11-18

### Fixes
- Hidden cards (`hide_when_clear`) no longer leave an empty slot in a sections view; they stay visible in the card editor preview.

## 1.2.2 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.2.1 - 2026-11-18

### Fixes
- The illustrated header draws only the kinds of detector the card shows: a lone water leak sensor gets its pipe and floor sensor, without the ceiling smoke detector; quiet carbon monoxide and gas detectors sit on the wall. With a maintenance need, only the detector concerned lights amber and the bubble points at it.

## 1.2.0 - 2026-11-17

### Features
- **Illustrated header** on the safety card and the safety mini card (90 px on both): an animated hallway on a parquet strip, the title and the status on the wall at the left, the detectors drawn big at the right. The scene follows the state of the home: all clear, smoke, carbon monoxide, gas, water leak, low battery or another maintenance need. The icon badge is coloured by the status, day and night. Night when `sun.sun` is below the horizon or with the dark theme (even while the sun is up), or forced with `illustration_theme: day | night`; `illustration: false` keeps the classic header. Animations stop with `blink: false` (alarm ones) or when the system asks for reduced motion. Both options are in the visual editors.
- On the illustrated header the status is a pill right after the title (the alarm, the count to check or all clear, in the status colour), beside the title only while the whole title and the pill's whole label fit on that row (measured in the real fonts, so in every language), otherwise on its own line under the subtitle, keeping its dot alone when even that would not fit above the floor strip and below 200 px; the classic header (`illustration: false`) moves its pill to a line of its own by the same measure; the subtitle names the detectors sounding or needing a look. The mini card's zoom button is a small round frosted button in the top right corner of the banner.

## 1.1.0 - 2026-11-16

### Features
- **Water leak detectors** are now discovered alongside smoke, carbon monoxide and gas: any `moisture` binary sensor (Aqara, Fibaro, Shelly, Zigbee, Z-Wave…) shows as a detector, in red when wet (*Water leak*), with its battery and maintenance read like the others. No configuration needed; `exclude` or `entities` still apply.

## 1.0.1 - 2026-11-16

### Fixes
- Overview tiles keep a neutral background at every level (tile look B); the state reads from the tinted icon badge, the coloured state line and the per-detector chips. An alarm still stands out in red without tinting the whole tile.

## 1.0.0 - 2026-11-14

### Features
- **Safety card** (`custom:safety-card`): the smoke, carbon monoxide and gas detectors of the whole home or of a room, one tile per detector (all the alarm sensors of a device on one tile). Alarms first, in red and blinking, with how long they have been sounding; an **alarm banner** under the header with where, since when, the other detectors sounding, a **Silence** button (the devices' own silence buttons) and a **Details** button.
- **Maintenance**: a low battery (under `battery_threshold`, 20 % by default, or a *battery low* binary sensor), an end of life, a fault or an unavailable detector needs a look (orange); the header counts them. Quiet detectors show their carbon monoxide level when they report one.
- **Test all**: when the detectors have a test button and no alarm is on, a first tap arms the button for 5 seconds, the second one presses every test button.
- **Safety mini card** (`custom:safety-mini-card`): the detectors on two lines, only the alarms and the detectors needing a look as pills, with a zoom to the full card.
- **Safety overview card** (`custom:safety-overview-card`): every room with a detector, coloured by its most serious one, with a chip per detector; the rooms needing a look first, a detail button for every room, header chips counting the low batteries, the detectors to replace, the faults and the unavailable ones. A tap on a room unfolds its safety card.
- Options: `area`, `title`, `show_title`, `navigation_path`, `columns`, `layout` (`compact` or `tiles`), `only_alerts`, `hide_when_clear`, `banner`, `test_button`, `blink`, `battery_threshold`, `include`, `exclude`, `entities`, `language`; on the overview `sort`, `zoom`, `exclude_areas`, `rooms`. All in the visual editor.
- Labels in 22 languages (English in the bundle, the others loaded on demand), light and dark themes, screenshots and alarm animations in both.
