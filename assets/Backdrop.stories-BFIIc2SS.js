import{r as u,j as n}from"./iframe-BXfFBSsg.js";import{B as p}from"./Backdrop-CM48gB1Z.js";import{B as x}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./useForkRef-264y7rVk.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-C7Sbtojb.js";import"./ButtonBase-BuIFCeeh.js";const f=t=>t.globals.locale==="en"?"Show":"Показать",I={tags:["autodocs"],component:p,parameters:{references:["Backdrop"]},argTypes:{children:{table:{disable:!0}},open:{table:{disable:!0}}}},e={render:function(i,l){const[c,o]=u.useState(!1),m=()=>{o(!0)},d=()=>{o(!1)};return n.jsxs("div",{style:{alignItems:"flex-start",display:"flex",flexDirection:"column",gap:"16px"},children:[n.jsx(x,{color:"primary",variant:"contained",onClick:m,children:f(l)}),n.jsx(p,{...i,open:c,style:{zIndex:1300},onClick:d})]})}},S=["Demo"];var r,s,a;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const [isOpen, setOpen] = useState(false);

    const onOpen = () => {
      setOpen(true);
    };

    const onClose = () => {
      setOpen(false);
    };

    return (
      <div style={{ alignItems: 'flex-start', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Button color="primary" variant="contained" onClick={onOpen}>
          {getToggleButtonText(context)}
        </Button>
        <Backdrop {...args} open={isOpen} style={{ zIndex: 1300 }} onClick={onClose} />
      </div>
    );
  },
}`,...(a=(s=e.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{e as Demo,S as __namedExportsOrder,I as default};
