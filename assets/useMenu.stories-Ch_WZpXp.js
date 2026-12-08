import{j as o}from"./iframe-DthC5g-h.js";import{u as a}from"./useMenu-BUqIYtaP.js";import{B as u}from"./Button-Bu6tCX1d.js";import{M as c}from"./Menu-BpVY_uw3.js";import{a as e}from"./MenuItem-Drx2mQpD.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";import"./Popover-CnI5ZZX6.js";import"./debounce-mYveAr4B.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./Modal-C_6DzCDM.js";import"./lockScroll-DuGQjS8C.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./useEvent-Bnp0poA9.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-WNWXC2Tk.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-DYRurcIr.js";import"./Portal-ClCbPWE7.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BThq4UIF.js";import"./Grow-C_Rb8lKz.js";import"./useTimeout-BYIoiukx.js";import"./getAutoHeightDuration-Bbk0NHdI.js";const Q={tags:["autodocs"],title:"Hooks/useMenu",parameters:{references:["useMenu"]}},r={render:function(){const[n,p,s]=a();return o.jsxs(o.Fragment,{children:[o.jsx(u,{color:"primary",variant:"contained",onClick:p,children:"Menu"}),o.jsxs(c,{anchorEl:n,open:!!n,onClose:s,children:[o.jsx(e,{children:"Item 1"}),o.jsx(e,{children:"Item 2"})]})]})}},T=["Demo"];var t,m,i;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
