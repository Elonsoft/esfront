import{r,j as a}from"./iframe-BXfFBSsg.js";import{T as w}from"./TextField-DrHzjL5Q.js";import{B as c}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useId-BQg86HGZ.js";import"./FormFieldHelperText-BOuvdR36.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-CWAmeWSN.js";import"./useForkRef-264y7rVk.js";import"./FormFieldLabel-C9qO-ESM.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./ButtonBase-BuIFCeeh.js";const C=()=>{var e,t;const p=r.useCallback(n=>window.navigator.clipboard.writeText(n),[]),i=r.useCallback(n=>window.navigator.clipboard.write(n),[]),s=r.useCallback(()=>window.navigator.clipboard.readText(),[]),d=r.useCallback(()=>window.navigator.clipboard.read(),[]);return{writeText:p,write:i,readText:s,read:d,isReadSupported:typeof window<"u"&&!!((t=(e=window==null?void 0:window.navigator)==null?void 0:e.clipboard)!=null&&t.readText)}},P={tags:["autodocs"],title:"Hooks/useClipboard",parameters:{references:["useClipboard"]}},o={render:function(){const{writeText:i,readText:s,isReadSupported:d}=C(),[e,t]=r.useState(""),n=()=>{i(e)},v=()=>{s().then(l=>{t(l)})};return a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:[a.jsx(w,{fullWidth:!0,label:"Value",size:"500",value:e,onChange:l=>t(l.target.value)}),a.jsx(c,{color:"primary",size:"400",variant:"contained",onClick:n,children:"Copy"}),d&&a.jsx(c,{color:"primary",size:"400",variant:"contained",onClick:v,children:"Paste"})]})}},E=["Demo"];var u,m,x;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: function Render() {
    const { writeText, readText, isReadSupported } = useClipboard();

    const [value, setValue] = useState('');

    const onCopy = () => {
      writeText(value);
    };

    const onPaste = () => {
      readText().then((data) => {
        setValue(data);
      });
    };

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '320px' }}>
        <TextField
          fullWidth
          label="Value"
          size="500"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <Button color="primary" size="400" variant="contained" onClick={onCopy}>
          Copy
        </Button>
        {isReadSupported && (
          <Button color="primary" size="400" variant="contained" onClick={onPaste}>
            Paste
          </Button>
        )}
      </div>
    );
  },
}`,...(x=(m=o.parameters)==null?void 0:m.docs)==null?void 0:x.source}}};export{o as Demo,E as __namedExportsOrder,P as default};
