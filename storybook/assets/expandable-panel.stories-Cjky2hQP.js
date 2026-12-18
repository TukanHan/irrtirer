import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{C as t,P as n,R as r,V as i,fr as a,g as o,h as s,mn as c,or as l}from"./core-ghoMrQs2.js";import{n as u,t as d}from"./list-item-CD-6AHr7.js";import{a as f,t as p}from"./dist-DBxFy0XI.js";import{r as m,t as h}from"./public-api-BvbSBjhc.js";var g;function init_expandable_panel(){return(init_expandable_panel=e((()=>{g=`:host{interpolate-size:allow-keywords;height:0;transition:height var(--expand-duration,.3s) ease-out;flex-direction:column;display:flex;overflow:hidden}:host.open{height:auto}`})))()}var _;function init_expandable_panel$1(){return(init_expandable_panel$1=e((()=>{a(),init_expandable_panel(),s(),_=class ExpandablePanel{isOpen=o.required();elementRef=c(r);expandDuration=t(()=>{let e=this.elementRef.nativeElement.scrollHeight,t=150+Math.sqrt(e)*5;return this.isOpen()?t:t*.66});static propDecorators={isOpen:[{type:i,args:[{isSignal:!0,alias:`isOpen`,required:!0}]}]}},_=l([n({selector:`app-expandable-panel`,template:`<ng-content />`,host:{"[class.open]":`isOpen()`,"[style.--expand-duration]":`expandDuration() + "ms"`},styles:[g]})],_)})))()}var v,y,b,x;function init_expandable_panel_stories(){return(init_expandable_panel_stories=e((()=>{p(),h(),u(),init_expandable_panel$1(),v=Array.from({length:30},()=>m(2,5)),y={title:`Komponenty/Expandable Panel`,component:_,tags:[`autodocs`],decorators:[f({imports:[d]})],argTypes:{count:{description:`Number of items in the panel.`,control:{type:`range`,min:0,max:v.length},table:{category:`playground`}}}},b={args:{isOpen:!0,count:10},render:e=>({props:{...e,items:v.slice(0,e.count)},template:`
            <app-expandable-panel class="panel" [isOpen]="isOpen">
                @for (item of items; track $index) {
                    <app-list-item>{{ item }}</app-list-item>
                }
            </app-expandable-panel>
        `,styles:[`
            .panel {
                display: flex;
                flex-direction: column;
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
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
        \`,
        ],
    }),
}`,...b.parameters?.docs?.source}}}})))()}init_expandable_panel_stories();export{b as Default,x as __namedExportsOrder,y as default};