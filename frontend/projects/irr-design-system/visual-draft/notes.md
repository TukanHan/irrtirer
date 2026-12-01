# irr-design-system - visual draft: notes

Working notes and source material for the visual language: what was liked, observed and decided along the way. Kept whole; the synthesis lives in `synthesis.md`.

## Materials

### Batch 1 - the app itself

Likes:

- Dark theme overall: dark surfaces, not pure black, drifting towards blue.
- Blue as the highlight color; works across shades.
- Yellow as a possible secondary accent (no place for it in the system yet; already appears in the language menu radio and the canvas shapes).
- Neon glow effects (form fields, pill buttons) - but they light up differently per component, with no rule for which state changes what.
- Subtle shadows (e.g. the toolbar casting onto the canvas); strength is reduced in light theme by hand.
- The active-canvas look: dark grid, neon strokes, translucent fills, triangulation mesh (dark theme only).

Dislikes:

- Light theme as a whole: state colors are not distinct, not consistent, no character. Layout is fine.
- Pulsing glow animations on the early buttons - now feel kitschy.

Palette in use: blue, gray, red (red only because it has to be there).

Observations:

- Form field: hover and focus look the same (both blue glow); invalid already glows at rest, so invalid + hover/focus barely differ. Breaks `states/state-model` (every combination distinguishable).
- Glow differs per family: tight glow on form fields, wide halo on pill buttons, none on nav.
- Top nav: every link is blue, current or not, so blue stops meaning "highlight". Current is marked by a pill background + bold; hover by a darker pill.
- Side nav current: blue icon + lighter background - a different recipe than top nav current.
- One pill button has an orange border (variant or state? to check in inventory).

Hypotheses (not decisions):

- The character comes from emitted light (glow, neon strokes), which only reads on a dark background. Light theme fails because the same channel is reused there instead of translated (e.g. glow -> solid colored ring or tinted fill).
- Dark is the native theme; light is its translation.
- Glow works as a rare, meaningful channel (one state or one role), not as decoration on everything.
- The canvas language (neon stroke + translucent fill on a dark grid) is a candidate source of the library's identity.

### Batch 2 - creative web experiments

Side projects (WebGL, shaders, storytelling pages). A possible future direction for the app or active-canvas, not a current requirement.

Likes:

- WebGL particles: small blue glowing points drifting on a near-black navy background. Same palette as the app's dark theme.
- Courage in typography: huge display type and text effects give a cinematic feel; the app's about pages are "big" but still timid.
- Browser noise / grain (even static) adds character.
- Parallax as a mechanism; leaving Roboto (serif display faces, wide letter-spacing).
- Storytelling page: shader background, animation, huge glowing serif type, dynamics that build with the story.
- Glass header: dark translucent menu over an image, rounded, soft highlight on the hovered item.

Observations:

- Recurring motif across both batches: light in darkness - glowing particles, glowing text, eclipse ring, neon canvas strokes, glow on controls.
- Recurring color pair: cold blue + warm orange/amber/yellow (cow page, black hole, canvas shapes, the orange-bordered button, the yellow radio).
- Glass header marks current with brighter text, not with color; others are muted gray. Blue stays free for the accent.
- Glass works there because a busy image lies behind it. In the app, glass has nothing to blur on plain surfaces.

Hypotheses (not decisions):

- Two registers: functional (the tool - quiet, consistent, components) and expressive (about pages, heroes, storytelling - display type, ambient backgrounds, motion). The library owns the functional one fully; the expressive one maybe only as typography roles and backgrounds.
- An ambient background (particles, shader, grain) would give glass a reason to exist.
- Grain fits glass: frosted surfaces with subtle noise are a known pairing and hide gradient banding.
- Secondary accent is warm (amber/yellow), complementing blue.

### Batch 3 - references from the web

Likes:

- Claude chat input: one main object, secondary functions and info as supporting actors woven around it; no emptiness (unlike the app).
- VS Code hover card and context menu: glass.
- Aceternity UI site, in both themes.
- Awwwards sites in general; e.g. Revert: HTML + canvas blended.
- Play of light, shadow, contrast and outline.

Doubt raised: quiet controls may not deliver the look sought, since expression comes from content.

Observations:

- Claude input: a single surface one step lighter than the background, hairline border, generous radius. Secondary info sits outside it as small muted text. Accent only on a tiny element (spinner).
- VS Code overlays: translucent, blurred, hairline light border, rounded; hovered item gets a lighter fill. Glass reads because code and diff colors lie behind.
- Aceternity light: near-white, hairline borders, layered cards with soft shadows, tight large display type, one saturated blue CTA. Character without tinted grays.
- Revert: dark teal-black with a particle field, huge geometric sans, a solid accent block behind one highlighted word, muted body text, one minimal outlined control.

Hypotheses (not decisions):

- Quiet is not bland: in every reference the controls are quiet but crafted. Quality lives in details - lightness steps between surfaces and text levels, hairline borders, precise soft shadows, one accent used sparingly.
- Glass belongs to floating layers (menu, tooltip, hover card), which float over content (the canvas). One of the four existing groups maps to it directly.
- Light theme follows the Aceternity model: hairlines + soft shadows + one saturated accent.
- The app's "emptiness" is partly layout (outside the library), partly missing tools for secondary information (muted text levels, nested surfaces).

### Batch 4 - late additions

Likes:

- Framed fields whose glow pulses through a gradient of chosen colors (common on AI sites, e.g. Angular's tutorial card). Tried on buttons, overdone; maybe for an extraordinary condition, not always.
- Storybook's resize handle: a thin bright blue line with a soft blue glow under it. The original inspiration for the field hover glow; the essence got lost in later reworks.
- Text highlights: a gradient or animation on an emphasized text fragment (Angular's gradient links), sometimes a white shimmer wave.
- Text glow in general.

Hypotheses (not decisions):

- Animated gradient = "something special is happening" (e.g. mosaic generation running, a long process), never an interaction state. Rare by definition, so it stays special.
- The Storybook essence is a directional glow: a thin bright line plus a small soft bloom, not a ring with a halo all around.
- Gradient and shimmer text belong to the expressive register; in the functional one a shimmer may mark loading.

Aceternity references (original inspiration for fields and buttons):

- Signup form: dark fields one step lighter than the background, hairline border; focus is a thin blue line with a soft glow along the bottom edge only. Confirms the directional glow from Storybook.
- Button: dark pill, hairline border tinted blue, faint inner glow.

## Inventory

How each family uses the visual channels today (from the stylesheets and the `States` stories).

| Family                 | Surface / border                                            | Hover                                | Focus                    | Active                         | Persistent state                               | Disabled    |
| ---------------------- | ----------------------------------------------------------- | ------------------------------------ | ------------------------ | ------------------------------ | ---------------------------------------------- | ----------- |
| Framed button          | control surface, 1px border (tinted for accent/danger)      | blurred halo behind + text glow      | rotating conic glow      | fill tinted 5% with glow color | -                                              | opacity 0.5 |
| Flat button            | none                                                        | overlay 5% (glow color) + text glow  | overlay 10% + text glow  | overlay 15% + bold             | -                                              | opacity 0.5 |
| Flat link              | none, always blue text with glow                            | as flat button                       | as flat button           | as flat button                 | current: overlay 15% + bold (= active)         | -           |
| Menu item              | none, muted text with faint glow                            | overlay 5% (text color), text strong | overlay 10%, text strong | overlay 15%                    | -                                              | opacity 0.5 |
| Side nav item          | none, square corners, muted text                            | overlay 5% (blue), text strong       | overlay 10%, text strong | overlay 15%, thinner icon      | current: blue text + 10% blue fill + text glow | opacity 0.5 |
| Form field             | field surface, 1px border, 6px radius                       | colored ring 60% + soft glow         | colored ring 100% + glow | -                              | invalid: red ring + glow at rest               | opacity 0.5 |
| Panels (menu, tooltip) | glass: 70% surface, blur 8px, 70% border, large soft shadow | -                                    | -                        | -                              | -                                              | -           |

Findings:

- A de facto rule exists: interaction = overlay at 5 / 10 / 15% (flat, menu, side nav). But the overlay color differs (glow color / text color / blue), and framed button and form field use glow instead.
- Glow has four forms: text shadow, halo behind (framed hover), rotating conic gradient (framed focus), box-shadow ring (field).
- No focus ring anywhere; focus is a stronger overlay or a stronger glow, so it is hard to tell from hover (field: ring 60% vs 100%).
- `current` collides with `:active` in flat link (both overlay 15% + bold). Side nav marks current with a separate recipe.
- Naming clash: `variant="accent"` is blue in flat button and orange in framed button; token `--ids-color-accent` is orange, `--ids-color-highlight` is blue.
- Light theme: `--ids-color-text-highlight` is gray, so blue text disappears; colored glow barely shows on light surfaces (field hover/focus look like rest).
- Blue steps are inverted between themes: light uses the lighter blue, dark the darker one.
- Neutrals are pure grays; the blue drift liked in the app does not exist in the palette.
- Radius: pill for actions, 6px for fields and panels, none for side nav.
- Disabled is consistent everywhere (opacity 0.5).

## Topics

### 1. Character

**Decision:** Quiet, crafted controls; light is a rare, meaningful channel. Dark is native, light theme is its translation.

- Base: quiet controls; quality in details (lightness steps, hairlines, precise shadows).
- Glass: material of floating layers only (→ topic 2).
- Glow: thin, on a line or on the text/icon itself, never a halo around a box; reserved for a few states (→ topic 5); animated gradient only for extraordinary conditions.
- Expressive register (display type, ambient backgrounds) stays separate.

### 2. Surfaces and depth

**Decision (working):** Depth by lightness; shadow only for what lies over content.

- Levels differ by lightness (higher = lighter in dark theme) plus a hairline border.
- Shadow marks "floats over content": subtle for panels over the canvas, clear for floating layers. Nested elements (fields inside a panel) get none.
- Floating layers: glass + clear shadow.
- Light theme: white surfaces, hairlines, soft shadows.

### 3. Shape and borders

**Decision (working):** Radius by role.

- Actions (buttons): pill.
- Fields, panels, menus and the items inside them: one shared medium radius (no concentric reduction).
- Borders: one barely visible hairline (1px) on every surface and framed control; strength differs per theme (fainter in dark, where lightness steps already separate levels; stronger in light). Shadow per topic 2. No light edge / top highlight.
- Both framed and borderless buttons stay (→ topic 7).

### 4. Color

**Decision (working):** Blue is the single accent of controls.

- Blue: the accent (takes the name `accent`).
- Warm amber/yellow: kept in reserve, no role yet; candidate if an "extraordinary" role appears.
- Red: errors only.
- Content colors (canvas sectors: random hue, neon) stay outside the UI palette.
- Neutrals drift slightly cool in both themes. Strength reference: the app's `#1e2023` (barely perceptible, not navy).
- Light theme follows the Aceternity model: cool off-white background, white layered surfaces, soft shadows, a full saturated blue (glow translates into solid color, → topic 5).
- Light theme is a translation, not an inversion: per-theme values (accents included) are chosen independently in the semantic layer, sharing only the role.

### 5. States

**Decision (working):** State grammar - each channel has one meaning across the whole system.

| Meaning                       | Channel                                                                                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Hover                         | Neutral: overlay or brighter border; text brightens. Never blue.                                                                          |
| Active                        | Physical press (element sinks slightly).                                                                                                  |
| Focus                         | Blue light: directional line along the bottom (fields, framed buttons), text glow (borderless buttons, nav items). Field label brightens. |
| Current (nav, tabs, side nav) | Group indicator: one glowing line/bar that slides between items. Current text full, others muted.                                         |
| Invalid                       | The light turns red: faint red line at rest, full with bloom on focus.                                                                    |
| Open                          | Motion: chevron rotates.                                                                                                                  |
| Primary action (one per view) | Blue border with a faint inner glow - where blue lives at rest.                                                                           |
| Danger variant                | Like the primary action, in red.                                                                                                          |
| Extraordinary                 | Animated gradient.                                                                                                                        |
| Disabled                      | Fade (opacity), as today.                                                                                                                 |

- Light theme translates light into solid color: thicker line, blue text instead of text glow.
- No classic focus rings.
- Text and labels are never blue at rest.
- Mock reference: `states-grammar.html`. Whole accepted as a starting point; details (colors, shadows, press) to be tuned.

### 6. Motion

**Decision (working, proposed by Claude, user trusts it for now):** Motion explains a change; one shared rhythm.

- One short base duration for the whole system (reference: side nav switch, ~0.2s); exits faster than entries.
- State changes: light fades in and out, never jumps.
- Things with direction (group indicator, chevron, "next" arrow) move; they may carry a touch of springiness.
- Floating layers emerge from their trigger side: fade + small offset + slight scale; blur may build up with them. Exit: fade only.
- Looping motion (pulse, rotation, shimmer, animated gradient) is allowed with restraint: only for extraordinary or loading states, never as decoration.
- Ambient motion (particles, parallax) belongs to the expressive register.
- Reduced motion: only opacity and lightness changes remain.

Input (not decisions):

- Rotation, flicker, pulsing: not advocated, but not ruled out categorically - restraint and dignity.
- Liked today: side nav current switch, the channel fades out/in in about 0.2s.
- Panels have no motion yet; they should appear more smoothly.

Motion review on the specimen (input):

- Field focus line looked jumpy: the front-loaded easing made the fade a flash; with a gentle-start easing it felt delayed. A linear fade looked right.
- Springiness bounced visibly (top nav line, chevrons); not liked.
- Extraordinary arc jumped: a conic gradient on a wide card crawls along the long edges and whips around corners. A dash running along an SVG outline at constant speed fixed it; a stepped tail looked like bands, a fine-grained tail looked right. Light theme still looks off.
- Floating layers: fading out without moving back felt inconsistent - a layer should leave the way it came. Scale-based emergence looked cheap (soft text, visible snap at the end); a clip unrolling from the trigger plus a small slide looked right. At 150ms the direction was invisible; about 0.2s with opacity settling in half the time kept it. Waiting 300ms+ for a tooltip felt slow.
- Press: content shrinking looked odd and icons shrank differently from text. Shrinking only the shape was tried; the whole control won, the same strength for text and icons (preliminary: 0.97, 100ms in).

### 7. Archetypes

**Decision (working, proposed by Claude):** Every component belongs to one archetype and takes its recipe; it gets no look of its own.

| Archetype      | Members                                                    | Recipe                                                                                                                            |
| -------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Action         | framed, borderless, primary, danger buttons                | Pill. Focus: line (framed) or text glow (borderless). Active: physical response. Blue at rest only on the primary action.         |
| Field          | text input, later select, textarea                         | Field surface, medium radius, label above. Focus and invalid: light along the bottom.                                             |
| Value control  | checkbox, radio, switch, slider                            | Small indicator next to its label. Checked / filled part: accent fill at rest (the user's choice). Focus: light on the indicator. |
| Item in group  | top nav, side nav, menu items, options, tabs, sector cards | No border, muted text. Hover: overlay + brighter text. Current/selected: one shared group indicator that slides.                  |
| Floating layer | menu, tooltip, hover card, dialog                          | Glass + clear shadow; emerges from its trigger. Dialog: centered, dims and blurs the backdrop.                                    |
| Surface        | panel, card, toolbar                                       | One lightness step + faint hairline; subtle shadow only over content.                                                             |

- Composites combine archetypes, no new recipe: combobox/autocomplete = field + floating layer + items (option highlighted by keyboard looks like hover); adaptive toolbar = surface + borderless actions, overflow goes to a floating layer, its collapse is motion.
- Toast/snackbar: floating layer that emerges from its screen edge instead of a trigger.
- Color picker: field (taller); the swatch shows a content color, outside the UI palette.
- Sector list and drag blocks (rows with a label and a menu trigger, grouped under an expandable header): items in group, not separate boxes. Rows sit inside one surface, no box per row; trailing menu trigger is a borderless action; the group header is an expandable item (chevron rotates).
- Drag-and-drop blocks (entities): an item at rest. Dragging lifts the block - it now floats over content, so it gets the floating-layer shadow (topic 2 rule). A drop target that accepts lights up (light = attention, topic 5).
- The extraordinary effect (animated gradient) is not an archetype; any element may get it.
- Today's mapping: flat link in the top nav becomes an item in group (same current recipe as side nav); menu items and side nav items share one recipe.

## Beyond the library: composition

Lessons about how controls, layout and content play together. Not rules for the library; input for building the app and later projects.

- One main object per view; secondary functions and info are supporting actors around it (Claude input). Emptiness comes from the lack of such a center.
- Expression comes from content and background; controls stay quiet but crafted.
- Two registers: functional (the tool) and expressive (about pages, heroes, storytelling) with huge display type, ambient backgrounds, motion.
- Glass needs something behind it: place floating layers over content, not over flat surfaces.
- Current item marked by brighter text, others muted; color stays free for the accent.

## Open questions

Values to tune:

- Border and shadow strength per theme (topic 3; first mock: dark border still too visible, light too faint).
- Neutral drift strength and per-theme accent shades (topic 4).
- Active press: the first try felt off (topic 5).

To decide by looking at the specimen:

- Where blue lives at rest (topics 5 and 7): only the primary action, or also the current indicator and checked values; in light theme, may text turn blue where dark theme glows; may hover strengthen existing blue light.
- Light theme translation of focus (topic 5): thicker line and blue text instead of glow - see it before accepting.

Design questions:

- Danger variant: does focus light stay blue on it (topic 5)?
- Drag blocks: how they tell entity types apart - icon, label, content color (topic 7).
