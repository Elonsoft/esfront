import{r as a,j as e}from"./iframe-BXfFBSsg.js";import{T as f}from"./TextField-DrHzjL5Q.js";import{F as m}from"./FormControlLabel-69dUF7Ms.js";import{C as g}from"./Checkbox-NqCPlGX-.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useId-BQg86HGZ.js";import"./FormFieldHelperText-BOuvdR36.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-CWAmeWSN.js";import"./useForkRef-264y7rVk.js";import"./FormFieldLabel-C9qO-ESM.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./SwitchBase-CRBzNQjc.js";import"./useControlled-BAPC8uO3.js";import"./ButtonBase-BuIFCeeh.js";import"./SvgIcon-C5ShdeSA.js";const h=(r,o,u={leading:!1,trailing:!0})=>{const{leading:s=!1,trailing:i=!0}=u,n=a.useRef(!0),[d,l]=a.useState(r);return a.useEffect(()=>{n.current&&(n.current=!1,s&&l(r));const t=setTimeout(()=>{n.current=!0,i&&l(r)},o);return()=>{clearTimeout(t)}},[r,o,s,i]),d},H={tags:["autodocs"],title:"Hooks/useValueDebounce",parameters:{references:["useValueDebounce"]}},c={render:function(){const[o,u]=a.useState(""),[s,i]=a.useState(!1),[n,d]=a.useState(!0),l=h(o,1e3,{leading:s,trailing:n});return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:[e.jsx(f,{fullWidth:!0,label:"Value",size:"500",value:o,onChange:t=>u(t.target.value)}),e.jsx(m,{control:e.jsx(g,{checked:s,onChange:t=>i(t.target.checked)}),label:"Leading"}),e.jsx(m,{control:e.jsx(g,{checked:n,onChange:t=>d(t.target.checked)}),label:"Trailing"})]}),e.jsxs("div",{className:"body200 mt-8",children:["Debounced value: ",l]})]})}},O=["Demo"];var p,x,b;c.parameters={...c.parameters,docs:{...(p=c.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
