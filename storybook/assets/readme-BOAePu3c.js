import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{o as t,s as n}from"./blocks-BgY9iwfD.js";import{i as r,r as i}from"./react-B0jVvxhU.js";import{s as a}from"./chunk-242VQQM5-CC77wsPz.js";import{n as o,t as s}from"./public-api-B6m7wyvX.js";var c;function init_README(){return(init_README=e((()=>{c=`# Design system standard

Rules every component in \`irr-design-system\` (ids) must follow, one file per category.

## How to read

- A rule is referenced as \`<category>/<rule>\`; the category is its file name (\`structure.md\` → \`structure/\`).
- Levels follow RFC 2119: **MUST** is mandatory, **SHOULD** may be broken with a reason. One level per rule.
- \`Check (<how>)\` says who verifies the rule: \`lint\`, \`build\`, \`test\`, \`story-test\` - tooling, its result decides; \`review\` - read the code or Storybook. A rule may list several.
- The standard covers only library-specific decisions that are otherwise ambiguous. It does not repeat TypeScript, the workspace ESLint, the formatter or the workspace \`AGENTS.md\` files. Rules enforced by the library's own lint or build stay as a short entry with their \`Check\`.

## Categories

Before creating or changing a component, read the categories whose "Read when" matches the change; when unsure, read more.

### [Structure](structure.md)

Where code lives, entry points, dependencies.

**Read when:** adding a component, entry point, file or dependency; changing exports.

### [API](api.md)

Inputs, outputs, content and form-control contracts.

**Read when:** changing inputs, outputs, content projection or a form control.

### [Accessibility](accessibility.md)

Semantics, names, keyboard.

**Read when:** changing a template, roles, ARIA, keyboard or focus handling.

### [States](states.md)

Which states exist and how they reach the DOM.

**Read when:** adding or changing a state - in TS, template or CSS (look attributes, ARIA).

### [Visual](visual.md)

How states and archetypes look.

**Read when:** changing how anything looks, including state styles.

### [Styles](styles.md)

How component CSS is written.

**Read when:** changing a component stylesheet or shared recipes.

### [Tokens](tokens.md)

Token layers, naming, themes.

**Read when:** adding or using tokens, changing themes or public custom properties.

### [Testing](testing.md)

Unit specs.

**Read when:** changing behavior or a spec.

### [Docs](docs.md)

JSDoc and stories.

**Read when:** changing the public API, JSDoc or a story.
`})))()}function _createMdxContent(e){return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(t,{title:`Design System/Standard`,name:`Overview`,tags:[`pinned`]}),`
`,(0,l.jsx)(o,{children:c})]})}function MDXContent(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(_createMdxContent,{...e})}):_createMdxContent(e)}var l;function init_readme(){return(init_readme=e((()=>{l=a(),i(),n(),s(),init_README()})))()}init_readme();export{MDXContent as default};