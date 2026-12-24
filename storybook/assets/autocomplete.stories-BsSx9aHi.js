import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{n as t,t as n}from"./runtime-BZO5xJfA.js";import{C as r,P as i,R as a,S as ee,V as o,bn as s,c as te,en as ne,f as c,fr as l,g as u,h as d,i as re,l as ie,mn as f,or as p,q as m,u as h,x as ae,y as g}from"./core-ghoMrQs2.js";import{_,a as v,t as oe}from"./dist-DBxFy0XI.js";import{d as se,n as ce,r as le,t as ue}from"./ids-floating-layer-D2ix_H5V.js";import{r as de}from"./_browser-chunk-n4b9Xjcx.js";import{a as fe,n as pe,t as me}from"./public-api-ClBV8a6f.js";import{n as he,t as y}from"./elem-builder-C1NrXFOM.js";import{n as ge,t as b}from"./ids-focus-ring-B4YYEYAm.js";import{i as x,r as S}from"./tooltip-CFm4-2dQ.js";import{a as C,c as w,i as T,l as E,n as D,o as O,r as k,s as A,t as j,u as M}from"./ids-type-value-Dx0Keqee.js";import{n as N,t as P}from"./identity-counter-C5Y7y5Ge.js";import{a as F,d as I,f as L,g as _e,h as ve,m as R,o as ye,s as be,u as xe}from"./ids-hideable-label-1HWJcruU.js";import{i as Se,r as Ce}from"./ids-type-caption-zqDYBe8F.js";import{n as we,t as Te}from"./ids-item-BcJ3Y98e.js";import{n as Ee,t as De}from"./ids-type-body-BOMW1H3f.js";var z;function init_autocomplete(){return(init_autocomplete=e((()=>{z=`:host{display:block}.ids-autocomplete-panel{--ids-floating-layer-padding:var(--ids-space-xs);gap:var(--ids-space-2xs);max-block-size:16rem;scroll-padding-block:var(--ids-space-xs);flex-direction:column;display:flex;overflow-y:auto}`})))()}var B;function init_option(){return(init_option=e((()=>{B=`:host{--ids-item-color:var(--ids-color-text);display:block}.ids-option{height:1.75rem;padding:0 var(--ids-space-md);white-space:nowrap}`})))()}var V;function init_option_parent(){return(init_option_parent=e((()=>{d(),V=new ne(`IdsOptionParent`)})))()}var H;function init_option$1(){return(init_option$1=e((()=>{l(),Ee(),we(),ge(),init_option(),d(),N(),init_option_parent(),H=class IdsOption{value=u.required();disabled=u(!1,{transform:h});optionId=`ids-option-${f(P).getNextIdNumber()}`;parent=f(V);host=f(a);active=r(()=>this.parent.activeOption()===this);constructor(){ie(()=>{this.active()&&this.host.nativeElement.scrollIntoView({block:`nearest`})})}select(){this.disabled()||this.parent.selectOption(this)}static ctorParameters=()=>[];static propDecorators={value:[{type:o,args:[{isSignal:!0,alias:`value`,required:!0}]}],disabled:[{type:o,args:[{isSignal:!0,alias:`disabled`,required:!1}]}]}},H=p([i({selector:`ids-option`,host:{"(click)":`select()`},template:`
        <div
            role="option"
            class="ids-option ids-item ids-focus-ring ids-type-body"
            [attr.aria-selected]="active()"
            [id]="optionId"
            [attr.aria-disabled]="disabled() ? 'true' : null"
        >
            <ng-content />
        </div>
    `,styles:[De,Te,b,B]})],H)})))()}var U;function init_autocomplete$1(){return(init_autocomplete$1=e((()=>{l(),T(),D(),ce(),init_autocomplete(),se(),d(),O(),M(),Se(),N(),ve(),x(),init_option$1(),init_option_parent(),U=class IdsAutocomplete{touch=ae();value=g(``);label=u.required();hideLabel=u(!1,{transform:h});disabled=u(!1,{transform:h});readonly=u(!1,{transform:h});required=u(!1,{transform:h});placeholder=u(``);invalid=u(!1,{transform:h});touched=u(!1,{transform:h});showError=r(()=>this.invalid()&&this.touched()&&!this.disabled()&&!this.readonly());identifier=_e(e=>`ids-autocomplete-${e}`);errorsId=r(()=>E(this.identifier()));panelId=`ids-autocomplete-panel-${f(P).getNextIdNumber()}`;viewportMargin={top:8,bottom:8};positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];side=s(`bottom`);panelMinWidth=s(0);options=c(H,{descendants:!0});openState=s(!1);isOpen=r(()=>this.openState()&&this.options().length>0&&!this.disabled()&&!this.readonly());activeState=s(null);activeOption=r(()=>{let e=this.activeState();return e&&this.isOpen()&&this.enabledOptions().includes(e)?e:null});enabledOptions=r(()=>this.options().filter(e=>!e.disabled()));formField=ee.required(C);overlayAnchor=r(()=>this.formField().frame());selectOption(e){this.value.set(e.value()),this.close()}open(){this.isOpen()||(this.panelMinWidth.set(this.overlayAnchor().nativeElement.getBoundingClientRect().width),this.openState.set(!0))}close(){this.openState.set(!1),this.activeState.set(null)}onInput(e){this.value.set(e.target.value),this.activeState.set(null),this.open()}onBlur(){this.close(),this.touch.emit()}onKeydown(e){if(!this.readonly()){switch(e.key){case`ArrowDown`:e.altKey?this.open():this.moveActive(1);break;case`ArrowUp`:e.altKey?this.close():this.moveActive(-1);break;case`Enter`:this.chooseActive(e);return;case`Escape`:this.isOpen()?this.close():this.value.set(``);break;case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:this.activeState.set(null);return;default:return}e.preventDefault()}}moveActive(e){this.open();let t=this.enabledOptions();if(t.length===0)return;let n=this.activeOption()?t.indexOf(this.activeOption()):-1,r=n===-1?e===1?0:t.length-1:(n+e+t.length)%t.length;this.activeState.set(t[r])}chooseActive(e){let t=this.activeOption();t&&(e.preventDefault(),this.selectOption(t))}onPositionChange(e){this.side.set(Ce(e.connectionPair))}static propDecorators={touch:[{type:m,args:[`touch`]}],value:[{type:o,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:m,args:[`valueChange`]}],label:[{type:o,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:o,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:o,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],readonly:[{type:o,args:[{isSignal:!0,alias:`readonly`,required:!1}]}],required:[{type:o,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:o,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:o,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:o,args:[{isSignal:!0,alias:`touched`,required:!1}]}],options:[{type:re,args:[H,{descendants:!0,isSignal:!0}]}],formField:[{type:te,args:[C,{isSignal:!0}]}]}},U=p([i({selector:`ids-autocomplete`,imports:[C,le],hostDirectives:[{directive:R,inputs:[`id`]}],providers:[{provide:S,useExisting:U},{provide:V,useExisting:U}],template:`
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
    `,styles:[k,j,ue,z]})],U)})))()}var W,G,K,q,J,Y,X,Z,Q,$;function init_autocomplete_stories(){return(init_autocomplete_stories=e((()=>{n(),d(),be(),_(),oe(),w(),me(),he(),init_autocomplete$1(),init_option$1(),t(),{expect:W,screen:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J=de(),Y=[`Aldoria`,`Brennhal`,`Duskmere`,`Elvanor`,`Kharzun`,`Morvath`,`Ostravel`,`Quillon`,`Tarnwick`,`Velmora`,`Zephyrine`],X={title:`Design System/Autocomplete`,component:U,subcomponents:{IdsOption:H},tags:[`autodocs`,`archetype:field`],loaders:[async()=>({injector:(await J).injector})],decorators:[v({imports:[F,H,A]})],argTypes:{invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:``,label:`Label`,hideLabel:!1,placeholder:`Dolor sit amet`,disabled:!1,readonly:!1,required:!1},render:(e,{loaded:t})=>{let n=s({name:String(e.value)}),i=L(n,t=>{I(t.name,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),ye(t.name,{when:()=>!!e.disabled}),xe(t.name,{when:()=>!!e.readonly})},{injector:t.injector}),a=r(()=>{let e=i.name().value().toLowerCase();return Y.filter(t=>t.toLowerCase().includes(e))});return{props:{...e,nameForm:i,filteredNames:a},template:y(`ids-autocomplete`).withBinding(`formField`,`nameForm.name`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(`@for (name of filteredNames(); track name) {
    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>
}`,y(`ids-error`).withContent(`@for (error of nameForm.name().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}},beforeEach:()=>async()=>{await K.keyboard(`{Escape}`),await q(()=>W(G.queryByRole(`listbox`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Label`})),await t.keyboard(`{ArrowDown}`)}},Q={decorators:[v({imports:[pe]})],parameters:{controls:{disable:!0},pseudo:fe(`input`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`read-only`,invalid:!1,disabled:!1,readonly:!0},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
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