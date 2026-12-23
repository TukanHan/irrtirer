import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{P as t,V as n,fr as r,g as i,h as a,or as o}from"./core-ghoMrQs2.js";import{n as s,r as c,t as l}from"./_router_module-chunk-Z9zt0xFQ.js";import{p as u,s as d}from"./_browser-chunk-n4b9Xjcx.js";import{n as f,t as p}from"./ids-focus-ring-CD8G1nk1.js";import{n as m,t as h}from"./ids-type-label-BCYkZGvx.js";import{n as g,t as _}from"./ids-item-BcJ3Y98e.js";var v;function init_flat_link(){return(init_flat_link=e((()=>{v=`:host{display:inline-block}:host .ids-flat-link{gap:var(--ids-space-sm);height:var(--ids-size-control);box-sizing:border-box;padding:0 var(--ids-space-md);white-space:nowrap;--ids-item-radius:var(--ids-radius-full);--ids-item-current-fill:transparent;text-decoration:none}`})))()}var y;function init_flat_link$1(){return(init_flat_link$1=e((()=>{r(),g(),f(),m(),init_flat_link(),d(),a(),c(),y=class IdsFlatLink{link=i.required();linkType=i(`internal`);static propDecorators={link:[{type:n,args:[{isSignal:!0,alias:`link`,required:!0}]}],linkType:[{type:n,args:[{isSignal:!0,alias:`linkType`,required:!1}]}]}},y=o([t({selector:`ids-flat-link`,imports:[u,l,s],template:`
        <ng-template #linkContent>
            <ng-content />
        </ng-template>

        @if (linkType() === 'external') {
            <a class="ids-flat-link ids-item ids-focus-ring ids-type-label" [href]="link()" target="_blank" rel="noopener noreferrer">
                <ng-container [ngTemplateOutlet]="linkContent" />
            </a>
        } @else {
            <a class="ids-flat-link ids-item ids-focus-ring ids-type-label" [routerLink]="link()" routerLinkActive ariaCurrentWhenActive="page">
                <ng-container [ngTemplateOutlet]="linkContent" />
            </a>
        }
    `,styles:[_,p,h,v]})],y)})))()}export{init_flat_link$1 as n,y as t};