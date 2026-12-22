# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## Open: Styles (continue later)

- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config

## Open: Tokens

- [ ] Gray scale: replace the ad-hoc steps with a regular grid (dense at both ends for surfaces, sparse in the middle for text), give each step a role, then map the semantic tokens onto it per theme
- [ ] `tokens/theme-ownership`: set `color-scheme: dark` on `:root`
- [ ] `visual/accent-oklch`: give the accent and danger primitives the same lightness and chroma in the dark theme

## Open: Accessibility

- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Open: Controls

- [ ] Add a read-only state to the controls, next to disabled

## Design decisions to make (UX sessions)

- [ ] Spacing language: one step of the spacing scale per relation (inside a control, between controls, between groups and sections)
- [ ] Value control indicator size: one line of its label (`1lh`)?
- [ ] Audit the gradients in light theme: the base color sits around the middle of a gradient, not at its edge
    - [ ] lit icon: `--ids-gradient-icon`
    - [ ] app `list-item` edge bar: `--ids-color-indicator-deep`
    - [ ] app headings: `--color-heading-end`
- [ ] Top-nav in light theme: draw the current line's gradient from the center to the sides, with half of the normal lightness difference, like the form field line
- [ ] `visual/channel-meaning`: remove the extraordinary state and its arc of light, no component has it; allow showy effects on the existing states instead
    - [ ] the looping motion rule in `standard/visual.md`: drop the extraordinary state there too
- [ ] Color preview in light theme: separate the color from the background without a `currentColor` glow
- [ ] Ambient glows in dark theme: decide which elements get one and how strong it is
