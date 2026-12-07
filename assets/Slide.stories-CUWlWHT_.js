import{r,j as e}from"./iframe-BXfFBSsg.js";import{S as d}from"./Slide-BV4zsmFa.js";import{B as v}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./debounce-mYveAr4B.js";import"./utils-BpgjKZHU.js";import"./useDefaultProps-BU5bs4XQ.js";import"./createTransition-C7Sbtojb.js";import"./useForkRef-264y7rVk.js";import"./getReactElementRef-B5iA01R4.js";import"./ownerWindow-DZnlFwEW.js";import"./ownerDocument-By9UUC6B.js";import"./clsx.m-CH7BE6MN.js";import"./ButtonBase-BuIFCeeh.js";const b=n=>n.globals.locale==="en"?"Toggle":"Переключить",H={tags:["autodocs"],component:d,parameters:{references:["Slide"]},argTypes:{children:{table:{disable:!0}},container:{table:{disable:!0}},in:{table:{disable:!0}},direction:{options:["up","down","left","right"],control:{type:"select"}}},args:{direction:"up"}},t={render:function(c,p){const[m,u]=r.useState(!0),[g,x]=r.useState(null),h=()=>{u(f=>!f)};return e.jsxs("div",{style:{alignItems:"flex-start",display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(v,{color:"primary",variant:"contained",onClick:h,children:b(p)}),e.jsx("div",{ref:x,style:{border:"1px solid var(--es-mono-a-a100)",height:"160px",overflow:"hidden",width:"240px"},children:e.jsx(d,{...c,container:g,in:m,children:e.jsx("div",{style:{backgroundColor:"var(--es-primary-500)",height:"100%",width:"100%"}})})})]})}},L=["Demo"];var o,i,s,a,l;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const [isVisible, setVisible] = useState(true);
    const [container, setContainer] = useState<HTMLDivElement | null>(null);

    const onToggle = () => {
      setVisible((value) => !value);
    };

    return (
      <div style={{ alignItems: 'flex-start', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Button color="primary" variant="contained" onClick={onToggle}>
          {getToggleButtonText(context)}
        </Button>
        <div
          ref={setContainer}
          style={{ border: '1px solid var(--es-mono-a-a100)', height: '160px', overflow: 'hidden', width: '240px' }}
        >
          <Slide {...args} container={container} in={isVisible}>
            <div style={{ backgroundColor: 'var(--es-primary-500)', height: '100%', width: '100%' }} />
          </Slide>
        </div>
      </div>
    );
  },
}`,...(s=(i=t.parameters)==null?void 0:i.docs)==null?void 0:s.source},description:{story:"The child slides in from the edge of the `container`. Without a container it slides in from the edge of the screen.",...(l=(a=t.parameters)==null?void 0:a.docs)==null?void 0:l.description}}};export{t as Demo,L as __namedExportsOrder,H as default};
