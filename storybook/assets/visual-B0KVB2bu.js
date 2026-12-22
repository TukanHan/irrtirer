import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{o as t,s as n}from"./blocks-Dmn7J65k.js";import{i as r,r as i}from"./react-B9K3Tklm.js";import{s as a}from"./chunk-242VQQM5-DxQQzUkS.js";import{n as o,t as s}from"./public-api-TvOWJyU-.js";var c;function init_visual(){return(init_visual=e((()=>{c=`# Visual

How components look. Direction: quiet, crafted controls; light is a rare channel that carries meaning. Dark is the native theme.

## archetype-recipe · MUST

Every component belongs to one archetype and takes its recipe; it gets no look of its own. A composite (e.g. combobox: field + floating layer + items) combines archetypes without a new recipe. Content primitives (icon) have no archetype and inherit their color.

| Archetype      | Members                                              | Recipe                                                                                                                                                                                                                                                                                                                                                     |
| -------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Action         | framed button, borderless button (text or icon only) | Form (framed, borderless) and variant (neutral, accent, danger) are separate axes. Borderless is neutral only. Framed accent and danger are filled, without a border. In the dark theme framed actions rest in a faint glow of their tone, the neutral one barely visible; in the light theme accent and danger carry a soft gradient on the fill instead. |
| Field          | text input, select, textarea                         | Field surface, label above.                                                                                                                                                                                                                                                                                                                                |
| Value control  | checkbox, radio, switch, slider                      | Small indicator next to its label; the checked or filled part takes the accent fill.                                                                                                                                                                                                                                                                       |
| Item in group  | nav items, menu items, options, tabs, list rows      | No border. In a group with a current or selected state, the others rest muted and the group indicator marks the current one; without such a state (menu), items rest at full text color.                                                                                                                                                                   |
| Floating layer | menu, tooltip, hover card, dialog, snackbar          | Glass and a clear shadow; emerges from its trigger (snackbar: from its screen edge).                                                                                                                                                                                                                                                                       |
| Display        | progress bar                                         | Passive, no interaction states. A neutral track; the accent line with bloom shows the value.                                                                                                                                                                                                                                                               |
| Surface        | panel, card, toolbar                                 | One lightness step and a hairline.                                                                                                                                                                                                                                                                                                                         |

**Check (review):** each component takes its archetype's recipe, included or through a composed component (\`styles/shared-recipes\`); no component-specific colors, borders or effects beyond the recipe's knobs.

## channel-meaning · MUST

Each visual channel has one meaning across the library. This is how the states of \`states/state-model\` look:

| State                                       | Channel                                                                                                          |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| \`:hover\`                                    | Neutral: overlay, brighter border or fill, or a round overlay around a small indicator; muted text may brighten. |
| \`:active\`                                   | Slight shrink of the pressed shape or its content; an overlay inside it strengthens. The hover look stays.       |
| \`:focus-visible\`                            | Accent light (\`visual/focus-light\`).                                                                             |
| \`current\`, selected                         | Group indicator: a sliding accent line in horizontal groups, an accent-tinted fill in vertical ones.             |
| \`invalid\`                                   | The light turns red: a faint red line at rest, full on focus.                                                    |
| \`open\`                                      | Motion: the chevron rotates.                                                                                     |
| \`disabled\`                                  | Fade (opacity).                                                                                                  |
| Extraordinary (e.g. a long process running) | An arc of light travelling along the border; never an interaction state.                                         |

**Check (review):** state selectors change only their own channel; the \`States\` story (\`docs/state-matrix\`).

## text-levels · MUST

Neutral text and icons use one of four levels:

| Token                        | Used for                                                                                     |
| ---------------------------- | -------------------------------------------------------------------------------------------- |
| \`--ids-color-text-strong\`    | headings; emphasis by state: hover, current, selected                                        |
| \`--ids-color-text\`           | content, values                                                                              |
| \`--ids-color-text-secondary\` | control labels, tooltips, shortcuts, icons beside text, items and borderless actions at rest |
| \`--ids-color-text-muted\`     | placeholder                                                                                  |

Size and weight show structure; the level shows importance at the same size.

**Check (review):** neutral text and icon colors in component styles use one of these tokens.

## focus-light · MUST

Focus is signalled by color: an accent light (red in the danger variant) on the element's outline. Its shape follows the archetype:

- **Framed or filled form, value control:** a ring around the shape (value control: its indicator), offset from it.
- **Borderless form (borderless action, item):** the same ring on the edge of the hover surface, drawn inside.
- **Field:** a line along the bottom; the field border stays unchanged.

The ring's look comes only from the focus-ring tokens, and virtual focus (\`aria-activedescendant\`) looks exactly like \`:focus-visible\`. The ring keeps its bloom and fades in by opacity alone. The focus-ring recipe draws it on any element that takes a class; where the focused part cannot take one, the component draws a ring element of its own from the same tokens.

**Check (review):** focus styles of each archetype's recipe; keyboard walk-through in Storybook.

## cursor · MUST

Interactive elements use \`cursor: pointer\`; disabled ones use \`cursor: default\`.

**Check (review):** grep \`cursor:\`.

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

**Check (review):** accent primitives in the theme file are written in \`oklch()\` with the same L and C per theme.

## depth · MUST

Surface levels differ by lightness (in the dark theme, higher is lighter) and a hairline border. A shadow means "floats over content": subtle for surfaces over the workspace, clear for floating layers; nested elements get none. Glass is reserved for floating layers.

**Check (review):** grep component styles for shadow tokens (\`--ids-shadow-*\`) and \`backdrop-filter\` outside surface and floating-layer recipes.

## shape · SHOULD

- Actions and items in horizontal groups: pill.
- Small indicators of value controls: pill or the small radius.
- Everything else (fields, surfaces, floating layers, items in vertical groups): one shared medium radius, also when nested.
- A surface docked to a window edge (rail, bar) has no radius and its hairline only on the inner edge.

**Check (review):** grep \`border-radius\` for tokens other than the pill, medium and small radius.

## glow · MUST

A glow is light, not a shadow: its color is its element's tone or a lighter, more saturated shade of it, never darker, and it does not lift the element. It sits on a line, on the text or icon itself, or, in the dark theme, as a faint resting glow around a framed action; never as a halo around any other box.

**Check (review):** grep component styles for glow tokens (\`--ids-glow-*\`) and \`box-shadow\` with a colored spread outside lines, text, icons and the framed-action recipe; glow colors in the theme file derive from the element's tone, never from neutrals or darker shades.

## motion · MUST

- Fades (color, overlay, light) are linear; movement (press, indicator, chevron, layers) decelerates. An element that leaves accelerates instead. No springiness or overshoot.
- Light fades in and out, never jumps.
- What has a direction moves (horizontal group indicator, chevron); a vertical group fill cross-fades.
- The group indicator moves only when the user switches items, not on first render or layout change.
- A floating layer with an origin (trigger, screen edge) unrolls from it and leaves the same way, without scaling; one without an origin (modal dialog) grows from the center.
- Looping motion (pulse, rotation, shimmer) is reserved for extraordinary and loading states and eases in and out.

**Check (review):** grep \`transition\` and \`animation\` for easings and durations outside motion tokens and for \`infinite\`; review transitions in Storybook.

## reduced-motion · MUST

Under \`prefers-reduced-motion: reduce\`, only opacity and lightness changes remain.

**Check (review):** every component with movement or looping animation has a \`prefers-reduced-motion\` block.

## theme-translation · SHOULD

The light theme translates the dark one rather than inverting it: light becomes solid color and each theme's values are chosen independently in the semantic layer. The workspace stays dark in both themes.

**Check (review):** compare both themes in the \`States\` stories.
`})))()}function _createMdxContent(e){return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(t,{title:`Design System/Standard`,name:`Visual`}),`
`,(0,l.jsx)(o,{children:c})]})}function MDXContent(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(_createMdxContent,{...e})}):_createMdxContent(e)}var l;function init_visual$1(){return(init_visual$1=e((()=>{l=a(),i(),n(),s(),init_visual()})))()}init_visual$1();export{MDXContent as default};