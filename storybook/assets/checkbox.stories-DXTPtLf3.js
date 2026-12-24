import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{P as t,V as n,bn as r,fr as i,g as a,h as o,or as s,q as c,u as l,x as u,y as d}from"./core-ghoMrQs2.js";import{_ as f,a as p,t as m}from"./dist-DBxFy0XI.js";import{r as h}from"./_browser-chunk-n4b9Xjcx.js";import{a as g,n as _,t as v}from"./public-api-ClBV8a6f.js";import{n as y,t as b}from"./elem-builder-C1NrXFOM.js";import{n as x,t as S}from"./ids-focus-ring-B4YYEYAm.js";import{a as C,f as w,g as T,h as E,i as D,m as O,n as k,o as A,r as j,s as M,t as N,u as P}from"./ids-hideable-label-1HWJcruU.js";var F;function init_checkbox(){return(init_checkbox=e((()=>{F=`@property --ids-checkbox-press-tint{syntax:"<color>";inherits:false;initial-value:#0000}:host{--ids-checkbox-box-size:1rem;--ids-checkbox-border-shift:.15;--ids-checkbox-border-shift-hover:.2;--ids-checkbox-overlay-color:transparent;--ids-focus-ring-radius:calc(var(--ids-radius-sm) + var(--ids-focus-ring-offset) + var(--ids-focus-ring-width));display:block}:host .ids-checkbox-row{align-items:center;gap:var(--ids-space-sm);color:var(--ids-color-text-secondary);cursor:pointer;-webkit-user-select:none;user-select:none;display:inline-flex}:host .ids-checkbox-row:has(.ids-checkbox-control:disabled){opacity:var(--ids-opacity-disabled);cursor:default}:host .ids-checkbox-row:has(.ids-checkbox-control[aria-readonly=true]){cursor:default}:host .ids-checkbox-box{width:var(--ids-checkbox-box-size);height:var(--ids-checkbox-box-size);border-radius:var(--ids-radius-sm);isolation:isolate;will-change:transform;flex:none;display:grid;position:relative}:host .ids-checkbox-box:before{content:"";inset:calc(-1 * var(--ids-size-overlay));z-index:-1;border-radius:var(--ids-radius-full);background:var(--ids-checkbox-overlay-color);transition:background-color var(--ids-duration-base) var(--ids-easing-fade);position:absolute}:host .ids-checkbox-row:hover .ids-checkbox-box:has(.ids-checkbox-control:not(:disabled,[aria-readonly=true])){--ids-checkbox-overlay-color:var(--ids-color-tint-hover)}:host .ids-checkbox-control{box-sizing:border-box;appearance:none;--ids-checkbox-border-color:oklch(from var(--ids-color-surface-field) calc(l + var(--ids-theme-sign) * var(--ids-checkbox-border-shift)) c h);border:var(--ids-border-width) solid var(--ids-checkbox-border-color);border-radius:var(--ids-radius-sm);background-color:var(--ids-color-surface-field);background-image:linear-gradient(var(--ids-checkbox-press-tint), var(--ids-checkbox-press-tint));width:100%;height:100%;box-shadow:var(--ids-glow-ambient);cursor:inherit;transition:background-color var(--ids-duration-base) var(--ids-easing-fade), border-color var(--ids-duration-exit) var(--ids-easing-fade), --ids-checkbox-press-tint var(--ids-duration-exit) var(--ids-easing-fade);outline:none;margin:0}:host .ids-checkbox-control:checked{border-color:var(--ids-color-accent-fill);background-color:var(--ids-color-accent-fill)}:host .ids-checkbox-control[aria-readonly=true]{border-color:var(--ids-checkbox-border-color);box-shadow:none;background-color:#0000}:host .ids-checkbox-control:active:not(:disabled,[aria-readonly=true]){--ids-checkbox-press-tint:var(--ids-color-tint-press)}:host .ids-checkbox-row:hover .ids-checkbox-control:not(:disabled,[aria-readonly=true],:checked){--ids-checkbox-border-color:oklch(from var(--ids-color-surface-field) calc(l + var(--ids-theme-sign) * var(--ids-checkbox-border-shift-hover)) c h);transition-duration:var(--ids-duration-base), var(--ids-duration-base), var(--ids-duration-exit)}:host .ids-checkbox-mark{fill:none;width:100%;height:100%;stroke:var(--ids-color-on-fill);stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;opacity:0;pointer-events:none;transition:opacity var(--ids-duration-exit) var(--ids-easing-fade), transform var(--ids-duration-press) var(--ids-easing-standard);position:absolute;inset:0}:host .ids-checkbox-control[aria-readonly=true]+.ids-checkbox-mark{stroke:var(--ids-color-text)}:host .ids-checkbox-control:checked+.ids-checkbox-mark{opacity:1;transition-duration:var(--ids-duration-base), var(--ids-duration-press)}@media (prefers-reduced-motion:no-preference){:host .ids-checkbox-control:active:not(:disabled,[aria-readonly=true])+.ids-checkbox-mark{transform:scale(var(--ids-press-scale-mark))}}`})))()}var I;function init_checkbox$1(){return(init_checkbox$1=e((()=>{i(),D(),k(),x(),init_checkbox(),o(),E(),I=class IdsCheckbox{touch=u();checked=d(!1);label=a.required();hideLabel=a(!1,{transform:l});disabled=a(!1,{transform:l});readonly=a(!1,{transform:l});identifier=T(e=>`ids-checkbox-${e}`);onClick(e){this.readonly()&&e.preventDefault()}onChange(e){this.checked.set(e.target.checked)}static propDecorators={touch:[{type:c,args:[`touch`]}],checked:[{type:n,args:[{isSignal:!0,alias:`checked`,required:!1}]},{type:c,args:[`checkedChange`]}],label:[{type:n,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:n,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:n,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],readonly:[{type:n,args:[{isSignal:!0,alias:`readonly`,required:!1}]}]}},I=s([t({selector:`ids-checkbox`,hostDirectives:[{directive:O,inputs:[`id`]}],host:{"[attr.data-hide-label]":`hideLabel() ? '' : null`},template:`
        <label class="ids-checkbox-row ids-type-field-label" [for]="identifier()">
            <span class="ids-checkbox-box ids-focus-ring">
                <input
                    type="checkbox"
                    class="ids-checkbox-control"
                    [id]="identifier()"
                    [checked]="checked()"
                    [disabled]="disabled()"
                    [attr.aria-readonly]="readonly() ? 'true' : null"
                    (click)="onClick($event)"
                    (change)="onChange($event)"
                    (blur)="touch.emit()"
                />
                <svg class="ids-checkbox-mark" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-6.5" />
                </svg>
            </span>
            <span class="ids-checkbox-label ids-hideable-label">{{ label() }}</span>
        </label>
    `,styles:[j,N,S,F]})],I)})))()}var L,R,z,B,V;function init_checkbox_stories(){return(init_checkbox_stories=e((()=>{o(),M(),f(),m(),v(),y(),init_checkbox$1(),L=h(),R={title:`Design System/Checkbox`,component:I,tags:[`autodocs`,`archetype:value-control`],loaders:[async()=>({injector:(await L).injector})],decorators:[p({imports:[C]})],argTypes:{checkedChange:{action:`checkedChange`,control:!1},touch:{action:`touch`,control:!1}}},z={args:{checked:!0,label:`Label`,hideLabel:!1,disabled:!1,readonly:!1},render:(e,{loaded:t})=>{let n=r({enabled:!!e.checked}),i=w(n,t=>{A(t.enabled,{when:()=>!!e.disabled}),P(t.enabled,{when:()=>!!e.readonly})},{injector:t.injector});return{props:{...e,optionsForm:i},template:b(`ids-checkbox`).withBinding(`formField`,`optionsForm.enabled`).withOutput(`checkedChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).build()}}},B={decorators:[p({imports:[_]})],parameters:{controls:{disable:!0},pseudo:g(`:is(.ids-checkbox-row, .ids-checkbox-control)`)},render:()=>({props:{sections:[{name:`unchecked`,checked:!1},{name:`checked`,checked:!0}],states:[`rest`,`hover`,`focus-visible`,`active`,`read-only`,`disabled`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-checkbox
                        [label]="state"
                        [checked]="section.checked"
                        [readonly]="state === 'read-only'"
                        [disabled]="state === 'disabled'"
                    />
                </ng-template>
            </sb-state-matrix>
        `})},V=[`Default`,`States`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
    args: {
        checked: true,
        label: 'Label',
        hideLabel: false,
        disabled: false,
        readonly: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ enabled: Boolean(args.checked) });
        const optionsForm = form(
            model,
            (path) => {
                disabled(path.enabled, { when: () => !!args.disabled });
                readonly(path.enabled, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, optionsForm },
            template: elem('ids-checkbox')
                .withBinding('formField', 'optionsForm.enabled')
                .withOutput('checkedChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .build(),
        };
    },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates(':is(.ids-checkbox-row, .ids-checkbox-control)'),
    },
    render: () => ({
        props: {
            sections: [
                { name: 'unchecked', checked: false },
                { name: 'checked', checked: true },
            ],
            states: ['rest', 'hover', 'focus-visible', 'active', 'read-only', 'disabled'],
        },
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-checkbox
                        [label]="state"
                        [checked]="section.checked"
                        [readonly]="state === 'read-only'"
                        [disabled]="state === 'disabled'"
                    />
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...B.parameters?.docs?.source}}}})))()}init_checkbox_stories();export{z as Default,B as States,V as __namedExportsOrder,R as default};