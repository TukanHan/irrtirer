import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{$ as t,Bt as n,Ci as r,Et as i,Ft as a,Kn as o,Ti as s,bt as c,c as l,f as u,gt as d,i as f,nt as p,u as m,ut as h,yt as g}from"./iframe-aVeiFqNY.js";import{n as _,t as v}from"./flat-button-9L0pJZlF.js";var y;function init_scrollable_list(){return(init_scrollable_list=e((()=>{y=`:host{flex-direction:column;gap:6px;display:flex}`})))()}var b;function init_scrollable_list$1(){return(init_scrollable_list$1=e((()=>{s(),init_scrollable_list(),t(),g(),u(),_(),b=class ScrollableList{template=d.required(`element`);pageSize=c(50);items=c.required();page=o(1);itemsToShow=i(()=>{let e=this.pageSize(),t=(this.page()-1)*e;return this.items().slice(t,t+e)});hasPreviousPage=i(()=>this.page()>1);previousPageNumbers=i(()=>{let e=(this.page()-2)*this.pageSize()+1,t=(this.page()-1)*this.pageSize();return{from:Math.max(e,1),to:Math.min(t,this.items().length)}});hasNextPage=i(()=>this.page()*this.pageSize()<this.items().length);nextPageNumbers=i(()=>{let e=this.page()*this.pageSize()+1,t=(this.page()+1)*this.pageSize();return{from:Math.min(e,this.items().length),to:Math.min(t,this.items().length)}});goToPreviousPage(){this.hasPreviousPage()&&this.page.update(e=>e-1)}goToNextPage(){this.hasNextPage()&&this.page.update(e=>e+1)}static propDecorators={template:[{type:h,args:[`element`,{isSignal:!0}]}],pageSize:[{type:n,args:[{isSignal:!0,alias:`pageSize`,required:!1}]}],items:[{type:n,args:[{isSignal:!0,alias:`items`,required:!0}]}]}},b=r([a({selector:`app-scrollable-list`,imports:[p,v,m],template:`
        @if (hasPreviousPage()) {
            @let previousPages = previousPageNumbers();
            <ids-flat-button class="page-button" (clicked)="goToPreviousPage()">
                {{ 'common.previousElements' | translate }} {{ previousPages.from }}-{{ previousPages.to }}
            </ids-flat-button>
        }

        @for (item of itemsToShow(); track $index) {
            <ng-container [ngTemplateOutlet]="template()" [ngTemplateOutletContext]="{ $implicit: item }" />
        }

        @if (hasNextPage()) {
            @let nextPages = nextPageNumbers();
            <ids-flat-button class="page-button" (clicked)="goToNextPage()">
                {{ 'common.nextElements' | translate }} {{ nextPages.from }}-{{ nextPages.to }}
            </ids-flat-button>
        }
    `,styles:[y]})],b)})))()}var x,S,C,w;function init_scrollable_list_stories(){return(init_scrollable_list_stories=e((()=>{s(),g(),f(),init_scrollable_list$1(),x=class DummyItemComponent{},x=r([a({selector:`app-dummy-item`,template:`<ng-content />`,host:{class:`list-item-box`}})],x),S={title:`Komponenty/Scrollable List`,component:b,tags:[`autodocs`],decorators:[l({imports:[x]})]},C={args:{items:Array.from({length:20},(e,t)=>`Item ${t+1}`),pageSize:5},render:e=>({props:e,template:`
            <app-scrollable-list [items]="items" [pageSize]="pageSize">
                <ng-template #element let-item>
                    <app-dummy-item>{{ item }}</app-dummy-item>
                </ng-template>
            </app-scrollable-list>
        `})},w=[`Default`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: {
        items: Array.from({ length: 20 }, (_, i) => \`Item \${i + 1}\`),
        pageSize: 5,
    },
    render: (args) => ({
        props: args,
        template: \`
            <app-scrollable-list [items]="items" [pageSize]="pageSize">
                <ng-template #element let-item>
                    <app-dummy-item>{{ item }}</app-dummy-item>
                </ng-template>
            </app-scrollable-list>
        \`,
    }),
}`,...C.parameters?.docs?.source}}}})))()}init_scrollable_list_stories();export{C as Default,w as __namedExportsOrder,S as default};