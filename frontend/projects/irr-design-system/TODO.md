# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## Open: Styles (continue later)

- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config

## Open: Tokens

- [ ] Gray scale: replace the ad-hoc steps with a regular grid (dense at both ends for surfaces, sparse in the middle for text), give each step a role, then map the semantic tokens onto it per theme
- [ ] `tokens/theme-ownership`: set `color-scheme: dark` on `:root`
- [ ] Rethink the color consistency of the accent and danger colors from scratch: is the same lightness and chroma in a theme still the right goal?
- [ ] `tokens/color-roles`: sort out which accent and danger color the text and the lines use in each theme, and the gradients in the light theme

## Open: Visual

- [ ] Inspect the icon in `ids-error`: its weight looks too thin

## Open: Accessibility

- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Open: Controls

- [ ] Add a read-only state to the controls, next to disabled

## Design decisions to make (UX sessions)

- [ ] Spacing language: one step of the spacing scale per relation (inside a control, between controls, between groups and sections)
- [ ] Value control indicator size: one line of its label (`1lh`)?
