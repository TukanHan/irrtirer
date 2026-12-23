import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{a as t,s as n}from"./iframe-CyW6TmiR.js";import{C as r,P as i,V as a,bn as o,d as s,fr as c,g as l,h as u,or as d,r as f}from"./core-ghoMrQs2.js";import{n as p,t as m}from"./list-item-BZGqyugS.js";import{a as h,t as g}from"./dist-DBxFy0XI.js";import{n as _,t as v}from"./icon-BK6bpawG.js";import{p as y,s as b}from"./_browser-chunk-n4b9Xjcx.js";import{n as x,t as S}from"./elem-builder-C1NrXFOM.js";import{n as C,t as w}from"./flat-button-DM98ZvzF.js";import{r as T,t as E}from"./public-api-BvbSBjhc.js";var D;function init_paged_list(){return(init_paged_list=e((()=>{c(),b(),u(),n(),C(),D=class PagedList{template=s.required(`element`);pageSize=l(50);items=l.required();page=o(1);itemsToShow=r(()=>{let e=this.pageSize(),t=(this.page()-1)*e;return this.items().slice(t,t+e)});hasPreviousPage=r(()=>this.page()>1);previousPageNumbers=r(()=>{let e=(this.page()-2)*this.pageSize()+1,t=(this.page()-1)*this.pageSize();return{from:Math.max(e,1),to:Math.min(t,this.items().length)}});hasNextPage=r(()=>this.page()*this.pageSize()<this.items().length);nextPageNumbers=r(()=>{let e=this.page()*this.pageSize()+1,t=(this.page()+1)*this.pageSize();return{from:Math.min(e,this.items().length),to:Math.min(t,this.items().length)}});goToPreviousPage(){this.hasPreviousPage()&&this.page.update(e=>e-1)}goToNextPage(){this.hasNextPage()&&this.page.update(e=>e+1)}static propDecorators={template:[{type:f,args:[`element`,{isSignal:!0}]}],pageSize:[{type:a,args:[{isSignal:!0,alias:`pageSize`,required:!1}]}],items:[{type:a,args:[{isSignal:!0,alias:`items`,required:!0}]}]}},D=d([i({selector:`app-paged-list`,imports:[y,w,t],template:`
        @if (hasPreviousPage()) {
            @let previousPages = previousPageNumbers();
            <ids-flat-button
                class="button-size-9 [--ids-flat-button-fill:var(--color-surface-item)] [--ids-flat-button-radius:var(--ids-radius-sm)]"
                (clicked)="goToPreviousPage()"
            >
                {{ 'common.previousElements' | translate }} {{ previousPages.from }}-{{ previousPages.to }}
            </ids-flat-button>
        }

        @for (item of itemsToShow(); track $index) {
            <ng-container [ngTemplateOutlet]="template()" [ngTemplateOutletContext]="{ $implicit: item }" />
        }

        @if (hasNextPage()) {
            @let nextPages = nextPageNumbers();
            <ids-flat-button
                class="button-size-9 [--ids-flat-button-fill:var(--color-surface-item)] [--ids-flat-button-radius:var(--ids-radius-sm)]"
                (clicked)="goToNextPage()"
            >
                {{ 'common.nextElements' | translate }} {{ nextPages.from }}-{{ nextPages.to }}
            </ids-flat-button>
        }
    `,host:{class:`flex flex-col gap-1.5`}})],D)})))()}var O,k,A,j,M;function init_paged_list_stories(){return(init_paged_list_stories=e((()=>{g(),C(),_(),E(),x(),p(),init_paged_list(),O=50,k=Array.from({length:O},()=>T(2,5)),A={title:`Irrtirer/Components/Paged List`,component:D,tags:[`autodocs`],decorators:[h({imports:[m,w,v]})],argTypes:{itemCount:{description:"Number of items passed to `items`.",control:{type:`range`,min:0,max:O},table:{category:`playground`}},items:{control:!1}}},j={args:{itemCount:20,pageSize:5},render:e=>{let t=S(`span`).withClass(`block-label-sm`).withContent(`{{ item }}`),n=S(`ids-flat-button`).withAttribute(`actions`).withClass(`button-size-8`,`button-content-fg-muted`).withInput(`ariaLabel`,`Lorem ipsum`).withContent(S(`ids-icon`).withClass(`icon-weight-400`).withInput(`name`,`more_vert`)),r=S(`ng-template`).withAttribute(`#element`).withAttribute(`let-item`).withContent(S(`app-list-item`).withContent(t,n));return{props:{...e,items:k.slice(0,e.itemCount)},template:S(`app-paged-list`).withBinding(`items`,`items`).withInput(`pageSize`,e.pageSize,50).withContent(r).build()}}},M=[`Default`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
    args: {
        itemCount: 20,
        pageSize: 5,
    },
    render: (args) => {
        const label = elem('span').withClass('block-label-sm').withContent('{{ item }}');

        const actionButton = elem('ids-flat-button')
            .withAttribute('actions')
            .withClass('button-size-8', 'button-content-fg-muted')
            .withInput('ariaLabel', 'Lorem ipsum')
            .withContent(elem('ids-icon').withClass('icon-weight-400').withInput('name', 'more_vert'));

        const itemTemplate = elem('ng-template')
            .withAttribute('#element')
            .withAttribute('let-item')
            .withContent(elem('app-list-item').withContent(label, actionButton));

        return {
            props: { ...args, items: ITEMS.slice(0, args.itemCount) },
            template: elem('app-paged-list').withBinding('items', 'items').withInput('pageSize', args.pageSize, 50).withContent(itemTemplate).build(),
        };
    },
}`,...j.parameters?.docs?.source}}}})))()}init_paged_list_stories();export{j as Default,M as __namedExportsOrder,A as default};