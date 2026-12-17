import{n as e,r as t}from"./rolldown-runtime-BysEHYfo.js";var n=t({BlockLabel:()=>o,BlockLabelSm:()=>s,Caption:()=>c,CaptionStrong:()=>l,Example:()=>i,HeadingHero:()=>a,__namedExportsOrder:()=>u,default:()=>r}),r,i,a,o,s,c,l,u;function init_typography_stories(){return(init_typography_stories=e((()=>{r={title:`Style/Typografia`,argTypes:{phrase:{control:`text`,description:`Sample text.`,table:{category:`Content`}},typography:{control:`radio`,options:[`heading-hero`,`block-label`,`block-label-sm`,`caption`,`caption-strong`],description:`Typography class applied to the text.`,table:{category:`Class`}}},globals:{locale:`pl`}},i={args:{phrase:`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,typography:`heading-hero`},render:e=>({props:e,template:`
            <span class="${e.typography}">${e.phrase}</span>
        `})},a={render:()=>({template:`<span class="heading-hero">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`}),parameters:{controls:{disable:!0}}},o={render:()=>({template:`<span class="block-label">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`}),parameters:{controls:{disable:!0}}},s={render:()=>({template:`<span class="block-label-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`}),parameters:{controls:{disable:!0}}},c={render:()=>({template:`<span class="caption">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`}),parameters:{controls:{disable:!0}}},l={render:()=>({template:`<span class="caption-strong">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`}),parameters:{controls:{disable:!0}}},u=[`Example`,`HeadingHero`,`BlockLabel`,`BlockLabelSm`,`Caption`,`CaptionStrong`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
    args: {
        phrase: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        typography: 'heading-hero',
    },
    render: (args) => ({
        props: args,
        template: \`
            <span class="\${args.typography}">\${args.phrase}</span>
        \`,
    }),
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
    render: () => ({
        template: \`<span class="heading-hero">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>\`,
    }),
    parameters: { controls: { disable: true } },
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
    render: () => ({
        template: \`<span class="block-label">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>\`,
    }),
    parameters: { controls: { disable: true } },
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
    render: () => ({
        template: \`<span class="block-label-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>\`,
    }),
    parameters: { controls: { disable: true } },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    render: () => ({
        template: \`<span class="caption">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>\`,
    }),
    parameters: { controls: { disable: true } },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => ({
        template: \`<span class="caption-strong">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>\`,
    }),
    parameters: { controls: { disable: true } },
}`,...l.parameters?.docs?.source}}}})))()}export{i as a,n as c,l as i,s as n,a as o,c as r,init_typography_stories as s,o as t};