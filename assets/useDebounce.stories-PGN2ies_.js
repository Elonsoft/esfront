import{r as t,b as v,j as e}from"./iframe-DthC5g-h.js";import{T as h}from"./TextField-D9suS6d0.js";import{F as g}from"./FormControlLabel-C3GmgY7x.js";import{C as p}from"./Checkbox-C0DTq82_.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./SwitchBase-B2idssbw.js";import"./useControlled-bVQcg145.js";import"./ButtonBase-B1-ZjFr3.js";import"./SvgIcon-KcH3cGNf.js";const C=(m,n,c,o={leading:!1,trailing:!0})=>{const{leading:u=!1,trailing:s=!0}=o,a=t.useRef(!0),l=v(m);t.useEffect(()=>{a.current&&(a.current=!1,u&&l.current());const d=setTimeout(()=>{a.current=!0,s&&l.current()},n);return()=>{clearTimeout(d)}},c)},q={tags:["autodocs"],title:"Hooks/useDebounce",parameters:{references:["useDebounce"]}},i={render:function(){const[n,c]=t.useState(""),[o,u]=t.useState(!1),[s,a]=t.useState(!0),[l,d]=t.useState("");return C(()=>{d(n)},1e3,[n],{leading:o,trailing:s}),e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:[e.jsx(h,{fullWidth:!0,label:"Value",size:"500",value:n,onChange:r=>c(r.target.value)}),e.jsx(g,{control:e.jsx(p,{checked:o,onChange:r=>u(r.target.checked)}),label:"Leading"}),e.jsx(g,{control:e.jsx(p,{checked:s,onChange:r=>a(r.target.checked)}),label:"Trailing"})]}),e.jsxs("div",{className:"body200 mt-8",children:["Debounced value: ",l]})]})}},A=["Demo"];var b,x,f;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('');
    const [leading, setLeading] = useState(false);
    const [trailing, setTrailing] = useState(true);

    const [debouncedValue, setDebouncedValue] = useState('');

    useDebounce(
      () => {
        setDebouncedValue(value);
      },
      1000,
      [value],
      { leading, trailing }
    );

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
}`,...(f=(x=i.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};export{i as Demo,A as __namedExportsOrder,q as default};
