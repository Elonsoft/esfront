import{r as S,j as e}from"./iframe-BXfFBSsg.js";import{M as D}from"./Menu-YBs2sC8_.js";import{B as F}from"./Button-gmEqCd2C.js";import{a as l,L as i}from"./MenuItem-BIWAlZPc.js";import{L as r}from"./ListItemIcon-CY7GAMsb.js";import{I as o}from"./IconUploadFillW500-C5KP4dvp.js";import{L as s}from"./ListItemText-CiSmvXvs.js";import{D as I}from"./Divider-BUXrrRa0.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./Popover-BY3_PLBV.js";import"./debounce-mYveAr4B.js";import"./useForkRef-264y7rVk.js";import"./ownerDocument-By9UUC6B.js";import"./ownerWindow-DZnlFwEW.js";import"./Modal-Dgq970Ah.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./useEvent-0qKo0JAo.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-CM48gB1Z.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./getReactElementRef-B5iA01R4.js";import"./createTransition-C7Sbtojb.js";import"./Portal-BIcqwtW4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./FocusTrap-BpgoNHk9.js";import"./Grow-DNKVX-yr.js";import"./useTimeout-te0NJI4k.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./ButtonBase-BuIFCeeh.js";import"./SvgIcon-C5ShdeSA.js";const U=t=>t.globals.locale==="en"?"Open menu":"Открыть меню",u=t=>t.globals.locale==="en"?"Cut":"Вырезать",p=t=>t.globals.locale==="en"?"Copy":"Копировать",L=t=>t.globals.locale==="en"?"Paste":"Вставить",c=t=>t.globals.locale==="en"?"Action":"Действие",j=t=>t.globals.locale==="en"?"Dangerous action":"Опасное действие",ze={tags:["autodocs"],title:"Menu",parameters:{references:["Menu","MenuList","MenuItem","ListItem","ListItemIcon","ListItemText"]},argTypes:{size:{control:{type:"select"},options:["100","200","300","400"]}},args:{size:"200"}},a={render:function(n,m){const[h,z]=S.useState(null),f=A=>{z(A.currentTarget)},w=()=>{z(null)};return e.jsxs("div",{children:[e.jsx(F,{variant:"contained",onClick:f,children:U(m)}),e.jsxs(D,{anchorEl:h,open:!!h,slotProps:{paper:{style:{margin:"4px 0",minWidth:192}}},onClose:w,children:[e.jsxs(l,{selected:!0,size:n.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:u(m)})]}),e.jsxs(l,{disabled:!0,size:n.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:p(m)})]}),e.jsxs(l,{size:n.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:L(m)})]}),e.jsx(I,{className:"my-8"}),e.jsx(l,{size:n.size,children:e.jsx(s,{children:c(m)})}),e.jsx(l,{size:n.size,children:e.jsx(s,{inset:!0,children:c(m)})}),e.jsx(l,{error:!0,size:n.size,children:e.jsx(s,{children:j(m)})}),e.jsxs(l,{error:!0,size:n.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:j(m)})]})]})]})}},x={render:(t,n)=>e.jsx("div",{style:{maxWidth:"360px",boxShadow:"var(--es-shadow-down-500)",backgroundColor:"var(--es-shadow-surface-400)",borderRadius:"4px"},children:e.jsxs("ul",{style:{listStyle:"none",margin:0,padding:"8px 0"},children:[e.jsxs(i,{size:t.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:u(n)})]}),e.jsxs(i,{size:t.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:p(n)})]}),e.jsxs(i,{size:t.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:L(n)})]}),e.jsx(I,{className:"my-8"}),e.jsx(i,{size:t.size,children:e.jsx(s,{children:c(n)})}),e.jsx(i,{size:t.size,children:e.jsx(s,{inset:!0,children:c(n)})})]})})},d={render:(t,n)=>e.jsx("div",{style:{maxWidth:"360px",boxShadow:"var(--es-shadow-down-500)",backgroundColor:"var(--es-shadow-surface-400)",borderRadius:"4px"},children:e.jsxs("ul",{style:{listStyle:"none",margin:0,padding:"8px 0"},children:[e.jsxs(i,{button:!0,selected:!0,size:t.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:u(n)})]}),e.jsxs(i,{button:!0,disabled:!0,size:t.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:p(n)})]}),e.jsxs(i,{button:!0,size:t.size,children:[e.jsx(r,{children:e.jsx(o,{})}),e.jsx(s,{children:L(n)})]}),e.jsx(I,{className:"my-8"}),e.jsx(i,{button:!0,size:t.size,children:e.jsx(s,{children:c(n)})}),e.jsx(i,{button:!0,size:t.size,children:e.jsx(s,{inset:!0,children:c(n)})})]})})},je=["Demo","DemoList","DemoListButton"];var T,g,b;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

    const onClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const onClose = () => {
      setAnchorEl(null);
    };

    return (
      <div>
        <Button variant="contained" onClick={onClick}>
          {getButtonText(context)}
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={!!anchorEl}
          slotProps={{
            paper: {
              style: {
                margin: '4px 0',
                minWidth: 192,
              },
            },
          }}
          onClose={onClose}
        >
          <MenuItem selected size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCutText(context)}</ListItemText>
          </MenuItem>
          <MenuItem disabled size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCopyText(context)}</ListItemText>
          </MenuItem>
          <MenuItem size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getPasteText(context)}</ListItemText>
          </MenuItem>
          <Divider className="my-8" />
          <MenuItem size={args.size}>
            <ListItemText>{getActionText(context)}</ListItemText>
          </MenuItem>
          <MenuItem size={args.size}>
            <ListItemText inset>{getActionText(context)}</ListItemText>
          </MenuItem>
          <MenuItem error size={args.size}>
            <ListItemText>{getErrorActionText(context)}</ListItemText>
          </MenuItem>
          <MenuItem error size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getErrorActionText(context)}</ListItemText>
          </MenuItem>
        </Menu>
      </div>
    );
  },
}`,...(b=(g=a.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var y,v,M;x.parameters={...x.parameters,docs:{...(y=x.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: (args, context) => {
    return (
      <div
        style={{
          maxWidth: '360px',
          boxShadow: 'var(--es-shadow-down-500)',
          backgroundColor: 'var(--es-shadow-surface-400)',
          borderRadius: '4px',
        }}
      >
        <ul style={{ listStyle: 'none', margin: 0, padding: '8px 0' }}>
          <ListItem size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCutText(context)}</ListItemText>
          </ListItem>
          <ListItem size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCopyText(context)}</ListItemText>
          </ListItem>
          <ListItem size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getPasteText(context)}</ListItemText>
          </ListItem>
          <Divider className="my-8" />
          <ListItem size={args.size}>
            <ListItemText>{getActionText(context)}</ListItemText>
          </ListItem>
          <ListItem size={args.size}>
            <ListItemText inset>{getActionText(context)}</ListItemText>
          </ListItem>
        </ul>
      </div>
    );
  },
}`,...(M=(v=x.parameters)==null?void 0:v.docs)==null?void 0:M.source}}};var C,E,W;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: (args, context) => {
    return (
      <div
        style={{
          maxWidth: '360px',
          boxShadow: 'var(--es-shadow-down-500)',
          backgroundColor: 'var(--es-shadow-surface-400)',
          borderRadius: '4px',
        }}
      >
        <ul style={{ listStyle: 'none', margin: 0, padding: '8px 0' }}>
          <ListItem button selected size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCutText(context)}</ListItemText>
          </ListItem>
          <ListItem button disabled size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCopyText(context)}</ListItemText>
          </ListItem>
          <ListItem button size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getPasteText(context)}</ListItemText>
          </ListItem>
          <Divider className="my-8" />
          <ListItem button size={args.size}>
            <ListItemText>{getActionText(context)}</ListItemText>
          </ListItem>
          <ListItem button size={args.size}>
            <ListItemText inset>{getActionText(context)}</ListItemText>
          </ListItem>
        </ul>
      </div>
    );
  },
}`,...(W=(E=d.parameters)==null?void 0:E.docs)==null?void 0:W.source}}};export{a as Demo,x as DemoList,d as DemoListButton,je as __namedExportsOrder,ze as default};
