import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{Bt as t,Ci as n,Et as r,Ft as i,G as a,Kn as o,Oi as ee,Rt as te,St as ne,Ti as s,Tt as re,Ut as c,Vn as l,Y as ie,_t as ae,bt as u,c as d,dt as f,ht as p,i as m,jn as h,ki as g,mt as _,pt as oe,wt as se,yt as v}from"./iframe-aVeiFqNY.js";import{t as ce,u as le}from"./_overlay-module-chunk-CnWdhREi.js";import{a as ue,n as de,t as fe}from"./public-api-C4ENO0Ed.js";import{n as pe,t as y}from"./elem-builder-C1NrXFOM.js";import{n as me,t as b}from"./ids-focus-ring-BMqLYQeW.js";import{n as x,t as S}from"./overlay-anchor-host-MyIMxXUD.js";import{a as C,c as w,i as T,n as E,o as D,r as O,s as k,t as A}from"./ids-type-value-BSMwb19S.js";import{n as j,t as M}from"./identity-counter-CeS50bnA.js";import{_ as N,v as P,y as F}from"./ids-hideable-label-h7Ftj6DL.js";import{i as I,r as L}from"./ids-type-caption-zqDYBe8F.js";import{n as R,t as he}from"./ids-item-B9DXFcUr.js";import{n as ge,o as _e,r as ve,s as ye,t as be}from"./signals-F2PNnBQ8.js";import{n as xe,t as Se}from"./error-D4XB-8Bf.js";import{n as Ce,t as we}from"./ids-floating-layer-Dzg3fSYM.js";import{n as Te,t as Ee}from"./ids-type-body-BOMW1H3f.js";var z;function init_autocomplete(){return(init_autocomplete=e((()=>{z=`:host{display:block}.ids-autocomplete-panel{--ids-floating-layer-padding:var(--ids-space-xs);gap:var(--ids-space-2xs);max-block-size:16rem;scroll-padding-block:var(--ids-space-xs);flex-direction:column;display:flex;overflow-y:auto}`})))()}var B;function init_option(){return(init_option=e((()=>{B=`:host{--ids-item-color:var(--ids-color-text);display:block}.ids-option{height:1.75rem;padding:0 var(--ids-space-md);white-space:nowrap}`})))()}var V;function init_option_parent(){return(init_option_parent=e((()=>{v(),V=new h(`IdsOptionParent`)})))()}var H;function init_option$1(){return(init_option$1=e((()=>{s(),Te(),R(),me(),init_option(),v(),j(),init_option_parent(),H=class IdsOption{value=u.required();disabled=u(!1,{transform:p});optionId=`ids-option-${l(M).getNextIdNumber()}`;parent=l(V);host=l(te);active=r(()=>this.parent.activeOption()===this);constructor(){_(()=>{this.active()&&this.host.nativeElement.scrollIntoView({block:`nearest`})})}select(){this.disabled()||this.parent.selectOption(this)}static ctorParameters=()=>[];static propDecorators={value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!0}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}]}},H=n([i({selector:`ids-option`,host:{"(click)":`select()`},template:`
        <div
            role="option"
            class="ids-option ids-item ids-focus-ring ids-type-body"
            [attr.aria-selected]="active()"
            [id]="optionId"
            [attr.aria-disabled]="disabled() ? 'true' : null"
        >
            <ng-content />
        </div>
    `,styles:[Ee,he,b,B]})],H)})))()}var U;function init_autocomplete$1(){return(init_autocomplete$1=e((()=>{s(),T(),E(),Ce(),init_autocomplete(),le(),v(),D(),w(),I(),j(),P(),x(),init_option$1(),init_option_parent(),U=class IdsAutocomplete{touch=se();value=ne(``);label=u.required();hideLabel=u(!1,{transform:p});disabled=u(!1,{transform:p});required=u(!1,{transform:p});placeholder=u(``);invalid=u(!1,{transform:p});touched=u(!1,{transform:p});showError=r(()=>this.invalid()&&this.touched()&&!this.disabled());identifier=F(e=>`ids-autocomplete-${e}`);errorsId=r(()=>k(this.identifier()));panelId=`ids-autocomplete-panel-${l(M).getNextIdNumber()}`;viewportMargin={top:8,bottom:8};positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];side=o(`bottom`);panelMinWidth=o(0);options=ae(H,{descendants:!0});openState=o(!1);isOpen=r(()=>this.openState()&&this.options().length>0&&!this.disabled());activeState=o(null);activeOption=r(()=>{let e=this.activeState();return e&&this.isOpen()&&this.enabledOptions().includes(e)?e:null});enabledOptions=r(()=>this.options().filter(e=>!e.disabled()));formField=re.required(C);overlayAnchor=r(()=>this.formField().frame());selectOption(e){this.value.set(e.value()),this.close()}open(){this.isOpen()||(this.panelMinWidth.set(this.overlayAnchor().nativeElement.getBoundingClientRect().width),this.openState.set(!0))}close(){this.openState.set(!1),this.activeState.set(null)}onInput(e){this.value.set(e.target.value),this.activeState.set(null),this.open()}onBlur(){this.close(),this.touch.emit()}onKeydown(e){switch(e.key){case`ArrowDown`:e.altKey?this.open():this.moveActive(1);break;case`ArrowUp`:e.altKey?this.close():this.moveActive(-1);break;case`Enter`:this.chooseActive(e);return;case`Escape`:this.isOpen()?this.close():this.value.set(``);break;case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:this.activeState.set(null);return;default:return}e.preventDefault()}moveActive(e){this.open();let t=this.enabledOptions();if(t.length===0)return;let n=this.activeOption()?t.indexOf(this.activeOption()):-1,r=n===-1?e===1?0:t.length-1:(n+e+t.length)%t.length;this.activeState.set(t[r])}chooseActive(e){let t=this.activeOption();t&&(e.preventDefault(),this.selectOption(t))}onPositionChange(e){this.side.set(L(e.connectionPair))}static propDecorators={touch:[{type:c,args:[`touch`]}],value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:c,args:[`valueChange`]}],label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:t,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],required:[{type:t,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:t,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:t,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:t,args:[{isSignal:!0,alias:`touched`,required:!1}]}],options:[{type:f,args:[H,{descendants:!0,isSignal:!0}]}],formField:[{type:oe,args:[C,{isSignal:!0}]}]}},U=n([i({selector:`ids-autocomplete`,imports:[C,ce],hostDirectives:[{directive:N,inputs:[`id`]}],providers:[{provide:S,useExisting:U},{provide:V,useExisting:U}],template:`
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
            <input
                [value]="value()"
                (input)="onInput($event)"
                (click)="open()"
                (keydown)="onKeydown($event)"
                (blur)="onBlur()"
                [disabled]="disabled()"
                [required]="required()"
                [placeholder]="placeholder()"
                role="combobox"
                aria-autocomplete="list"
                [attr.aria-expanded]="isOpen()"
                [attr.aria-controls]="isOpen() ? panelId : null"
                [attr.aria-activedescendant]="activeOption()?.optionId ?? null"
                [attr.aria-invalid]="showError() ? 'true' : null"
                [attr.aria-describedby]="showError() ? errorsId() : null"
                type="text"
                autocomplete="off"
                class="ids-field-control ids-type-value"
                [id]="identifier()"
            />
            <ng-content select="[idsSuffix]" ngProjectAs="[idsSuffix]" />
            <ng-content select="ids-error" ngProjectAs="ids-error" />
        </ids-form-field>

        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="overlayAnchor()"
            [cdkConnectedOverlayOpen]="isOpen()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayViewportMargin]="viewportMargin"
            (positionChange)="onPositionChange($event)"
        >
            <div
                role="listbox"
                [style.--ids-floating-layer-min-inline-size]="panelMinWidth() + 'px'"
                tabindex="-1"
                (mousedown)="$event.preventDefault()"
                class="ids-floating-layer ids-autocomplete-panel"
                animate.enter="ids-floating-layer-enter"
                animate.leave="ids-floating-layer-leave"
                [id]="panelId"
                [attr.aria-label]="label()"
                [attr.data-side]="side()"
            >
                <ng-content />
            </div>
        </ng-template>
    `,styles:[O,A,we,z]})],U)})))()}var W,G,K,q,J,Y,X,Z,Q,$;function init_autocomplete_stories(){return(init_autocomplete_stories=e((()=>{ee(),v(),ve(),a(),m(),xe(),fe(),pe(),init_autocomplete$1(),init_option$1(),g(),{expect:W,screen:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J=ie(),Y=[`Aldoria`,`Brennhal`,`Duskmere`,`Elvanor`,`Kharzun`,`Morvath`,`Ostravel`,`Quillon`,`Tarnwick`,`Velmora`,`Zephyrine`],X={title:`Design System/Autocomplete`,component:U,subcomponents:{IdsOption:H},tags:[`autodocs`],loaders:[async()=>({injector:(await J).injector})],decorators:[d({imports:[be,H,Se]})],argTypes:{invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:``,label:`Label`,hideLabel:!1,placeholder:`Dolor sit amet`,disabled:!1,required:!1},render:(e,{loaded:t})=>{let n=o({name:String(e.value)}),i=ye(n,t=>{_e(t.name,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),ge(t.name,{when:()=>!!e.disabled})},{injector:t.injector}),a=r(()=>{let e=i.name().value().toLowerCase();return Y.filter(t=>t.toLowerCase().includes(e))});return{props:{...e,nameForm:i,filteredNames:a},template:y(`ids-autocomplete`).withBinding(`formField`,`nameForm.name`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(`@for (name of filteredNames(); track name) {
    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>
}`,y(`ids-error`).withContent(`@for (error of nameForm.name().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}},beforeEach:()=>async()=>{await K.keyboard(`{Escape}`),await q(()=>W(G.queryByRole(`listbox`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Label`})),await t.keyboard(`{ArrowDown}`)}},Q={decorators:[d({imports:[de]})],parameters:{controls:{disable:!0},pseudo:ue(`input`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-autocomplete
                        [label]="state"
                        [value]="section.empty ? '' : 'Lorem ipsum'"
                        placeholder="Dolor sit amet"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-autocomplete>
                </ng-template>
            </sb-state-matrix>
        `})},$=[`Default`,`States`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        value: '',
        label: 'Label',
        hideLabel: false,
        placeholder: 'Dolor sit amet',
        disabled: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ name: String(args.value) });
        const nameForm = form(
            model,
            (path) => {
                required(path.name, { message: 'Lorem ipsum dolor sit amet', when: () => !!args.required });
                disabled(path.name, { when: () => !!args.disabled });
            },
            { injector: loaded['injector'] as Injector },
        );
        const filteredNames = computed(() => {
            const query = nameForm.name().value().toLowerCase();
            return names.filter((name) => name.toLowerCase().includes(query));
        });

        return {
            props: { ...args, nameForm, filteredNames },
            // \`disabled\` and \`required\` come from the form, so they are not bound on the element.
            template: elem('ids-autocomplete')
                .withBinding('formField', 'nameForm.name')
                .withOutput('valueChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('placeholder', args.placeholder, '')
                .withContent(
                    \`@for (name of filteredNames(); track name) {\\n    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>\\n}\`,
                    elem('ids-error').withContent('@for (error of nameForm.name().errors(); track error.kind) {\\n    {{ error.message }}\\n}'),
                )
                .build(),
        };
    },
    beforeEach: () => async () => {
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('combobox', { name: 'Label' }));
        await userEvent.keyboard('{ArrowDown}');
    },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('input'),
    },
    render: () => ({
        props: {
            sections: [
                { name: 'valid', invalid: false, disabled: false },
                { name: 'empty', invalid: false, disabled: false, empty: true },
                { name: 'invalid', invalid: true, disabled: false },
                { name: 'disabled', invalid: false, disabled: true },
            ],
            states: ['rest', 'hover', 'focus'],
        },
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-autocomplete
                        [label]="state"
                        [value]="section.empty ? '' : 'Lorem ipsum'"
                        placeholder="Dolor sit amet"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-autocomplete>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...Q.parameters?.docs?.source}}}})))()}init_autocomplete_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};