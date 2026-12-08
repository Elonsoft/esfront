import{j as n}from"./iframe-DthC5g-h.js";import{c as l}from"./clsx.m-CH7BE6MN.js";import{u as y}from"./useDefaultProps-BxTatoMT.js";import{B as _}from"./ButtonBase-B1-ZjFr3.js";import{I as r}from"./IconInformationFillW200-B6kkzCUL.js";import"./preload-helper-Dp1pzeXC.js";import"./useForkRef-B76vKR34.js";import"./SvgIcon-KcH3cGNf.js";const o=({ref:e,...x})=>{const{children:g,className:I,clickable:t=!1,color:u="primary",variant:s="overline",startIcon:c,endIcon:i,...f}=y({props:x,name:"ESTag"}),j=t?"button":"div";return n.jsxs(_,{ref:e,className:l(I,"es-tag",`es-tag--color--${u}`,`es-tag--variant--${s}`,t&&"es-tag--clickable"),component:j,...f,children:[!!c&&n.jsx("span",{className:"es-tag__icon es-tag__start-icon",children:c}),n.jsx("span",{className:l("es-tag__children",s),children:g}),!!i&&n.jsx("span",{className:"es-tag__icon es-tag__end-icon",children:i})]})},W={tags:["autodocs"],component:o,parameters:{references:["Tag"]},argTypes:{component:{table:{disable:!0}},startIcon:{table:{disable:!0}},endIcon:{table:{disable:!0}},children:{control:{type:"text"}},variant:{options:["overline","caption"],control:{type:"select"}},color:{options:["success","warning","error","info","secondary","primary","monoA","monoB"],control:{type:"select"}}},args:{children:"Tag",color:"primary",variant:"overline"}},a={render:e=>n.jsxs("div",{style:{display:"flex",gap:"16px"},children:[n.jsx(o,{endIcon:n.jsx(r,{container:!0,containerSize:"16px"}),startIcon:n.jsx(r,{container:!0,containerSize:"16px"}),...e}),n.jsx(o,{endIcon:n.jsx(r,{container:!0,containerSize:"16px"}),...e}),n.jsx(o,{startIcon:n.jsx(r,{container:!0,containerSize:"16px"}),...e}),n.jsx(o,{...e})]})},B=["Demo"];var p,m,d;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args) => {
    return (
      <div style={{ display: 'flex', gap: '16px' }}>
        <Tag
          endIcon={<IconInformationFillW200 container containerSize="16px" />}
          startIcon={<IconInformationFillW200 container containerSize="16px" />}
          {...args}
        />
        <Tag endIcon={<IconInformationFillW200 container containerSize="16px" />} {...args} />
        <Tag startIcon={<IconInformationFillW200 container containerSize="16px" />} {...args} />
        <Tag {...args} />
      </div>
    );
  },
}`,...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{a as Demo,B as __namedExportsOrder,W as default};
