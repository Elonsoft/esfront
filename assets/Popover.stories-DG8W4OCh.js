import{r as v,j as t}from"./iframe-BXfFBSsg.js";import{P as m}from"./Popover-BY3_PLBV.js";import{B as x}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./debounce-mYveAr4B.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useForkRef-264y7rVk.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./Modal-Dgq970Ah.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./useEvent-0qKo0JAo.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-CM48gB1Z.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-C7Sbtojb.js";import"./Portal-BIcqwtW4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BpgoNHk9.js";import"./Grow-DNKVX-yr.js";import"./useTimeout-te0NJI4k.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./ButtonBase-BuIFCeeh.js";const p=(e,r,o)=>e.globals.locale==="en"?r:o,N={tags:["autodocs"],component:m,parameters:{references:["Popover"]},argTypes:{children:{table:{disable:!0}},open:{table:{disable:!0}}}},n={render:function(r,o){const[i,a]=v.useState(null),d=h=>{a(h.currentTarget)},u=()=>{a(null)};return t.jsxs("div",{children:[t.jsx(x,{color:"primary",variant:"contained",onClick:d,children:p(o,"Open","Открыть")}),t.jsx(m,{anchorOrigin:{vertical:"bottom",horizontal:"left"},...r,anchorEl:i,open:!!i,onClose:u,children:t.jsx("div",{style:{color:"var(--es-mono-a-a900)",maxWidth:"240px",padding:"16px"},children:p(o,"The content of the popover.","Содержимое всплывающего окна.")})})]})}},Q=["Demo"];var c,s,l;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

    const onClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const onClose = () => {
      setAnchorEl(null);
    };

    return (
      <div>
        <Button color="primary" variant="contained" onClick={onClick}>
          {getText(context, 'Open', 'Открыть')}
        </Button>
        <Popover
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          {...args}
          anchorEl={anchorEl}
          open={!!anchorEl}
          onClose={onClose}
        >
          <div style={{ color: 'var(--es-mono-a-a900)', maxWidth: '240px', padding: '16px' }}>
            {getText(context, 'The content of the popover.', 'Содержимое всплывающего окна.')}
          </div>
        </Popover>
      </div>
    );
  },
}`,...(l=(s=n.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};export{n as Demo,Q as __namedExportsOrder,N as default};
