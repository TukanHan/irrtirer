# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## Open: Styles (continue later)

- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config

## Open: Tokens

- [ ] Gray scale: replace the ad-hoc steps with a regular grid (dense at both ends for surfaces, sparse in the middle for text), give each step a role, then map the semantic tokens onto it per theme

## Open: Visual

- [ ] `visual/glow`: the light theme main action breaks "spreads evenly without an offset" (halo offset down, light source below the button) - rewrite the rule with the light roles rule (LIGHT-NOTES.md, batch 7)
- [ ] Framed button light source: offset down twice (uneven `inset` and `55%` gradient center) - keep one of them

## Open: Accessibility

- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Design decisions to make (UX sessions)

- [ ] Spacing language: one step of the spacing scale per relation (inside a control, between controls, between groups and sections)
- [ ] Value control indicator size: one line of its label (`1lh`)?
- [ ] Color preview in light theme: separate the color from the background without a `currentColor` glow
