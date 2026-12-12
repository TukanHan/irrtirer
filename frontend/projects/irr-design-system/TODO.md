# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## accessibility/semantics-source, accessibility/keyboard

- [ ] `toolbar` (app): `mat-radio-group` inside `ids-menu` breaks `role="menu"` (only menu items allowed, arrow keys find nothing) - deferred until the library has its own radio; then `menuitemradio` items in `ids-menu` (preferred) or a separate popover

## visual/channel-meaning

- [ ] `ids-action`: `:active` does not strengthen the overlay (no `--ids-overlay-press`)

## Open: Styles (continue later)

- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config

## Open: Tokens

- [ ] Gray scale: replace the ad-hoc steps with a regular grid (dense at both ends for surfaces, sparse in the middle for text), give each step a role, then map the semantic tokens onto it per theme
- [ ] Shadows: one geometry per level (`raised`, `floating`) shared by both themes, fixed layer opacity ratios per level, themes differ only by `--ids-shadow-strength`

## Open: Accessibility

- [ ] Toggle state on buttons: `flat-button` cannot expose `aria-expanded` (disclosure) or `aria-pressed` (toggle), so app toggles (chevrons, tile visibility, theme) swap their `label` instead - consider state inputs with a stable label
- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Open: Translations

- [ ] Built-in texts: once a component renders its own text (e.g. a close button label), decide how the library gets translations without depending on ngx-translate (e.g. an injection token / provider the app fills)

## Open: Storybook

- [ ] `text-input`, `number-input` stories: `valueChange` and `touch` are bound without actions in `props` (blur throws `ctx.touch is not a function`)
- [ ] `menu` story: the cleanup closes the menu with `Escape` without waiting for the leave animation, so the panel can leak into the next story test
- [ ] Stories render with the app's global styles (`storybook-doc` imports `irrtirer` `styles.scss`), so a component that works only thanks to app styles goes unnoticed - consider rendering `ids` stories with library styles only

## Open: Components and features

- [ ] Value control archetype (checkbox, radio, switch, slider): no component yet
- [ ] Drag blocks: how they tell entity types apart (icon, label, content color)

## Design decisions to make (UX sessions)

- [ ] Current indicator in horizontal groups: keep or revisit the glowing line
