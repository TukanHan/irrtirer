# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## accessibility/semantics-source, accessibility/keyboard

- [ ] `toolbar` (app): `mat-radio-group` inside `ids-menu` breaks `role="menu"` (only menu items allowed, arrow keys find nothing) - deferred until the library has its own radio; then `menuitemradio` items in `ids-menu` (preferred) or a separate popover

## visual/channel-meaning

- [ ] `ids-action`: `:active` does not strengthen the overlay (no `--ids-overlay-press`)

## tokens/token-naming

- [ ] Gray scale: steps are not named after their OKLCH lightness (`gray-3` is near white), and the cool tint is uneven (chroma from 0.003 to 0.022) while `neutral` has none
    1. Define one cool scale with a fixed hue and chroma, only lightness varies (reference `#1e2023`: hue ~260, chroma ~0.006)
    2. Merge `neutral` into it, unless the side-nav rail should stay untinted
    3. Rename the steps to their OKLCH lightness

## Open: Styles (continue later)

- [ ] Look into stylelint (e.g. allowed units per property) - once it enforces a styles rule, shorten that rule in `standard/styles.md` to a pointer to the config
- [ ] Text levels: the standard does not say when to use `strong`, `text`, `secondary` or `muted` - add a `visual/text-levels` rule mapping each level to its role (contrast stays with axe):
    - `strong`: emphasis by state (hover, current or selected)
    - `text`: content and values
    - `secondary`: supporting text (labels, tooltips, shortcuts, icons beside text)
    - `muted`: text that yields at rest (other items in a group, borderless actions, placeholder)

## Open: Accessibility

- [ ] Toggle state on buttons: `flat-button` cannot expose `aria-expanded` (disclosure) or `aria-pressed` (toggle), so app toggles (chevrons, tile visibility, theme) swap their `label` instead - consider state inputs with a stable label
- [ ] Consider a keyboard support table per control (key → behavior), e.g. in the class JSDoc or docs page, so it can be checked against the spec and in Storybook

## Open: Translations

- [ ] Built-in texts: once a component renders its own text (e.g. a close button label), decide how the library gets translations without depending on ngx-translate (e.g. an injection token / provider the app fills)

## Open: Storybook

- [ ] Stories render with the app's global styles (`storybook-doc` imports `irrtirer` `styles.scss`), so a component that works only thanks to app styles goes unnoticed - consider rendering `ids` stories with library styles only

## Open: Components and features

- [ ] Value control archetype (checkbox, radio, switch, slider): no component yet
- [ ] Drag blocks: how they tell entity types apart (icon, label, content color)

## Design decisions to make (UX sessions)

- [ ] Current indicator in horizontal groups: keep or revisit the glowing line
