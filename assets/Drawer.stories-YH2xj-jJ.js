import{r as f,j as e}from"./iframe-DthC5g-h.js";import{D as d}from"./Drawer-BxcqzEKq.js";import{B as O}from"./Button-Bu6tCX1d.js";import{D,a as b}from"./DialogTitle-BB7vUv4K.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./utils-WkKRVSMJ.js";import"./Modal-C_6DzCDM.js";import"./lockScroll-DuGQjS8C.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./useForkRef-B76vKR34.js";import"./useEvent-Bnp0poA9.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-WNWXC2Tk.js";import"./Fade-BTj37Y5a.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-DYRurcIr.js";import"./Portal-ClCbPWE7.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BThq4UIF.js";import"./Slide-CWLR0LSC.js";import"./debounce-mYveAr4B.js";import"./ButtonBase-B1-ZjFr3.js";import"./useStuckSentinel-BhBY6iHN.js";import"./useIntersectionObserver-B1khf82c.js";const w=t=>t.globals.locale==="en"?"Open":"Открыть",C=t=>t.globals.locale==="en"?"Toggle":"Переключить",j=t=>t.globals.locale==="en"?"Heading":"Заголовок",c=`Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.`,oe={tags:["autodocs"],component:d,parameters:{references:["Drawer"]},argTypes:{anchor:{options:["left","top","right","bottom"],control:{type:"select"}},variant:{options:["temporary","persistent"],control:{type:"select"}},hideBackdrop:{control:{type:"boolean"}}},args:{anchor:"right",variant:"temporary",hideBackdrop:!1}},s={render:function(i,n){const[a,r]=f.useState(!1),p=()=>{r(!0)},l=()=>{r(!1)};return e.jsxs(e.Fragment,{children:[e.jsx(O,{color:"primary",variant:"contained",onClick:p,children:w(n)}),e.jsxs(d,{...i,open:a,slotProps:{paper:{style:{width:320}}},onClose:l,children:[e.jsx(D,{sticky:!0,children:j(n)}),e.jsx(b,{children:e.jsx("div",{className:"body200",children:c})})]})]})}},o={args:{variant:"persistent"},render:function(i,n){const[a,r]=f.useState(!0),p=()=>{r(l=>!l)};return e.jsxs("div",{style:{display:"flex",height:400,margin:"-16px",overflowX:"hidden"},children:[e.jsxs("div",{style:{flexGrow:1,padding:16},children:[e.jsx(O,{className:"mb-16",color:"primary",variant:"contained",onClick:p,children:C(n)}),e.jsx("div",{className:"body200",children:c})]}),e.jsxs(d,{...i,open:a,slotProps:{paper:{style:{width:320}}},children:[e.jsx(D,{sticky:!0,children:j(n)}),e.jsx(b,{children:e.jsx("div",{className:"body200",children:c})})]})]})}},re=["Demo","Persistent"];var m,g,u;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const [isOpen, setOpen] = useState(false);

    const onOpen = () => {
      setOpen(true);
    };

    const onClose = () => {
      setOpen(false);
    };

    return (
      <>
        <Button color="primary" variant="contained" onClick={onOpen}>
          {getOpenButtonText(context)}
        </Button>
        <Drawer {...args} open={isOpen} slotProps={{ paper: { style: { width: 320 } } }} onClose={onClose}>
          <DialogTitle sticky>{getHeadingText(context)}</DialogTitle>
          <DialogContent>
            <div className="body200">{TEXT}</div>
          </DialogContent>
        </Drawer>
      </>
    );
  },
}`,...(u=(g=s.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var x,h,y,T,v;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    variant: 'persistent',
  },
  render: function Render(args, context) {
    const [isOpen, setOpen] = useState(true);

    const onToggle = () => {
      setOpen((isOpen) => !isOpen);
    };

    return (
      <div style={{ display: 'flex', height: 400, margin: '-16px', overflowX: 'hidden' }}>
        <div style={{ flexGrow: 1, padding: 16 }}>
          <Button className="mb-16" color="primary" variant="contained" onClick={onToggle}>
            {getToggleButtonText(context)}
          </Button>
          <div className="body200">{TEXT}</div>
        </div>
        <Drawer {...args} open={isOpen} slotProps={{ paper: { style: { width: 320 } } }}>
          <DialogTitle sticky>{getHeadingText(context)}</DialogTitle>
          <DialogContent>
            <div className="body200">{TEXT}</div>
          </DialogContent>
        </Drawer>
      </div>
    );
  },
}`,...(y=(h=o.parameters)==null?void 0:h.docs)==null?void 0:y.source},description:{story:"A `persistent` drawer stays in the document flow, so it can be laid out next to the page content without any\nadditional positioning.",...(v=(T=o.parameters)==null?void 0:T.docs)==null?void 0:v.description}}};export{s as Demo,o as Persistent,re as __namedExportsOrder,oe as default};
