# irr-design-system (ids) - local AI guidelines

Shared UI kit and design tokens, replacing Angular Material.

Extends `../../AGENTS.md`.

## Standard

Every component follows the standard in `standard/` (start with `standard/README.md`). Before creating or changing a component, read the files matching the change; when unsure, read more. Refer to rules as `<category>/<rule>`.

| File               | Read when                                                                   |
| ------------------ | --------------------------------------------------------------------------- |
| `structure.md`     | adding a component, entry point, file or dependency; changing exports       |
| `api.md`           | changing inputs, outputs, content projection or a form control              |
| `accessibility.md` | changing a template, roles, ARIA, keyboard or focus handling                |
| `states.md`        | adding or changing a state - in TS, template or CSS (look attributes, ARIA) |
| `visual.md`        | changing how anything looks, including state styles                         |
| `styles.md`        | changing a component stylesheet or shared recipes                           |
| `tokens.md`        | adding or using tokens, changing themes or public custom properties         |
| `testing.md`       | changing behavior or a spec                                                 |
| `docs.md`          | changing the public API, JSDoc or a story                                   |

## Facts

- Consumers import entry points: `import { IdsTextInput } from 'irr-design-system/text-input'`.
- Tokens and shared styles: `styles/` (`ids-theme.css`, `shared/`).
