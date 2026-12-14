import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{F as t,H as n,J as r,S as i,_ as a,b as o,g as s,pr as c,sr as l,u,xn as d}from"./core-B0vn8olT.js";import{_ as f,c as p,i as m,p as h}from"./iframe-nv5eBQsc.js";import{a as g,n as _,t as v}from"./public-api-YZ0w0sXr.js";import{n as y,t as b}from"./elem-builder-Cho_rnz6.js";import{n as x,t as S}from"./ids-focus-ring-9GBqjdFJ.js";import{_ as C,i as w,n as T,r as E,t as D,v as O,y as k}from"./ids-hideable-label-9bTWvoPH.js";import{n as A,r as j,s as M,t as N}from"./signals-DZ8YG3lC.js";var P;function init_checkbox(){return(init_checkbox=e((()=>{P=`@property --ids-checkbox-press-overlay{syntax:"<color>";inherits:false;initial-value:#0000}:host{--ids-checkbox-box-size:1rem;--ids-checkbox-halo-color:transparent;--ids-focus-ring-radius:calc(var(--ids-radius-sm) + var(--ids-focus-ring-offset) + var(--ids-focus-ring-width));display:block}:host .ids-checkbox-row{align-items:center;gap:var(--ids-space-sm);color:var(--ids-color-text-secondary);cursor:pointer;-webkit-user-select:none;user-select:none;display:inline-flex}:host .ids-checkbox-row:has(.ids-checkbox-control:disabled){opacity:var(--ids-opacity-disabled);cursor:default}:host .ids-checkbox-box{width:var(--ids-checkbox-box-size);height:var(--ids-checkbox-box-size);border-radius:var(--ids-radius-sm);isolation:isolate;will-change:transform;flex:none;display:grid;position:relative}:host .ids-checkbox-box:before{content:"";inset:calc(-1 * var(--ids-size-halo));z-index:-1;border-radius:var(--ids-radius-full);background:var(--ids-checkbox-halo-color);transition:background-color var(--ids-duration-base) var(--ids-easing-fade);position:absolute}:host .ids-checkbox-row:hover .ids-checkbox-box:has(.ids-checkbox-control:not(:disabled)){--ids-checkbox-halo-color:var(--ids-color-overlay-hover)}:host .ids-checkbox-control{box-sizing:border-box;appearance:none;border:var(--ids-border-width) solid var(--ids-color-border-control);border-radius:var(--ids-radius-sm);background-color:var(--ids-color-surface-field);background-image:linear-gradient(var(--ids-checkbox-press-overlay), var(--ids-checkbox-press-overlay));width:100%;height:100%;cursor:inherit;transition:background-color var(--ids-duration-base) var(--ids-easing-fade), border-color var(--ids-duration-exit) var(--ids-easing-fade), --ids-checkbox-press-overlay var(--ids-duration-exit) var(--ids-easing-fade);outline:none;margin:0}:host .ids-checkbox-control:checked{border-color:var(--ids-color-accent-fill);background-color:var(--ids-color-accent-fill)}:host .ids-checkbox-control:active:not(:disabled){--ids-checkbox-press-overlay:color-mix(in srgb, var(--ids-color-overlay) calc(var(--ids-overlay-press) * 100%), transparent)}:host .ids-checkbox-row:hover .ids-checkbox-control:not(:disabled,:checked){border-color:var(--ids-color-border-control-hover);transition-duration:var(--ids-duration-base), var(--ids-duration-base), var(--ids-duration-exit)}:host .ids-checkbox-mark{fill:none;width:100%;height:100%;stroke:var(--ids-color-on-accent);stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;opacity:0;pointer-events:none;transition:opacity var(--ids-duration-exit) var(--ids-easing-fade), transform var(--ids-duration-press) var(--ids-easing-standard);position:absolute;inset:0}:host .ids-checkbox-control:checked+.ids-checkbox-mark{opacity:1;transition-duration:var(--ids-duration-base), var(--ids-duration-press)}@media (prefers-reduced-motion:no-preference){:host .ids-checkbox-control:active:not(:disabled)+.ids-checkbox-mark{transform:scale(var(--ids-press-scale-indicator))}}`})))()}var F;function init_checkbox$1(){return(init_checkbox$1=e((()=>{c(),w(),T(),x(),init_checkbox(),s(),O(),F=class IdsCheckbox{touch=i();checked=o(!1);label=a.required();hideLabel=a(!1,{transform:u});disabled=a(!1,{transform:u});identifier=k(e=>`ids-checkbox-${e}`);onChange(e){this.checked.set(e.target.checked)}static propDecorators={touch:[{type:r,args:[`touch`]}],checked:[{type:n,args:[{isSignal:!0,alias:`checked`,required:!1}]},{type:r,args:[`checkedChange`]}],label:[{type:n,args:[{isSignal:!0,alias:`label`,required:!0,transform:void 0}]}],hideLabel:[{type:n,args:[{isSignal:!0,alias:`hideLabel`,required:!1,transform:void 0}]}],disabled:[{type:n,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}]}},F=l([t({selector:`ids-checkbox`,hostDirectives:[{directive:C,inputs:[`id`]}],host:{"[attr.data-hide-label]":`hideLabel() ? '' : null`},template:`
        <label class="ids-checkbox-row ids-type-field-label" [for]="identifier()">
            <span class="ids-checkbox-box ids-focus-ring">
                <input
                    type="checkbox"
                    class="ids-checkbox-control"
                    [id]="identifier()"
                    [checked]="checked()"
                    [disabled]="disabled()"
                    (change)="onChange($event)"
                    (blur)="touch.emit()"
                />
                <svg class="ids-checkbox-mark" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-6.5" />
                </svg>
            </span>
            <span class="ids-checkbox-label ids-hideable-label">{{ label() }}</span>
        </label>
    `,styles:[E,D,S,P]})],F)})))()}var I,L,R,z,B;function init_checkbox_stories(){return(init_checkbox_stories=e((()=>{s(),j(),h(),m(),v(),y(),init_checkbox$1(),I=f(),L={title:`Design System/Checkbox`,component:F,tags:[`autodocs`],loaders:[async()=>({injector:(await I).injector})],decorators:[p({imports:[N]})],argTypes:{checkedChange:{action:`checkedChange`,control:!1},touch:{action:`touch`,control:!1}}},R={args:{checked:!0,label:`Label`,hideLabel:!1,disabled:!1},render:(e,{loaded:t})=>{let n=d({enabled:!!e.checked}),r=M(n,t=>A(t.enabled,{when:()=>!!e.disabled}),{injector:t.injector});return{props:{...e,optionsForm:r},template:b(`ids-checkbox`).withBinding(`formField`,`optionsForm.enabled`).withOutput(`checkedChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).build()}}},z={decorators:[p({imports:[_]})],parameters:{controls:{disable:!0},pseudo:g(`:is(.ids-checkbox-row, .ids-checkbox-control)`)},render:()=>({props:{sections:[{name:`unchecked`,checked:!1},{name:`checked`,checked:!0}],states:[`rest`,`hover`,`focus-visible`,`active`,`disabled`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-checkbox [label]="state" [checked]="section.checked" [disabled]="state === 'disabled'" />
                </ng-template>
            </sb-state-matrix>
        `})},B=[`Default`,`States`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    checked: true,
    label: 'Label',
    hideLabel: false,
    disabled: false
  },
  render: (args, {
    loaded
  }) => {
    const model = signal({
      enabled: Boolean(args.checked)
    });
    const optionsForm = form(model, path => disabled(path.enabled, {
      when: () => !!args.disabled
    }), {
      injector: loaded['injector'] as Injector
    });
    return {
      props: {
        ...args,
        optionsForm
      },
      template: elem('ids-checkbox').withBinding('formField', 'optionsForm.enabled').withOutput('checkedChange').withOutput('touch').withInput('label', args.label).withInput('hideLabel', args.hideLabel, false).build()
    };
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  decorators: [moduleMetadata({
    imports: [StateMatrix]
  })],
  parameters: {
    controls: {
      disable: true
    },
    pseudo: pseudoStates(':is(.ids-checkbox-row, .ids-checkbox-control)')
  },
  render: () => ({
    props: {
      sections: [{
        name: 'unchecked',
        checked: false
      }, {
        name: 'checked',
        checked: true
      }],
      states: ['rest', 'hover', 'focus-visible', 'active', 'disabled']
    },
    template: \`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-checkbox [label]="state" [checked]="section.checked" [disabled]="state === 'disabled'" />
                </ng-template>
            </sb-state-matrix>
        \`
  })
}`,...z.parameters?.docs?.source}}}})))()}init_checkbox_stories();export{R as Default,z as States,B as __namedExportsOrder,L as default};