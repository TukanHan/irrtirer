import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{Bt as t,Ci as n,Et as r,Ft as i,St as a,Ti as o,Tt as s,Ut as c,bt as l,ht as u,pt as d,wt as f,yt as p}from"./iframe-BAVatGW7.js";import{i as m,r as h}from"./tooltip-yjI9FKxx.js";import{a as g,i as _,l as v,n as y,o as b,r as x,t as S,u as C}from"./ids-type-value-BH8wu1w2.js";import{h as w,m as T,p as E}from"./ids-hideable-label-D-2W6RUI.js";var D;function init_text_input(){return(init_text_input=e((()=>{D=`:host{display:block}`})))()}var O;function init_text_input$1(){return(init_text_input$1=e((()=>{o(),_(),y(),init_text_input(),p(),b(),C(),T(),m(),O=class IdsTextInput{touch=f();value=a(``);label=l.required();hideLabel=l(!1,{transform:u});disabled=l(!1,{transform:u});required=l(!1,{transform:u});placeholder=l(``);invalid=l(!1,{transform:u});touched=l(!1,{transform:u});showError=r(()=>this.invalid()&&this.touched()&&!this.disabled());identifier=w(e=>`ids-text-input-${e}`);errorsId=r(()=>v(this.identifier()));formField=s.required(g);overlayAnchor=r(()=>this.formField().frame());static propDecorators={touch:[{type:c,args:[`touch`]}],value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:c,args:[`valueChange`]}],label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],hideLabel:[{type:t,args:[{isSignal:!0,alias:`hideLabel`,required:!1}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],required:[{type:t,args:[{isSignal:!0,alias:`required`,required:!1}]}],placeholder:[{type:t,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],invalid:[{type:t,args:[{isSignal:!0,alias:`invalid`,required:!1}]}],touched:[{type:t,args:[{isSignal:!0,alias:`touched`,required:!1}]}],formField:[{type:d,args:[g,{isSignal:!0}]}]}},O=n([i({selector:`ids-text-input`,imports:[g],hostDirectives:[{directive:E,inputs:[`id`]}],providers:[{provide:h,useExisting:O}],template:`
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
    `,styles:[x,S,D]})],O)})))()}export{init_text_input$1 as n,O as t};