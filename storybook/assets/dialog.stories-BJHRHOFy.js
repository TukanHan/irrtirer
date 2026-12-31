import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{a as t,o as n}from"./iframe-DxViN_7T.js";import{P as r,V as i,fr as a,g as o,h as s,mn as c,or as l}from"./core-ghoMrQs2.js";import{a as u,t as d}from"./dist-DBxFy0XI.js";import{a as f,c as p,d as m,i as h,l as g,n as _,o as v,r as y,s as b,t as x,u as S}from"./dialog-title-D-vXVENv.js";import{n as C,t as w}from"./flat-button-BToLBegi.js";import{n as T,t as E}from"./framed-button-BxHI7YuH.js";import{r as D,t as O}from"./public-api-BvbSBjhc.js";var k;function init_dialog(){return(init_dialog=e((()=>{a(),s(),n(),C(),m(),v(),h(),_(),k=class Dialog{translate=c(t);data=c(g);dialogRef=c(S);noLabel=this.data.noCustomLabel??this.translate.instant(`common.no`);yesLabel=this.data.yesCustomLabel??this.translate.instant(`common.yes`);cancel(){this.dialogRef.close()}confirm(){this.dialogRef.close(!0)}},k=l([r({selector:`app-dialog`,imports:[x,y,f,w],host:{class:`block max-w-[400px]`},template:`
        <ids-dialog-title>{{ data.title }}</ids-dialog-title>
        <ids-dialog-content>{{ data.message }}</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="cancel()">{{ noLabel }}</ids-flat-button>
            <ids-flat-button variant="danger" (clicked)="confirm()">{{ yesLabel }}</ids-flat-button>
        </ids-dialog-actions>
    `})],k)})))()}var A,j,M,N;function init_dialog_stories(){return(init_dialog_stories=e((()=>{a(),s(),d(),T(),p(),O(),init_dialog(),A=class DialogHostComponent{dialogData=o.required();dialog=c(b);openDialog(){this.dialog.open(k,{data:this.dialogData()})}static propDecorators={dialogData:[{type:i,args:[{isSignal:!0,alias:`dialogData`,required:!0}]}]}},A=l([r({selector:`app-dialog-host`,imports:[E],template:` <ids-framed-button (clicked)="openDialog()"> Lorem ipsum </ids-framed-button> `})],A),j={title:`Irrtirer/Components/Dialog`,component:k,tags:[`autodocs`],decorators:[u({imports:[A]})],argTypes:{title:{description:`Heading of the dialog.`,control:`text`,table:{category:`inputs`}},message:{description:`Body text of the dialog.`,control:`text`,table:{category:`inputs`}},noCustomLabel:{description:`Label of the cancel button; the translated "no" when empty.`,control:`text`,table:{category:`inputs`}},yesCustomLabel:{description:`Label of the confirm button; the translated "yes" when empty.`,control:`text`,table:{category:`inputs`}}}},M={args:{title:D(2,5),message:D(10,20),noCustomLabel:``,yesCustomLabel:``},render:e=>({props:{dialogData:{title:e.title,message:e.message,noCustomLabel:e.noCustomLabel||void 0,yesCustomLabel:e.yesCustomLabel||void 0}},template:`<app-dialog-host [dialogData]="dialogData" />`})},N=[`Default`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
    args: {
        title: lorem(2, 5),
        message: lorem(10, 20),
        noCustomLabel: '',
        yesCustomLabel: '',
    },
    render: (args) => {
        const dialogData: DialogData = {
            title: args.title,
            message: args.message,
            noCustomLabel: args.noCustomLabel || undefined,
            yesCustomLabel: args.yesCustomLabel || undefined,
        };
        return {
            props: { dialogData },
            template: \`<app-dialog-host [dialogData]="dialogData" />\`,
        };
    },
}`,...M.parameters?.docs?.source}}}})))()}init_dialog_stories();export{M as Default,N as __namedExportsOrder,j as default};