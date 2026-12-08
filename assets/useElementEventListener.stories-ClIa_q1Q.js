import{r as t,j as e}from"./iframe-DthC5g-h.js";import{u as d}from"./useElementEventListener-BSxKq18e.js";import"./preload-helper-Dp1pzeXC.js";const f={tags:["autodocs"],title:"Hooks/useElementEventListener",parameters:{references:["useElementEventListener"]}},n={render:function(){const[l,c]=t.useState(0),s=t.useRef(null);return d(s,"click",()=>{c(i=>i+1)}),e.jsxs("div",{className:"flex flex-col gap-16",style:{alignItems:"flex-start"},children:[e.jsx("div",{ref:s,className:"body100",style:{padding:"16px",border:"1px solid var(--es-mono-a-a150)",borderRadius:"4px"},children:"Click me"}),e.jsxs("div",{className:"body100",children:["Count of clicks on the box: ",e.jsx("b",{children:l}),"."]})]})}},v=["Demo"];var r,o,a;n.parameters={...n.parameters,docs:{...(r=n.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: function Render() {
    const [count, setCount] = useState(0);

    const ref = useRef<HTMLDivElement | null>(null);

    useElementEventListener(ref, 'click', () => {
      setCount((value) => value + 1);
    });

    return (
      <div className="flex flex-col gap-16" style={{ alignItems: 'flex-start' }}>
        <div
          ref={ref}
          className="body100"
          style={{
            padding: '16px',
            border: '1px solid var(--es-mono-a-a150)',
            borderRadius: '4px',
          }}
        >
          Click me
        </div>
        <div className="body100">
          Count of clicks on the box: <b>{count}</b>.
        </div>
      </div>
    );
  },
}`,...(a=(o=n.parameters)==null?void 0:o.docs)==null?void 0:a.source}}};export{n as Demo,v as __namedExportsOrder,f as default};
