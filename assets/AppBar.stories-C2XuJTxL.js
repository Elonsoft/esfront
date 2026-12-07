import{r as n,j as e}from"./iframe-BXfFBSsg.js";import{c as N}from"./clsx.m-CH7BE6MN.js";import{u as z}from"./useDefaultProps-BU5bs4XQ.js";import{u as H}from"./useForkRef-264y7rVk.js";import{u as w}from"./useStuckSentinel-BgMHH1bJ.js";import{u as f}from"./useResizeObserver-BN3SD19E.js";import{u as E}from"./useIntersectionObserver-CLZptQFt.js";import{B as g}from"./Button-gmEqCd2C.js";import{I as W}from"./IconArrowLeftLineW500-CYBXcQ3D.js";import{I as C}from"./IconCheckLineW500-BM0WHhtu.js";import"./preload-helper-Dp1pzeXC.js";import"./ButtonBase-BuIFCeeh.js";import"./SvgIcon-C5ShdeSA.js";const b=({ref:a,...i})=>{const{className:l,style:c,children:r,startAdornment:s,endAdornment:d,prominent:p}=z({props:i,name:"ESAppBar"}),u=n.useRef(null),m=n.useRef(null),v=H(u,a),[y,B]=n.useState(0),[S,_]=n.useState(0),[R,I]=n.useState(!1),{stuck:k,sentinel:L}=w();return f(u,t=>{B(t[0].target.clientHeight)}),f(m,t=>{const h=t[0].target;_(h.clientHeight-(parseFloat(window.getComputedStyle(h).paddingBottom)||0))}),E(m,t=>{I(t[0].intersectionRatio<1)},{threshold:[1],rootMargin:`${S-y}px 0px 0px`}),e.jsxs(e.Fragment,{children:[L,e.jsxs("div",{ref:v,className:N(l,"es-app-bar",k&&"es-app-bar--stuck","h6"),style:c,children:[s&&e.jsx("div",{className:"es-app-bar__adornment",children:s}),e.jsx("div",{className:"es-app-bar__title",children:!p||R?r:" "}),d&&e.jsx("div",{className:"es-app-bar__adornment",children:d})]}),!!p&&e.jsx("div",{ref:m,"aria-hidden":!0,className:"es-app-bar__title-prominent h3",children:r})]})},U={tags:["autodocs"],component:b,parameters:{references:["AppBar"]},argTypes:{children:{control:{type:"text"}},startAdornment:{control:{type:"boolean"}},endAdornment:{control:{type:"boolean"}}},args:{startAdornment:!0,endAdornment:!0}},o={render:({startAdornment:a,endAdornment:i,children:l,...c},r)=>{const s=r.globals.locale||"en";return e.jsxs("div",{style:{margin:"-1rem"},children:[e.jsx(b,{...c,endAdornment:i?e.jsx(g,{color:"tertiary",size:"500",children:e.jsx(C,{})}):null,startAdornment:a?e.jsx(g,{color:"tertiary",size:"500",children:e.jsx(W,{})}):null,children:l||(s==="en"?"Schedule":"Расписание")}),e.jsx("div",{style:{height:"150vh"}})]})}},X=["Demo"];var x,A,j;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: ({ startAdornment, endAdornment, children, ...args }, context) => {
    const locale = (context.globals.locale || 'en') as 'en' | 'ru';

    return (
      <div style={{ margin: '-1rem' }}>
        <AppBar
          {...args}
          endAdornment={
            endAdornment ? (
              <Button color="tertiary" size="500">
                <IconCheckLineW500 />
              </Button>
            ) : null
          }
          startAdornment={
            startAdornment ? (
              <Button color="tertiary" size="500">
                <IconArrowLeftLineW500 />
              </Button>
            ) : null
          }
        >
          {children || (locale === 'en' ? 'Schedule' : 'Расписание')}
        </AppBar>
        <div style={{ height: '150vh' }} />
      </div>
    );
  },
}`,...(j=(A=o.parameters)==null?void 0:A.docs)==null?void 0:j.source}}};export{o as Demo,X as __namedExportsOrder,U as default};
