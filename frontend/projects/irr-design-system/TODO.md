# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## accessibility/semantics-source, accessibility/keyboard

- [ ] `toolbar` (app): `mat-radio-group` inside `ids-menu` breaks `role="menu"` (only menu items allowed, arrow keys find nothing) - deferred until the library has its own radio; then `menuitemradio` items in `ids-menu` (preferred) or a separate popover

## Open: Styles (continue later)

- [ ] Once the styles decisions are settled: rewrite all component styles against the `styles/*` and `tokens/*` rules (most of them do not comply yet, so violations are not listed one by one)
- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config
- [ ] Value control archetype (checkbox, radio, switch, slider): no component yet
- [ ] Extraordinary state (arc of light along the border, `--ids-gradient-extraordinary`): no recipe yet

## Open: Accessibility

- [ ] Toggle state on buttons: `flat-button` cannot expose `aria-expanded` (disclosure) or `aria-pressed` (toggle), so app toggles (chevrons, tile visibility, theme) swap their `label` instead - consider state inputs with a stable label
- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Open: Translations

- [ ] Built-in texts: once a component renders its own text (e.g. a close button label), decide how the library gets translations without depending on ngx-translate (e.g. an injection token / provider the app fills)

## Open: Storybook

- [ ] Stories render with the app's global styles (`storybook-doc` imports `irrtirer` `styles.scss`), so a component that works only thanks to app styles goes unnoticed - consider rendering `ids` stories with library styles only

## Design decisions to make (UX sessions)

- [ ] Overlay intensity per state (`--ids-overlay-hover`, `--ids-overlay-press` per theme)
- [ ] Neutral drift strength
- [ ] Rename gray and neutral palette steps to their OKLCH lightness (`tokens/token-naming`) once the gray scale is set
- [ ] Text colors and contrast
- [ ] Align the action focus ring and the field focus line more closely
- [ ] Current indicator in horizontal groups: keep or revisit the glowing line
- [ ] Page character: the whole still lacks character
- [ ] Drag blocks: how they tell entity types apart (icon, label, content color)
- [ ] Extraordinary arc in the light theme

## Tooling idea: automated a11y checks (axe)

Story tests (`projects/storybook-doc/vitest.config.mts`) fail on a11y violations in both themes; the `ids-audit` skill runs them.

- [ ] `side-nav` `States` story test is flaky in the dark theme: the current item's icon sometimes measures 2.81:1 (below 3:1)
- [ ] `menu` shortcuts (`.ids-menu-item-shortcut`, `text-muted`) on the open panel measure 4.25:1 in the dark theme (below 4.5:1); the `menu` `Default` story test fails on it
- [ ] Consider a native `placeholder` on the field `input` instead of the overlaid text, so axe can measure its contrast
- [ ] Run them in CI and block the deploy on failure - only once they pass
