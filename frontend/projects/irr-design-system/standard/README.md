# irr-design-system - standard

Rules every component in the library must follow, one file per category.

## How to read

- A rule is referenced as `<category>/<rule>`; the category is its file name (`structure.md` → `structure/`).
- Levels follow RFC 2119: **MUST** is mandatory, **SHOULD** may be broken with a reason. One level per rule.
- `Check (<how>)` says who verifies the rule: `lint`, `build`, `test`, `story-test` - tooling, its result decides; `review` - read the code or Storybook. A rule may list several.
- The standard covers only library-specific decisions that are otherwise ambiguous. It does not repeat TypeScript, the workspace ESLint, the formatter or the workspace `AGENTS.md` files. Rules enforced by the library's own lint or build stay as a short entry with their `Check`.

## Categories

- [Structure](structure.md) - where code lives, entry points, dependencies.
- [API](api.md) - inputs, outputs, content and form-control contracts.
- [Accessibility](accessibility.md) - semantics, names, keyboard.
- [States](states.md) - which states exist and how they reach the DOM.
- [Visual](visual.md) - how states and archetypes look.
- [Styles](styles.md) - how component CSS is written.
- [Tokens](tokens.md) - token layers, naming, themes.
- [Testing](testing.md) - unit specs.
- [Docs](docs.md) - JSDoc and stories.
