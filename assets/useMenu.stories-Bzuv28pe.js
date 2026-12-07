import{j as o}from"./iframe-BXfFBSsg.js";import{u as a}from"./useMenu-DvRNNsuj.js";import{B as u}from"./Button-gmEqCd2C.js";import{M as c}from"./Menu-YBs2sC8_.js";import{a as e}from"./MenuItem-BIWAlZPc.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";import"./Popover-BY3_PLBV.js";import"./debounce-mYveAr4B.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./Modal-Dgq970Ah.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./useEvent-0qKo0JAo.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-CM48gB1Z.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-C7Sbtojb.js";import"./Portal-BIcqwtW4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BpgoNHk9.js";import"./Grow-DNKVX-yr.js";import"./useTimeout-te0NJI4k.js";import"./getAutoHeightDuration-Bbk0NHdI.js";const Q={tags:["autodocs"],title:"Hooks/useMenu",parameters:{references:["useMenu"]}},r={render:function(){const[n,p,s]=a();return o.jsxs(o.Fragment,{children:[o.jsx(u,{color:"primary",variant:"contained",onClick:p,children:"Menu"}),o.jsxs(c,{anchorEl:n,open:!!n,onClose:s,children:[o.jsx(e,{children:"Item 1"}),o.jsx(e,{children:"Item 2"})]})]})}},T=["Demo"];var t,m,i;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: function Render() {
    const [anchorEl, onOpen, onClose] = useMenu();

    return (
      <>
        <Button color="primary" variant="contained" onClick={onOpen}>
          Menu
        </Button>
        <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={onClose}>
          <MenuItem>Item 1</MenuItem>
          <MenuItem>Item 2</MenuItem>
        </Menu>
      </>
    );
  },
}`,...(i=(m=r.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};export{r as Demo,T as __namedExportsOrder,Q as default};
