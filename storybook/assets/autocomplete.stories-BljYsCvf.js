import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{n as t,t as n}from"./runtime-BZO5xJfA.js";import{C as r,D as i,P as a,R as ee,S as te,V as o,bn as s,c as ne,en as re,f as c,fr as l,g as u,h as d,i as ie,l as ae,mn as f,or as p,q as m,u as h,x as oe,y as g}from"./core-ghoMrQs2.js";import{_,a as v,t as se}from"./dist-DBxFy0XI.js";import{d as ce,n as le,r as ue,t as de}from"./ids-floating-layer-D2ix_H5V.js";import{r as fe}from"./_browser-chunk-n4b9Xjcx.js";import{a as pe,n as me,t as he}from"./public-api-ClBV8a6f.js";import{n as ge,t as y}from"./elem-builder-C1NrXFOM.js";import{n as b,t as x}from"./ids-focus-ring-B4YYEYAm.js";import{i as S,r as C}from"./tooltip-CFm4-2dQ.js";import{a as w,c as T,i as E,l as D,n as O,o as k,r as A,s as j,t as M,u as N}from"./ids-type-value-Bumgritd.js";import{n as P,t as F}from"./identity-counter-C5Y7y5Ge.js";import{a as I,d as L,f as _e,g as ve,h as ye,m as R,o as be,s as xe,u as Se}from"./ids-hideable-label-B_UaghHZ.js";import{i as Ce,r as we}from"./ids-type-caption-zqDYBe8F.js";import{n as Te,t as Ee}from"./ids-item-BcJ3Y98e.js";import{n as De,t as Oe}from"./ids-type-body-BOMW1H3f.js";var z;function init_autocomplete(){return(init_autocomplete=e((()=>{z=`:host{display:block}.ids-autocomplete-panel{--ids-floating-layer-padding:var(--ids-space-xs);gap:var(--ids-space-2xs);max-block-size:16rem;scroll-padding-block:var(--ids-space-xs);flex-direction:column;display:flex;overflow-y:auto}`})))()}var B;function init_option(){return(init_option=e((()=>{B=`:host{--ids-item-color:var(--ids-color-text);display:block}.ids-option{height:1.75rem;padding:0 var(--ids-space-md);white-space:nowrap}`})))()}var V;function init_option_parent(){return(init_option_parent=e((()=>{d(),V=new re(`IdsOptionParent`)})))()}var H;function init_option$1(){return(init_option$1=e((()=>{l(),De(),Te(),b(),init_option(),d(),P(),init_option_parent(),H=class IdsOption{value=u.required();disabled=u(!1,{transform:h});optionId=`ids-option-${f(F).getNextIdNumber()}`;parent=f(V);host=f(ee);active=r(()=>this.parent.activeOption()===this);constructor(){ae(()=>{this.active()&&this.host.nativeElement.scrollIntoView({block:`nearest`})})}select(){this.disabled()||this.parent.selectOption(this)}static ctorParameters=()=>[];static propDecorators={value:[{type:o,args:[{isSignal:!0,alias:`value`,required:!0}]}],disabled:[{type:o,args:[{isSignal:!0,alias:`disabled`,required:!1}]}]}},H=p([a({selector:`ids-option`,host:{"(click)":`select()`},template:`
        <div
            role="option"
            class="ids-option ids-item ids-focus-ring ids-type-body"
            [attr.aria-selected]="active()"
            [id]="optionId"
            [attr.aria-disabled]="disabled() ? 'true' : null"
        >
            <ng-content />
        </div>
    `,styles:[Oe,Ee,x,B]})],H)})))()}var U;function init_autocomplete$1(){return(init_autocomplete$1=e((()=>{l(),E(),O(),le(),init_autocomplete(),ce(),d(),k(),N(),Ce(),P(),ye(),S(),init_option$1(),init_option_parent(),U=class IdsAutocomplete{touch=oe();value=g(``);label=u.required();hideLabel=u(!1,{transform:h});disabled=u(!1,{transform:h});readonly=u(!1,{transform:h});required=u(!1,{transform:h});placeholder=u(``);invalid=u(!1,{transform:h});touched=u(!1,{transform:h});editable=r(()=>!this.disabled()&&!this.readonly());showError=r(()=>this.invalid()&&this.touched()&&this.editable());identifier=ve(e=>`ids-autocomplete-${e}`);errorsId=r(()=>D(this.identifier()));panelId=`ids-autocomplete-panel-${f(F).getNextIdNumber()}`;viewportMargin={top:8,bottom:8};positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];side=s(`bottom`);panelMinWidth=s(0);options=c(H,{descendants:!0});openState=i({source:this.editable,computation:()=>!1});isOpen=r(()=>this.openState()&&this.options().length>0&&this.editable());activeState=i({source:this.isOpen,computation:()=>null});activeOption=r(()=>{let e=this.activeState();return e&&this.enabledOptions().includes(e)?e:null});enabledOptions=r(()=>this.options().filter(e=>!e.disabled()));formField=te.required(w);overlayAnchor=r(()=>this.formField().frame());selectOption(e){this.value.set(e.value()),this.close()}open(){this.isOpen()||(this.panelMinWidth.set(this.overlayAnchor().nativeElement.getBoundingClientRect().width),this.openState.set(!0))}close(){this.openState.set(!1)}onInput(e){this.value.set(e.target.value),this.activeState.set(null),this.open()}onBlur(){this.close(),this.touch.emit()}onKeydown(e){if(!this.readonly()){switch(e.key){case`ArrowDown`:e.altKey?this.open():this.moveActive(1);break;case`ArrowUp`:e.altKey?this.close():this.moveActive(-1);break;case`Enter`:this.chooseActive(e);return;case`Escape`:this.isOpen()?this.close():this.value.set(``);break;case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:this.activeState.set(null);return;default:return}e.preventDefault()}}moveActive(e){this.open();let t=this.enabledOptions();if(t.length===0)return;let n=this.activeOption()?t.indexOf(this.activeOption()):-1,r=n===-1?e===1?0:t.length-1:(n+e+t.length)%t.length;this.activeState.set(t[r])}chooseActive(e){let t=this.activeOption();t&&(e.preventDefault(),this.selectOption(t))}onPositionChange(e){this.side.set(we(e.connectionPair))}static propDecorators={touch:[{type:m,args:[`touch`]}],value:[{type:o,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:m,args:[`valueChange`]}],label:[{type:o,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:o,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:o,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],readonly:[{type:o,args:[{isSignal:!0,alias:`readonly`,required:!1}]}],required:[{type:o,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:o,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:o,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:o,args:[{isSignal:!0,alias:`touched`,required:!1}]}],options:[{type:ie,args:[H,{descendants:!0,isSignal:!0}]}],formField:[{type:ne,args:[w,{isSignal:!0}]}]}},U=p([a({selector:`ids-autocomplete`,imports:[w,ue],hostDirectives:[{directive:R,inputs:[`id`]}],providers:[{provide:C,useExisting:U},{provide:V,useExisting:U}],template:`
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
            <input
                [value]="value()"
                (input)="onInput($event)"
                (click)="open()"
                (keydown)="onKeydown($event)"
                (blur)="onBlur()"
                [disabled]="disabled()"
                [readonly]="readonly()"
                [attr.aria-readonly]="readonly() ? 'true' : null"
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
    `,styles:[A,M,de,z]})],U)})))()}var W,G,K,q,J,Y,X,Z,Q,$;function init_autocomplete_stories(){return(init_autocomplete_stories=e((()=>{n(),d(),xe(),_(),se(),T(),he(),ge(),init_autocomplete$1(),init_option$1(),t(),{expect:W,screen:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J=fe(),Y=[`Aldoria`,`Brennhal`,`Duskmere`,`Elvanor`,`Kharzun`,`Morvath`,`Ostravel`,`Quillon`,`Tarnwick`,`Velmora`,`Zephyrine`],X={title:`Design System/Autocomplete`,component:U,subcomponents:{IdsOption:H},tags:[`autodocs`,`archetype:field`],loaders:[async()=>({injector:(await J).injector})],decorators:[v({imports:[I,H,j]})],argTypes:{invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:``,label:`Label`,hideLabel:!1,placeholder:`Dolor sit amet`,disabled:!1,readonly:!1,required:!1},render:(e,{loaded:t})=>{let n=s({name:String(e.value)}),i=_e(n,t=>{L(t.name,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),be(t.name,{when:()=>!!e.disabled}),Se(t.name,{when:()=>!!e.readonly})},{injector:t.injector}),a=r(()=>{let e=i.name().value().toLowerCase();return Y.filter(t=>t.toLowerCase().includes(e))});return{props:{...e,nameForm:i,filteredNames:a},template:y(`ids-autocomplete`).withBinding(`formField`,`nameForm.name`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(`@for (name of filteredNames(); track name) {
    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>
}`,y(`ids-error`).withContent(`@for (error of nameForm.name().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}},beforeEach:()=>async()=>{await K.keyboard(`{Escape}`),await q(()=>W(G.queryByRole(`listbox`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Label`})),await t.keyboard(`{ArrowDown}`)}},Q={decorators:[v({imports:[me]})],parameters:{controls:{disable:!0},pseudo:pe(`input`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`read-only`,invalid:!1,disabled:!1,readonly:!0},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-autocomplete
                        [label]="state"
                        [value]="section.empty ? '' : 'Lorem ipsum'"
                        placeholder="Dolor sit amet"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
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
        readonly: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ name: String(args.value) });
        const nameForm = form(
            model,
            (path) => {
                required(path.name, { message: 'Lorem ipsum dolor sit amet', when: () => !!args.required });
                disabled(path.name, { when: () => !!args.disabled });
                readonly(path.name, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );
        const filteredNames = computed(() => {
            const query = nameForm.name().value().toLowerCase();
            return names.filter((name) => name.toLowerCase().includes(query));
        });

        return {
            props: { ...args, nameForm, filteredNames },
            // \`disabled\`, \`readonly\` and \`required\` come from the form, so they are not bound on the element.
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
                { name: 'read-only', invalid: false, disabled: false, readonly: true },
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
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-autocomplete>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...Q.parameters?.docs?.source}}}})))()}init_autocomplete_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};