# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## Open: Styles (continue later)

- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config

## Open: Tokens

- [ ] Gray scale: replace the ad-hoc steps with a regular grid (dense at both ends for surfaces, sparse in the middle for text), give each step a role, then map the semantic tokens onto it per theme
- [ ] `tokens/theme-ownership`: set `color-scheme: dark` on `:root`
- [ ] `tokens/theme-file`: remove the `.ids-floating-layer` class from the theme file
- [ ] `tokens/theme-differences`: move single-theme effects out of the theme file
    - [ ] progress: `--ids-gradient-accent-line`, `--ids-gradient-accent-sheen`, `--ids-bloom-current-line` (shared with top-nav)
    - [ ] top-nav: `--ids-glow-current`, `--ids-bloom-current-line`
    - [ ] framed-button: `--ids-glow-accent-fill`, `--ids-glow-danger-fill`, `--ids-gradient-accent-fill`, `--ids-gradient-danger-fill`, `--ids-glow-ambient`
    - [ ] lit icon, a shared recipe for side-nav-item and snackbar: `--ids-glow-accent-icon`, `--ids-glow-danger-icon`, `--ids-glow-current-icon`, `--ids-glow-ambient-icon`, `--ids-gradient-icon`, `--ids-color-icon-over-gradient`
    - [ ] form-field: `--ids-bloom-danger-rest`, `--ids-opacity-light-line-rest`
- [ ] `visual/accent-oklch`: give the accent and danger primitives the same lightness and chroma within a theme

## Open: Accessibility

- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Open: Controls

- [ ] Add a read-only state to the controls, next to disabled

## Design decisions to make (UX sessions)

- [ ] Spacing language: one step of the spacing scale per relation (inside a control, between controls, between groups and sections)
- [ ] Value control indicator size: one line of its label (`1lh`)?
- [ ] Color preview in light theme: separate the color from the background without a `currentColor` glow
