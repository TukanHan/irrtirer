# irr-design-system - standard violations

Known deviations from `STANDARD.md`, grouped by rule. Remove an item once fixed.

## accessibility/apg-pattern, accessibility/keyboard

- [ ] `toolbar` (app): `mat-radio-group` inside `ids-menu` breaks `role="menu"` (only menu items allowed, arrow keys find nothing) - deferred until the library has its own radio; then `menuitemradio` items in `ids-menu` (preferred) or a separate popover

## Open: Standard

- [ ] `styles/read-only-public-tokens`: `menu-item` (`--ids-icon-size`, `--ids-icon-color`) and `side-nav-item` (`--ids-icon-size`) declare public tokens of the icon they contain - decide whether a component may set public tokens of its parts and word the rule accordingly
- [ ] `visual/channel-meaning`: "text brightens" on hover does not fit items that rest at full text color (menu) - word the rule for them
- [ ] On the standard refactor: make every `Check:` say whether ESLint/build covers it or it needs review, so `ids-audit` does not verify tooling-enforced rules by hand

## Open: Styles (continue later)

- [ ] Once the styles decisions are settled: rewrite all component styles against the `styles/*` rules (most of them do not comply yet, so violations are not listed one by one)
- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `STANDARD.md` to a pointer to the config
- [ ] Value control archetype (checkbox, radio, switch, slider): no component yet
- [ ] Extraordinary state (arc of light along the border, `--ids-gradient-extraordinary`): no recipe yet
- [ ] Remove `visual-draft/`

## Open: Accessibility

- [ ] Toggle state on buttons: `flat-button` cannot expose `aria-expanded` (disclosure) or `aria-pressed` (toggle), so app toggles (chevrons, tile visibility, theme) swap their `label` instead - consider state inputs with a stable label
- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook
- [ ] `text-input`, `number-input`: no accessible name without a visible `label` (e.g. the project name field in a dialog, where the title acts as the label) - consider `aria-label` / `aria-labelledby` inputs

## Open: Behavior

- [ ] `tooltip` on a form field (`text-input`, `number-input`) centers on the whole host (label, frame, errors) instead of the frame - `ids-form-field` marks its frame as the anchor, `IdsTooltip` connects to it when present

## Open: Translations

- [ ] Built-in texts: once a component renders its own text (e.g. a close button label), decide how the library gets translations without depending on ngx-translate (e.g. an injection token / provider the app fills)

## Open: Storybook

- [ ] Stories render with the app's global styles (`storybook-doc` imports `irrtirer` `styles.scss`), so a component that works only thanks to app styles goes unnoticed - consider rendering `ids` stories with library styles only

## Design decisions to make (UX sessions)

- [ ] Overlay intensity per state (`--ids-overlay-hover`, `--ids-overlay-press` per theme)
- [ ] Neutral drift strength
- [ ] Rename gray and neutral palette steps to their OKLCH lightness (`styles/token-naming`) once the gray scale is set
- [ ] Typography: font family (beyond Roboto)
- [ ] Text colors and contrast
- [ ] Align the action focus ring and the field focus line more closely
- [ ] Current indicator in horizontal groups: keep or revisit the glowing line
- [ ] Page character: the whole still lacks character
- [ ] Buttons look too plain - too little happens in them
- [ ] Drag blocks: how they tell entity types apart (icon, label, content color)
- [ ] Extraordinary arc in the light theme
- [ ] `--ids-color-danger` text is below WCAG AA in the dark theme: `ids-error` (3.7:1 on the raised surface, 4.1:1 on the base) and danger `ids-menu-item` (4:1, fails the menu `States` story test) - decide with text colors

## Tooling idea: automated a11y checks (axe)

Story tests (`projects/storybook-doc/vitest.config.mts`) fail on a11y violations in both themes; the `ids-audit` skill runs them.

- [ ] Run them in CI and block the deploy on failure - only once they pass
