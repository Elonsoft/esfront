import{j as e}from"./iframe-DthC5g-h.js";import{I as r}from"./InformationIcon-BMtFhm4u.js";import{u as d}from"./useBoolean-CSZGRaxv.js";import{T as a}from"./Tooltip-D2R_JPkI.js";import{C as u}from"./ClickAwayListener-DNowrlQv.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./IconQuestionLineW200-DuhLS8bX.js";import"./SvgIcon-KcH3cGNf.js";import"./IconInformationFillW200-B6kkzCUL.js";import"./Popper-C2jVnaAl.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-ClCbPWE7.js";import"./useForkRef-B76vKR34.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./createTransition-DYRurcIr.js";import"./useTimeout-BYIoiukx.js";import"./useControlled-bVQcg145.js";import"./useId-C6k2oPdh.js";import"./useEvent-Bnp0poA9.js";const s=t=>t.globals.locale==="en"?"Tooltip":"Подсказка",S={tags:["autodocs"],component:r,parameters:{references:["InformationIcon"]},argTypes:{variant:{options:["info","question"],control:{type:"select"}},activeIconMapping:{table:{disable:!0}}}},n={render:(t,i)=>{const[m,o]=d(!1);return e.jsxs("div",{style:{paddingTop:"40px",display:"flex",alignItems:"center",gap:"16px"},children:[e.jsx(a,{disableInteractive:!0,enterTouchDelay:0,placement:"top-start",title:s(i),children:e.jsx(r,{variant:t.variant})}),e.jsx(u,{onClickAway:()=>o(!1),children:e.jsx(a,{describeChild:!0,disableFocusListener:!0,disableHoverListener:!0,disableInteractive:!0,disableTouchListener:!0,open:m,placement:"top",title:s(i),onClose:()=>o(!1),children:e.jsx(r,{component:"button",variant:t.variant,onClick:()=>o(!0)})})})]})}},z=["Demo"];var p,l,c;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args, context) => {
    const [open, toggleOpen] = useBoolean(false);

    return (
      <div
        style={{
          paddingTop: '40px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <Tooltip disableInteractive enterTouchDelay={0} placement="top-start" title={getTooltipText(context)}>
          <InformationIcon variant={args.variant} />
        </Tooltip>

        <ClickAwayListener onClickAway={() => toggleOpen(false)}>
          <Tooltip
            describeChild
            disableFocusListener
            disableHoverListener
            disableInteractive
            disableTouchListener
            open={open}
            placement="top"
            title={getTooltipText(context)}
            onClose={() => toggleOpen(false)}
          >
            <InformationIcon component="button" variant={args.variant} onClick={() => toggleOpen(true)} />
          </Tooltip>
        </ClickAwayListener>
      </div>
    );
  },
}`,...(c=(l=n.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};export{n as Demo,z as __namedExportsOrder,S as default};
