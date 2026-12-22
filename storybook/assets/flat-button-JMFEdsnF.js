import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{P as t,S as n,V as r,c as i,fr as a,g as o,h as s,or as c,q as l,u,x as d}from"./core-ghoMrQs2.js";import{i as f,n as p,r as m,t as h}from"./native-control-host-WLccBZGz.js";import{n as g,t as _}from"./ids-focus-ring-U7GedxVY.js";import{n as v,t as y}from"./ids-type-label-BCYkZGvx.js";var b;function init_flat_button(){return(init_flat_button=e((()=>{b=`:host{--ids-action-size:var(--ids-flat-button-size,var(--ids-size-control));--ids-action-padding-inline:max(0px, calc((var(--ids-action-size) - var(--ids-icon-size,1lh)) / 2 + var(--ids-space-xs)));--ids-action-radius:var(--ids-flat-button-radius,var(--ids-radius-full));--ids-action-fill:var(--ids-flat-button-fill,transparent);--ids-action-fill-hover:color-mix(in srgb, var(--ids-color-tint) calc(var(--ids-tint-hover) * 100%), var(--ids-action-fill));--ids-action-fill-press:color-mix(in srgb, var(--ids-color-tint) calc(var(--ids-tint-press) * 100%), var(--ids-action-fill));--ids-action-color:var(--ids-flat-button-content-color,var(--ids-color-text-secondary));--ids-icon-container-margin-inline:calc(-1 * var(--ids-space-xs))}`})))()}var x;function init_flat_button$1(){return(init_flat_button$1=e((()=>{a(),f(),g(),v(),init_flat_button(),s(),p(),x=class IdsFlatButton{clicked=d();disabled=o(!1,{transform:u});type=o(`button`);ariaLabel=o(``);expanded=o(void 0);pressed=o(void 0);nativeControl=n.required(`control`);static propDecorators={clicked:[{type:l,args:[`clicked`]}],disabled:[{type:r,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],type:[{type:r,args:[{isSignal:!0,alias:`type`,required:!1}]}],ariaLabel:[{type:r,args:[{isSignal:!0,alias:`ariaLabel`,required:!1}]}],expanded:[{type:r,args:[{isSignal:!0,alias:`expanded`,required:!1}]}],pressed:[{type:r,args:[{isSignal:!0,alias:`pressed`,required:!1}]}],nativeControl:[{type:i,args:[`control`,{isSignal:!0}]}]}},x=c([t({selector:`ids-flat-button`,providers:[{provide:h,useExisting:x}],template:`
        <button
            #control
            class="ids-action ids-focus-ring ids-type-label"
            [disabled]="disabled()"
            [type]="type()"
            [attr.aria-label]="ariaLabel() || null"
            [attr.aria-expanded]="expanded()"
            [attr.aria-pressed]="pressed()"
            (click)="clicked.emit($event)"
        >
            <ng-content />
        </button>
    `,styles:[m,_,y,b]})],x)})))()}export{init_flat_button$1 as n,x as t};