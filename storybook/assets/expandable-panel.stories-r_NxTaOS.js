import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{C as t,P as n,S as r,V as i,c as a,fr as o,g as s,h as c,or as l}from"./core-ghoMrQs2.js";import{n as u,t as d}from"./list-item-DECcnsB3.js";import{a as f,t as p}from"./dist-DBxFy0XI.js";import{r as m,t as h}from"./public-api-BvbSBjhc.js";var g;function init_expandable_panel(){return(init_expandable_panel=e((()=>{g=`:host{transition:grid-template-rows var(--expand-duration,.3s) ease-out;grid-template-rows:0fr;display:grid}:host.open{grid-template-rows:1fr}@media (prefers-reduced-motion:reduce){:host{transition:none}}.content{gap:inherit;flex-direction:column;min-height:0;display:flex;overflow:hidden}`})))()}var _;function init_expandable_panel$1(){return(init_expandable_panel$1=e((()=>{o(),init_expandable_panel(),c(),_=class ExpandablePanel{isOpen=s.required();content=r(`content`);expandDuration=t(()=>{let e=this.content()?.nativeElement.scrollHeight??0,t=150+Math.sqrt(e)*5;return this.isOpen()?t:t*.66});static propDecorators={isOpen:[{type:i,args:[{isSignal:!0,alias:`isOpen`,required:!0}]}],content:[{type:a,args:[`content`,{isSignal:!0}]}]}},_=l([n({selector:`app-expandable-panel`,template:`<div #content class="content"><ng-content /></div>`,host:{"[class.open]":`isOpen()`,"[attr.inert]":`isOpen() ? null : ""`,"[style.--expand-duration]":`expandDuration() + "ms"`},styles:[g]})],_)})))()}var v,y,b,x;function init_expandable_panel_stories(){return(init_expandable_panel_stories=e((()=>{p(),h(),u(),init_expandable_panel$1(),v=Array.from({length:30},()=>m(2,5)),y={title:`Irrtirer/Components/Expandable Panel`,component:_,tags:[`autodocs`],decorators:[f({imports:[d]})],argTypes:{count:{description:`Number of items in the panel.`,control:{type:`range`,min:0,max:v.length},table:{category:`playground`}}}},b={args:{isOpen:!0,count:10},render:e=>({props:{...e,items:v.slice(0,e.count)},template:`
            <app-expandable-panel class="panel" [isOpen]="isOpen">
                @for (item of items; track $index) {
                    <app-list-item>{{ item }}</app-list-item>
                }
            </app-expandable-panel>
        `,styles:[`
            .panel {
                gap: 8px;
            }
        `]})},x=[`Default`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: {
        isOpen: true,
        count: 10,
    },
    render: (args) => ({
        props: { ...args, items: ITEMS.slice(0, args.count) },
        template: \`
            <app-expandable-panel class="panel" [isOpen]="isOpen">
                @for (item of items; track $index) {
                    <app-list-item>{{ item }}</app-list-item>
                }
            </app-expandable-panel>
        \`,
        styles: [
            \`
            .panel {
                gap: 8px;
            }
        \`,
        ],
    }),
}`,...b.parameters?.docs?.source}}}})))()}init_expandable_panel_stories();export{b as Default,x as __namedExportsOrder,y as default};