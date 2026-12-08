import{j as o}from"./iframe-DthC5g-h.js";import{I as e}from"./IconChevronDownLineW400-DRsV-rsJ.js";import{L as p}from"./LoadingButton-BCQun1dh.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-KcH3cGNf.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./SpinnerFadingDots-Cv3msncT.js";import"./Button-Bu6tCX1d.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";const j={tags:["autodocs"],title:"LoadingButton",parameters:{references:["LoadingButton"]},argTypes:{variant:{options:["text","outlined","contained"],control:{type:"select"}},color:{options:["inherit","primary","secondary","tertiary","error","success","monoA","monoB","white","black"],control:{type:"select"}},size:{options:["100","200","300","400","500","600","700","800","900","1000"],control:{type:"select"}},disabled:{control:{type:"boolean"}},loading:{control:{type:"boolean"}}}},t={render:(n,a)=>{const c=n.size==="100"?o.jsx(e,{size:"12px"}):n.size==="200"?o.jsx(e,{size:"16px"}):n.size==="300"?o.jsx(e,{size:"20px"}):o.jsx(e,{});return o.jsx(p,{color:"primary",...n,endIcon:c,children:a.globals.locale==="en"?"Button":"Кнопка"})}},D=["Demo"];var r,s,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
