# Tokens

Design tokens (CSS custom properties), themes and how consumers change the look.

## token-layers · MUST

Tokens form three layers:

1. **Primitive** - raw palette colors without meaning. Defined only in the theme file. Other scales (radius, spacing, typography) have no primitive layer and start as semantic tokens.
2. **Semantic** - meaning (text, surface, border, accent, danger). Defined only in the theme file, built from primitives.
3. **Component** - a component's own tokens, built from semantic ones.

Component styles read only semantic and component tokens, never primitives.

**Check (review):** the theme file has no raw values in semantic tokens; grep component styles for `--ids-palette-`.

## token-naming · MUST

Each layer has its own name pattern:

| Layer     | Pattern                                 | Examples                                    |
| --------- | --------------------------------------- | ------------------------------------------- |
| Primitive | `--ids-palette-<color>-<step>`          | `--ids-palette-gray-10`                     |
| Semantic  | `--ids-<category>-<role>[-<variant>]`   | `--ids-color-text-muted`, `--ids-radius-md` |
| Component | `--ids-<component>[-<part>]-<property>` | `--ids-flat-button-content-color`           |

A primitive's `<step>` is its OKLCH lightness × 100 (`oklch(0.62 …)` → `-62`), so a higher step is lighter. `--ids-palette-white` and `--ids-palette-black` stand outside the color scales and have no step.

**Check (review):** token names in the theme file and component styles against the patterns.

## color-derivation · MUST

Every color comes from the palette:

- An opaque base color (surface, track, text, control fill) is a primitive. When none fits, add a primitive; never mix palette colors into a new base.
- A new gray step takes its scale's hue and a chroma that follows the scale's curve: between its neighbours' chroma, continuing their trend at the ends. The light and dark gray scales have separate curves.
- A color that accompanies a base (border, hairline, highlight) derives from it by changing only lightness: `oklch(from <base> calc(l + var(--ids-theme-sign) * <shift>) c h)`.
- Transparency (`color-mix(…, transparent)`, an alpha in `oklch()`) is only for layers over an unknown background: hover and press overlays, scrim, indicator fill, fill gradients, glows, shadows, and standalone dividers.

**Check (review):** the theme file and component styles for colors not built from primitives, `color-mix` of two opaque colors, and transparent bases or borders.

## color-roles · MUST

Each accent color (`accent`, `danger`) comes as a pair of semantic tokens:

| Token                     | Used for                                  |
| ------------------------- | ----------------------------------------- |
| `--ids-color-<name>`      | lines, rings, indicators, fills (`-fill`) |
| `--ids-color-<name>-text` | text and icons in that color              |

The text token derives from the base one with `oklch(from <base> L C h)`: hue from the base, lightness and chroma fixed per theme and shared by all accent colors, so it reaches 4.5:1 on the surfaces it is used on.

A surface whose background would break that contrast redefines the `-text` tokens in its own scope, for all accent colors at once, in `ids-theme.css`. Components never pick a variant.

**Check (review):** text and icon colors in component styles use `-text` tokens; lines, rings and fills use base tokens; `-text` values are set only in `ids-theme.css`, per theme or per surface scope.

## ids-prefix-only · MUST

The library defines and reads only `--ids-*` custom properties.

**Check (review):** grep library styles for `var(--` and `--` declarations without the `ids-` prefix.

## component-token-scope · MUST

A component token lives in its component's `:host`. Only a token shared by several components (e.g. panel, form control) lives in the theme file.

**Check (review):** component-named tokens in the theme file are used by more than one component.

## theme-file · MUST

The library publishes one self-contained theme file with the tokens of both themes and no `@import`; it is the only stylesheet shipped in `dist`. It defines only custom properties and `color-scheme`: no classes, no element selectors.

**Check (review):** `ng-package.json` assets; the theme file has no `@import` and only `:root` and `[data-theme]` blocks.

## theme-ownership · MUST

The library sets `color-scheme` (`light dark` on `:root`) and defines `[data-theme='light' | 'dark']`, which forces one scheme. The consumer sets only `data-theme` on `<html>`; without it, the system preference applies.

**Check (review):** `color-scheme` and the `data-theme` selectors are declared in the theme file.

## theme-differences · MUST

Color differences between themes are expressed with `light-dark()` in semantic tokens. Values `light-dark()` cannot express (e.g. shadow strength) are overridden by `[data-theme='light']` in the theme file. Component styles contain no theme-specific code.

**Check (review):** grep component styles for `data-theme` and `prefers-color-scheme`.

## public-tokens · MUST

Consumers change the look only through custom properties: semantic tokens globally, public component tokens locally (on an element or its ancestor). Public component tokens are the ones listed in the component's Storybook docs; classes and all other custom properties are internal and may change without notice. The component only reads its public tokens, with a default (`var(--ids-flat-button-size, var(--ids-size-control))`), and never declares them. A component may set public tokens of a component it contains (`--ids-icon-size` in `menu-item`); when consumers need to change that value, it exposes a public token of its own and passes it on.

**Check (review):** every custom property a component reads from outside is in its docs; component styles declare no public tokens of their own.
