import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{i as t,o as n}from"./iframe-DKC6Ij4R.js";import{A as r,C as i,D as a,P as o,V as s,d as c,fr as l,g as u,h as d,or as f,r as p}from"./core-ghoMrQs2.js";import{n as m,t as h}from"./list-item-D1ZICtNt.js";import{a as g,t as _}from"./dist-DBxFy0XI.js";import{n as v,t as y}from"./icon-B2RqcQQu.js";import{p as b,s as x}from"./_browser-chunk-n4b9Xjcx.js";import{n as S,t as C}from"./elem-builder-C1NrXFOM.js";import{n as w,t as T}from"./flat-button-BU3hjwgp.js";import{r as E,t as D}from"./public-api-BvbSBjhc.js";var O;function init_paged_list(){return(init_paged_list=e((()=>{l(),x(),d(),n(),w(),O=class PagedList{template=c.required(`element`);pageSize=u(50);items=u.required();shownItem=u(null);page=a({source:this.shownItem,computation:(e,t)=>r(()=>this.findPageOf(e))??t?.value??1});itemsToShow=i(()=>{let e=this.pageSize(),t=(this.page()-1)*e;return this.items().slice(t,t+e)});hasPreviousPage=i(()=>this.page()>1);previousPageNumbers=i(()=>{let e=(this.page()-2)*this.pageSize()+1,t=(this.page()-1)*this.pageSize();return{from:Math.max(e,1),to:Math.min(t,this.items().length)}});hasNextPage=i(()=>this.page()*this.pageSize()<this.items().length);nextPageNumbers=i(()=>{let e=this.page()*this.pageSize()+1,t=(this.page()+1)*this.pageSize();return{from:Math.min(e,this.items().length),to:Math.min(t,this.items().length)}});findPageOf(e){let t=this.items().findIndex(t=>t===e);return t===-1?null:Math.floor(t/this.pageSize())+1}goToPreviousPage(){this.hasPreviousPage()&&this.page.update(e=>e-1)}goToNextPage(){this.hasNextPage()&&this.page.update(e=>e+1)}static propDecorators={template:[{type:p,args:[`element`,{isSignal:!0}]}],pageSize:[{type:s,args:[{isSignal:!0,alias:`pageSize`,required:!1}]}],items:[{type:s,args:[{isSignal:!0,alias:`items`,required:!0}]}],shownItem:[{type:s,args:[{isSignal:!0,alias:`shownItem`,required:!1}]}]}},O=f([o({selector:`app-paged-list`,imports:[b,T,t],template:`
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
    `,host:{class:`flex flex-col gap-1.5`}})],O)})))()}var k,A,j,M,N;function init_paged_list_stories(){return(init_paged_list_stories=e((()=>{_(),w(),v(),D(),S(),m(),init_paged_list(),k=50,A=Array.from({length:k},()=>E(2,5)),j={title:`Irrtirer/Components/Paged List`,component:O,tags:[`autodocs`],decorators:[g({imports:[h,T,y]})],argTypes:{itemCount:{description:"Number of items passed to `items`.",control:{type:`range`,min:0,max:k},table:{category:`playground`}},items:{control:!1}}},M={args:{itemCount:20,pageSize:5},render:e=>{let t=C(`ids-flat-button`).withAttribute(`actions`).withClass(`button-size-8`,`button-content-fg-muted`).withInput(`ariaLabel`,`Lorem ipsum`).withContent(C(`ids-icon`).withClass(`icon-weight-400`).withInput(`name`,`more_vert`)),n=C(`ng-template`).withAttribute(`#element`).withAttribute(`let-item`).withContent(C(`app-list-item`).withContent(`{{ item }}`,t));return{props:{...e,items:A.slice(0,e.itemCount)},template:C(`app-paged-list`).withBinding(`items`,`items`).withInput(`pageSize`,e.pageSize,50).withContent(n).build()}}},N=[`Default`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
    args: {
        itemCount: 20,
        pageSize: 5,
    },
    render: (args) => {
        const actionButton = elem('ids-flat-button')
            .withAttribute('actions')
            .withClass('button-size-8', 'button-content-fg-muted')
            .withInput('ariaLabel', 'Lorem ipsum')
            .withContent(elem('ids-icon').withClass('icon-weight-400').withInput('name', 'more_vert'));

        const itemTemplate = elem('ng-template')
            .withAttribute('#element')
            .withAttribute('let-item')
            .withContent(elem('app-list-item').withContent('{{ item }}', actionButton));

        return {
            props: { ...args, items: ITEMS.slice(0, args.itemCount) },
            template: elem('app-paged-list').withBinding('items', 'items').withInput('pageSize', args.pageSize, 50).withContent(itemTemplate).build(),
        };
    },
}`,...M.parameters?.docs?.source}}}})))()}init_paged_list_stories();export{M as Default,N as __namedExportsOrder,j as default};