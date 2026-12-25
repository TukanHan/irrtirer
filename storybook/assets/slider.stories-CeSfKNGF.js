import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{bn as t,h as n}from"./core-ghoMrQs2.js";import{_ as r,a as i,t as a}from"./dist-DBxFy0XI.js";import{r as o}from"./_browser-chunk-n4b9Xjcx.js";import{n as s,t as c}from"./css-properties-ByMpDrZM.js";import{a as l,n as u,t as d}from"./public-api-ClBV8a6f.js";import{n as f,t as p}from"./elem-builder-C1NrXFOM.js";import{a as m,c as h,f as g,l as _,o as v,s as y,u as b}from"./ids-hideable-label-B_UaghHZ.js";import{n as x,t as S}from"./slider-DgJiV45T.js";var C,w,T,E,D;function init_slider_stories(){return(init_slider_stories=e((()=>{n(),y(),r(),a(),s(),d(),f(),x(),C=o(),w={title:`Design System/Slider`,component:S,tags:[`autodocs`,`archetype:value-control`],loaders:[async()=>({injector:(await C).injector})],decorators:[i({imports:[m]})],argTypes:{min:{control:`number`},max:{control:`number`},step:{control:`number`},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1},...c({"--ids-slider-track-background":{description:`Background of the whole track under the fill: a color or a gradient. A gradient spans the thumb travel: its ends sit under the thumb center at min and max.`,syntax:`<image>`,defaultValue:`neutral track color`},"--ids-slider-fill-color":{description:`Color of the track part before the thumb.`,syntax:`<color>`,defaultValue:`var(--ids-color-accent-fill)`},"--ids-slider-thumb-color":{description:`Color of the thumb.`,syntax:`<color>`,defaultValue:`var(--ids-color-on-fill)`},"--ids-slider-track-height":{description:`Thickness of the track.`,syntax:`<length>`,defaultValue:`0.25rem`},"--ids-slider-thumb-border-color":{description:`Color of the thumb border.`,syntax:`<color>`,defaultValue:`derived from --ids-slider-thumb-color`},"--ids-slider-thumb-border-width":{description:`Width of the thumb border.`,syntax:`<length>`,defaultValue:`var(--ids-border-width)`}})}},T={args:{value:60,label:`Label`,hideLabel:!1,showValue:!0,showTicks:!1,min:0,max:100,step:void 0,disabled:!1,readonly:!1,"--ids-slider-track-background":``,"--ids-slider-fill-color":``,"--ids-slider-thumb-color":``,"--ids-slider-track-height":``,"--ids-slider-thumb-border-color":``,"--ids-slider-thumb-border-width":``},render:(e,{loaded:n})=>{let r=t({density:Number(e.value)}),i=g(r,t=>{e.min!==void 0&&_(t.density,e.min),e.max!==void 0&&h(t.density,e.max),v(t.density,{when:()=>!!e.disabled}),b(t.density,{when:()=>!!e.readonly})},{injector:n.injector});return{props:{...e,densityForm:i},template:p(`ids-slider`).withBinding(`formField`,`densityForm.density`).withOutput(`valueChange`).withOutput(`touch`).withStyle(`--ids-slider-track-background`,e[`--ids-slider-track-background`]).withStyle(`--ids-slider-fill-color`,e[`--ids-slider-fill-color`]).withStyle(`--ids-slider-thumb-color`,e[`--ids-slider-thumb-color`]).withStyle(`--ids-slider-track-height`,e[`--ids-slider-track-height`]).withStyle(`--ids-slider-thumb-border-color`,e[`--ids-slider-thumb-border-color`]).withStyle(`--ids-slider-thumb-border-width`,e[`--ids-slider-thumb-border-width`]).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`step`,e.step,void 0).withInput(`showValue`,e.showValue,!1).withInput(`showTicks`,e.showTicks,!1).build()}}},E={decorators:[i({imports:[u]})],parameters:{controls:{disable:!0},pseudo:l(`.ids-slider-control`)},render:()=>({props:{sections:[{name:`default`}],states:[`rest`,`hover`,`focus-visible`,`active`,`read-only`,`disabled`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-state="state">
                    <ids-slider [label]="state" [value]="60" showValue [readonly]="state === 'read-only'" [disabled]="state === 'disabled'" />
                </ng-template>
            </sb-state-matrix>
        `})},D=[`Default`,`States`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    args: {
        value: 60,
        label: 'Label',
        hideLabel: false,
        showValue: true,
        showTicks: false,
        min: 0,
        max: 100,
        step: undefined,
        disabled: false,
        readonly: false,
        '--ids-slider-track-background': '',
        '--ids-slider-fill-color': '',
        '--ids-slider-thumb-color': '',
        '--ids-slider-track-height': '',
        '--ids-slider-thumb-border-color': '',
        '--ids-slider-thumb-border-width': '',
    },
    render: (args, { loaded }) => {
        const model = signal({ density: Number(args.value) });
        const densityForm = form(
            model,
            (path) => {
                if (args.min !== undefined) {
                    min(path.density, args.min);
                }
                if (args.max !== undefined) {
                    max(path.density, args.max);
                }
                disabled(path.density, { when: () => !!args.disabled });
                readonly(path.density, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, densityForm },
            template: elem('ids-slider')
                .withBinding('formField', 'densityForm.density')
                .withOutput('valueChange')
                .withOutput('touch')
                .withStyle('--ids-slider-track-background', args['--ids-slider-track-background'])
                .withStyle('--ids-slider-fill-color', args['--ids-slider-fill-color'])
                .withStyle('--ids-slider-thumb-color', args['--ids-slider-thumb-color'])
                .withStyle('--ids-slider-track-height', args['--ids-slider-track-height'])
                .withStyle('--ids-slider-thumb-border-color', args['--ids-slider-thumb-border-color'])
                .withStyle('--ids-slider-thumb-border-width', args['--ids-slider-thumb-border-width'])
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('step', args.step, undefined)
                .withInput('showValue', args.showValue, false)
                .withInput('showTicks', args.showTicks, false)
                .build(),
        };
    },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('.ids-slider-control'),
    },
    render: () => ({
        props: {
            sections: [{ name: 'default' }],
            states: ['rest', 'hover', 'focus-visible', 'active', 'read-only', 'disabled'],
        },
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-state="state">
                    <ids-slider [label]="state" [value]="60" showValue [readonly]="state === 'read-only'" [disabled]="state === 'disabled'" />
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...E.parameters?.docs?.source}}}})))()}init_slider_stories();export{T as Default,E as States,D as __namedExportsOrder,w as default};