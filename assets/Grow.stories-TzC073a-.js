import{r as g,j as e}from"./iframe-BXfFBSsg.js";import{G as s}from"./Grow-DNKVX-yr.js";import{B as u}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-BpgjKZHU.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useTimeout-te0NJI4k.js";import"./useForkRef-264y7rVk.js";import"./getReactElementRef-B5iA01R4.js";import"./useEvent-0qKo0JAo.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./createTransition-C7Sbtojb.js";import"./clsx.m-CH7BE6MN.js";import"./ButtonBase-BuIFCeeh.js";const x=r=>r.globals.locale==="en"?"Toggle":"Переключить",E={tags:["autodocs"],component:s,parameters:{references:["Grow"]},argTypes:{children:{table:{disable:!0}},in:{table:{disable:!0}}}},t={render:function(a,l){const[c,p]=g.useState(!0),m=()=>{p(d=>!d)};return e.jsxs("div",{style:{alignItems:"flex-start",display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(u,{color:"primary",variant:"contained",onClick:m,children:x(l)}),e.jsx(s,{...a,in:c,children:e.jsx("div",{style:{backgroundColor:"var(--es-primary-500)",height:"120px",width:"120px"}})})]})}},R=["Demo"];var o,n,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
        <Grow {...args} in={isVisible}>
          <div style={{ backgroundColor: 'var(--es-primary-500)', height: '120px', width: '120px' }} />
        </Grow>
      </div>
    );
  },
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as Demo,R as __namedExportsOrder,E as default};
