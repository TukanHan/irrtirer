import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{F as t,g as n,hn as r,pr as i,sr as a}from"./core-B0vn8olT.js";import{a as o,c as s,d as c,i as l,n as u,o as d,r as f,s as p,t as m,u as h}from"./dialog-title-DZeTsnxi.js";import{c as g,i as _}from"./iframe-CqN5PRrb.js";import{n as v,t as y}from"./flat-button--54c9elu.js";import{n as b,t as x}from"./framed-button-BXELo0Tj.js";var S,C,w,T,E,D,O,k,A,j,M;function init_dialog_stories(){return(init_dialog_stories=e((()=>{i(),n(),_(),v(),b(),s(),d(),l(),u(),c(),{action:S}=__STORYBOOK_MODULE_ACTIONS__,{expect:C,screen:w,userEvent:T,waitFor:E}=__STORYBOOK_MODULE_TEST__,D=`
        <ids-dialog-title>Velmora</ids-dialog-title>
        <ids-dialog-content>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="dialogRef.close()">Nulla</ids-flat-button>
            <ids-flat-button (clicked)="dialogRef.close(true)">Vale</ids-flat-button>
        </ids-dialog-actions>
    `,O=class StoryDialog{dialogRef=r(h)},O=a([t({selector:`ids-story-dialog`,imports:[m,f,o,y],template:D})],O),k=class StoryDialogOpener{dialog=r(p);open(){this.dialog.open(O).closed.subscribe(S(`closed`))}},k=a([t({selector:`ids-story-dialog-opener`,imports:[x],template:`<ids-framed-button (clicked)="open()">Aldoria</ids-framed-button>`})],k),A={title:`Design System/Dialog`,subcomponents:{IdsDialogTitle:m,IdsDialogContent:f,IdsDialogActions:o},tags:[`autodocs`],decorators:[g({imports:[k]})]},j={parameters:{docs:{source:{language:`ts`,code:`@Component({
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton],
    template: \`${D}\`,
})
class MyDialog {
    protected readonly dialogRef = inject<IdsDialogRef<boolean>>(IdsDialogRef);
}

inject(IdsDialog).open<boolean>(MyDialog).closed.subscribe((confirmed) => ...);`}}},render:()=>({template:`<ids-story-dialog-opener />`}),beforeEach:()=>async()=>{await T.keyboard(`{Escape}`),await E(()=>C(w.queryByRole(`dialog`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Aldoria`}))}},M=[`Default`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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

inject(IdsDialog).open<boolean>(MyDialog).closed.subscribe((confirmed) => ...);\`
      }
    }
  },
  render: () => ({
    template: '<ids-story-dialog-opener />'
  }),
  beforeEach: () => async () => {
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Aldoria'
    }));
  }
}`,...j.parameters?.docs?.source}}}})))()}init_dialog_stories();export{j as Default,M as __namedExportsOrder,A as default};