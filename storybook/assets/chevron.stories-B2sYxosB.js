import{n as e,r as t}from"./rolldown-runtime-BysEHYfo.js";import{bn as n,h as r}from"./core-ghoMrQs2.js";import{a as i,t as a}from"./dist-DBxFy0XI.js";import{n as o,t as s}from"./icon-BK6bpawG.js";import{n as c,t as l}from"./flat-button-DVmTBWAr.js";var u=t({Example:()=>f,__namedExportsOrder:()=>p,default:()=>d}),d,f,p;function init_chevron_stories(){return(init_chevron_stories=e((()=>{r(),a(),c(),o(),d={title:`Style/Animacje/Chevron`,decorators:[i({imports:[s,l]})],parameters:{backgrounds:{disable:!0}},globals:{theme:`light`,locale:`pl`}},f={render:()=>({props:{isOpen:n(!0)},template:`
            <div class="flex flex-row items-center gap-4">
                <ids-flat-button ariaLabel="Lorem ipsum" (clicked)="isOpen.update(v => !v)">
                    <ids-icon class="chevron" name="keyboard_arrow_up" [class.closed]="!isOpen()" />
                </ids-flat-button>
                Lorem ipsum
            </div>
        `})},p=[`Example`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    render: () => ({
        props: { isOpen: signal(true) },
        template: \`
            <div class="flex flex-row items-center gap-4">
                <ids-flat-button ariaLabel="Lorem ipsum" (clicked)="isOpen.update(v => !v)">
                    <ids-icon class="chevron" name="keyboard_arrow_up" [class.closed]="!isOpen()" />
                </ids-flat-button>
                Lorem ipsum
            </div>
        \`,
    }),
}`,...f.parameters?.docs?.source}}}})))()}export{u as n,init_chevron_stories as r,f as t};