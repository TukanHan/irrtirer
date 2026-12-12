import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{$t as t,An as n,C as r,En as i,F as a,Fn as o,H as s,In as ee,J as c,Ln as te,Pn as l,Q as ne,R as re,Rn as ie,S as ae,Sn as u,X as d,_ as f,bn as p,c as oe,dt as m,er as se,f as ce,fr as h,g,hn as le,i as ue,jn as de,l as fe,tr as pe,u as me,vr as _,z as v,zn as he}from"./core-Bscrxche.js";import{i as ge,r as _e}from"./timer-C96mqDti.js";import{n as ve,t as ye}from"./filter-CyPlVWeG.js";import{N as be,P as y,t as b,u as x}from"./_overlay-module-chunk-BGRn9o59.js";import{n as S,t as C}from"./icon-CFo1BdBF.js";import{b as w,n as T,o as E,y as D}from"./iframe-C2g2lGi6.js";import{n as O,t as k}from"./css-properties-BEnitJLb.js";import{a as A,n as j,t as M}from"./public-api-CoVlUNWh.js";import{n as N,t as P}from"./elem-builder-Cho_rnz6.js";import{n as xe,t as Se}from"./native-control-host-DOX5MC9f.js";import{n as Ce,t as we}from"./ids-focus-ring-ChDJHDL-.js";import{n as F,t as I}from"./identity-counter-D67_946J.js";import{a as Te,i as Ee,n as De,o as Oe,r as ke,t as Ae}from"./ids-floating-layer-DTrpzRnh.js";import{n as je,t as Me}from"./ids-item-YFs3JIC6.js";import{n as Ne,t as Pe}from"./framed-button-CWYwyXz5.js";import{n as Fe,t as Ie}from"./ids-type-body-Deh6H3sx.js";function debounceTime(e,t){return t===void 0&&(t=_e),he(function(n,r){var i=null,a=null,o=null,emit=function(){if(i){i.unsubscribe(),i=null;var e=a;a=null,r.next(e)}};function emitWhenIdle(){var n=o+e,a=t.now();a<n?(i=this.schedule(void 0,n-a),r.add(i)):emit()}n.subscribe(ee(r,function(n){a=n,o=t.now(),i||(i=t.schedule(emitWhenIdle,e),r.add(i))},function(){emit(),r.complete()},void 0,function(){a=i=null}))})}function init_debounceTime(){return(init_debounceTime=e((()=>{ge(),ie(),te()})))()}var L;function init_menu(){return(init_menu=e((()=>{L=`:host{display:none}.ids-menu-panel{--ids-floating-layer-padding:var(--ids-menu-padding,var(--ids-space-xs));--ids-floating-layer-min-inline-size:12.5rem;gap:var(--ids-space-2xs);flex-direction:column;display:flex}.ids-menu-panel:has(ids-icon){--ids-menu-has-icons:1}`})))()}var R,Typeahead;function init__typeahead_chunk(){return(init__typeahead_chunk=e((()=>{o(),D(),init_debounceTime(),ve(),n(),R=200,Typeahead=class{_letterKeyStream=new l;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new l;selectedItem=this._selectedItem;constructor(e,t){let n=typeof t?.debounceInterval==`number`?t.debounceInterval:R;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(e),this._setupKeyHandler(n)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(e){this._selectedItemIndex=e}setItems(e){this._items=e}handleKey(e){let t=e.keyCode;e.key&&e.key.length===1?this._letterKeyStream.next(e.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(e){this._letterKeyStream.pipe(w(e=>this._pressedLetters.push(e)),debounceTime(e),ye(()=>this._pressedLetters.length>0),de(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let n=(this._selectedItemIndex+t)%this._items.length,r=this._items[n];if(!this._skipPredicateFn?.(r)&&r.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(r);break}}this._pressedLetters=[]})}}})))()}var ListKeyManager;function init__list_key_manager_chunk(){return(init__list_key_manager_chunk=e((()=>{g(),pe(),o(),init__typeahead_chunk(),y(),ListKeyManager=class{_items;_activeItemIndex=i(-1);_activeItem=i(null);_wrap=!1;_typeaheadSubscription=se.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=e=>e.disabled;constructor(e,t){this._items=e,e instanceof d?this._itemChangesSubscription=e.changes.subscribe(e=>this._itemsChanged(e.toArray())):u(e)&&(this._effectRef=le(()=>this._itemsChanged(e()),{injector:t}))}tabOut=new l;change=new l;skipPredicate(e){return this._skipPredicateFn=e,this}withWrap(e=!0){return this._wrap=e,this}withVerticalOrientation(e=!0){return this._vertical=e,this}withHorizontalOrientation(e){return this._horizontal=e,this}withAllowedModifierKeys(e){return this._allowedModifierKeys=e,this}withTypeAhead(e=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new Typeahead(t,{debounceInterval:typeof e==`number`?e:void 0,skipPredicate:e=>this._skipPredicateFn(e)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(e=>{this.setActiveItem(e)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(e=!0){return this._homeAndEnd=e,this}withPageUpDown(e=!0,t=10){return this._pageUpAndDown={enabled:e,delta:t},this}setActiveItem(e){let t=this._activeItem();this.updateActiveItem(e),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(e){let t=e.keyCode,n=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(t=>!e[t]||this._allowedModifierKeys.indexOf(t)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&n){this.setNextItemActive();break}return;case 38:if(this._vertical&&n){this.setPreviousItemActive();break}return;case 39:if(this._horizontal&&n){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}return;case 37:if(this._horizontal&&n){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}return;case 36:if(this._homeAndEnd&&n){this.setFirstItemActive();break}return;case 35:if(this._homeAndEnd&&n){this.setLastItemActive();break}return;case 33:if(this._pageUpAndDown.enabled&&n){let e=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(e>0?e:0,1);break}return;case 34:if(this._pageUpAndDown.enabled&&n){let e=this._activeItemIndex()+this._pageUpAndDown.delta,t=this._getItemsArray().length;this._setActiveItemByIndex(e<t?e:t-1,-1);break}return;default:(n||be(e,`shiftKey`))&&this._typeahead?.handleKey(e);return}this._typeahead?.reset(),e.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(e){let t=this._getItemsArray(),n=typeof e==`number`?e:t.indexOf(e),r=t[n];this._activeItem.set(r??null),this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(e){this._wrap?this._setActiveInWrapMode(e):this._setActiveInDefaultMode(e)}_setActiveInWrapMode(e){let t=this._getItemsArray();for(let n=1;n<=t.length;n++){let r=(this._activeItemIndex()+e*n+t.length)%t.length,i=t[r];if(!this._skipPredicateFn(i)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(e){this._setActiveItemByIndex(this._activeItemIndex()+e,e)}_setActiveItemByIndex(e,t){let n=this._getItemsArray();if(n[e]){for(;this._skipPredicateFn(n[e]);)if(e+=t,!n[e])return;this.setActiveItem(e)}}_getItemsArray(){return u(this._items)?this._items():this._items instanceof d?this._items.toArray():this._items}_itemsChanged(e){this._typeahead?.setItems(e);let t=this._activeItem();if(t){let n=e.indexOf(t);n>-1&&n!==this._activeItemIndex()&&(this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n))}}}})))()}var z;function init_menu_item(){return(init_menu_item=e((()=>{z=`:host{--ids-item-color:var(--ids-color-text);--ids-icon-size:1.25em;--ids-icon-color:var(--ids-color-text-secondary);--ids-menu-item-icon-column:calc(var(--ids-menu-has-icons,0) * (var(--ids-icon-size) + var(--ids-space-sm)));--ids-menu-item-inset-start:calc(var(--ids-space-md) - var(--ids-menu-has-icons,0) * (var(--ids-space-md) - var(--ids-space-sm)));display:block}:host .ids-menu-item{gap:var(--ids-space-sm);width:100%;height:var(--ids-menu-item-size,1.75rem);padding:0 var(--ids-space-md) 0 var(--ids-menu-item-inset-start);white-space:nowrap}:host .ids-menu-item-shortcut{color:var(--ids-color-text-secondary);margin-inline-start:auto;padding-inline-start:var(--ids-space-lg)}:host(:not(:has(ids-icon))) .ids-menu-item{padding-inline-start:calc(var(--ids-menu-item-inset-start) + var(--ids-menu-item-icon-column))}:host([data-variant=danger]){--ids-item-color:var(--ids-color-danger-text);--ids-item-color-hover:var(--ids-color-danger-text);--ids-icon-color:currentColor;--ids-focus-ring-color:var(--ids-color-danger);--ids-focus-ring-bloom:var(--ids-bloom-danger)}`})))()}var B;function init_menu_item$1(){return(init_menu_item$1=e((()=>{_(),Fe(),Ee(),je(),Ce(),init_menu_item(),g(),B=class IdsMenuItem{clicked=ae();disabled=f(!1,{transform:me});variant=f(`neutral`);shortcut=f(``);nativeControl=r.required(`control`);static propDecorators={clicked:[{type:c,args:[`clicked`]}],disabled:[{type:s,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}],variant:[{type:s,args:[{isSignal:!0,alias:`variant`,required:!1,transform:void 0}]}],shortcut:[{type:s,args:[{isSignal:!0,alias:`shortcut`,required:!1,transform:void 0}]}],nativeControl:[{type:oe,args:[`control`,{isSignal:!0}]}]}},B=h([a({selector:`ids-menu-item`,host:{"[attr.data-variant]":`variant()`},template:`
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
    `,styles:[Ie,ke,Me,we,z]})],B)})))()}var V;function init_menu$1(){return(init_menu$1=e((()=>{_(),De(),init_menu(),init__list_key_manager_chunk(),x(),g(),Oe(),F(),init_menu_item$1(),V=class IdsMenu{panelClass=f();panelId=`ids-menu-${p(I).getNextIdNumber()}`;viewportMargin=8;host=p(v);items=ce(B,{descendants:!0});openState=i(!1);isOpen=this.openState.asReadonly();origin=i(this.host.nativeElement);labelledBy=i(null);side=i(`bottom`);positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`}];triggerControl;keyManager;itemClicks=[];toggle(e,t){this.origin.set(e),this.triggerControl=t,this.labelledBy.set(t.id),this.openState.update(e=>!e)}close(){this.openState.set(!1)}onOpened(){let e=this.items().map(e=>e.nativeControl().nativeElement);this.keyManager=new ListKeyManager(e).withWrap().withHomeAndEnd(),this.keyManager.setFirstItemActive(),this.keyManager.activeItem?.focus(),this.itemClicks=this.items().map(e=>e.clicked.subscribe(()=>this.closeAndReturnFocus()))}onClosed(){this.keyManager?.destroy(),this.keyManager=void 0,this.itemClicks.forEach(e=>e.unsubscribe()),this.itemClicks=[]}onPositionChange(e){this.side.set(Te(e.connectionPair))}onKeydown(e){e.key===`Escape`||e.key===`Tab`?this.closeAndReturnFocus():(this.keyManager?.onKeydown(e),this.keyManager?.activeItem?.focus())}closeAndReturnFocus(){this.close(),this.triggerControl?.setAttribute(`aria-expanded`,`false`),this.triggerControl?.focus()}static propDecorators={panelClass:[{type:s,args:[{isSignal:!0,alias:`panelClass`,required:!1,transform:void 0}]}],items:[{type:ue,args:[B,{descendants:!0,isSignal:!0}]}]}},V=h([a({selector:`ids-menu`,imports:[b],template:`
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
    `,styles:[Ae,L]})],V)})))()}var H;function init_menu_separator(){return(init_menu_separator=e((()=>{H=`:host{height:var(--ids-border-width);margin:var(--ids-space-2xs) var(--ids-space-sm);background-color:var(--ids-color-border);display:block}`})))()}var U;function init_menu_separator$1(){return(init_menu_separator$1=e((()=>{_(),init_menu_separator(),g(),U=class IdsMenuSeparator{},U=h([a({selector:`ids-menu-separator`,host:{role:`separator`},template:``,styles:[H]})],U)})))()}var W;function init_menu_trigger(){return(init_menu_trigger=e((()=>{_(),g(),F(),xe(),W=class IdsMenuTrigger{idsMenuTriggerFor=f.required();host=p(v);renderer=p(ne);destroyRef=p(t);nativeControl=p(Se,{self:!0}).nativeControl;fallbackControlId=`ids-menu-trigger-${p(I).getNextIdNumber()}`;constructor(){m(()=>this.connectToControl()),fe(()=>this.reflectMenuState())}connectToControl(){let e=this.nativeControl().nativeElement;e.id||=this.fallbackControlId;let t=this.renderer.listen(e,`click`,()=>this.idsMenuTriggerFor().toggle(this.host.nativeElement,e));this.destroyRef.onDestroy(t)}reflectMenuState(){let e=this.nativeControl().nativeElement,t=this.idsMenuTriggerFor();e.setAttribute(`aria-haspopup`,`menu`),e.setAttribute(`aria-expanded`,String(t.isOpen())),t.isOpen()?e.setAttribute(`aria-controls`,t.panelId):e.removeAttribute(`aria-controls`)}static ctorParameters=()=>[];static propDecorators={idsMenuTriggerFor:[{type:s,args:[{isSignal:!0,alias:`idsMenuTriggerFor`,required:!0,transform:void 0}]}]}},W=h([re({selector:`[idsMenuTriggerFor]`})],W)})))()}function menuItem(e,t,n=``,r=``){let i=e.icons&&n?[P(`ids-icon`).withInput(`name`,n,``),t]:[t];return P(`ids-menu-item`).withInput(`shortcut`,e.shortcuts?r:``,``).withOutput(`clicked`).withContent(...i)}var G,K,q,J,Y,X,Z,Q,$;function init_menu_stories(){return(init_menu_stories=e((()=>{T(),Ne(),S(),O(),M(),N(),init_menu$1(),init_menu_item$1(),init_menu_separator$1(),init_menu_trigger(),{action:G}=__STORYBOOK_MODULE_ACTIONS__,{expect:K,screen:q,userEvent:J,waitFor:Y}=__STORYBOOK_MODULE_TEST__,X={title:`Design System/Menu`,component:V,subcomponents:{IdsMenuTrigger:W,IdsMenuItem:B,IdsMenuSeparator:U},tags:[`autodocs`],decorators:[E({imports:[Pe,W,B,U,C]})],argTypes:{icons:{control:`boolean`,description:"Shows the `ids-icon` of the items that have one.",table:{category:`playground`}},shortcuts:{control:`boolean`,description:"Shows the `shortcut` of the items that have one.",table:{category:`playground`}},isOpen:{control:!1,table:{defaultValue:{summary:`false`}}},close:{control:!1},...k({"--ids-menu-padding":{description:"Padding of the panel. Set it on the `panelClass` class: the panel is rendered outside `ids-menu`.",syntax:`<length>`,defaultValue:`0.25rem 0.25rem`,control:!1},"--ids-menu-item-size":{description:"Height of a menu item. Set it on the `panelClass` class: the items are rendered outside `ids-menu`.",syntax:`<length>`,defaultValue:`1.75rem`,control:!1}})}},Z={args:{icons:!0,shortcuts:!0},render:e=>({props:{...e,clicked:G(`clicked`)},template:[P(`ids-framed-button`).withBinding(`idsMenuTriggerFor`,`menu`).withContent(`Aldoria`).build(),P(`ids-menu`).withAttribute(`#menu`).withInput(`panelClass`,e.panelClass,``).withContent(menuItem(e,`Velmora`,``,`Control+D`),menuItem(e,`Kharzun`,`castle`),menuItem(e,`Ostravel`,`forest`,`Control+O`).withInput(`disabled`,!0,!1),P(`ids-menu-separator`),menuItem(e,`Brennhal`,`delete`,`Delete`).withInput(`variant`,`danger`,`neutral`)).build()].join(`
`)}),beforeEach:()=>async()=>{await J.keyboard(`{Escape}`),await Y(()=>K(q.queryByRole(`menu`)).toBeNull())},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Aldoria`}))}},Q={decorators:[E({imports:[j]})],parameters:{controls:{disable:!0},pseudo:A(`button`)},render:()=>({props:{sections:[{name:`neutral`},{name:`danger`}],states:[`rest`,`hover`,`focus-visible`,`active`,`disabled`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <div role="menu" [attr.aria-label]="state">
                        <ids-menu-item [variant]="section.name" [disabled]="state === 'disabled'">{{ state }}</ids-menu-item>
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
      clicked: action('clicked')
    },
    template: [elem('ids-framed-button').withBinding('idsMenuTriggerFor', 'menu').withContent('Aldoria').build(), elem('ids-menu').withAttribute('#menu').withInput('panelClass', args.panelClass, '').withContent(menuItem(args, 'Velmora', '', 'Control+D'), menuItem(args, 'Kharzun', 'castle'), menuItem(args, 'Ostravel', 'forest', 'Control+O').withInput('disabled', true, false), elem('ids-menu-separator'), menuItem(args, 'Brennhal', 'delete', 'Delete').withInput('variant', 'danger', 'neutral')).build()].join('\\n')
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
      }],
      states: ['rest', 'hover', 'focus-visible', 'active', 'disabled']
    },
    // \`role="menu"\` gives each \`menuitem\` its required parent; the real panel lives in an overlay the matrix cannot hold.
    template: \`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <div role="menu" [attr.aria-label]="state">
                        <ids-menu-item [variant]="section.name" [disabled]="state === 'disabled'">{{ state }}</ids-menu-item>
                    </div>
                </ng-template>
            </sb-state-matrix>
        \`
  })
}`,...Q.parameters?.docs?.source}}}})))()}init_menu_stories();export{Z as Default,Q as States,$ as __namedExportsOrder,X as default};