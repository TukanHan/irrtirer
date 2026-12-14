import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{F as t,H as n,_ as r,g as i,hn as a,pr as o,sr as s}from"./core-B0vn8olT.js";import{a as c,c as l,d as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./dialog-title-hQlHYfYK.js";import{c as y,d as b,i as x,u as S}from"./iframe-nv5eBQsc.js";import{n as C,t as w}from"./flat-button--54c9elu.js";import{n as T,t as E}from"./framed-button-BXELo0Tj.js";var D;function init_dialog(){return(init_dialog=e((()=>{o(),i(),b(),C(),u(),m(),d(),p(),D=class Dialog{translate=a(S);data=a(f);dialogRef=a(v);noLabel=this.data.noCustomLabel??this.translate.instant(`common.no`);yesLabel=this.data.yesCustomLabel??this.translate.instant(`common.yes`);cancel(){this.dialogRef.close()}confirm(){this.dialogRef.close(!0)}},D=s([t({selector:`app-dialog`,imports:[_,h,c,w],host:{class:`block max-w-[400px]`},template:`
        <ids-dialog-title>{{ data.title }}</ids-dialog-title>
        <ids-dialog-content>{{ data.message }}</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="cancel()">{{ noLabel }}</ids-flat-button>
            <ids-flat-button (clicked)="confirm()">{{ yesLabel }}</ids-flat-button>
        </ids-dialog-actions>
    `})],D)})))()}var O,k,A,j;function init_dialog_stories(){return(init_dialog_stories=e((()=>{o(),i(),x(),T(),l(),init_dialog(),O=class DialogHostComponent{dialogData=r.required();dialog=a(g);openDialog(){this.dialog.open(D,{data:this.dialogData()})}static propDecorators={dialogData:[{type:n,args:[{isSignal:!0,alias:`dialogData`,required:!0,transform:void 0}]}]}},O=s([t({selector:`app-dialog-host`,imports:[E],template:` <ids-framed-button (clicked)="openDialog()"> Otwórz Dialog </ids-framed-button> `})],O),k={title:`Komponenty/Dialog`,component:D,tags:[`autodocs`],decorators:[y({imports:[O]})]},A={args:{title:`Przykładowy tytuł dialogu`,message:`To jest przykładowa wiadomość wyświetlana w oknie dialogowym.`},render:e=>({props:{dialogData:{title:e.title,message:e.message,noCustomLabel:e.noCustomLabel,yesCustomLabel:e.yesCustomLabel}},template:`<app-dialog-host [dialogData]="dialogData" />`})},j=[`Default`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Przykładowy tytuł dialogu',
    message: 'To jest przykładowa wiadomość wyświetlana w oknie dialogowym.'
  },
  render: args => {
    const dialogData: DialogData = {
      title: args.title,
      message: args.message,
      noCustomLabel: args.noCustomLabel,
      yesCustomLabel: args.yesCustomLabel
    };
    return {
      props: {
        dialogData
      },
      template: \`<app-dialog-host [dialogData]="dialogData" />\`
    };
  }
}`,...A.parameters?.docs?.source}}}})))()}init_dialog_stories();export{A as Default,j as __namedExportsOrder,k as default};