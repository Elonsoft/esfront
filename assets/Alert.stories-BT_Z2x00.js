import{j as e}from"./iframe-DthC5g-h.js";import{c as a}from"./clsx.m-CH7BE6MN.js";import{u as p}from"./useDefaultProps-BxTatoMT.js";import{I as k,a as h}from"./IconInformation2FillW500-BB4Qztm7.js";import{I as N,a as T}from"./IconErrorFillW500-CfAWKaKQ.js";import{B as u}from"./Button-Bu6tCX1d.js";import{I as _}from"./IconCloseLineW500-CwL_Ad8k.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-KcH3cGNf.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";const B={success:e.jsx(T,{}),warning:e.jsx(h,{}),error:e.jsx(N,{}),info:e.jsx(k,{})},f=({ref:t,...n})=>{const{className:o,children:r,style:s,icon:l,variant:m="standard",severity:i="success",action:d,actions:j,color:v,breakpoint:x="0",breakpointContent:y="0",iconMapping:C=B}=p({props:n,name:"ESAlert"});return e.jsxs("div",{ref:t,className:a(o,"es-alert",`es-alert--${m}--${v||i}`,x&&`es-alert--breakpoint--${x}`),style:s,children:[l!==!1&&e.jsx("div",{className:"es-alert__icon",children:l||C[i]}),e.jsxs("div",{className:a("es-alert__content",y&&`es-alert__content--breakpoint--${y}`),children:[e.jsx("div",{className:"es-alert__message body100",children:r}),j]}),!!d&&e.jsx("div",{className:"es-alert__action",children:d})]})},I=({ref:t,...n})=>{const{className:o,children:r,style:s}=p({props:n,name:"ESAlertActions"});return e.jsx("div",{ref:t,className:a(o,"es-alert-actions"),style:s,children:r})},E=({ref:t,...n})=>{const{className:o,style:r,label:s,icon:l=e.jsx(_,{container:!0,containerSize:"20px"}),onClick:m}=p({props:n,name:"ESAlertClose"}),i=l;return e.jsx(u,{ref:t,"aria-label":s,className:a(o,"es-alert-close"),color:"tertiary",size:"300",style:r,onClick:m,children:i})},z=({ref:t,...n})=>{const{className:o,children:r,style:s}=p({props:n,name:"ESAlertTitle"});return e.jsx("div",{ref:t,className:a(o,"es-alert-title","body100-w50"),style:s,children:r})},S=t=>t.globals.locale==="en"?"This is an alert":"Это предупреждение",W=t=>t.globals.locale==="en"?"Button":"Кнопка",w=t=>t.globals.locale==="en"?"Cancel":"Отмена",J={tags:["autodocs"],component:f,parameters:{references:["Alert","AlertActions","AlertClose","AlertTitle"]},argTypes:{color:{options:["success","warning","error","info","monoA"],control:{type:"select"}},severity:{options:["success","warning","error","info"],control:{type:"select"}},variant:{table:{disable:!0}},icon:{control:{type:"boolean"}},title:{control:{type:"text"}},text:{control:{type:"text"}},action:{control:{type:"boolean"}},actions:{control:{type:"boolean"}},breakpoint:{options:[null,"0","sm","lg"],control:{type:"select"}},breakpointContent:{options:[null,"0","sm","lg"],control:{type:"select"}}},args:{icon:!0,action:!1,actions:!1}},c={render:(t,n)=>e.jsxs(f,{action:t.action?e.jsx(E,{}):null,actions:!!t.actions&&e.jsxs(I,{children:[e.jsx(u,{className:"mr-8",color:"tertiary",size:"400",variant:"contained",children:W(n)}),e.jsx(u,{color:"tertiary",size:"400",variant:"text",children:w(n)})]}),breakpoint:t.breakpoint,breakpointContent:t.breakpointContent,color:t.color,icon:t.icon?void 0:!1,severity:t.severity,children:[!!t.title&&e.jsx(z,{children:t.title}),t.text||S(n)]})},K=["Demo"];var b,A,g;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: (args, context) => {
    return (
      <Alert
        action={args.action ? <AlertClose /> : null}
        actions={
          !!args.actions && (
            <AlertActions>
              <Button className="mr-8" color="tertiary" size="400" variant="contained">
                {getButtonText(context)}
              </Button>
              <Button color="tertiary" size="400" variant="text">
                {getCancelButtonText(context)}
              </Button>
            </AlertActions>
          )
        }
        breakpoint={args.breakpoint}
        breakpointContent={args.breakpointContent}
        color={args.color}
        icon={args.icon ? undefined : false}
        severity={args.severity}
      >
        {!!args.title && <AlertTitle>{args.title}</AlertTitle>}
        {args.text || getText(context)}
      </Alert>
    );
  },
}`,...(g=(A=c.parameters)==null?void 0:A.docs)==null?void 0:g.source}}};export{c as Demo,K as __namedExportsOrder,J as default};
