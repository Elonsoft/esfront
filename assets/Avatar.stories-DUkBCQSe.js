import{j as r}from"./iframe-BXfFBSsg.js";import{A as n}from"./Avatar-CUWfcKuM.js";import{I as l}from"./IconAccountRoundedFillW500Lc-BuLtPPXy.js";import{I as d}from"./IconAccountFillW500Lc-46mb_jb0.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./SvgIcon-C5ShdeSA.js";const j={tags:["autodocs"],component:n,parameters:{references:["Avatar"]},argTypes:{children:{control:{type:"text"}},variant:{control:{type:"select"}}},args:{src:"./avatar/6.png",size:40,variant:"square",outlined:!1}},a={args:{children:"НФ",outlined:!0},render:({children:t,src:i,...e})=>r.jsxs("div",{className:"flex flex-col gap-12",children:[r.jsx(n,{src:i,...e,children:t}),r.jsx(n,{...e,children:t}),r.jsx(n,{...e,children:e.variant==="circle"?r.jsx(l,{}):r.jsx(d,{})})]})},h=["Demo"];var c,o,s;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    children: 'НФ',
    outlined: true,
  },
  render: ({ children, src, ...args }) => {
    return (
      <div className="flex flex-col gap-12">
        <Avatar src={src} {...args}>
          {children}
        </Avatar>
        <Avatar {...args}>{children}</Avatar>
        <Avatar {...args}>
          {args.variant === 'circle' ? <IconAccountRoundedFillW500Lc /> : <IconAccountFillW500Lc />}
        </Avatar>
      </div>
    );
  },
}`,...(s=(o=a.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};export{a as Demo,h as __namedExportsOrder,j as default};
