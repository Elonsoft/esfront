import{j as l}from"./iframe-DthC5g-h.js";import{R as n}from"./RadioGroup-JY2tUNQ0.js";import{F as p}from"./FormControlLabel-C3GmgY7x.js";import{R as i}from"./Radio-B9T58Uku.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./useControlled-bVQcg145.js";import"./useForkRef-B76vKR34.js";import"./useId-C6k2oPdh.js";import"./createChainedFunction-Cp_t5fpS.js";import"./SwitchBase-B2idssbw.js";import"./FormField.context-B1zb24-8.js";import"./ButtonBase-B1-ZjFr3.js";const c={en:[{value:"home",label:"Home"},{value:"catalog",label:"Catalog"},{value:"electronics",label:"Electronics"},{value:"tablets",label:"Tablets"},{value:"apple",label:"Apple"}],ru:[{value:"home",label:"Главная страница"},{value:"catalog",label:"Каталог"},{value:"electronics",label:"Электроника"},{value:"tablets",label:"Планшеты"},{value:"apple",label:"Apple"}]},F={tags:["autodocs"],component:n},e={render:(m,s)=>{const u=s.globals.locale||"en";return l.jsx(n,{"aria-labelledby":"demo-radio-buttons-group-label",defaultValue:"female",name:"radio-buttons-group",...m,children:c[u].map(a=>l.jsx(p,{control:l.jsx(i,{value:a.value}),label:a.label},a.value))})}},G=["Demo"];var o,r,t;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: (args, context) => {
    const locale = (context.globals.locale || 'en') as 'en' | 'ru';
    return (
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue="female"
        name="radio-buttons-group"
        {...args}
      >
        {LABELS[locale].map((item) => (
          <FormControlLabel key={item.value} control={<Radio value={item.value} />} label={item.label} />
        ))}
      </RadioGroup>
    );
  },
}`,...(t=(r=e.parameters)==null?void 0:r.docs)==null?void 0:t.source}}};export{e as Demo,G as __namedExportsOrder,F as default};
