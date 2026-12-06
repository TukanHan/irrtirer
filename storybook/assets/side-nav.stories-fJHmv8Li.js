import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{An as t,F as n,H as r,_ as i,bn as a,fr as o,g as s,jn as c,u as l,vr as u}from"./core-Bscrxche.js";import{i as d,t as f}from"./rxjs-interop-BBOVERYS.js";import{a as p,c as m,i as h,l as g,n as _,o as v,r as y,s as b,t as x}from"./_router_module-chunk-BKvTwoVk.js";import{n as S,t as C}from"./filter-CyPlVWeG.js";import{n as w,t as T}from"./icon-C5ajPdJg.js";import{i as E,n as D,o as O,r as k}from"./iframe-DEdg-TKa.js";import{a as A,n as j,t as M}from"./public-api-CoVlUNWh.js";import{n as N,t as P}from"./elem-builder-Cho_rnz6.js";import{n as F,t as I}from"./ids-focus-ring-DpoLJ_21.js";import{n as L,t as R}from"./ids-item-C6JOYA55.js";import{n as z,t as B}from"./tooltip-KjTDZW56.js";var V;function init__virtual_angular_jit_style_inline_0b5a8320b1a5f96a(){return(init__virtual_angular_jit_style_inline_0b5a8320b1a5f96a=e((()=>{V=`
        :host {
            display: flex;
            width: 100%;
            justify-content: center;
            align-items: center;
        }
    `})))()}var H;function init_ids_surface(){return(init_ids_surface=e((()=>{H=`:host{border-style:solid;border-color:var(--ids-surface-border-color,var(--ids-color-border));border-width:var(--ids-surface-border-width,var(--ids-border-width));border-radius:var(--ids-surface-radius,var(--ids-radius-md));background-color:var(--ids-surface-background,var(--ids-color-surface-raised));box-shadow:var(--ids-shadow-raised);display:block}`})))()}var U;function init_side_nav(){return(init_side_nav=e((()=>{U=`:host{z-index:1;height:100%;padding:var(--ids-space-sm) var(--ids-space-xs);--ids-surface-background:var(--ids-color-surface-rail);--ids-surface-border-color:var(--ids-color-border-subtle);--ids-surface-border-width:0 var(--ids-border-width) 0 0;--ids-surface-radius:var(--ids-radius-none)}:host nav{gap:var(--ids-space-xs);flex-direction:column;display:flex}`})))()}var W;function init_side_nav$1(){return(init_side_nav$1=e((()=>{u(),init_ids_surface(),init_side_nav(),s(),W=class IdsSideNav{ariaLabel=i(``);static propDecorators={ariaLabel:[{type:r,args:[{isSignal:!0,alias:`ariaLabel`,required:!1,transform:void 0}]}]}},W=o([n({selector:`ids-side-nav`,template:`<nav [attr.aria-label]="ariaLabel() || null"><ng-content /></nav>`,styles:[H,U]})],W)})))()}var G;function init_side_nav_item(){return(init_side_nav_item=e((()=>{G=`:host{display:block}:host .ids-side-nav-item{padding:var(--ids-space-sm);--ids-icon-size:2rem;--ids-icon-weight:250;--ids-item-current-color:var(--ids-color-indicator);--ids-item-current-text-shadow:var(--ids-glow-indicator-icon);justify-content:center}`})))()}var K;function init_side_nav_item$1(){return(init_side_nav_item$1=e((()=>{u(),L(),F(),init_side_nav_item(),s(),y(),w(),z(),K=class IdsSideNavItem{link=i.required();label=i(``);icon=i.required();disabled=i(!1,{transform:l});static propDecorators={link:[{type:r,args:[{isSignal:!0,alias:`link`,required:!0,transform:void 0}]}],label:[{type:r,args:[{isSignal:!0,alias:`label`,required:!1,transform:void 0}]}],icon:[{type:r,args:[{isSignal:!0,alias:`icon`,required:!0,transform:void 0}]}],disabled:[{type:r,args:[{isSignal:!0,alias:`disabled`,required:!1,transform:void 0}]}]}},K=o([n({selector:`ids-side-nav-item`,imports:[x,_,B,T],template:`
        <a
            class="ids-side-nav-item ids-item ids-focus-ring"
            [routerLink]="disabled() ? null : link()"
            routerLinkActive
            ariaCurrentWhenActive="page"
            [attr.role]="disabled() ? 'link' : null"
            [attr.aria-disabled]="disabled() ? 'true' : null"
            [attr.aria-label]="label() || null"
            [attr.tabindex]="disabled() ? -1 : null"
            [idsTooltip]="label()"
            idsTooltipPosition="right"
        >
            <ids-icon [name]="icon()" />
        </a>
    `,styles:[R,I,G]})],K)})))()}var q,J,Y,X,Z;function init_side_nav_stories(){return(init_side_nav_stories=e((()=>{u(),init__virtual_angular_jit_style_inline_0b5a8320b1a5f96a(),s(),f(),g(),y(),D(),S(),t(),M(),N(),init_side_nav$1(),init_side_nav_item$1(),q=class SideNavDestinationStory{router=a(b);currentUrl=d(this.router.events.pipe(C(e=>e instanceof v),c(e=>e.urlAfterRedirects)),{initialValue:this.router.url})},q=o([n({template:`{{ currentUrl() }}`,styles:[V]})],q),J={title:`Design System/Side Nav`,component:W,subcomponents:{IdsSideNavItem:K},tags:[`autodocs`],decorators:[k({providers:[h([{path:`**`,component:q}],p())]}),O({imports:[K,q,m]})]},Y={decorators:[E(e=>`
                <div class="side-nav-story">
                    ${e}
                    <router-outlet />
                </div>
            `)],parameters:{docs:{source:{excludeDecorators:!0}}},args:{ariaLabel:`Lorem ipsum`},render:e=>({props:e,template:P(`ids-side-nav`).withInput(`ariaLabel`,e.ariaLabel,``).withContent(P(`ids-side-nav-item`).withInput(`link`,`/aldoria`).withInput(`label`,`Aldoria`).withInput(`icon`,`folder`),P(`ids-side-nav-item`).withInput(`link`,`/velmora`).withInput(`label`,`Velmora`).withInput(`icon`,`dashboard`),P(`ids-side-nav-item`).withInput(`link`,`/kharzun`).withInput(`label`,`Kharzun`).withInput(`icon`,`rocket_launch`),P(`ids-side-nav-item`).withInput(`link`,`/ostravel`).withInput(`label`,`Ostravel`).withInput(`disabled`,!0).withInput(`icon`,`block`)).build(),styles:[`
            .side-nav-story {
                display: flex;
                height: 320px;
            }
            `]})},X={decorators:[O({imports:[j]})],parameters:{controls:{disable:!0},pseudo:A(`a`)},render:()=>({props:{sections:[{name:`default`,link:`/lorem`,disabled:!1},{name:`current`,link:`/`,disabled:!1},{name:`disabled`,link:`/lorem`,disabled:!0}],states:[`rest`,`hover`,`focus-visible`,`active`]},template:`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <figure class="side-nav-state">
                        <ids-side-nav-item [link]="section.link" [label]="state" [disabled]="section.disabled" icon="folder" />
                        <figcaption>{{ state }}</figcaption>
                    </figure>
                </ng-template>
            </sb-state-matrix>
        `,styles:[`
            .side-nav-state {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
                margin: 0;
                font-size: 0.75rem;
            }
            `]})},Z=[`Default`,`States`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  decorators: [
  // The layout and router outlet only show where an item navigates, so they stay out of the code snippet.
  componentWrapperDecorator(story => \`
                <div class="side-nav-story">
                    \${story}
                    <router-outlet />
                </div>
            \`)],
  parameters: {
    docs: {
      source: {
        excludeDecorators: true
      }
    }
  },
  args: {
    ariaLabel: 'Lorem ipsum'
  },
  render: args => ({
    props: args,
    template: elem('ids-side-nav').withInput('ariaLabel', args.ariaLabel, '').withContent(elem('ids-side-nav-item').withInput('link', '/aldoria').withInput('label', 'Aldoria').withInput('icon', 'folder'), elem('ids-side-nav-item').withInput('link', '/velmora').withInput('label', 'Velmora').withInput('icon', 'dashboard'), elem('ids-side-nav-item').withInput('link', '/kharzun').withInput('label', 'Kharzun').withInput('icon', 'rocket_launch'), elem('ids-side-nav-item').withInput('link', '/ostravel').withInput('label', 'Ostravel').withInput('disabled', true).withInput('icon', 'block')).build(),
    styles: [\`
            .side-nav-story {
                display: flex;
                height: 320px;
            }
            \`]
  })
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  decorators: [moduleMetadata({
    imports: [StateMatrix]
  })],
  parameters: {
    controls: {
      disable: true
    },
    pseudo: pseudoStates('a')
  },
  render: () => ({
    props: {
      // The story runs at \`/\`, so an item linking to \`/\` is the current page.
      sections: [{
        name: 'default',
        link: '/lorem',
        disabled: false
      }, {
        name: 'current',
        link: '/',
        disabled: false
      }, {
        name: 'disabled',
        link: '/lorem',
        disabled: true
      }],
      states: ['rest', 'hover', 'focus-visible', 'active']
    },
    // Items are icon-only, so each cell gets a caption with its state.
    template: \`
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <figure class="side-nav-state">
                        <ids-side-nav-item [link]="section.link" [label]="state" [disabled]="section.disabled" icon="folder" />
                        <figcaption>{{ state }}</figcaption>
                    </figure>
                </ng-template>
            </sb-state-matrix>
        \`,
    styles: [\`
            .side-nav-state {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
                margin: 0;
                font-size: 0.75rem;
            }
            \`]
  })
}`,...X.parameters?.docs?.source}}}})))()}init_side_nav_stories();export{Y as Default,X as States,Z as __namedExportsOrder,J as default};