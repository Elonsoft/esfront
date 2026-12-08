import{r as i,j as e}from"./iframe-DthC5g-h.js";import{u as p}from"./useCallbackThrottle-DVJgEEQW.js";import{T as m}from"./TextField-D9suS6d0.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";const k={tags:["autodocs"],title:"Hooks/useCallbackThrottle",parameters:{references:["useCallbackThrottle"]}},t={render:function(){const[l,n]=i.useState(""),s=p(d=>{n(d.target.value)},1e3);return e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:e.jsx(m,{fullWidth:!0,label:"Value",size:"500",onChange:s})}),e.jsxs("div",{className:"body200 mt-8",children:["Throttled value: ",l]})]})}},E=["Demo"];var r,a,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: function Render() {
    const [throttledValue, setThrottledValue] = useState('');

    const onChange = useCallbackThrottle((event: React.ChangeEvent<HTMLInputElement>) => {
      setThrottledValue(event.target.value);
    }, 1000);

    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '320px' }}>
          <TextField fullWidth label="Value" size="500" onChange={onChange} />
        </div>

        <div className="body200 mt-8">Throttled value: {throttledValue}</div>
      </div>
    );
  },
}`,...(o=(a=t.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};export{t as Demo,E as __namedExportsOrder,k as default};
