import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{C as t,F as n,H as r,J as i,S as a,_ as o,b as ee,c as te,en as s,f as c,g as l,hn as u,i as ne,l as re,pr as d,sr as f,u as p,w as m,xn as h,z as ie}from"./core-B0vn8olT.js";import{t as ae,u as g}from"./_overlay-module-chunk-tzOX10f_.js";import{_,c as v,i as oe,p as se}from"./iframe-nv5eBQsc.js";import{a as ce,n as le,t as ue}from"./public-api-YZ0w0sXr.js";import{n as de,t as y}from"./elem-builder-Cho_rnz6.js";import{n as fe,t as pe}from"./ids-focus-ring-9GBqjdFJ.js";import{n as me,t as b}from"./overlay-anchor-host-DIexD3by.js";import{a as x,c as S,i as C,n as w,o as T,r as E,s as D,t as O}from"./ids-type-value-nPHic82H.js";import{n as k,t as A}from"./identity-counter-BB_a5tUq.js";import{_ as j,v as M,y as N}from"./ids-hideable-label-9bTWvoPH.js";import{i as P,r as F}from"./ids-type-caption-BgQZRqyQ.js";import{n as I,t as L}from"./ids-item-YFs3JIC6.js";import{n as R,o as he,r as ge,s as _e,t as ve}from"./signals-DZ8YG3lC.js";import{n as ye,t as be}from"./error-C-hxaO54.js";import{n as xe,t as Se}from"./ids-floating-layer-BoYf3ihw.js";import{n as Ce,t as we}from"./ids-type-body-BFzIJh-t.js";var z;function init_autocomplete(){return(init_autocomplete=e((()=>{z=`:host{display:block}.ids-autocomplete-panel{--ids-floating-layer-padding:var(--ids-space-xs);gap:var(--ids-space-2xs);max-block-size:16rem;scroll-padding-block:var(--ids-space-xs);flex-direction:column;display:flex;overflow-y:auto}`})))()}var B;function init_option(){return(init_option=e((()=>{B=`:host{--ids-item-color:var(--ids-color-text);display:block}.ids-option{height:1.75rem;padding:0 var(--ids-space-md);white-space:nowrap}`})))()}var V;function init_option_parent(){return(init_option_parent=e((()=>{l(),V=new s(`IdsOptionParent`)})))()}var H;function init_option$1(){return(init_option$1=e((()=>{d(),Ce(),I(),fe(),init_option(),l(),k(),init_option_parent(),H=class IdsOption{value=o.required();disabled=o(!1,{transform:p});optionId=`ids-option-${u(A).getNextIdNumber()}`;parent=u(V);host=u(ie);active=m(()=>this.parent.activeOption()===this);constructor(){re(()=>{this.active()&&this.host.nativeElement.scrollIntoView({block:`nearest`})})}select(){this.disabled()||this.parent.selectOption(this)}static ctorParameters=()=>[];static propDecorators={value:[{type:r,args:[{isSignal:!0,alias:`value`,required:!0,transform:void 0}]}],disabled:[{type:r,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}]}},H=f([n({selector:`ids-option`,host:{"(click)":`select()`},template:`
        <div
            role="option"
            class="ids-option ids-item ids-focus-ring ids-type-body"
            [attr.aria-selected]="active()"
            [id]="optionId"
            [attr.aria-disabled]="disabled() ? 'true' : null"
        >
            <ng-content />
        </div>
    `,styles:[we,L,pe,B]})],H)})))()}var U;function init_autocomplete$1(){return(init_autocomplete$1=e((()=>{d(),C(),w(),xe(),init_autocomplete(),g(),l(),T(),S(),P(),k(),M(),me(),init_option$1(),init_option_parent(),U=class IdsAutocomplete{touch=a();value=ee(``);label=o.required();hideLabel=o(!1,{transform:p});disabled=o(!1,{transform:p});required=o(!1,{transform:p});placeholder=o(``);invalid=o(!1,{transform:p});touched=o(!1,{transform:p});showError=m(()=>this.invalid()&&this.touched()&&!this.disabled());identifier=N(e=>`ids-autocomplete-${e}`);errorsId=m(()=>D(this.identifier()));panelId=`ids-autocomplete-panel-${u(A).getNextIdNumber()}`;viewportMargin={top:8,bottom:8};positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];side=h(`bottom`);panelMinWidth=h(0);options=c(H,{descendants:!0});openState=h(!1);isOpen=m(()=>this.openState()&&this.options().length>0&&!this.disabled());activeState=h(null);activeOption=m(()=>{let e=this.activeState();return e&&this.isOpen()&&this.enabledOptions().includes(e)?e:null});enabledOptions=m(()=>this.options().filter(e=>!e.disabled()));formField=t.required(x);overlayAnchor=m(()=>this.formField().frame());selectOption(e){this.value.set(e.value()),this.close()}open(){this.isOpen()||(this.panelMinWidth.set(this.overlayAnchor().nativeElement.getBoundingClientRect().width),this.openState.set(!0))}close(){this.openState.set(!1),this.activeState.set(null)}onInput(e){this.value.set(e.target.value),this.activeState.set(null),this.open()}onBlur(){this.close(),this.touch.emit()}onKeydown(e){switch(e.key){case`ArrowDown`:e.altKey?this.open():this.moveActive(1);break;case`ArrowUp`:e.altKey?this.close():this.moveActive(-1);break;case`Enter`:this.chooseActive(e);return;case`Escape`:this.isOpen()?this.close():this.value.set(``);break;case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:this.activeState.set(null);return;default:return}e.preventDefault()}moveActive(e){this.open();let t=this.enabledOptions();if(t.length===0)return;let n=this.activeOption()?t.indexOf(this.activeOption()):-1,r=n===-1?e===1?0:t.length-1:(n+e+t.length)%t.length;this.activeState.set(t[r])}chooseActive(e){let t=this.activeOption();t&&(e.preventDefault(),this.selectOption(t))}onPositionChange(e){this.side.set(F(e.connectionPair))}static propDecorators={touch:[{type:i,args:[`touch`]}],value:[{type:r,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:i,args:[`valueChange`]}],label:[{type:r,args:[{isSignal:!0,alias:`label`,required:!0,transform:void 0}]}],hideLabel:[{type:r,args:[{isSignal:!0,alias:`hideLabel`,required:!1,transform:void 0}]}],disabled:[{type:r,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}],required:[{type:r,args:[{isSignal:!0,alias:`required`,required:!1,transform:void 0}]}],placeholder:[{type:r,args:[{isSignal:!0,alias:`placeholder`,required:!1,transform:void 0}]}],invalid:[{type:r,args:[{isSignal:!0,alias:`invalid`,required:!1,transform:void 0}]}],touched:[{type:r,args:[{isSignal:!0,alias:`touched`,required:!1,transform:void 0}]}],options:[{type:ne,args:[H,{descendants:!0,isSignal:!0}]}],formField:[{type:te,args:[x,{isSignal:!0}]}]}},U=f([n({selector:`ids-autocomplete`,imports:[x,ae],hostDirectives:[{directive:j,inputs:[`id`]}],providers:[{provide:b,useExisting:U},{provide:V,useExisting:U}],template:`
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
    `,styles:[E,O,Se,z]})],U)})))()}var W,G,K,q,J,Y,X,Z,Q,$;function init_autocomplete_stories(){return(init_autocomplete_stories=e((()=>{l(),ge(),se(),oe(),ye(),ue(),de(),init_autocomplete$1(),init_option$1(),{expect:W,screen:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J=_(),Y=[`Aldoria`,`Brennhal`,`Duskmere`,`Elvanor`,`Kharzun`,`Morvath`,`Ostravel`,`Quillon`,`Tarnwick`,`Velmora`,`Zephyrine`],X={title:`Design System/Autocomplete`,component:U,subcomponents:{IdsOption:H},tags:[`autodocs`],loaders:[async()=>({injector:(await J).injector})],decorators:[v({imports:[ve,H,be]})],argTypes:{invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},Z={args:{value:``,label:`Label`,hideLabel:!1,placeholder:`Dolor sit amet`,disabled:!1,required:!1},render:(e,{loaded:t})=>{let n=h({name:String(e.value)}),r=_e(n,t=>{he(t.name,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),R(t.name,{when:()=>!!e.disabled})},{injector:t.injector}),i=m(()=>{let e=r.name().value().toLowerCase();return Y.filter(t=>t.toLowerCase().includes(e))});return{props:{...e,nameForm:r,filteredNames:i},template:y(`ids-autocomplete`).withBinding(`formField`,`nameForm.name`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(`@for (name of filteredNames(); track name) {
    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>
}`,y(`ids-error`).withContent(`@for (error of nameForm.name().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}},beforeEach:()=>async()=>{await K.keyboard(`{Escape}`),await q(()=>W(G.queryByRole(`listbox`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:`Label`})),await t.keyboard(`{ArrowDown}`)}},Q={decorators:[v({imports:[le]})],parameters:{controls:{disable:!0},pseudo:ce(`input`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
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