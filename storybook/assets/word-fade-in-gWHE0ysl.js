import{n as e}from"./rolldown-runtime-vtgMY1y5.js";import{C as t,F as n,I as r,c as i,i as a,l as o,n as s,u as c}from"./blocks-2NI4Ah7V.js";import{n as l,r as u,t as d}from"./word-fade-in.stories-BD0e6Hnc.js";var f;function init_word_fade_in(){return(init_word_fade_in=e((()=>{f=`@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@utility word-fade-in {
    animation: fadeIn var(--word-fade-in-duration, 5s) forwards;
    @apply opacity-0;
}
`})))()}function _createMdxContent(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...r(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(i,{of:u,title:`Style/Animacje/Word Fade In`}),`
`,(0,p.jsx)(t.h1,{id:`animacja-word-fade-in`,children:`Animacja: Word Fade In`}),`
`,(0,p.jsxs)(t.p,{children:[`Klasa `,(0,p.jsx)(t.code,{children:`word-fade-in`}),` animuje pojawienie się wyrazu. Wraz z użyciem innych mechanizmów można uzyskać efekt stopniowego pojawiania się kolejnych słów w zdaniu.
Przykładowo, można użyć tej klasy w połączeniu z pipe'm `,(0,p.jsx)(t.code,{children:`sentenceToWord`}),`, aby rozbić zdanie na słowa i animować każde z nich z różnym opóźnieniem.`]}),`
`,(0,p.jsx)(t.h2,{id:`podgląd`,children:`Podgląd`}),`
`,(0,p.jsx)(s,{of:d}),`
`,(0,p.jsx)(a,{of:d}),`
`,(0,p.jsx)(t.h2,{id:`kod-źródłowy`,children:`Kod źródłowy`}),`
`,(0,p.jsx)(o,{code:f,language:`css`,dark:!0,format:!1})]})}function MDXContent(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(_createMdxContent,{...e})}):_createMdxContent(e)}var p;function init_word_fade_in$1(){return(init_word_fade_in$1=e((()=>{p=t(),n(),c(),l(),init_word_fade_in()})))()}init_word_fade_in$1();export{MDXContent as default};