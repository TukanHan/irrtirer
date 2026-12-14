import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{C as t,En as n,F as r,H as i,J as a,S as o,_ as s,an as ee,b as te,bn as c,c as l,f as ne,fr as u,g as d,i as re,l as ie,u as f,vr as p,w as m,z as ae}from"./core-Bscrxche.js";import{t as oe,u as h}from"./_overlay-module-chunk-BHCC2okA.js";import{d as g,h as se,n as ce,o as _}from"./iframe-B0aTFKH9.js";import{a as le,n as ue,t as de}from"./public-api-BYfcJKI7.js";import{n as fe,t as v}from"./elem-builder-Cho_rnz6.js";import{n as pe,t as me}from"./ids-focus-ring-9GBqjdFJ.js";import{n as y,t as b}from"./overlay-anchor-host-D5duq30l.js";import{a as x,c as S,i as C,n as w,o as T,r as E,s as D,t as O}from"./ids-type-value-S4W04Y-I.js";import{n as k,t as A}from"./identity-counter-D67_946J.js";import{_ as j,v as M,y as N}from"./ids-hideable-label-Bwb0o6f9.js";import{a as P,n as F,o as I,t as L}from"./ids-floating-layer-DTrpzRnh.js";import{n as R,t as he}from"./ids-item-YFs3JIC6.js";import{n as ge,o as _e,r as ve,s as ye,t as be}from"./signals-D0AreFt4.js";import{n as xe,t as Se}from"./error-D3vi_KjA.js";import{n as Ce,t as we}from"./ids-type-body-Deh6H3sx.js";var z;function init_autocomplete(){return(init_autocomplete=e((()=>{z=`:host{display:block}.ids-autocomplete-panel{--ids-floating-layer-padding:var(--ids-space-xs);gap:var(--ids-space-2xs);max-block-size:16rem;scroll-padding-block:var(--ids-space-xs);flex-direction:column;display:flex;overflow-y:auto}`})))()}var B;function init_option(){return(init_option=e((()=>{B=`:host{--ids-item-color:var(--ids-color-text);display:block}.ids-option{height:1.75rem;padding:0 var(--ids-space-md);white-space:nowrap}`})))()}var V;function init_option_parent(){return(init_option_parent=e((()=>{d(),V=new ee(`IdsOptionParent`)})))()}var H;function init_option$1(){return(init_option$1=e((()=>{p(),Ce(),R(),pe(),init_option(),d(),k(),init_option_parent(),H=class IdsOption{value=s.required();disabled=s(!1,{transform:f});optionId=`ids-option-${c(A).getNextIdNumber()}`;parent=c(V);host=c(ae);active=m(()=>this.parent.activeOption()===this);constructor(){ie(()=>{this.active()&&this.host.nativeElement.scrollIntoView({block:`nearest`})})}select(){this.disabled()||this.parent.selectOption(this)}static ctorParameters=()=>[];static propDecorators={value:[{type:i,args:[{isSignal:!0,alias:`value`,required:!0,transform:void 0}]}],disabled:[{type:i,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}]}},H=u([r({selector:`ids-option`,host:{"(click)":`select()`},template:`
        <div
            role="option"
            class="ids-option ids-item ids-focus-ring ids-type-body"
            [attr.aria-selected]="active()"
            [id]="optionId"
            [attr.aria-disabled]="disabled() ? 'true' : null"
        >
            <ng-content />
        </div>
    `,styles:[we,he,me,B]})],H)})))()}var U;function init_autocomplete$1(){return(init_autocomplete$1=e((()=>{p(),C(),w(),F(),init_autocomplete(),h(),d(),T(),S(),I(),k(),M(),y(),init_option$1(),init_option_parent(),U=class IdsAutocomplete{touch=o();value=te(``);label=s.required();hideLabel=s(!1,{transform:f});disabled=s(!1,{transform:f});required=s(!1,{transform:f});placeholder=s(``);invalid=s(!1,{transform:f});touched=s(!1,{transform:f});showError=m(()=>this.invalid()&&this.touched()&&!this.disabled());identifier=N(e=>`ids-autocomplete-${e}`);errorsId=m(()=>D(this.identifier()));panelId=`ids-autocomplete-panel-${c(A).getNextIdNumber()}`;viewportMargin={top:8,bottom:8};positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];side=n(`bottom`);panelMinWidth=n(0);options=ne(H,{descendants:!0});openState=n(!1);isOpen=m(()=>this.openState()&&this.options().length>0&&!this.disabled());activeState=n(null);activeOption=m(()=>{let e=this.activeState();return e&&this.isOpen()&&this.enabledOptions().includes(e)?e:null});enabledOptions=m(()=>this.options().filter(e=>!e.disabled()));formField=t.required(x);overlayAnchor=m(()=>this.formField().frame());selectOption(e){this.value.set(e.value()),this.close()}open(){this.isOpen()||(this.panelMinWidth.set(this.overlayAnchor().nativeElement.getBoundingClientRect().width),this.openState.set(!0))}close(){this.openState.set(!1),this.activeState.set(null)}onInput(e){this.value.set(e.target.value),this.activeState.set(null),this.open()}onBlur(){this.close(),this.touch.emit()}onKeydown(e){switch(e.key){case`ArrowDown`:e.altKey?this.open():this.moveActive(1);break;case`ArrowUp`:e.altKey?this.close():this.moveActive(-1);break;case`Enter`:this.chooseActive(e);return;case`Escape`:this.isOpen()?this.close():this.value.set(``);break;case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:this.activeState.set(null);return;default:return}e.preventDefault()}moveActive(e){this.open();let t=this.enabledOptions();if(t.length===0)return;let n=this.activeOption()?t.indexOf(this.activeOption()):-1,r=n===-1?e===1?0:t.length-1:(n+e+t.length)%t.length;this.activeState.set(t[r])}chooseActive(e){let t=this.activeOption();t&&(e.preventDefault(),this.selectOption(t))}onPositionChange(e){this.side.set(P(e.connectionPair))}static propDecorators={touch:[{type:a,args:[`touch`]}],value:[{type:i,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:a,args:[`valueChange`]}],label:[{type:i,args:[{isSignal:!0,alias:`label`,required:!0,transform:void 0}]}],hideLabel:[{type:i,args:[{isSignal:!0,alias:`hideLabel`,required:!1,transform:void 0}]}],disabled:[{type:i,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}],required:[{type:i,args:[{isSignal:!0,alias:`required`,required:!1,transform:void 0}]}],placeholder:[{type:i,args:[{isSignal:!0,alias:`placeholder`,required:!1,transform:void 0}]}],invalid:[{type:i,args:[{isSignal:!0,alias:`invalid`,required:!1,transform:void 0}]}],touched:[{type:i,args:[{isSignal:!0,alias:`touched`,required:!1,transform:void 0}]}],options:[{type:re,args:[H,{descendants:!0,isSignal:!0}]}],formField:[{type:l,args:[x,{isSignal:!0}]}]}},U=u([r({selector:`ids-autocomplete`,imports:[x,oe],hostDirectives:[{directive:j,inputs:[`id`]}],providers:[{provide:b,useExisting:U},{provide:V,useExisting:U}],template:`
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
    `,styles:[E,O,L,z]})],U)})))()}var W,G,K,q,J,Y,X,Z,Q,$;function init_autocomplete_stories(){return(init_autocomplete_stories=e((()=>{d(),ve(),g(),ce(),xe(),de(),fe(),init_autocomplete$1(),init_option$1(),{expect:W,screen:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J=se(),Y=[`Aldoria`,`Brennhal`,`Duskmere`,`Elvanor`,`Kharzun`,`Morvath`,`Ostravel`,`Quillon`,`Tarnwick`,`Velmora`,`Zephyrine`],X={title:`Design System/Autocomplete`,component:U,subcomponents:{IdsOption:H},tags:[`autodocs`],loaders:[async()=>({injector:(await J).injector})],decorators:[_({imports:[be,H,Se]})],argTypes:{invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:``,label:`Label`,hideLabel:!1,placeholder:`Dolor sit amet`,disabled:!1,required:!1},render:(e,{loaded:t})=>{let r=n({name:String(e.value)}),i=ye(r,t=>{_e(t.name,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),ge(t.name,{when:()=>!!e.disabled})},{injector:t.injector}),a=m(()=>{let e=i.name().value().toLowerCase();return Y.filter(t=>t.toLowerCase().includes(e))});return{props:{...e,nameForm:i,filteredNames:a},template:v(`ids-autocomplete`).withBinding(`formField`,`nameForm.name`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(`@for (name of filteredNames(); track name) {
    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>
}`,v(`ids-error`).withContent(`@for (error of nameForm.name().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}},beforeEach:()=>async()=>{await K.keyboard(`{Escape}`),await q(()=>W(G.queryByRole(`listbox`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Label`})),await t.keyboard(`{ArrowDown}`)}},Q={decorators:[_({imports:[ue]})],parameters:{controls:{disable:!0},pseudo:le(`input`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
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
    required: false
  },
  render: (args, {
    loaded
  }) => {
    const model = signal({
      name: String(args.value)
    });
    const nameForm = form(model, path => {
      required(path.name, {
        message: 'Lorem ipsum dolor sit amet',
        when: () => !!args.required
      });
      disabled(path.name, {
        when: () => !!args.disabled
      });
    }, {
      injector: loaded['injector'] as Injector
    });
    const filteredNames = computed(() => {
      const query = nameForm.name().value().toLowerCase();
      return names.filter(name => name.toLowerCase().includes(query));
    });
    return {
      props: {
        ...args,
        nameForm,
        filteredNames
      },
      // \`disabled\` and \`required\` come from the form, so they are not bound on the element.
      template: elem('ids-autocomplete').withBinding('formField', 'nameForm.name').withOutput('valueChange').withOutput('touch').withInput('label', args.label).withInput('hideLabel', args.hideLabel, false).withInput('placeholder', args.placeholder, '').withContent(\`@for (name of filteredNames(); track name) {\\n    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>\\n}\`, elem('ids-error').withContent('@for (error of nameForm.name().errors(); track error.kind) {\\n    {{ error.message }}\\n}')).build()
    };
  },
  beforeEach: () => async () => {
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('combobox', {
      name: 'Label'
    }));
    await userEvent.keyboard('{ArrowDown}');
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  decorators: [moduleMetadata({
    imports: [StateMatrix]
  })],
  parameters: {
    controls: {
      disable: true
    },
    pseudo: pseudoStates('input')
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
        \`
  })
}`,...Q.parameters?.docs?.source}}}})))()}init_autocomplete_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};