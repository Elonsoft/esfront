import{j as o}from"./iframe-BXfFBSsg.js";import{u as l}from"./useMenuVisibility-PJwgU65J.js";import{u as d}from"./useMenu-DvRNNsuj.js";import{B as M}from"./Button-gmEqCd2C.js";import{M as E}from"./Menu-YBs2sC8_.js";import{a as r}from"./MenuItem-BIWAlZPc.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";import"./Popover-BY3_PLBV.js";import"./debounce-mYveAr4B.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./Modal-Dgq970Ah.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./useEvent-0qKo0JAo.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-CM48gB1Z.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-C7Sbtojb.js";import"./Portal-BIcqwtW4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BpgoNHk9.js";import"./Grow-DNKVX-yr.js";import"./useTimeout-te0NJI4k.js";import"./getAutoHeightDuration-Bbk0NHdI.js";const X={tags:["autodocs"],title:"Hooks/useMenuVisibility",parameters:{references:["useMenu","useMenuVisibility"]}},n={render:function(){const[e,m,p]=d(),[a,u,c]=l();return o.jsxs(o.Fragment,{children:[o.jsxs(M,{color:"primary",variant:"contained",onClick:m,children:["Menu ",!a&&"not"," visible"]}),o.jsxs(E,{TransitionProps:{onEnter:u,onExited:c},anchorEl:e,open:!!e,onClose:p,children:[o.jsx(r,{children:"Item 1"}),o.jsx(r,{children:"Item 2"})]})]})}},Y=["Demo"];var t,i,s;n.parameters={...n.parameters,docs:{...(t=n.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: function Render() {
    const [anchorEl, onOpen, onClose] = useMenu();
    const [visible, onEnter, onExited] = useMenuVisibility();

    return (
      <>
        <Button color="primary" variant="contained" onClick={onOpen}>
          Menu {!visible && 'not'} visible
        </Button>
        <Menu TransitionProps={{ onEnter, onExited }} anchorEl={anchorEl} open={!!anchorEl} onClose={onClose}>
          <MenuItem>Item 1</MenuItem>
          <MenuItem>Item 2</MenuItem>
        </Menu>
      </>
    );
  },
}`,...(s=(i=n.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};export{n as Demo,Y as __namedExportsOrder,X as default};
