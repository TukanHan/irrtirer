# Accessibility

Target: WCAG level AA. Interaction patterns follow the WAI-ARIA Authoring Practices Guide (APG). How states are exposed: `states/aria-state`.

## semantics-source · MUST

A component takes its roles and keyboard support from one source, named in its class JSDoc:

- **Native element** (`<button>`, `<a>`, `<input>`, `<label>`, `<nav>`) whenever one exists, instead of a `role` on a generic element. `Renders a native <button>.`
- **APG pattern**, implemented in full (roles, keyboard, focus management), for an overlay or several cooperating parts (menu, tooltip, tabs, dialog...). `Implements the [APG <Name> pattern](<url>).`
- **Decorative** (no role, hidden with `aria-hidden`). `Hidden from assistive technology.`

**Check (review, test):** the class JSDoc has one of these lines; grep templates for `role="button"`, `role="link"`, `(click)` on `div`/`span`; for a pattern, the spec covers its roles and keyboard interactions.

## accessible-name · MUST

Every interactive component has an accessible name, from `label` or `ariaLabel` (`api/shared-vocabulary`).

**Check (story-test, review):** axe in story tests; icon-only stories.

## keyboard · MUST

Everything operable with a pointer is operable with a keyboard. An overlay closes on `Escape` when focus is inside it or on its trigger. One that takes focus when it opens returns it to the element that opened it.

**Check (review):** keyboard walk-through in Storybook.

## form-control-a11y · MUST

A form control is labelled through `<label for>`. One with `required` passes it to the native input; one that shows errors links them to the input with `aria-describedby`.

**Check (story-test, review):** axe in story tests; form control templates.
