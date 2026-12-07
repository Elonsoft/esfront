import{r as o,j as e}from"./iframe-BXfFBSsg.js";import{u as d}from"./useEvent-0qKo0JAo.js";import{T as g}from"./TextField-DrHzjL5Q.js";import{B as v}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useId-BQg86HGZ.js";import"./FormFieldHelperText-BOuvdR36.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-CWAmeWSN.js";import"./useForkRef-264y7rVk.js";import"./FormFieldLabel-C9qO-ESM.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./ButtonBase-BuIFCeeh.js";const D={tags:["autodocs"],title:"Hooks/useEvent",parameters:{references:["useEvent"]}},t={render:function(){const[u,c]=o.useState(""),[n,m]=o.useState(""),[s,p]=o.useState(0);function x(){const r=d(()=>{c(n),p(s+1)});return e.jsxs(v,{color:"primary",style:{width:"220px"},onClick:r,children:["Click ",!!s&&s]})}return e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",gap:"16px",alignItems:"center"},children:[e.jsx(g,{fullWidth:!0,label:"Value",size:"500",value:n,onChange:r=>m(r.target.value)}),e.jsx(x,{})]}),e.jsxs("div",{style:{margin:"8px"},children:["Text: ",n]}),e.jsxs("div",{style:{margin:"8px"},children:["Message: ",u]})]})}},I=["Demo"];var a,i,l;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: function Render() {
    const [message, setMessage] = useState('');
    const [text, setText] = useState('');
    const [count, setCount] = useState(0);

    function Chat() {
      const onClick = useEvent(() => {
        setMessage(text);
        setCount(count + 1);
      });

      return (
        <Button color="primary" style={{ width: '220px' }} onClick={onClick}>
          Click {!!count && count}
        </Button>
      );
    }

    return (
      <>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <TextField
            fullWidth
            label="Value"
            size="500"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <Chat />
        </div>
        <div style={{ margin: '8px' }}>Text: {text}</div>
        <div style={{ margin: '8px' }}>Message: {message}</div>
      </>
    );
  },
}`,...(l=(i=t.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};export{t as Demo,I as __namedExportsOrder,D as default};
