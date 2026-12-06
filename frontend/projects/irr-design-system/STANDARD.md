# irr-design-system - standard

Rules every component in the library must follow.

## How to read

- A rule is referenced as `<category>/<rule>`; the category is its section heading in lowercase (`## Structure` → `structure/`).
- Levels follow RFC 2119: **MUST** is mandatory, **SHOULD** may be broken with a reason. One level per rule.
- `Check (<how>)` says who verifies the rule: `lint`, `build`, `test`, `story-test` - tooling, its result decides; `review` - read the code or Storybook. A rule may list several.
- The standard covers only library-specific decisions that are otherwise ambiguous. It does not repeat TypeScript, the workspace ESLint, the formatter or the workspace `AGENTS.md` files. Rules enforced by the library's own lint or build stay as a short entry with their `Check`.

## Structure

Where code lives, what each entry point exports and what the library depends on.

### entry-point-per-family · MUST

Each component family (a component with its variants and parts) lives in its own secondary entry point with `ng-package.json` and `public-api.ts`. Do not merge unrelated families to make bigger packages. Test doubles for consumers live in a nested `testing` entry point of their family (`irr-design-system/icon/testing`).

**Check (review):** folder listing.

### internal-entry-point · MUST

Shared library internals live in the `internal` entry point. It is not part of the consumer API.

**Check (review):** no consumer-facing `public-api.ts` re-exports from `irr-design-system/internal`.

### cross-entry-imports-by-package · MUST

Code in one entry point imports another by package path (`irr-design-system/internal`), never by a relative path.

**Check (build).**

### empty-root-api · MUST

`src/public-api.ts` exports nothing; consumers import entry points only.

**Check (lint).**

### named-exports · MUST

`public-api.ts` uses named exports only.

**Check (lint).**

### public-symbol-prefix · MUST

Every symbol exported from a consumer-facing entry point starts with `Ids` (constants: `IDS_`, provider functions: `provideIds`), including types used by component inputs.

**Check (lint, review):** lint covers exported names; review the types used by component inputs.

### no-internal-exports · MUST

Parts used only inside the library (e.g. an overlay panel, a counter) are not exported from a consumer-facing `public-api.ts`.

**Check (review):** each `public-api.ts`.

### folder-layout · MUST

The main component of an entry point sits in its root; its parts and services go to subfolders. An entry point with several equal components (`action`, `form`) puts each in its own subfolder. The root contains nothing else besides `ng-package.json` and `public-api.ts`.

**Check (review):** folder listing.

### file-name-matches-class · MUST

A file and its folder are named after the class they declare, without the `Ids` prefix, in kebab-case (`IdsTextInput` → `text-input/text-input.ts`).

**Check (review):** class names against file paths.

### one-declaration-per-file · MUST

A file declares one class.

**Check (lint).**

### presentational-only · MUST

Components know nothing about the app that uses them: no imports from app code and no app-level infrastructure (state management, translations, data access). Text comes in through inputs or content projection.

**Check (review):** grep imports for app paths and such libraries (e.g. `@ngrx`, `@ngx-translate`, `HttpClient`).

### dependencies · MUST

Components are built from scratch. The library builds on Angular's foundation packages, which provide capabilities the app relies on anyway (framework, forms, router, CDK behavior without a look), and on the packages they require. Packages that ship ready-made components or a look (e.g. Angular Material) or any other third-party library are not used. Every package the library imports is listed in its `package.json`.

**Check (review):** imports against `peerDependencies` (e.g. `@angular/forms`, `rxjs`).

## API

What a consumer sees on a component: inputs, outputs and the contracts components implement.

### shared-vocabulary · MUST

The same concept uses the same name and type in every component:

- `disabled: boolean`
- `label: string` - text the component renders itself (on the control or in its tooltip), also used as its accessible name
- `ariaLabel: string` - accessible name only, when the visible content is projected and is not text (e.g. icon only)
- `variant: 'accent' | 'neutral' | 'danger'`, default `'neutral'`
- `clicked: MouseEvent` - click output

**Check (review):** grep `input(`/`output(` for synonyms (`isDisabled`, `text`, `color`, `click`...).

### boolean-attribute · MUST

Every boolean input uses `transform: booleanAttribute`.

**Check (review):** grep `input<boolean>` without `booleanAttribute`.

### directive-input-prefix · MUST

Directive inputs start with the directive name (`idsTooltip`, `idsTooltipPosition`).

**Check (review):** grep `input(` in `@Directive` classes.

### content-vs-input · SHOULD

Rich visible content comes through `<ng-content>`; plain text that is also used in attributes (aria, tooltip) comes through an `input()`.

**Check (review):** templates.

### capability-interfaces · MUST

What several components share, or what another part of the library relies on (e.g. a menu trigger), is an interface in the `internal` entry point. Components implement it; the cooperating part depends on the interface, not on concrete components. Prefer an existing `@angular/cdk` interface when one fits.

**Check (review):** components with a `clicked` output declare `implements Clickable`; same for every other capability interface.

### element-ids · MUST

An id the library needs (for `<label for>` or ARIA relations such as `aria-controls`, `aria-describedby`) is generated from `IdentityCounter` as `ids-<component>-<n>`. A component whose id a consumer may need to reference (form controls) accepts an `id` input through `IdentityGenerator` and falls back to the generated one.

**Check (review):** grep `[id]`, `aria-controls`, `aria-describedby`, `aria-labelledby` for ids not built this way.

### form-control-contract · MUST

A form control implements `FormValueControl`, exposes `value` (model), `touch` (output) and the inputs `label`, `disabled`, `required`, `placeholder`, `invalid`, `touched`, and takes its id as `api/element-ids` says.

**Check (review):** form controls against `text-input`.

## Accessibility

Target: WCAG level AA. Interaction patterns follow the WAI-ARIA Authoring Practices Guide (APG). How states are exposed: `states/aria-state`.

### semantics-source · MUST

A component takes its roles and keyboard support from one source, named in its class JSDoc:

- **Native element** (`<button>`, `<a>`, `<input>`, `<label>`, `<nav>`) whenever one exists, instead of a `role` on a generic element. `Renders a native <button>.`
- **APG pattern**, implemented in full (roles, keyboard, focus management), for an overlay or several cooperating parts (menu, tooltip, tabs, dialog...). `Implements the [APG <Name> pattern](<url>).`
- **Decorative** (no role, hidden with `aria-hidden`). `Hidden from assistive technology.`

**Check (review, test):** the class JSDoc has one of these lines; grep templates for `role="button"`, `role="link"`, `(click)` on `div`/`span`; for a pattern, the spec covers its roles and keyboard interactions.

### accessible-name · MUST

Every interactive component has an accessible name, from `label` or `ariaLabel` (`api/shared-vocabulary`).

**Check (story-test, review):** axe in story tests; icon-only stories.

### keyboard · MUST

Everything operable with a pointer is operable with a keyboard. Overlays close on `Escape` and return focus to the element that opened them.

**Check (review):** keyboard walk-through in Storybook.

### form-control-a11y · MUST

A form control is labelled through `<label for>`, passes `required` to the native input, and links its errors to the input with `aria-describedby`.

**Check (story-test, review):** axe in story tests; form control templates.

## States

Which states exist and how they are wired to the DOM. How they look: `visual/channel-meaning`.

### state-model · MUST

States form three layers, applied in this order.

1. **Availability** - a gate for everything below.
    - `disabled` blocks interaction and hides persistent states.
    - `readonly` blocks editing but keeps interaction.
2. **Persistent** - from component state, not the pointer. They last through every interaction state. The highest one decides the base look; others may add non-conflicting accents.
    1. `invalid`
    2. `current`, `selected`, `checked`
    3. `open`, `expanded`
3. **Interaction** - transient, layered on top of the persistent state. They combine, since each has its own channel (`visual/channel-meaning`); where two share a channel, the higher one wins.
    1. `:active`
    2. `:focus-visible` (text fields: `:focus`)
    3. `:hover`
    4. rest

Every combination of a persistent and an interaction state is distinguishable: `invalid` + `:hover` differs both from `invalid` at rest and from `:hover` alone.

**Check (review):** selectors exclude `disabled` and stronger states on the same channel (`:not(:disabled)`, `:not(:active)`); the `States` story (`docs/state-matrix`).

### aria-state · MUST

When an ARIA attribute exists for a state (`aria-invalid`, `aria-current`, `aria-expanded`, `aria-disabled`), it is set on the element that carries the role (native input, link, button) and reflects what is shown on screen. Styles target that attribute (from a wrapper via `:has()`), with no parallel state class. The current state is never named `active`, which is reserved for `:active`.

**Check (review):** grep state classes (`--invalid`, `--current`, `--open`, `active`) that have an ARIA counterpart.

### disabled-marker · MUST

A native control uses the native `disabled` attribute. An element without one (e.g. a link) uses `aria-disabled="true"` and `tabindex="-1"`, and styles target `[aria-disabled='true']`. A disabled element keeps its role and accessible name.

**Check (review):** templates of disabled-capable components.

### look-attributes · MUST

An input that changes the look (e.g. `variant`, `size`) is reflected as `data-<input>` on the host (`host: { '[attr.data-variant]': 'variant()' }`) and styled with `:host([data-<input>='<value>'])`. States use ARIA and pseudo-classes (`states/aria-state`), not these attributes.

**Check (review):** no modifier classes in templates; look selectors use `:host([data-*])`.

## Visual

How components look. Direction: quiet, crafted controls; light is a rare channel that carries meaning. Dark is the native theme.

### archetype-recipe · MUST

Every component belongs to one archetype and takes its recipe; it gets no look of its own. A composite (e.g. combobox: field + floating layer + items) combines archetypes without a new recipe. Content primitives (icon) have no archetype and inherit their color.

| Archetype      | Members                                              | Recipe                                                                                                                                                                                   |
| -------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Action         | framed button, borderless button (text or icon only) | Form (framed, borderless) and variant (neutral, accent, danger) are separate axes. Borderless is neutral only. Framed accent and danger are filled, without a border.                    |
| Field          | text input, select, textarea                         | Field surface, label above.                                                                                                                                                              |
| Value control  | checkbox, radio, switch, slider                      | Small indicator next to its label; the checked or filled part takes the accent fill.                                                                                                     |
| Item in group  | nav items, menu items, options, tabs, list rows      | No border. In a group with a current or selected state, the others rest muted and the group indicator marks the current one; without such a state (menu), items rest at full text color. |
| Floating layer | menu, tooltip, hover card, dialog, toast             | Glass and a clear shadow; emerges from its trigger (toast: from its screen edge).                                                                                                        |
| Surface        | panel, card, toolbar                                 | One lightness step and a hairline.                                                                                                                                                       |

**Check (review):** each component takes its archetype's recipe, included or through a composed component (`styles/shared-recipes`); no component-specific colors, borders or effects beyond the recipe's knobs.

### channel-meaning · MUST

Each visual channel has one meaning across the library. This is how the states of `states/state-model` look:

| State                                       | Channel                                                                                              |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `:hover`                                    | Neutral: overlay, brighter border or fill; muted text may brighten.                                  |
| `:active`                                   | Slight shrink of the whole control; an overlay, where there is one, strengthens.                     |
| `:focus-visible`                            | Accent light (`visual/focus-light`).                                                                 |
| `current`, selected                         | Group indicator: a sliding accent line in horizontal groups, an accent-tinted fill in vertical ones. |
| `invalid`                                   | The light turns red: a faint red line at rest, full on focus.                                        |
| `open`                                      | Motion: the chevron rotates.                                                                         |
| `disabled`                                  | Fade (opacity).                                                                                      |
| Extraordinary (e.g. a long process running) | An arc of light travelling along the border; never an interaction state.                             |

**Check (review):** state selectors change only their own channel; the `States` story (`docs/state-matrix`).

### focus-light · MUST

Focus is signalled by color: an accent light (red in the danger variant) on the element's outline. Its shape follows the archetype:

- **Framed or filled form, value control:** a ring around the shape (slider: around the thumb), offset from it.
- **Borderless form (borderless action, item):** the same ring on the edge of the hover surface, drawn inside.
- **Field:** a line along the bottom; the field border stays unchanged.

**Check (review):** focus styles of each archetype's recipe; keyboard walk-through in Storybook.

### cursor · MUST

Interactive elements use `cursor: pointer`; disabled ones use `cursor: default`.

**Check (review):** grep `cursor:`.

### accent-budget · MUST

At rest, the accent appears only in:

- the primary action (one per view),
- the current or selected indicator,
- checked or filled values.

Hover only strengthens it. Text is not accent-colored at rest. The danger color marks only errors and destructive actions. Content colors (e.g. canvas sectors) stay outside the UI palette.

**Check (review):** grep component styles for accent tokens outside these states.

### accent-oklch · MUST

Within a theme, all accent primitives share OKLCH lightness and chroma and differ only in hue. A new accent takes the theme's lightness and chroma and its own hue.

**Check (review):** accent primitives in the theme file are written in `oklch()` with the same L and C per theme.

### depth · MUST

Surface levels differ by lightness (in the dark theme, higher is lighter) and a hairline border. A shadow means "floats over content": subtle for surfaces over the workspace, clear for floating layers; nested elements get none. Glass is reserved for floating layers.

**Check (review):** grep component styles for shadow and `backdrop-filter` outside surface and floating-layer recipes.

### shape · SHOULD

- Actions and items in horizontal groups: pill.
- Everything else (fields, surfaces, floating layers, items in vertical groups): one shared medium radius, also when nested.
- A surface docked to a window edge (rail, bar) has no radius and its hairline only on the inner edge.

**Check (review):** grep `border-radius` for tokens other than the pill and medium radius.

### glow · MUST

Glow sits on a line or on the text or icon itself, never as a halo around a box.

**Check (review):** grep `box-shadow` with a colored spread around boxes.

### motion · MUST

- Fades (color, overlay, light) are linear; movement (press, indicator, chevron, layers) decelerates. An element that leaves accelerates instead. No springiness or overshoot.
- Light fades in and out, never jumps.
- What has a direction moves (horizontal group indicator, chevron); a vertical group fill cross-fades.
- The group indicator moves only when the user switches items, not on first render or layout change.
- Floating layers unroll from their trigger side and leave the same way, without scaling.
- Looping motion (pulse, rotation, shimmer) is reserved for extraordinary and loading states.

**Check (review):** grep `transition` and `animation` for easings and durations outside motion tokens and for `infinite`; review transitions in Storybook.

### reduced-motion · MUST

Under `prefers-reduced-motion: reduce`, only opacity and lightness changes remain.

**Check (review):** every component with movement or looping animation has a `prefers-reduced-motion` block.

### theme-translation · SHOULD

The light theme translates the dark one rather than inverting it: light becomes solid color (thicker lines, bloom turns into a soft colored shadow) and each theme's values are chosen independently in the semantic layer. The workspace stays dark in both themes.

**Check (review):** compare both themes in the `States` stories.

## Styles

How component styles are written: files, recipes, classes, sizing and values. Tokens and themes: `tokens`.

### plain-css · MUST

Library styles are plain CSS files (`.css`), no preprocessor. Components reference them with `styleUrl`/`styleUrls`; no inline `styles`.

**Check (review):** no `.scss`/`.sass` files and no `styles:` in component decorators.

### shared-recipes · MUST

A look used by several components is written once and reused in one of two ways:

- **Composition:** components that share a structure use one component that carries the look (`ids-form-field` inside text and number inputs).
- **Recipe:** otherwise, a recipe in `styles/shared/` (one per file), included through `styleUrls` with a relative path (`ids-action`, `ids-item`, `ids-surface`, `ids-floating-layer`, `ids-focus-ring`, typography roles).

**Check (review):** no rule block is copied between component stylesheets; each file in `styles/shared/` covers one recipe.

### recipe-knobs · MUST

A recipe exposes what a component may change as custom properties. A component sets those properties and does not override the recipe's selectors or properties. In `styleUrls`, shared files come first and the component's own file last.

**Check (review):** component stylesheets do not repeat recipe selectors; order of `styleUrls`.

### class-naming · MUST

Classes describe template structure only and are named `ids-<component>[-<part>]` (`ids-form-field-label`), without BEM `__`/`--`. Every class has the `ids-` prefix.

Exceptions: a recipe's class is named after the recipe (`ids-focus-ring`); typography recipes describe a text role, named `ids-type-<role>` (`ids-type-label`).

**Check (review):** grep library templates for classes without the `ids-` prefix or with `__`/`--`.

### host-sizing · MUST

A component's default width follows its kind, set with `display` on `:host`:

- **Actions and inline elements** (button, link, icon) take the width of their content: `inline-block`.
- **Form controls, rows and containers** fill the available width: `block`.

Every component with a template declares `display`; one that renders nothing in place (its content lives in an overlay) uses `none`. A component sets no fixed width of its own to fill or fit; the parent layout limits it.

**Check (review):** every component's styles, shared ones included, declare `display` on `:host`.

### control-height · SHOULD

A control one row tall (button, link, single-line field) is `--ids-size-control` high. The height comes from that token, not from padding and line-height. Multi-row controls (textarea, color picker) and deliberately compact or large ones (e.g. a button inside a field, a nav rail) size themselves, ideally through a public size token.

**Check (review):** one-row controls in a row line up at `--ids-size-control`.

### no-literals · MUST

Colors, spacing, typography, radii and border widths in component styles come from tokens.

**Check (review):** grep component styles for hex, `rgb(`, `hsl(` and named colors, and for literal values in `padding`, `margin`, `gap`, `font-size`, `border-radius` and border widths.

### size-and-motion-tokens · SHOULD

Sizes and motion values (durations, easings) in component styles come from tokens; those token sets grow as needed.

**Check (review):** grep component styles for literal sizes, durations and easings.

### units · MUST

A value's unit follows whether it should grow with the user's font size setting, both in token definitions and in one-off literals:

- `rem` - what scales with text: font sizes, spacing, control and icon sizes, min/max widths.
- `em` - what follows the element's own font size: an inline icon (`1em`), `letter-spacing`.
- `lh` - what follows the surrounding line of text: an icon's default size (`font-size: 1lh` reads the parent's line height), so an icon is one line tall.
- `px` - details that must not thicken: borders, outlines, shadows, `blur()`, radii, decorative offsets.
- `line-height` is unitless.

**Check (review):** grep library styles for `px` outside the listed properties and for `line-height` with a unit.

## Tokens

Design tokens (CSS custom properties), themes and how consumers change the look.

### token-layers · MUST

Tokens form three layers:

1. **Primitive** - raw palette colors without meaning. Defined only in the theme file. Other scales (radius, spacing, typography) have no primitive layer and start as semantic tokens.
2. **Semantic** - meaning (text, surface, border, accent, danger). Defined only in the theme file, built from primitives.
3. **Component** - a component's own tokens, built from semantic ones.

Component styles read only semantic and component tokens, never primitives.

**Check (review):** the theme file has no raw values in semantic tokens; grep component styles for `--ids-palette-`.

### token-naming · MUST

Each layer has its own name pattern:

| Layer     | Pattern                                 | Examples                                    |
| --------- | --------------------------------------- | ------------------------------------------- |
| Primitive | `--ids-palette-<color>-<step>`          | `--ids-palette-gray-10`                     |
| Semantic  | `--ids-<category>-<role>[-<variant>]`   | `--ids-color-text-muted`, `--ids-radius-md` |
| Component | `--ids-<component>[-<part>]-<property>` | `--ids-flat-button-content-color`           |

A primitive's `<step>` is its OKLCH lightness × 100 (`oklch(0.62 …)` → `-62`), so a higher step is lighter. `--ids-palette-white` and `--ids-palette-black` stand outside the color scales and have no step.

**Check (review):** token names in the theme file and component styles against the patterns.

### ids-prefix-only · MUST

The library defines and reads only `--ids-*` custom properties.

**Check (review):** grep library styles for `var(--` and `--` declarations without the `ids-` prefix.

### component-token-scope · MUST

A component token lives in its component's `:host`. Only a token shared by several components (e.g. panel, form control) lives in the theme file.

**Check (review):** component-named tokens in the theme file are used by more than one component.

### theme-file · MUST

The library publishes one self-contained theme file with the tokens of both themes and no `@import`; it is the only stylesheet shipped in `dist`. It defines only custom properties and `color-scheme`: no classes, no element selectors.

**Check (review):** `ng-package.json` assets; the theme file has no `@import` and only `:root` and `[data-theme]` blocks.

### theme-ownership · MUST

The library sets `color-scheme` (`light dark` on `:root`) and defines `[data-theme='light' | 'dark']`, which forces one scheme. The consumer sets only `data-theme` on `<html>`; without it, the system preference applies.

**Check (review):** `color-scheme` and the `data-theme` selectors are declared in the theme file.

### theme-differences · MUST

Color differences between themes are expressed with `light-dark()` in semantic tokens. Values `light-dark()` cannot express (e.g. shadow strength) are overridden by `[data-theme='light']` in the theme file. Component styles contain no theme-specific code.

**Check (review):** grep component styles for `data-theme` and `prefers-color-scheme`.

### public-tokens · MUST

Consumers change the look only through custom properties: semantic tokens globally, public component tokens locally (on an element or its ancestor). Public component tokens are the ones listed in the component's Storybook docs; classes and all other custom properties are internal and may change without notice. The component only reads its public tokens, with a default (`var(--ids-flat-button-size, var(--ids-size-control))`), and never declares them. A component may set public tokens of a component it contains (`--ids-icon-size` in `menu-item`); when consumers need to change that value, it exposes a public token of its own and passes it on.

**Check (review):** every custom property a component reads from outside is in its docs; component styles declare no public tokens of their own.

## Testing

How to write tests: the `unit-tests` skill. The library ships no CDK component harnesses; consumers test it through Testing Library queries by role and label.

### spec-on-change · MUST

A component that is created or changed gets its spec created or updated. The spec covers data in and out (inputs, outputs, form `value`).

**Check (review):** changed components have a changed or new `*.spec.ts`.

### spec-coverage · SHOULD

The spec also covers the component's states (`states/state-model`), its accessible name and keyboard support.

**Check (review):** the spec against the component's states and keyboard interactions.

## Docs

JSDoc of the public API is what Storybook shows in the docs page and the args table. How to write stories: the `storybook-stories` skill.

### class-doc · MUST

Every public component and directive has a JSDoc saying in one or two sentences what it is. It stands above the decorator.

**Check (review):** grep `@Component(`/`@Directive(` in public entry points without a JSDoc right above.

### member-doc · SHOULD

A public input, model or output has a JSDoc when it tells more than its name and type: what changes on screen, when it is emitted. Members set by Signal Forms are documented like any other and add `Set by the form when bound with [formField].` The JSDoc of a model also reads well as the description of its `<name>Change` event.

**Check (review):** the args table in the component's docs page.

### story-per-component · MUST

Every component a consumer can use on its own has a story. Parts that only work inside another component (e.g. menu items, affixes) are shown in that component's story, not in stories of their own.

**Check (review):** every entry point with such a component has a `*.stories.ts`.

### story-title · MUST

The story title mirrors the entry point: `Design System/<Entry point>/<Component>`, or `Design System/<Component>` for a single-component entry point.

**Check (review):** `title:` against the file path.

### state-matrix · SHOULD

A component with persistent states or look inputs (`states/look-attributes`) has an extra `States` story showing each of them under each interaction state (`states/state-model`). The layout is up to the component.

**Check (review):** stories of such components; how to build one: the `storybook-stories` skill.
