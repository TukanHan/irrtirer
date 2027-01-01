import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{a as t,r as n,t as r}from"./dist-DBxFy0XI.js";import{n as i,t as a}from"./elem-builder-C1NrXFOM.js";import{n as o,t as s}from"./flat-button-BU3hjwgp.js";import{i as c,n as l,r as u,t as d}from"./tooltip-93rlXxHR.js";var f,p,m,h;function init_tooltip_stories(){return(init_tooltip_stories=e((()=>{r(),o(),i(),l(),c(),f={title:`Design System/Tooltip`,component:d,tags:[`autodocs`,`archetype:floating-layer`],decorators:[t({imports:[s,d,u]}),n(e=>`
                <div
                    class="tooltip-playground"
                    [class.tooltip-playground--left]="buttonPosition === 'left'"
                    [class.tooltip-playground--right]="buttonPosition === 'right'"
                >
                    ${e}
                </div>
            `)],parameters:{docs:{source:{excludeDecorators:!0}}},argTypes:{buttonPosition:{description:"Moves the host to a viewport edge to show where `auto` places the tooltip.",control:`inline-radio`,options:[`left`,`center`,`right`],table:{category:`playground`}},idsTooltipPosition:{control:`inline-radio`,options:[`auto`,`top`,`right`,`bottom`,`left`]}}},p={args:{buttonPosition:`center`,idsTooltip:`Lorem ipsum dolor`,idsTooltipPosition:`auto`},render:e=>({props:e,template:a(`ids-flat-button`).withInput(`idsTooltip`,e.idsTooltip).withInput(`idsTooltipPosition`,e.idsTooltipPosition,`auto`).withContent(`Lorem Ipsum`).build(),styles:[`
                .tooltip-playground {
                    display: flex;
                    min-height: 240px;
                    align-items: center;
                    justify-content: center;
                }

                .tooltip-playground--left {
                    justify-content: flex-start;
                }

                .tooltip-playground--right {
                    justify-content: flex-end;
                }
            `]}),play:async({userEvent:e})=>{await e.tab()}},m={args:{text:`Lorem ipsum dolor`},parameters:{controls:{include:[`text`]}},render:e=>({props:e,template:a(`ids-tooltip-panel`).withInput(`text`,e.text).build()})},h=[`Default`,`Panel`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: {
        buttonPosition: 'center',
        idsTooltip: 'Lorem ipsum dolor',
        idsTooltipPosition: 'auto',
    },
    render: (args) => ({
        props: args,
        template: elem('ids-flat-button')
            .withInput('idsTooltip', args.idsTooltip)
            .withInput('idsTooltipPosition', args.idsTooltipPosition, 'auto')
            .withContent('Lorem Ipsum')
            .build(),
        styles: [
            \`
                .tooltip-playground {
                    display: flex;
                    min-height: 240px;
                    align-items: center;
                    justify-content: center;
                }

                .tooltip-playground--left {
                    justify-content: flex-start;
                }

                .tooltip-playground--right {
                    justify-content: flex-end;
                }
            \`,
        ],
    }),
    play: async ({ userEvent }) => {
        await userEvent.tab();
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: {
        text: 'Lorem ipsum dolor',
    },
    parameters: {
        controls: { include: ['text'] },
    },
    render: (args) => ({
        props: args,
        template: elem('ids-tooltip-panel').withInput('text', args.text).build(),
    }),
}`,...m.parameters?.docs?.source}}}})))()}init_tooltip_stories();export{p as Default,m as Panel,h as __namedExportsOrder,f as default};