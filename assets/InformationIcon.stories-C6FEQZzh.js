import{j as e}from"./iframe-BXfFBSsg.js";import{I as r}from"./InformationIcon-HaOL5936.js";import{u as d}from"./useBoolean-vP1mTtHC.js";import{T as a}from"./Tooltip-BMu_etZZ.js";import{C as u}from"./ClickAwayListener-CrWGMGPQ.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./IconQuestionLineW200-lfzIyJhV.js";import"./SvgIcon-C5ShdeSA.js";import"./IconInformationFillW200-SD-X3TlC.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./useForkRef-264y7rVk.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./createTransition-C7Sbtojb.js";import"./useTimeout-te0NJI4k.js";import"./useControlled-BAPC8uO3.js";import"./useId-BQg86HGZ.js";import"./useEvent-0qKo0JAo.js";const s=t=>t.globals.locale==="en"?"Tooltip":"Подсказка",S={tags:["autodocs"],component:r,parameters:{references:["InformationIcon"]},argTypes:{variant:{options:["info","question"],control:{type:"select"}},activeIconMapping:{table:{disable:!0}}}},n={render:(t,i)=>{const[m,o]=d(!1);return e.jsxs("div",{style:{paddingTop:"40px",display:"flex",alignItems:"center",gap:"16px"},children:[e.jsx(a,{disableInteractive:!0,enterTouchDelay:0,placement:"top-start",title:s(i),children:e.jsx(r,{variant:t.variant})}),e.jsx(u,{onClickAway:()=>o(!1),children:e.jsx(a,{describeChild:!0,disableFocusListener:!0,disableHoverListener:!0,disableInteractive:!0,disableTouchListener:!0,open:m,placement:"top",title:s(i),onClose:()=>o(!1),children:e.jsx(r,{component:"button",variant:t.variant,onClick:()=>o(!0)})})})]})}},z=["Demo"];var p,l,c;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
