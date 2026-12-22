import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{a as t,t as n}from"./dist-DBxFy0XI.js";import{a as r,n as i,t as a}from"./public-api-ClBV8a6f.js";import{n as o,t as s}from"./elem-builder-C1NrXFOM.js";import{n as c,t as l}from"./framed-button-D-Cw3RxW.js";var u,d,f,p;function init_framed_button_stories(){return(init_framed_button_stories=e((()=>{n(),a(),o(),c(),u={title:`Design System/Action/Framed Button`,component:l,tags:[`autodocs`,`archetype:action`],argTypes:{text:{description:`Projected text.`,control:`text`,table:{category:`playground`}},hostDisplay:{description:"`flex` places the button in a horizontally resizable flex container to show how it stretches.",control:`inline-radio`,options:[`block`,`flex`],table:{category:`playground`}},expanded:{control:`boolean`},pressed:{control:`boolean`},clicked:{control:!1}}},d={args:{text:`Lorem ipsum`,ariaLabel:``,disabled:!1,variant:`neutral`,type:`button`,expanded:void 0,pressed:void 0,hostDisplay:`block`},render:e=>{let t=s(`ids-framed-button`).withInput(`ariaLabel`,e.ariaLabel,``).withInput(`variant`,e.variant,`neutral`).withInput(`type`,e.type,`button`).withInput(`disabled`,e.disabled).when(e.expanded!==void 0,t=>t.withBinding(`expanded`,String(e.expanded))).when(e.pressed!==void 0,t=>t.withBinding(`pressed`,String(e.pressed))).withOutput(`clicked`).withContent(e.text);return{props:e,template:(e.hostDisplay===`flex`?s(`div`).withClass(`resizable-container`).withContent(t):t).build(),styles:[`
                .resizable-container {
                    display: flex;
                    box-sizing: border-box;
                    padding: 12px;
                    overflow: auto;
                    resize: horizontal;
                    align-items: flex-start;
                    border: 2px dashed #7777;

                    > * {
                        flex: 1 1 auto;
                    }
                }
            `]}}},f={decorators:[t({imports:[i]})],parameters:{controls:{disable:!0},pseudo:r(`button`),a11y:{config:{rules:[{id:`label-content-name-mismatch`,enabled:!1},{id:`color-contrast`,selector:`ids-framed-button[data-variant="neutral"] *`}]}}},render:()=>({props:{sections:[{name:`neutral`},{name:`danger`},{name:`accent`}],states:[`rest`,`hover`,`focus-visible`,`active`,`disabled`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <ids-framed-button [variant]="section.name" [disabled]="state === 'disabled'">{{ state }}</ids-framed-button>
                </ng-template>
            </sb-state-matrix>
        `})},p=[`Default`,`States`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: {
        text: 'Lorem ipsum',
        ariaLabel: '',
        disabled: false,
        variant: 'neutral',
        type: 'button',
        expanded: undefined,
        pressed: undefined,
        hostDisplay: 'block',
    },
    render: (args) => {
        const button = elem('ids-framed-button')
            .withInput('ariaLabel', args.ariaLabel, '')
            .withInput('variant', args.variant, 'neutral')
            .withInput('type', args.type, 'button')
            .withInput('disabled', args.disabled)
            .when(args.expanded !== undefined, (builder) => builder.withBinding('expanded', String(args.expanded)))
            .when(args.pressed !== undefined, (builder) => builder.withBinding('pressed', String(args.pressed)))
            .withOutput('clicked')
            .withContent(args.text);
        const root = args.hostDisplay === 'flex' ? elem('div').withClass('resizable-container').withContent(button) : button;

        return {
            props: args,
            template: root.build(),
            styles: [
                \`
                .resizable-container {
                    display: flex;
                    box-sizing: border-box;
                    padding: 12px;
                    overflow: auto;
                    resize: horizontal;
                    align-items: flex-start;
                    border: 2px dashed #7777;

                    > * {
                        flex: 1 1 auto;
                    }
                }
            \`,
            ],
        };
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('button'),
        a11y: {
            config: {
                rules: [
                    { id: 'label-content-name-mismatch', enabled: false },
                    { id: 'color-contrast', selector: 'ids-framed-button[data-variant="neutral"] *' },
                ],
            },
        },
    },
    render: () => ({
        props: {
            sections: [{ name: 'neutral' }, { name: 'danger' }, { name: 'accent' }],
            states: ['rest', 'hover', 'focus-visible', 'active', 'disabled'],
        },
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <ids-framed-button [variant]="section.name" [disabled]="state === 'disabled'">{{ state }}</ids-framed-button>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...f.parameters?.docs?.source}}}})))()}init_framed_button_stories();export{d as Default,f as States,p as __namedExportsOrder,u as default};