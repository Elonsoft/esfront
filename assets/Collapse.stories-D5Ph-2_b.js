import{r as y,j as e}from"./iframe-BXfFBSsg.js";import{C as p}from"./Collapse-RlXI5GRY.js";import{B as b}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./utils-BpgjKZHU.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useTimeout-te0NJI4k.js";import"./useForkRef-264y7rVk.js";import"./useEvent-0qKo0JAo.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./ButtonBase-BuIFCeeh.js";const C=o=>o.globals.locale==="en"?"Toggle":"Переключить",_={tags:["autodocs"],component:p,parameters:{references:["Collapse"]},argTypes:{children:{table:{disable:!0}},in:{table:{disable:!0}},orientation:{options:["vertical","horizontal"],control:{type:"select"}}},args:{orientation:"vertical"}},n={render:function(r,i){const[s,a]=y.useState(!0),l=()=>{a(c=>!c)};return e.jsxs("div",{style:{alignItems:"flex-start",display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(b,{color:"primary",variant:"contained",onClick:l,children:C(i)}),e.jsx(p,{...r,in:s,children:e.jsx("div",{style:{backgroundColor:"var(--es-primary-500)",height:"120px",width:"240px"}})})]})}},t={args:{collapsedSize:40},render:function(r,i){const[s,a]=y.useState(!1),l=()=>{a(c=>!c)};return e.jsxs("div",{style:{alignItems:"flex-start",display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(b,{color:"primary",variant:"contained",onClick:l,children:C(i)}),e.jsx(p,{...r,in:s,children:e.jsx("div",{style:{backgroundColor:"var(--es-primary-500)",height:"120px",width:"240px"}})})]})}},O=["Demo","CollapsedSize"];var d,g,m;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const [isVisible, setVisible] = useState(true);

    const onToggle = () => {
      setVisible((value) => !value);
    };

    return (
      <div style={{ alignItems: 'flex-start', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Button color="primary" variant="contained" onClick={onToggle}>
          {getToggleButtonText(context)}
        </Button>
        <Collapse {...args} in={isVisible}>
          <div style={{ backgroundColor: 'var(--es-primary-500)', height: '120px', width: '240px' }} />
        </Collapse>
      </div>
    );
  },
}`,...(m=(g=n.parameters)==null?void 0:g.docs)==null?void 0:m.source}}};var u,x,v,h,f;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    collapsedSize: 40,
  },
  render: function Render(args, context) {
    const [isVisible, setVisible] = useState(false);

    const onToggle = () => {
      setVisible((value) => !value);
    };

    return (
      <div style={{ alignItems: 'flex-start', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Button color="primary" variant="contained" onClick={onToggle}>
          {getToggleButtonText(context)}
        </Button>
        <Collapse {...args} in={isVisible}>
          <div style={{ backgroundColor: 'var(--es-primary-500)', height: '120px', width: '240px' }} />
        </Collapse>
      </div>
    );
  },
}`,...(v=(x=t.parameters)==null?void 0:x.docs)==null?void 0:v.source},description:{story:"The container keeps the `collapsedSize` visible when the transition is out.",...(f=(h=t.parameters)==null?void 0:h.docs)==null?void 0:f.description}}};export{t as CollapsedSize,n as Demo,O as __namedExportsOrder,_ as default};
