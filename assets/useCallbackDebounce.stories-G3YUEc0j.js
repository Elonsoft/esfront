import{r,b as x,j as n}from"./iframe-DthC5g-h.js";import{T as h}from"./TextField-D9suS6d0.js";import{F as m}from"./FormControlLabel-C3GmgY7x.js";import{C as g}from"./Checkbox-C0DTq82_.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./SwitchBase-B2idssbw.js";import"./useControlled-bVQcg145.js";import"./ButtonBase-B1-ZjFr3.js";import"./SvgIcon-KcH3cGNf.js";const C=(i,o,c={leading:!1,trailing:!0})=>{const{leading:s=!1,trailing:u=!0}=c,t=r.useRef(null),a=r.useRef(!0),d=x((...e)=>{t.current&&clearTimeout(t.current),a.current&&(a.current=!1,s&&i(...e)),t.current=setTimeout(()=>{a.current=!0,u&&i(...e)},o)});return r.useEffect(()=>()=>{t.current&&clearTimeout(t.current)},[]),d.current},I={tags:["autodocs"],title:"Hooks/useCallbackDebounce",parameters:{references:["useCallbackDebounce"]}},l={render:function(){const[o,c]=r.useState(!1),[s,u]=r.useState(!0),[t,a]=r.useState(""),d=C(e=>{a(e.target.value)},1e3,{leading:o,trailing:s});return n.jsxs("div",{children:[n.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:[n.jsx(h,{fullWidth:!0,label:"Value",size:"500",onChange:d}),n.jsx(m,{control:n.jsx(g,{checked:o,onChange:e=>c(e.target.checked)}),label:"Leading"}),n.jsx(m,{control:n.jsx(g,{checked:s,onChange:e=>u(e.target.checked)}),label:"Trailing"})]}),n.jsxs("div",{className:"body200 mt-8",children:["Debounced value: ",t]})]})}},M=["Demo"];var p,b,f;l.parameters={...l.parameters,docs:{...(p=l.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: function Render() {
    const [leading, setLeading] = useState(false);
    const [trailing, setTrailing] = useState(true);

    const [debouncedValue, setDebouncedValue] = useState('');

    const onChange = useCallbackDebounce(
      (event: React.ChangeEvent<HTMLInputElement>) => {
        setDebouncedValue(event.target.value);
      },
      1000,
      { leading, trailing }
    );

    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '320px' }}>
          <TextField fullWidth label="Value" size="500" onChange={onChange} />

          <FormControlLabel
            control={<Checkbox checked={leading} onChange={(event) => setLeading(event.target.checked)} />}
            label="Leading"
          />

          <FormControlLabel
            control={<Checkbox checked={trailing} onChange={(event) => setTrailing(event.target.checked)} />}
            label="Trailing"
          />
        </div>

        <div className="body200 mt-8">Debounced value: {debouncedValue}</div>
      </div>
    );
  },
}`,...(f=(b=l.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};export{l as Demo,M as __namedExportsOrder,I as default};
