import{j as o}from"./iframe-BXfFBSsg.js";import{I as e}from"./IconChevronDownLineW400-BVa09MvQ.js";import{L as p}from"./LoadingButton-C_PhRUlf.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-C5ShdeSA.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useId-BQg86HGZ.js";import"./SpinnerFadingDots-CXPOWQD9.js";import"./Button-gmEqCd2C.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";const j={tags:["autodocs"],title:"LoadingButton",parameters:{references:["LoadingButton"]},argTypes:{variant:{options:["text","outlined","contained"],control:{type:"select"}},color:{options:["inherit","primary","secondary","tertiary","error","success","monoA","monoB","white","black"],control:{type:"select"}},size:{options:["100","200","300","400","500","600","700","800","900","1000"],control:{type:"select"}},disabled:{control:{type:"boolean"}},loading:{control:{type:"boolean"}}}},t={render:(n,a)=>{const c=n.size==="100"?o.jsx(e,{size:"12px"}):n.size==="200"?o.jsx(e,{size:"16px"}):n.size==="300"?o.jsx(e,{size:"20px"}):o.jsx(e,{});return o.jsx(p,{color:"primary",...n,endIcon:c,children:a.globals.locale==="en"?"Button":"Кнопка"})}},D=["Demo"];var r,s,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: (args, context) => {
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

    return (
      <LoadingButton color="primary" {...args} endIcon={icon}>
        {context.globals.locale === 'en' ? 'Button' : 'Кнопка'}
      </LoadingButton>
    );
  },
}`,...(i=(s=t.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};export{t as Demo,D as __namedExportsOrder,j as default};
