import{r as l,b as p,j as r}from"./iframe-BXfFBSsg.js";import{T as v}from"./TextField-DrHzjL5Q.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useId-BQg86HGZ.js";import"./FormFieldHelperText-BOuvdR36.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-CWAmeWSN.js";import"./useForkRef-264y7rVk.js";import"./FormFieldLabel-C9qO-ESM.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DLmxJHaR.js";const h=(u,e,o)=>{const t=l.useRef(Date.now()),a=p(u);l.useEffect(()=>{const s=Date.now()-t.current;if(s>=e)t.current=Date.now(),a.current();else{const m=setTimeout(()=>{t.current=Date.now(),a.current()},e-s);return()=>clearTimeout(m)}},o)},S={tags:["autodocs"],title:"Hooks/useThrottle",parameters:{references:["useThrottle"]}},n={render:function(){const[e,o]=l.useState(""),[t,a]=l.useState("");return h(()=>{a(e)},1e3,[e]),r.jsxs("div",{children:[r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:r.jsx(v,{fullWidth:!0,label:"Value",size:"500",value:e,onChange:s=>o(s.target.value)})}),r.jsxs("div",{className:"body200 mt-8",children:["Value: ",e]}),r.jsxs("div",{className:"body200 mt-8",children:["Throttled value: ",t]})]})}},E=["Demo"];var i,d,c;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('');
    const [throttledValue, setThrottledValue] = useState('');

    useThrottle(
      () => {
        setThrottledValue(value);
      },
      1000,
      [value]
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
        </div>

        <div className="body200 mt-8">Value: {value}</div>

        <div className="body200 mt-8">Throttled value: {throttledValue}</div>
      </div>
    );
  },
}`,...(c=(d=n.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};export{n as Demo,E as __namedExportsOrder,S as default};
