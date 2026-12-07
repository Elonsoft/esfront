import{r as z,j as e}from"./iframe-BXfFBSsg.js";import{c as N}from"./clsx.m-CH7BE6MN.js";import{u as M}from"./useDefaultProps-BU5bs4XQ.js";import{u as $}from"./useForkRef-264y7rVk.js";import{I as w,a as L}from"./IconInformation2FillW500-CcSTiU6r.js";import{I as O,a as v}from"./IconErrorFillW500-BUy3ZCqY.js";import{B as g}from"./Button-gmEqCd2C.js";import{I as x}from"./IconCloseLineW350-CGIsEL8A.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-C5ShdeSA.js";import"./ButtonBase-BuIFCeeh.js";const A={default:"mono-a",success:"success",warning:"warning",error:"error",info:"info"},q={default:e.jsx(v,{}),success:e.jsx(v,{}),warning:e.jsx(L,{}),error:e.jsx(O,{}),info:e.jsx(w,{})},b=({ref:s,...n})=>{const{className:d,style:u,heading:o,message:t,icon:i,autoHideDuration:a,persist:c,progress:P,severity:p="default",color:T,size:f="m",colorMapping:W=A,iconMapping:B=q,action:k,onClose:j}=M({props:n,name:"ESSnackbar"}),r=z.useRef(null),H=$(r,s);return z.useEffect(()=>{if(!c&&a){setTimeout(()=>{r.current&&(r.current.style.setProperty("--es-snackbar-transition",`${a}ms linear`),r.current.style.setProperty("--es-snackbar-progress","0%"))},1);const R=setTimeout(()=>{j&&j()},a);return()=>{r.current&&(r.current.style.setProperty("--es-snackbar-transition","none"),r.current.style.setProperty("--es-snackbar-progress","100%")),clearTimeout(R)}}},[c,a]),e.jsxs("div",{ref:H,className:N(d,"es-snackbar",`es-snackbar--severity--${p}`,`es-snackbar--color--${T||W[p]}`,`es-snackbar--size--${f}`),style:u,children:[P&&e.jsx("div",{className:"es-snackbar__progress"}),e.jsxs("div",{className:"es-snackbar__content",children:[f!=="s"&&i!==!1&&e.jsx("div",{className:"es-snackbar__icon",children:i||B[p]}),e.jsxs("div",{className:"es-snackbar__message caption",children:[!!o&&e.jsx("div",{className:"es-snackbar__heading body100Medium",children:o}),!!t&&e.jsx("div",{children:t})]}),e.jsx("div",{className:"es-snackbar__actions",children:!!k&&k})]})]})},D=({ref:s,...n})=>{const{className:d,style:u,label:o,icon:t=e.jsx(x,{}),size:i="400",progress:a,onClick:c}=M({props:n,name:"ESSnackbarClose"});return e.jsxs("div",{ref:s,className:N(d,"es-snackbar-close"),children:[e.jsx(g,{"aria-label":o,className:"es-snackbar-close__button",color:"mono-b",size:i,style:u,onClick:c,children:t}),a&&e.jsx("div",{className:"es-snackbar-close__progress"})]})},E=s=>s.globals.locale==="en"?"Message":"Сообщение",F=s=>s.globals.locale==="en"?"Cancel":"Отменить",ne={tags:["autodocs"],component:b,parameters:{references:["Snackbar","SnackbarClose"]},argTypes:{heading:{control:{type:"text"}},message:{control:{type:"text"}},size:{control:"radio",options:["s","m","l","xl"]},icon:{table:{disable:!0}},progress:{table:{disable:!0}},colorMapping:{table:{disable:!0}},action:{table:{disable:!0}}},args:{}},l={render:(s,n)=>e.jsx(b,{...s,action:e.jsxs(e.Fragment,{children:[e.jsx(g,{color:"mono-b",size:s.size==="s"?"300":"400",variant:"text",children:F(n)}),e.jsx(D,{icon:s.size==="s"?e.jsx(x,{container:!0,containerSize:"20px"}):void 0,progress:!!s.autoHideDuration,size:s.size==="s"?"300":void 0})]}),message:s.message||E(n)})},m={render:(s,n)=>e.jsx(b,{...s,action:e.jsxs(e.Fragment,{children:[e.jsx(g,{color:"mono-b",size:s.size==="s"?"300":"400",variant:"text",children:F(n)}),e.jsx(D,{icon:s.size==="s"?e.jsx(x,{container:!0,containerSize:"20px"}):void 0,size:s.size==="s"?"300":void 0})]}),message:s.message||E(n),progress:!!s.autoHideDuration})},re=["Demo","ProgressOnContainer"];var C,h,S;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: (args, context) => {
    return (
      <Snackbar
        {...args}
        action={
          <>
            <Button color="mono-b" size={args.size === 's' ? '300' : '400'} variant="text">
              {getCancelText(context)}
            </Button>
            <SnackbarClose
              icon={args.size === 's' ? <IconCloseLineW350 container containerSize="20px" /> : undefined}
              progress={!!args.autoHideDuration}
              size={args.size === 's' ? '300' : undefined}
            />
          </>
        }
        message={args.message || getMessage(context)}
      />
    );
  },
}`,...(S=(h=l.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var _,y,I;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: (args, context) => {
    return (
      <Snackbar
        {...args}
        action={
          <>
            <Button color="mono-b" size={args.size === 's' ? '300' : '400'} variant="text">
              {getCancelText(context)}
            </Button>
            <SnackbarClose
              icon={args.size === 's' ? <IconCloseLineW350 container containerSize="20px" /> : undefined}
              size={args.size === 's' ? '300' : undefined}
            />
          </>
        }
        message={args.message || getMessage(context)}
        progress={!!args.autoHideDuration}
      />
    );
  },
}`,...(I=(y=m.parameters)==null?void 0:y.docs)==null?void 0:I.source}}};export{l as Demo,m as ProgressOnContainer,re as __namedExportsOrder,ne as default};
