import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{C as t,P as n,S as r,V as i,b as ee,bn as a,c as o,fr as te,g as s,h as c,or as ne,q as l,u,x as d,y as f}from"./core-ghoMrQs2.js";import{_ as p,a as m,t as re}from"./dist-DBxFy0XI.js";import{n as h,t as g}from"./icon-BK6bpawG.js";import{r as ie}from"./_browser-chunk-n4b9Xjcx.js";import{a as ae,n as _,t as v}from"./public-api-ClBV8a6f.js";import{n as y,t as b}from"./elem-builder-C1NrXFOM.js";import{i as x,r as S}from"./tooltip-CFm4-2dQ.js";import{a as C,c as w,i as T,l as E,n as D,o as O,r as k,s as A,t as j,u as M}from"./ids-type-value-Dx0Keqee.js";import{a as oe,c as N,d as P,f as F,g as I,h as L,l as R,m as z,o as B,s as V,u as H}from"./ids-hideable-label-1HWJcruU.js";import{i as U,n as W,r as G,t as K}from"./suffix-DNYUEWf9.js";var q;function init_number_input(){return(init_number_input=e((()=>{q=`:host{display:block}:host .ids-number-input-control{appearance:textfield;font-variant-numeric:tabular-nums}:host .ids-number-input-control::-webkit-inner-spin-button{appearance:none;margin:0}:host .ids-number-input-control::-webkit-outer-spin-button{appearance:none;margin:0}:host .ids-number-input-stepper{flex-direction:column;flex-shrink:0;align-self:stretch;margin-inline-end:calc(-1 * var(--ids-space-md));display:flex}:host .ids-number-input-step{box-sizing:border-box;width:1.75rem;color:var(--ids-color-text-secondary);--ids-icon-weight:300;cursor:pointer;transition-property:color,background-color;transition-duration:var(--ids-duration-base);transition-timing-function:var(--ids-easing-fade);background-color:#0000;border:0;border-radius:0;flex:1 1 0;justify-content:center;align-items:center;padding:0;font-size:1rem;line-height:1;display:flex}:host .ids-number-input-step:first-child{border-start-end-radius:calc(var(--ids-radius-md) - var(--ids-border-width))}:host .ids-number-input-step:last-child{border-end-end-radius:calc(var(--ids-radius-md) - var(--ids-border-width))}:host .ids-number-input-step:disabled{cursor:default;opacity:var(--ids-opacity-disabled)}:host .ids-number-input-step:hover:not(:disabled){background-color:var(--ids-color-tint-hover);color:var(--ids-color-text-strong)}:host .ids-number-input-step:active:not(:disabled){background-color:var(--ids-color-tint-press)}:host(:focus-within) .ids-number-input-step:not(:hover,:disabled){color:var(--ids-color-text)}:host:has(.ids-number-input-control:hover,.ids-number-input-stepper:hover) .ids-number-input-step:not(:hover,:disabled){color:var(--ids-color-text)}`})))()}function readNumber(e){let t=e.valueAsNumber;return Number.isNaN(t)?null:t}var J;function init_number_input$1(){return(init_number_input$1=e((()=>{te(),T(),D(),init_number_input(),c(),O(),h(),M(),L(),x(),J=class IdsNumberInput{touch=d();value=f(null);label=s.required();hideLabel=s(!1,{transform:u});disabled=s(!1,{transform:u});readonly=s(!1,{transform:u});required=s(!1,{transform:u});placeholder=s(``);invalid=s(!1,{transform:u});touched=s(!1,{transform:u});min=s();max=s();step=s(1,{transform:ee});showError=t(()=>this.invalid()&&this.touched()&&!this.disabled()&&!this.readonly());identifier=I(e=>`ids-number-input-${e}`);errorsId=t(()=>E(this.identifier()));atMin=t(()=>this.isBeyond(this.min(),-1));atMax=t(()=>this.isBeyond(this.max(),1));control=r.required(`control`);formField=r.required(C);overlayAnchor=t(()=>this.formField().frame());onInput(e){this.value.set(readNumber(e.target))}stepBy(e){let t=this.control().nativeElement;e===1?t.stepUp():t.stepDown(),this.value.set(readNumber(t))}isBeyond(e,t){let n=this.value();return e!==void 0&&n!==null&&(t===1?n>=e:n<=e)}static propDecorators={touch:[{type:l,args:[`touch`]}],value:[{type:i,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:l,args:[`valueChange`]}],label:[{type:i,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:i,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:i,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],readonly:[{type:i,args:[{isSignal:!0,alias:`readonly`,required:!1}]}],required:[{type:i,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:i,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:i,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:i,args:[{isSignal:!0,alias:`touched`,required:!1}]}],min:[{type:i,args:[{isSignal:!0,alias:`min`,required:!1}]}],max:[{type:i,args:[{isSignal:!0,alias:`max`,required:!1}]}],step:[{type:i,args:[{isSignal:!0,alias:`step`,required:!1}]}],control:[{type:o,args:[`control`,{isSignal:!0}]}],formField:[{type:o,args:[C,{isSignal:!0}]}]}},J=ne([n({selector:`ids-number-input`,imports:[C,g],hostDirectives:[{directive:z,inputs:[`id`]}],providers:[{provide:S,useExisting:J}],template:` <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
        <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
        <input
            #control
            [value]="value()"
            (input)="onInput($event)"
            (blur)="touch.emit()"
            [disabled]="disabled()"
            [readonly]="readonly()"
            [attr.aria-readonly]="readonly() ? 'true' : null"
            [required]="required()"
            [placeholder]="placeholder()"
            [attr.min]="min()"
            [attr.max]="max()"
            [attr.step]="step()"
            [attr.aria-invalid]="showError() ? 'true' : null"
            [attr.aria-describedby]="showError() ? errorsId() : null"
            type="number"
            title=""
            class="ids-field-control ids-number-input-control ids-type-value"
            [id]="identifier()"
        />
        <ng-content select="[idsSuffix]" ngProjectAs="[idsSuffix]" />
        @if (!readonly()) {
            <span idsSuffix class="ids-number-input-stepper">
                <button
                    type="button"
                    class="ids-number-input-step"
                    tabindex="-1"
                    aria-hidden="true"
                    [disabled]="disabled() || atMax()"
                    (mousedown)="$event.preventDefault()"
                    (click)="stepBy(1)"
                >
                    <ids-icon name="keyboard_arrow_up" />
                </button>
                <button
                    type="button"
                    class="ids-number-input-step"
                    tabindex="-1"
                    aria-hidden="true"
                    [disabled]="disabled() || atMin()"
                    (mousedown)="$event.preventDefault()"
                    (click)="stepBy(-1)"
                >
                    <ids-icon name="keyboard_arrow_down" />
                </button>
            </span>
        }
        <ng-content select="ids-error" ngProjectAs="ids-error" />
    </ids-form-field>`,styles:[k,j,q]})],J)})))()}var Y,X,Z,Q,$;function init_number_input_stories(){return(init_number_input_stories=e((()=>{c(),V(),p(),re(),w(),U(),W(),h(),v(),y(),init_number_input$1(),Y=ie(),X={title:`Design System/Number Input`,component:J,tags:[`autodocs`,`archetype:field`],loaders:[async()=>({injector:(await Y).injector})],decorators:[m({imports:[oe,A,G,K,g]})],argTypes:{showPrefix:{description:"Projects a thermostat icon into the `idsPrefix` slot.",control:`boolean`,table:{category:`playground`}},showSuffix:{description:"Projects a unit into the `idsSuffix` slot.",control:`boolean`,table:{category:`playground`}},min:{control:`number`},max:{control:`number`},invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:23,showPrefix:!1,showSuffix:!1,label:`Label`,hideLabel:!1,placeholder:`Lorem ipsum`,step:1,min:0,max:30,disabled:!1,readonly:!1,required:!1},render:(e,{loaded:t})=>{let n=a({temperature:Number(e.value)}),r=F(n,t=>{P(t.temperature,{message:`Value is required`,when:()=>!!e.required}),e.min!==void 0&&R(t.temperature,e.min,{message:`Value must be at least ${e.min}`}),e.max!==void 0&&N(t.temperature,e.max,{message:`Value must be at most ${e.max}`}),B(t.temperature,{when:()=>!!e.disabled}),H(t.temperature,{when:()=>!!e.readonly})},{injector:t.injector});return{props:{...e,temperatureForm:r},template:b(`ids-number-input`).withBinding(`formField`,`temperatureForm.temperature`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withInput(`step`,e.step,1).withContent(e.showPrefix&&b(`ids-icon`).withAttribute(`idsPrefix`).withAttribute(`name`,`thermostat`),e.showSuffix&&b(`span`).withAttribute(`idsSuffix`).withContent(`℃`),b(`ids-error`).withContent(`@for (error of temperatureForm.temperature().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}}},Q={decorators:[m({imports:[_]})],parameters:{controls:{disable:!0},pseudo:ae(`.ids-number-input-control`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`read-only`,invalid:!1,disabled:!1,readonly:!0},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-number-input
                        [label]="state"
                        [value]="section.empty ? null : 23"
                        placeholder="Lorem ipsum"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-number-input>
                </ng-template>
            </sb-state-matrix>
        `})},$=[`Default`,`States`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        value: 23,
        showPrefix: false,
        showSuffix: false,
        label: 'Label',
        hideLabel: false,
        placeholder: 'Lorem ipsum',
        step: 1,
        min: 0,
        max: 30,
        disabled: false,
        readonly: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ temperature: Number(args.value) });
        const temperatureForm = form(
            model,
            (path) => {
                required(path.temperature, { message: 'Value is required', when: () => !!args.required });
                if (args.min !== undefined) {
                    min(path.temperature, args.min, { message: \`Value must be at least \${args.min}\` });
                }
                if (args.max !== undefined) {
                    max(path.temperature, args.max, { message: \`Value must be at most \${args.max}\` });
                }
                disabled(path.temperature, { when: () => !!args.disabled });
                readonly(path.temperature, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, temperatureForm },
            // \`disabled\`, \`readonly\` and \`required\` come from the form, so they are not bound on the element.
            template: elem('ids-number-input')
                .withBinding('formField', 'temperatureForm.temperature')
                .withOutput('valueChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('placeholder', args.placeholder, '')
                .withInput('step', args.step, 1)
                .withContent(
                    args.showPrefix && elem('ids-icon').withAttribute('idsPrefix').withAttribute('name', 'thermostat'),
                    args.showSuffix && elem('span').withAttribute('idsSuffix').withContent('℃'),
                    elem('ids-error').withContent(
                        '@for (error of temperatureForm.temperature().errors(); track error.kind) {\\n    {{ error.message }}\\n}',
                    ),
                )
                .build(),
        };
    },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('.ids-number-input-control'),
    },
    render: () => ({
        props: {
            sections: [
                { name: 'valid', invalid: false, disabled: false },
                { name: 'empty', invalid: false, disabled: false, empty: true },
                { name: 'invalid', invalid: true, disabled: false },
                { name: 'read-only', invalid: false, disabled: false, readonly: true },
                { name: 'disabled', invalid: false, disabled: true },
            ],
            states: ['rest', 'hover', 'focus'],
        },
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-number-input
                        [label]="state"
                        [value]="section.empty ? null : 23"
                        placeholder="Lorem ipsum"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-number-input>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...Q.parameters?.docs?.source}}}})))()}init_number_input_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};