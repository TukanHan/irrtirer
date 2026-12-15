import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{Bt as t,Ci as n,Et as r,Ft as i,G as a,Kn as o,Rt as ee,St as s,Ti as c,Tt as l,Ut as u,Vn as d,Xt as te,Y as ne,bt as f,c as p,ht as m,i as re,kt as ie,pt as h,wt as g,yt as _}from"./iframe-BAVatGW7.js";import{d as ae,n as v,r as oe,t as se}from"./ids-floating-layer-bbKxMql-.js";import{a as ce,n as le,t as ue}from"./public-api-Cyx-C3CV.js";import{n as de,t as y}from"./elem-builder-C1NrXFOM.js";import{n as b,t as x}from"./ids-focus-ring-BMqLYQeW.js";import{i as fe,r as pe}from"./tooltip-yjI9FKxx.js";import{a as S,c as me,i as he,l as ge,n as _e,o as ve,r as ye,s as C,t as w,u as T}from"./ids-type-value-BH8wu1w2.js";import{n as E,t as D}from"./identity-counter-B3R4f0SN.js";import{a as O,d as k,h as A,m as j,o as M,p as N,s as P,u as be}from"./ids-hideable-label-D-2W6RUI.js";import{i as xe,r as Se}from"./ids-type-caption-zqDYBe8F.js";import{i as Ce,n as F,r as we,t as I}from"./inject-i18n-cE7yrOUi.js";import{i as Te,t as Ee}from"./_focus-trap-chunk-CkspbzKu.js";import{n as De,t as Oe}from"./slider-DD4SKDHa.js";import{n as ke,t as Ae}from"./text-input-DcaFoX2t.js";var L;function init_color_input(){return(init_color_input=e((()=>{L=`:host{display:block}:host .ids-color-input-field{caret-color:#0000;cursor:pointer}:host .ids-color-input-field:disabled{cursor:default}:host .ids-color-input-swatch{box-sizing:border-box;border-radius:var(--ids-radius-full);width:1.5rem;height:1.5rem;box-shadow:0 0 .5rem color-mix(in srgb, currentColor 35%, transparent);cursor:pointer;background-color:currentColor;flex-shrink:0}`})))()}function normalizeHex(e){let t=R.exec(e.trim())?.[1];return t?`#${(t.length===3?[...t].map(e=>e+e).join(``):t).toUpperCase()}`:null}function hexToHsv(e){let t=parseInt(e.slice(1,3),16)/255,n=parseInt(e.slice(3,5),16)/255,r=parseInt(e.slice(5,7),16)/255,i=Math.max(t,n,r),a=i-Math.min(t,n,r),o=i===0?0:a/i;return{hue:getHue(t,n,r),saturation:o,value:i}}function hsvToHex({hue:e,saturation:t,value:n}){let r=getChannel(5,e,t,n),i=getChannel(3,e,t,n),a=getChannel(1,e,t,n);return`#${toHexPair(r)}${toHexPair(i)}${toHexPair(a)}`}function getHue(e,t,n){let r=Math.max(e,t,n),i=r-Math.min(e,t,n);if(i===0)return 0;if(r===e){let e=60*((t-n)/i);return e<0?e+360:e}return r===t?60*((n-e)/i+2):60*((e-t)/i+4)}function getChannel(e,t,n,r){let i=(e+t/60)%6,a=Math.max(0,Math.min(i,4-i,1));return r-r*n*a}function toHexPair(e){return Math.round(e*255).toString(16).padStart(2,`0`).toUpperCase()}var R;function init_color_conversion(){return(init_color_conversion=e((()=>{R=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i})))()}var z;function init_color_input_i18n(){return(init_color_input_i18n=e((()=>{Ce(),z=we({en:{chooseColor:`Choose color`,saturation:`Saturation`,brightness:`Brightness`,hue:`Hue`,hexCode:`Hex code`},pl:{chooseColor:`Wybierz kolor`,saturation:`Nasycenie`,brightness:`Jasność`,hue:`Odcień`,hexCode:`Kod hex`}})})))()}var B;function init_color_panel(){return(init_color_panel=e((()=>{B=`:host{flex-direction:column;display:flex}:host .ids-color-panel-area{margin:calc(-1 * var(--ids-border-width));border-start-start-radius:var(--ids-radius-md);border-start-end-radius:var(--ids-radius-md);margin-block-end:0}:host .ids-color-panel-controls{gap:var(--ids-space-lg);padding:var(--ids-space-lg) var(--ids-space-md) var(--ids-space-md);flex-direction:column;display:flex}:host .ids-color-panel-result{align-items:center;gap:var(--ids-space-md);display:flex}:host .ids-color-panel-code{flex:auto}:host .ids-color-panel-preview{width:var(--ids-size-control);height:var(--ids-size-control);border-radius:var(--ids-radius-full);box-shadow:0 0 .5rem color-mix(in srgb, currentColor 35%, transparent);background-color:currentColor;flex-shrink:0}:host .ids-color-panel-hue{--ids-slider-track-background:linear-gradient(to right, red, #ff0, #0f0, #0ff, #00f, #f0f, red);--ids-slider-fill-color:transparent;--ids-slider-track-height:.5rem;--ids-slider-thumb-border-color:#fff;--ids-slider-thumb-border-width:2px}`})))()}var V;function init_color_area(){return(init_color_area=e((()=>{V=`:host{cursor:pointer;touch-action:none;background-image:linear-gradient(#0000,#000),linear-gradient(90deg,#fff,#0000);height:12rem;display:block;position:relative;overflow:hidden}:host .ids-color-area-thumb{border:var(--ids-border-width) solid #0000004d;border-radius:var(--ids-radius-full);pointer-events:none;position:absolute;translate:-50% -50%}:host .ids-color-area-indicator{box-sizing:border-box;border-radius:inherit;border:2px solid #fff;width:1rem;height:1rem;display:block}:host .ids-color-area-slider{opacity:0;width:100%;height:100%;margin:0;position:absolute;inset:0}`})))()}function clampFraction(e){return Math.min(1,Math.max(0,e))}var H,U,W;function init_color_area$1(){return(init_color_area$1=e((()=>{c(),b(),init_color_area(),_(),I(),init_color_conversion(),init_color_input_i18n(),H=.01,U=.1,W=class IdsColorArea{color=s.required();i18n=F(z);hueColor=r(()=>hsvToHex({hue:this.color().hue,saturation:1,value:1}));hexColor=r(()=>hsvToHex(this.color()));saturationPercent=r(()=>Math.round(this.color().saturation*100));brightnessPercent=r(()=>Math.round(this.color().value*100));activeAxis=o(`saturation`);host=d(ee);saturationSlider=l.required(`saturationSlider`);brightnessSlider=l.required(`brightnessSlider`);focus(){(this.activeAxis()===`saturation`?this.saturationSlider():this.brightnessSlider()).nativeElement.focus()}onPointerDown(e){e.button===0&&(this.host.nativeElement.setPointerCapture(e.pointerId),this.focus(),this.pickAt(e))}onPointerMove(e){this.host.nativeElement.hasPointerCapture(e.pointerId)&&this.pickAt(e)}onSliderInput(e,t){let n=t.target.valueAsNumber;this.setAxis(e,n/100)}onKeydown(e){let t=e.shiftKey?U:H;switch(e.key){case`ArrowRight`:this.moveAlong(`saturation`,t);break;case`ArrowLeft`:this.moveAlong(`saturation`,-t);break;case`ArrowUp`:this.moveAlong(`value`,t);break;case`ArrowDown`:this.moveAlong(`value`,-t);break;default:return}e.preventDefault()}moveAlong(e,t){this.activeAxis.set(e),this.focus(),this.setAxis(e,this.color()[e]+t)}setAxis(e,t){this.color.update(n=>({...n,[e]:clampFraction(t)}))}pickAt(e){let{left:t,top:n,width:r,height:i}=this.host.nativeElement.getBoundingClientRect(),a=clampFraction((e.clientX-t)/r),o=clampFraction(1-(e.clientY-n)/i);this.color.update(({hue:e})=>({hue:e,saturation:a,value:o}))}static propDecorators={color:[{type:t,args:[{isSignal:!0,alias:`color`,required:!0}]},{type:u,args:[`colorChange`]}],saturationSlider:[{type:h,args:[`saturationSlider`,{isSignal:!0}]}],brightnessSlider:[{type:h,args:[`brightnessSlider`,{isSignal:!0}]}]}},W=n([i({selector:`ids-color-area`,host:{"[style.background-color]":`hueColor()`,"(mousedown)":`$event.preventDefault()`,"(pointerdown)":`onPointerDown($event)`,"(pointermove)":`onPointerMove($event)`},template:`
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
    `,styles:[x,V]})],W)})))()}var G;function init_color_panel$1(){return(init_color_panel$1=e((()=>{c(),init_color_panel(),_(),I(),De(),ke(),init_color_area$1(),init_color_conversion(),init_color_input_i18n(),G=class IdsColorPanel{color=f.required();colorChange=g();i18n=F(z);hsvColor=ie({source:this.color,computation:(e,t)=>t!==void 0&&hsvToHex(t.value)===e?t.value:hexToHsv(e)});hexColor=r(()=>hsvToHex(this.hsvColor()));hue=r(()=>Math.round(this.hsvColor().hue));hueColor=r(()=>hsvToHex({hue:this.hue(),saturation:1,value:1}));colorArea=l.required(W);constructor(){te(()=>this.colorArea().focus())}pickHue(e){this.pick({...this.hsvColor(),hue:e})}onCodeChange(e){let t=e.target,n=normalizeHex(t.value);n!==null&&this.pick(hexToHsv(n)),t.value=this.hexColor()}pick(e){this.hsvColor.set(e),this.colorChange.emit(hsvToHex(e))}static ctorParameters=()=>[];static propDecorators={color:[{type:t,args:[{isSignal:!0,alias:`color`,required:!0}]}],colorChange:[{type:u,args:[`colorChange`]}],colorArea:[{type:h,args:[W,{isSignal:!0}]}]}},G=n([i({selector:`ids-color-panel`,imports:[W,Oe,Ae],template:`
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
                <span class="ids-color-panel-preview" aria-hidden="true" [style.color]="hexColor()"></span>
                <ids-text-input
                    class="ids-color-panel-code"
                    hideLabel
                    [label]="i18n().hexCode"
                    [value]="hexColor()"
                    (change)="onCodeChange($event)"
                />
            </div>
        </div>
    `,styles:[B]})],G)})))()}var K,q,J;function init_color_input$1(){return(init_color_input$1=e((()=>{c(),he(),_e(),b(),v(),init_color_input(),Te(),ae(),_(),ve(),T(),xe(),E(),j(),fe(),I(),init_color_conversion(),init_color_input_i18n(),init_color_panel$1(),K=`#FFFFFF`,q=`20rem`,J=class IdsColorInput{touch=g();value=s(``);label=f.required();hideLabel=f(!1,{transform:m});disabled=f(!1,{transform:m});required=f(!1,{transform:m});placeholder=f(``);invalid=f(!1,{transform:m});touched=f(!1,{transform:m});hexColor=r(()=>normalizeHex(this.value()));showError=r(()=>this.invalid()&&this.touched()&&!this.disabled());identifier=A(e=>`ids-color-input-${e}`);errorsId=r(()=>ge(this.identifier()));i18n=F(z);panelId=`ids-color-input-panel-${d(D).getNextIdNumber()}`;panelLabel=r(()=>`${this.i18n().chooseColor}: ${this.label()}`);colorWhenEmpty=K;viewportMargin=8;positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];side=o(`bottom`);fieldWidth=o(0);panelMinWidth=r(()=>`max(${q}, ${this.fieldWidth()}px)`);openState=o(!1);isOpen=r(()=>this.openState()&&!this.disabled());field=l.required(`field`);formField=l.required(S);overlayAnchor=r(()=>this.formField().frame());onFieldKeydown(e){[`Enter`,` `,`ArrowDown`].includes(e.key)&&(e.preventDefault(),this.openPanel())}togglePanel(){this.isOpen()?this.closePanel():this.openPanel()}openPanel(){this.fieldWidth.set(this.overlayAnchor().nativeElement.offsetWidth),this.openState.set(!0)}closePanel(){this.openState.set(!1),this.touch.emit()}onPanelKeydown(e){e.key===`Escape`&&(this.closePanel(),this.field().nativeElement.focus())}onPositionChange(e){this.side.set(Se(e.connectionPair))}static propDecorators={touch:[{type:u,args:[`touch`]}],value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:u,args:[`valueChange`]}],label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:t,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],required:[{type:t,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:t,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:t,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:t,args:[{isSignal:!0,alias:`touched`,required:!1}]}],field:[{type:h,args:[`field`,{isSignal:!0}]}],formField:[{type:h,args:[S,{isSignal:!0}]}]}},J=n([i({selector:`ids-color-input`,imports:[S,G,oe,Ee],hostDirectives:[{directive:N,inputs:[`id`]}],providers:[{provide:pe,useExisting:J}],template:`
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <input
                #field
                [value]="value()"
                (click)="togglePanel()"
                (keydown)="onFieldKeydown($event)"
                (blur)="touch.emit()"
                [disabled]="disabled()"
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
            <span idsSuffix aria-hidden="true" class="ids-color-input-swatch" [style.color]="hexColor()" (click)="togglePanel()"></span>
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
    `,styles:[ye,w,x,se,L]})],J)})))()}var Y,X,Z,Q,$;function init_color_input_stories(){return(init_color_input_stories=e((()=>{_(),P(),a(),re(),me(),ue(),de(),init_color_input$1(),Y=ne(),X={title:`Design System/Color Input`,component:J,tags:[`autodocs`],loaders:[async()=>({injector:(await Y).injector})],decorators:[p({imports:[O,C]})],argTypes:{value:{control:`text`},invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:`#2C96D3`,label:`Label`,hideLabel:!1,placeholder:`#RRGGBB`,disabled:!1,required:!1},render:(e,{loaded:t})=>{let n=o({color:String(e.value)}),r=k(n,t=>{be(t.color,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),M(t.color,{when:()=>!!e.disabled})},{injector:t.injector});return{props:{...e,colorForm:r},template:y(`ids-color-input`).withBinding(`formField`,`colorForm.color`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(y(`ids-error`).withContent(`@for (error of colorForm.color().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}}},Q={decorators:[p({imports:[le]})],parameters:{controls:{disable:!0},pseudo:ce(`.ids-field-control`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`,`active`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-color-input
                        [label]="state"
                        [value]="section.empty ? '' : '#2C96D3'"
                        placeholder="#RRGGBB"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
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
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ color: String(args.value) });
        const colorForm = form(
            model,
            (path) => {
                required(path.color, { message: 'Lorem ipsum dolor sit amet', when: () => !!args.required });
                disabled(path.color, { when: () => !!args.disabled });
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
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-color-input>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...Q.parameters?.docs?.source}}}})))()}init_color_input_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};