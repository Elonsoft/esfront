import{j as o,r as W}from"./iframe-DthC5g-h.js";import{c as P}from"./clsx.m-CH7BE6MN.js";import{u as L}from"./useDefaultProps-BxTatoMT.js";import{I as N}from"./IconCloseLineW500-CwL_Ad8k.js";import{D as _,a as K,u as R}from"./useDialogStack-AyPPsuEz.js";import{B as p}from"./Button-Bu6tCX1d.js";import{D as z,a as A}from"./DialogTitle-BB7vUv4K.js";import{D as F}from"./DialogActions-DBp_Tscc.js";import{L as H}from"./LoadingButton-BCQun1dh.js";import{I as M,a as b}from"./IconInformation2FillW500-BB4Qztm7.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-KcH3cGNf.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./useForkRef-B76vKR34.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-DYRurcIr.js";import"./useId-C6k2oPdh.js";import"./Modal-C_6DzCDM.js";import"./lockScroll-DuGQjS8C.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./useEvent-Bnp0poA9.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-WNWXC2Tk.js";import"./Portal-ClCbPWE7.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BThq4UIF.js";import"./IconCloseLineW600-ct36_F9L.js";import"./ButtonBase-B1-ZjFr3.js";import"./useStuckSentinel-BhBY6iHN.js";import"./useIntersectionObserver-B1khf82c.js";import"./SpinnerFadingDots-Cv3msncT.js";const V={error:o.jsx(b,{}),warning:o.jsx(b,{}),primary:o.jsx(M,{})},j=({ref:e,...s})=>{const{children:t,className:c,severity:n="error",title:r,icon:a,iconClose:y=o.jsx(N,{}),iconMapping:T=V,labelConfirm:d,labelCancel:v,labelClose:g,labelEscapeKey:k,disabled:B=!1,action:E,close:u,fullWidth:S=!0,maxWidth:w="480px",...I}=L({props:s,name:"ESConfirmationDialog"}),[f,C]=W.useState(!1),i=()=>{f||u()},O=()=>{C(!0),E().then(m=>{u(m)}).catch(m=>(C(!1),Promise.reject(m)))};return o.jsxs(_,{ref:e,before:o.jsx(K,{label:g,labelEscapeKey:k,onClick:i}),className:P("es-confirmation-dialog",`es-confirmation-dialog--severity--${n}`,c),fullWidth:S,maxWidth:w,onClose:i,...I,children:[o.jsx(p,{"aria-label":g,className:"es-confirmation-dialog__close",color:"tertiary",onClick:i,children:y}),o.jsx(z,{align:"center",icon:a===!1?void 0:a||T[n],children:r}),o.jsx(A,{className:"body200",children:t}),o.jsxs(F,{fullWidth:!0,children:[o.jsx(p,{color:"tertiary",size:"500",variant:"outlined",onClick:i,children:v}),!!d&&o.jsx(H,{color:n,disabled:B,loading:f,size:"500",variant:"contained",onClick:O,children:d})]})]})},$=e=>e.globals.locale==="en"?"Open dialog window":"Открыть диалоговое окно",q=e=>e.globals.locale==="en"?"Close without saving?":"Закрыть без сохранения?",G=e=>e.globals.locale==="en"?"The changes you have made will not be saved":"Внесённые изменения не сохранятся",J=e=>e.globals.locale==="en"?"Cancel":"Отменить",Q=e=>e.globals.locale==="en"?"Close":"Закрыть",U=e=>e.globals.locale==="en"?"Close":"Закрыть",Pe={tags:["autodocs"],component:j,parameters:{references:["ConfirmationDialog","DialogStack"]},argTypes:{children:{table:{disable:!0}},severity:{options:["error","warning","primary"],control:{type:"select"}},action:{table:{disable:!0}},close:{table:{disable:!0}},title:{table:{disable:!0}},icon:{table:{disable:!0}},open:{table:{disable:!0}},BackdropProps:{table:{disable:!0}}},args:{severity:"error",disabled:!1}},l={render:function(s,t){const c=R(),n=()=>{c.open(({close:r})=>o.jsx(j,{...s,action:()=>new Promise(a=>{setTimeout(()=>a(!0),1e3)}),close:r,labelCancel:J(t),labelClose:U(t),labelConfirm:Q(t),labelEscapeKey:"Esc",title:q(t),children:G(t)})).afterClosed.then(r=>{console.info(r)})};return o.jsx(p,{color:"primary",variant:"contained",onClick:n,children:$(t)})}},Le=["Demo"];var x,h,D;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
