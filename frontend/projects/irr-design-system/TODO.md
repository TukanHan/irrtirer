# irr-design-system - standard violations

Known deviations from `STANDARD.md`, grouped by rule. Remove an item once fixed.

## accessibility/apg-pattern, accessibility/keyboard

- [ ] `toolbar` (app): `mat-radio-group` inside `ids-menu` breaks `role="menu"` (only menu items allowed, arrow keys find nothing) - deferred until the library has its own radio; then `menuitemradio` items in `ids-menu` (preferred) or a separate popover

## visual/motion

- [ ] `flat-link`: the current line fades in and out per link instead of sliding between links - needs a horizontal group container (e.g. a `<nav>` landmark around the toolbar links) that owns and moves one indicator
- [ ] Floating layers (`menu`, `tooltip`) appear and leave without motion - unroll from the trigger side and leave the same way (CDK overlay animation hooks)

## archetype-recipe

- [ ] `flat-link` is an item in a horizontal group but lives in the `action` entry point - move it once the group container exists

## Open: Standard

- [ ] On the standard refactor: make every `Check:` say whether ESLint/build covers it or it needs review, so `ids-audit` does not verify tooling-enforced rules by hand

## Open: Styles (continue later)

- [ ] Once the styles decisions are settled: rewrite all component styles against the `styles/*` rules (most of them do not comply yet, so violations are not listed one by one)
- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `STANDARD.md` to a pointer to the config
- [ ] Rewrite component styles against the `visual/*` rules (most of them do not comply yet)
- [ ] `menu-item`: danger tone (danger text and red focus ring through the `ids-focus-ring` color and bloom knobs) for destructive actions
- [ ] Disabled opacity: `flat-button` still uses a literal `0.5` instead of `--ids-opacity-disabled`
- [ ] Value control archetype (checkbox, radio, switch, slider): no component yet
- [ ] Extraordinary state (arc of light along the border, `--ids-gradient-extraordinary`): no recipe yet
- [ ] Remove deprecated aliases from the theme file
- [ ] Remove `visual-draft/`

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
- [ ] Rename gray and neutral palette steps to their OKLCH lightness (`styles/token-naming`) once the gray scale is set
- [ ] Typography: font family (beyond Roboto), size and weight scale, text colors and contrast, how text reacts to states (e.g. field label on focus, label size)
- [ ] Align the action focus ring and the field focus line more closely
- [ ] Current indicator in horizontal groups: keep or revisit the glowing line
- [ ] Page character: the whole still lacks character
- [ ] Drag blocks: how they tell entity types apart (icon, label, content color)
- [ ] Extraordinary arc in the light theme
- [ ] `flat-button` `danger` text contrast is below WCAG AA in both themes (story tests fail on its `States` story) - decide with typography
- [ ] `ids-error` text (`--ids-color-danger`) is below WCAG AA in the dark theme (3.7:1 on the raised surface, 4.1:1 on the base) - no story shows an error, so story tests miss it; decide with typography
- [ ] Visibility of the flat-button focus indicator (only a 0.1 overlay, `outline: none`) - check against WCAG

## Tooling idea: automated a11y checks (axe)

Story tests (`projects/storybook-doc/vitest.config.mts`) fail on a11y violations in both themes; the `ids-audit` skill runs them.

- [ ] Run them in CI and block the deploy on failure - only once they pass
