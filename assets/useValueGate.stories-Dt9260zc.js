import{r as a,j as e}from"./iframe-DthC5g-h.js";import{F as g}from"./FormControlLabel-C3GmgY7x.js";import{C as d}from"./Checkbox-C0DTq82_.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./SwitchBase-B2idssbw.js";import"./useControlled-bVQcg145.js";import"./FormField.context-B1zb24-8.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";import"./SvgIcon-KcH3cGNf.js";const k=(i,t,u={})=>{const{rising:s=!1,falling:o=!1}=u,r=a.useRef(i),l=a.useRef(t);return(!s&&!o&&t||s&&t===!0&&l.current===!1||o&&t===!1&&l.current===!0)&&(r.current=i),l.current=t,r.current},I={tags:["autodocs"],title:"Hooks/useValueGate",parameters:{references:["useValueGate"]}},c={render:function(){const[t,u]=a.useState(0),[s,o]=a.useState(!1),[r,l]=a.useState(!1),[m,h]=a.useState(!1);a.useEffect(()=>{const n=setInterval(()=>{u(new Date().getTime())},500);return()=>{clearInterval(n)}},[]);const v=k(t,s,{rising:r,falling:m});return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:[e.jsx(g,{control:e.jsx(d,{checked:s,onChange:n=>o(n.target.checked)}),label:"Signal"}),e.jsx(g,{control:e.jsx(d,{checked:r,onChange:n=>l(n.target.checked)}),label:"Rising"}),e.jsx(g,{control:e.jsx(d,{checked:m,onChange:n=>h(n.target.checked)}),label:"Falling"})]}),e.jsxs("div",{className:"body200 mt-8",children:["Gated value: ",v]})]})}},L=["Demo"];var p,f,x;c.parameters={...c.parameters,docs:{...(p=c.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState(0);
    const [signal, setSignal] = useState(false);

    const [rising, setRising] = useState(false);
    const [falling, setFalling] = useState(false);

    useEffect(() => {
      const timer = setInterval(() => {
        setValue(new Date().getTime());
      }, 500);

      return () => {
        clearInterval(timer);
      };
    }, []);

    const gatedValue = useValueGate(value, signal, { rising, falling });

    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '320px' }}>
          <FormControlLabel
            control={<Checkbox checked={signal} onChange={(event) => setSignal(event.target.checked)} />}
            label="Signal"
          />

          <FormControlLabel
            control={<Checkbox checked={rising} onChange={(event) => setRising(event.target.checked)} />}
            label="Rising"
          />

          <FormControlLabel
            control={<Checkbox checked={falling} onChange={(event) => setFalling(event.target.checked)} />}
            label="Falling"
          />
        </div>

        <div className="body200 mt-8">Gated value: {gatedValue}</div>
      </div>
    );
  },
}`,...(x=(f=c.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};export{c as Demo,L as __namedExportsOrder,I as default};
