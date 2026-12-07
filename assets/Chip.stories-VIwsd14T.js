import{r as u,j as t}from"./iframe-BXfFBSsg.js";import{C as n}from"./Chip-BgfObAAn.js";import{A as s}from"./Avatar-CUWfcKuM.js";import{I as h}from"./IconAtLineW500-BFuszdRY.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useForkRef-264y7rVk.js";import"./Tooltip-BMu_etZZ.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./createTransition-C7Sbtojb.js";import"./useTimeout-te0NJI4k.js";import"./useControlled-BAPC8uO3.js";import"./useId-BQg86HGZ.js";import"./useEvent-0qKo0JAo.js";import"./SvgIcon-C5ShdeSA.js";import"./Button-gmEqCd2C.js";import"./ButtonBase-BuIFCeeh.js";import"./IconCloseLineW350-CGIsEL8A.js";const x={100:20,200:24,300:32},w={tags:["autodocs"],component:n,parameters:{references:["Chip"]},argTypes:{component:{table:{disable:!0}},startIcon:{table:{disable:!0}},endIcon:{table:{disable:!0}}}},r={render:(e,l)=>{const[m,d]=u.useState(!1),o=l.globals.locale||"en",a=x[e.size||"100"];return t.jsxs("div",{style:{display:"flex",gap:"16px",paddingTop:"32px"},children:[t.jsx(n,{component:"button",...e,children:o==="ru"?"Иванов Иван Иванович":"John Doe"}),m||t.jsx(n,{component:"button",startIcon:t.jsx(s,{size:a,src:"./avatar/6.png",variant:"circle"}),onDelete:()=>d(!0),...e,children:o==="ru"?"Петров Петр Петрович":"John Smith"}),t.jsx(n,{component:"button",startIcon:t.jsx(s,{size:a,src:"./avatar/6.png",variant:"circle"}),...e,children:o==="ru"?"Сергеев Сергей Сергеевич":"John Wick"}),t.jsx(n,{component:"button",startIcon:t.jsx(h,{size:"24px",style:{color:"var(--es-mono-a-a500)"}}),...e,children:o==="ru"?"Алексеев Алексей Алексеевич":"John Lennon"})]})}},B=["Demo"];var i,p,c;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: (args, context) => {
    const [isChipDeleted, setChipDeleted] = useState(false);

    const locale = (context.globals.locale || 'en') as 'en' | 'ru';
    const size = ICON_SIZE_MAP[args.size || '100'];

    return (
      <div style={{ display: 'flex', gap: '16px', paddingTop: '32px' }}>
        <Chip component="button" {...args}>
          {locale === 'ru' ? 'Иванов Иван Иванович' : 'John Doe'}
        </Chip>
        {isChipDeleted || (
          <Chip
            component="button"
            startIcon={<Avatar size={size} src="./avatar/6.png" variant="circle" />}
            onDelete={() => setChipDeleted(true)}
            {...args}
          >
            {locale === 'ru' ? 'Петров Петр Петрович' : 'John Smith'}
          </Chip>
        )}
        <Chip component="button" startIcon={<Avatar size={size} src="./avatar/6.png" variant="circle" />} {...args}>
          {locale === 'ru' ? 'Сергеев Сергей Сергеевич' : 'John Wick'}
        </Chip>
        <Chip
          component="button"
          startIcon={<IconAtLineW500 size="24px" style={{ color: 'var(--es-mono-a-a500)' }} />}
          {...args}
        >
          {locale === 'ru' ? 'Алексеев Алексей Алексеевич' : 'John Lennon'}
        </Chip>
      </div>
    );
  },
}`,...(c=(p=r.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{r as Demo,B as __namedExportsOrder,w as default};
