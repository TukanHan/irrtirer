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

### Lines (light)

Elements without a surface, drawn as a line. The gradient follows what the line says:

- **marks a place** (form field line, current line in top-nav): from the center to the sides, darker in the center, lighter at the sides, fading out at the ends; half of the normal lightness difference, because it is covered over half of the length,
- **shows a direction** (progress): along the line, from one end to the other, with the full difference.

The base color sits in the middle of the lightness range in both.

### Main action (light, implemented)

- No light around the button; the fill itself carries a soft gradient in one hue.
- Two layers over the fill:
    - **bright edges:** radial, the plain fill in the middle, lighter towards the edges,
    - **dark corner:** diagonal, the plain fill from the top left, darker towards the bottom right corner.
- The layers overlap unevenly on purpose, for an organic, noise-like look.
- On average the button keeps the color of its fill.
- Accent and danger share the same strengths.

### Current

- Side-nav item (both themes, implemented): a solid current fill and an accent icon; the icon glows in the accent color only in dark, in light it has the same soft gradient as the snackbar icon.
- Top-nav (both themes, implemented): one shape; the column of light only in dark.
    - **column:** dark only; accent light rising from the line and fading out at the top; stronger along the side edges, softer in the middle,
    - **current line:** fades to nothing at its ends and blends into the base line; blooms in its own color in dark; in light no bloom, twice as thick, with a shorter fade and a soft gradient from the accent to its darker shade; at the outer ends of the navigation it dims like the base line instead of vanishing,
    - **base line:** quiet; accent with a bloom in dark, a plain gray line in light, a bit stronger than a divider, as thick as the current line, with rounded ends; its ends dim without vanishing, so the end of the navigation stays readable.

### Focus

- Form field line (light, implemented): no bloom, twice as thick, a gradient from the center (see Lines). While focused, the sheen of the focus ring spreads over it from the center to both ends, equally strong and frequent; none under `prefers-reduced-motion`.
- Focus rings (implemented): bloom only in dark; in light thicker, with a soft diagonal gradient centered on the accent, lighter at the top left, with the full lightness difference.
- Focus ring sheen (light, implemented): the passing sheen of the progress bar, equally strong and frequent, diagonal; none under `prefers-reduced-motion`.

### Status (light)

Reuses the existing patterns where they fit:

- progress (implemented): no bloom; a soft gradient centered on the accent, lighter at the start and darker at the tip; while the value is known, a sheen regularly passes over the line:
    - it brightens the line instead of turning white,
    - its length and motion follow the width of the whole element, never the value,
    - it accelerates, so a longer way takes longer, but less than proportionally,
- snackbar icon (both themes, implemented): accent and danger glow in the variant's own color in dark; in light no glow, a soft diagonal gradient instead, from a lighter shade of the variant's color to its text color; neutral has only a faint ambient glow in dark, none in light; in light the sheen of the focus ring passes over the icon of every variant, none under `prefers-reduced-motion`,
- invalid form field line (implemented): the focus line in red, half as thick at rest and full on focus; color and thickness change smoothly.

## 4. States

Deferred: light stays static across states for now.

## 5. Implementation plan

One commit per batch, in this order:

1. Main action in light: a gradient on the fill instead of a glow. Done.
2. Current: top-nav column of light in dark, a plain line in light; side-nav icon with a glow in dark, a gradient in light. Done.
3. Status in light: progress with a gradient and a sheen; snackbar icon with a gradient. Done.
4. Ambient as a token: the neutral framed button glow moves to a token, `none` in light. Done.
5. Ambient on the form field frame (dark only), without touching the bottom line.
6. Color preview: the hardcoded glow becomes a token (swatch and panel preview).
7. Wrap-up: remove unused tokens, add the light roles rule to `standard/`, move open items (focus, states) to `TODO.md`, delete this file.

## Appendix: recipes

### Main action, light theme - implemented

Lives in `styles/ids-theme.css` (`--ids-gradient-accent-fill`, `--ids-gradient-danger-fill`) and `action/framed-button/framed-button.css`; the code is the source of truth.

### Current, top-nav - implemented

Lives in `styles/ids-theme.css` (`--ids-color-light-line-track`, `--ids-glow-current`, `--ids-bloom-current-line`) and `top-nav/top-nav.css`; the code is the source of truth.

### Current, side-nav item - implemented

Lives in `styles/ids-theme.css` (`--ids-glow-current-icon`, `--ids-gradient-icon`) and `side-nav/side-nav-item/side-nav-item.css`; the code is the source of truth.

### Status, progress - implemented

Lives in `styles/ids-theme.css` (`--ids-gradient-accent-line`, `--ids-gradient-accent-sheen`) and `progress/progress.css`; the code is the source of truth.
