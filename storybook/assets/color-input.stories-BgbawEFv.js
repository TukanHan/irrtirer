import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{C as t,D as n,P as r,R as i,S as a,V as o,bn as s,c,fr as l,g as u,h as d,mn as f,or as p,q as m,u as h,ut as ee,x as g,y as _}from"./core-ghoMrQs2.js";import{_ as te,a as v,t as ne}from"./dist-DBxFy0XI.js";import{d as re,n as ie,r as ae,t as oe}from"./ids-floating-layer-D2ix_H5V.js";import{r as y}from"./_browser-chunk-n4b9Xjcx.js";import{a as se,n as ce,t as le}from"./public-api-ClBV8a6f.js";import{n as ue,t as b}from"./elem-builder-C1NrXFOM.js";import{n as x,t as S}from"./ids-focus-ring-B4YYEYAm.js";import{i as de,r as fe}from"./tooltip-CFm4-2dQ.js";import{a as C,c as pe,i as me,l as he,n as ge,o as _e,r as ve,s as ye,t as be,u as w}from"./ids-type-value-Dx0Keqee.js";import{n as T,t as E}from"./identity-counter-C5Y7y5Ge.js";import{a as D,d as O,f as k,g as A,h as j,m as M,o as N,s as xe,u as Se}from"./ids-hideable-label-1HWJcruU.js";import{i as Ce,r as we}from"./ids-type-caption-zqDYBe8F.js";import{i as Te,n as P,r as Ee,t as F}from"./inject-i18n-BPTXusFP.js";import{i as De,t as Oe}from"./_focus-trap-chunk-2SfIzGzZ.js";import{n as ke,t as Ae}from"./slider-D0gDjPiU.js";import{n as je,t as Me}from"./text-input-BqLvddOU.js";var I;function init_ids_color_preview(){return(init_ids_color_preview=e((()=>{I=`.ids-color-preview{border-radius:var(--ids-radius-full);box-shadow:0 0 var(--ids-glow-size-md) color-mix(in srgb, currentColor 35%, transparent);background-color:currentColor;flex-shrink:0}:host-context([data-theme="light"]) .ids-color-preview{box-shadow:inset 0 0 0 var(--ids-border-width) color-mix(in srgb, var(--ids-color-tint) 10%, transparent)}`})))()}var L;function init_color_input(){return(init_color_input=e((()=>{L=`:host{display:block}:host .ids-color-input-field{caret-color:#0000;cursor:pointer}:host .ids-color-input-field:disabled{cursor:default}:host .ids-color-input-field[aria-readonly=true]{cursor:text}:host .ids-color-input-swatch{box-sizing:border-box;cursor:pointer;width:1.5rem;height:1.5rem}:host:has([aria-readonly=true]) .ids-color-input-swatch{cursor:default}`})))()}function normalizeHex(e){let t=R.exec(e.trim())?.[1];return t?`#${(t.length===3?[...t].map(e=>e+e).join(``):t).toUpperCase()}`:null}function hexToHsv(e){let t=parseInt(e.slice(1,3),16)/255,n=parseInt(e.slice(3,5),16)/255,r=parseInt(e.slice(5,7),16)/255,i=Math.max(t,n,r),a=i-Math.min(t,n,r),o=i===0?0:a/i;return{hue:getHue(t,n,r),saturation:o,value:i}}function hsvToHex({hue:e,saturation:t,value:n}){let r=getChannel(5,e,t,n),i=getChannel(3,e,t,n),a=getChannel(1,e,t,n);return`#${toHexPair(r)}${toHexPair(i)}${toHexPair(a)}`}function getHue(e,t,n){let r=Math.max(e,t,n),i=r-Math.min(e,t,n);if(i===0)return 0;if(r===e){let e=60*((t-n)/i);return e<0?e+360:e}return r===t?60*((n-e)/i+2):60*((e-t)/i+4)}function getChannel(e,t,n,r){let i=(e+t/60)%6,a=Math.max(0,Math.min(i,4-i,1));return r-r*n*a}function toHexPair(e){return Math.round(e*255).toString(16).padStart(2,`0`).toUpperCase()}var R;function init_color_conversion(){return(init_color_conversion=e((()=>{R=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i})))()}var z;function init_color_input_i18n(){return(init_color_input_i18n=e((()=>{Te(),z=Ee({en:{chooseColor:`Choose color`,saturation:`Saturation`,brightness:`Brightness`,hue:`Hue`,hexCode:`Hex code`},pl:{chooseColor:`Wybierz kolor`,saturation:`Nasycenie`,brightness:`Jasność`,hue:`Odcień`,hexCode:`Kod hex`}})})))()}var B;function init_color_panel(){return(init_color_panel=e((()=>{B=`:host{flex-direction:column;display:flex}:host .ids-color-panel-area{margin:calc(-1 * var(--ids-border-width));border-start-start-radius:var(--ids-radius-md);border-start-end-radius:var(--ids-radius-md);margin-block-end:0}:host .ids-color-panel-controls{gap:var(--ids-space-lg);padding:var(--ids-space-lg) var(--ids-space-md) var(--ids-space-md);flex-direction:column;display:flex}:host .ids-color-panel-result{align-items:center;gap:var(--ids-space-md);display:flex}:host .ids-color-panel-code{flex:auto}:host .ids-color-panel-preview{width:var(--ids-size-control);height:var(--ids-size-control)}:host .ids-color-panel-hue{--ids-slider-track-background:linear-gradient(to right, red, #ff0, #0f0, #0ff, #00f, #f0f, red);--ids-slider-fill-color:transparent;--ids-slider-track-height:.5rem;--ids-slider-thumb-border-color:#fff;--ids-slider-thumb-border-width:2px}`})))()}var V;function init_color_area(){return(init_color_area=e((()=>{V=`:host{cursor:pointer;touch-action:none;background-image:linear-gradient(#0000,#000),linear-gradient(90deg,#fff,#0000);height:12rem;display:block;position:relative;overflow:hidden}:host .ids-color-area-thumb{border:var(--ids-border-width) solid #0000004d;border-radius:var(--ids-radius-full);pointer-events:none;position:absolute;translate:-50% -50%}:host .ids-color-area-indicator{box-sizing:border-box;border-radius:inherit;border:2px solid #fff;width:1rem;height:1rem;display:block}:host .ids-color-area-slider{opacity:0;width:100%;height:100%;margin:0;position:absolute;inset:0}`})))()}function clampFraction(e){return Math.min(1,Math.max(0,e))}var H,U,W;function init_color_area$1(){return(init_color_area$1=e((()=>{l(),x(),init_color_area(),d(),F(),init_color_conversion(),init_color_input_i18n(),H=.01,U=.1,W=class IdsColorArea{color=_.required();i18n=P(z);hueColor=t(()=>hsvToHex({hue:this.color().hue,saturation:1,value:1}));hexColor=t(()=>hsvToHex(this.color()));saturationPercent=t(()=>Math.round(this.color().saturation*100));brightnessPercent=t(()=>Math.round(this.color().value*100));activeAxis=s(`saturation`);host=f(i);saturationSlider=a.required(`saturationSlider`);brightnessSlider=a.required(`brightnessSlider`);focus(){(this.activeAxis()===`saturation`?this.saturationSlider():this.brightnessSlider()).nativeElement.focus()}onPointerDown(e){e.button===0&&(this.host.nativeElement.setPointerCapture(e.pointerId),this.focus(),this.pickAt(e))}onPointerMove(e){this.host.nativeElement.hasPointerCapture(e.pointerId)&&this.pickAt(e)}onSliderInput(e,t){let n=t.target.valueAsNumber;this.setAxis(e,n/100)}onKeydown(e){let t=e.shiftKey?U:H;switch(e.key){case`ArrowRight`:this.moveAlong(`saturation`,t);break;case`ArrowLeft`:this.moveAlong(`saturation`,-t);break;case`ArrowUp`:this.moveAlong(`value`,t);break;case`ArrowDown`:this.moveAlong(`value`,-t);break;default:return}e.preventDefault()}moveAlong(e,t){this.activeAxis.set(e),this.focus(),this.setAxis(e,this.color()[e]+t)}setAxis(e,t){this.color.update(n=>({...n,[e]:clampFraction(t)}))}pickAt(e){let{left:t,top:n,width:r,height:i}=this.host.nativeElement.getBoundingClientRect(),a=clampFraction((e.clientX-t)/r),o=clampFraction(1-(e.clientY-n)/i);this.color.update(({hue:e})=>({hue:e,saturation:a,value:o}))}static propDecorators={color:[{type:o,args:[{isSignal:!0,alias:`color`,required:!0}]},{type:m,args:[`colorChange`]}],saturationSlider:[{type:c,args:[`saturationSlider`,{isSignal:!0}]}],brightnessSlider:[{type:c,args:[`brightnessSlider`,{isSignal:!0}]}]}},W=p([r({selector:`ids-color-area`,host:{"[style.background-color]":`hueColor()`,"(mousedown)":`$event.preventDefault()`,"(pointerdown)":`onPointerDown($event)`,"(pointermove)":`onPointerMove($event)`},template:`
        <div class="ids-color-area-thumb" [style.left.%]="saturationPercent()" [style.top.%]="100 - brightnessPercent()">
            <div class="ids-color-area-indicator ids-focus-ring" [style.background-color]="hexColor()">
                <input
                    #saturationSlider
                    type="range"
                    class="ids-color-area-slider"
                    [attr.aria-label]="i18n().saturation"
                    [tabindex]="activeAxis() === 'saturation' ? 0 : -1"
                    [value]="saturationPercent()"
                    (input)="onSliderInput('saturation', $event)"
                    (keydown)="onKeydown($event)"
                />
                <input
                    #brightnessSlider
                    type="range"
                    class="ids-color-area-slider"
                    aria-orientation="vertical"
                    [attr.aria-label]="i18n().brightness"
                    [tabindex]="activeAxis() === 'value' ? 0 : -1"
                    [value]="brightnessPercent()"
                    (input)="onSliderInput('value', $event)"
                    (keydown)="onKeydown($event)"
                />
            </div>
        </div>
    `,styles:[S,V]})],W)})))()}var G;function init_color_panel$1(){return(init_color_panel$1=e((()=>{l(),init_ids_color_preview(),init_color_panel(),d(),F(),ke(),je(),init_color_area$1(),init_color_conversion(),init_color_input_i18n(),G=class IdsColorPanel{color=u.required();colorChange=g();i18n=P(z);hsvColor=n({source:this.color,computation:(e,t)=>t!==void 0&&hsvToHex(t.value)===e?t.value:hexToHsv(e)});hexColor=t(()=>hsvToHex(this.hsvColor()));hue=t(()=>Math.round(this.hsvColor().hue));hueColor=t(()=>hsvToHex({hue:this.hue(),saturation:1,value:1}));colorArea=a.required(W);constructor(){ee(()=>this.colorArea().focus())}pickHue(e){this.pick({...this.hsvColor(),hue:e})}onCodeChange(e){let t=e.target,n=normalizeHex(t.value);n!==null&&this.pick(hexToHsv(n)),t.value=this.hexColor()}pick(e){this.hsvColor.set(e),this.colorChange.emit(hsvToHex(e))}static ctorParameters=()=>[];static propDecorators={color:[{type:o,args:[{isSignal:!0,alias:`color`,required:!0}]}],colorChange:[{type:m,args:[`colorChange`]}],colorArea:[{type:c,args:[W,{isSignal:!0}]}]}},G=p([r({selector:`ids-color-panel`,imports:[W,Ae,Me],template:`
        <ids-color-area class="ids-color-panel-area" [color]="hsvColor()" (colorChange)="pick($event)" />
        <div class="ids-color-panel-controls">
            <ids-slider
                class="ids-color-panel-hue"
                hideLabel
                [label]="i18n().hue"
                [max]="360"
                [step]="1"
                [value]="hue()"
                [style.--ids-slider-thumb-color]="hueColor()"
                (valueChange)="pickHue($event)"
            />
            <div class="ids-color-panel-result">
                <span class="ids-color-panel-preview ids-color-preview" aria-hidden="true" [style.color]="hexColor()"></span>
                <ids-text-input
                    class="ids-color-panel-code"
                    hideLabel
                    [label]="i18n().hexCode"
                    [value]="hexColor()"
                    (change)="onCodeChange($event)"
                />
            </div>
        </div>
    `,styles:[I,B]})],G)})))()}var K,q,J;function init_color_input$1(){return(init_color_input$1=e((()=>{l(),me(),ge(),x(),ie(),init_ids_color_preview(),init_color_input(),De(),re(),d(),_e(),w(),Ce(),T(),j(),de(),F(),init_color_conversion(),init_color_input_i18n(),init_color_panel$1(),K=`#FFFFFF`,q=`20rem`,J=class IdsColorInput{touch=g();value=_(``);label=u.required();hideLabel=u(!1,{transform:h});disabled=u(!1,{transform:h});readonly=u(!1,{transform:h});required=u(!1,{transform:h});placeholder=u(``);invalid=u(!1,{transform:h});touched=u(!1,{transform:h});hexColor=t(()=>normalizeHex(this.value()));showError=t(()=>this.invalid()&&this.touched()&&!this.disabled()&&!this.readonly());identifier=A(e=>`ids-color-input-${e}`);errorsId=t(()=>he(this.identifier()));i18n=P(z);panelId=`ids-color-input-panel-${f(E).getNextIdNumber()}`;panelLabel=t(()=>`${this.i18n().chooseColor}: ${this.label()}`);colorWhenEmpty=K;viewportMargin=8;positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];side=s(`bottom`);fieldWidth=s(0);panelMinWidth=t(()=>`max(${q}, ${this.fieldWidth()}px)`);openState=s(!1);isOpen=t(()=>this.openState()&&!this.disabled()&&!this.readonly());field=a.required(`field`);formField=a.required(C);overlayAnchor=t(()=>this.formField().frame());onFieldKeydown(e){[`Enter`,` `,`ArrowDown`].includes(e.key)&&(e.preventDefault(),this.openPanel())}togglePanel(){this.isOpen()?this.closePanel():this.openPanel()}openPanel(){this.readonly()||(this.fieldWidth.set(this.overlayAnchor().nativeElement.offsetWidth),this.openState.set(!0))}closePanel(){this.openState.set(!1),this.touch.emit()}onPanelKeydown(e){e.key===`Escape`&&(this.closePanel(),this.field().nativeElement.focus())}onPositionChange(e){this.side.set(we(e.connectionPair))}static propDecorators={touch:[{type:m,args:[`touch`]}],value:[{type:o,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:m,args:[`valueChange`]}],label:[{type:o,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:o,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:o,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],readonly:[{type:o,args:[{isSignal:!0,alias:`readonly`,required:!1}]}],required:[{type:o,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:o,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:o,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:o,args:[{isSignal:!0,alias:`touched`,required:!1}]}],field:[{type:c,args:[`field`,{isSignal:!0}]}],formField:[{type:c,args:[C,{isSignal:!0}]}]}},J=p([r({selector:`ids-color-input`,imports:[C,G,ae,Oe],hostDirectives:[{directive:M,inputs:[`id`]}],providers:[{provide:fe,useExisting:J}],template:`
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <input
                #field
                [value]="value()"
                (click)="togglePanel()"
                (keydown)="onFieldKeydown($event)"
                (blur)="touch.emit()"
                [disabled]="disabled()"
                [attr.aria-readonly]="readonly() ? 'true' : null"
                [required]="required()"
                [placeholder]="placeholder()"
                [attr.aria-invalid]="showError() ? 'true' : null"
                [attr.aria-describedby]="showError() ? errorsId() : null"
                [attr.aria-expanded]="isOpen()"
                [attr.aria-controls]="isOpen() ? panelId : null"
                type="text"
                role="combobox"
                aria-haspopup="dialog"
                readonly
                autocomplete="off"
                spellcheck="false"
                class="ids-field-control ids-type-value ids-color-input-field"
                [id]="identifier()"
            />
            <span
                idsSuffix
                aria-hidden="true"
                class="ids-color-input-swatch ids-color-preview"
                [style.color]="hexColor()"
                (click)="togglePanel()"
            ></span>
            <ng-content select="ids-error" ngProjectAs="ids-error" />
        </ids-form-field>

        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="overlayAnchor()"
            [cdkConnectedOverlayOpen]="isOpen()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayViewportMargin]="viewportMargin"
            (overlayOutsideClick)="closePanel()"
            (overlayKeydown)="onPanelKeydown($event)"
            (positionChange)="onPositionChange($event)"
        >
            <div
                cdkTrapFocus
                role="dialog"
                tabindex="-1"
                class="ids-floating-layer"
                [style.--ids-floating-layer-min-inline-size]="panelMinWidth()"
                animate.enter="ids-floating-layer-enter"
                animate.leave="ids-floating-layer-leave"
                [id]="panelId"
                [attr.aria-label]="panelLabel()"
                [attr.data-side]="side()"
            >
                <ids-color-panel [color]="hexColor() ?? colorWhenEmpty" (colorChange)="value.set($event)" />
            </div>
        </ng-template>
    `,styles:[ve,be,S,oe,I,L]})],J)})))()}var Y,X,Z,Q,$;function init_color_input_stories(){return(init_color_input_stories=e((()=>{d(),xe(),te(),ne(),pe(),le(),ue(),init_color_input$1(),Y=y(),X={title:`Design System/Color Input`,component:J,tags:[`autodocs`,`archetype:field`],loaders:[async()=>({injector:(await Y).injector})],decorators:[v({imports:[D,ye]})],argTypes:{value:{control:`text`},invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:`#2C96D3`,label:`Label`,hideLabel:!1,placeholder:`#RRGGBB`,disabled:!1,readonly:!1,required:!1},render:(e,{loaded:t})=>{let n=s({color:String(e.value)}),r=k(n,t=>{O(t.color,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),N(t.color,{when:()=>!!e.disabled}),Se(t.color,{when:()=>!!e.readonly})},{injector:t.injector});return{props:{...e,colorForm:r},template:b(`ids-color-input`).withBinding(`formField`,`colorForm.color`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(b(`ids-error`).withContent(`@for (error of colorForm.color().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}}},Q={decorators:[v({imports:[ce]})],parameters:{controls:{disable:!0},pseudo:se(`.ids-field-control`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`read-only`,invalid:!1,disabled:!1,readonly:!0},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`,`active`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-color-input
                        [label]="state"
                        [value]="section.empty ? '' : '#2C96D3'"
                        placeholder="#RRGGBB"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-color-input>
                </ng-template>
            </sb-state-matrix>
        `})},$=[`Default`,`States`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        value: '#2C96D3',
        label: 'Label',
        hideLabel: false,
        placeholder: '#RRGGBB',
        disabled: false,
        readonly: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ color: String(args.value) });
        const colorForm = form(
            model,
            (path) => {
                required(path.color, { message: 'Lorem ipsum dolor sit amet', when: () => !!args.required });
                disabled(path.color, { when: () => !!args.disabled });
                readonly(path.color, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, colorForm },
            template: elem('ids-color-input')
                .withBinding('formField', 'colorForm.color')
                .withOutput('valueChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('placeholder', args.placeholder, '')
                .withContent(
                    elem('ids-error').withContent('@for (error of colorForm.color().errors(); track error.kind) {\\n    {{ error.message }}\\n}'),
                )
                .build(),
        };
    },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('.ids-field-control'),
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
            states: ['rest', 'hover', 'focus', 'active'],
        },
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-color-input
                        [label]="state"
                        [value]="section.empty ? '' : '#2C96D3'"
                        placeholder="#RRGGBB"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-color-input>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...Q.parameters?.docs?.source}}}})))()}init_color_input_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};