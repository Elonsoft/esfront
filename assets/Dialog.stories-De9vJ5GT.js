import{j as t,C as Q,r as M}from"./iframe-BXfFBSsg.js";import{D as m,u as k,a as U}from"./useDialogStack-f3-adWoB.js";import{B as r}from"./Button-gmEqCd2C.js";import{D as g,a as b}from"./DialogTitle-DhrSak5u.js";import{D as C}from"./DialogActions-CDzVPGDL.js";import{c as X}from"./clsx.m-CH7BE6MN.js";import{u as Y}from"./useDefaultProps-BU5bs4XQ.js";import{I as Z}from"./IconArrowRightLineW500-DBT2-anW.js";import{I as tt}from"./IconArrowLeftLineW500-CYBXcQ3D.js";import"./preload-helper-Dp1pzeXC.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./useForkRef-264y7rVk.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-C7Sbtojb.js";import"./useId-BQg86HGZ.js";import"./Modal-Dgq970Ah.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./useEvent-0qKo0JAo.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-CM48gB1Z.js";import"./Portal-BIcqwtW4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BpgoNHk9.js";import"./IconCloseLineW600-CtPbuMIq.js";import"./SvgIcon-C5ShdeSA.js";import"./ButtonBase-BuIFCeeh.js";import"./useStuckSentinel-BgMHH1bJ.js";import"./useIntersectionObserver-CLZptQFt.js";const D=({ref:i,...o})=>{const{className:s,style:u,direction:a,onClick:e,labelPrev:n,labelNext:G,iconPrev:J=t.jsx(tt,{}),iconNext:K=t.jsx(Z,{})}=Y({props:o,name:"ESDialogArrow"});return t.jsx("div",{ref:i,className:X("es-dialog-arrow",`es-dialog-arrow--${a}`,s),style:u,children:t.jsx(r,{"aria-label":a==="prev"?n:G,className:"es-dialog-arrow__button",color:"white",variant:"text",onClick:e,children:a==="prev"?J:K})})},st=()=>{const i=Q(),o=M.useRef([]);return M.useEffect(()=>()=>{o.current.forEach(s=>{i.close(s)})},[]),{...i,open:(s,u)=>{const a=i.open(s,u);return o.current.push(a.id),a.afterClosed.then(()=>{o.current=o.current.filter(e=>e!==a.id)}),a}}},c=i=>i.globals.locale==="en"?"Open dialog window":"Открыть диалоговое окно",f=i=>i.globals.locale==="en"?"Heading":"Заголовок",v=i=>i.globals.locale==="en"?"Cancel":"Отмена",q=i=>i.globals.locale==="en"?"Create":"Создать",Rt={tags:["autodocs"],component:m,parameters:{references:["Dialog","DialogActions","DialogArrow","DialogClose","DialogContent","DialogTitle","DialogStack","DialogStackProvider"]},argTypes:{DialogTitleSticky:{name:"sticky",description:"Whether the actions should be sticky.",table:{category:"DialogTitle"},control:{type:"boolean"}},DialogActionsSticky:{name:"sticky",description:"Whether the title should be sticky.",table:{category:"DialogActions"},control:{type:"boolean"}}},args:{DialogTitleSticky:!0,DialogActionsSticky:!0}},j={render:function(o,s){const u=k(),a=()=>{u.open(({close:e})=>t.jsxs(m,{fullWidth:!0,align:"center",before:t.jsx(U,{onClick:()=>e()}),maxWidth:"700px",onClose:()=>e(),children:[t.jsx(D,{direction:"prev"}),t.jsx(D,{direction:"next"}),t.jsx(g,{sticky:o.DialogTitleSticky,children:f(s)}),t.jsx(b,{children:t.jsx("div",{className:"body200",children:"Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros."})}),t.jsxs(C,{sticky:o.DialogActionsSticky,children:[t.jsx(r,{color:"tertiary",size:"500",variant:"outlined",onClick:()=>e(),children:v(s)}),t.jsx(r,{color:"primary",size:"500",variant:"contained",onClick:()=>e(!0),children:q(s)})]})]})).afterClosed.then(e=>{console.info(e)})};return t.jsx(r,{color:"primary",variant:"contained",onClick:a,children:c(s)})}},l={render:function(o,s){const u=k(),a=()=>{u.open(({close:e})=>t.jsxs(m,{fullWidth:!0,align:"flex-start",maxWidth:"700px",onClose:()=>e(),children:[t.jsx(g,{sticky:o.DialogTitleSticky,children:f(s)}),t.jsx(b,{children:t.jsx("div",{className:"body200",children:"Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum."})}),t.jsxs(C,{sticky:o.DialogActionsSticky,children:[t.jsx(r,{color:"tertiary",size:"500",variant:"outlined",onClick:()=>e(),children:v(s)}),t.jsx(r,{color:"primary",size:"500",variant:"contained",onClick:()=>e(!0),children:q(s)})]})]})).afterClosed.then(e=>{console.info(e)})};return t.jsx(r,{color:"primary",variant:"contained",onClick:a,children:c(s)})}},p={render:function(o,s){const u=k(),a=()=>{u.open(({close:e})=>t.jsxs(m,{fullScreen:!0,align:"flex-start",onClose:()=>e(),children:[t.jsx(g,{sticky:o.DialogTitleSticky,children:f(s)}),t.jsx(b,{children:t.jsx("div",{className:"body200",children:"Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros."})}),t.jsxs(C,{sticky:o.DialogActionsSticky,children:[t.jsx(r,{color:"tertiary",size:"500",variant:"outlined",onClick:()=>e(),children:v(s)}),t.jsx(r,{color:"primary",size:"500",variant:"contained",onClick:()=>e(!0),children:q(s)})]})]})).afterClosed.then(e=>{console.info(e)})};return t.jsx(r,{color:"primary",variant:"contained",onClick:a,children:c(s)})}},d={render:function(o,s){const u=st(),a=e=>()=>{u.open(({close:n})=>t.jsxs(m,{fullWidth:!0,maxWidth:"700px",onClose:()=>n(),children:[t.jsxs(g,{children:[f(s)," ",e+1]}),t.jsx(b,{children:t.jsx("div",{className:"body200",children:"Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum."})}),t.jsxs(C,{children:[t.jsx(r,{color:"tertiary",size:"500",variant:"outlined",onClick:()=>n(),children:v(s)}),t.jsx(r,{color:"primary",size:"500",variant:"contained",onClick:a(e+1),children:c(s)})]})]}))};return t.jsx(r,{color:"primary",variant:"contained",onClick:a(0),children:c(s)})}},x={name:"Stack V2",render:function(o,s){const u=k(),a=e=>()=>{u.open(({close:n})=>t.jsxs(m,{fullWidth:!0,maxWidth:"700px",onClose:()=>n(),children:[t.jsxs(g,{children:[f(s)," ",e+1]}),t.jsx(b,{children:t.jsx("div",{className:"body200",children:"Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum."})}),t.jsxs(C,{children:[t.jsx(r,{color:"tertiary",size:"500",variant:"outlined",onClick:()=>n(),children:v(s)}),t.jsx(r,{color:"primary",size:"500",variant:"contained",onClick:a(e+1),children:c(s)})]})]}))};return t.jsx(r,{color:"primary",variant:"contained",onClick:a(0),children:c(s)})}},Vt=["Demo","Alignment","FullScreen","Stack","DialogStackV2"];var h,y,S;j.parameters={...j.parameters,docs:{...(h=j.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const dialogStack = useDialogStackV2();

    const onOpen = () => {
      dialogStack
        .open(({ close }) => (
          <Dialog
            fullWidth
            align="center"
            before={<DialogClose onClick={() => close()} />}
            maxWidth="700px"
            onClose={() => close()}
          >
            <DialogArrow direction="prev" />
            <DialogArrow direction="next" />
            <DialogTitle sticky={args.DialogTitleSticky}>{getHeadingText(context)}</DialogTitle>
            <DialogContent>
              <div className="body200">
                Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit
                amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
                consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
                dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at
                eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
                egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur
                purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus,
                porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras
                justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac
                facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras
                mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit
                amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
                consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
                dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at
                eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
                egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur
                purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus,
                porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras
                justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac
                facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras
                mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit
                amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
                consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
                dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at
                eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
                egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur
                purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus,
                porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras
                justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac
                facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras
                mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
              </div>
            </DialogContent>
            <DialogActions sticky={args.DialogActionsSticky}>
              <Button color="tertiary" size="500" variant="outlined" onClick={() => close()}>
                {getCancelButtonText(context)}
              </Button>
              <Button color="primary" size="500" variant="contained" onClick={() => close(true)}>
                {getCreateButtonText(context)}
              </Button>
            </DialogActions>
          </Dialog>
        ))
        .afterClosed.then((data) => {
          console.info(data);
        });
    };

    return (
      <Button color="primary" variant="contained" onClick={onOpen}>
        {getOpenButtonText(context)}
      </Button>
    );
  },
}`,...(S=(y=j.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var B,T,A,O,z;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const dialogStack = useDialogStackV2();

    const onOpen = () => {
      dialogStack
        .open(({ close }) => (
          <Dialog fullWidth align="flex-start" maxWidth="700px" onClose={() => close()}>
            <DialogTitle sticky={args.DialogTitleSticky}>{getHeadingText(context)}</DialogTitle>
            <DialogContent>
              <div className="body200">
                Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit
                amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
                consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum.
              </div>
            </DialogContent>
            <DialogActions sticky={args.DialogActionsSticky}>
              <Button color="tertiary" size="500" variant="outlined" onClick={() => close()}>
                {getCancelButtonText(context)}
              </Button>
              <Button color="primary" size="500" variant="contained" onClick={() => close(true)}>
                {getCreateButtonText(context)}
              </Button>
            </DialogActions>
          </Dialog>
        ))
        .afterClosed.then((data) => {
          console.info(data);
        });
    };

    return (
      <Button color="primary" variant="contained" onClick={onOpen}>
        {getOpenButtonText(context)}
      </Button>
    );
  },
}`,...(A=(T=l.parameters)==null?void 0:T.docs)==null?void 0:A.source},description:{story:"Dialogs can be aligned to the top of the screen.",...(z=(O=l.parameters)==null?void 0:O.docs)==null?void 0:z.description}}};var W,N,w,R,V;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const dialogStack = useDialogStackV2();

    const onOpen = () => {
      dialogStack
        .open(({ close }) => (
          <Dialog fullScreen align="flex-start" onClose={() => close()}>
            <DialogTitle sticky={args.DialogTitleSticky}>{getHeadingText(context)}</DialogTitle>
            <DialogContent>
              <div className="body200">
                Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit
                amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
                consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
                dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at
                eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
                egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur
                purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus,
                porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras
                justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac
                facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras
                mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit
                amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
                consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
                dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at
                eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
                egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur
                purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus,
                porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras
                justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac
                facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras
                mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit
                amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
                consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
                dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at
                eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in,
                egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur
                purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus,
                porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras
                justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac,
                vestibulum at eros. Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac
                facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras
                mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
                quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
              </div>
            </DialogContent>
            <DialogActions sticky={args.DialogActionsSticky}>
              <Button color="tertiary" size="500" variant="outlined" onClick={() => close()}>
                {getCancelButtonText(context)}
              </Button>
              <Button color="primary" size="500" variant="contained" onClick={() => close(true)}>
                {getCreateButtonText(context)}
              </Button>
            </DialogActions>
          </Dialog>
        ))
        .afterClosed.then((data) => {
          console.info(data);
        });
    };

    return (
      <Button color="primary" variant="contained" onClick={onOpen}>
        {getOpenButtonText(context)}
      </Button>
    );
  },
}`,...(w=(N=p.parameters)==null?void 0:N.docs)==null?void 0:w.source},description:{story:"Dialogs can be opened in `fullScreen` mode.",...(V=(R=p.parameters)==null?void 0:R.docs)==null?void 0:V.description}}};var _,H,E,P,I;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: function Render(_args, context) {
    const dialogStack = useDialogStack();

    const onOpen = (i: number) => () => {
      dialogStack.open(({ close }) => (
        <Dialog fullWidth maxWidth="700px" onClose={() => close()}>
          <DialogTitle>
            {getHeadingText(context)} {i + 1}
          </DialogTitle>
          <DialogContent>
            <div className="body200">
              Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
              quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet
              fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
              consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum.
            </div>
          </DialogContent>
          <DialogActions>
            <Button color="tertiary" size="500" variant="outlined" onClick={() => close()}>
              {getCancelButtonText(context)}
            </Button>
            <Button color="primary" size="500" variant="contained" onClick={onOpen(i + 1)}>
              {getOpenButtonText(context)}
            </Button>
          </DialogActions>
        </Dialog>
      ));
    };

    return (
      <Button color="primary" variant="contained" onClick={onOpen(0)}>
        {getOpenButtonText(context)}
      </Button>
    );
  },
}`,...(E=(H=d.parameters)==null?void 0:H.docs)==null?void 0:E.source},description:{story:"Dialogs can be easily stacked on top of each other with the help of the `DialogStackProvider`.\n\n@deprecated `DialogStackProvider` is deprecated. See the `Stack V2` story for the `DialogStack` component.",...(I=(P=d.parameters)==null?void 0:P.docs)==null?void 0:I.description}}};var L,F,$;x.parameters={...x.parameters,docs:{...(L=x.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Stack V2',
  render: function Render(_args, context) {
    const dialogStack = useDialogStackV2();

    const onOpen = (i: number) => () => {
      dialogStack.open(({ close }) => (
        <Dialog fullWidth maxWidth="700px" onClose={() => close()}>
          <DialogTitle>
            {getHeadingText(context)} {i + 1}
          </DialogTitle>
          <DialogContent>
            <div className="body200">
              Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget
              quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet
              fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
              consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet fermentum.
            </div>
          </DialogContent>
          <DialogActions>
            <Button color="tertiary" size="500" variant="outlined" onClick={() => close()}>
              {getCancelButtonText(context)}
            </Button>
            <Button color="primary" size="500" variant="contained" onClick={onOpen(i + 1)}>
              {getOpenButtonText(context)}
            </Button>
          </DialogActions>
        </Dialog>
      ));
    };

    return (
      <Button color="primary" variant="contained" onClick={onOpen(0)}>
        {getOpenButtonText(context)}
      </Button>
    );
  },
}`,...($=(F=x.parameters)==null?void 0:F.docs)==null?void 0:$.source}}};export{l as Alignment,j as Demo,x as DialogStackV2,p as FullScreen,d as Stack,Vt as __namedExportsOrder,Rt as default};
