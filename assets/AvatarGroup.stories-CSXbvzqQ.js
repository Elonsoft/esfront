import{j as r,R as T}from"./iframe-BXfFBSsg.js";import{c as C}from"./clsx.m-CH7BE6MN.js";import{u as E}from"./useDefaultProps-BU5bs4XQ.js";import{T as p}from"./Tooltip-BMu_etZZ.js";import{A as o}from"./Avatar-CUWfcKuM.js";import{B as y}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./useForkRef-264y7rVk.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./createTransition-C7Sbtojb.js";import"./useTimeout-te0NJI4k.js";import"./useControlled-BAPC8uO3.js";import"./useId-BQg86HGZ.js";import"./useEvent-0qKo0JAo.js";import"./SvgIcon-C5ShdeSA.js";import"./ButtonBase-BuIFCeeh.js";const G=(a,h,s,i)=>{const c=s>=0?0:Math.abs(s);return h==="ltr"?`${a+c+i}px`:`${a-c-i}px`},k=a=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${a} ${a}'%3E%3Ccircle cx='${a/2}' cy='${a/2}' r='${a/2}' fill='black' /%3E%3C/svg%3E"), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${a} ${a}'%3E%3Ccircle cx='${a/2}' cy='${a/2}' fill='white' r='${a/2}'/%3E%3C/svg%3E")`,m=({ref:a,...h})=>{const{className:s,style:i,children:c,direction:v="rtl",spacing:u=-6,cutoutWidth:n=2,size:t=32}=E({props:h,name:"ESAvatarGroup"});return r.jsx("div",{ref:a,className:C("es-avatar-group",`es-avatar-group--direction--${v}`,s),style:{...i,"--es-avatar-group-size":`${t}px`,"--es-avatar-group-spacing":`${u}px`,"--es-avatar-group-mask-image":k(t),"--es-avatar-group-mask-position":`${G(t,v,u,n)}, center`,"--es-avatar-group-mask-size":`${n===0?t:t+n*2}px, ${t}px`,"--es-avatar-group-mask-size-firefox":`${+t+n*2}px, ${+t+.5}px`,"--es-avatar-group-mask-size-safari":`${+t+n*2}px, ${+t}px`},children:T.Children.map(c,(A,f)=>r.jsx("div",{className:"es-avatar-group__avatar",children:A},f))})},aa={tags:["autodocs"],component:m,parameters:{references:["AvatarGroup"]}},l={render:a=>r.jsxs(m,{cutoutWidth:a.cutoutWidth,direction:a.direction,size:a.size,spacing:a.spacing,children:[r.jsx(o,{alt:"John Sharp",src:"./avatar/1.png"}),r.jsx(o,{alt:"John Sharp",src:"./avatar/2.png"}),r.jsx(o,{alt:"John Sharp",src:"./avatar/3.png"}),r.jsx(o,{alt:"John Sharp",src:"./avatar/4.png"}),r.jsx(o,{alt:"John Sharp",src:"./avatar/5.png"})]})},e={render:()=>r.jsxs(m,{cutoutWidth:5,size:56,spacing:-20,children:[r.jsx(p,{arrow:!0,placement:"top",title:"John Sharp",children:r.jsx(o,{alt:"John Sharp",src:"./avatar/1.png"})}),r.jsx(p,{arrow:!0,placement:"top",title:"Sharp John",children:r.jsx(o,{alt:"Sharp John",src:"./avatar/2.png"})}),r.jsx(p,{arrow:!0,placement:"top",title:"John Sharp",children:r.jsx(o,{alt:"John Sharp",src:"./avatar/3.png"})}),r.jsx(p,{arrow:!0,placement:"top",title:"Sharp John",children:r.jsx(o,{alt:"Sharp John",src:"./avatar/4.png"})}),r.jsx(p,{arrow:!0,placement:"top",title:"John Sharp",children:r.jsx(o,{alt:"John Sharp",src:"./avatar/5.png"})}),r.jsx(y,{color:"tertiary",size:"700",variant:"contained",children:"+5"})]})},ra=["Demo","Children"];var g,d,x;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args) => {
    return (
      <AvatarGroup cutoutWidth={args.cutoutWidth} direction={args.direction} size={args.size} spacing={args.spacing}>
        <Avatar alt="John Sharp" src="./avatar/1.png" />
        <Avatar alt="John Sharp" src="./avatar/2.png" />
        <Avatar alt="John Sharp" src="./avatar/3.png" />
        <Avatar alt="John Sharp" src="./avatar/4.png" />
        <Avatar alt="John Sharp" src="./avatar/5.png" />
      </AvatarGroup>
    );
  },
}`,...(x=(d=l.parameters)==null?void 0:d.docs)==null?void 0:x.source}}};var S,J,j,w,$;e.parameters={...e.parameters,docs:{...(S=e.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => {
    return (
      <AvatarGroup cutoutWidth={5} size={56} spacing={-20}>
        <Tooltip arrow placement="top" title="John Sharp">
          <Avatar alt="John Sharp" src="./avatar/1.png" />
        </Tooltip>
        <Tooltip arrow placement="top" title="Sharp John">
          <Avatar alt="Sharp John" src="./avatar/2.png" />
        </Tooltip>
        <Tooltip arrow placement="top" title="John Sharp">
          <Avatar alt="John Sharp" src="./avatar/3.png" />
        </Tooltip>
        <Tooltip arrow placement="top" title="Sharp John">
          <Avatar alt="Sharp John" src="./avatar/4.png" />
        </Tooltip>
        <Tooltip arrow placement="top" title="John Sharp">
          <Avatar alt="John Sharp" src="./avatar/5.png" />
        </Tooltip>
        <Button color="tertiary" size="700" variant="contained">
          +5
        </Button>
      </AvatarGroup>
    );
  },
}`,...(j=(J=e.parameters)==null?void 0:J.docs)==null?void 0:j.source},description:{story:"We can use `AvatarGroup` not only with the `Avatar` component.",...($=(w=e.parameters)==null?void 0:w.docs)==null?void 0:$.description}}};export{e as Children,l as Demo,ra as __namedExportsOrder,aa as default};
