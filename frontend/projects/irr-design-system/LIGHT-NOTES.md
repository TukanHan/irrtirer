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
    - **ambient:** decoration, outside signals. Subliminal, only on elements with a body (framed buttons, form field frames), the same for all of a kind. Theme-dependent: dark only, none in light.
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
| Ambient     | nothing, decoration               | rest, dark only      | framed button neutral, form field frame (new)                                                  |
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
- Source hue derived from the fill (relative color), so variants get it automatically:
    - accent: shifted toward cyan,
    - danger: hue close to its own (between pink and orange, a light coral).
- Danger is calibrated weaker than accent: red reads heavier at the same strength.
- Quiet: tuned down in the app until it stops shouting; the layers stay subtle, the character comes from their mix, not their strength.

### Current (light, accepted as direction; details open)

- Layout stays as in dark: only the light is rebuilt, in the main action's source hue (light, saturated, shifted toward cyan).
- Side-nav item: the solid current fill stays; the icon gets a clean turquoise glow instead of the blurred accent smear.
- Top-nav: the light line stays (keeps the current marker in horizontal groups), as an aurora:
    - **line:** sharp, no halo around it, ends fading out,
    - **aurora:** light rising from the line into the link: turquoise source in the middle, fading into a faint accent halo.
- Dark theme unchanged.

### Focus

Deferred: stays as it is for now.

### Status (light, accepted as direction; checked during implementation)

Reuses the existing patterns, nothing new:

- progress: the line with an aurora, like the top-nav indicator in Current,
- snackbar icon: the clean icon glow, like the side-nav item in Current,
- invalid form field line: stays as it is, like Focus.

## 4. States

Deferred: light stays static across states for now.

## 5. Implementation plan

One commit per batch, in this order:

1. Main action in light: the recipe from the appendix.
2. Current in light: side-nav icon glow through a token, aurora on the top-nav indicator.
3. Status in light: progress and snackbar icon with the Current patterns, checked live.
4. Ambient as a token: the neutral framed button glow moves to a token, `none` in light.
5. Ambient on the form field frame (dark only), without touching the bottom line.
6. Color preview: the hardcoded glow becomes a token (swatch and panel preview).
7. Wrap-up: remove unused tokens, add the light roles rule to `standard/`, move open items (focus, states) to `TODO.md`, delete this file.

## Appendix: recipes

### Main action, light theme - accepted recipe

Approved by the owner after a try-on in the app (accent and danger framed buttons, light theme). Directions are in LIGHT-NOTES.md section 3; this file keeps the exact values, sketched the way they could land in code. Not implemented: tokens and component CSS are unchanged.

#### Tokens (`styles/ids-theme.css`, `[data-theme='light']`)

```css
--ids-glow-accent-fill:
    0 0 4px 1px oklch(from var(--ids-color-accent-fill) calc(l + 0.15) c h / 35%), 0 3px 12px oklch(from var(--ids-color-accent-fill) l c h / 28%);
--ids-glow-danger-fill:
    0 0 4px 1px oklch(from var(--ids-color-danger-fill) calc(l + 0.15) c h / 22%), 0 3px 12px oklch(from var(--ids-color-danger-fill) l c h / 19%);
--ids-glow-accent-source: oklch(from var(--ids-color-accent-fill) calc(l + 0.3) calc(c + 0.05) calc(h - 60) / 40%);
--ids-glow-danger-source: oklch(from var(--ids-color-danger-fill) calc(l + 0.3) calc(c + 0.05) calc(h - 19) / 40%);
```

Dark theme: `--ids-glow-*-source: transparent` (no source), glow tokens unchanged.

#### Component (`action/framed-button/framed-button.css`)

```css
:host {
    position: relative;
    isolation: isolate;
}

:host::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: -8px 18% -10px;
    filter: blur(4px);
    background: radial-gradient(closest-side at 50% 55%, var(--ids-action-glow-source, transparent), transparent);
}

:host([data-variant='accent']) {
    --ids-action-glow-source: var(--ids-glow-accent-source);
}

:host([data-variant='danger']) {
    --ids-action-glow-source: var(--ids-glow-danger-source);
}
```

The single-stop gradient was checked in the app: it looks the same as the two-stop one used during tuning.
The source must sit on the host, not on the button: a pseudo-element with negative z-index inside the button paints over the button's fill.
Open for the states step: what the layers do on hover, press, focus and disabled.

### Current, light theme - accepted direction, try-on values

Approved by the owner as a direction after a try-on in Storybook ("roughly like this; details to work on"). Directions are in LIGHT-NOTES.md section 3; this file keeps the try-on values, sketched the way they could land in code. Not implemented: tokens and component CSS are unchanged. Values are not final - the owner wants to tune details.

#### Shared color

The main action's source hue (see `main-action-light-recipe.md`), from `--ids-color-accent-fill`:

```css
--source: oklch(from var(--ids-color-accent-fill) calc(l + 0.3) calc(c + 0.05) calc(h - 60) / 40%);
--halo: oklch(from var(--ids-color-accent-fill) l c h / 10%);
```

#### Side-nav item (light)

Fill unchanged (`--ids-color-indicator-fill`). Icon glow replaces `--ids-glow-icon`:

```css
--ids-item-current-text-shadow: 0 0 6px oklch(from var(--ids-color-accent-fill) calc(l + 0.15) calc(c + 0.05) calc(h - 60) / 60%);
```

The source's own lightness (`l + 0.3`) was invisible on the pale fill; `l + 0.15` at 60% reads.
Override note: `side-nav-item.css` sets `--ids-item-current-text-shadow` on `:host .ids-side-nav-item`, so the light value belongs in a token (e.g. a light `--ids-glow-icon` or a new current-icon glow token), not an outside override.

#### Top-nav indicator (light)

```css
.ids-top-nav-indicator {
    filter: none;
    background: linear-gradient(to right, transparent, var(--ids-color-indicator) 25%, var(--ids-color-indicator) 75%, transparent);
}

.ids-top-nav-indicator::before {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 14px;
    background: radial-gradient(ellipse 60% 100% at bottom, var(--source), var(--halo) 45%, transparent);
}
```

Replaces the light `--ids-bloom-accent` (three drop-shadows with a full 0.5px core) on the indicator. The `::before` inherits the indicator's opacity fade; it follows the slide since it is inside the indicator.
Dark theme: unchanged (`--ids-bloom-accent` on a plain line). The aurora was seen in dark by accident and liked, but the turquoise is explicitly light-only.

#### TODO decision

"Current indicator in horizontal groups: keep or revisit the glowing line" - resolved: keep the line, its light becomes the aurora above. Item removed from TODO.md.
