import{r as t,j as e}from"./iframe-BXfFBSsg.js";import{u as d}from"./useResizeObserver-BN3SD19E.js";import"./preload-helper-Dp1pzeXC.js";const g={tags:["autodocs"],title:"Hooks/useResizeObserver",parameters:{references:["useResizeObserver"]}},r={render:function(){const[a,c]=t.useState(0),s=t.useRef(null);return d(s,()=>{s.current&&c(s.current.clientHeight)}),e.jsxs("div",{className:"body100",children:[e.jsxs("div",{className:"mb-8",children:["Height of the element is ",a," PX."]}),e.jsxs("details",{ref:s,children:[e.jsx("summary",{children:"Click here in order to change element's height."}),e.jsxs("div",{children:[e.jsx("code",{children:"ResizeObserver"})," is triggered upon this text's visibility change."]})]})]})}},f=["Demo"];var n,i,o;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: function Render() {
    const [height, setHeight] = useState(0);
    const ref = useRef<HTMLDetailsElement | null>(null);

    useResizeObserver(ref, () => {
      if (ref.current) {
        setHeight(ref.current.clientHeight);
      }
    });

    return (
      <div className="body100">
        <div className="mb-8">Height of the element is {height} PX.</div>
        <details ref={ref}>
          <summary>Click here in order to change element&apos;s height.</summary>
          <div>
            <code>ResizeObserver</code> is triggered upon this text&apos;s visibility change.
          </div>
        </details>
      </div>
    );
  },
}`,...(o=(i=r.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{r as Demo,f as __namedExportsOrder,g as default};
