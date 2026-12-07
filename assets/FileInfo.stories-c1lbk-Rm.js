import{j as e}from"./iframe-BXfFBSsg.js";import{c as s}from"./clsx.m-CH7BE6MN.js";import{u as i}from"./useDefaultProps-BU5bs4XQ.js";import{F as x}from"./FileIcon-DBGmSB57.js";import{F as u}from"./FileIconBadge-CGRv027H.js";import{I as j}from"./IconCloseLineW350-CGIsEL8A.js";import{B as N}from"./Button-gmEqCd2C.js";import{F as h}from"./FormatSize-CVFmCulk.js";import{F as D}from"./FormatDate-nJw1w0Qi.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-C5ShdeSA.js";import"./useForkRef-264y7rVk.js";import"./ButtonBase-BuIFCeeh.js";const p=({ref:n,...o})=>{const{children:r,className:a,style:t}=i({props:o,name:"ESFileInfo"});return e.jsx("div",{ref:n,className:s(a,"es-file-info"),style:t,children:r})},S=({ref:n,...o})=>{const{children:r,className:a,style:t}=i({props:o,name:"ESFileInfoContent"});return e.jsx("div",{ref:n,className:s(a,"es-file-info-content"),style:t,children:r})},M=({ref:n,...o})=>{const{children:r,className:a,style:t}=i({props:o,name:"ESFileInfoMeta"});return e.jsx("div",{ref:n,className:s(a,"es-file-info-meta","caption"),style:t,children:r})},C=({ref:n,...o})=>{const{className:r,style:a}=i({props:o,name:"ESFileInfoMetaSeparator"});return e.jsx("div",{ref:n,className:s(r,"es-file-info-meta-separator"),style:a,children:"•"})},E=({ref:n,...o})=>{const{children:r,className:a,style:t,onDelete:m,labelDelete:d,iconDelete:I=e.jsx(j,{})}=i({props:o,name:"ESFileInfoName"});return e.jsxs("div",{ref:n,className:s(a,"es-file-info-name"),children:[r,!!m&&e.jsx(N,{"aria-label":d,className:"es-file-info-name__button",size:"300",style:t,onClick:m,children:I})]})},O={tags:["autodocs"],component:p,parameters:{references:["FileIcon","FileIconBadge","FileInfo","FileInfoContent","FileInfoMeta","FileInfoMetaSeparator","FileInfoName"]}},l={render:()=>e.jsxs(p,{children:[e.jsx(x,{children:e.jsx(u,{color:"red",children:"RAR"})}),e.jsxs(S,{children:[e.jsx(E,{onDelete:()=>{},children:"File_name.rar"}),e.jsxs(M,{children:[e.jsx(h,{children:10**10}),e.jsx(C,{}),e.jsx(D,{format:"fullDateTime",children:"2021-01-30T13:00:00.000Z"})]})]})]})},P=["Demo"];var c,f,F;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => {
    return (
      <FileInfo>
        <FileIcon>
          <FileIconBadge color="red">RAR</FileIconBadge>
        </FileIcon>
        <FileInfoContent>
          <FileInfoName onDelete={() => {}}>File_name.rar</FileInfoName>
          <FileInfoMeta>
            <FormatSize>{10 ** 10}</FormatSize>
            <FileInfoMetaSeparator />
            <FormatDate format="fullDateTime">2021-01-30T13:00:00.000Z</FormatDate>
          </FileInfoMeta>
        </FileInfoContent>
      </FileInfo>
    );
  },
}`,...(F=(f=l.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};export{l as Demo,P as __namedExportsOrder,O as default};
