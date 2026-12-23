# Accessibility

Target: WCAG level AA. Interaction patterns follow the WAI-ARIA Authoring Practices Guide (APG). How states are exposed: `states/aria-state`.

## semantics-source · MUST

A component takes its roles and keyboard support from one source, named in its class JSDoc:

- **Native element** (`<button>`, `<a>`, `<input>`, `<label>`, `<nav>`). `Renders a native <button>.`
- **APG pattern**, implemented in full (roles, keyboard, focus management), for a floating layer or several cooperating parts (menu, tooltip, tabs, dialog...). `Implements the [APG <Name> pattern](<url>).`
- **ARIA role** on a generic element, for a passive component without keyboard or focus behavior (progressbar). `Implements the [ARIA <name> role](<url>).`
- **Decorative** (no role, hidden with `aria-hidden`). `Hidden from assistive technology.`

**Check (review, test):** the class JSDoc has one of these lines; grep templates for `role="button"`, `role="link"`, `(click)` on `div`/`span`; for a pattern, the spec covers its roles and keyboard interactions.

## prefer-native-element · SHOULD

Where a native element exists, use it. Choose a role on a generic element only when the native one gets in the way more than it helps: it cannot be styled consistently across browsers, or forces markup the design cannot have.

**Check (review):** a component with a role on a generic element has a native counterpart only where that criterion holds.

## accessible-name · MUST

Every interactive component has an accessible name, from `label` or `ariaLabel` (`api/shared-vocabulary`).

**Check (story-test, review):** axe in story tests; icon-only stories.

## keyboard · MUST

Everything operable with a pointer is operable with a keyboard. A floating layer closes on `Escape` when focus is inside it or on its trigger. One that takes focus when it opens returns it to the element that opened it.

**Check (review):** keyboard walk-through in Storybook.

## form-control-a11y · MUST

A form control is labelled through `<label for>`. One with `required` passes it to the native input; one that shows errors links them to the input with `aria-describedby`.

**Check (story-test, review):** axe in story tests; form control templates.
