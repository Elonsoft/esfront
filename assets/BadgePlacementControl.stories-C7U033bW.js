import{j as r}from"./iframe-DthC5g-h.js";import{c as C}from"./clsx.m-CH7BE6MN.js";import{u as P}from"./useDefaultProps-BxTatoMT.js";import{A as v}from"./Avatar-BxwCVh_5.js";import{B as y}from"./Badge-fz10Mz3v.js";import"./preload-helper-Dp1pzeXC.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";const A=(e,c)=>{const[a,t]=c;switch(e){case"top-right":return`translate(calc(35% + ${a}px), calc(-35% + ${t}px))`;case"top-left":return`translate(calc(-35% + ${a}px), calc(-35% + ${t}px))`;case"bottom-right":return`translate(calc(35% + ${a}px), calc(35% + ${t}px))`;case"bottom-left":return`translate(calc(-35% + ${a}px), calc(35% + ${t}px))`;default:return"translate(35%, -35%)"}},o=({ref:e,...c})=>{const{badge:a,children:t,className:h,style:b,overlap:$="rectangular",placement:l="top-right",offset:j=[0,0]}=P({props:c,name:"ESBadgePlacementControl"}),B=A(l,j);return r.jsxs("span",{ref:e,className:C(h,"es-badge-placement-control",`es-badge-placement-control--overlap--${$}`,`es-badge-placement-control--placement--${l}`),style:b,children:[r.jsx("span",{className:"es-badge-placement-control__wrapper",style:{transform:B},children:a}),t]})},z={tags:["autodocs"],component:o,parameters:{references:["BadgePlacementControl"]},argTypes:{badge:{table:{disable:!0}},children:{table:{disable:!0}},placement:{control:{type:"select"}},overlap:{control:{type:"select"}}},args:{badge:r.jsx(y,{color:"primary",size:"600",children:"1"}),offset:[0,0]}},n={render:e=>r.jsx(o,{...e,children:r.jsx(v,{outlined:!1,src:"./avatar/6.png",variant:"square"})})},s={render:e=>r.jsx(o,{...e,overlap:"circular",children:r.jsx(v,{outlined:!1,src:"./avatar/6.png",variant:"circle"})})},O=["Demo","Circular"];var p,m,i;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args) => {
    return (
      <BadgePlacementControl {...args}>
        <Avatar outlined={false} src="./avatar/6.png" variant="square" />
      </BadgePlacementControl>
    );
  },
}`,...(i=(m=n.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};var d,u,g,f,x;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args) => {
    return (
      <BadgePlacementControl {...args} overlap="circular">
        <Avatar outlined={false} src="./avatar/6.png" variant="circle" />
      </BadgePlacementControl>
    );
  },
}`,...(g=(u=s.parameters)==null?void 0:u.docs)==null?void 0:g.source},description:{story:'The prop overlap="circular" can be used to align the badge for children with circular shape.',...(x=(f=s.parameters)==null?void 0:f.docs)==null?void 0:x.description}}};export{s as Circular,n as Demo,O as __namedExportsOrder,z as default};
