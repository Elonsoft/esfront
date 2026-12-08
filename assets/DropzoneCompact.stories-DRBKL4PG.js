import{j as n}from"./iframe-DthC5g-h.js";import{c as j}from"./clsx.m-CH7BE6MN.js";import{u as B}from"./useDefaultProps-BxTatoMT.js";import{u as E}from"./useDragOver-CY7WQB71.js";import{B as y}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";const g=({ref:e,...r})=>{const{className:a,style:u,children:d,onDragEnter:s,onDragLeave:c,onDragOver:p,onDrop:m}=B({props:r,name:"ESDropzoneCompact"}),{isDragOver:x,onDragEnter:z,onDragLeave:f,onDrop:v}=E(),h=o=>{z(),s==null||s(o)},b=o=>{f(),c==null||c(o)},O=o=>{o.preventDefault(),p==null||p(o)},T=o=>{o.preventDefault(),v(),m==null||m(o)};return n.jsx("div",{ref:e,className:j(a,"es-dropzone-compact",x&&"es-dropzone-compact--drag-over","caption"),style:u,onDragEnter:h,onDragLeave:b,onDragOver:O,onDrop:T,children:d})},C=(e,r)=>e.children||(r.globals.locale==="en"?"Drag over this area":"Переместите в эту область"),R=e=>e.globals.locale==="en"?"Drag this button":"Переместите кнопку",A={tags:["autodocs"],component:g,parameters:{references:["DropzoneCompact"]},argTypes:{children:{control:{type:"text"}}}},t={render:(e,r)=>{const a=()=>{console.info("DROP")};return n.jsxs(n.Fragment,{children:[n.jsx(y,{disableTouchRipple:!0,draggable:!0,color:"tertiary",size:"500",variant:"contained",children:R(r)}),n.jsx(g,{...e,className:"mt-16",onDrop:a,children:C(e,r)})]})}},G=["Demo"];var i,l,D;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: (args, context) => {
    const onDrop = () => {
      console.info('DROP');
    };

    return (
      <>
        <Button disableTouchRipple draggable color="tertiary" size="500" variant="contained">
          {getButtonText(context)}
        </Button>
        <DropzoneCompact {...args} className="mt-16" onDrop={onDrop}>
          {getText(args, context)}
        </DropzoneCompact>
      </>
    );
  },
}`,...(D=(l=t.parameters)==null?void 0:l.docs)==null?void 0:D.source}}};export{t as Demo,G as __namedExportsOrder,A as default};
