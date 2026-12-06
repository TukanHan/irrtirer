import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{C as t,F as n,I as r,c as i,i as a,l as o,n as s,u as c}from"./blocks-2NI4Ah7V.js";import{n as l,r as u,t as d}from"./loading-dots.stories-UpXmjFFc.js";var f;function init_loading_dots(){return(init_loading_dots=e((()=>{f=`@keyframes dots {
    0%,
    20% {
        content: '.';
    }
    40% {
        content: '..';
    }
    60% {
        content: '...';
    }
    90%,
    100% {
        content: '';
    }
}

@utility loading-dots {
    &::after {
        content: '';
        animation: dots var(--loading-dots-duration, 2s) linear infinite;
    }
}
`})))()}function _createMdxContent(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...r(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(i,{of:u,title:`Style/Animacje/Loading Dots`}),`
`,(0,p.jsx)(t.h1,{id:`animacja-loading-dots`,children:`Animacja: Loading Dots`}),`
`,(0,p.jsxs)(t.p,{children:[`Klasa `,(0,p.jsx)(t.code,{children:`loading-dots`}),` animuje pojawianie się kropek w trakcie ładowania.`]}),`
`,(0,p.jsx)(t.h2,{id:`podgląd`,children:`Podgląd`}),`
`,(0,p.jsxs)(t.p,{children:[`Umożliwia ustawienie czasu trwania animacji za pomocą zmiennej CSS `,(0,p.jsx)(t.code,{children:`--loading-dots-duration`}),`.`]}),`
`,(0,p.jsx)(s,{of:d}),`
`,(0,p.jsx)(a,{of:d}),`
`,(0,p.jsx)(t.h2,{id:`kod-źródłowy`,children:`Kod źródłowy`}),`
`,(0,p.jsx)(o,{code:f,language:`css`,dark:!0,format:!1})]})}function MDXContent(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(_createMdxContent,{...e})}):_createMdxContent(e)}var p;function init_loading_dots$1(){return(init_loading_dots$1=e((()=>{p=t(),n(),c(),l(),init_loading_dots()})))()}init_loading_dots$1();export{MDXContent as default};