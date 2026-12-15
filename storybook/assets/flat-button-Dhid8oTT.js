import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{Bt as t,Ci as n,Ft as r,Ti as i,Tt as a,Ut as o,bt as s,ht as c,pt as l,wt as u,yt as d}from"./iframe-BAVatGW7.js";import{i as f,n as p,r as m,t as h}from"./native-control-host-eNmoNv4t.js";import{n as g,t as _}from"./ids-focus-ring-BMqLYQeW.js";import{n as v,t as y}from"./ids-type-label-BCYkZGvx.js";var b;function init_flat_button(){return(init_flat_button=e((()=>{b=`:host{--ids-action-size:var(--ids-flat-button-size,var(--ids-size-control));--ids-action-padding-inline:max(0px, calc((var(--ids-action-size) - var(--ids-icon-size,1lh)) / 2 + var(--ids-space-xs)));--ids-action-color:var(--ids-flat-button-content-color,var(--ids-color-text-secondary));--ids-icon-container-margin-inline:calc(-1 * var(--ids-space-xs))}`})))()}var x;function init_flat_button$1(){return(init_flat_button$1=e((()=>{i(),f(),g(),v(),init_flat_button(),d(),p(),x=class IdsFlatButton{clicked=u();disabled=s(!1,{transform:c});type=s(`button`);ariaLabel=s(``);nativeControl=a.required(`control`);static propDecorators={clicked:[{type:o,args:[`clicked`]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],type:[{type:t,args:[{isSignal:!0,alias:`type`,required:!1}]}],ariaLabel:[{type:t,args:[{isSignal:!0,alias:`ariaLabel`,required:!1}]}],nativeControl:[{type:l,args:[`control`,{isSignal:!0}]}]}},x=n([r({selector:`ids-flat-button`,providers:[{provide:h,useExisting:x}],template:`
        <button
            #control
            class="ids-action ids-focus-ring ids-type-label"
            [disabled]="disabled()"
            [type]="type()"
            [attr.aria-label]="ariaLabel() || null"
            (click)="clicked.emit($event)"
        >
            <ng-content />
        </button>
    `,styles:[m,_,y,b]})],x)})))()}export{init_flat_button$1 as n,x as t};