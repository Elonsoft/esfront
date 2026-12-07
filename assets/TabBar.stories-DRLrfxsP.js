import{j as e,r as T}from"./iframe-BXfFBSsg.js";import{c as g}from"./clsx.m-CH7BE6MN.js";import{u as h}from"./useDefaultProps-BU5bs4XQ.js";import{B as C}from"./Button-gmEqCd2C.js";import{I as o}from"./IconAtLineW500-BFuszdRY.js";import"./preload-helper-Dp1pzeXC.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";import"./SvgIcon-C5ShdeSA.js";const b=({ref:l,...c})=>{const{children:s,className:n,style:a}=h({props:c,name:"ESTabBar"});return e.jsx("div",{ref:l,className:g(n,"es-tab-bar"),style:a,children:s})},r=({ref:l,...c})=>{const{className:s,icon:n,label:a,selected:t,color:W,...k}=h({props:c,name:"ESTabBarItem"});return e.jsxs(C,{ref:l,className:g(s,"es-tab-bar-item",t&&"es-tab-bar-item--selected"),color:"tertiary",...k,children:[!!n&&e.jsx("span",{className:"es-tab-bar-item__icon",children:n}),!!a&&e.jsx("span",{className:"es-tab-bar-item__label micro",children:a})]})},M={tags:["autodocs"],component:b,parameters:{references:["TabBar","TabBarItem"]}},d={render:function(c,{globals:{locale:s}}){const[n,a]=T.useState(0),t=s==="en"?"Menu":"Меню";return e.jsxs(b,{style:{position:"fixed",bottom:0,left:0,right:0,zIndex:1},children:[e.jsx(r,{"aria-label":t,icon:e.jsx(o,{}),selected:n===0,onClick:()=>a(0)}),e.jsx(r,{"aria-label":t,icon:e.jsx(o,{}),selected:n===1,onClick:()=>a(1)}),e.jsx(r,{"aria-label":t,icon:e.jsx(o,{}),selected:n===2,onClick:()=>a(2)})]})}},i={render:function(c,{globals:{locale:s}}){const[n,a]=T.useState(0),t=s==="en"?"Menu":"Меню";return e.jsxs(b,{style:{position:"fixed",bottom:0,left:0,right:0,zIndex:1},children:[e.jsx(r,{icon:e.jsx(o,{}),label:t,selected:n===0,onClick:()=>a(0)}),e.jsx(r,{icon:e.jsx(o,{}),label:t,selected:n===1,onClick:()=>a(1)}),e.jsx(r,{icon:e.jsx(o,{}),label:t,selected:n===2,onClick:()=>a(2)})]})}},D=["Demo","WithLabels"];var m,x,p;d.parameters={...d.parameters,docs:{...(m=d.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: function Render(_args, { globals: { locale } }) {
    const [index, setIndex] = useState(0);
    const label = locale === 'en' ? 'Menu' : 'Меню';

    return (
      <TabBar
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1,
        }}
      >
        <TabBarItem aria-label={label} icon={<IconAtLineW500 />} selected={index === 0} onClick={() => setIndex(0)} />
        <TabBarItem aria-label={label} icon={<IconAtLineW500 />} selected={index === 1} onClick={() => setIndex(1)} />
        <TabBarItem aria-label={label} icon={<IconAtLineW500 />} selected={index === 2} onClick={() => setIndex(2)} />
      </TabBar>
    );
  },
}`,...(p=(x=d.parameters)==null?void 0:x.docs)==null?void 0:p.source}}};var u,I,f,j,B;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: function Render(_args, { globals: { locale } }) {
    const [index, setIndex] = useState(0);
    const label = locale === 'en' ? 'Menu' : 'Меню';

    return (
      <TabBar
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1,
        }}
      >
        <TabBarItem icon={<IconAtLineW500 />} label={label} selected={index === 0} onClick={() => setIndex(0)} />
        <TabBarItem icon={<IconAtLineW500 />} label={label} selected={index === 1} onClick={() => setIndex(1)} />
        <TabBarItem icon={<IconAtLineW500 />} label={label} selected={index === 2} onClick={() => setIndex(2)} />
      </TabBar>
    );
  },
}`,...(f=(I=i.parameters)==null?void 0:I.docs)==null?void 0:f.source},description:{story:"We can use `label` prop to add labels to `TabBarItem`.",...(B=(j=i.parameters)==null?void 0:j.docs)==null?void 0:B.description}}};export{d as Demo,i as WithLabels,D as __namedExportsOrder,M as default};
