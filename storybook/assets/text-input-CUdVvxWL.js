import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{C as t,F as n,H as r,J as i,S as a,_ as o,b as s,c,fr as l,g as u,u as d,vr as f,w as p}from"./core-Bscrxche.js";import{n as m,t as h}from"./overlay-anchor-host-D5duq30l.js";import{a as g,c as _,i as v,n as y,o as b,r as x,s as S,t as C}from"./ids-type-value-S4W04Y-I.js";import{_ as w,v as T,y as E}from"./ids-hideable-label-Bwb0o6f9.js";var D;function init_text_input(){return(init_text_input=e((()=>{D=`:host{display:block}`})))()}var O;function init_text_input$1(){return(init_text_input$1=e((()=>{f(),v(),y(),init_text_input(),u(),b(),_(),T(),m(),O=class IdsTextInput{touch=a();value=s(``);label=o.required();hideLabel=o(!1,{transform:d});disabled=o(!1,{transform:d});required=o(!1,{transform:d});placeholder=o(``);invalid=o(!1,{transform:d});touched=o(!1,{transform:d});showError=p(()=>this.invalid()&&this.touched()&&!this.disabled());identifier=E(e=>`ids-text-input-${e}`);errorsId=p(()=>S(this.identifier()));formField=t.required(g);overlayAnchor=p(()=>this.formField().frame());static propDecorators={touch:[{type:i,args:[`touch`]}],value:[{type:r,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:i,args:[`valueChange`]}],label:[{type:r,args:[{isSignal:!0,alias:`label`,required:!0,transform:void 0}]}],hideLabel:[{type:r,args:[{isSignal:!0,alias:`hideLabel`,required:!1,transform:void 0}]}],disabled:[{type:r,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}],required:[{type:r,args:[{isSignal:!0,alias:`required`,required:!1,transform:void 0}]}],placeholder:[{type:r,args:[{isSignal:!0,alias:`placeholder`,required:!1,transform:void 0}]}],invalid:[{type:r,args:[{isSignal:!0,alias:`invalid`,required:!1,transform:void 0}]}],touched:[{type:r,args:[{isSignal:!0,alias:`touched`,required:!1,transform:void 0}]}],formField:[{type:c,args:[g,{isSignal:!0}]}]}},O=l([n({selector:`ids-text-input`,imports:[g],hostDirectives:[{directive:w,inputs:[`id`]}],providers:[{provide:h,useExisting:O}],template:`
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
            <input
                [value]="value()"
                (input)="value.set($any($event.target).value)"
                (blur)="touch.emit()"
                [disabled]="disabled()"
                [required]="required()"
                [placeholder]="placeholder()"
                [attr.aria-invalid]="showError() ? 'true' : null"
                [attr.aria-describedby]="showError() ? errorsId() : null"
                type="text"
                class="ids-field-control ids-type-value"
                [id]="identifier()"
            />
            <ng-content select="[idsSuffix]" ngProjectAs="[idsSuffix]" />
            <ng-content select="ids-error" ngProjectAs="ids-error" />
        </ids-form-field>
    `,styles:[x,C,D]})],O)})))()}export{init_text_input$1 as n,O as t};