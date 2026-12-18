import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{c as t,u as n}from"./blocks-isGpIrKe.js";import{i as r,r as i}from"./react-BGxqLSjE.js";import{s as a}from"./chunk-242VQQM5-DMEvGhFQ.js";import{n as o,t as s}from"./public-api-CVgOoRBh.js";var c;function init_docs(){return(init_docs=e((()=>{c=`# Docs

JSDoc of the public API is what Storybook shows in the docs page and the args table. How to write stories: the \`storybook-stories\` skill.

## class-doc · MUST

Every public component and directive has a JSDoc saying in one or two sentences what it is. It stands above the decorator.

**Check (review):** grep \`@Component(\`/\`@Directive(\` in public entry points without a JSDoc right above.

## member-doc · SHOULD

A public input, model or output has a JSDoc when it tells more than its name and type: what changes on screen, when it is emitted. Members set by Signal Forms are documented like any other and add \`Set by the form when bound with [formField].\`, models \`Managed by the form when bound with [formField].\` The JSDoc of a model also reads well as the description of its \`<name>Change\` event.

**Check (review):** the args table in the component's docs page.

## story-per-component · MUST

Every component a consumer can use on its own has a story. Parts that only work inside another component (e.g. menu items, affixes) are shown in that component's story, not in stories of their own.

**Check (review):** every entry point with such a component has a \`*.stories.ts\`.

## story-title · MUST

The story title mirrors the entry point: \`Design System/<Entry point>/<Component>\`, or \`Design System/<Component>\` for a single-component entry point.

**Check (review):** \`title:\` against the file path.

## state-matrix · SHOULD

A component with persistent states or look inputs (\`states/look-attributes\`) has an extra \`States\` story showing each of them under each interaction state (\`states/state-model\`). The layout is up to the component.

**Check (review):** stories of such components; how to build one: the \`storybook-stories\` skill.
`})))()}function _createMdxContent(e){return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(t,{title:`Design System/Standard`,name:`Docs`}),`
`,(0,l.jsx)(o,{children:c})]})}function MDXContent(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(_createMdxContent,{...e})}):_createMdxContent(e)}var l;function init_docs$1(){return(init_docs$1=e((()=>{l=a(),i(),n(),s(),init_docs()})))()}init_docs$1();export{MDXContent as default};