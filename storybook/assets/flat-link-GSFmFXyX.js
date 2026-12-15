import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{$ as t,Bt as n,Ci as r,Ft as i,Ti as a,bt as o,nt as s,yt as c}from"./iframe-aVeiFqNY.js";import{n as l,r as u,t as d}from"./_router_module-chunk-B9OC6rRX.js";import{n as f,t as p}from"./ids-focus-ring-BMqLYQeW.js";import{n as m,t as h}from"./ids-type-label-BCYkZGvx.js";import{n as g,t as _}from"./ids-item-B9DXFcUr.js";var v;function init_flat_link(){return(init_flat_link=e((()=>{v=`:host{display:inline-block}:host .ids-flat-link{gap:var(--ids-space-sm);height:var(--ids-size-control);box-sizing:border-box;padding:0 var(--ids-space-md);white-space:nowrap;--ids-item-radius:var(--ids-radius-full);--ids-item-current-fill:transparent;text-decoration:none}`})))()}var y;function init_flat_link$1(){return(init_flat_link$1=e((()=>{a(),g(),f(),m(),init_flat_link(),t(),c(),u(),y=class IdsFlatLink{link=o.required();linkType=o(`internal`);static propDecorators={link:[{type:n,args:[{isSignal:!0,alias:`link`,required:!0}]}],linkType:[{type:n,args:[{isSignal:!0,alias:`linkType`,required:!1}]}]}},y=r([i({selector:`ids-flat-link`,imports:[s,d,l],template:`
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