import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{C as t,F as n,H as r,J as i,S as a,_ as o,c as s,g as c,pr as l,sr as u,u as d}from"./core-B0vn8olT.js";import{i as f,n as p,r as m,t as h}from"./native-control-host-CmozNjlX.js";import{n as g,t as _}from"./ids-focus-ring-9GBqjdFJ.js";import{n as v,t as y}from"./ids-type-label-COQshSaS.js";var b;function init_flat_button(){return(init_flat_button=e((()=>{b=`:host{--ids-action-size:var(--ids-flat-button-size,var(--ids-size-control));--ids-action-padding-inline:max(0px, calc((var(--ids-action-size) - var(--ids-icon-size,1lh)) / 2 + var(--ids-space-xs)));--ids-action-color:var(--ids-flat-button-content-color,var(--ids-color-text-secondary));--ids-icon-container-margin-inline:calc(-1 * var(--ids-space-xs))}`})))()}var x;function init_flat_button$1(){return(init_flat_button$1=e((()=>{l(),f(),g(),v(),init_flat_button(),c(),p(),x=class IdsFlatButton{clicked=a();disabled=o(!1,{transform:d});type=o(`button`);ariaLabel=o(``);nativeControl=t.required(`control`);static propDecorators={clicked:[{type:i,args:[`clicked`]}],disabled:[{type:r,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}],type:[{type:r,args:[{isSignal:!0,alias:`type`,required:!1,transform:void 0}]}],ariaLabel:[{type:r,args:[{isSignal:!0,alias:`ariaLabel`,required:!1,transform:void 0}]}],nativeControl:[{type:s,args:[`control`,{isSignal:!0}]}]}},x=u([n({selector:`ids-flat-button`,providers:[{provide:h,useExisting:x}],template:`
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