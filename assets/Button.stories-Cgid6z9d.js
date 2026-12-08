import{j as o}from"./iframe-DthC5g-h.js";import{B as t}from"./Button-Bu6tCX1d.js";import{I as e}from"./IconChevronDownLineW400-DRsV-rsJ.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";import"./SvgIcon-KcH3cGNf.js";const P=s=>s.globals.locale==="en"?"Button":"Кнопка",z={tags:["autodocs"],component:t,parameters:{references:["Button","ButtonBase","TouchRipple"]},argTypes:{variant:{control:{type:"select"}},color:{control:{type:"select"}},size:{control:{type:"select"}},rounded:{control:{type:"boolean"}},disabled:{control:{type:"boolean"}},disableTouchRipple:{control:{type:"boolean"}},startIcon:{table:{disable:!0}},endIcon:{table:{disable:!0}},fullWidth:{table:{disable:!0}},TouchRippleProps:{table:{disable:!0}},TouchRipplePropsCenter:{table:{category:"TouchRippleProps"},name:"center",control:{type:"boolean"}},TouchRipplePropsPressGrowDuration:{table:{category:"TouchRippleProps"},name:"pressGrowDuration",control:{type:"number"}},TouchRipplePropsMinimumPressDuration:{table:{category:"TouchRippleProps"},name:"minimumPressDuration",control:{type:"number"}}},args:{variant:"contained",color:"tertiary",TouchRipplePropsPressGrowDuration:800,TouchRipplePropsMinimumPressDuration:150}},r={render:({TouchRipplePropsCenter:s,TouchRipplePropsPressGrowDuration:m,TouchRipplePropsMinimumPressDuration:d,...n},x)=>{const c=P(x),p=n.size==="100"?o.jsx(e,{size:"12px"}):n.size==="200"?o.jsx(e,{size:"16px"}):n.size==="300"?o.jsx(e,{size:"20px"}):o.jsx(e,{}),h=n.color==="mono-b"||n.color==="white"?"var(--es-mono-a-a800)":void 0,i={...n,TouchRippleProps:{center:s,pressGrowDuration:m,minimumPressDuration:d}};return o.jsxs("div",{style:{display:"grid",gap:"16px",gridAutoFlow:"column",justifyContent:"flex-start",marginBottom:"16px",padding:"10px 0px 10px 10px",backgroundColor:h},children:[o.jsx(t,{...i,children:c}),o.jsx(t,{...i,endIcon:p,startIcon:p,children:c}),o.jsx(t,{...i,children:p})]})}},C=["Demo"];var a,l,u;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (
    { TouchRipplePropsCenter, TouchRipplePropsPressGrowDuration, TouchRipplePropsMinimumPressDuration, ...args },
    context
  ) => {
    const text = getText(context);
    const icon =
      args.size === '100' ? (
        <IconChevronDownLineW400 size="12px" />
      ) : args.size === '200' ? (
        <IconChevronDownLineW400 size="16px" />
      ) : args.size === '300' ? (
        <IconChevronDownLineW400 size="20px" />
      ) : (
        <IconChevronDownLineW400 />
      );

    const backgroundColor = args.color === 'mono-b' || args.color === 'white' ? 'var(--es-mono-a-a800)' : undefined;

    const props = {
      ...args,
      TouchRippleProps: {
        center: TouchRipplePropsCenter,
        pressGrowDuration: TouchRipplePropsPressGrowDuration,
        minimumPressDuration: TouchRipplePropsMinimumPressDuration,
      },
    };

    return (
      <div
        style={{
          display: 'grid',
          gap: '16px',
          gridAutoFlow: 'column',
          justifyContent: 'flex-start',
          marginBottom: '16px',
          padding: '10px 0px 10px 10px',
          backgroundColor,
        }}
      >
        <Button {...props}>{text}</Button>
        <Button {...props} endIcon={icon} startIcon={icon}>
          {text}
        </Button>
        <Button {...props}>{icon}</Button>
      </div>
    );
  },
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};export{r as Demo,C as __namedExportsOrder,z as default};
