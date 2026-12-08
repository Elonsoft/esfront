import{j as o}from"./iframe-DthC5g-h.js";import{c}from"./clsx.m-CH7BE6MN.js";import{u as l}from"./useDefaultProps-BxTatoMT.js";import{I as f,a as k}from"./IconInformation2FillW500-BB4Qztm7.js";import{I as _,a as T}from"./IconErrorFillW500-CfAWKaKQ.js";import{B as i}from"./Button-Bu6tCX1d.js";import{I}from"./IconCloseLineW600-ct36_F9L.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-KcH3cGNf.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";const N={success:o.jsx(T,{}),warning:o.jsx(k,{}),error:o.jsx(_,{}),info:o.jsx(f,{})},y=({ref:n,...e})=>{const{children:t,className:r,style:a,icon:m,variant:B="colored",severity:d="success",breakpoint:p,action:b,actions:g,color:h,iconMapping:j=N}=l({props:e,name:"ESBanner"});return o.jsx("div",{ref:n,className:c("es-banner",`es-banner--color--${h||d}`,`es-banner--variant--${B}`,r),style:a,children:o.jsxs("div",{className:"es-banner__wrapper",children:[m!==!1&&o.jsx("div",{className:"es-banner__icon",children:m||j[d]}),o.jsxs("div",{className:c("es-banner__content",p&&`es-banner__content--breakpoint--${p}`),children:[o.jsx("div",{className:"es-banner__message body100",children:t}),g]}),!!b&&o.jsx("div",{className:"es-banner__action",children:b})]})})},C=({ref:n,...e})=>{const{className:t,style:r,children:a}=l({props:e,name:"ESBannerActions"});return o.jsx("div",{ref:n,className:c("es-banner-actions",t),style:r,children:a})},z=({ref:n,...e})=>{const{className:t,style:r,children:a}=l({props:e,name:"ESBannerTitle"});return o.jsx("div",{ref:n,className:c("es-banner-title","body100-w50",t),style:r,children:a})},A=n=>n.globals.locale==="en"?"This is banner":"Это баннер",E=n=>n.globals.locale==="en"?"Button":"Кнопка",W=n=>n.globals.locale==="en"?"Cancel":"Отмена",G={tags:["autodocs"],component:y,parameters:{references:["Banner","BannerActions","BannerTitle"]},argTypes:{children:{table:{disable:!0}},color:{control:{type:"select"}},severity:{control:{type:"select"}},variant:{control:{type:"select"}},icon:{control:{type:"boolean"}},title:{control:{type:"text"}},text:{control:{type:"text"}},breakpoint:{control:{type:"text"}},action:{control:{type:"boolean"}},actions:{control:{type:"boolean"}}},args:{icon:!0,action:!1,actions:!1}},s={render:(n,e)=>o.jsx("div",{style:{margin:"-1rem"},children:o.jsxs(y,{action:n.action?o.jsx(i,{color:n.variant==="mono-b"||n.color==="mono-a"?"tertiary":n.color==="secondary"?"black":"mono-b",size:"400",children:o.jsx(I,{style:{color:n.variant==="mono-b"||n.color==="mono-a"?"var(--es-mono-a-a500)":"inherit"}})}):null,actions:n.actions?o.jsxs(C,{children:[o.jsx(i,{color:n.variant==="mono-b"||n.color==="mono-a"?"tertiary":n.color==="secondary"?"black":"mono-b",size:"400",style:{marginRight:"8px"},variant:"contained",children:E(e)}),o.jsx(i,{color:n.variant==="mono-b"||n.color==="mono-a"?"tertiary":n.color==="secondary"?"black":"mono-b",size:"400",variant:"text",children:W(e)})]}):null,breakpoint:n.breakpoint,color:n.color,icon:n.icon?void 0:!1,severity:n.severity,variant:n.variant,children:[!!n.title&&o.jsx(z,{children:n.title}),n.text||A(e)]})})},H=["Demo"];var x,u,v;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: (args, context) => {
    return (
      <div style={{ margin: '-1rem' }}>
        <Banner
          action={
            args.action ? (
              <Button
                color={
                  args.variant === 'mono-b' || args.color === 'mono-a'
                    ? 'tertiary'
                    : args.color === 'secondary'
                      ? 'black'
                      : 'mono-b'
                }
                size="400"
              >
                <IconCloseLineW600
                  style={{
                    color: args.variant === 'mono-b' || args.color === 'mono-a' ? 'var(--es-mono-a-a500)' : 'inherit',
                  }}
                />
              </Button>
            ) : null
          }
          actions={
            args.actions ? (
              <BannerActions>
                <Button
                  color={
                    args.variant === 'mono-b' || args.color === 'mono-a'
                      ? 'tertiary'
                      : args.color === 'secondary'
                        ? 'black'
                        : 'mono-b'
                  }
                  size="400"
                  style={{ marginRight: '8px' }}
                  variant="contained"
                >
                  {getButtonText(context)}
                </Button>
                <Button
                  color={
                    args.variant === 'mono-b' || args.color === 'mono-a'
                      ? 'tertiary'
                      : args.color === 'secondary'
                        ? 'black'
                        : 'mono-b'
                  }
                  size="400"
                  variant="text"
                >
                  {getCancelButtonText(context)}
                </Button>
              </BannerActions>
            ) : null
          }
          breakpoint={args.breakpoint}
          color={args.color}
          icon={args.icon ? undefined : false}
          severity={args.severity}
          variant={args.variant}
        >
          {!!args.title && <BannerTitle>{args.title}</BannerTitle>}
          {args.text || getText(context)}
        </Banner>
      </div>
    );
  },
}`,...(v=(u=s.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};export{s as Demo,H as __namedExportsOrder,G as default};
