# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## accessibility/semantics-source, accessibility/keyboard

## visual/channel-meaning

- [ ] `ids-action`: `:active` does not strengthen the overlay (no `--ids-overlay-press`)

## tokens/color-derivation

- [ ] `--ids-color-accent-fill`, `--ids-color-danger-fill`: mix the accent color with `surface-field`

## Open: Styles (continue later)

- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config

## Open: Tokens

- [ ] Gray scale: replace the ad-hoc steps with a regular grid (dense at both ends for surfaces, sparse in the middle for text), give each step a role, then map the semantic tokens onto it per theme
- [ ] Hover and press tint: one way of writing it (`--ids-color-overlay-hover` token, inline `color-mix` with `--ids-overlay-hover`/`-press`, or full `--ids-color-overlay` with `opacity` in `ids-item`)
- [ ] `--ids-press-scale-indicator`: rename, it scales the checkbox mark and slider thumb and is unrelated to `--ids-color-indicator`
- [ ] `--ids-color-overlay`, `--ids-overlay-hover`/`-press`, `--ids-color-overlay-hover`: rename to `tint`, `overlay` reads as floating layers

## Open: Accessibility

- [ ] Toggle state on buttons: `flat-button` cannot expose `aria-expanded` (disclosure) or `aria-pressed` (toggle), so app toggles (chevrons, tile visibility, theme) swap their `label` instead - consider state inputs with a stable label
- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Open: Storybook

- [ ] Stories render with the app's global styles (`storybook-doc` imports `irrtirer` `styles.css`), so a component that works only thanks to app styles goes unnoticed - consider rendering `ids` stories with library styles only
- [ ] `text-input` `States` story: the hover and focus columns look like rest, because `pseudoStates` targets `.ids-text-input-control`, a class the component no longer has

## Design decisions to make (UX sessions)

- [ ] Current indicator in horizontal groups: keep or revisit the glowing line
- [ ] Spacing language: one step of the spacing scale per relation (inside a control, between controls, between groups and sections)
- [ ] Value control indicator size: one line of its label (`1lh`)?
