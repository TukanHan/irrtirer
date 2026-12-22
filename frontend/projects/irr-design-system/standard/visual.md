# Visual

How components look. Direction: quiet, crafted controls; light is a rare channel that carries meaning. Dark is the native theme.

## archetype · MUST

An archetype says what a component is at heart and sets its character. What the component contains does not count. Usually there is one; a second only when the component would be misdescribed without it. Plain content (an icon) has none.

| Archetype      | What it does                                       | Character                                               |
| -------------- | -------------------------------------------------- | ------------------------------------------------------- |
| Action         | Does something or leads somewhere                  | The more important, the more visible.                   |
| Field          | Takes a value                                      | Calm; its content is the loudest part.                  |
| Value control  | Sets a value directly                              | Small; the value is visible at a glance.                |
| Group          | Holds elements of which one is current or selected | Quiet; only the current or selected element stands out. |
| Floating layer | Appears over the content                           | Light and clearly above it.                             |
| Status         | Tells what is happening                            | Passive; asks for attention with light.                 |

**Check (review):** the component's look fits the character of the archetype its story names.

## channel-meaning · MUST

Each visual channel has one meaning across the library. This is how the states of `states/state-model` look:

| State                                       | Channel                                                                                                          |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `:hover`                                    | Neutral: overlay, brighter border or fill, or a round overlay around a small indicator; muted text may brighten. |
| `:active`                                   | Slight shrink of the pressed shape or its content; an overlay inside it strengthens. The hover look stays.       |
| `:focus-visible`                            | Accent light (`visual/focus-light`).                                                                             |
| `current`, selected                         | Group indicator: a sliding accent line in horizontal groups, an accent-tinted fill in vertical ones.             |
| `invalid`                                   | The light turns red: a faint red line at rest, full on focus.                                                    |
| `open`                                      | Motion: the chevron rotates.                                                                                     |
| `disabled`                                  | Fade (opacity).                                                                                                  |
| Extraordinary (e.g. a long process running) | An arc of light travelling along the border; never an interaction state.                                         |

**Check (review):** state selectors change only their own channel; the `States` story (`docs/state-matrix`).

## text-levels · MUST

Neutral text and icons use one of four levels:

| Token                        | Used for                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------ |
| `--ids-color-text-strong`    | headings; the current or selected element of a group; a hovered action                           |
| `--ids-color-text`           | content, values, choices in a list                                                               |
| `--ids-color-text-secondary` | labels, tooltips, shortcuts, icons beside text; elements of a group and unframed actions at rest |
| `--ids-color-text-muted`     | what should be noticed last: placeholder, a dialog's close button                                |

Size and weight show structure; the level shows importance at the same size.

**Check (review):** neutral text and icon colors in component styles use one of these tokens.

## focus-light · MUST

Focus is an accent light (red in the danger variant) that follows the element's shape: a ring around it or, when it has no shape at rest, on the edge of its hover surface. A field is lit by a line along its bottom instead.

The ring's look comes only from the focus-ring tokens, and virtual focus (`aria-activedescendant`) looks exactly like `:focus-visible`. The ring fades in by opacity alone. The focus-ring recipe draws it; where the focused part cannot take the recipe's class, a sibling element placed after it does.

**Check (review):** focus styles of each component; keyboard walk-through in Storybook.

## cursor · MUST

Interactive elements use `cursor: pointer`; disabled ones use `cursor: default`.

**Check (review):** grep `cursor:`.

## accent-budget · MUST

At rest, the accent appears only in:

- the primary action (one per view),
- the current or selected indicator,
- checked or filled values,
- the mark of a high-priority message

Hover only strengthens it. Text is not accent-colored at rest. The danger color marks only errors and destructive actions. Content colors (e.g. canvas sectors) stay outside the UI palette.

**Check (review):** grep component styles for accent tokens outside these states.

## accent-oklch · MUST

Within a theme, all accent primitives share OKLCH lightness and chroma and differ only in hue. A new accent takes the theme's lightness and chroma and its own hue.

**Check (review):** accent primitives in the theme file are written in `oklch()` with the same L and C per theme.

## depth · MUST

Surface levels differ by lightness (in the dark theme, higher is lighter) and a hairline border. A shadow means "floats over content": subtle for surfaces over the workspace, clear for floating layers; nested elements get none. Glass is reserved for floating layers.

**Check (review):** grep component styles for shadow tokens (`--ids-shadow-*`) and `backdrop-filter` outside surface and floating-layer recipes.

## shape · SHOULD

- Actions and items in horizontal groups: pill.
- Small indicators of value controls: pill or the small radius.
- Everything else (fields, surfaces, floating layers, items in vertical groups): one shared medium radius, also when nested.
- A surface docked to a window edge (rail, bar) has no radius and its hairline only on the inner edge.

**Check (review):** grep `border-radius` for tokens other than the pill, medium and small radius.

## glow · MUST

A glow is light, not a shadow: its color is its element's tone or a lighter, more saturated shade of it, never darker, and it does not lift the element. It sits on a line, on the text or icon itself, or, in the dark theme, as a faint resting glow around a framed action; never as a halo around any other box.

**Check (review):** grep component styles and shared recipes for `box-shadow`, `text-shadow` and `drop-shadow` with a colored blur outside lines, text, icons and the framed button; each glow color derives from its element's tone (the tint for a neutral element), never from a darker shade.

## motion · MUST

- Fades (color, overlay, light) are linear; movement (press, indicator, chevron, layers) decelerates. An element that leaves accelerates instead. No springiness or overshoot.
- Light fades in and out, never jumps.
- What has a direction moves (horizontal group indicator, chevron); a vertical group fill cross-fades.
- The group indicator moves only when the user switches items, not on first render or layout change.
- A floating layer with an origin (trigger, screen edge) unrolls from it and leaves the same way, without scaling; one without an origin (modal dialog) grows from the center.
- Looping motion (pulse, rotation, shimmer) is reserved for loading states and focus, and eases in and out.

**Check (review):** grep `transition` and `animation` for easings and durations outside motion tokens and for `infinite`; review transitions in Storybook.

## reduced-motion · MUST

Under `prefers-reduced-motion: reduce`, only opacity and lightness changes remain.

**Check (review):** every component with movement or looping animation has a `prefers-reduced-motion` block.

## theme-translation · SHOULD

The light theme translates the dark one rather than inverting it: light becomes solid color, each theme's values are chosen independently, and an effect may be replaced by a different one. The workspace stays dark in both themes.

**Check (review):** compare both themes in the `States` stories.
