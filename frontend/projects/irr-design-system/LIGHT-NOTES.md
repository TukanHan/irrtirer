# Light (bloom / glow) - working notes

Temporary. Ends as a rule in `standard/` and a list of changes in `TODO.md`, then gets deleted.

## 0. Frame (accepted)

- **Goal:** light carries meaning. The canvas is the loudest thing on screen; ids chrome stays calm and lights up only where it says something.
- **Scope:** blooms, glows and light lines in both themes. Out: shadows, tints, surfaces.
- **Constraints:**
    - the tuned form field light line in the dark theme stays as it is,
    - focus stays visible without relying on glow (WCAG focus appearance).
- **Outcome:** a rule in `standard/` and a list of changes in `TODO.md`.

## 1. Direction (accepted)

- Two layers of light:
    - **signal:** carries meaning,
    - **ambient:** decoration, outside signals. Subliminal, only on elements with a body (framed buttons, form field frames) and on the neutral snackbar icon, the same for all of a kind. Theme-dependent: dark only, none in light.
- One light per element at a time: ambient yields to a signal, the signal replaces it instead of stacking. A focus ring is a separate element and does not count.
- Signal in dark: emission, a soft halo in the element's own color.
- Signal in light: its own translation, never a weakened copy of dark. Reference: owner's "Chromatic Neon Glow" mockup (glow in a lighter, more saturated hue than the element; lists get an accent edge instead of a halo). The exact look is settled on archetypes.
- Accent color alone is no reason to glow. Value elements (checkbox, slider) show the value of data, they don't call for attention: color yes, light only on interaction.

## 2. Roles (accepted)

Roles are named by meaning; their look is settled on archetypes.

| Role        | Says                              | When                 | Components                                                                                     |
| ----------- | --------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------- |
| Focus       | the keyboard is here              | interaction          | every focus ring (incl. autocomplete option), form field line on focus, slider focus ring      |
| Current     | you are here                      | rest                 | top-nav indicator, side-nav item                                                               |
| Main action | the most important button         | rest                 | framed button accent / danger                                                                  |
| Status      | something is happening / is wrong | rest, while it lasts | progress, snackbar icon, invalid form field line                                               |
| Ambient     | nothing, decoration               | rest, dark only      | framed button neutral, neutral snackbar icon, form field frame (new)                           |
| Function    | outside the light system          | rest                 | color preview: separates the color from the background; own token instead of a hardcoded value |
| None        | -                                 | -                    | checkbox, slider at rest, flat button, flat link, menu items                                   |

App headings are decoration (theme-dependent, no meaning), outside the signal roles.

## 3. Archetypes

### Main action (light, accepted)

- Fill stays flat; all light sits behind the button.
- Three layers:
    - **edge mist:** tight soft light at the outline, lighter than the fill; gives the character. Either a sharp line or a clear mist, never in between (a half-blurred ring smears the shape),
    - **halo:** soft, all around, in the fill's own hue, slightly stronger below,
    - **source:** a light source from below, hidden mostly behind the button, peeking out below and a little above the middle; much lighter and more saturated than the fill, concentrated in the middle of the width, not fog.
- Source colors are palette primitives sharing lightness and chroma, differing only in hue:
    - accent: cyan,
    - danger: a light coral (between pink and orange).
- Accent and danger share the same strengths.
- Quiet: tuned down in the app until it stops shouting; the layers stay subtle, the character comes from their mix, not their strength.

### Current

- Side-nav item (both themes, implemented): a solid current fill and an accent icon; the icon glows in the accent color only in dark, in light it has the same soft gradient as the snackbar icon.
- Top-nav (both themes, implemented): one shape; the column of light only in dark.
    - **column:** dark only; accent light rising from the line and fading out at the top; stronger along the side edges, softer in the middle,
    - **current line:** fades to nothing at its ends and blends into the base line; blooms in its own color in dark; in light no bloom, twice as thick, with a shorter fade and a soft gradient from the accent to its darker shade; at the outer ends of the navigation it dims like the base line instead of vanishing,
    - **base line:** quiet; accent with a bloom in dark, a plain gray line in light, a bit stronger than a divider, as thick as the current line, with rounded ends; its ends dim without vanishing, so the end of the navigation stays readable.

### Focus

Deferred: stays as it is for now.

### Status (light, accepted as direction; checked during implementation)

Reuses the existing patterns where they fit:

- progress: the line with light rising from it, like the top-nav in Current,
- snackbar icon (both themes, implemented): accent and danger glow in the variant's own color in dark; in light no glow, a soft diagonal gradient instead, from a lighter shade of the variant's color to its text color; neutral has only a faint ambient glow in dark, none in light,
- invalid form field line: stays as it is, like Focus.

## 4. States

Deferred: light stays static across states for now.

## 5. Implementation plan

One commit per batch, in this order:

1. Main action in light: the recipe from the appendix. Done.
2. Current: top-nav column of light in dark, a plain line in light; side-nav icon with a glow in dark, a gradient in light. Done.
3. Status in light: progress with the top-nav pattern, checked live (open); snackbar icon with a gradient (done).
4. Ambient as a token: the neutral framed button glow moves to a token, `none` in light. Done.
5. Ambient on the form field frame (dark only), without touching the bottom line.
6. Color preview: the hardcoded glow becomes a token (swatch and panel preview).
7. Wrap-up: remove unused tokens, add the light roles rule to `standard/`, move open items (focus, states) to `TODO.md`, delete this file.

## Appendix: recipes

### Main action, light theme - implemented

Lives in `styles/ids-theme.css` (`--ids-glow-accent-fill`, `--ids-glow-danger-fill`, `--ids-glow-*-source`, source colors `--ids-palette-cyan-light-85`, `--ids-palette-coral-light-85`) and `action/framed-button/framed-button.css`; the code is the source of truth.

### Current, top-nav - implemented

Lives in `styles/ids-theme.css` (`--ids-color-light-line-track`, `--ids-glow-current`, `--ids-bloom-current-line`) and `top-nav/top-nav.css`; the code is the source of truth.

### Current, side-nav item - implemented

Lives in `styles/ids-theme.css` (`--ids-glow-current-icon`, `--ids-gradient-icon`) and `side-nav/side-nav-item/side-nav-item.css`; the code is the source of truth.
