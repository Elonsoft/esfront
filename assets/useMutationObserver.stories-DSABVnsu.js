import{r as n,j as e}from"./iframe-DthC5g-h.js";import{u as m}from"./useMutationObserver-BiMpCvEO.js";import{B as c}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";const D={tags:["autodocs"],title:"Hooks/useMutationObserver",parameters:{references:["useMutationObserver"]}},r={render:function(){const t=n.useRef(null),[i,o]=n.useState(null);return m(t,d=>{o(d[0].attributeName)},{attributes:!0}),e.jsxs("div",{children:[e.jsx(c,{color:"primary",size:"400",variant:"contained",onClick:()=>{t.current&&t.current.setAttribute("id","useMutationObserver")},children:"Set ID"}),e.jsxs("div",{ref:t,className:"body100 mt-8",children:["Attribute mutated: ",e.jsx("b",{children:i})]})]})}},R=["Demo"];var s,u,a;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: function Render() {
    const ref = useRef<HTMLDivElement | null>(null);
    const [mutated, setMutated] = useState<string | null>(null);

    useMutationObserver(
      ref,
      (entries) => {
        setMutated(entries[0].attributeName);
      },
      {
        attributes: true,
      }
    );

    return (
      <div>
        <Button
          color="primary"
          size="400"
          variant="contained"
          onClick={() => {
            if (ref.current) {
              ref.current.setAttribute('id', 'useMutationObserver');
            }
          }}
        >
          Set ID
        </Button>
        <div ref={ref} className="body100 mt-8">
          Attribute mutated: <b>{mutated}</b>
        </div>
      </div>
    );
  },
}`,...(a=(u=r.parameters)==null?void 0:u.docs)==null?void 0:a.source}}};export{r as Demo,R as __namedExportsOrder,D as default};
