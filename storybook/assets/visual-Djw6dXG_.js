import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{o as t,s as n}from"./blocks-D7SJxJCR.js";import{i as r,r as i}from"./react-Tw7260eG.js";import{s as a}from"./chunk-242VQQM5-B-v8bdW0.js";import{n as o,t as s}from"./public-api-Dylpjink.js";var c;function init_visual(){return(init_visual=e((()=>{c=`# Visual

How components look. Direction: quiet, crafted controls; color stands out rarely and always says something. Dark is the native theme.

## archetype · MUST

An archetype says what a component is at heart and sets its character. What the component contains does not count. Usually there is one; a second only when the component would be misdescribed without it. Plain content (an icon) has none.

| Archetype      | What it does                                       | Character                                               |
| -------------- | -------------------------------------------------- | ------------------------------------------------------- |
| Action         | Does something or leads somewhere                  | The more important, the more visible.                   |
| Field          | Takes a value                                      | Calm; its content is the loudest part.                  |
| Value control  | Sets a value directly                              | Small; the value is visible at a glance.                |
| Group          | Holds elements of which one is current or selected | Quiet; only the current or selected element stands out. |
| Floating layer | Appears over the content                           | Light and clearly above it.                             |
| Status         | Tells what is happening                            | Passive; asks for attention.                            |

**Check (review):** the component's look fits the character of the archetype its story names.

## channel-meaning · MUST

Each visual channel has one meaning across the library. This is how the states of \`states/state-model\` look:

| State               | Channel                                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| \`:hover\`            | Neutral: overlay, brighter border or fill, or a round overlay around a small indicator; muted text may brighten. |
| \`:active\`           | Slight shrink of the pressed shape or its content; an overlay inside it strengthens. The hover look stays.       |
| \`:focus-visible\`    | Accent ring or line (\`visual/focus\`).                                                                            |
| \`current\`, selected | The accent marks it, e.g. with a line or a tinted fill; the rest of the group stays neutral.                     |
| \`invalid\`           | The focus line turns red: weaker at rest, full on focus.                                                         |
| \`open\`              | Motion: the chevron rotates.                                                                                     |
| \`readonly\`          | What invites editing disappears: fill, step arrows, hover. The value is neutral; text in a field is secondary.   |
| \`disabled\`          | Fade (opacity).                                                                                                  |

**Check (review):** state selectors change only their own channel; the \`States\` story (\`docs/state-matrix\`).

## text-levels · MUST

Neutral text and icons use one of four levels:

| Token                        | Used for                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| \`--ids-color-text-strong\`    | headings; the current or selected element of a group; a hovered action                                                          |
| \`--ids-color-text\`           | content, values, choices in a list                                                                                              |
| \`--ids-color-text-secondary\` | labels, tooltips, shortcuts, icons beside text, the text of a read-only field; elements of a group and unframed actions at rest |
| \`--ids-color-text-muted\`     | what should be noticed last: placeholder, a dialog's close button                                                               |

Size and weight show structure; the level shows importance at the same size.

**Check (review):** neutral text and icon colors in component styles use one of these tokens.

## focus · MUST

Focus is an accent outline (red in the danger variant) that follows the element's shape: a ring around it or, when it has no shape at rest, on the edge of its hover surface. A field gets a line along its bottom instead.

The ring's look comes only from the focus-ring recipe and its tokens, and virtual focus (\`aria-activedescendant\`) looks exactly like \`:focus-visible\`. The ring fades in by opacity alone. The focus-ring recipe draws it; where the focused part cannot take the recipe's class, a sibling element placed after it does.

**Check (review):** focus styles of each component; keyboard walk-through in Storybook.

## cursor · MUST

Interactive elements use \`cursor: pointer\`; disabled and read-only ones use \`cursor: default\`. A field whose text can be selected uses \`cursor: text\`, also when read-only.

**Check (review):** grep \`cursor:\`.

## emphasis · MUST

Color stands out from the neutral interface only to say something, and the more it matters, the stronger it gets:

1. **A value:** plain color.
2. **What is current or most important:** color with depth.
3. **What asks for attention (focus, the Status archetype):** the strongest, it may also move.

Everything else stays neutral. Red says only that something is wrong or destructive. How to do it in each theme: \`visual/emphasis-dark\`, \`visual/emphasis-light\`.

**Check (review):** grep component styles for accent and danger tokens; each use says one of the above.

## emphasis-dark · MUST

In the dark theme, color gets its depth from a glow.

- The glow has the color of its element.
- It is light, not a shadow: it does not lift the element.
- It sits on a line, on an icon or text, or softly around a small shape (a framed button, a color sample).

**Check (review):** grep component styles and shared recipes for \`box-shadow\`, \`text-shadow\` and \`drop-shadow\` with a colored blur; each one follows the points above.

## emphasis-light · MUST

In the light theme, a gradient is the counterpart of the glow. By default it runs diagonally; where that does not work, it is adapted to the shape:

- Text and a line that shows progress: from left to right.
- A line that marks a place: from the center outward, so that neither side is favored.

In every case:

- The gradient runs between the hues on both sides of the element's own color, at the same lightness.
- The smaller the element, or the more the gradient would catch the eye, the narrower the range of hues.
- Lines are thicker than in the dark theme.
- What asks for attention also gets a passing sheen: it brightens the color without turning it white.

**Check (review):** the light theme blocks in component styles and shared recipes turn every glow off and follow the points above.

## ambient-glow · MUST

In the dark theme, a barely noticeable white glow builds the mood. It is not an emphasis and says nothing.

- Controls with a body have it, e.g. a framed button.
- For symmetry, so does a neutral variant whose other variants glow, e.g. a snackbar icon.
- It stays the same in every state and for every value; a variant with a glow of its own color does not have it.
- It must never catch the eye. A larger element gives off more light, so its glow may be more transparent.

**Check (review):** controls with a body and neutral variants in the dark theme, at normal size: the glow is felt rather than seen, and none stands out from the others.

## depth · MUST

Surface levels differ by lightness (in the dark theme, higher is lighter) and a hairline border. A shadow means "floats over content": subtle for surfaces over the workspace, clear for floating layers; nested elements get none. Glass is reserved for floating layers.

**Check (review):** grep component styles for shadow tokens (\`--ids-shadow-*\`) and \`backdrop-filter\` outside surface and floating-layer recipes.

## shape · SHOULD

- Actions and items in horizontal groups: pill.
- Small indicators of value controls: pill or the small radius.
- Everything else (fields, surfaces, floating layers, items in vertical groups): one shared medium radius, also when nested.
- A surface docked to a window edge (rail, bar) has no radius and its hairline only on the inner edge.

**Check (review):** grep \`border-radius\` for tokens other than the pill, medium and small radius.

## motion · MUST

- Fades (color, overlay, emphasis) are linear; movement (press, indicator, chevron, layers) decelerates. An element that leaves accelerates instead. No springiness or overshoot.
- Emphasis fades in and out, never jumps.
- What has a direction may move (e.g. a chevron, a line under the current element); the rest fades.
- The group indicator moves only when the user switches items, not on first render or layout change.
- A floating layer with an origin (trigger, screen edge) unrolls from it and leaves the same way, without scaling; one without an origin (modal dialog) grows from the center.
- Looping motion is reserved for focus and the Status archetype.

**Check (review):** grep \`transition\` and \`animation\` for easings and durations outside motion tokens and for \`infinite\`; review transitions in Storybook.

## reduced-motion · MUST

Under \`prefers-reduced-motion: reduce\`, only opacity and lightness changes remain.

**Check (review):** every component with movement or looping animation has a \`prefers-reduced-motion\` block.

## theme-translation · SHOULD

The light theme translates the dark one rather than inverting it: a glow becomes a gradient, each theme's values are chosen independently, and an effect may be replaced by a different one. The workspace stays dark in both themes.

**Check (review):** compare both themes in the \`States\` stories.
`})))()}function _createMdxContent(e){return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(t,{title:`Design System/Standard`,name:`Visual`}),`
`,(0,l.jsx)(o,{children:c})]})}function MDXContent(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(_createMdxContent,{...e})}):_createMdxContent(e)}var l;function init_visual$1(){return(init_visual$1=e((()=>{l=a(),i(),n(),s(),init_visual()})))()}init_visual$1();export{MDXContent as default};