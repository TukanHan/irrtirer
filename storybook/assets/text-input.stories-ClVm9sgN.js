import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{bn as t,h as n}from"./core-ghoMrQs2.js";import{_ as r,a as i,t as a}from"./dist-DBxFy0XI.js";import{n as o,t as s}from"./icon-BK6bpawG.js";import{r as c}from"./_browser-chunk-n4b9Xjcx.js";import{a as l,n as u,t as d}from"./public-api-ClBV8a6f.js";import{n as f,t as p}from"./elem-builder-C1NrXFOM.js";import{n as m,t as h}from"./flat-button-JMFEdsnF.js";import{c as g,s as _}from"./ids-type-value-zHN0r48i.js";import{a as v,d as y,o as b,s as x,u as S}from"./ids-hideable-label-DcCet1Bp.js";import{i as C,n as w,r as T,t as E}from"./suffix-DNYUEWf9.js";import{n as D,t as O}from"./text-input-BZ8W_q76.js";var k,A,j,M,N;function init_text_input_stories(){return(init_text_input_stories=e((()=>{n(),x(),r(),a(),m(),g(),C(),w(),o(),d(),f(),D(),k=c(),A={title:`Design System/Text Input`,component:O,tags:[`autodocs`,`archetype:field`],loaders:[async()=>({injector:(await k).injector})],decorators:[i({imports:[v,_,T,E,h,s]})],argTypes:{showPrefix:{description:"Projects a search icon into the `idsPrefix` slot.",control:`boolean`,table:{category:`playground`}},showSuffix:{description:"Projects a clear button into the `idsSuffix` slot.",control:`boolean`,table:{category:`playground`}},invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},j={args:{value:`Lorem ipsum`,showPrefix:!1,showSuffix:!1,label:`Label`,hideLabel:!1,placeholder:`Dolor sit amet`,disabled:!1,required:!1},render:(e,{loaded:n})=>{let r=t({query:String(e.value)}),i=y(r,t=>{S(t.query,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),b(t.query,{when:()=>!!e.disabled})},{injector:n.injector});return{props:{...e,searchForm:i},template:p(`ids-text-input`).withBinding(`formField`,`searchForm.query`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(e.showPrefix&&p(`ids-icon`).withAttribute(`idsPrefix`).withAttribute(`name`,`search`),e.showSuffix&&p(`ids-flat-button`).withAttribute(`idsSuffix`).withStyle(`--ids-flat-button-size`,`32px`).withOutput(`clicked`,`searchForm.query().value.set('')`).withContent(p(`ids-icon`).withAttribute(`name`,`close`)),p(`ids-error`).withContent(`@for (error of searchForm.query().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}}},M={decorators:[i({imports:[u]})],parameters:{controls:{disable:!0},pseudo:l(`.ids-field-control`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-text-input
                        [label]="state"
                        [value]="section.empty ? '' : 'Lorem ipsum'"
                        placeholder="Dolor sit amet"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-text-input>
                </ng-template>
            </sb-state-matrix>
        `})},N=[`Default`,`States`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
    args: {
        value: 'Lorem ipsum',
        showPrefix: false,
        showSuffix: false,
        label: 'Label',
        hideLabel: false,
        placeholder: 'Dolor sit amet',
        disabled: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ query: String(args.value) });
        const searchForm = form(
            model,
            (path) => {
                required(path.query, { message: 'Lorem ipsum dolor sit amet', when: () => !!args.required });
                disabled(path.query, { when: () => !!args.disabled });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, searchForm },
            // \`disabled\` and \`required\` come from the form, so they are not bound on the element.
            template: elem('ids-text-input')
                .withBinding('formField', 'searchForm.query')
                .withOutput('valueChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('placeholder', args.placeholder, '')
                .withContent(
                    args.showPrefix && elem('ids-icon').withAttribute('idsPrefix').withAttribute('name', 'search'),
                    args.showSuffix &&
                        elem('ids-flat-button')
                            .withAttribute('idsSuffix')
                            .withStyle('--ids-flat-button-size', '32px')
                            .withOutput('clicked', "searchForm.query().value.set('')")
                            .withContent(elem('ids-icon').withAttribute('name', 'close')),
                    elem('ids-error').withContent('@for (error of searchForm.query().errors(); track error.kind) {\\n    {{ error.message }}\\n}'),
                )
                .build(),
        };
    },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
            states: ['rest', 'hover', 'focus'],
        },
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-text-input
                        [label]="state"
                        [value]="section.empty ? '' : 'Lorem ipsum'"
                        placeholder="Dolor sit amet"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-text-input>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...M.parameters?.docs?.source}}}})))()}init_text_input_stories();export{j as Default,M as States,N as __namedExportsOrder,A as default};