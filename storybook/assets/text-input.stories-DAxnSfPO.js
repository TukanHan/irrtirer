import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{g as t,xn as n}from"./core-B0vn8olT.js";import{n as r,t as i}from"./icon-ByqB-3u0.js";import{_ as a,c as o,i as s,p as c}from"./iframe-CqN5PRrb.js";import{a as l,n as u,t as d}from"./public-api-YZ0w0sXr.js";import{n as f,t as p}from"./elem-builder-Cho_rnz6.js";import{n as m,t as h}from"./flat-button--54c9elu.js";import{n as g,o as _,r as v,s as y,t as b}from"./signals-C60iRX34.js";import{n as x,t as S}from"./error-Qb9B9Uac.js";import{i as C,n as w,r as T,t as E}from"./suffix-BgYMcKW0.js";import{n as D,t as O}from"./text-input-BQN87EeX.js";var k,A,j,M,N;function init_text_input_stories(){return(init_text_input_stories=e((()=>{t(),v(),c(),s(),m(),x(),C(),w(),r(),d(),f(),D(),k=a(),A={title:`Design System/Text Input`,component:O,tags:[`autodocs`],loaders:[async()=>({injector:(await k).injector})],decorators:[o({imports:[b,S,T,E,h,i]})],argTypes:{showPrefix:{description:"Projects a search icon into the `idsPrefix` slot.",control:`boolean`,table:{category:`playground`}},showSuffix:{description:"Projects a clear button into the `idsSuffix` slot.",control:`boolean`,table:{category:`playground`}},invalid:{control:!1},touched:{control:!1},valueChange:{action:`valueChange`,control:!1},touch:{action:`touch`,control:!1}}},j={args:{value:`Lorem ipsum`,showPrefix:!1,showSuffix:!1,label:`Label`,hideLabel:!1,placeholder:`Dolor sit amet`,disabled:!1,required:!1},render:(e,{loaded:t})=>{let r=n({query:String(e.value)}),i=y(r,t=>{_(t.query,{message:`Lorem ipsum dolor sit amet`,when:()=>!!e.required}),g(t.query,{when:()=>!!e.disabled})},{injector:t.injector});return{props:{...e,searchForm:i},template:p(`ids-text-input`).withBinding(`formField`,`searchForm.query`).withOutput(`valueChange`).withOutput(`touch`).withInput(`label`,e.label).withInput(`hideLabel`,e.hideLabel,!1).withInput(`placeholder`,e.placeholder,``).withContent(e.showPrefix&&p(`ids-icon`).withAttribute(`idsPrefix`).withAttribute(`name`,`search`),e.showSuffix&&p(`ids-flat-button`).withAttribute(`idsSuffix`).withStyle(`--ids-flat-button-size`,`32px`).withOutput(`clicked`,`searchForm.query().value.set('')`).withContent(p(`ids-icon`).withAttribute(`name`,`close`)),p(`ids-error`).withContent(`@for (error of searchForm.query().errors(); track error.kind) {
    {{ error.message }}
}`)).build()}}},M={decorators:[o({imports:[u]})],parameters:{controls:{disable:!0},pseudo:l(`.ids-text-input-control`)},render:()=>({props:{sections:[{name:`valid`,invalid:!1,disabled:!1},{name:`empty`,invalid:!1,disabled:!1,empty:!0},{name:`invalid`,invalid:!0,disabled:!1},{name:`disabled`,invalid:!1,disabled:!0}],states:[`rest`,`hover`,`focus`]},template:`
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
    required: false
  },
  render: (args, {
    loaded
  }) => {
    const model = signal({
      query: String(args.value)
    });
    const searchForm = form(model, path => {
      required(path.query, {
        message: 'Lorem ipsum dolor sit amet',
        when: () => !!args.required
      });
      disabled(path.query, {
        when: () => !!args.disabled
      });
    }, {
      injector: loaded['injector'] as Injector
    });
    return {
      props: {
        ...args,
        searchForm
      },
      // \`disabled\` and \`required\` come from the form, so they are not bound on the element.
      template: elem('ids-text-input').withBinding('formField', 'searchForm.query').withOutput('valueChange').withOutput('touch').withInput('label', args.label).withInput('hideLabel', args.hideLabel, false).withInput('placeholder', args.placeholder, '').withContent(args.showPrefix && elem('ids-icon').withAttribute('idsPrefix').withAttribute('name', 'search'), args.showSuffix && elem('ids-flat-button').withAttribute('idsSuffix').withStyle('--ids-flat-button-size', '32px').withOutput('clicked', "searchForm.query().value.set('')").withContent(elem('ids-icon').withAttribute('name', 'close')), elem('ids-error').withContent('@for (error of searchForm.query().errors(); track error.kind) {\\n    {{ error.message }}\\n}')).build()
    };
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  decorators: [moduleMetadata({
    imports: [StateMatrix]
  })],
  parameters: {
    controls: {
      disable: true
    },
    pseudo: pseudoStates('.ids-text-input-control')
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
        \`
  })
}`,...M.parameters?.docs?.source}}}})))()}init_text_input_stories();export{j as Default,M as States,N as __namedExportsOrder,A as default};