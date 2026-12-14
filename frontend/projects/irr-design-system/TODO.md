# irr-design-system - standard violations

Known deviations from the standard (`standard/`), grouped by rule. Remove an item once fixed.

## accessibility/semantics-source, accessibility/keyboard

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

- [ ] `ids-dialog-title`: close button label is hardcoded `Close` (breaks `structure/` "text comes in through inputs"; must be in the UI language)
- [ ] Built-in texts: once a component renders its own text (e.g. a close button label), decide how the library gets translations without depending on ngx-translate (e.g. an injection token / provider the app fills)

## Open: Storybook

- [ ] Story tests: axe checks `ids-icon` ligatures as text (4.5:1), but icons are non-text (WCAG 1.4.11, 3:1) - exclude `ids-icon` from `color-contrast` and verify icon colors reach 3:1 in both themes; until then the dialog story fails on the muted close button
- [ ] Stories render with the app's global styles (`storybook-doc` imports `irrtirer` `styles.scss`), so a component that works only thanks to app styles goes unnoticed - consider rendering `ids` stories with library styles only

## Open: Components and features

- [ ] Value control archetype: radio and switch have no component yet
- [ ] Drag blocks: how they tell entity types apart (icon, label, content color)

## Design decisions to make (UX sessions)

- [ ] Current indicator in horizontal groups: keep or revisit the glowing line
- [ ] Spacing language: one step of the spacing scale per relation (inside a control, between controls, between groups and sections)
- [ ] Value control indicator size: one line of its label (`1lh`)?
- [ ] Glass review (all floating layers: menu, tooltip, autocomplete, dialog): unify glass with the light language. Concept: heavy blur (~24-40px) and high fill opacity (~85-90%) turn what lies beneath into a soft single-tone wash; a stronger `saturate()` lets its colors through as a tinted glow, so accents, bloom and focus stand out on a calm base (reference: VS Code hovers). Settle there the dialog panel's fill, blur and border (fallback: an opaque panel without glass; border derived from the fill ±0.05 lightness like the app hairline instead of a translucent overlay), and update `visual/archetype-recipe` if glass changes
