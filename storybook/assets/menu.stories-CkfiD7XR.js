import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{Bt as t,Ci as n,En as r,Et as i,Ft as a,Gt as o,Ir as ee,Kn as s,Ln as te,Lr as ne,Lt as re,Oi as ie,Rt as c,Si as ae,St as oe,Ti as l,Tt as u,Un as d,Ut as f,Vn as p,Wt as m,Xn as se,Xt as ce,Zn as le,_r as ue,_t as de,bt as h,c as g,di as fe,dt as pe,fi as me,gr as he,ht as _,i as ge,ii as _e,jn as ve,ki as ye,li as v,mi as be,mt as xe,pi as Se,pt as y,ri as Ce,ui as b,wt as x,xi as we,yt as S}from"./iframe-aVeiFqNY.js";import{A as Te,k as Ee,t as De,u as Oe}from"./_overlay-module-chunk-CnWdhREi.js";import{n as C,t as w}from"./icon-dhabKdhQ.js";import{n as ke,t as Ae}from"./css-properties-ByMpDrZM.js";import{a as je,n as Me,t as Ne}from"./public-api-C4ENO0Ed.js";import{n as Pe,t as T}from"./elem-builder-C1NrXFOM.js";import{n as Fe,t as Ie}from"./native-control-host-BJ147y4w.js";import{n as E,t as D}from"./ids-focus-ring-BMqLYQeW.js";import{n as O,t as k}from"./identity-counter-CeS50bnA.js";import{i as Le,n as Re,r as ze,t as Be}from"./ids-type-caption-zqDYBe8F.js";import{n as A,t as j}from"./ids-item-B9DXFcUr.js";import{n as Ve,t as He}from"./framed-button-DAerreUS.js";import{n as Ue,t as We}from"./ids-floating-layer-Dzg3fSYM.js";import{n as M,t as N}from"./ids-type-body-BOMW1H3f.js";function debounceTime(e,t){return t===void 0&&(t=Ce),be(function(n,r){var i=null,a=null,o=null,emit=function(){if(i){i.unsubscribe(),i=null;var e=a;a=null,r.next(e)}};function emitWhenIdle(){var n=o+e,a=t.now();a<n?(i=this.schedule(void 0,n-a),r.add(i)):emit()}n.subscribe(fe(r,function(n){a=n,o=t.now(),i||(i=t.schedule(emitWhenIdle,e),r.add(i))},function(){emit(),r.complete()},void 0,function(){a=i=null}))})}function init_debounceTime(){return(init_debounceTime=e((()=>{_e(),Se(),me()})))()}var P;function init_menu_item(){return(init_menu_item=e((()=>{S(),P=new ve(`IdsMenuItem`)})))()}var F;function init_menu(){return(init_menu=e((()=>{F=`:host{display:none}.ids-menu-panel{--ids-floating-layer-padding:var(--ids-menu-padding,var(--ids-space-xs));--ids-floating-layer-min-inline-size:12.5rem;gap:var(--ids-space-2xs);flex-direction:column;display:flex}.ids-menu-panel:has(ids-icon:not(.ids-menu-item-check)){--ids-menu-has-icons:1}`})))()}var I,Typeahead;function init__typeahead_chunk(){return(init__typeahead_chunk=e((()=>{b(),se(),init_debounceTime(),ue(),ee(),I=200,Typeahead=class{_letterKeyStream=new v;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new v;selectedItem=this._selectedItem;constructor(e,t){let n=typeof t?.debounceInterval==`number`?t.debounceInterval:I;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(e),this._setupKeyHandler(n)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(e){this._selectedItemIndex=e}setItems(e){this._items=e}handleKey(e){let t=e.keyCode;e.key&&e.key.length===1?this._letterKeyStream.next(e.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(e){this._letterKeyStream.pipe(le(e=>this._pressedLetters.push(e)),debounceTime(e),he(()=>this._pressedLetters.length>0),ne(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let n=(this._selectedItemIndex+t)%this._items.length,r=this._items[n];if(!this._skipPredicateFn?.(r)&&r.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(r);break}}this._pressedLetters=[]})}}})))()}var ListKeyManager;function init__list_key_manager_chunk(){return(init__list_key_manager_chunk=e((()=>{S(),ae(),b(),init__typeahead_chunk(),Te(),ListKeyManager=class{_items;_activeItemIndex=s(-1);_activeItem=s(null);_wrap=!1;_typeaheadSubscription=we.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=e=>e.disabled;constructor(e,t){this._items=e,e instanceof m?this._itemChangesSubscription=e.changes.subscribe(e=>this._itemsChanged(e.toArray())):d(e)&&(this._effectRef=te(()=>this._itemsChanged(e()),{injector:t}))}tabOut=new v;change=new v;skipPredicate(e){return this._skipPredicateFn=e,this}withWrap(e=!0){return this._wrap=e,this}withVerticalOrientation(e=!0){return this._vertical=e,this}withHorizontalOrientation(e){return this._horizontal=e,this}withAllowedModifierKeys(e){return this._allowedModifierKeys=e,this}withTypeAhead(e=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new Typeahead(t,{debounceInterval:typeof e==`number`?e:void 0,skipPredicate:e=>this._skipPredicateFn(e)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(e=>{this.setActiveItem(e)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(e=!0){return this._homeAndEnd=e,this}withPageUpDown(e=!0,t=10){return this._pageUpAndDown={enabled:e,delta:t},this}setActiveItem(e){let t=this._activeItem();this.updateActiveItem(e),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(e){let t=e.keyCode,n=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(t=>!e[t]||this._allowedModifierKeys.indexOf(t)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&n){this.setNextItemActive();break}return;case 38:if(this._vertical&&n){this.setPreviousItemActive();break}return;case 39:if(this._horizontal&&n){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}return;case 37:if(this._horizontal&&n){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}return;case 36:if(this._homeAndEnd&&n){this.setFirstItemActive();break}return;case 35:if(this._homeAndEnd&&n){this.setLastItemActive();break}return;case 33:if(this._pageUpAndDown.enabled&&n){let e=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(e>0?e:0,1);break}return;case 34:if(this._pageUpAndDown.enabled&&n){let e=this._activeItemIndex()+this._pageUpAndDown.delta,t=this._getItemsArray().length;this._setActiveItemByIndex(e<t?e:t-1,-1);break}return;default:(n||Ee(e,`shiftKey`))&&this._typeahead?.handleKey(e);return}this._typeahead?.reset(),e.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(e){let t=this._getItemsArray(),n=typeof e==`number`?e:t.indexOf(e),r=t[n];this._activeItem.set(r??null),this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(e){this._wrap?this._setActiveInWrapMode(e):this._setActiveInDefaultMode(e)}_setActiveInWrapMode(e){let t=this._getItemsArray();for(let n=1;n<=t.length;n++){let r=(this._activeItemIndex()+e*n+t.length)%t.length,i=t[r];if(!this._skipPredicateFn(i)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(e){this._setActiveItemByIndex(this._activeItemIndex()+e,e)}_setActiveItemByIndex(e,t){let n=this._getItemsArray();if(n[e]){for(;this._skipPredicateFn(n[e]);)if(e+=t,!n[e])return;this.setActiveItem(e)}}_getItemsArray(){return d(this._items)?this._items():this._items instanceof m?this._items.toArray():this._items}_itemsChanged(e){this._typeahead?.setItems(e);let t=this._activeItem();if(t){let n=e.indexOf(t);n>-1&&n!==this._activeItemIndex()&&(this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n))}}}})))()}var L;function init_menu$1(){return(init_menu$1=e((()=>{l(),Ue(),init_menu(),init__list_key_manager_chunk(),Oe(),S(),Le(),O(),init_menu_item(),L=class IdsMenu{panelClass=h();panelId=`ids-menu-${p(k).getNextIdNumber()}`;viewportMargin=8;host=p(c);items=de(P,{descendants:!0});openState=s(!1);isOpen=this.openState.asReadonly();origin=s(this.host.nativeElement);labelledBy=s(null);side=s(`bottom`);positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];triggerControl;keyManager;itemClicks=[];toggle(e,t){this.origin.set(e),this.triggerControl=t,this.labelledBy.set(t.id),this.openState.update(e=>!e)}close(){this.openState.set(!1)}onOpened(){let e=this.items().map(e=>e.nativeControl().nativeElement);this.keyManager=new ListKeyManager(e).withWrap().withHomeAndEnd(),this.keyManager.setFirstItemActive(),this.keyManager.activeItem?.focus(),this.itemClicks=this.items().map(e=>e.clicked.subscribe(()=>this.closeAndReturnFocus()))}onClosed(){this.keyManager?.destroy(),this.keyManager=void 0,this.itemClicks.forEach(e=>e.unsubscribe()),this.itemClicks=[]}onPositionChange(e){this.side.set(ze(e.connectionPair))}onKeydown(e){e.key===`Escape`||e.key===`Tab`?this.closeAndReturnFocus():(this.keyManager?.onKeydown(e),this.keyManager?.activeItem?.focus())}closeAndReturnFocus(){this.close(),this.triggerControl?.setAttribute(`aria-expanded`,`false`),this.triggerControl?.focus()}static propDecorators={panelClass:[{type:t,args:[{isSignal:!0,alias:`panelClass`,required:!1}]}],items:[{type:pe,args:[P,{descendants:!0,isSignal:!0}]}]}},L=n([a({selector:`ids-menu`,imports:[De],template:`
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="isOpen()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayViewportMargin]="viewportMargin"
            (overlayOutsideClick)="close()"
            (attach)="onOpened()"
            (detach)="onClosed()"
            (positionChange)="onPositionChange($event)"
        >
            <div
                role="menu"
                tabindex="-1"
                class="ids-floating-layer ids-menu-panel"
                animate.enter="ids-floating-layer-enter"
                animate.leave="ids-floating-layer-leave"
                [class]="panelClass()"
                [id]="panelId"
                [attr.aria-labelledby]="labelledBy()"
                [attr.data-side]="side()"
                (keydown)="onKeydown($event)"
            >
                <ng-content />
            </div>
        </ng-template>
    `,styles:[We,F]})],L)})))()}var R;function init_ids_menu_item(){return(init_ids_menu_item=e((()=>{R=`:host{--ids-item-color:var(--ids-color-text);--ids-icon-size:1.25em;--ids-icon-color:var(--ids-color-text-secondary);--ids-menu-item-icon-column:calc(var(--ids-menu-has-icons,0) * (var(--ids-icon-size) + var(--ids-space-sm)));--ids-menu-item-inset-start:calc(var(--ids-space-md) - var(--ids-menu-has-icons,0) * (var(--ids-space-md) - var(--ids-space-sm)));display:block}:host .ids-menu-item{gap:var(--ids-space-sm);width:100%;height:var(--ids-menu-item-size,1.75rem);padding:0 var(--ids-space-md) 0 var(--ids-menu-item-inset-start);white-space:nowrap}:host(:not(:has(ids-icon:not(.ids-menu-item-check)))) .ids-menu-item{padding-inline-start:calc(var(--ids-menu-item-inset-start) + var(--ids-menu-item-icon-column))}`})))()}var z;function init_menu_item$1(){return(init_menu_item$1=e((()=>{z=`.ids-menu-item-shortcut{color:var(--ids-color-text-secondary);margin-inline-start:auto;padding-inline-start:var(--ids-space-lg)}:host([data-variant=danger]){--ids-item-color:var(--ids-color-danger-text);--ids-item-color-hover:var(--ids-color-danger-text);--ids-icon-color:currentColor;--ids-focus-ring-color:var(--ids-color-danger);--ids-focus-ring-bloom:var(--ids-bloom-danger)}`})))()}var B;function init_menu_item$2(){return(init_menu_item$2=e((()=>{l(),M(),Re(),A(),E(),init_ids_menu_item(),init_menu_item$1(),S(),init_menu_item(),B=class IdsMenuItem{clicked=x();disabled=h(!1,{transform:_});variant=h(`neutral`);shortcut=h(``);nativeControl=u.required(`control`);static propDecorators={clicked:[{type:f,args:[`clicked`]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],variant:[{type:t,args:[{isSignal:!0,alias:`variant`,required:!1}]}],shortcut:[{type:t,args:[{isSignal:!0,alias:`shortcut`,required:!1}]}],nativeControl:[{type:y,args:[`control`,{isSignal:!0}]}]}},B=n([a({selector:`ids-menu-item`,host:{"[attr.data-variant]":`variant()`},providers:[{provide:P,useExisting:B}],template:`
        <button
            #control
            role="menuitem"
            tabindex="-1"
            class="ids-menu-item ids-item ids-focus-ring ids-type-body"
            type="button"
            [disabled]="disabled()"
            [attr.aria-keyshortcuts]="shortcut() || null"
            (click)="clicked.emit($event)"
        >
            <ng-content />
            @if (shortcut()) {
                <span class="ids-menu-item-shortcut ids-type-caption" aria-hidden="true">{{ shortcut() }}</span>
            }
        </button>
    `,styles:[N,Be,j,D,R,z]})],B)})))()}var V;function init_menu_radio_group(){return(init_menu_radio_group=e((()=>{V=`:host{gap:var(--ids-space-2xs);flex-direction:column;display:flex}:host(:not(:first-child)):before,:host(:not(:last-child)):after{content:"";height:var(--ids-border-width);margin:var(--ids-space-2xs) var(--ids-space-sm);background-color:var(--ids-color-border)}`})))()}var H;function init_menu_radio_group$1(){return(init_menu_radio_group$1=e((()=>{l(),init_menu_radio_group(),S(),H=class IdsMenuRadioGroup{value=oe.required();ariaLabel=h.required();static propDecorators={value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!0}]},{type:f,args:[`valueChange`]}],ariaLabel:[{type:t,args:[{isSignal:!0,alias:`ariaLabel`,required:!0}]}]}},H=n([a({selector:`ids-menu-radio-group`,host:{role:`group`,"[attr.aria-label]":`ariaLabel()`},template:`<ng-content />`,styles:[V]})],H)})))()}var U;function init_menu_radio_item(){return(init_menu_radio_item=e((()=>{U=`.ids-menu-item-check{--ids-icon-margin-inline:auto 0;box-sizing:content-box;padding-inline-start:var(--ids-space-lg)}[aria-checked=false] .ids-menu-item-check{visibility:hidden}`})))()}var W;function init_menu_radio_item$1(){return(init_menu_radio_item$1=e((()=>{l(),M(),A(),E(),init_ids_menu_item(),init_menu_radio_item(),S(),C(),init_menu_item(),init_menu_radio_group$1(),W=class IdsMenuRadioItem{clicked=x();value=h.required();disabled=h(!1,{transform:_});nativeControl=u.required(`control`);group=p(H);checked=i(()=>this.group.value()===this.value());choose(e){this.group.value.set(this.value()),this.clicked.emit(e)}static propDecorators={clicked:[{type:f,args:[`clicked`]}],value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!0}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],nativeControl:[{type:y,args:[`control`,{isSignal:!0}]}]}},W=n([a({selector:`ids-menu-radio-item`,imports:[w],providers:[{provide:P,useExisting:W}],template:`
        <button
            #control
            role="menuitemradio"
            tabindex="-1"
            class="ids-menu-item ids-item ids-focus-ring ids-type-body"
            type="button"
            [attr.aria-checked]="checked()"
            [disabled]="disabled()"
            (click)="choose($event)"
        >
            <ng-content />
            <ids-icon class="ids-menu-item-check" name="check" />
        </button>
    `,styles:[N,j,D,R,U]})],W)})))()}var G;function init_menu_separator(){return(init_menu_separator=e((()=>{G=`:host{height:var(--ids-border-width);margin:var(--ids-space-2xs) var(--ids-space-sm);background-color:var(--ids-color-border);display:block}`})))()}var K;function init_menu_separator$1(){return(init_menu_separator$1=e((()=>{l(),init_menu_separator(),S(),K=class IdsMenuSeparator{},K=n([a({selector:`ids-menu-separator`,host:{role:`separator`},template:``,styles:[G]})],K)})))()}var q;function init_menu_trigger(){return(init_menu_trigger=e((()=>{l(),S(),O(),Fe(),q=class IdsMenuTrigger{idsMenuTriggerFor=h.required();host=p(c);renderer=p(o);destroyRef=p(r);nativeControl=p(Ie,{self:!0}).nativeControl;fallbackControlId=`ids-menu-trigger-${p(k).getNextIdNumber()}`;constructor(){ce(()=>this.connectToControl()),xe(()=>this.reflectMenuState())}connectToControl(){let e=this.nativeControl().nativeElement;e.id||=this.fallbackControlId;let t=this.renderer.listen(e,`click`,()=>this.idsMenuTriggerFor().toggle(this.host.nativeElement,e));this.destroyRef.onDestroy(t)}reflectMenuState(){let e=this.nativeControl().nativeElement,t=this.idsMenuTriggerFor();e.setAttribute(`aria-haspopup`,`menu`),e.setAttribute(`aria-expanded`,String(t.isOpen())),t.isOpen()?e.setAttribute(`aria-controls`,t.panelId):e.removeAttribute(`aria-controls`)}static ctorParameters=()=>[];static propDecorators={idsMenuTriggerFor:[{type:t,args:[{isSignal:!0,alias:`idsMenuTriggerFor`,required:!0}]}]}},q=n([re({selector:`[idsMenuTriggerFor]`})],q)})))()}function menuItem(e,t,n=``,r=``){let i=e.icons&&n?[T(`ids-icon`).withInput(`name`,n,``),t]:[t];return T(`ids-menu-item`).withInput(`shortcut`,e.shortcuts?r:``,``).withOutput(`clicked`).withContent(...i)}function radioItem(e){return T(`ids-menu-radio-item`).withInput(`value`,e.toLowerCase()).withOutput(`clicked`).withContent(e)}var J,Y,X,Ge,Ke,qe,Z,Q,$;function init_menu_stories(){return(init_menu_stories=e((()=>{ie(),ge(),Ve(),C(),ke(),Ne(),Pe(),init_menu$1(),init_menu_item$2(),init_menu_radio_group$1(),init_menu_radio_item$1(),init_menu_separator$1(),init_menu_trigger(),ye(),{action:J}=__STORYBOOK_MODULE_ACTIONS__,{expect:Y,screen:X,userEvent:Ge,waitFor:Ke}=__STORYBOOK_MODULE_TEST__,qe={title:`Design System/Menu`,component:L,subcomponents:{IdsMenuTrigger:q,IdsMenuItem:B,IdsMenuRadioGroup:H,IdsMenuRadioItem:W,IdsMenuSeparator:K},tags:[`autodocs`],decorators:[g({imports:[He,q,B,H,W,K,w]})],argTypes:{icons:{control:`boolean`,description:"Shows the `ids-icon` of the items that have one.",table:{category:`playground`}},shortcuts:{control:`boolean`,description:"Shows the `shortcut` of the items that have one.",table:{category:`playground`}},isOpen:{control:!1,table:{defaultValue:{summary:`false`}}},close:{control:!1},...Ae({"--ids-menu-padding":{description:"Padding of the panel. Set it on the `panelClass` class: the panel is rendered outside `ids-menu`.",syntax:`<length>`,defaultValue:`0.25rem 0.25rem`,control:!1},"--ids-menu-item-size":{description:"Height of a menu item. Set it on the `panelClass` class: the items are rendered outside `ids-menu`.",syntax:`<length>`,defaultValue:`1.75rem`,control:!1}})}},Z={args:{icons:!0,shortcuts:!0},render:e=>({props:{...e,clicked:J(`clicked`),realm:`lunaris`},template:[T(`ids-framed-button`).withBinding(`idsMenuTriggerFor`,`menu`).withContent(`Aldoria`).build(),T(`ids-menu`).withAttribute(`#menu`).withInput(`panelClass`,e.panelClass,``).withContent(menuItem(e,`Velmora`,``,`Control+D`),menuItem(e,`Kharzun`,`castle`),menuItem(e,`Ostravel`,`forest`,`Control+O`).withInput(`disabled`,!0,!1),T(`ids-menu-separator`),menuItem(e,`Brennhal`,`delete`,`Delete`).withInput(`variant`,`danger`,`neutral`),T(`ids-menu-radio-group`).withInput(`ariaLabel`,`Realm`).withAttribute(`[(value)]`,`realm`).withContent(radioItem(`Lunaris`),radioItem(`Solveig`))).build()].join(`
`)}),beforeEach:()=>async()=>{await Ge.keyboard(`{Escape}`),await Ke(()=>Y(X.queryByRole(`menu`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Aldoria`}))}},Q={decorators:[g({imports:[Me]})],parameters:{controls:{disable:!0},pseudo:je(`button`)},render:()=>({props:{sections:[{name:`neutral`},{name:`danger`},{name:`checked`}],states:[`rest`,`hover`,`focus-visible`,`active`,`disabled`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <div role="menu" [attr.aria-label]="state">
                        @if (section.name === 'checked') {
                            <ids-menu-radio-group [ariaLabel]="state" [value]="state">
                                <ids-menu-radio-item [value]="state" [disabled]="state === 'disabled'">{{ state }}</ids-menu-radio-item>
                            </ids-menu-radio-group>
                        } @else {
                            <ids-menu-item [variant]="section.name" [disabled]="state === 'disabled'">{{ state }}</ids-menu-item>
                        }
                    </div>
                </ng-template>
            </sb-state-matrix>
        `})},$=[`Default`,`States`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        icons: true,
        shortcuts: true,
    },
    render: (args) => ({
        props: { ...args, clicked: action('clicked'), realm: 'lunaris' },
        template: [
            elem('ids-framed-button').withBinding('idsMenuTriggerFor', 'menu').withContent('Aldoria').build(),
            elem('ids-menu')
                .withAttribute('#menu')
                .withInput('panelClass', args.panelClass, '')
                .withContent(
                    menuItem(args, 'Velmora', '', 'Control+D'),
                    menuItem(args, 'Kharzun', 'castle'),
                    menuItem(args, 'Ostravel', 'forest', 'Control+O').withInput('disabled', true, false),
                    elem('ids-menu-separator'),
                    menuItem(args, 'Brennhal', 'delete', 'Delete').withInput('variant', 'danger', 'neutral'),
                    elem('ids-menu-radio-group')
                        .withInput('ariaLabel', 'Realm')
                        .withAttribute('[(value)]', 'realm')
                        .withContent(radioItem('Lunaris'), radioItem('Solveig')),
                )
                .build(),
        ].join('\\n'),
    }),
    beforeEach: () => async () => {
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
    },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Aldoria' }));
    },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('button'),
    },
    render: () => ({
        props: {
            sections: [{ name: 'neutral' }, { name: 'danger' }, { name: 'checked' }],
            states: ['rest', 'hover', 'focus-visible', 'active', 'disabled'],
        },
        // \`role="menu"\` gives each \`menuitem\` its required parent; the real panel lives in an overlay the matrix cannot hold.
        template: \`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <div role="menu" [attr.aria-label]="state">
                        @if (section.name === 'checked') {
                            <ids-menu-radio-group [ariaLabel]="state" [value]="state">
                                <ids-menu-radio-item [value]="state" [disabled]="state === 'disabled'">{{ state }}</ids-menu-radio-item>
                            </ids-menu-radio-group>
                        } @else {
                            <ids-menu-item [variant]="section.name" [disabled]="state === 'disabled'">{{ state }}</ids-menu-item>
                        }
                    </div>
                </ng-template>
            </sb-state-matrix>
        \`,
    }),
}`,...Q.parameters?.docs?.source}}}})))()}init_menu_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,qe as default};