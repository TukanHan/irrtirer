import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{An as t,C as n,En as r,F as i,H as a,J as o,Jt as ee,Mn as te,Nn as ne,Pn as re,Q as ie,R as ae,S as s,Tn as oe,X as c,Xn as se,Yn as ce,_ as l,_n as u,b as le,c as d,dt as ue,en as de,f as fe,g as f,hn as p,i as pe,jn as me,kn as m,l as he,pr as h,sr as g,u as _,un as ge,w as _e,xn as v,z as y}from"./core-B0vn8olT.js";import{i as ve,r as ye}from"./timer-D3Jejvfj.js";import{n as be,t as xe}from"./filter-BVUzvOIW.js";import{A as Se,j as Ce,t as we,u as Te}from"./_overlay-module-chunk-tzOX10f_.js";import{n as b,t as x}from"./icon-mMpU7_di.js";import{S as Ee,c as S,i as De,x as Oe}from"./iframe-nv5eBQsc.js";import{n as ke,t as Ae}from"./css-properties-BEnitJLb.js";import{a as je,n as Me,t as Ne}from"./public-api-YZ0w0sXr.js";import{n as Pe,t as C}from"./elem-builder-Cho_rnz6.js";import{n as Fe,t as Ie}from"./native-control-host-CmozNjlX.js";import{n as w,t as Le}from"./ids-focus-ring-9GBqjdFJ.js";import{n as T,t as E}from"./identity-counter-BB_a5tUq.js";import{i as Re,n as ze,r as Be,t as Ve}from"./ids-type-caption-BgQZRqyQ.js";import{n as D,t as O}from"./ids-item-YFs3JIC6.js";import{n as He,t as Ue}from"./framed-button-BXELo0Tj.js";import{n as We,t as Ge}from"./ids-floating-layer-BoYf3ihw.js";import{n as k,t as A}from"./ids-type-body-BFzIJh-t.js";function debounceTime(e,t){return t===void 0&&(t=ye),re(function(n,r){var i=null,a=null,o=null,emit=function(){if(i){i.unsubscribe(),i=null;var e=a;a=null,r.next(e)}};function emitWhenIdle(){var n=o+e,a=t.now();a<n?(i=this.schedule(void 0,n-a),r.add(i)):emit()}n.subscribe(me(r,function(n){a=n,o=t.now(),i||(i=t.schedule(emitWhenIdle,e),r.add(i))},function(){emit(),r.complete()},void 0,function(){a=i=null}))})}function init_debounceTime(){return(init_debounceTime=e((()=>{ve(),ne(),te()})))()}var j;function init_menu_item(){return(init_menu_item=e((()=>{f(),j=new de(`IdsMenuItem`)})))()}var M;function init_menu(){return(init_menu=e((()=>{M=`:host{display:none}.ids-menu-panel{--ids-floating-layer-padding:var(--ids-menu-padding,var(--ids-space-xs));--ids-floating-layer-min-inline-size:12.5rem;gap:var(--ids-space-2xs);flex-direction:column;display:flex}.ids-menu-panel:has(ids-icon:not(.ids-menu-item-check)){--ids-menu-has-icons:1}`})))()}var N,Typeahead;function init__typeahead_chunk(){return(init__typeahead_chunk=e((()=>{t(),Oe(),init_debounceTime(),be(),oe(),N=200,Typeahead=class{_letterKeyStream=new m;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new m;selectedItem=this._selectedItem;constructor(e,t){let n=typeof t?.debounceInterval==`number`?t.debounceInterval:N;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(e),this._setupKeyHandler(n)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(e){this._selectedItemIndex=e}setItems(e){this._items=e}handleKey(e){let t=e.keyCode;e.key&&e.key.length===1?this._letterKeyStream.next(e.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(e){this._letterKeyStream.pipe(Ee(e=>this._pressedLetters.push(e)),debounceTime(e),xe(()=>this._pressedLetters.length>0),r(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let n=(this._selectedItemIndex+t)%this._items.length,r=this._items[n];if(!this._skipPredicateFn?.(r)&&r.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(r);break}}this._pressedLetters=[]})}}})))()}var ListKeyManager;function init__list_key_manager_chunk(){return(init__list_key_manager_chunk=e((()=>{f(),se(),t(),init__typeahead_chunk(),Ce(),ListKeyManager=class{_items;_activeItemIndex=v(-1);_activeItem=v(null);_wrap=!1;_typeaheadSubscription=ce.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=e=>e.disabled;constructor(e,t){this._items=e,e instanceof c?this._itemChangesSubscription=e.changes.subscribe(e=>this._itemsChanged(e.toArray())):u(e)&&(this._effectRef=ge(()=>this._itemsChanged(e()),{injector:t}))}tabOut=new m;change=new m;skipPredicate(e){return this._skipPredicateFn=e,this}withWrap(e=!0){return this._wrap=e,this}withVerticalOrientation(e=!0){return this._vertical=e,this}withHorizontalOrientation(e){return this._horizontal=e,this}withAllowedModifierKeys(e){return this._allowedModifierKeys=e,this}withTypeAhead(e=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new Typeahead(t,{debounceInterval:typeof e==`number`?e:void 0,skipPredicate:e=>this._skipPredicateFn(e)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(e=>{this.setActiveItem(e)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(e=!0){return this._homeAndEnd=e,this}withPageUpDown(e=!0,t=10){return this._pageUpAndDown={enabled:e,delta:t},this}setActiveItem(e){let t=this._activeItem();this.updateActiveItem(e),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(e){let t=e.keyCode,n=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(t=>!e[t]||this._allowedModifierKeys.indexOf(t)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&n){this.setNextItemActive();break}return;case 38:if(this._vertical&&n){this.setPreviousItemActive();break}return;case 39:if(this._horizontal&&n){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}return;case 37:if(this._horizontal&&n){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}return;case 36:if(this._homeAndEnd&&n){this.setFirstItemActive();break}return;case 35:if(this._homeAndEnd&&n){this.setLastItemActive();break}return;case 33:if(this._pageUpAndDown.enabled&&n){let e=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(e>0?e:0,1);break}return;case 34:if(this._pageUpAndDown.enabled&&n){let e=this._activeItemIndex()+this._pageUpAndDown.delta,t=this._getItemsArray().length;this._setActiveItemByIndex(e<t?e:t-1,-1);break}return;default:(n||Se(e,`shiftKey`))&&this._typeahead?.handleKey(e);return}this._typeahead?.reset(),e.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(e){let t=this._getItemsArray(),n=typeof e==`number`?e:t.indexOf(e),r=t[n];this._activeItem.set(r??null),this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(e){this._wrap?this._setActiveInWrapMode(e):this._setActiveInDefaultMode(e)}_setActiveInWrapMode(e){let t=this._getItemsArray();for(let n=1;n<=t.length;n++){let r=(this._activeItemIndex()+e*n+t.length)%t.length,i=t[r];if(!this._skipPredicateFn(i)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(e){this._setActiveItemByIndex(this._activeItemIndex()+e,e)}_setActiveItemByIndex(e,t){let n=this._getItemsArray();if(n[e]){for(;this._skipPredicateFn(n[e]);)if(e+=t,!n[e])return;this.setActiveItem(e)}}_getItemsArray(){return u(this._items)?this._items():this._items instanceof c?this._items.toArray():this._items}_itemsChanged(e){this._typeahead?.setItems(e);let t=this._activeItem();if(t){let n=e.indexOf(t);n>-1&&n!==this._activeItemIndex()&&(this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n))}}}})))()}var P;function init_menu$1(){return(init_menu$1=e((()=>{h(),We(),init_menu(),init__list_key_manager_chunk(),Te(),f(),Re(),T(),init_menu_item(),P=class IdsMenu{panelClass=l();panelId=`ids-menu-${p(E).getNextIdNumber()}`;viewportMargin=8;host=p(y);items=fe(j,{descendants:!0});openState=v(!1);isOpen=this.openState.asReadonly();origin=v(this.host.nativeElement);labelledBy=v(null);side=v(`bottom`);positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];triggerControl;keyManager;itemClicks=[];toggle(e,t){this.origin.set(e),this.triggerControl=t,this.labelledBy.set(t.id),this.openState.update(e=>!e)}close(){this.openState.set(!1)}onOpened(){let e=this.items().map(e=>e.nativeControl().nativeElement);this.keyManager=new ListKeyManager(e).withWrap().withHomeAndEnd(),this.keyManager.setFirstItemActive(),this.keyManager.activeItem?.focus(),this.itemClicks=this.items().map(e=>e.clicked.subscribe(()=>this.closeAndReturnFocus()))}onClosed(){this.keyManager?.destroy(),this.keyManager=void 0,this.itemClicks.forEach(e=>e.unsubscribe()),this.itemClicks=[]}onPositionChange(e){this.side.set(Be(e.connectionPair))}onKeydown(e){e.key===`Escape`||e.key===`Tab`?this.closeAndReturnFocus():(this.keyManager?.onKeydown(e),this.keyManager?.activeItem?.focus())}closeAndReturnFocus(){this.close(),this.triggerControl?.setAttribute(`aria-expanded`,`false`),this.triggerControl?.focus()}static propDecorators={panelClass:[{type:a,args:[{isSignal:!0,alias:`panelClass`,required:!1,transform:void 0}]}],items:[{type:pe,args:[j,{descendants:!0,isSignal:!0}]}]}},P=g([i({selector:`ids-menu`,imports:[we],template:`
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
    `,styles:[Ge,M]})],P)})))()}var F;function init_ids_menu_item(){return(init_ids_menu_item=e((()=>{F=`:host{--ids-item-color:var(--ids-color-text);--ids-icon-size:1.25em;--ids-icon-color:var(--ids-color-text-secondary);--ids-menu-item-icon-column:calc(var(--ids-menu-has-icons,0) * (var(--ids-icon-size) + var(--ids-space-sm)));--ids-menu-item-inset-start:calc(var(--ids-space-md) - var(--ids-menu-has-icons,0) * (var(--ids-space-md) - var(--ids-space-sm)));display:block}:host .ids-menu-item{gap:var(--ids-space-sm);width:100%;height:var(--ids-menu-item-size,1.75rem);padding:0 var(--ids-space-md) 0 var(--ids-menu-item-inset-start);white-space:nowrap}:host(:not(:has(ids-icon:not(.ids-menu-item-check)))) .ids-menu-item{padding-inline-start:calc(var(--ids-menu-item-inset-start) + var(--ids-menu-item-icon-column))}`})))()}var I;function init_menu_item$1(){return(init_menu_item$1=e((()=>{I=`.ids-menu-item-shortcut{color:var(--ids-color-text-secondary);margin-inline-start:auto;padding-inline-start:var(--ids-space-lg)}:host([data-variant=danger]){--ids-item-color:var(--ids-color-danger-text);--ids-item-color-hover:var(--ids-color-danger-text);--ids-icon-color:currentColor;--ids-focus-ring-color:var(--ids-color-danger);--ids-focus-ring-bloom:var(--ids-bloom-danger)}`})))()}var L;function init_menu_item$2(){return(init_menu_item$2=e((()=>{h(),k(),ze(),D(),w(),init_ids_menu_item(),init_menu_item$1(),f(),init_menu_item(),L=class IdsMenuItem{clicked=s();disabled=l(!1,{transform:_});variant=l(`neutral`);shortcut=l(``);nativeControl=n.required(`control`);static propDecorators={clicked:[{type:o,args:[`clicked`]}],disabled:[{type:a,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}],variant:[{type:a,args:[{isSignal:!0,alias:`variant`,required:!1,transform:void 0}]}],shortcut:[{type:a,args:[{isSignal:!0,alias:`shortcut`,required:!1,transform:void 0}]}],nativeControl:[{type:d,args:[`control`,{isSignal:!0}]}]}},L=g([i({selector:`ids-menu-item`,host:{"[attr.data-variant]":`variant()`},providers:[{provide:j,useExisting:L}],template:`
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
    `,styles:[A,Ve,O,Le,F,I]})],L)})))()}var R;function init_menu_radio_group(){return(init_menu_radio_group=e((()=>{R=`:host{gap:var(--ids-space-2xs);flex-direction:column;display:flex}:host(:not(:first-child)):before,:host(:not(:last-child)):after{content:"";height:var(--ids-border-width);margin:var(--ids-space-2xs) var(--ids-space-sm);background-color:var(--ids-color-border)}`})))()}var z;function init_menu_radio_group$1(){return(init_menu_radio_group$1=e((()=>{h(),init_menu_radio_group(),f(),z=class IdsMenuRadioGroup{value=le.required();ariaLabel=l.required();static propDecorators={value:[{type:a,args:[{isSignal:!0,alias:`value`,required:!0}]},{type:o,args:[`valueChange`]}],ariaLabel:[{type:a,args:[{isSignal:!0,alias:`ariaLabel`,required:!0,transform:void 0}]}]}},z=g([i({selector:`ids-menu-radio-group`,host:{role:`group`,"[attr.aria-label]":`ariaLabel()`},template:`<ng-content />`,styles:[R]})],z)})))()}var B;function init_menu_radio_item(){return(init_menu_radio_item=e((()=>{B=`.ids-menu-item-check{--ids-icon-margin-inline:auto 0;box-sizing:content-box;padding-inline-start:var(--ids-space-lg)}[aria-checked=false] .ids-menu-item-check{visibility:hidden}`})))()}var V;function init_menu_radio_item$1(){return(init_menu_radio_item$1=e((()=>{h(),k(),D(),w(),init_ids_menu_item(),init_menu_radio_item(),f(),b(),init_menu_item(),init_menu_radio_group$1(),V=class IdsMenuRadioItem{clicked=s();value=l.required();disabled=l(!1,{transform:_});nativeControl=n.required(`control`);group=p(z);checked=_e(()=>this.group.value()===this.value());choose(e){this.group.value.set(this.value()),this.clicked.emit(e)}static propDecorators={clicked:[{type:o,args:[`clicked`]}],value:[{type:a,args:[{isSignal:!0,alias:`value`,required:!0,transform:void 0}]}],disabled:[{type:a,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}],nativeControl:[{type:d,args:[`control`,{isSignal:!0}]}]}},V=g([i({selector:`ids-menu-radio-item`,imports:[x],providers:[{provide:j,useExisting:V}],template:`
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
    `,styles:[A,O,Le,F,B]})],V)})))()}var H;function init_menu_separator(){return(init_menu_separator=e((()=>{H=`:host{height:var(--ids-border-width);margin:var(--ids-space-2xs) var(--ids-space-sm);background-color:var(--ids-color-border);display:block}`})))()}var U;function init_menu_separator$1(){return(init_menu_separator$1=e((()=>{h(),init_menu_separator(),f(),U=class IdsMenuSeparator{},U=g([i({selector:`ids-menu-separator`,host:{role:`separator`},template:``,styles:[H]})],U)})))()}var W;function init_menu_trigger(){return(init_menu_trigger=e((()=>{h(),f(),T(),Fe(),W=class IdsMenuTrigger{idsMenuTriggerFor=l.required();host=p(y);renderer=p(ie);destroyRef=p(ee);nativeControl=p(Ie,{self:!0}).nativeControl;fallbackControlId=`ids-menu-trigger-${p(E).getNextIdNumber()}`;constructor(){ue(()=>this.connectToControl()),he(()=>this.reflectMenuState())}connectToControl(){let e=this.nativeControl().nativeElement;e.id||=this.fallbackControlId;let t=this.renderer.listen(e,`click`,()=>this.idsMenuTriggerFor().toggle(this.host.nativeElement,e));this.destroyRef.onDestroy(t)}reflectMenuState(){let e=this.nativeControl().nativeElement,t=this.idsMenuTriggerFor();e.setAttribute(`aria-haspopup`,`menu`),e.setAttribute(`aria-expanded`,String(t.isOpen())),t.isOpen()?e.setAttribute(`aria-controls`,t.panelId):e.removeAttribute(`aria-controls`)}static ctorParameters=()=>[];static propDecorators={idsMenuTriggerFor:[{type:a,args:[{isSignal:!0,alias:`idsMenuTriggerFor`,required:!0,transform:void 0}]}]}},W=g([ae({selector:`[idsMenuTriggerFor]`})],W)})))()}function menuItem(e,t,n=``,r=``){let i=e.icons&&n?[C(`ids-icon`).withInput(`name`,n,``),t]:[t];return C(`ids-menu-item`).withInput(`shortcut`,e.shortcuts?r:``,``).withOutput(`clicked`).withContent(...i)}function radioItem(e){return C(`ids-menu-radio-item`).withInput(`value`,e.toLowerCase()).withOutput(`clicked`).withContent(e)}var G,K,q,J,Y,X,Z,Q,$;function init_menu_stories(){return(init_menu_stories=e((()=>{De(),He(),b(),ke(),Ne(),Pe(),init_menu$1(),init_menu_item$2(),init_menu_radio_group$1(),init_menu_radio_item$1(),init_menu_separator$1(),init_menu_trigger(),{action:G}=__STORYBOOK_MODULE_ACTIONS__,{expect:K,screen:q,userEvent:J,waitFor:Y}=__STORYBOOK_MODULE_TEST__,X={title:`Design System/Menu`,component:P,subcomponents:{IdsMenuTrigger:W,IdsMenuItem:L,IdsMenuRadioGroup:z,IdsMenuRadioItem:V,IdsMenuSeparator:U},tags:[`autodocs`],decorators:[S({imports:[Ue,W,L,z,V,U,x]})],argTypes:{icons:{control:`boolean`,description:"Shows the `ids-icon` of the items that have one.",table:{category:`playground`}},shortcuts:{control:`boolean`,description:"Shows the `shortcut` of the items that have one.",table:{category:`playground`}},isOpen:{control:!1,table:{defaultValue:{summary:`false`}}},close:{control:!1},...Ae({"--ids-menu-padding":{description:"Padding of the panel. Set it on the `panelClass` class: the panel is rendered outside `ids-menu`.",syntax:`<length>`,defaultValue:`0.25rem 0.25rem`,control:!1},"--ids-menu-item-size":{description:"Height of a menu item. Set it on the `panelClass` class: the items are rendered outside `ids-menu`.",syntax:`<length>`,defaultValue:`1.75rem`,control:!1}})}},Z={args:{icons:!0,shortcuts:!0},render:e=>({props:{...e,clicked:G(`clicked`),realm:`lunaris`},template:[C(`ids-framed-button`).withBinding(`idsMenuTriggerFor`,`menu`).withContent(`Aldoria`).build(),C(`ids-menu`).withAttribute(`#menu`).withInput(`panelClass`,e.panelClass,``).withContent(menuItem(e,`Velmora`,``,`Control+D`),menuItem(e,`Kharzun`,`castle`),menuItem(e,`Ostravel`,`forest`,`Control+O`).withInput(`disabled`,!0,!1),C(`ids-menu-separator`),menuItem(e,`Brennhal`,`delete`,`Delete`).withInput(`variant`,`danger`,`neutral`),C(`ids-menu-radio-group`).withInput(`ariaLabel`,`Realm`).withAttribute(`[(value)]`,`realm`).withContent(radioItem(`Lunaris`),radioItem(`Solveig`))).build()].join(`
`)}),beforeEach:()=>async()=>{await J.keyboard(`{Escape}`),await Y(()=>K(q.queryByRole(`menu`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Aldoria`}))}},Q={decorators:[S({imports:[Me]})],parameters:{controls:{disable:!0},pseudo:je(`button`)},render:()=>({props:{sections:[{name:`neutral`},{name:`danger`},{name:`checked`}],states:[`rest`,`hover`,`focus-visible`,`active`,`disabled`]},template:`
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
    shortcuts: true
  },
  render: args => ({
    props: {
      ...args,
      clicked: action('clicked'),
      realm: 'lunaris'
    },
    template: [elem('ids-framed-button').withBinding('idsMenuTriggerFor', 'menu').withContent('Aldoria').build(), elem('ids-menu').withAttribute('#menu').withInput('panelClass', args.panelClass, '').withContent(menuItem(args, 'Velmora', '', 'Control+D'), menuItem(args, 'Kharzun', 'castle'), menuItem(args, 'Ostravel', 'forest', 'Control+O').withInput('disabled', true, false), elem('ids-menu-separator'), menuItem(args, 'Brennhal', 'delete', 'Delete').withInput('variant', 'danger', 'neutral'), elem('ids-menu-radio-group').withInput('ariaLabel', 'Realm').withAttribute('[(value)]', 'realm').withContent(radioItem('Lunaris'), radioItem('Solveig'))).build()].join('\\n')
  }),
  beforeEach: () => async () => {
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Aldoria'
    }));
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  decorators: [moduleMetadata({
    imports: [StateMatrix]
  })],
  parameters: {
    controls: {
      disable: true
    },
    pseudo: pseudoStates('button')
  },
  render: () => ({
    props: {
      sections: [{
        name: 'neutral'
      }, {
        name: 'danger'
      }, {
        name: 'checked'
      }],
      states: ['rest', 'hover', 'focus-visible', 'active', 'disabled']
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
        \`
  })
}`,...Q.parameters?.docs?.source}}}})))()}init_menu_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};