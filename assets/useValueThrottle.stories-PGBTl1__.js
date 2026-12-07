import{r as o,j as a}from"./iframe-BXfFBSsg.js";import{T as p}from"./TextField-DrHzjL5Q.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useId-BQg86HGZ.js";import"./FormFieldHelperText-BOuvdR36.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-CWAmeWSN.js";import"./useForkRef-264y7rVk.js";import"./FormFieldLabel-C9qO-ESM.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DLmxJHaR.js";const x=(t,e)=>{const r=o.useRef(Date.now()),[l,s]=o.useState(t);return o.useEffect(()=>{const u=Date.now()-r.current;if(u>=e)r.current=Date.now(),s(t);else{const c=setTimeout(()=>{r.current=Date.now(),s(t)},e-u);return()=>{clearTimeout(c)}}},[t,e]),l},R={tags:["autodocs"],title:"Hooks/useValueThrottle",parameters:{references:["useValueThrottle"]}},n={render:function(){const[e,r]=o.useState(""),l=x(e,1e3);return a.jsxs("div",{children:[a.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:a.jsx(p,{fullWidth:!0,label:"Value",size:"500",value:e,onChange:s=>r(s.target.value)})}),a.jsxs("div",{className:"body200 mt-8",children:["Value: ",e]}),a.jsxs("div",{className:"body200 mt-8",children:["Throttled value: ",l]})]})}},E=["Demo"];var i,d,m;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('');

    const throttledValue = useValueThrottle(value, 1000);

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
}`,...(m=(d=n.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};export{n as Demo,E as __namedExportsOrder,R as default};
