import{j as r}from"./iframe-DthC5g-h.js";import{T as s}from"./Tooltip-D2R_JPkI.js";import{B as d}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./Popper-C2jVnaAl.js";import"./useDefaultProps-BxTatoMT.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-ClCbPWE7.js";import"./useForkRef-B76vKR34.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./createTransition-DYRurcIr.js";import"./useTimeout-BYIoiukx.js";import"./useControlled-bVQcg145.js";import"./useId-C6k2oPdh.js";import"./useEvent-Bnp0poA9.js";import"./SvgIcon-KcH3cGNf.js";import"./ButtonBase-B1-ZjFr3.js";const c=t=>t.globals.locale==="en"?"Tooltip":"Подсказка",m=t=>t.globals.locale==="en"?"Button":"Кнопка",S={tags:["autodocs"],component:s,parameters:{references:["Tooltip"]},argTypes:{title:{control:{type:"text"}},children:{table:{disable:!0}},arrowIconMapping:{table:{disable:!0}},describeChild:{table:{disable:!0}},id:{table:{disable:!0}},PopperComponent:{table:{disable:!0}},PopperProps:{table:{disable:!0}},slots:{table:{disable:!0}},slotProps:{table:{disable:!0}},TransitionComponent:{table:{disable:!0}},TransitionProps:{table:{disable:!0}}}},e={render:function(o,n){const p=o.color==="mono-b"||o.color==="mono-b-a600"||o.color==="white-a600"?"var(--es-mono-a-a400)":void 0;return r.jsx("div",{style:{width:"100%",padding:"120px 40px",display:"flex",justifyContent:"center",backgroundColor:p},children:r.jsx(s,{...o,title:o.title||c(n),children:r.jsx(d,{color:"primary",variant:"contained",children:m(n)})})})}},q=["Demo"];var i,a,l;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const isLightColor = args.color === 'mono-b' || args.color === 'mono-b-a600' || args.color === 'white-a600';
    const backgroundColor = isLightColor ? 'var(--es-mono-a-a400)' : undefined;

    return (
      <div
        style={{
          width: '100%',
          padding: '120px 40px',
          display: 'flex',
          justifyContent: 'center',
          backgroundColor,
        }}
      >
        <Tooltip {...args} title={args.title || getTooltipText(context)}>
          <Button color="primary" variant="contained">
            {getButtonText(context)}
          </Button>
        </Tooltip>
      </div>
    );
  },
}`,...(l=(a=e.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};export{e as Demo,q as __namedExportsOrder,S as default};
