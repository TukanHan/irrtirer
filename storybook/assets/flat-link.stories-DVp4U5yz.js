import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{P as t,Tn as n,fr as r,h as i,mn as a,or as o,wn as s}from"./core-ghoMrQs2.js";import{i as c,t as l}from"./rxjs-interop-BUL_Xd_v.js";import{a as u,c as d,i as f,l as p,o as m,r as h,s as g}from"./_router_module-chunk-CY0yZSar.js";import{a as _,b as v,n as y,r as b,t as x,x as S}from"./dist-DBxFy0XI.js";import{n as C,t as w}from"./icon-BK6bpawG.js";import{a as T,n as E,t as D}from"./public-api-ClBV8a6f.js";import{n as O,t as k}from"./elem-builder-C1NrXFOM.js";import{n as A,t as j}from"./flat-link-DJIcd1IT.js";var M,N,P,F,I;function init_flat_link_stories(){return(init_flat_link_stories=e((()=>{r(),i(),l(),p(),h(),x(),S(),s(),C(),D(),O(),A(),M=class FlatLinkDestinationStory{router=a(g);currentUrl=c(this.router.events.pipe(v(e=>e instanceof m),n(e=>e.urlAfterRedirects)),{initialValue:this.router.url})},M=o([t({template:`<code>{{ currentUrl() }}</code>`})],M),N={title:`Design System/Action/Flat Link`,component:j,tags:[`autodocs`,`archetype:action`],decorators:[y({providers:[f([{path:`**`,component:M}],u())]}),_({imports:[w,M,d]}),b(e=>`
                ${e}
                @if (linkType === 'internal') {
                    <br />
                    <router-outlet />
                }
            `)],parameters:{docs:{source:{excludeDecorators:!0}}},argTypes:{layout:{description:`What the link content holds: an icon, text, or both.`,control:`inline-radio`,options:[`Icon`,`Text`,`Icon & Text`],table:{category:`playground`}},iconName:{description:"Material Symbols name of the projected `ids-icon`.",control:`text`,if:{arg:`layout`,neq:`Text`},table:{category:`playground`}},text:{description:`Projected text.`,control:`text`,if:{arg:`layout`,neq:`Icon`},table:{category:`playground`}}}},P={args:{link:`https://example.com`,linkType:`external`,layout:`Icon & Text`,iconName:`open_in_new`,text:`Lorem ipsum`},render:e=>({props:e,template:k(`ids-flat-link`).withInput(`link`,e.link).withInput(`linkType`,e.linkType,`internal`).withContent(e.layout!==`Text`&&k(`ids-icon`).withAttribute(`name`,e.iconName),e.layout!==`Icon`&&e.text).build()})},F={decorators:[_({imports:[E]})],parameters:{controls:{disable:!0},pseudo:T(`a`)},render:()=>({props:{sections:[{name:`default`,link:`/lorem`}],states:[`rest`,`hover`,`focus-visible`,`active`]},template:`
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
        text: 'Lorem ipsum',
    },
    render: (args) => ({
        props: args,
        template: elem('ids-flat-link')
            .withInput('link', args.link)
            .withInput('linkType', args.linkType, 'internal')
            .withContent(args.layout !== 'Text' && elem('ids-icon').withAttribute('name', args.iconName), args.layout !== 'Icon' && args.text)
            .build(),
    }),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('a'),
    },
    render: () => ({
        props: {
            sections: [{ name: 'default', link: '/lorem' }],
            states: ['rest', 'hover', 'focus-visible', 'active'],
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
        \`,
    }),
}`,...F.parameters?.docs?.source}}}})))()}init_flat_link_stories();export{P as Default,F as States,I as __namedExportsOrder,N as default};