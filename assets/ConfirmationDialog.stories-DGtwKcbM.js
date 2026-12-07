import{j as o,r as W}from"./iframe-BXfFBSsg.js";import{c as P}from"./clsx.m-CH7BE6MN.js";import{u as L}from"./useDefaultProps-BU5bs4XQ.js";import{I as N}from"./IconCloseLineW500-Bk48FSAa.js";import{D as _,a as K,u as R}from"./useDialogStack-f3-adWoB.js";import{B as p}from"./Button-gmEqCd2C.js";import{D as z,a as A}from"./DialogTitle-DhrSak5u.js";import{D as F}from"./DialogActions-CDzVPGDL.js";import{L as H}from"./LoadingButton-C_PhRUlf.js";import{I as M,a as b}from"./IconInformation2FillW500-CcSTiU6r.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-C5ShdeSA.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./useForkRef-264y7rVk.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-C7Sbtojb.js";import"./useId-BQg86HGZ.js";import"./Modal-Dgq970Ah.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./useEvent-0qKo0JAo.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-CM48gB1Z.js";import"./Portal-BIcqwtW4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BpgoNHk9.js";import"./IconCloseLineW600-CtPbuMIq.js";import"./ButtonBase-BuIFCeeh.js";import"./useStuckSentinel-BgMHH1bJ.js";import"./useIntersectionObserver-CLZptQFt.js";import"./SpinnerFadingDots-CXPOWQD9.js";const V={error:o.jsx(b,{}),warning:o.jsx(b,{}),primary:o.jsx(M,{})},j=({ref:e,...s})=>{const{children:t,className:c,severity:n="error",title:r,icon:a,iconClose:y=o.jsx(N,{}),iconMapping:T=V,labelConfirm:d,labelCancel:v,labelClose:g,labelEscapeKey:k,disabled:B=!1,action:E,close:u,fullWidth:S=!0,maxWidth:w="480px",...I}=L({props:s,name:"ESConfirmationDialog"}),[f,C]=W.useState(!1),i=()=>{f||u()},O=()=>{C(!0),E().then(m=>{u(m)}).catch(m=>(C(!1),Promise.reject(m)))};return o.jsxs(_,{ref:e,before:o.jsx(K,{label:g,labelEscapeKey:k,onClick:i}),className:P("es-confirmation-dialog",`es-confirmation-dialog--severity--${n}`,c),fullWidth:S,maxWidth:w,onClose:i,...I,children:[o.jsx(p,{"aria-label":g,className:"es-confirmation-dialog__close",color:"tertiary",onClick:i,children:y}),o.jsx(z,{align:"center",icon:a===!1?void 0:a||T[n],children:r}),o.jsx(A,{className:"body200",children:t}),o.jsxs(F,{fullWidth:!0,children:[o.jsx(p,{color:"tertiary",size:"500",variant:"outlined",onClick:i,children:v}),!!d&&o.jsx(H,{color:n,disabled:B,loading:f,size:"500",variant:"contained",onClick:O,children:d})]})]})},$=e=>e.globals.locale==="en"?"Open dialog window":"Открыть диалоговое окно",q=e=>e.globals.locale==="en"?"Close without saving?":"Закрыть без сохранения?",G=e=>e.globals.locale==="en"?"The changes you have made will not be saved":"Внесённые изменения не сохранятся",J=e=>e.globals.locale==="en"?"Cancel":"Отменить",Q=e=>e.globals.locale==="en"?"Close":"Закрыть",U=e=>e.globals.locale==="en"?"Close":"Закрыть",Pe={tags:["autodocs"],component:j,parameters:{references:["ConfirmationDialog","DialogStack"]},argTypes:{children:{table:{disable:!0}},severity:{options:["error","warning","primary"],control:{type:"select"}},action:{table:{disable:!0}},close:{table:{disable:!0}},title:{table:{disable:!0}},icon:{table:{disable:!0}},open:{table:{disable:!0}},BackdropProps:{table:{disable:!0}}},args:{severity:"error",disabled:!1}},l={render:function(s,t){const c=R(),n=()=>{c.open(({close:r})=>o.jsx(j,{...s,action:()=>new Promise(a=>{setTimeout(()=>a(!0),1e3)}),close:r,labelCancel:J(t),labelClose:U(t),labelConfirm:Q(t),labelEscapeKey:"Esc",title:q(t),children:G(t)})).afterClosed.then(r=>{console.info(r)})};return o.jsx(p,{color:"primary",variant:"contained",onClick:n,children:$(t)})}},Le=["Demo"];var x,h,D;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const dialogStack = useDialogStackV2();

    const onOpen = () => {
      dialogStack
        .open(({ close }) => (
          <ConfirmationDialog
            {...args}
            action={() =>
              new Promise((resolve) => {
                setTimeout(() => resolve(true), 1000);
              })
            }
            close={close}
            labelCancel={getCancelButtonText(context)}
            labelClose={getCloseText(context)}
            labelConfirm={getConfirmButtonText(context)}
            labelEscapeKey="Esc"
            title={getHeadingText(context)}
          >
            {getContentText(context)}
          </ConfirmationDialog>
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
}`,...(D=(h=l.parameters)==null?void 0:h.docs)==null?void 0:D.source}}};export{l as Demo,Le as __namedExportsOrder,Pe as default};
