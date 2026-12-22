import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{n as t,t as n}from"./runtime-BZO5xJfA.js";import{C as r,P as i,S as a,V as o,bn as s,c,fr as l,g as u,h as d,ln as f,mn as p,or as m,q as h,tt as g,u as _,x as v}from"./core-ghoMrQs2.js";import{a as y,t as b}from"./dist-DBxFy0XI.js";import{n as x,t as S}from"./icon-BK6bpawG.js";import{d as C,i as w,n as T,p as E,t as D}from"./ids-floating-layer-BB4N-5V2.js";import{n as O,t as ee}from"./elem-builder-C1NrXFOM.js";import{n as te,t as ne}from"./flat-button-BT89zzH8.js";import{i as k,n as A,r as j,t as M}from"./inject-i18n-CO6qys1K.js";import{n as N,t as P}from"./framed-button-pK3P_1Kr.js";import{n as F}from"./portal-Yr81q9Em.js";import{n as I,t as L}from"./ids-type-body-BOMW1H3f.js";var R;function init_snackbar_panel(){return(init_snackbar_panel=e((()=>{R=`:host{display:block}.ids-snackbar-panel{--ids-floating-layer-padding:var(--ids-space-sm) var(--ids-space-sm) var(--ids-space-sm) var(--ids-space-lg);--ids-floating-layer-min-inline-size:18rem;--ids-floating-layer-max-inline-size:32rem;align-items:center;gap:var(--ids-space-md);box-sizing:border-box;color:var(--ids-color-text);display:flex}.ids-snackbar-panel-icon{--ids-icon-color:var(--ids-color-text-secondary);--ids-icon-weight:300;text-shadow:var(--ids-glow-ambient-icon)}:host(:not([data-variant=neutral])) .ids-snackbar-panel-icon{background:var(--ids-gradient-icon) text;-webkit-text-fill-color:var(--ids-color-icon-over-gradient)}:host([data-variant=accent]) .ids-snackbar-panel-icon{--ids-icon-color:var(--ids-color-text-accent);text-shadow:var(--ids-glow-accent-icon)}:host([data-variant=danger]) .ids-snackbar-panel-icon{--ids-icon-color:var(--ids-color-text-danger);text-shadow:var(--ids-glow-danger-icon)}.ids-snackbar-panel-message{overflow-wrap:anywhere;flex:1}.ids-snackbar-panel-close{--ids-flat-button-size:1.75rem;--ids-icon-weight:300}`})))()}var z;function init_snackbar_i18n(){return(init_snackbar_i18n=e((()=>{k(),z=j({en:{close:`Close`},pl:{close:`Zamknij`}})})))()}function getCloseDelay(e){let t=V.length-B.length,n=V.closeDelay-B.closeDelay,r=(e.length-B.length)/t,i=Math.min(Math.max(r,0),1);return B.closeDelay+i*n}var B,V,H,U;function init_snackbar_panel$1(){return(init_snackbar_panel$1=e((()=>{l(),T(),I(),init_snackbar_panel(),d(),te(),x(),M(),init_snackbar_i18n(),B={length:20,closeDelay:3e3},V={length:160,closeDelay:1e4},H={accent:`check_circle`,neutral:`info`,danger:`error`},U=class IdsSnackbarPanel{message=u.required();variant=u.required();persistent=u.required({transform:_});closed=v();i18n=A(z);icon=r(()=>H[this.variant()]);role=r(()=>this.variant()===`danger`?`alert`:`status`);hovered=s(!1);focused=s(!1);layer=a.required(`layer`);constructor(){this.closeAfterDelay()}leave(e){let t=this.layer().nativeElement;t.classList.add(`ids-floating-layer-leave`);let n=t.getAnimations().map(e=>e.finished);Promise.allSettled(n).then(()=>e.animationComplete())}closeAfterDelay(){f(e=>{if(this.persistent()||this.hovered()||this.focused())return;let t=setTimeout(()=>this.closed.emit(),getCloseDelay(this.message()));e(()=>clearTimeout(t))})}static ctorParameters=()=>[];static propDecorators={message:[{type:o,args:[{isSignal:!0,alias:`message`,required:!0}]}],variant:[{type:o,args:[{isSignal:!0,alias:`variant`,required:!0}]}],persistent:[{type:o,args:[{isSignal:!0,alias:`persistent`,required:!0}]}],closed:[{type:h,args:[`closed`]}],layer:[{type:c,args:[`layer`,{isSignal:!0}]}]}},U=m([i({selector:`ids-snackbar-panel`,imports:[ne,S],host:{"[attr.data-variant]":`variant()`,"(mouseenter)":`hovered.set(true)`,"(mouseleave)":`hovered.set(false)`,"(focusin)":`focused.set(true)`,"(focusout)":`focused.set(false)`,"(keydown.escape)":`closed.emit()`,"(animate.leave)":`leave($event)`},template:`
        <div #layer class="ids-floating-layer ids-snackbar-panel ids-type-body" data-side="top" animate.enter="ids-floating-layer-enter">
            <ids-icon class="ids-snackbar-panel-icon" [name]="icon()" />
            <span class="ids-snackbar-panel-message" [attr.role]="role()">{{ message() }}</span>
            <ids-flat-button class="ids-snackbar-panel-close" [ariaLabel]="i18n().close" (clicked)="closed.emit()">
                <ids-icon name="close" />
            </ids-flat-button>
        </div>
    `,styles:[D,L,R]})],U)})))()}var W;function init_snackbar(){return(init_snackbar=e((()=>{l(),C(),F(),d(),init_snackbar_panel$1(),W=class IdsSnackbar{overlay=p(w);overlayRef;open(e,t){let n=t?.variant??`neutral`,r=t?.persistent??n===`danger`;this.overlayRef?.detach();let i=this.createOverlay(),a=i.attach(new E(U));a.setInput(`message`,e),a.setInput(`variant`,n),a.setInput(`persistent`,r),a.instance.closed.subscribe(()=>i.detach()),this.overlayRef=i}createOverlay(){let e=this.overlay.position().global().centerHorizontally().bottom(`var(--ids-space-xl)`);return this.overlay.create({positionStrategy:e})}},W=m([g()],W)})))()}function buildUsage({message:e,variant:t,persistent:n}){let r=[];return t!==`neutral`&&r.push(`variant: '${t}'`),n!==`by variant`&&r.push(`persistent: ${n}`),`inject(IdsSnackbar).open('${e}'${r.length?`, { ${r.join(`, `)} }`:``});`}var G,K,q,J,Y,X,Z,Q,$;function init_snackbar_stories(){return(init_snackbar_stories=e((()=>{n(),l(),d(),b(),N(),O(),init_snackbar(),init_snackbar_panel$1(),t(),{expect:G,screen:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J=class StorySnackbarOpener{message=u.required();variant=u.required();persistent=u();snackbar=p(W);open(){this.snackbar.open(this.message(),{variant:this.variant(),persistent:this.persistent()})}static propDecorators={message:[{type:o,args:[{isSignal:!0,alias:`message`,required:!0}]}],variant:[{type:o,args:[{isSignal:!0,alias:`variant`,required:!0}]}],persistent:[{type:o,args:[{isSignal:!0,alias:`persistent`,required:!1}]}]}},J=m([i({selector:`ids-story-snackbar-opener`,imports:[P],template:`<ids-framed-button (clicked)="open()">Aldoria</ids-framed-button>`})],J),Y={"by variant":void 0,true:!0,false:!1},X={title:`Design System/Snackbar`,tags:[`autodocs`],decorators:[y({imports:[J]})],argTypes:{message:{control:`text`,description:"First argument of `open`.",table:{category:`playground`,type:{summary:`string`}}},variant:{control:`inline-radio`,options:[`neutral`,`accent`,`danger`],description:"`accent` for key information such as a success, `neutral` for minor information, `danger` for failures.",table:{category:`playground`,type:{summary:`IdsSnackbarVariant`},defaultValue:{summary:`neutral`}}},persistent:{control:`inline-radio`,options:Object.keys(Y),description:`Keeps the message until the user closes it instead of closing it after a few seconds.`,table:{category:`playground`,type:{summary:`boolean`},defaultValue:{summary:`variant === 'danger'`}}}}},Z={args:{message:`Lorem ipsum dolor sit amet`,variant:`neutral`,persistent:`by variant`},parameters:{docs:{source:{language:`ts`,transform:(e,{args:t})=>buildUsage(t)}}},render:e=>({props:{...e,persistent:Y[e.persistent]},template:ee(`ids-story-snackbar-opener`).withBinding(`message`,`message`).withBinding(`variant`,`variant`).withBinding(`persistent`,`persistent`).build()}),beforeEach:()=>async()=>{K.queryByRole(`button`,{name:/Close|Zamknij/})?.click(),await q(()=>G(K.queryByRole(`button`,{name:/Close|Zamknij/})).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Aldoria`}))}},Q={decorators:[y({imports:[U]})],parameters:{controls:{disable:!0}},render:()=>({props:{variants:[`neutral`,`accent`,`danger`]},template:`
            <div style="display: flex; flex-wrap: wrap; gap: 1rem">
                @for (variant of variants; track variant) {
                    <ids-snackbar-panel [variant]="variant" [message]="variant" [persistent]="true" />
                }
            </div>
        `})},$=[`Default`,`States`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        message: 'Lorem ipsum dolor sit amet',
        variant: 'neutral',
        persistent: 'by variant',
    },
    parameters: {
        docs: {
            source: {
                language: 'ts',
                transform: (_code: string, { args }: { args: SnackbarStoryArgs }) => buildUsage(args),
            },
        },
    },
    render: (args) => ({
        props: { ...args, persistent: persistentOptions[args.persistent] },
        template: elem('ids-story-snackbar-opener')
            .withBinding('message', 'message')
            .withBinding('variant', 'variant')
            .withBinding('persistent', 'persistent')
            .build(),
    }),
    beforeEach: () => async () => {
        screen.queryByRole('button', { name: /Close|Zamknij/ })?.click();
        await waitFor(() => expect(screen.queryByRole('button', { name: /Close|Zamknij/ })).toBeNull());
    },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Aldoria' }));
    },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [IdsSnackbarPanel] })],
    parameters: {
        controls: { disable: true },
    },
    render: () => ({
        props: { variants: ['neutral', 'accent', 'danger'] },
        template: \`
            <div style="display: flex; flex-wrap: wrap; gap: 1rem">
                @for (variant of variants; track variant) {
                    <ids-snackbar-panel [variant]="variant" [message]="variant" [persistent]="true" />
                }
            </div>
        \`,
    }),
}`,...Q.parameters?.docs?.source}}}})))()}init_snackbar_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};