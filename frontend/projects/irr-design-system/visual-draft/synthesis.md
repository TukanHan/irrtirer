# irr-design-system - visual draft: synthesis

The working visual language, condensed from `notes.md`. Every rule names its source there; before changing a rule, check that source. Values (px, colors, shadows) live in `tokens.css` and are tuned on `specimen.html` (styles in `specimen.css`, behaviour in `specimen.js`; `states-grammar.html` is the earlier draft it grew from); a rule names a value only when the owner chose it.

## 1. Character

Quiet, crafted controls; light is a rare, meaningful channel. Dark is the native theme, light is its translation (not an inversion). Quality lives in details: lightness steps, hairlines, precise shadows, one accent used sparingly. Glass belongs only to floating layers. Glow is thin, on a line or on the text/icon itself, never a halo around a box. The expressive register (display type, ambient backgrounds) stays outside the controls.

Source: Batch 1 hypotheses (light in darkness, dark native, pulsing felt kitschy); Batch 3 (Claude input, VS Code overlays, Aceternity: quiet but crafted); Batch 4 (Storybook resize handle).

## 2. Surfaces and depth

- Levels differ by lightness (higher = lighter in dark theme) plus a hairline border.
- Shadow means "floats over content": subtle for panels over the canvas, clear for floating layers. Nested elements (fields inside a panel) get none.
- Floating layers: glass + clear shadow.
- The workspace (canvas) stays dark in both themes; in the light theme a step lighter than in the dark one. Content colors work only on a dark background.
- Fields stand out from their panel in both themes: one step lighter in dark, a faint tint in light.

Source: Batch 1 (toolbar shadow onto the canvas); Batch 3 (Claude input: one step lighter + hairline; VS Code overlays: glass over busy content); Batch 2 (glass works only with something behind it).

## 3. Shape and borders

- Actions (buttons): pill.
- Fields, panels, menus and the items inside them: one shared medium radius, no concentric reduction.
- Items in horizontal groups (top nav, tabs): pill, so a bar of nav items and actions shares one shape. Vertical groups keep the medium radius.
- One barely visible 1px hairline on every surface and framed control except filled actions; fainter in dark, stronger in light. No light edge or top highlight.

Source: Inventory (radius per family today); Batch 3 (Claude input: generous radius, hairline); first mock feedback.

## 4. Color

- Blue is the single accent of controls and takes the name `accent` (`variant="accent"` is the primary action).
- Warm amber/yellow: in reserve, no role yet.
- Red: errors and danger only.
- Content colors (canvas sectors) stay outside the UI palette.
- Neutrals drift slightly cool in both themes; strength reference `#1e2023` (barely perceptible, not navy).
- Light theme: cool off-white background, white layered surfaces, soft shadows, a full saturated blue; light translates into solid color.
- Per-theme values are chosen independently in the semantic layer; only the role is shared.
- Accents follow one OKLCH rule: within a theme all accents share lightness and chroma and differ only in hue (blue ~260, red ~27). Dark: L 0.62, C 0.205 (the highest chroma blue keeps in sRGB). Light: L 0.55, C 0.18. A new accent (amber) takes the theme's L and C and its own hue.
- Content on an accent fill (checkmark, radio dot, switch knob) is white in both themes.

Source: Batch 1 (dark theme drifting blue, blue highlight, light theme without character); Batch 2 (cold blue + warm pair); Batch 3 (Aceternity light); Inventory (light theme loses blue, inverted blue steps, pure grays).

## 5. States

Each channel has one meaning across the whole system.

| Meaning                       | Channel                                                                                                                                                                                                                                             |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hover                         | Neutral: overlay, brighter border or brighter fill; text brightens.                                                                                                                                                                                 |
| Active                        | Slight shrink of the whole control, the same for text and icons.                                                                                                                                                                                    |
| Focus                         | A glowing light line whose shape follows the archetype: a ring around actions, a line along the bottom of fields. Blue, red on danger.                                                                                                              |
| Current (nav, tabs, side nav) | Group indicator: in horizontal groups a thin accent line with a soft glow under the item (slightly narrower than the item) that slides between items; in vertical ones a soft accent-tinted fill that cross-fades. Current text full, others muted. |
| Invalid                       | The light turns red: faint red line at rest, full with bloom on focus.                                                                                                                                                                              |
| Open                          | Motion: chevron rotates.                                                                                                                                                                                                                            |
| Primary action (one per view) | Blue fill (see Action in section 7).                                                                                                                                                                                                                |
| Danger tone                   | The element's own recipe in red, focus included (framed actions, menu items).                                                                                                                                                                       |
| Extraordinary                 | Light in motion, accent hues only (e.g. mosaic generation running): one arc of light travels along a hairline border; never an interaction state.                                                                                                   |
| Disabled                      | Fade (opacity).                                                                                                                                                                                                                                     |

- Focus is signaled by color: an accent light on the element's outline; its shape and placement come from the archetype (section 7).
- Focus ring on actions and value control indicators: 2px, offset from the shape, with the same bloom as the field line; works on every action kind and over any background.
- Items in group (nav, tabs, menu items, sector rows): the same ring drawn inside the item, since items are tightly packed and sit in clipping containers.
- Field focus: only the thin line along the bottom; the field border stays unchanged (a blue border, or a thicker line, made the neon blend in). The caret helps make it visible.
- Blue at rest lives in three places: the primary action, the current indicator, checked or filled values. Hover only strengthens it. Text is not blue at rest.
- Light theme: light turns into solid color - focus lines are thicker and their bloom becomes a soft colored shadow below.
- Side nav current icon: accent color with a soft glow in dark theme; solid accent only in light theme.

Source: Batch 1 (field hover = focus, glow differs per family, top nav all blue); Batch 4 (Storybook resize handle, Aceternity signup focus line and button inner glow, animated gradient); Batch 2 (glass header: current = brighter text); Inventory (no focus ring, current collides with active); selected/current review (sliding fill felt like a slide transition; today's app glows the current side nav icon); extraordinary review (rainbow border did not fit the palette).

## 6. Motion

- One short base duration for state changes (~0.2s). Hover is symmetric; focus light and floating layers leave faster than they come.
- Two easings: fades (color, overlay, light) are linear; movement (press, indicator, chevron, layers) decelerates. No springiness, no overshoot.
- State changes: light fades in and out, never jumps.
- Press goes in fast (~0.1s) and releases at the base pace.
- Things with direction (horizontal group indicator, chevron, "next" arrow) move. A vertical group fill cross-fades instead.
- The group indicator moves only when the user switches items; first render and layout changes place it without motion.
- Floating layers unroll from their trigger side (clip + small slide, no scale) and leave the same way back. Opacity settles in half the entry time, so the direction stays visible. Tooltips appear almost at once.
- Looping motion (pulse, rotation, shimmer, animated gradient) only for extraordinary or loading states.
- Extraordinary arc: constant speed and length along the whole outline, a smooth tail.
- Ambient motion (particles, parallax) belongs to the expressive register.
- Reduced motion: only opacity and lightness changes remain.

Source: topic 6 input (side nav current switch ~0.2s liked; panels appear abruptly; motion review on the specimen, press review); Batch 1 (pulsing glow felt kitschy).

## 7. Archetypes

Every component belongs to one archetype and takes its recipe; it gets no look of its own.

| Archetype      | Members                                                   | Recipe                                                                                                                                                           |
| -------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Action         | framed button, borderless button (text or icon only)      | Pill. Focus: glowing ring (danger: red). Active: shrink.                                                                                                         |
| Field          | text input, later select, textarea                        | Field surface, medium radius, label above. Focus and invalid: light along the bottom.                                                                            |
| Value control  | checkbox, radio, switch, slider                           | Small indicator next to its label. Checked or filled part: accent fill (the user's choice). Focus: glowing ring around the indicator (slider: around the thumb). |
| Item in group  | top nav, side nav, menu items, options, tabs, sector rows | No border, muted text. Hover: overlay + brighter text. Current/selected: the group indicator (line or fill). Focus: glowing ring inside the item.                |
| Floating layer | menu, tooltip, hover card, dialog, toast                  | Glass + clear shadow; emerges from its trigger (toast: from its screen edge). Dialog: centered, dims and blurs backdrop.                                         |
| Surface        | panel, card, toolbar                                      | One lightness step + faint hairline; subtle shadow only over content.                                                                                            |

- Actions: form (framed or borderless) and tone (neutral, accent, danger) are separate axes. Borderless is neutral only. Icon only is a square borderless action, not its own archetype.
- Framed neutral: field surface with a hairline border. Framed accent (the primary action, once per view) and danger: filled, no border, no effects, light text; hover brightens the fill. Dark theme fill: about 75% accent / 50% danger over the field surface; light theme: full color.
- Composites combine archetypes, no new recipe: combobox = field + floating layer + items (keyboard-highlighted option looks like hover); adaptive toolbar = surface + borderless actions, overflow in a floating layer.
- Color picker: a taller field; the swatch shows a content color.
- Sector list and drag blocks: rows inside one surface, no box per row; trailing menu trigger is a borderless action; group header is an expandable item. Dragging lifts a row: it gets the floating-layer shadow, without glass. A drop target that accepts lights up.
- The extraordinary effect is not an archetype; any element may get it.
- Today's flat link in the top nav becomes an item in group; menu items and side nav items share one recipe.
- Side nav: a narrow rail of square icon-only items with a small inset; the label shows in a tooltip. Sector rows mark selected with the same fill as the side nav, without a glow.

Source: Inventory (today's families and their recipes); topics 2 and 5; selected/current review (labels under side nav icons questioned, non-square tiles looked off); action archetype review (kinds of actions blurred together; danger menu item showed a blue focus); framed button review (tint with border looked dated; gradient, colored border, text glow or cursor spotlight felt weak; chosen fill: primary 75%, danger 50%).

## Open questions

Values to tune:

- Neutral drift strength.
- Gray palette step names do not match lightness; rename when the gray scale is set.

To decide by looking at the specimen:

- Field label on focus: no change, slightly brighter, or full brightness.

Design questions:

- Focus: align the action ring and the field line even more closely.
- Current indicator in horizontal groups: the thin glowing line is a trial; may be revisited.
- Page character: the bar helped, but the whole still lacks character. Discuss after the louder issues.
- Drag blocks: how they tell entity types apart - icon, label, content color.
- Extraordinary arc in light theme: works in dark, looks off in light.

## Beyond the library: composition

Input for building the app, not library rules.

- One main object per view; secondary functions and info are supporting actors around it. Emptiness comes from the lack of such a center.
- Expression comes from content and background; controls stay quiet but crafted.
- Two registers: functional (the tool) and expressive (about pages, heroes, storytelling) with display type, ambient backgrounds, motion.
- Glass needs something behind it: place floating layers over content, not over flat surfaces.

Source: Batch 3 (Claude input, Revert, the "quiet controls" doubt); Batch 2 (storytelling pages, glass header).
