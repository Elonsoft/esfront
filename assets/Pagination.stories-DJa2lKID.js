import{r,j as t}from"./iframe-BXfFBSsg.js";import{P as u,a as I,b as R}from"./PaginationRange-YKoE0PNh.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./IconChevronLeftLineW400-DRoo0znK.js";import"./SvgIcon-C5ShdeSA.js";import"./IconChevronRightLineW400-agcvk8KA.js";import"./IconDotsHorizontalLineW100-V7q4JyJn.js";import"./useDocumentEventListener-aK0u5gN0.js";import"./useControlled-BAPC8uO3.js";import"./Button-gmEqCd2C.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";import"./Tooltip-BMu_etZZ.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./createTransition-C7Sbtojb.js";import"./useTimeout-te0NJI4k.js";import"./useId-BQg86HGZ.js";import"./useEvent-0qKo0JAo.js";import"./TextField-DrHzjL5Q.js";import"./FormFieldHelperText-BOuvdR36.js";import"./FormField.context-CWAmeWSN.js";import"./FormFieldLabel-C9qO-ESM.js";import"./IconMenuDownFillW300-pQAjq17T.js";import"./Menu-YBs2sC8_.js";import"./MenuItem-BIWAlZPc.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerWindow-DZnlFwEW.js";import"./Popover-BY3_PLBV.js";import"./debounce-mYveAr4B.js";import"./Modal-Dgq970Ah.js";import"./lockScroll-qqOLVCfx.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-CM48gB1Z.js";import"./FocusTrap-BpgoNHk9.js";import"./Grow-DNKVX-yr.js";import"./getAutoHeightDuration-Bbk0NHdI.js";const Ce={tags:["autodocs"],component:u,parameters:{references:["Pagination","PaginationPages","PaginationRange"]},argTypes:{itemsPerPage:{table:{disable:!0}},page:{table:{disable:!0}}},args:{count:100}},o={render:function({count:s}){const[i,g]=r.useState(1),[p,m]=r.useState(10),P=n=>{m(n)},c=n=>{g(n)};return t.jsxs(u,{count:s,itemsPerPage:p,page:i,onItemsPerPageChange:P,onPageChange:c,children:[t.jsx(I,{}),t.jsx(R,{})]})}},a={render:function({count:s}){const[i,g]=r.useState(1),[p,m]=r.useState(10),P=e=>{m(e)},c=e=>{g(e)},n=e=>{e.preventDefault()};return t.jsxs(u,{count:s,itemsPerPage:p,page:i,onItemsPerPageChange:P,onPageChange:c,children:[t.jsx(I,{}),t.jsx(R,{slotProps:{page:e=>({href:`#page=${e.page}`,onClick:n}),previous:e=>({href:e.disabled?void 0:`#page=${e.page}`,onClick:n}),next:e=>({href:e.disabled?void 0:`#page=${e.page}`,onClick:n})},slots:{page:"a",previous:"a",next:"a"}})]})}},fe=["Demo","Links"];var d,h,l;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
