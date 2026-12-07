# irr-design-system (ids) - local AI guidelines

Shared UI kit and design tokens, replacing Angular Material.

Extends `../../AGENTS.md`.

## Standard

Every component follows the standard in `standard/`. Before creating or changing a component, read `standard/README.md`, then the categories it maps to the change. Refer to rules as `<category>/<rule>`.

## Definition of done

On top of the frontend's: `npm run test:stories` passes (story tests with axe, both themes).

## Facts

- Consumers import entry points: `import { IdsTextInput } from 'irr-design-system/text-input'`.
- Tokens and shared styles: `styles/` (`ids-theme.css`, `shared/`).
