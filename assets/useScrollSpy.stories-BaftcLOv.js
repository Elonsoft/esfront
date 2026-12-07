import{r as m,j as o}from"./iframe-BXfFBSsg.js";import{u as x}from"./useEvent-0qKo0JAo.js";import{u as y}from"./useCallbackThrottle--aEk6iNF.js";import{B as h}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";const g=(c,n,a=0)=>{const[i,e]=m.useState(""),l=x(y(r=>{r.forEach(t=>t.isIntersecting&&e(t.target.id))},a));return m.useEffect(()=>{const r=new IntersectionObserver(l,n);return c.forEach(t=>{const u=document.getElementById(t);u&&r.observe(u)}),()=>{r.disconnect()}},[c]),i},d=["1","2","3","4","5"],N={tags:["autodocs"],title:"Hooks/useScrollSpy",parameters:{references:["useScrollSpy"]}},s={render:function(){const n=m.useRef(null),a=window.location.href.includes("docs"),i=g(d,{...n.current?{root:n.current}:{}});return o.jsxs("div",{className:"flex flex-col",style:{maxHeight:a?"40dvh":void 0,margin:"-1rem"},children:[o.jsx("div",{className:"flex flex-row",style:{position:"sticky",top:0,backgroundColor:"var(--es-surface-50)",zIndex:2},children:d.map(e=>o.jsx(h,{color:i===e?"primary":"tertiary",style:{borderRadius:0},variant:"contained",children:e},e))}),o.jsx("div",{ref:n,children:d.map((e,l)=>o.jsx("section",{className:"px-16 py-16",id:e,style:{height:"101vh",backgroundColor:l%2===0?"var(--es-mono-a-a100)":"var(--es-mono-a-a50)"},children:e},e))})]})}},B=["Demo"];var p,f,v;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: function Render() {
    const containerRef = useRef<HTMLDivElement | null>(null);

    const isDocsPage = window.location.href.includes('docs');

    const activeId = useScrollSpy(sections, {
      ...(containerRef.current ? { root: containerRef.current } : {}),
    });

    return (
      <div
        className="flex flex-col"
        style={{
          maxHeight: isDocsPage ? '40dvh' : undefined,
          margin: '-1rem',
        }}
      >
        <div
          className="flex flex-row"
          style={{ position: 'sticky', top: 0, backgroundColor: 'var(--es-surface-50)', zIndex: 2 }}
        >
          {sections.map((section) => (
            <Button
              key={section}
              color={activeId === section ? 'primary' : 'tertiary'}
              style={{ borderRadius: 0 }}
              variant="contained"
            >
              {section}
            </Button>
          ))}
        </div>
        <div ref={containerRef}>
          {sections.map((section, index) => (
            <section
              key={section}
              className="px-16 py-16"
              id={section}
              style={{
                height: '101vh',
                backgroundColor: index % 2 === 0 ? 'var(--es-mono-a-a100)' : 'var(--es-mono-a-a50)',
              }}
            >
              {section}
            </section>
          ))}
        </div>
      </div>
    );
  },
}`,...(v=(f=s.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};export{s as Demo,B as __namedExportsOrder,N as default};
