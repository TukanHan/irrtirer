import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{bn as t,h as n}from"./core-ghoMrQs2.js";import{a as r,t as i}from"./dist-DBxFy0XI.js";import{n as a,t as o}from"./icon-BK6bpawG.js";import{n as s,t as c}from"./flat-button-DIGE19Le.js";var l,u,d;function init_chevron_stories(){return(init_chevron_stories=e((()=>{n(),i(),s(),a(),l={title:`Irrtirer/Styles/Chevron`,decorators:[r({imports:[o,c]})],tags:[`autodocs`],parameters:{backgrounds:{disable:!0},docs:{description:{component:"Rotates an arrow icon by 180 degrees to signal expanding or collapsing. Put the `chevron` class on an `ids-icon` and add `closed` while the content is collapsed."}}},globals:{theme:`light`,locale:`pl`}},u={render:()=>({props:{isOpen:t(!0)},template:`
            <div class="flex flex-row items-center gap-4">
                <ids-flat-button ariaLabel="Lorem ipsum" (clicked)="isOpen.update(v => !v)">
                    <ids-icon class="chevron" name="keyboard_arrow_up" [class.closed]="!isOpen()" />
                </ids-flat-button>
            </div>
        `})},d=[`Example`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    render: () => ({
        props: { isOpen: signal(true) },
        template: \`
            <div class="flex flex-row items-center gap-4">
                <ids-flat-button ariaLabel="Lorem ipsum" (clicked)="isOpen.update(v => !v)">
                    <ids-icon class="chevron" name="keyboard_arrow_up" [class.closed]="!isOpen()" />
                </ids-flat-button>
            </div>
        \`,
    }),
}`,...u.parameters?.docs?.source}}}})))()}init_chevron_stories();export{u as Example,d as __namedExportsOrder,l as default};