# Frontend - AI guidelines

Angular workspace.

Extends `../AGENTS.md`. Each project in `projects/` has its own `AGENTS.md`; local rules win on conflict.

## Projects

| Project             | Type    | Selector prefix | Purpose                                                |
| ------------------- | ------- | --------------- | ------------------------------------------------------ |
| `irrtirer`          | app     | `app`           | Main app: mosaic generation, sector management, UI     |
| `irr-design-system` | library | `ids`           | Own UI kit and design tokens                           |
| `active-canvas`     | library | `ac`            | Interactive canvas, drawing, geometry                  |
| `storybook-doc`     | tooling | -               | Storybook config hosting stories of the other projects |

## Technical standards

- **Zoneless** (no Zone.js). `OnPush` is the default change detection - do not set `changeDetection` explicitly and never use `ChangeDetectionStrategy.Eager`.
- State and data flow via **Signals** (`signal`, `computed`, `effect`, `linkedSignal`); signal-based `input()`, `model()`, `output()`. No `@Input`/`@Output` decorators.
- Component templates inline (`template`), no separate `.html` files.
- Keep constructors readable: when effects or other setup make one hard to read (several of them, or large ones), extract them into well-named methods.
- Libraries' public API (exported members, component `input()`/`model()`/`output()`): a short JSDoc is welcome - it documents usage for consumers and Storybook.

## Code structure

- A class is for something with state or identity, or for a value type (`Vector`). Calculations without state are plain functions, not static methods of a class.
- What belongs to one class or function lives in its file, including the types of its parameters and result. What several places share has its own file named after its topic (`frame-sizes.ts`), never after the kind of code (`constants.ts`, `interfaces.ts`).
- One concept has one type and one name.

## Naming

- Components, directives, services: no type suffix in file or class name (`text-input.ts`, `TextInput`).
- Pipes, guards, interceptors, resolvers keep the type: `size-display.pipe.ts`, `SizeDisplayPipe`.
- Models, interfaces and constants: no `.model`, `.interface` or `.const` in the file name.
- NgRx files follow NgRx conventions (`.actions.ts`, `.reducer.ts`, `.selectors.ts`).
- Test and story files: `<name>.spec.ts`, `<name>.stories.ts` next to the source.

## Collaboration

- Which library components get a `*.stories.ts` is decided by the library's own rules (its `AGENTS.md`). For any other component, ask whether it needs one; never create it unasked.

## Commands (run from `frontend/`)

- Lint one project: `npx ng lint <project>`
- Test one project (Vitest): `npx ng test <project> --watch=false`
- Format: `npm run format` / check: `npm run format:check`
- Build: `npx ng build <project>`
- Storybook (`storybook-doc` project): `npm run sb`

## Definition of done

A change is done when, for every project it touches:

1. `ng lint <project>` passes,
2. changed files are formatted with oxfmt,
3. `ng test <project> --watch=false` passes.

Also run `ng build` for a library when its public API (any `public-api.ts`) changed. Do not run the whole test suite or Storybook build when a single project is enough.

When the owner asks for a review before committing, run these checks for the changed projects and report the results.
