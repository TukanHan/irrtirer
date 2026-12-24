import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{n as t,t as n}from"./runtime-BZO5xJfA.js";import{P as r,fr as i,h as a,mn as o,or as s}from"./core-ghoMrQs2.js";import{a as c,t as l}from"./dist-DBxFy0XI.js";import{a as u,c as d,d as f,i as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./dialog-title-Bt0rJjc4.js";import{n as b,t as x}from"./flat-button-BP3AvAYi.js";import{n as S,t as C}from"./framed-button-B5F3FFct.js";import{r as w,t as T}from"./public-api-BvbSBjhc.js";var E,D,O,k,A,j,M,N,P,F,I;function init_dialog_stories(){return(init_dialog_stories=e((()=>{n(),i(),a(),l(),b(),S(),T(),d(),h(),p(),m(),f(),t(),{action:E}=__STORYBOOK_MODULE_ACTIONS__,{expect:D,screen:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j=`
        <ids-dialog-title>${w(2,5)}</ids-dialog-title>
        <ids-dialog-content>${w(10,20)}</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="dialogRef.close()">Nulla</ids-flat-button>
            <ids-flat-button (clicked)="dialogRef.close(true)">Vale</ids-flat-button>
        </ids-dialog-actions>
    `,M=class StoryDialog{dialogRef=o(y)},M=s([r({selector:`ids-story-dialog`,imports:[v,g,u,x],template:j})],M),N=class StoryDialogOpener{dialog=o(_);open(){this.dialog.open(M).closed.subscribe(E(`closed`))}},N=s([r({selector:`ids-story-dialog-opener`,imports:[C],template:`<ids-framed-button (clicked)="open()">Aldoria</ids-framed-button>`})],N),P={title:`Design System/Dialog`,subcomponents:{IdsDialogTitle:v,IdsDialogContent:g,IdsDialogActions:u},tags:[`autodocs`,`archetype:floating-layer`],decorators:[c({imports:[N]})]},F={parameters:{docs:{source:{language:`ts`,code:`@Component({
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton],
    template: \`${j}\`,
})
class MyDialog {
    protected readonly dialogRef = inject<IdsDialogRef<boolean>>(IdsDialogRef);
}

inject(IdsDialog).open<boolean>(MyDialog).closed.subscribe((confirmed) => ...);`}}},render:()=>({template:`<ids-story-dialog-opener />`}),beforeEach:()=>async()=>{await k.keyboard(`{Escape}`),await A(()=>D(O.queryByRole(`dialog`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Aldoria`}))}},I=[`Default`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}}})))()}init_dialog_stories();export{F as Default,I as __namedExportsOrder,P as default};