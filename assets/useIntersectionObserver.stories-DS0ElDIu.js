import{r as s,j as e}from"./iframe-DthC5g-h.js";import{u as l}from"./useIntersectionObserver-B1khf82c.js";import"./preload-helper-Dp1pzeXC.js";const x={tags:["autodocs"],title:"Hooks/useIntersectionObserver",parameters:{references:["useIntersectionObserver"]}},n={render:function(){const[c,a]=s.useState(!1),t=s.useRef(null);return l(t,d=>{a(d[0].isIntersecting)}),e.jsxs("div",{style:{height:"min(calc(100vh - 32px), 300px)",overflow:"auto",border:"1px solid black",borderRadius:"4px"},children:[e.jsxs("div",{className:"body100",style:{position:"sticky",top:0,backgroundColor:"monoB.500",padding:"4px 8px"},children:["Bottom element is intersecting: ",c.toString()]}),e.jsx("div",{style:{height:"600px"}}),e.jsx("div",{ref:t,style:{height:"64px",backgroundColor:"var(--es-primary-300)"}})]})}},v=["Demo"];var r,o,i;n.parameters={...n.parameters,docs:{...(r=n.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: function Render() {
    const [isIntersecting, setIntersecting] = useState(false);
    const ref = useRef<HTMLDivElement | null>(null);

    useIntersectionObserver(ref, (entries) => {
      setIntersecting(entries[0].isIntersecting);
    });

    return (
      <div
        style={{
          height: 'min(calc(100vh - 32px), 300px)',
          overflow: 'auto',
          border: '1px solid black',
          borderRadius: '4px',
        }}
      >
        <div
          className="body100"
          style={{ position: 'sticky', top: 0, backgroundColor: 'monoB.500', padding: '4px 8px' }}
        >
          Bottom element is intersecting: {isIntersecting.toString()}
        </div>
        <div style={{ height: '600px' }} />
        <div ref={ref} style={{ height: '64px', backgroundColor: 'var(--es-primary-300)' }} />
      </div>
    );
  },
}`,...(i=(o=n.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{n as Demo,v as __namedExportsOrder,x as default};
