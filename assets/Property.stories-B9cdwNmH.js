import{j as e}from"./iframe-DthC5g-h.js";import{c as d}from"./clsx.m-CH7BE6MN.js";import{u as x}from"./useDefaultProps-BxTatoMT.js";import{T as y}from"./Tooltip-D2R_JPkI.js";import{I as v}from"./InformationIcon-BMtFhm4u.js";import"./preload-helper-Dp1pzeXC.js";import"./Popper-C2jVnaAl.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-ClCbPWE7.js";import"./useForkRef-B76vKR34.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./createTransition-DYRurcIr.js";import"./useTimeout-BYIoiukx.js";import"./useControlled-bVQcg145.js";import"./useId-C6k2oPdh.js";import"./useEvent-Bnp0poA9.js";import"./SvgIcon-KcH3cGNf.js";import"./IconQuestionLineW200-DuhLS8bX.js";import"./IconInformationFillW200-B6kkzCUL.js";const s=({ref:o,...a})=>{const{name:r,value:p,className:c,style:u,size:n="m"}=x({props:a,name:"ESProperty"});return e.jsxs("div",{ref:o,className:d(c,"es-property",`es-property--size--${n}`,n==="s"?"body100":"body200"),style:u,children:[e.jsx("div",{className:"es-property__name",children:r}),e.jsx("div",{className:"es-property__divider"}),e.jsx("div",{className:"es-property__value",children:p})]})},R={tags:["autodocs"],component:s,parameters:{references:["Property"]},argTypes:{name:{table:{disable:!0}},value:{table:{disable:!0}}}},t={render:(o,a)=>{const r=a.globals.locale;return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx(s,{...o,name:r==="ru"?"Цвет":"Color",value:r==="ru"?"Черный":"Black"}),e.jsx(s,{...o,name:e.jsxs(e.Fragment,{children:[e.jsx("span",{children:r==="ru"?"Размер":"Size"}),e.jsx(y,{title:r==="ru"?"Ширина / Высота / Длина":"Width / Height / Length",children:e.jsx(v,{variant:"question"})})]}),value:r==="ru"?"10см / 10см / 30см":"10cm / 10cm / 30cm"})]})}},$=["Demo"];var i,l,m;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: (args, context) => {
    const locale = context.globals.locale;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Property {...args} name={locale === 'ru' ? 'Цвет' : 'Color'} value={locale === 'ru' ? 'Черный' : 'Black'} />
        <Property
          {...args}
          name={
            <>
              <span>{locale === 'ru' ? 'Размер' : 'Size'}</span>
              <Tooltip title={locale === 'ru' ? 'Ширина / Высота / Длина' : 'Width / Height / Length'}>
                <InformationIcon variant="question" />
              </Tooltip>
            </>
          }
          value={locale === 'ru' ? '10см / 10см / 30см' : '10cm / 10cm / 30cm'}
        />
      </div>
    );
  },
}`,...(m=(l=t.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};export{t as Demo,$ as __namedExportsOrder,R as default};
