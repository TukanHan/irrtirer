import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{Bt as t,Ci as n,Et as r,Ft as i,G as a,Kn as o,Oi as ee,Rt as s,St as te,Ti as c,Tt as ne,Ut as l,Vn as u,Y as re,_t as ie,bt as d,c as f,dt as p,ht as m,i as h,jn as g,ki as _,mt as v,pt as ae,wt as oe,yt as y}from"./iframe-BAVatGW7.js";import{d as se,n as ce,r as le,t as ue}from"./ids-floating-layer-bbKxMql-.js";import{a as de,n as fe,t as pe}from"./public-api-Cyx-C3CV.js";import{n as me,t as b}from"./elem-builder-C1NrXFOM.js";import{n as x,t as S}from"./ids-focus-ring-BMqLYQeW.js";import{i as C,r as w}from"./tooltip-yjI9FKxx.js";import{a as T,c as E,i as D,l as O,n as k,o as A,r as j,s as M,t as N,u as P}from"./ids-type-value-BH8wu1w2.js";import{n as F,t as I}from"./identity-counter-B3R4f0SN.js";import{a as L,d as R,h as he,m as ge,o as _e,p as ve,s as ye,u as be}from"./ids-hideable-label-D-2W6RUI.js";import{i as xe,r as Se}from"./ids-type-caption-zqDYBe8F.js";import{n as Ce,t as we}from"./ids-item-B9DXFcUr.js";import{n as Te,t as Ee}from"./ids-type-body-BOMW1H3f.js";var z;function init_autocomplete(){return(init_autocomplete=e((()=>{z=`:host{display:block}.ids-autocomplete-panel{--ids-floating-layer-padding:var(--ids-space-xs);gap:var(--ids-space-2xs);max-block-size:16rem;scroll-padding-block:var(--ids-space-xs);flex-direction:column;display:flex;overflow-y:auto}`})))()}var B;function init_option(){return(init_option=e((()=>{B=`:host{--ids-item-color:var(--ids-color-text);display:block}.ids-option{height:1.75rem;padding:0 var(--ids-space-md);white-space:nowrap}`})))()}var V;function init_option_parent(){return(init_option_parent=e((()=>{y(),V=new g(`IdsOptionParent`)})))()}var H;function init_option$1(){return(init_option$1=e((()=>{c(),Te(),Ce(),x(),init_option(),y(),F(),init_option_parent(),H=class IdsOption{value=d.required();disabled=d(!1,{transform:m});optionId=`ids-option-${u(I).getNextIdNumber()}`;parent=u(V);host=u(s);active=r(()=>this.parent.activeOption()===this);constructor(){v(()=>{this.active()&&this.host.nativeElement.scrollIntoView({block:`nearest`})})}select(){this.disabled()||this.parent.selectOption(this)}static ctorParameters=()=>[];static propDecorators={value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!0}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}]}},H=n([i({selector:`ids-option`,host:{"(click)":`select()`},template:`
        <div
            role="option"
            class="ids-option ids-item ids-focus-ring ids-type-body"
            [attr.aria-selected]="active()"
            [id]="optionId"
            [attr.aria-disabled]="disabled() ? 'true' : null"
        >
            <ng-content />
        </div>
    `,styles:[Ee,we,S,B]})],H)})))()}var U;function init_autocomplete$1(){return(init_autocomplete$1=e((()=>{c(),D(),k(),ce(),init_autocomplete(),se(),y(),A(),P(),xe(),F(),ge(),C(),init_option$1(),init_option_parent(),U=class IdsAutocomplete{touch=oe();value=te(``);label=d.required();hideLabel=d(!1,{transform:m});disabled=d(!1,{transform:m});required=d(!1,{transform:m});placeholder=d(``);invalid=d(!1,{transform:m});touched=d(!1,{transform:m});showError=r(()=>this.invalid()&&this.touched()&&!this.disabled());identifier=he(e=>`ids-autocomplete-${e}`);errorsId=r(()=>O(this.identifier()));panelId=`ids-autocomplete-panel-${u(I).getNextIdNumber()}`;viewportMargin={top:8,bottom:8};positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];side=o(`bottom`);panelMinWidth=o(0);options=ie(H,{descendants:!0});openState=o(!1);isOpen=r(()=>this.openState()&&this.options().length>0&&!this.disabled());activeState=o(null);activeOption=r(()=>{let e=this.activeState();return e&&this.isOpen()&&this.enabledOptions().includes(e)?e:null});enabledOptions=r(()=>this.options().filter(e=>!e.disabled()));formField=ne.required(T);overlayAnchor=r(()=>this.formField().frame());selectOption(e){this.value.set(e.value()),this.close()}open(){this.isOpen()||(this.panelMinWidth.set(this.overlayAnchor().nativeElement.getBoundingClientRect().width),this.openState.set(!0))}close(){this.openState.set(!1),this.activeState.set(null)}onInput(e){this.value.set(e.target.value),this.activeState.set(null),this.open()}onBlur(){this.close(),this.touch.emit()}onKeydown(e){switch(e.key){case`ArrowDown`:e.altKey?this.open():this.moveActive(1);break;case`ArrowUp`:e.altKey?this.close():this.moveActive(-1);break;case`Enter`:this.chooseActive(e);return;case`Escape`:this.isOpen()?this.close():this.value.set(``);break;case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:this.activeState.set(null);return;default:return}e.preventDefault()}moveActive(e){this.open();let t=this.enabledOptions();if(t.length===0)return;let n=this.activeOption()?t.indexOf(this.activeOption()):-1,r=n===-1?e===1?0:t.length-1:(n+e+t.length)%t.length;this.activeState.set(t[r])}chooseActive(e){let t=this.activeOption();t&&(e.preventDefault(),this.selectOption(t))}onPositionChange(e){this.side.set(Se(e.connectionPair))}static propDecorators={touch:[{type:l,args:[`touch`]}],value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:l,args:[`valueChange`]}],label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:t,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],required:[{type:t,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:t,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:t,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:t,args:[{isSignal:!0,alias:`touched`,required:!1}]}],options:[{type:p,args:[H,{descendants:!0,isSignal:!0}]}],formField:[{type:ae,args:[T,{isSignal:!0}]}]}},U=n([i({selector:`ids-autocomplete`,imports:[T,le],hostDirectives:[{directive:ve,inputs:[`id`]}],providers:[{provide:w,useExisting:U},{provide:V,useExisting:U}],template:`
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
    `,styles:[j,N,ue,z]})],U)})))()}var W,G,K,q,J,Y,X,Z,Q,$;function init_autocomplete_stories(){return(init_autocomplete_stories=e((()=>{ee(),y(),ye(),a(),h(),E(),pe(),me(),init_autocomplete$1(),init_option$1(),_(),{expect:W,screen:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J=re(),Y=[`Aldoria`,`Brennhal`,`Duskmere`,`Elvanor`,`Kharzun`,`Morvath`,`Ostravel`,`Quillon`,`Tarnwick`,`Velmora`,`Zephyrine`],X={title:`Design System/Autocomplete`,component:U,subcomponents:{IdsOption:H},tags:[`autodocs`],loaders:[async()=>({injector:(await J).injector})],decorators:[f({imports:[L,H,M]})],argTypes:{invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:``,label:`Label`,hideLabel:!1,placeholder:`Dolor sit amet`,disabled:!1,required:!1},render:(e,{loaded:t})=>{let n=o({name:String(e.value)}),i=R(n,t=>{be(t.name,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),_e(t.name,{when:()=>!!e.disabled})},{injector:t.injector}),a=r(()=>{let e=i.name().value().toLowerCase();return Y.filter(t=>t.toLowerCase().includes(e))});return{props:{...e,nameForm:i,filteredNames:a},template:b(`ids-autocomplete`).withBinding(`formField`,`nameForm.name`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(`@for (name of filteredNames(); track name) {
    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>
}`,b(`ids-error`).withContent(`@for (error of nameForm.name().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}},beforeEach:()=>async()=>{await K.keyboard(`{Escape}`),await q(()=>W(G.queryByRole(`listbox`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Label`})),await t.keyboard(`{ArrowDown}`)}},Q={decorators:[f({imports:[fe]})],parameters:{controls:{disable:!0},pseudo:de(`input`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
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