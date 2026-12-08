import{j as o}from"./iframe-DthC5g-h.js";import{u as l}from"./useMenuVisibility-Bvk1fhjC.js";import{u as d}from"./useMenu-BUqIYtaP.js";import{B as M}from"./Button-Bu6tCX1d.js";import{M as E}from"./Menu-BpVY_uw3.js";import{a as r}from"./MenuItem-Drx2mQpD.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";import"./Popover-CnI5ZZX6.js";import"./debounce-mYveAr4B.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./Modal-C_6DzCDM.js";import"./lockScroll-DuGQjS8C.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./useEvent-Bnp0poA9.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-WNWXC2Tk.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-DYRurcIr.js";import"./Portal-ClCbPWE7.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BThq4UIF.js";import"./Grow-C_Rb8lKz.js";import"./useTimeout-BYIoiukx.js";import"./getAutoHeightDuration-Bbk0NHdI.js";const X={tags:["autodocs"],title:"Hooks/useMenuVisibility",parameters:{references:["useMenu","useMenuVisibility"]}},n={render:function(){const[e,m,p]=d(),[a,u,c]=l();return o.jsxs(o.Fragment,{children:[o.jsxs(M,{color:"primary",variant:"contained",onClick:m,children:["Menu ",!a&&"not"," visible"]}),o.jsxs(E,{TransitionProps:{onEnter:u,onExited:c},anchorEl:e,open:!!e,onClose:p,children:[o.jsx(r,{children:"Item 1"}),o.jsx(r,{children:"Item 2"})]})]})}},Y=["Demo"];var t,i,s;n.parameters={...n.parameters,docs:{...(t=n.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
