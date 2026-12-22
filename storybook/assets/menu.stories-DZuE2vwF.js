import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{d as t,f as n}from"./iframe-Cdvlu5Ly.js";import{n as r,t as i}from"./runtime-BZO5xJfA.js";import{An as a,C as o,Jn as s,Jt as ee,L as te,Mn as ne,Nn as re,On as c,P as l,R as ie,S as u,Tn as ae,V as d,Y as f,Yn as oe,Z as se,bn as p,c as m,en as ce,f as le,fr as h,g,gn as _,h as v,i as ue,jn as de,kn as y,l as fe,ln as pe,mn as b,or as x,q as S,u as C,ut as me,wn as he,x as w,y as ge}from"./core-ghoMrQs2.js";import{i as _e,r as ve}from"./timer-Bv9_lcHy.js";import{a as T,b as ye,t as be,x as xe}from"./dist-DBxFy0XI.js";import{n as E,t as D}from"./icon-BK6bpawG.js";import{_ as Se,d as Ce,g as we,n as Te,r as Ee,t as De}from"./ids-floating-layer-D2ix_H5V.js";import{n as Oe,t as ke}from"./css-properties-ByMpDrZM.js";import{a as Ae,n as je,t as Me}from"./public-api-ClBV8a6f.js";import{n as Ne,t as O}from"./elem-builder-C1NrXFOM.js";import{n as Pe,t as Fe}from"./native-control-host-WLccBZGz.js";import{n as k,t as Ie}from"./ids-focus-ring-U7GedxVY.js";import{n as A,t as j}from"./identity-counter-C5Y7y5Ge.js";import{i as Le,n as Re,r as ze,t as Be}from"./ids-type-caption-zqDYBe8F.js";import{n as M,t as N}from"./ids-item-BcJ3Y98e.js";import{n as Ve,t as He}from"./framed-button-D-Cw3RxW.js";import{n as P,t as F}from"./ids-type-body-BOMW1H3f.js";function debounceTime(e,t){return t===void 0&&(t=ve),re(function(n,r){var i=null,o=null,s=null,emit=function(){if(i){i.unsubscribe(),i=null;var e=o;o=null,r.next(e)}};function emitWhenIdle(){var n=s+e,a=t.now();a<n?(i=this.schedule(void 0,n-a),r.add(i)):emit()}n.subscribe(a(r,function(n){o=n,s=t.now(),i||(i=t.schedule(emitWhenIdle,e),r.add(i))},function(){emit(),r.complete()},void 0,function(){o=i=null}))})}function init_debounceTime(){return(init_debounceTime=e((()=>{_e(),ne(),de()})))()}var I;function init_menu_item(){return(init_menu_item=e((()=>{v(),I=new ce(`IdsMenuItem`)})))()}var L,Typeahead;function init__typeahead_chunk(){return(init__typeahead_chunk=e((()=>{y(),t(),init_debounceTime(),xe(),he(),L=200,Typeahead=class{_letterKeyStream=new c;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new c;selectedItem=this._selectedItem;constructor(e,t){let n=typeof t?.debounceInterval==`number`?t.debounceInterval:L;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(e),this._setupKeyHandler(n)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(e){this._selectedItemIndex=e}setItems(e){this._items=e}handleKey(e){let t=e.keyCode;e.key&&e.key.length===1?this._letterKeyStream.next(e.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(e){this._letterKeyStream.pipe(n(e=>this._pressedLetters.push(e)),debounceTime(e),ye(()=>this._pressedLetters.length>0),ae(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let n=(this._selectedItemIndex+t)%this._items.length,r=this._items[n];if(!this._skipPredicateFn?.(r)&&r.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(r);break}}this._pressedLetters=[]})}}})))()}var ListKeyManager;function init__list_key_manager_chunk(){return(init__list_key_manager_chunk=e((()=>{v(),oe(),y(),init__typeahead_chunk(),Se(),ListKeyManager=class{_items;_activeItemIndex=p(-1);_activeItem=p(null);_wrap=!1;_typeaheadSubscription=s.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=e=>e.disabled;constructor(e,t){this._items=e,e instanceof f?this._itemChangesSubscription=e.changes.subscribe(e=>this._itemsChanged(e.toArray())):_(e)&&(this._effectRef=pe(()=>this._itemsChanged(e()),{injector:t}))}tabOut=new c;change=new c;skipPredicate(e){return this._skipPredicateFn=e,this}withWrap(e=!0){return this._wrap=e,this}withVerticalOrientation(e=!0){return this._vertical=e,this}withHorizontalOrientation(e){return this._horizontal=e,this}withAllowedModifierKeys(e){return this._allowedModifierKeys=e,this}withTypeAhead(e=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new Typeahead(t,{debounceInterval:typeof e==`number`?e:void 0,skipPredicate:e=>this._skipPredicateFn(e)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(e=>{this.setActiveItem(e)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(e=!0){return this._homeAndEnd=e,this}withPageUpDown(e=!0,t=10){return this._pageUpAndDown={enabled:e,delta:t},this}setActiveItem(e){let t=this._activeItem();this.updateActiveItem(e),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(e){let t=e.keyCode,n=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(t=>!e[t]||this._allowedModifierKeys.indexOf(t)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&n){this.setNextItemActive();break}return;case 38:if(this._vertical&&n){this.setPreviousItemActive();break}return;case 39:if(this._horizontal&&n){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}return;case 37:if(this._horizontal&&n){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}return;case 36:if(this._homeAndEnd&&n){this.setFirstItemActive();break}return;case 35:if(this._homeAndEnd&&n){this.setLastItemActive();break}return;case 33:if(this._pageUpAndDown.enabled&&n){let e=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(e>0?e:0,1);break}return;case 34:if(this._pageUpAndDown.enabled&&n){let e=this._activeItemIndex()+this._pageUpAndDown.delta,t=this._getItemsArray().length;this._setActiveItemByIndex(e<t?e:t-1,-1);break}return;default:(n||we(e,`shiftKey`))&&this._typeahead?.handleKey(e);return}this._typeahead?.reset(),e.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(e){let t=this._getItemsArray(),n=typeof e==`number`?e:t.indexOf(e),r=t[n];this._activeItem.set(r??null),this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(e){this._wrap?this._setActiveInWrapMode(e):this._setActiveInDefaultMode(e)}_setActiveInWrapMode(e){let t=this._getItemsArray();for(let n=1;n<=t.length;n++){let r=(this._activeItemIndex()+e*n+t.length)%t.length,i=t[r];if(!this._skipPredicateFn(i)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(e){this._setActiveItemByIndex(this._activeItemIndex()+e,e)}_setActiveItemByIndex(e,t){let n=this._getItemsArray();if(n[e]){for(;this._skipPredicateFn(n[e]);)if(e+=t,!n[e])return;this.setActiveItem(e)}}_getItemsArray(){return _(this._items)?this._items():this._items instanceof f?this._items.toArray():this._items}_itemsChanged(e){this._typeahead?.setItems(e);let t=this._activeItem();if(t){let n=e.indexOf(t);n>-1&&n!==this._activeItemIndex()&&(this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n))}}}})))()}var R;function init_menu(){return(init_menu=e((()=>{R=`:host{display:none}.ids-menu-panel{--ids-floating-layer-padding:var(--ids-menu-padding,var(--ids-space-xs));--ids-floating-layer-min-inline-size:12.5rem;gap:var(--ids-space-2xs);flex-direction:column;display:flex}.ids-menu-panel:has(ids-icon:not(.ids-menu-item-check)){--ids-menu-has-icons:1}`})))()}var z;function init_menu$1(){return(init_menu$1=e((()=>{h(),Te(),init_menu(),init__list_key_manager_chunk(),Ce(),v(),Le(),A(),init_menu_item(),z=class IdsMenu{panelClass=g();panelId=`ids-menu-${b(j).getNextIdNumber()}`;viewportMargin=8;host=b(ie);items=le(I,{descendants:!0});openState=p(!1);isOpen=this.openState.asReadonly();origin=p(this.host.nativeElement);labelledBy=p(null);side=p(`bottom`);positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];triggerControl;keyManager;itemClicks=[];toggle(e,t){this.origin.set(e),this.triggerControl=t,this.labelledBy.set(t.id),this.openState.update(e=>!e)}close(){this.openState.set(!1)}onOpened(){let e=this.items().map(e=>e.nativeControl().nativeElement);this.keyManager=new ListKeyManager(e).withWrap().withHomeAndEnd(),this.keyManager.setFirstItemActive(),this.keyManager.activeItem?.focus(),this.itemClicks=this.items().map(e=>e.clicked.subscribe(()=>this.closeAndReturnFocus()))}onClosed(){this.keyManager?.destroy(),this.keyManager=void 0,this.itemClicks.forEach(e=>e.unsubscribe()),this.itemClicks=[]}onPositionChange(e){this.side.set(ze(e.connectionPair))}onKeydown(e){e.key===`Escape`||e.key===`Tab`?this.closeAndReturnFocus():(this.keyManager?.onKeydown(e),this.keyManager?.activeItem?.focus())}closeAndReturnFocus(){this.close(),this.triggerControl?.setAttribute(`aria-expanded`,`false`),this.triggerControl?.focus()}static propDecorators={panelClass:[{type:d,args:[{isSignal:!0,alias:`panelClass`,required:!1}]}],items:[{type:ue,args:[I,{descendants:!0,isSignal:!0}]}]}},z=x([l({selector:`ids-menu`,imports:[Ee],template:`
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
    `,styles:[De,R]})],z)})))()}var B;function init_ids_menu_item(){return(init_ids_menu_item=e((()=>{B=`:host{--ids-item-color:var(--ids-color-text);--ids-icon-size:1.25em;--ids-icon-color:var(--ids-color-text-secondary);--ids-menu-item-icon-column:calc(var(--ids-menu-has-icons,0) * (var(--ids-icon-size) + var(--ids-space-sm)));--ids-menu-item-inset-start:calc(var(--ids-space-md) - var(--ids-menu-has-icons,0) * (var(--ids-space-md) - var(--ids-space-sm)));display:block}:host .ids-menu-item{gap:var(--ids-space-sm);width:100%;height:var(--ids-menu-item-size,1.75rem);padding:0 var(--ids-space-md) 0 var(--ids-menu-item-inset-start);white-space:nowrap}:host(:not(:has(ids-icon:not(.ids-menu-item-check)))) .ids-menu-item{padding-inline-start:calc(var(--ids-menu-item-inset-start) + var(--ids-menu-item-icon-column))}`})))()}var V;function init_menu_item$1(){return(init_menu_item$1=e((()=>{V=`.ids-menu-item-shortcut{color:var(--ids-color-text-secondary);margin-inline-start:auto;padding-inline-start:var(--ids-space-lg)}:host([data-variant=danger]){--ids-item-color:var(--ids-color-text-danger);--ids-item-color-hover:var(--ids-color-text-danger);--ids-icon-color:currentColor;--ids-focus-ring-color:var(--ids-color-danger);--ids-focus-ring-bloom:var(--ids-bloom-danger)}`})))()}var H;function init_menu_item$2(){return(init_menu_item$2=e((()=>{h(),P(),Re(),M(),k(),init_ids_menu_item(),init_menu_item$1(),v(),init_menu_item(),H=class IdsMenuItem{clicked=w();disabled=g(!1,{transform:C});variant=g(`neutral`);shortcut=g(``);nativeControl=u.required(`control`);static propDecorators={clicked:[{type:S,args:[`clicked`]}],disabled:[{type:d,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],variant:[{type:d,args:[{isSignal:!0,alias:`variant`,required:!1}]}],shortcut:[{type:d,args:[{isSignal:!0,alias:`shortcut`,required:!1}]}],nativeControl:[{type:m,args:[`control`,{isSignal:!0}]}]}},H=x([l({selector:`ids-menu-item`,host:{"[attr.data-variant]":`variant()`},providers:[{provide:I,useExisting:H}],template:`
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
    `,styles:[F,Be,N,Ie,B,V]})],H)})))()}var U;function init_menu_radio_group(){return(init_menu_radio_group=e((()=>{U=`:host{gap:var(--ids-space-2xs);flex-direction:column;display:flex}:host(:not(:first-child)):before,:host(:not(:last-child)):after{content:"";height:var(--ids-border-width);margin:var(--ids-space-2xs) var(--ids-space-sm);background-color:var(--ids-color-divider)}`})))()}var W;function init_menu_radio_group$1(){return(init_menu_radio_group$1=e((()=>{h(),init_menu_radio_group(),v(),W=class IdsMenuRadioGroup{value=ge.required();ariaLabel=g.required();static propDecorators={value:[{type:d,args:[{isSignal:!0,alias:`value`,required:!0}]},{type:S,args:[`valueChange`]}],ariaLabel:[{type:d,args:[{isSignal:!0,alias:`ariaLabel`,required:!0}]}]}},W=x([l({selector:`ids-menu-radio-group`,host:{role:`group`,"[attr.aria-label]":`ariaLabel()`},template:`<ng-content />`,styles:[U]})],W)})))()}var G;function init_menu_radio_item(){return(init_menu_radio_item=e((()=>{G=`.ids-menu-item-check{--ids-icon-margin-inline:auto 0;box-sizing:content-box;padding-inline-start:var(--ids-space-lg)}[aria-checked=false] .ids-menu-item-check{visibility:hidden}`})))()}var K;function init_menu_radio_item$1(){return(init_menu_radio_item$1=e((()=>{h(),P(),M(),k(),init_ids_menu_item(),init_menu_radio_item(),v(),E(),init_menu_item(),init_menu_radio_group$1(),K=class IdsMenuRadioItem{clicked=w();value=g.required();disabled=g(!1,{transform:C});nativeControl=u.required(`control`);group=b(W);checked=o(()=>this.group.value()===this.value());choose(e){this.group.value.set(this.value()),this.clicked.emit(e)}static propDecorators={clicked:[{type:S,args:[`clicked`]}],value:[{type:d,args:[{isSignal:!0,alias:`value`,required:!0}]}],disabled:[{type:d,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],nativeControl:[{type:m,args:[`control`,{isSignal:!0}]}]}},K=x([l({selector:`ids-menu-radio-item`,imports:[D],providers:[{provide:I,useExisting:K}],template:`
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
    `,styles:[F,N,Ie,B,G]})],K)})))()}var q;function init_menu_separator(){return(init_menu_separator=e((()=>{q=`:host{height:var(--ids-border-width);margin:var(--ids-space-2xs) var(--ids-space-sm);background-color:var(--ids-color-divider);display:block}`})))()}var J;function init_menu_separator$1(){return(init_menu_separator$1=e((()=>{h(),init_menu_separator(),v(),J=class IdsMenuSeparator{},J=x([l({selector:`ids-menu-separator`,host:{role:`separator`},template:``,styles:[q]})],J)})))()}var Y;function init_menu_trigger(){return(init_menu_trigger=e((()=>{h(),v(),A(),Pe(),Y=class IdsMenuTrigger{idsMenuTriggerFor=g.required();host=b(ie);renderer=b(se);destroyRef=b(ee);nativeControl=b(Fe,{self:!0}).nativeControl;fallbackControlId=`ids-menu-trigger-${b(j).getNextIdNumber()}`;constructor(){me(()=>this.connectToControl()),fe(()=>this.reflectMenuState())}connectToControl(){let e=this.nativeControl().nativeElement;e.id||=this.fallbackControlId;let t=this.renderer.listen(e,`click`,()=>this.idsMenuTriggerFor().toggle(this.host.nativeElement,e));this.destroyRef.onDestroy(t)}reflectMenuState(){let e=this.nativeControl().nativeElement,t=this.idsMenuTriggerFor();e.setAttribute(`aria-haspopup`,`menu`),e.setAttribute(`aria-expanded`,String(t.isOpen())),t.isOpen()?e.setAttribute(`aria-controls`,t.panelId):e.removeAttribute(`aria-controls`)}static ctorParameters=()=>[];static propDecorators={idsMenuTriggerFor:[{type:d,args:[{isSignal:!0,alias:`idsMenuTriggerFor`,required:!0}]}]}},Y=x([te({selector:`[idsMenuTriggerFor]`})],Y)})))()}function menuItem(e,t,n=``,r=``){let i=e.icons&&n?[O(`ids-icon`).withInput(`name`,n,``),t]:[t];return O(`ids-menu-item`).withInput(`shortcut`,e.shortcuts?r:``,``).withOutput(`clicked`).withContent(...i)}function radioItem(e){return O(`ids-menu-radio-item`).withInput(`value`,e.toLowerCase()).withOutput(`clicked`).withContent(e)}var X,Z,Ue,We,Ge,Ke,Q,$,qe;function init_menu_stories(){return(init_menu_stories=e((()=>{i(),be(),Ve(),E(),Oe(),Me(),Ne(),init_menu$1(),init_menu_item$2(),init_menu_radio_group$1(),init_menu_radio_item$1(),init_menu_separator$1(),init_menu_trigger(),r(),{action:X}=__STORYBOOK_MODULE_ACTIONS__,{expect:Z,screen:Ue,userEvent:We,waitFor:Ge}=__STORYBOOK_MODULE_TEST__,Ke={title:`Design System/Menu`,component:z,subcomponents:{IdsMenuTrigger:Y,IdsMenuItem:H,IdsMenuRadioGroup:W,IdsMenuRadioItem:K,IdsMenuSeparator:J},tags:[`autodocs`,`archetype:floating-layer`],decorators:[T({imports:[He,Y,H,W,K,J,D]})],argTypes:{icons:{control:`boolean`,description:"Shows the `ids-icon` of the items that have one.",table:{category:`playground`}},shortcuts:{control:`boolean`,description:"Shows the `shortcut` of the items that have one.",table:{category:`playground`}},isOpen:{control:!1,table:{defaultValue:{summary:`false`}}},close:{control:!1},...ke({"--ids-menu-padding":{description:"Padding of the panel. Set it on the `panelClass` class: the panel is rendered outside `ids-menu`.",syntax:`<length>`,defaultValue:`0.25rem 0.25rem`,control:!1},"--ids-menu-item-size":{description:"Height of a menu item. Set it on the `panelClass` class: the items are rendered outside `ids-menu`.",syntax:`<length>`,defaultValue:`1.75rem`,control:!1}})}},Q={args:{icons:!0,shortcuts:!0},render:e=>({props:{...e,clicked:X(`clicked`),realm:`lunaris`},template:[O(`ids-framed-button`).withBinding(`idsMenuTriggerFor`,`menu`).withContent(`Aldoria`).build(),O(`ids-menu`).withAttribute(`#menu`).withInput(`panelClass`,e.panelClass,``).withContent(menuItem(e,`Velmora`,``,`Control+D`),menuItem(e,`Kharzun`,`castle`),menuItem(e,`Ostravel`,`forest`,`Control+O`).withInput(`disabled`,!0,!1),O(`ids-menu-separator`),menuItem(e,`Brennhal`,`delete`,`Delete`).withInput(`variant`,`danger`,`neutral`),O(`ids-menu-radio-group`).withInput(`ariaLabel`,`Lorem ipsum`).withAttribute(`[(value)]`,`realm`).withContent(radioItem(`Lunaris`),radioItem(`Solveig`))).build()].join(`
`)}),beforeEach:()=>async()=>{await We.keyboard(`{Escape}`),await Ge(()=>Z(Ue.queryByRole(`menu`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Aldoria`}))}},$={decorators:[T({imports:[je]})],parameters:{controls:{disable:!0},pseudo:Ae(`button`)},render:()=>({props:{sections:[{name:`neutral`},{name:`danger`},{name:`checked`}],states:[`rest`,`hover`,`focus-visible`,`active`,`disabled`]},template:`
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
        `})},qe=[`Default`,`States`],Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
                        .withInput('ariaLabel', 'Lorem ipsum')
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}init_menu_stories();export{Q as Default,$ as States,qe as __namedExportsOrder,Ke as default};