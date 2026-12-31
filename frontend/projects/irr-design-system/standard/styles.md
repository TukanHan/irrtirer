# Styles

How component styles are written: files, recipes, classes, sizing and values. Tokens and themes: `tokens`.

## plain-css · MUST

Library styles are plain CSS files (`.css`), no preprocessor. Components reference them with `styleUrl`/`styleUrls`; no inline `styles`.

**Check (review):** no `.scss`/`.sass` files and no `styles:` in component decorators.

## shared-recipes · MUST

A look used by several components is written once and reused in one of two ways:

- **Composition:** components that share a structure use one component that carries the look (`ids-form-field` inside text and number inputs).
- **Recipe:** otherwise, a recipe in `styles/shared/` (one per file), included through `styleUrls` with a relative path.

**Check (review):** no rule block is copied between component stylesheets; each file in `styles/shared/` covers one recipe.

## recipe-knobs · MUST

A recipe exposes what a component may change as custom properties. A component sets those properties and does not override the recipe's selectors or properties. In `styleUrls`, shared files come first and the component's own file last.

**Check (review):** component stylesheets do not repeat recipe selectors; order of `styleUrls`.

## public-recipes · MUST

Every recipe ships in `dist`, and its class and knobs are part of the public API. A consumer that needs its look on an element of its own includes it through `styleUrls`, puts its class on that element and changes it only through the knobs.

**Check (review):** consumer stylesheets have no selectors into recipe classes.

## class-naming · MUST

Classes describe template structure only and are named `ids-<component>[-<part>]` (`ids-form-field-label`), without BEM `__`/`--`. Every class has the `ids-` prefix.

Exceptions: a recipe's class is named after the recipe (`ids-focus-ring`); typography recipes describe a text role, named `ids-type-<role>` (`ids-type-label`).

**Check (review):** grep library templates for classes without the `ids-` prefix or with `__`/`--`.

## host-sizing · MUST

A component's default width follows its kind, set with `display` on `:host`:

- **Actions and inline elements** (button, link, icon) take the width of their content: `inline-block`.
- **Form controls, rows and containers** fill the available width: `block`.

Every component with a template declares `display`; one that renders nothing in place (its content lives in a floating layer) uses `none`. A component sets no fixed width of its own to fill or fit; the parent layout limits it.

**Check (review):** every component's styles, shared ones included, declare `display` on `:host`.

## control-height · SHOULD

A control one row tall (button, link, single-line field) is `--ids-size-control` high. The height comes from that token, not from padding and line-height. Multi-row controls (textarea, color picker) and deliberately compact or large ones (e.g. a button inside a field, a nav rail) size themselves, ideally through a public size token.

**Check (review):** one-row controls in a row line up at `--ids-size-control`.

## no-literals · MUST

Colors, spacing, typography, radii and border widths in component styles come from tokens.

**Check (review):** grep component styles for hex, `rgb(`, `hsl(` and named colors, and for literal values in `padding`, `margin`, `gap`, `font-size`, `border-radius` and border widths.

## value-steps · SHOULD

Values follow regular steps, never picked by eye. This holds for tokens and for one-off values in component styles:

- Take a step of the aspect's scale. When none looks right, reconsider the design before adding a step.
- An aspect without a scale reuses a value already used for a similar purpose; a new one keeps an even distance from its neighbours.
- Things with a similar role use the same value. Once they also share a meaning, they move to a common token or recipe; equal numbers with different meanings stay separate.

| Aspect                          | Steps                               |
| ------------------------------- | ----------------------------------- |
| Opacity, lightness shift        | 1.25%, 2.5%, 5%, 10%, then every 5% |
| Spacing, radii, type, glow blur | the tokens of the theme file        |

**Check (review):** new values are on their aspect's scale or match a similar element.

## size-and-motion-tokens · SHOULD

Sizes and motion values (durations, easings) in component styles come from tokens; those token sets grow as needed.

**Check (review):** grep component styles for literal sizes, durations and easings.

## units · MUST

A value's unit follows whether it should grow with the user's font size setting, both in token definitions and in one-off literals:

- `rem` - what scales with text: font sizes, spacing, control and icon sizes, min/max widths.
- `em` - what follows the element's own font size: an inline icon (`1em`), `letter-spacing`.
- `lh` - what follows the surrounding line of text: an icon's default size (`font-size: 1lh` reads the parent's line height), so an icon is one line tall.
- `px` - details that must not thicken: borders, outlines, shadows, `blur()`, radii, decorative offsets.
- `line-height` is unitless.

**Check (review):** grep library styles for `px` outside the listed properties and for `line-height` with a unit.
