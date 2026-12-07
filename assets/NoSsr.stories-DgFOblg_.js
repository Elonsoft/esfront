import{r as n,j as a}from"./iframe-BXfFBSsg.js";import{u as m}from"./useDefaultProps-BU5bs4XQ.js";import{u as p}from"./useEnhancedEffect-DLmxJHaR.js";import"./preload-helper-Dp1pzeXC.js";const u=r=>{const{children:t,defer:e=!1,fallback:i=null}=m({props:r,name:"ESNoSsr"}),[f,o]=n.useState(!1);return p(()=>{e||o(!0)},[e]),n.useEffect(()=>{e&&o(!0)},[e]),f?t:i},b=r=>r.globals.locale==="ru"?"Содержимое с сервера":"Content from the server",x=r=>r.globals.locale==="ru"?"Содержимое из браузера":"Content from the browser",v={tags:["autodocs"],component:u,parameters:{references:["NoSsr"]},argTypes:{children:{table:{disable:!0}},fallback:{table:{disable:!0}}},args:{defer:!1}},s={render:function(t,e){return a.jsx(u,{...t,fallback:a.jsx("div",{className:"body100",children:b(e)}),children:a.jsx("div",{className:"body100",children:x(e)})})}},E=["Demo"];var l,c,d;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: function Render(args, context) {
    return (
      <NoSsr {...args} fallback={<div className="body100">{getFallbackText(context)}</div>}>
        <div className="body100">{getChildrenText(context)}</div>
      </NoSsr>
    );
  },
}`,...(d=(c=s.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{s as Demo,E as __namedExportsOrder,v as default};
