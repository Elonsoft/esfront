import{j as n}from"./iframe-BXfFBSsg.js";import{u as l}from"./useBoolean-vP1mTtHC.js";import{B as r}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";const f={tags:["autodocs"],title:"Hooks/useBoolean",parameters:{references:["useBoolean"]}},o={render:function(){const[s,e]=l(!0);return n.jsxs("div",{style:{display:"flex",gap:"16px",alignItems:"center"},children:[n.jsx("div",{children:s?"ON":"OFF"}),n.jsx(r,{color:"primary",variant:"contained",onClick:e,children:"Toggle"}),n.jsx(r,{color:"primary",variant:"contained",onClick:()=>e(!0),children:"set ON"}),n.jsx(r,{color:"primary",variant:"contained",onClick:()=>e(!1),children:"set OFF"})]})}},y=["Demo"];var t,a,i;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: function Render() {
    const [on, toggle] = useBoolean(true);
    return (
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div>{on ? 'ON' : 'OFF'}</div>
        <Button color="primary" variant="contained" onClick={toggle}>
          Toggle
        </Button>
        <Button color="primary" variant="contained" onClick={() => toggle(true)}>
          set ON
        </Button>
        <Button color="primary" variant="contained" onClick={() => toggle(false)}>
          set OFF
        </Button>
      </div>
    );
  },
}`,...(i=(a=o.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{o as Demo,y as __namedExportsOrder,f as default};
