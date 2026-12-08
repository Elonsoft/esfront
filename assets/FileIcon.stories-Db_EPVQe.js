import{j as e}from"./iframe-DthC5g-h.js";import{F as n}from"./FileIcon-CzL882qu.js";import{S as z}from"./SvgIcon-KcH3cGNf.js";import{c as R}from"./clsx.m-CH7BE6MN.js";import{u}from"./useDefaultProps-BxTatoMT.js";import{F as o}from"./FileIconBadge-B3l6yJOy.js";import"./preload-helper-Dp1pzeXC.js";import"./useForkRef-B76vKR34.js";const c=({ref:i,...t})=>e.jsxs(z,{height:t.height,style:{width:t.width,height:t.height,fill:"none",overflow:"visible"},viewBox:"0 0 36 48",width:t.width,...t,children:[e.jsx("path",{d:"M35.5 12V41.5C35.5 44.8137 32.8137 47.5 29.5 47.5H6.5C3.18629 47.5 0.5 44.8137 0.5 41.5V6.5C0.5 3.18629 3.18629 0.5 6.5 0.5H24",stroke:"var(--es-mono-a-a150)",style:{vectorEffect:"non-scaling-stroke"}}),e.jsx("path",{ref:i,clipRule:"evenodd",d:"M24.5 0H24V8.45455C24 10.4126 25.5874 12 27.5455 12L36 12V11.5L24.5 0Z",fill:"var(--es-mono-a-a150)",fillRule:"evenodd"})]}),d=({ref:i,...t})=>{const{className:p,style:w,children:j}=u({props:t,name:"ESFileIconText"});return e.jsx("div",{ref:i,className:R("es-file-icon-text","mini100",p),style:w,children:j})},T={tags:["autodocs"],component:n,parameters:{references:["FileIcon","FileIconBadge","FileIconText"]},argTypes:{textChildren:{description:"Text in text component.",name:"FileIconText.children",control:{type:"text"}},badgeChildren:{description:"Text in badge component.",name:"FileIconBadge.children",control:{type:"text"}},badgeColor:{name:"FileIconBadge.color",control:{type:"color"},description:"The badge component background color."},badgeSize:{name:"FileIconBadge.size",control:{type:"select"},options:["md","sm"],description:"The badge component size."}},args:{textChildren:"DOCX",badgeChildren:"RAR",badgeColor:"#ff0000",badgeSize:"md"}},r={render:i=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px"},children:[e.jsx(n,{height:i.height,icon:c,width:i.width}),e.jsx(n,{height:i.height,icon:c,width:i.width,children:e.jsx(d,{children:i.textChildren})}),e.jsx(n,{height:i.height,width:i.width}),e.jsx(n,{height:i.height,width:i.width,children:e.jsx(d,{children:i.textChildren})}),e.jsx(n,{height:i.height,icon:c,width:i.width,children:e.jsx(o,{color:i.badgeColor,size:i.badgeSize,children:i.badgeChildren})}),e.jsx(n,{height:i.height,width:i.width,children:e.jsx(o,{color:i.badgeColor,size:i.badgeSize,children:i.badgeChildren})})]})},l={render:()=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px"},children:[e.jsx(n,{children:e.jsx(o,{color:"red",size:"md",children:"ZIP"})}),e.jsx(n,{height:44,width:33,children:e.jsx(o,{color:"purple",size:"sm",children:"RAR"})}),e.jsx(n,{height:40,width:30,children:e.jsx(o,{color:"#9672FF",size:"sm",children:"RAR"})}),e.jsx(n,{height:36,width:27,children:e.jsx(o,{color:"#9672FF",size:"sm",children:"RAR"})}),e.jsx(n,{icon:c,children:e.jsx(o,{color:"red",size:"md",children:"ZIP"})}),e.jsx(n,{height:44,icon:c,width:33,children:e.jsx(o,{color:"purple",size:"sm",children:"RAR"})}),e.jsx(n,{height:40,icon:c,width:30,children:e.jsx(o,{color:"#9672FF",size:"sm",children:"RAR"})}),e.jsx(n,{height:36,icon:c,width:27,children:e.jsx(o,{color:"#9672FF",size:"sm",children:"RAR"})})]})},V=["Demo","Sizes"];var h,s,a;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (args) => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <FileIcon height={args.height} icon={FileIconIconVariant} width={args.width} />
        <FileIcon height={args.height} icon={FileIconIconVariant} width={args.width}>
          <FileIconText>{args.textChildren}</FileIconText>
        </FileIcon>
        <FileIcon height={args.height} width={args.width} />
        <FileIcon height={args.height} width={args.width}>
          <FileIconText>{args.textChildren}</FileIconText>
        </FileIcon>
        <FileIcon height={args.height} icon={FileIconIconVariant} width={args.width}>
          <FileIconBadge color={args.badgeColor} size={args.badgeSize}>
            {args.badgeChildren}
          </FileIconBadge>
        </FileIcon>
        <FileIcon height={args.height} width={args.width}>
          <FileIconBadge color={args.badgeColor} size={args.badgeSize}>
            {args.badgeChildren}
          </FileIconBadge>
        </FileIcon>
      </div>
    );
  },
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};var g,F,I,m,x;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <FileIcon>
          <FileIconBadge color="red" size="md">
            ZIP
          </FileIconBadge>
        </FileIcon>
        <FileIcon height={44} width={33}>
          <FileIconBadge color="purple" size="sm">
            RAR
          </FileIconBadge>
        </FileIcon>
        <FileIcon height={40} width={30}>
          <FileIconBadge color="#9672FF" size="sm">
            RAR
          </FileIconBadge>
        </FileIcon>
        <FileIcon height={36} width={27}>
          <FileIconBadge color="#9672FF" size="sm">
            RAR
          </FileIconBadge>
        </FileIcon>
        <FileIcon icon={FileIconIconVariant}>
          <FileIconBadge color="red" size="md">
            ZIP
          </FileIconBadge>
        </FileIcon>
        <FileIcon height={44} icon={FileIconIconVariant} width={33}>
          <FileIconBadge color="purple" size="sm">
            RAR
          </FileIconBadge>
        </FileIcon>
        <FileIcon height={40} icon={FileIconIconVariant} width={30}>
          <FileIconBadge color="#9672FF" size="sm">
            RAR
          </FileIconBadge>
        </FileIcon>
        <FileIcon height={36} icon={FileIconIconVariant} width={27}>
          <FileIconBadge color="#9672FF" size="sm">
            RAR
          </FileIconBadge>
        </FileIcon>
      </div>
    );
  },
}`,...(I=(F=l.parameters)==null?void 0:F.docs)==null?void 0:I.source},description:{story:"Children element automatically positioned in visual center depending on component size.",...(x=(m=l.parameters)==null?void 0:m.docs)==null?void 0:x.description}}};export{r as Demo,l as Sizes,V as __namedExportsOrder,T as default};
