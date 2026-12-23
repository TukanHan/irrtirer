# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## Open: Styles (continue later)

- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config

## Open: Tokens

- [ ] Opacity scale: 1.25%, 2.5%, 5%, 10%, then every 5%; add it to the standard and move the values in the library and the app onto it
- [ ] Gray scale: replace the ad-hoc steps with a regular grid (dense at both ends for surfaces, sparse in the middle for text), give each step a role, then map the semantic tokens onto it per theme
- [ ] `tokens/theme-ownership`: set `color-scheme: dark` on `:root`
- [ ] `visual/accent-oklch`: give the accent and danger primitives the same lightness and chroma in the dark theme
- [ ] `visual/emphasis-dark`: sort out which accent and danger color the text, the lines and their glows or gradients use in each theme; in the dark theme the lit icon glow (`ids-lit-icon.css`, `snackbar-panel.css`) is darker than its icon, `currentColor` fixes it

## Open: Accessibility

- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Open: Controls

- [ ] Add a read-only state to the controls, next to disabled

## Design decisions to make (UX sessions)

- [ ] Spacing language: one step of the spacing scale per relation (inside a control, between controls, between groups and sections)
- [ ] Value control indicator size: one line of its label (`1lh`)?
- [ ] Audit the gradients in light theme: the base color sits around the middle of a gradient, not at its edge
    - [ ] app headings: `--color-heading-end`
- [ ] Light theme gradient: neighboring hues around the blue of the dark theme instead of a lighter and a darker shade of one hue? Try it on one element first
