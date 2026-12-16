import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{P as t,V as n,d as r,fr as i,g as a,h as o,it as s,or as c,r as l}from"./core-ghoMrQs2.js";import{p as u,s as d}from"./_browser-chunk-n4b9Xjcx.js";function pseudoStates(e){let t=Object.entries(f).map(([t,n])=>[t,n.map(t=>`.state-${t} ${e}`)]);return Object.fromEntries(t)}var f;function init_pseudo_states(){return(init_pseudo_states=e((()=>{f={hover:[`hover`,`active`],focus:[`focus`],focusVisible:[`focus-visible`],active:[`active`]}})))()}var p;function init__virtual_angular_jit_style_inline_b1f6bfe8ffeeb0aa(){return(init__virtual_angular_jit_style_inline_b1f6bfe8ffeeb0aa=e((()=>{p=`
        :host {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .title {
            margin-bottom: 0.75rem;
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            opacity: 0.6;
        }

        .cells--grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
            gap: 1rem;
        }

        .cells--flow {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem 1.5rem;
        }
    `})))()}var m;function init_state_matrix(){return(init_state_matrix=e((()=>{i(),init__virtual_angular_jit_style_inline_b1f6bfe8ffeeb0aa(),d(),o(),m=class StateMatrix{sections=a.required();states=a.required();layout=a(`grid`);cell=r.required(s);static propDecorators={sections:[{type:n,args:[{isSignal:!0,alias:`sections`,required:!0}]}],states:[{type:n,args:[{isSignal:!0,alias:`states`,required:!0}]}],layout:[{type:n,args:[{isSignal:!0,alias:`layout`,required:!1}]}],cell:[{type:l,args:[s,{isSignal:!0}]}]}},m=c([t({selector:`sb-state-matrix`,imports:[u],template:`
        @for (section of sections(); track section.name) {
            <section>
                <h3 class="title">{{ section.name }}</h3>
                <div class="cells" [class]="'cells--' + layout()">
                    @for (state of states(); track state) {
                        <div [class]="'state-' + state">
                            <ng-container *ngTemplateOutlet="cell(); context: { $implicit: section, state }" />
                        </div>
                    }
                </div>
            </section>
        }
    `,styles:[p]})],m)})))()}function init_public_api(){return(init_public_api=e((()=>{init_pseudo_states(),init_state_matrix()})))()}export{pseudoStates as a,init_pseudo_states as i,m as n,init_state_matrix as r,init_public_api as t};