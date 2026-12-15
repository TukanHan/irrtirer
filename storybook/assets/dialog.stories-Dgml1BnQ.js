import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{Bt as t,Ci as n,Ft as r,Ti as i,Vn as a,bt as o,c as s,d as c,f as l,i as u,yt as d}from"./iframe-BAVatGW7.js";import{a as f,c as p,d as m,i as h,l as g,n as _,o as v,r as y,s as b,t as x,u as S}from"./dialog-title-DEWgM4zK.js";import{n as C,t as w}from"./flat-button-Dhid8oTT.js";import{n as T,t as E}from"./framed-button-BR8PPYva.js";var D;function init_dialog(){return(init_dialog=e((()=>{i(),d(),l(),C(),m(),v(),h(),_(),D=class Dialog{translate=a(c);data=a(g);dialogRef=a(S);noLabel=this.data.noCustomLabel??this.translate.instant(`common.no`);yesLabel=this.data.yesCustomLabel??this.translate.instant(`common.yes`);cancel(){this.dialogRef.close()}confirm(){this.dialogRef.close(!0)}},D=n([r({selector:`app-dialog`,imports:[x,y,f,w],host:{class:`block max-w-[400px]`},template:`
        <ids-dialog-title>{{ data.title }}</ids-dialog-title>
        <ids-dialog-content>{{ data.message }}</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="cancel()">{{ noLabel }}</ids-flat-button>
            <ids-flat-button (clicked)="confirm()">{{ yesLabel }}</ids-flat-button>
        </ids-dialog-actions>
    `})],D)})))()}var O,k,A,j;function init_dialog_stories(){return(init_dialog_stories=e((()=>{i(),d(),u(),T(),p(),init_dialog(),O=class DialogHostComponent{dialogData=o.required();dialog=a(b);openDialog(){this.dialog.open(D,{data:this.dialogData()})}static propDecorators={dialogData:[{type:t,args:[{isSignal:!0,alias:`dialogData`,required:!0}]}]}},O=n([r({selector:`app-dialog-host`,imports:[E],template:` <ids-framed-button (clicked)="openDialog()"> Otwórz Dialog </ids-framed-button> `})],O),k={title:`Komponenty/Dialog`,component:D,tags:[`autodocs`],decorators:[s({imports:[O]})]},A={args:{title:`Przykładowy tytuł dialogu`,message:`To jest przykładowa wiadomość wyświetlana w oknie dialogowym.`},render:e=>({props:{dialogData:{title:e.title,message:e.message,noCustomLabel:e.noCustomLabel,yesCustomLabel:e.yesCustomLabel}},template:`<app-dialog-host [dialogData]="dialogData" />`})},j=[`Default`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
    args: {
        title: 'Przykładowy tytuł dialogu',
        message: 'To jest przykładowa wiadomość wyświetlana w oknie dialogowym.',
    },
    render: (args) => {
        const dialogData: DialogData = {
            title: args.title,
            message: args.message,
            noCustomLabel: args.noCustomLabel,
            yesCustomLabel: args.yesCustomLabel,
        };
        return {
            props: { dialogData },
            template: \`<app-dialog-host [dialogData]="dialogData" />\`,
        };
    },
}`,...A.parameters?.docs?.source}}}})))()}init_dialog_stories();export{A as Default,j as __namedExportsOrder,k as default};