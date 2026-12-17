import{n as e}from"./rolldown-runtime-BysEHYfo.js";import{c as t,i as n,l as r,n as i,u as a}from"./blocks-DL_clqEX.js";import{i as o,r as s}from"./react-CTyB_jCu.js";import{s as c}from"./chunk-242VQQM5-DbzIxaeW.js";import{n as l,r as u,t as d}from"./loading-dots.stories-D1Wr1Dnr.js";var f;function init_loading_dots(){return(init_loading_dots=e((()=>{f=`@keyframes dots {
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
`})))()}function _createMdxContent(e){let a={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...o(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(t,{of:u,title:`Style/Animacje/Loading Dots`}),`
`,(0,p.jsx)(a.h1,{id:`animacja-loading-dots`,children:`Animacja: Loading Dots`}),`
`,(0,p.jsxs)(a.p,{children:[`Klasa `,(0,p.jsx)(a.code,{children:`loading-dots`}),` animuje pojawianie się kropek w trakcie ładowania.`]}),`
`,(0,p.jsx)(a.h2,{id:`podgląd`,children:`Podgląd`}),`
`,(0,p.jsxs)(a.p,{children:[`Umożliwia ustawienie czasu trwania animacji za pomocą zmiennej CSS `,(0,p.jsx)(a.code,{children:`--loading-dots-duration`}),`.`]}),`
`,(0,p.jsx)(i,{of:d}),`
`,(0,p.jsx)(n,{of:d}),`
`,(0,p.jsx)(a.h2,{id:`kod-źródłowy`,children:`Kod źródłowy`}),`
`,(0,p.jsx)(r,{code:f,language:`css`,dark:!0,format:!1})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(_createMdxContent,{...e})}):_createMdxContent(e)}var p;function init_loading_dots$1(){return(init_loading_dots$1=e((()=>{p=c(),s(),a(),l(),init_loading_dots()})))()}init_loading_dots$1();export{MDXContent as default};