import{r as g,j as e}from"./iframe-DthC5g-h.js";import{F as s}from"./Fade-BTj37Y5a.js";import{B as u}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-WkKRVSMJ.js";import"./useDefaultProps-BxTatoMT.js";import"./useForkRef-B76vKR34.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-DYRurcIr.js";import"./clsx.m-CH7BE6MN.js";import"./ButtonBase-B1-ZjFr3.js";const x=r=>r.globals.locale==="en"?"Toggle":"Переключить",C={tags:["autodocs"],component:s,parameters:{references:["Fade"]},argTypes:{children:{table:{disable:!0}},in:{table:{disable:!0}}}},t={render:function(a,l){const[c,p]=g.useState(!0),d=()=>{p(m=>!m)};return e.jsxs("div",{style:{alignItems:"flex-start",display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(u,{color:"primary",variant:"contained",onClick:d,children:x(l)}),e.jsx(s,{...a,in:c,children:e.jsx("div",{style:{backgroundColor:"var(--es-primary-500)",height:"120px",width:"120px"}})})]})}},D=["Demo"];var n,o,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
        <Fade {...args} in={isVisible}>
          <div style={{ backgroundColor: 'var(--es-primary-500)', height: '120px', width: '120px' }} />
        </Fade>
      </div>
    );
  },
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as Demo,D as __namedExportsOrder,C as default};
