import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{a as t,t as n}from"./dist-DBxFy0XI.js";import{n as r,t as i}from"./icon-B2RqcQQu.js";import{n as a,t as o}from"./css-properties-ByMpDrZM.js";import{a as s,n as c,t as l}from"./public-api-ClBV8a6f.js";import{n as u,t as d}from"./elem-builder-C1NrXFOM.js";import{n as f,t as p}from"./flat-button-BToLBegi.js";var m,h,g,_;function init_flat_button_stories(){return(init_flat_button_stories=e((()=>{n(),r(),a(),l(),u(),f(),m={title:`Design System/Action/Flat Button`,component:p,tags:[`autodocs`,`archetype:action`],decorators:[t({imports:[i]})],argTypes:{layout:{description:`What the button content holds: an icon, text, or both.`,control:`inline-radio`,options:[`Icon`,`Text`,`Icon & Text`],table:{category:`playground`}},iconName:{description:"Material Symbols name of the projected `ids-icon`.",control:`text`,if:{arg:`layout`,neq:`Text`},table:{category:`playground`}},text:{description:`Projected text.`,control:`text`,if:{arg:`layout`,neq:`Icon`},table:{category:`playground`}},expanded:{control:`boolean`},pressed:{control:`boolean`},clicked:{control:!1},...o({"--ids-flat-button-content-color":{description:"Color of the content (text, icon) at rest; the danger text color by default in the `danger` variant.",syntax:`<color>`,defaultValue:`var(--ids-color-text-secondary)`},"--ids-flat-button-fill":{description:`Background of the button at rest.`,syntax:`<color>`,defaultValue:`transparent`},"--ids-flat-button-radius":{description:`Corner radius of the button.`,syntax:`<length>`,defaultValue:`var(--ids-radius-full)`},"--ids-flat-button-size":{description:`Height of the button; an icon-only button is as wide as it is tall.`,syntax:`<length>`,defaultValue:`var(--ids-size-control)`}})}},h={args:{layout:`Icon`,iconName:`edit`,text:`Lorem`,ariaLabel:`Lorem ipsum`,disabled:!1,variant:`neutral`,type:`button`,expanded:void 0,pressed:void 0,"--ids-flat-button-content-color":``,"--ids-flat-button-fill":``,"--ids-flat-button-radius":``,"--ids-flat-button-size":``},render:e=>({props:e,template:d(`ids-flat-button`).withStyle(`--ids-flat-button-content-color`,e[`--ids-flat-button-content-color`]).withStyle(`--ids-flat-button-fill`,e[`--ids-flat-button-fill`]).withStyle(`--ids-flat-button-radius`,e[`--ids-flat-button-radius`]).withStyle(`--ids-flat-button-size`,e[`--ids-flat-button-size`]).withInput(`ariaLabel`,e.ariaLabel,``).withInput(`variant`,e.variant,`neutral`).withInput(`type`,e.type,`button`).withInput(`disabled`,e.disabled).when(e.expanded!==void 0,t=>t.withBinding(`expanded`,String(e.expanded))).when(e.pressed!==void 0,t=>t.withBinding(`pressed`,String(e.pressed))).withOutput(`clicked`).withContent(e.layout!==`Text`&&d(`ids-icon`).withAttribute(`name`,e.iconName),e.layout!==`Icon`&&e.text).build()})},g={decorators:[t({imports:[c]})],parameters:{controls:{disable:!0},pseudo:s(`button`)},render:()=>({props:{sections:[{name:`icon`},{name:`text`},{name:`icon & text`},{name:`danger`}],states:[`rest`,`hover`,`focus-visible`,`active`,`disabled`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <ids-flat-button
                        [variant]="section.name === 'danger' ? 'danger' : 'neutral'"
                        [ariaLabel]="section.name === 'icon' ? state : ''"
                        [disabled]="state === 'disabled'"
                    >
                        @if (section.name !== 'text') {
                            <ids-icon name="edit" />
                        }
                        @if (section.name !== 'icon') {
                            {{ state }}
                        }
                    </ids-flat-button>
                </ng-template>
            </sb-state-matrix>
        `})},_=[`Default`,`States`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        layout: 'Icon',
        iconName: 'edit',
        text: 'Lorem',
        ariaLabel: 'Lorem ipsum',
        disabled: false,
        variant: 'neutral',
        type: 'button',
        expanded: undefined,
        pressed: undefined,
        '--ids-flat-button-content-color': '',
        '--ids-flat-button-fill': '',
        '--ids-flat-button-radius': '',
        '--ids-flat-button-size': '',
    },
    render: (args) => ({
        props: args,
        template: elem('ids-flat-button')
            .withStyle('--ids-flat-button-content-color', args['--ids-flat-button-content-color'])
            .withStyle('--ids-flat-button-fill', args['--ids-flat-button-fill'])
            .withStyle('--ids-flat-button-radius', args['--ids-flat-button-radius'])
            .withStyle('--ids-flat-button-size', args['--ids-flat-button-size'])
            .withInput('ariaLabel', args.ariaLabel, '')
            .withInput('variant', args.variant, 'neutral')
            .withInput('type', args.type, 'button')
            .withInput('disabled', args.disabled)
            .when(args.expanded !== undefined, (builder) => builder.withBinding('expanded', String(args.expanded)))
            .when(args.pressed !== undefined, (builder) => builder.withBinding('pressed', String(args.pressed)))
            .withOutput('clicked')
            .withContent(args.layout !== 'Text' && elem('ids-icon').withAttribute('name', args.iconName), args.layout !== 'Icon' && args.text)
            .build(),
    }),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('button'),
    },
    render: () => ({
        props: {
            sections: [{ name: 'icon' }, { name: 'text' }, { name: 'icon & text' }, { name: 'danger' }],
            states: ['rest', 'hover', 'focus-visible', 'active', 'disabled'],
        },
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <ids-flat-button
                        [variant]="section.name === 'danger' ? 'danger' : 'neutral'"
                        [ariaLabel]="section.name === 'icon' ? state : ''"
                        [disabled]="state === 'disabled'"
                    >
                        @if (section.name !== 'text') {
                            <ids-icon name="edit" />
                        }
                        @if (section.name !== 'icon') {
                            {{ state }}
                        }
                    </ids-flat-button>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...g.parameters?.docs?.source}}}})))()}init_flat_button_stories();export{h as Default,g as States,_ as __namedExportsOrder,m as default};