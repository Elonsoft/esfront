import{r as o,j as e}from"./iframe-DthC5g-h.js";import{u as d}from"./useEvent-Bnp0poA9.js";import{T as g}from"./TextField-D9suS6d0.js";import{B as v}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./ButtonBase-B1-ZjFr3.js";const D={tags:["autodocs"],title:"Hooks/useEvent",parameters:{references:["useEvent"]}},t={render:function(){const[u,c]=o.useState(""),[n,m]=o.useState(""),[s,p]=o.useState(0);function x(){const r=d(()=>{c(n),p(s+1)});return e.jsxs(v,{color:"primary",style:{width:"220px"},onClick:r,children:["Click ",!!s&&s]})}return e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",gap:"16px",alignItems:"center"},children:[e.jsx(g,{fullWidth:!0,label:"Value",size:"500",value:n,onChange:r=>m(r.target.value)}),e.jsx(x,{})]}),e.jsxs("div",{style:{margin:"8px"},children:["Text: ",n]}),e.jsxs("div",{style:{margin:"8px"},children:["Message: ",u]})]})}},I=["Demo"];var a,i,l;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
