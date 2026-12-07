import{r as x,j as e}from"./iframe-BXfFBSsg.js";import{M as d}from"./Modal-Dgq970Ah.js";import{B as f}from"./Button-gmEqCd2C.js";import{F as g}from"./Fade-BMB-qCfC.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./useForkRef-264y7rVk.js";import"./useEvent-0qKo0JAo.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./useDefaultProps-BU5bs4XQ.js";import"./Backdrop-CM48gB1Z.js";import"./Portal-BIcqwtW4.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BpgoNHk9.js";import"./ButtonBase-BuIFCeeh.js";import"./utils-BpgjKZHU.js";import"./createTransition-C7Sbtojb.js";const p=(t,r,o)=>t.globals.locale==="en"?r:o,H={tags:["autodocs"],component:d,parameters:{references:["Modal","FocusTrap","Portal"]},argTypes:{children:{table:{disable:!0}},open:{table:{disable:!0}}}},n={render:function(r,o){const[s,a]=x.useState(!1),m=()=>{a(!0)},u=()=>{a(!1)};return e.jsxs("div",{style:{alignItems:"flex-start",display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(f,{color:"primary",variant:"contained",onClick:m,children:p(o,"Open","Открыть")}),e.jsx(d,{...r,closeAfterTransition:!0,open:s,onClose:u,children:e.jsx(g,{appear:!0,in:s,children:e.jsx("div",{style:{backgroundColor:"var(--es-surface-600)",borderRadius:"8px",boxShadow:"var(--es-shadow-down-900)",color:"var(--es-mono-a-a900)",left:"50%",padding:"24px",position:"absolute",top:"50%",transform:"translate(-50%, -50%)"},children:p(o,"Press escape or click the backdrop to close.","Нажмите escape или на подложку чтобы закрыть.")})})})]})}},J=["Demo"];var i,l,c;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
          {getText(context, 'Open', 'Открыть')}
        </Button>
        <Modal {...args} closeAfterTransition open={isOpen} onClose={onClose}>
          <Fade appear in={isOpen}>
            <div
              style={{
                backgroundColor: 'var(--es-surface-600)',
                borderRadius: '8px',
                boxShadow: 'var(--es-shadow-down-900)',
                color: 'var(--es-mono-a-a900)',
                left: '50%',
                padding: '24px',
                position: 'absolute',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            >
              {getText(
                context,
                'Press escape or click the backdrop to close.',
                'Нажмите escape или на подложку чтобы закрыть.'
              )}
            </div>
          </Fade>
        </Modal>
      </div>
    );
  },
}`,...(c=(l=n.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};export{n as Demo,J as __namedExportsOrder,H as default};
