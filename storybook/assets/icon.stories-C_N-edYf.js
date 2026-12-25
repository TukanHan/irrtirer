import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{bt as t,h as n,mn as r}from"./core-ghoMrQs2.js";import{n as i,t as a}from"./dist-DBxFy0XI.js";import{i as o,n as s,r as c,t as l}from"./icon-B2RqcQQu.js";import{n as u,t as d}from"./css-properties-ByMpDrZM.js";import{n as f,t as p}from"./elem-builder-C1NrXFOM.js";function toBlobUrl(e){return URL.createObjectURL(new Blob([e],{type:`image/svg+xml`}))}var m,h,g,_;function init_icon_stories(){return(init_icon_stories=e((()=>{n(),a(),u(),f(),s(),o(),m={cross:toBlobUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6 6 18 18M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`),"flag-pl":toBlobUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#fff" d="M2 5h20v7H2z"/><path fill="#dc143c" d="M2 12h20v7H2z"/></svg>`)},h={title:`Design System/Icon`,component:l,tags:[`autodocs`],decorators:[i({providers:[t(()=>{let e=r(c);for(let[t,n]of Object.entries(m))e.register(t,n)})]})],argTypes:{color:{description:"Text color of the host; font icons and `currentColor` SVGs inherit it.",control:`color`,table:{category:`playground`}},name:{control:`text`,if:{arg:`svg`,truthy:!1}},svg:{control:{type:`inline-radio`,labels:{null:`none`}},options:[null,...Object.keys(m)]},...d({"--ids-icon-size":{description:`Width, height and font size of the icon. By default, the line height of the surrounding text.`,syntax:`<length>`,defaultValue:`1lh`},"--ids-icon-weight":{description:`Stroke weight of a font icon, from 100 to 700.`,syntax:`<number>`,defaultValue:`300`},"--ids-icon-margin-inline":{description:"Inline margin of the icon. By default, `0`; buttons and links use a negative one to pull the icon towards their edge.",syntax:`<length>`,defaultValue:`0`},"--ids-icon-color":{description:`Color of the icon. By default, the color of the surrounding text.`,syntax:`<color>`,defaultValue:`currentColor`}})}},g={args:{color:``,name:`home`,svg:null,"--ids-icon-size":``,"--ids-icon-weight":``,"--ids-icon-margin-inline":``,"--ids-icon-color":``},render:e=>({props:e,template:p(`ids-icon`).withStyle(`--ids-icon-size`,e[`--ids-icon-size`]).withStyle(`--ids-icon-weight`,e[`--ids-icon-weight`]).withStyle(`--ids-icon-margin-inline`,e[`--ids-icon-margin-inline`]).withStyle(`--ids-icon-color`,e[`--ids-icon-color`]).withStyle(`color`,e.color).withInput(`name`,e.svg?void 0:e.name).withInput(`svg`,e.svg).build()})},_=[`Default`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: {
        color: '',
        name: 'home',
        svg: null,
        '--ids-icon-size': '',
        '--ids-icon-weight': '',
        '--ids-icon-margin-inline': '',
        '--ids-icon-color': '',
    },
    render: (args) => ({
        props: args,
        template: elem('ids-icon')
            .withStyle('--ids-icon-size', args['--ids-icon-size'])
            .withStyle('--ids-icon-weight', args['--ids-icon-weight'])
            .withStyle('--ids-icon-margin-inline', args['--ids-icon-margin-inline'])
            .withStyle('--ids-icon-color', args['--ids-icon-color'])
            .withStyle('color', args.color)
            .withInput('name', args.svg ? undefined : args.name)
            .withInput('svg', args.svg)
            .build(),
    }),
}`,...g.parameters?.docs?.source}}}})))()}init_icon_stories();export{g as Default,_ as __namedExportsOrder,h as default};