import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{An as t,F as n,bn as r,fr as i,g as a,jn as o,vr as s}from"./core-Bscrxche.js";import{i as c,t as l}from"./rxjs-interop-BBOVERYS.js";import{a as u,c as d,i as f,l as p,o as m,r as h,s as g}from"./_router_module-chunk-C6HOOJwM.js";import{n as _,t as v}from"./filter-CyPlVWeG.js";import{n as y,t as b}from"./icon-C2hrDeD2.js";import{i as x,n as S,o as C,r as w}from"./iframe-D5w6jRu1.js";import{a as T,n as E,t as D}from"./public-api-CoVlUNWh.js";import{n as O,t as k}from"./elem-builder-Cho_rnz6.js";import{n as A,t as j}from"./flat-link-DdJWKx13.js";var M,N,P,F,I;function init_flat_link_stories(){return(init_flat_link_stories=e((()=>{s(),a(),l(),p(),h(),S(),_(),t(),y(),D(),O(),A(),M=class FlatLinkDestinationStory{router=r(g);currentUrl=c(this.router.events.pipe(v(e=>e instanceof m),o(e=>e.urlAfterRedirects)),{initialValue:this.router.url})},M=i([n({template:`<code>{{ currentUrl() }}</code>`})],M),N={title:`Design System/Action/Flat Link`,component:j,tags:[`autodocs`],decorators:[w({providers:[f([{path:`**`,component:M}],u())]}),C({imports:[b,M,d]}),x(e=>`
                ${e}
                @if (linkType === 'internal') {
                    <br />
                    <router-outlet />
                }
            `)],parameters:{docs:{source:{excludeDecorators:!0}}},argTypes:{layout:{description:`What the link content holds: an icon, text, or both.`,control:`inline-radio`,options:[`Icon`,`Text`,`Icon & Text`],table:{category:`playground`}},iconName:{description:"Material Symbols name of the projected `ids-icon`.",control:`text`,if:{arg:`layout`,neq:`Text`},table:{category:`playground`}},text:{description:`Projected text.`,control:`text`,if:{arg:`layout`,neq:`Icon`},table:{category:`playground`}}}},P={args:{link:`https://example.com`,linkType:`external`,layout:`Icon & Text`,iconName:`open_in_new`,text:`Lorem ipsum`},render:e=>({props:e,template:k(`ids-flat-link`).withInput(`link`,e.link).withInput(`linkType`,e.linkType,`internal`).withContent(e.layout!==`Text`&&k(`ids-icon`).withAttribute(`name`,e.iconName),e.layout!==`Icon`&&e.text).build()})},F={decorators:[C({imports:[E]})],parameters:{controls:{disable:!0},pseudo:T(`a`)},render:()=>({props:{sections:[{name:`default`,link:`/lorem`}],states:[`rest`,`hover`,`focus-visible`,`active`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <ids-flat-link [link]="section.link">
                        <ids-icon name="home" />
                        {{ state }}
                    </ids-flat-link>
                </ng-template>
            </sb-state-matrix>
        `})},I=[`Default`,`States`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    link: 'https://example.com',
    linkType: 'external',
    layout: 'Icon & Text',
    iconName: 'open_in_new',
    text: 'Lorem ipsum'
  },
  render: args => ({
    props: args,
    template: elem('ids-flat-link').withInput('link', args.link).withInput('linkType', args.linkType, 'internal').withContent(args.layout !== 'Text' && elem('ids-icon').withAttribute('name', args.iconName), args.layout !== 'Icon' && args.text).build()
  })
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  decorators: [moduleMetadata({
    imports: [StateMatrix]
  })],
  parameters: {
    controls: {
      disable: true
    },
    pseudo: pseudoStates('a')
  },
  render: () => ({
    props: {
      sections: [{
        name: 'default',
        link: '/lorem'
      }],
      states: ['rest', 'hover', 'focus-visible', 'active']
    },
    template: \`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <ids-flat-link [link]="section.link">
                        <ids-icon name="home" />
                        {{ state }}
                    </ids-flat-link>
                </ng-template>
            </sb-state-matrix>
        \`
  })
}`,...F.parameters?.docs?.source}}}})))()}init_flat_link_stories();export{P as Default,F as States,I as __namedExportsOrder,N as default};