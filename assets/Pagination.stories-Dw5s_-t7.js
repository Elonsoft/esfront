import{r,j as t}from"./iframe-DthC5g-h.js";import{P as u,a as I,b as R}from"./PaginationRange-Ckbkctwz.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./IconChevronLeftLineW400-hcLPfPrN.js";import"./SvgIcon-KcH3cGNf.js";import"./IconChevronRightLineW400-B-bVeAe3.js";import"./IconDotsHorizontalLineW100-Cws0pHvt.js";import"./useDocumentEventListener-DmbrFT2Z.js";import"./useControlled-bVQcg145.js";import"./Button-Bu6tCX1d.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";import"./Tooltip-D2R_JPkI.js";import"./Popper-C2jVnaAl.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-ClCbPWE7.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./createTransition-DYRurcIr.js";import"./useTimeout-BYIoiukx.js";import"./useId-C6k2oPdh.js";import"./useEvent-Bnp0poA9.js";import"./TextField-D9suS6d0.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./FormField.context-B1zb24-8.js";import"./FormFieldLabel-D3tZbVz-.js";import"./IconMenuDownFillW300-CMWavuZX.js";import"./Menu-BpVY_uw3.js";import"./MenuItem-Drx2mQpD.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerWindow-DZnlFwEW.js";import"./Popover-CnI5ZZX6.js";import"./debounce-mYveAr4B.js";import"./Modal-C_6DzCDM.js";import"./lockScroll-DuGQjS8C.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-WNWXC2Tk.js";import"./FocusTrap-BThq4UIF.js";import"./Grow-C_Rb8lKz.js";import"./getAutoHeightDuration-Bbk0NHdI.js";const Ce={tags:["autodocs"],component:u,parameters:{references:["Pagination","PaginationPages","PaginationRange"]},argTypes:{itemsPerPage:{table:{disable:!0}},page:{table:{disable:!0}}},args:{count:100}},o={render:function({count:s}){const[i,g]=r.useState(1),[p,m]=r.useState(10),P=n=>{m(n)},c=n=>{g(n)};return t.jsxs(u,{count:s,itemsPerPage:p,page:i,onItemsPerPageChange:P,onPageChange:c,children:[t.jsx(I,{}),t.jsx(R,{})]})}},a={render:function({count:s}){const[i,g]=r.useState(1),[p,m]=r.useState(10),P=e=>{m(e)},c=e=>{g(e)},n=e=>{e.preventDefault()};return t.jsxs(u,{count:s,itemsPerPage:p,page:i,onItemsPerPageChange:P,onPageChange:c,children:[t.jsx(I,{}),t.jsx(R,{slotProps:{page:e=>({href:`#page=${e.page}`,onClick:n}),previous:e=>({href:e.disabled?void 0:`#page=${e.page}`,onClick:n}),next:e=>({href:e.disabled?void 0:`#page=${e.page}`,onClick:n})},slots:{page:"a",previous:"a",next:"a"}})]})}},fe=["Demo","Links"];var d,h,l;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: function Render({ count }) {
    const [page, setPage] = useState(1);

    const [itemsPerPage, setItemsPerPage] = useState(10);

    const onItemsPerPageChange = (event: number) => {
      setItemsPerPage(event);
    };

    const onPageChange = (page: number) => {
      setPage(page);
    };

    return (
      <Pagination
        count={count}
        itemsPerPage={itemsPerPage}
        page={page}
        onItemsPerPageChange={onItemsPerPageChange}
        onPageChange={onPageChange}
      >
        <PaginationRange />
        <PaginationPages />
      </Pagination>
    );
  },
}`,...(l=(h=o.parameters)==null?void 0:h.docs)==null?void 0:l.source}}};var C,f,x,b,v;a.parameters={...a.parameters,docs:{...(C=a.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: function Render({ count }) {
    const [page, setPage] = useState(1);

    const [itemsPerPage, setItemsPerPage] = useState(10);

    const onItemsPerPageChange = (event: number) => {
      setItemsPerPage(event);
    };

    const onPageChange = (page: number) => {
      setPage(page);
    };

    const onClick = (e: React.MouseEvent) => {
      e.preventDefault();
    };

    return (
      <Pagination
        count={count}
        itemsPerPage={itemsPerPage}
        page={page}
        onItemsPerPageChange={onItemsPerPageChange}
        onPageChange={onPageChange}
      >
        <PaginationRange />
        <PaginationPages
          slotProps={{
            page: (item) => ({ href: \`#page=\${item.page}\`, onClick }),
            previous: (item) => ({ href: item.disabled ? undefined : \`#page=\${item.page}\`, onClick }),
            next: (item) => ({ href: item.disabled ? undefined : \`#page=\${item.page}\`, onClick }),
          }}
          slots={{ page: 'a', previous: 'a', next: 'a' }}
        />
      </Pagination>
    );
  },
}`,...(x=(f=a.parameters)==null?void 0:f.docs)==null?void 0:x.source},description:{story:"Use `slots.page`, `slots.previous` and `slots.next` to change the component rendered for the\nnumbered page items and for the previous and next buttons, and the matching `slotProps` callbacks to\ngive them page aware props.",...(v=(b=a.parameters)==null?void 0:b.docs)==null?void 0:v.description}}};export{o as Demo,a as Links,fe as __namedExportsOrder,Ce as default};
