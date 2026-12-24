import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{C as t,P as n,S as r,V as i,c as a,fr as o,g as s,h as c,or as l,q as u,u as d,x as f,y as p}from"./core-ghoMrQs2.js";import{i as m,r as h}from"./tooltip-CFm4-2dQ.js";import{a as g,i as _,l as v,n as y,o as b,r as x,t as S,u as C}from"./ids-type-value-CpUa_NpC.js";import{g as w,h as T,m as E}from"./ids-hideable-label-BBC2Ldrz.js";var D;function init_text_input(){return(init_text_input=e((()=>{D=`:host{display:block}`})))()}var O;function init_text_input$1(){return(init_text_input$1=e((()=>{o(),_(),y(),init_text_input(),c(),b(),C(),T(),m(),O=class IdsTextInput{touch=f();value=p(``);label=s.required();hideLabel=s(!1,{transform:d});disabled=s(!1,{transform:d});readonly=s(!1,{transform:d});required=s(!1,{transform:d});placeholder=s(``);invalid=s(!1,{transform:d});touched=s(!1,{transform:d});showError=t(()=>this.invalid()&&this.touched()&&!this.disabled()&&!this.readonly());identifier=w(e=>`ids-text-input-${e}`);errorsId=t(()=>v(this.identifier()));formField=r.required(g);overlayAnchor=t(()=>this.formField().frame());static propDecorators={touch:[{type:u,args:[`touch`]}],value:[{type:i,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:u,args:[`valueChange`]}],label:[{type:i,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:i,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:i,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],readonly:[{type:i,args:[{isSignal:!0,alias:`readonly`,required:!1}]}],required:[{type:i,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:i,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:i,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:i,args:[{isSignal:!0,alias:`touched`,required:!1}]}],formField:[{type:a,args:[g,{isSignal:!0}]}]}},O=l([n({selector:`ids-text-input`,imports:[g],hostDirectives:[{directive:E,inputs:[`id`]}],providers:[{provide:h,useExisting:O}],template:`
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
            <input
                [value]="value()"
                (input)="value.set($any($event.target).value)"
                (blur)="touch.emit()"
                [disabled]="disabled()"
                [readonly]="readonly()"
                [attr.aria-readonly]="readonly() ? 'true' : null"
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
    `,styles:[x,S,D]})],O)})))()}export{init_text_input$1 as n,O as t};