import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{F as t,H as n,_ as r,fr as i,g as a,vr as o}from"./core-Bscrxche.js";import{n as s,r as c,t as l}from"./_router_module-chunk-BZMUWf9H.js";import{c as u,n as d}from"./common-CJB7uI5c.js";import{n as f,t as p}from"./ids-focus-ring-DpoLJ_21.js";import{n as m,t as h}from"./ids-type-label-CDHssqY_.js";import{n as g,t as _}from"./ids-item-C6JOYA55.js";var v;function init_flat_link(){return(init_flat_link=e((()=>{v=`:host{display:inline-block}:host .ids-flat-link{gap:var(--ids-space-sm);height:var(--ids-size-control);box-sizing:border-box;padding:0 var(--ids-space-md);white-space:nowrap;--ids-item-radius:var(--ids-radius-full);--ids-item-current-fill:transparent;text-decoration:none}`})))()}var y;function init_flat_link$1(){return(init_flat_link$1=e((()=>{o(),g(),f(),m(),init_flat_link(),d(),a(),c(),y=class IdsFlatLink{link=r.required();linkType=r(`internal`);static propDecorators={link:[{type:n,args:[{isSignal:!0,alias:`link`,required:!0,transform:void 0}]}],linkType:[{type:n,args:[{isSignal:!0,alias:`linkType`,required:!1,transform:void 0}]}]}},y=i([t({selector:`ids-flat-link`,imports:[u,l,s],template:`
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