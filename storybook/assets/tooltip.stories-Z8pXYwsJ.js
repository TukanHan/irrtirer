import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{a as t,r as n,t as r}from"./dist-DBxFy0XI.js";import{n as i,t as a}from"./elem-builder-C1NrXFOM.js";import{n as o,t as s}from"./flat-button-DM98ZvzF.js";import{n as c,t as l}from"./tooltip-CFm4-2dQ.js";var u,d,f;function init_tooltip_stories(){return(init_tooltip_stories=e((()=>{r(),o(),i(),c(),u={title:`Design System/Tooltip`,component:l,tags:[`autodocs`,`archetype:floating-layer`],decorators:[t({imports:[s,l]}),n(e=>`
                <div
                    class="tooltip-playground"
                    [class.tooltip-playground--left]="buttonPosition === 'left'"
                    [class.tooltip-playground--right]="buttonPosition === 'right'"
                >
                    ${e}
                </div>
            `)],parameters:{docs:{source:{excludeDecorators:!0}}},argTypes:{buttonPosition:{description:"Moves the host to a viewport edge to show where `auto` places the tooltip.",control:`inline-radio`,options:[`left`,`center`,`right`],table:{category:`playground`}},idsTooltipPosition:{control:`inline-radio`,options:[`auto`,`top`,`right`,`bottom`,`left`]}}},d={args:{buttonPosition:`center`,idsTooltip:`Lorem ipsum dolor`,idsTooltipPosition:`auto`},render:e=>({props:e,template:a(`ids-flat-button`).withInput(`idsTooltip`,e.idsTooltip).withInput(`idsTooltipPosition`,e.idsTooltipPosition,`auto`).withContent(`Lorem Ipsum`).build(),styles:[`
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
            `]}),play:async({userEvent:e})=>{await e.tab()}},f=[`Default`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}})))()}init_tooltip_stories();export{d as Default,f as __namedExportsOrder,u as default};