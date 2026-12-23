# States

Which states exist and how they are wired to the DOM. How they look: `visual/channel-meaning`.

## state-model · MUST

States form three layers, applied in this order.

1. **Availability** - a gate for everything below.
    - `disabled` blocks interaction and mutes the control, persistent states included.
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

## aria-state · MUST

When an ARIA attribute exists for a state (`aria-invalid`, `aria-current`, `aria-expanded`, `aria-disabled`, `aria-readonly`), it is set on the element that carries the role (native input, link, button) and reflects what is shown on screen. Styles target that attribute (from a wrapper via `:has()`), with no parallel state class. The current state is never named `active`, which is reserved for `:active`.

**Check (review):** grep state classes (`--invalid`, `--current`, `--open`, `active`) that have an ARIA counterpart.

## disabled-marker · MUST

A native control uses the native `disabled` attribute. An element without one (e.g. a link) uses `aria-disabled="true"` and `tabindex="-1"`, and styles target `[aria-disabled='true']`. A disabled element keeps its role and accessible name.

**Check (review):** templates of disabled-capable components.

## readonly-marker · MUST

A read-only control has `aria-readonly="true"`, and styles target `[aria-readonly='true']`. A text field also uses the native `readonly` attribute; a control without one (checkbox, slider) blocks the change itself. The control stays focusable.

**Check (review):** templates of form controls.

## look-attributes · MUST

A component's look (e.g. `variant`, `size`) is a `data-<name>` attribute on the host, set from an input or constant. Component styles and shared recipes select it with `:host([data-<name>='<value>'])`. States use ARIA and pseudo-classes (`states/aria-state`) instead.

**Check (review):** no modifier classes in templates; look selectors use `:host([data-*])`.
