import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{C as t,F as n,H as r,J as i,S as ee,_ as a,b as o,c as s,g as c,pr as l,sr as u,u as d,w as f,x as p,xn as m}from"./core-B0vn8olT.js";import{n as h,t as g}from"./icon-mMpU7_di.js";import{_ as te,c as _,i as ne,p as re}from"./iframe-nv5eBQsc.js";import{a as ie,n as v,t as y}from"./public-api-YZ0w0sXr.js";import{n as b,t as x}from"./elem-builder-Cho_rnz6.js";import{n as S,t as C}from"./overlay-anchor-host-DIexD3by.js";import{a as w,c as T,i as E,n as D,o as O,r as k,s as A,t as j}from"./ids-type-value-nPHic82H.js";import{_ as M,v as N,y as ae}from"./ids-hideable-label-9bTWvoPH.js";import{a as P,i as F,n as I,o as L,r as R,s as z,t as B}from"./signals-DZ8YG3lC.js";import{n as V,t as H}from"./error-C-hxaO54.js";import{i as U,n as W,r as G,t as K}from"./suffix-BgYMcKW0.js";var q;function init_number_input(){return(init_number_input=e((()=>{q=`:host{display:block}:host .ids-number-input-control{appearance:textfield;font-variant-numeric:tabular-nums}:host .ids-number-input-control::-webkit-inner-spin-button{appearance:none;margin:0}:host .ids-number-input-control::-webkit-outer-spin-button{appearance:none;margin:0}:host .ids-number-input-stepper{flex-direction:column;flex-shrink:0;align-self:stretch;margin-inline-end:calc(-1 * var(--ids-space-md));display:flex}:host .ids-number-input-step{box-sizing:border-box;width:1.75rem;color:var(--ids-color-text-secondary);--ids-icon-weight:300;cursor:pointer;transition-property:color,background-color;transition-duration:var(--ids-duration-base);transition-timing-function:var(--ids-easing-fade);background-color:#0000;border:0;border-radius:0;flex:1 1 0;justify-content:center;align-items:center;padding:0;font-size:1rem;line-height:1;display:flex}:host .ids-number-input-step:first-child{border-start-end-radius:calc(var(--ids-radius-md) - var(--ids-border-width))}:host .ids-number-input-step:last-child{border-end-end-radius:calc(var(--ids-radius-md) - var(--ids-border-width))}:host .ids-number-input-step:disabled{cursor:default;opacity:var(--ids-opacity-disabled)}:host .ids-number-input-step:hover:not(:disabled){background-color:color-mix(in srgb, var(--ids-color-overlay) calc(var(--ids-overlay-hover) * 100%), transparent);color:var(--ids-color-text-strong)}:host .ids-number-input-step:active:not(:disabled){background-color:color-mix(in srgb, var(--ids-color-overlay) calc(var(--ids-overlay-press) * 100%), transparent)}:host(:focus-within) .ids-number-input-step:not(:hover,:disabled){color:var(--ids-color-text)}:host:has(.ids-number-input-control:hover,.ids-number-input-stepper:hover) .ids-number-input-step:not(:hover,:disabled){color:var(--ids-color-text)}`})))()}function readNumber(e){let t=e.valueAsNumber;return Number.isNaN(t)?null:t}var J;function init_number_input$1(){return(init_number_input$1=e((()=>{l(),E(),D(),init_number_input(),c(),O(),h(),T(),N(),S(),J=class IdsNumberInput{touch=ee();value=o(null);label=a.required();hideLabel=a(!1,{transform:d});disabled=a(!1,{transform:d});required=a(!1,{transform:d});placeholder=a(``);invalid=a(!1,{transform:d});touched=a(!1,{transform:d});min=a();max=a();step=a(1,{transform:p});showError=f(()=>this.invalid()&&this.touched()&&!this.disabled());identifier=ae(e=>`ids-number-input-${e}`);errorsId=f(()=>A(this.identifier()));atMin=f(()=>this.isBeyond(this.min(),-1));atMax=f(()=>this.isBeyond(this.max(),1));control=t.required(`control`);formField=t.required(w);overlayAnchor=f(()=>this.formField().frame());onInput(e){this.value.set(readNumber(e.target))}stepBy(e){let t=this.control().nativeElement;e===1?t.stepUp():t.stepDown(),this.value.set(readNumber(t))}isBeyond(e,t){let n=this.value();return e!==void 0&&n!==null&&(t===1?n>=e:n<=e)}static propDecorators={touch:[{type:i,args:[`touch`]}],value:[{type:r,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:i,args:[`valueChange`]}],label:[{type:r,args:[{isSignal:!0,alias:`label`,required:!0,transform:void 0}]}],hideLabel:[{type:r,args:[{isSignal:!0,alias:`hideLabel`,required:!1,transform:void 0}]}],disabled:[{type:r,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}],required:[{type:r,args:[{isSignal:!0,alias:`required`,required:!1,transform:void 0}]}],placeholder:[{type:r,args:[{isSignal:!0,alias:`placeholder`,required:!1,transform:void 0}]}],invalid:[{type:r,args:[{isSignal:!0,alias:`invalid`,required:!1,transform:void 0}]}],touched:[{type:r,args:[{isSignal:!0,alias:`touched`,required:!1,transform:void 0}]}],min:[{type:r,args:[{isSignal:!0,alias:`min`,required:!1,transform:void 0}]}],max:[{type:r,args:[{isSignal:!0,alias:`max`,required:!1,transform:void 0}]}],step:[{type:r,args:[{isSignal:!0,alias:`step`,required:!1,transform:void 0}]}],control:[{type:s,args:[`control`,{isSignal:!0}]}],formField:[{type:s,args:[w,{isSignal:!0}]}]}},J=u([n({selector:`ids-number-input`,imports:[w,g],hostDirectives:[{directive:M,inputs:[`id`]}],providers:[{provide:C,useExisting:J}],template:` <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
        <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
        <input
            #control
            [value]="value()"
            (input)="onInput($event)"
            (blur)="touch.emit()"
            [disabled]="disabled()"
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
        <ng-content select="ids-error" ngProjectAs="ids-error" />
    </ids-form-field>`,styles:[k,j,q]})],J)})))()}var Y,X,Z,Q,$;function init_number_input_stories(){return(init_number_input_stories=e((()=>{c(),R(),re(),ne(),V(),U(),W(),h(),y(),b(),init_number_input$1(),Y=te(),X={title:`Design System/Number Input`,component:J,tags:[`autodocs`],loaders:[async()=>({injector:(await Y).injector})],decorators:[_({imports:[B,H,G,K,g]})],argTypes:{showPrefix:{description:"Projects a thermostat icon into the `idsPrefix` slot.",control:`boolean`,table:{category:`playground`}},showSuffix:{description:"Projects a unit into the `idsSuffix` slot.",control:`boolean`,table:{category:`playground`}},min:{control:`number`},max:{control:`number`},invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:23,showPrefix:!1,showSuffix:!1,label:`Label`,hideLabel:!1,placeholder:`Lorem ipsum`,step:1,min:0,max:30,disabled:!1,required:!1},render:(e,{loaded:t})=>{let n=m({temperature:Number(e.value)}),r=z(n,t=>{L(t.temperature,{message:`Value is required`,when:()=>!!e.required}),e.min!==void 0&&P(t.temperature,e.min,{message:`Value must be at least ${e.min}`}),e.max!==void 0&&F(t.temperature,e.max,{message:`Value must be at most ${e.max}`}),I(t.temperature,{when:()=>!!e.disabled})},{injector:t.injector});return{props:{...e,temperatureForm:r},template:x(`ids-number-input`).withBinding(`formField`,`temperatureForm.temperature`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withInput(`step`,e.step,1).withContent(e.showPrefix&&x(`ids-icon`).withAttribute(`idsPrefix`).withAttribute(`name`,`thermostat`),e.showSuffix&&x(`span`).withAttribute(`idsSuffix`).withContent(`℃`),x(`ids-error`).withContent(`@for (error of temperatureForm.temperature().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}}},Q={decorators:[_({imports:[v]})],parameters:{controls:{disable:!0},pseudo:ie(`.ids-number-input-control`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-number-input
                        [label]="state"
                        [value]="section.empty ? null : 23"
                        placeholder="Lorem ipsum"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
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
    required: false
  },
  render: (args, {
    loaded
  }) => {
    const model = signal({
      temperature: Number(args.value)
    });
    const temperatureForm = form(model, path => {
      required(path.temperature, {
        message: 'Value is required',
        when: () => !!args.required
      });
      if (args.min !== undefined) {
        min(path.temperature, args.min, {
          message: \`Value must be at least \${args.min}\`
        });
      }
      if (args.max !== undefined) {
        max(path.temperature, args.max, {
          message: \`Value must be at most \${args.max}\`
        });
      }
      disabled(path.temperature, {
        when: () => !!args.disabled
      });
    }, {
      injector: loaded['injector'] as Injector
    });
    return {
      props: {
        ...args,
        temperatureForm
      },
      // \`disabled\` and \`required\` come from the form, so they are not bound on the element.
      template: elem('ids-number-input').withBinding('formField', 'temperatureForm.temperature').withOutput('valueChange').withOutput('touch').withInput('label', args.label).withInput('hideLabel', args.hideLabel, false).withInput('placeholder', args.placeholder, '').withInput('step', args.step, 1).withContent(args.showPrefix && elem('ids-icon').withAttribute('idsPrefix').withAttribute('name', 'thermostat'), args.showSuffix && elem('span').withAttribute('idsSuffix').withContent('℃'), elem('ids-error').withContent('@for (error of temperatureForm.temperature().errors(); track error.kind) {\\n    {{ error.message }}\\n}')).build()
    };
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  decorators: [moduleMetadata({
    imports: [StateMatrix]
  })],
  parameters: {
    controls: {
      disable: true
    },
    pseudo: pseudoStates('.ids-number-input-control')
  },
  render: () => ({
    props: {
      sections: [{
        name: 'valid',
        invalid: false,
        disabled: false
      }, {
        name: 'empty',
        invalid: false,
        disabled: false,
        empty: true
      }, {
        name: 'invalid',
        invalid: true,
        disabled: false
      }, {
        name: 'disabled',
        invalid: false,
        disabled: true
      }],
      states: ['rest', 'hover', 'focus']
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
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-number-input>
                </ng-template>
            </sb-state-matrix>
        \`
  })
}`,...Q.parameters?.docs?.source}}}})))()}init_number_input_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};