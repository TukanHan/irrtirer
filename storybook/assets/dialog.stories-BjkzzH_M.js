import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{Ci as t,Ft as n,Oi as r,Ti as i,Vn as a,c as o,i as s,ki as c,yt as l}from"./iframe-BAVatGW7.js";import{a as u,c as d,d as f,i as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./dialog-title-DEWgM4zK.js";import{n as b,t as x}from"./flat-button-Dhid8oTT.js";import{n as S,t as C}from"./framed-button-BR8PPYva.js";var w,T,E,D,O,k,A,j,M,N,P;function init_dialog_stories(){return(init_dialog_stories=e((()=>{r(),i(),l(),s(),b(),S(),d(),h(),p(),m(),f(),c(),{action:w}=__STORYBOOK_MODULE_ACTIONS__,{expect:T,screen:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k=`
        <ids-dialog-title>Velmora</ids-dialog-title>
        <ids-dialog-content>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="dialogRef.close()">Nulla</ids-flat-button>
            <ids-flat-button (clicked)="dialogRef.close(true)">Vale</ids-flat-button>
        </ids-dialog-actions>
    `,A=class StoryDialog{dialogRef=a(y)},A=t([n({selector:`ids-story-dialog`,imports:[v,g,u,x],template:k})],A),j=class StoryDialogOpener{dialog=a(_);open(){this.dialog.open(A).closed.subscribe(w(`closed`))}},j=t([n({selector:`ids-story-dialog-opener`,imports:[C],template:`<ids-framed-button (clicked)="open()">Aldoria</ids-framed-button>`})],j),M={title:`Design System/Dialog`,subcomponents:{IdsDialogTitle:v,IdsDialogContent:g,IdsDialogActions:u},tags:[`autodocs`],decorators:[o({imports:[j]})]},N={parameters:{docs:{source:{language:`ts`,code:`@Component({
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton],
    template: \`${k}\`,
})
class MyDialog {
    protected readonly dialogRef = inject<IdsDialogRef<boolean>>(IdsDialogRef);
}

inject(IdsDialog).open<boolean>(MyDialog).closed.subscribe((confirmed) => ...);`}}},render:()=>({template:`<ids-story-dialog-opener />`}),beforeEach:()=>async()=>{await D.keyboard(`{Escape}`),await O(()=>T(E.queryByRole(`dialog`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Aldoria`}))}},P=[`Default`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
    parameters: {
        docs: {
            source: {
                language: 'ts',
                code: \`@Component({
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton],
    template: \\\`\${dialogTemplate}\\\`,
})
class MyDialog {
    protected readonly dialogRef = inject<IdsDialogRef<boolean>>(IdsDialogRef);
}

inject(IdsDialog).open<boolean>(MyDialog).closed.subscribe((confirmed) => ...);\`,
            },
        },
    },
    render: () => ({ template: '<ids-story-dialog-opener />' }),
    beforeEach: () => async () => {
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Aldoria' }));
    },
}`,...N.parameters?.docs?.source}}}})))()}init_dialog_stories();export{N as Default,P as __namedExportsOrder,M as default};