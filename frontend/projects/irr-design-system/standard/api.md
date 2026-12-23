# API

What a consumer sees on a component: inputs, outputs and the contracts components implement.

## shared-vocabulary · MUST

The same concept uses the same name and type in every component:

- `disabled: boolean`
- `readonly: boolean` (form controls)
- `label: string` - text the component renders itself (on the control or in its tooltip), also used as its accessible name
- `hideLabel: boolean` - hides the rendered `label` visually; it stays the accessible name (form controls, where the label is a native `<label>`)
- `ariaLabel: string` - accessible name only, when the visible content is projected and is not text (e.g. icon only)
- `variant: 'accent' | 'neutral' | 'danger'`, default `'neutral'`
- `clicked: MouseEvent` - click output
- `expanded: boolean | undefined` - `aria-expanded` of a disclosure trigger; `undefined` renders no attribute
- `pressed: boolean | undefined` - `aria-pressed` of a toggle; `undefined` renders no attribute

**Check (review):** grep `input(`/`output(` for synonyms (`isDisabled`, `text`, `color`, `click`...).

## boolean-attribute · MUST

Every boolean input uses `transform: booleanAttribute`.

**Check (review):** grep `input<boolean>` without `booleanAttribute`.

## directive-input-prefix · MUST

Directive inputs start with the directive name (`idsTooltip`, `idsTooltipPosition`).

**Check (review):** grep `input(` in `@Directive` classes.

## content-vs-input · SHOULD

Rich visible content comes through `<ng-content>`; plain text that is also used in attributes (aria, tooltip) comes through an `input()`.

**Check (review):** templates.

## capability-interfaces · MUST

What several components share, or what another part of the library relies on (e.g. a menu trigger), is an interface in the `internal` entry point. Components implement it; the cooperating part depends on the interface, not on concrete components. Prefer an existing `@angular/cdk` interface when one fits.

**Check (review):** components with a `clicked` output declare `implements Clickable`; same for every other capability interface.

## element-ids · MUST

An id the library needs (for `<label for>` or ARIA relations such as `aria-controls`, `aria-describedby`) is generated from `IdentityCounter` as `ids-<component>-<n>`. A component whose id a consumer may need to reference (form controls) accepts an `id` input through `IdentityGenerator` and falls back to the generated one.

**Check (review):** grep `[id]`, `aria-controls`, `aria-describedby`, `aria-labelledby` for ids not built this way.

## form-control-contract · MUST

A form control implements the Signal Forms control interface that fits its value, exposes the value model it requires, `touch` (output) and the inputs `label` (required), `hideLabel`, `disabled`, `readonly`, and takes its id as `api/element-ids` says.

A text-entry field (text, number, autocomplete) also exposes `required`, `placeholder`, `invalid` and `touched`.

**Check (review):** text-entry fields against `text-input`, other form controls against `slider` or `checkbox`.
