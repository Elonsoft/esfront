import{r as g,j as t}from"./iframe-DthC5g-h.js";import{T as m}from"./TextField-D9suS6d0.js";import{F as l}from"./FormFieldAdornment-gkIe44Ix.js";import{I as a}from"./IconAtLineW500-D_oRCmIO.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./SvgIcon-KcH3cGNf.js";const h=e=>e.globals.locale==="en"?"Label":"Заголовок",T=e=>e.globals.locale==="en"?"Helper text":"Вспомогательный текст",f=e=>e.globals.locale==="en"?"Enter":"Введите",_={tags:["autodocs"],component:m,parameters:{references:["TextField","FormField","FormFieldAdornment","FormFieldField","FormFieldHelperText","FormFieldInput","FormFieldLabel"]},argTypes:{label:{control:{type:"text"}},helperText:{control:{type:"text"}},placeholder:{control:{type:"text"}},variant:{options:["outlined","outlined-notched","filled"],control:{type:"select"}},size:{options:["400","500","600","700","800","900","1000"],control:{type:"select"}},startAdornment:{control:{type:"boolean"}},endAdornment:{control:{type:"boolean"}},id:{table:{disable:!0}},value:{table:{disable:!0}},inputRef:{table:{disable:!0}}},args:{variant:"outlined-notched",size:"700",required:!1,disabled:!1,error:!1,fullWidth:!1}},r={render:function({startAdornment:p,endAdornment:c,...n},o){const[u,x]=g.useState(""),F=p?t.jsx(l,{position:"start",children:t.jsx(a,{})}):null,A=c?t.jsx(l,{position:"end",children:t.jsx(a,{})}):null;return t.jsx(m,{...n,endAdornment:A,helperText:n.helperText||T(o),label:n.label||h(o),placeholder:n.placeholder||f(o),startAdornment:F,value:u,onChange:b=>x(b.target.value)})}},q=["Demo"];var d,s,i;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: function Render({ startAdornment, endAdornment, ...args }, context) {
    const [value, setValue] = useState('');

    const StartAdornment = startAdornment ? (
      <FormFieldAdornment position="start">
        <IconAtLineW500 />
      </FormFieldAdornment>
    ) : null;

    const EndAdornment = endAdornment ? (
      <FormFieldAdornment position="end">
        <IconAtLineW500 />
      </FormFieldAdornment>
    ) : null;

    return (
      <TextField
        {...args}
        endAdornment={EndAdornment}
        helperText={args.helperText || getHelperText(context)}
        label={args.label || getLabelText(context)}
        placeholder={args.placeholder || getPlaceholderText(context)}
        startAdornment={StartAdornment}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
}`,...(i=(s=r.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};export{r as Demo,q as __namedExportsOrder,_ as default};
