import{r as a,j as e}from"./iframe-DthC5g-h.js";import{T as f}from"./TextField-D9suS6d0.js";import{F as m}from"./FormControlLabel-C3GmgY7x.js";import{C as g}from"./Checkbox-C0DTq82_.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./SwitchBase-B2idssbw.js";import"./useControlled-bVQcg145.js";import"./ButtonBase-B1-ZjFr3.js";import"./SvgIcon-KcH3cGNf.js";const h=(r,o,u={leading:!1,trailing:!0})=>{const{leading:s=!1,trailing:i=!0}=u,n=a.useRef(!0),[d,l]=a.useState(r);return a.useEffect(()=>{n.current&&(n.current=!1,s&&l(r));const t=setTimeout(()=>{n.current=!0,i&&l(r)},o);return()=>{clearTimeout(t)}},[r,o,s,i]),d},H={tags:["autodocs"],title:"Hooks/useValueDebounce",parameters:{references:["useValueDebounce"]}},c={render:function(){const[o,u]=a.useState(""),[s,i]=a.useState(!1),[n,d]=a.useState(!0),l=h(o,1e3,{leading:s,trailing:n});return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:[e.jsx(f,{fullWidth:!0,label:"Value",size:"500",value:o,onChange:t=>u(t.target.value)}),e.jsx(m,{control:e.jsx(g,{checked:s,onChange:t=>i(t.target.checked)}),label:"Leading"}),e.jsx(m,{control:e.jsx(g,{checked:n,onChange:t=>d(t.target.checked)}),label:"Trailing"})]}),e.jsxs("div",{className:"body200 mt-8",children:["Debounced value: ",l]})]})}},O=["Demo"];var p,x,b;c.parameters={...c.parameters,docs:{...(p=c.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('');
    const [leading, setLeading] = useState(false);
    const [trailing, setTrailing] = useState(true);

    const debouncedValue = useValueDebounce(value, 1000, { leading, trailing });

    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '320px' }}>
          <TextField
            fullWidth
            label="Value"
            size="500"
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />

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
}`,...(b=(x=c.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};export{c as Demo,O as __namedExportsOrder,H as default};
