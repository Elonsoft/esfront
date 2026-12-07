import{j as e,r as f}from"./iframe-BXfFBSsg.js";import{c as i}from"./clsx.m-CH7BE6MN.js";import{u as c}from"./useDefaultProps-BU5bs4XQ.js";import{B as h}from"./Button-gmEqCd2C.js";import{S as j}from"./Search-DZmmjFoZ.js";import{I as W,a as E,b as A}from"./IconTrashLineW500-C5lknoky.js";import{u as N}from"./useBoolean-vP1mTtHC.js";import{T}from"./Tooltip-BMu_etZZ.js";import{I as B}from"./InformationIcon-HaOL5936.js";import{T as M}from"./TextFieldGroup-BcdgmdpP.js";import{T as v}from"./TextField-DrHzjL5Q.js";import{S as P}from"./Switch-Bk-1VrGe.js";import{u as G}from"./useRefState-BTVJFFNS.js";import{u as H}from"./useScrollPosition-CSLNBOX9.js";import{a as R}from"./OverlayScrollbars-CrYpswkN.js";import{L as D}from"./Link-CDJS95Fw.js";import{F as O}from"./FormControlLabel-69dUF7Ms.js";import{C as q}from"./Checkbox-NqCPlGX-.js";import{I as U}from"./IconCloseLineW350-CGIsEL8A.js";import"./preload-helper-Dp1pzeXC.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";import"./IconMagnify2LineW400-BCU9aJa0.js";import"./SvgIcon-C5ShdeSA.js";import"./FormFieldAdornment-CI7DWm2c.js";import"./FormField.context-CWAmeWSN.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./getReactElementRef-B5iA01R4.js";import"./setRef-B4em79P6.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./createTransition-C7Sbtojb.js";import"./useTimeout-te0NJI4k.js";import"./useControlled-BAPC8uO3.js";import"./useId-BQg86HGZ.js";import"./useEvent-0qKo0JAo.js";import"./IconQuestionLineW200-lfzIyJhV.js";import"./IconInformationFillW200-SD-X3TlC.js";import"./FormFieldHelperText-BOuvdR36.js";import"./FormFieldLabel-C9qO-ESM.js";import"./useForceUpdate-COQvUgJ7.js";import"./useResizeObserver-BN3SD19E.js";import"./useMutationObserver-CKiOaQAK.js";import"./useElementEventListener-D72idM3f.js";import"./SwitchBase-CRBzNQjc.js";const k=({ref:s,...r})=>{const{children:t,className:l,style:n}=c({props:r,name:"ESFilters"});return e.jsx("div",{ref:s,className:i("es-filters",l),style:n,children:t})},V=({ref:s,...r})=>{const{children:t,className:l,style:n}=c({props:r,name:"ESFiltersContent"});return e.jsx("div",{ref:s,className:i("es-filters-content",l),style:n,children:t})},S=({ref:s,...r})=>{const{children:t,className:l,style:n,title:a,endAdornment:o,TooltipProps:m,labelHide:x,labelShow:d,iconHide:F=e.jsx(E,{container:!0,containerSize:"20px"}),iconShow:b=e.jsx(W,{container:!0,containerSize:"20px"})}=c({props:r,name:"ESFiltersFilter"}),[p,g]=N(!0);return e.jsxs("div",{ref:s,className:i("es-filters-filter",l),style:n,children:[e.jsxs("div",{className:"es-filters-filter__header",children:[e.jsxs("div",{className:"es-filters-filter__container",children:[e.jsxs("div",{className:"es-filters-filter__title body200-w40",onClick:g,children:[a,!!t&&e.jsx("button",{"aria-label":p?x:d,className:"es-filters-filter__toggle",children:p?F:b})]}),!!m&&e.jsx(T,{...m,children:e.jsx(B,{className:"es-filters-filter__information-icon",variant:"question"})})]}),!!o&&e.jsx("div",{className:"es-filters-filter__end-adornment",children:o})]}),!!p&&!!t&&e.jsx("div",{className:"es-filters-filter__content",children:t})]})},Y=({ref:s,...r})=>{const{children:t,className:l,style:n,sticky:a}=c({props:r,name:"ESFiltersFooter"});return e.jsx("div",{ref:s,className:i("es-filters-footer",a&&"es-filters-footer--sticky",l),style:n,children:t})},J=({ref:s,...r})=>{var o;const{className:t,label:l,count:n,...a}=c({props:r,name:"ESFiltersFormControlLabel"});return e.jsx(O,{ref:s,className:i("es-filters-form-control-label",t),label:e.jsxs(e.Fragment,{children:[l,e.jsx("span",{className:"es-filters-form-control-label__count caption",children:n})]}),...a,slotProps:{...a.slotProps,typography:{className:"body100",...(o=a.slotProps)==null?void 0:o.typography}}})},K=({ref:s,...r})=>{const{children:t,header:l,className:n,style:a,maxLines:o,labelShow:m,labelHide:x}=c({props:r,name:"ESFiltersFormGroup"}),[d,F]=N(!1),[b,p]=G(),{isScrollableY:g,isAtTop:z,isAtBottom:I}=H(b),L=w=>{p(w.elements().viewport??null)};return e.jsxs("div",{ref:s,className:i("es-filters-form-group",n),style:a,children:[!!l&&e.jsx("div",{className:"es-filters-form-group__header",children:l}),e.jsx(R,{className:i("es-filters-form-group__content",g&&"es-filters-form-group__content--scrollable",!z&&"es-filters-form-group__content--scroll-before",!I&&"es-filters-form-group__content--scroll-after"),color:"mono-a",events:{initialized:L},children:o&&!d?f.Children.toArray(t).slice(0,o):t}),!!o&&f.Children.count(t)>o&&e.jsx("div",{className:"es-filters-form-group__footer",children:e.jsx(D,{color:"var(--es-mono-a-a600)",component:"button",type:"button",underline:"none",variant:"caption",onClick:F,children:d?x:m})})]})},Q=({ref:s,...r})=>{const{children:t,className:l,style:n,onClear:a,labelFilters:o,labelReset:m}=c({props:r,name:"ESFiltersHeader"});return e.jsxs("div",{ref:s,className:i("es-filters-header",l),style:n,children:[e.jsxs("div",{className:"es-filters-header__title h5",children:[o,!!a&&e.jsx(h,{color:"tertiary",size:"300",variant:"text",onClick:a,children:m})]}),!!t&&e.jsx("div",{className:"es-filters-header__children",children:t})]})},Ve={tags:["autodocs"],component:k,parameters:{references:["Filters","FiltersContent","FiltersFilter","FiltersFooter","FiltersFormControlLabel","FiltersFormGroup","FiltersHeader","Search"]},argTypes:{FiltersFooterSticky:{name:"sticky",description:"Whether the footer should be sticky.",table:{category:"FiltersFooter"},control:{type:"boolean"}}},args:{FiltersFooterSticky:!1}},X=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],u={render:(s,r)=>{const[t,l]=f.useState(""),[n,a]=f.useState("");return e.jsxs(k,{style:{width:"336px",margin:"-1rem"},children:[e.jsx(Q,{onClear:()=>{},children:e.jsx(j,{placeholder:r.globals.locale==="ru"?"Поиск по фильтрам":"Search by filters",value:t,onChange:o=>l(o.target.value),onClear:()=>l("")})}),e.jsxs(V,{children:[e.jsx(S,{title:r.globals.locale==="ru"?"Мощность":"Power",children:e.jsx("div",{className:"px-8 pt-4 pb-8",children:e.jsxs(M,{children:[e.jsx(v,{fullWidth:!0,label:"От",size:"500"}),e.jsx(v,{fullWidth:!0,label:"До",size:"500"})]})})}),e.jsx(S,{endAdornment:e.jsx(P,{}),title:r.globals.locale==="ru"?"В наличии":"In stock"}),e.jsx(S,{TooltipProps:{title:r.globals.locale==="ru"?"Описание":"Description"},endAdornment:e.jsx(T,{placement:"top-end",title:r.globals.locale==="ru"?"Сбросить":"Reset",children:e.jsx(h,{color:"tertiary",size:"300",variant:"text",children:e.jsx(U,{container:!0,containerSize:"20px"})})}),title:r.globals.locale==="ru"?"Производители":"Manufacturers",children:e.jsx(K,{header:e.jsx(j,{placeholder:r.globals.locale==="ru"?"Найти":"Search",value:n,onChange:o=>a(o.target.value),onClear:()=>a("")}),maxLines:5,children:X.map(o=>e.jsx(J,{control:e.jsx(q,{color:"secondary",size:"medium",variant:"hybrid"}),count:10,label:r.globals.locale==="ru"?"Производитель":"Manufacturer"},o))})})]}),e.jsxs(Y,{sticky:s.FiltersFooterSticky,children:[e.jsx(h,{fullWidth:!0,color:"primary",size:"500",variant:"contained",children:r.globals.locale==="ru"?"Показать":"Apply"}),e.jsx(h,{"aria-label":r.globals.locale==="ru"?"Сбросить всё":"Reset all",color:"error",size:"500",variant:"outlined",children:e.jsx(A,{})})]})]})}},Ye=["Demo"];var y,_,C;u.parameters={...u.parameters,docs:{...(y=u.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: (args, context) => {
    const [search, setSearch] = useState('');
    const [manufacturersSearch, setManufacturersSearch] = useState('');

    return (
      <Filters style={{ width: '336px', margin: '-1rem' }}>
        <FiltersHeader onClear={() => {}}>
          <Search
            placeholder={context.globals.locale === 'ru' ? 'Поиск по фильтрам' : 'Search by filters'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch('')}
          />
        </FiltersHeader>
        <FiltersContent>
          <FiltersFilter title={context.globals.locale === 'ru' ? 'Мощность' : 'Power'}>
            <div className="px-8 pt-4 pb-8">
              <TextFieldGroup>
                <TextField fullWidth label="От" size="500" />
                <TextField fullWidth label="До" size="500" />
              </TextFieldGroup>
            </div>
          </FiltersFilter>
          <FiltersFilter endAdornment={<Switch />} title={context.globals.locale === 'ru' ? 'В наличии' : 'In stock'} />
          <FiltersFilter
            TooltipProps={{
              title: context.globals.locale === 'ru' ? 'Описание' : 'Description',
            }}
            endAdornment={
              <Tooltip placement="top-end" title={context.globals.locale === 'ru' ? 'Сбросить' : 'Reset'}>
                <Button color="tertiary" size="300" variant="text">
                  <IconCloseLineW350 container containerSize="20px" />
                </Button>
              </Tooltip>
            }
            title={context.globals.locale === 'ru' ? 'Производители' : 'Manufacturers'}
          >
            <FiltersFormGroup
              header={
                <Search
                  placeholder={context.globals.locale === 'ru' ? 'Найти' : 'Search'}
                  value={manufacturersSearch}
                  onChange={(e) => setManufacturersSearch(e.target.value)}
                  onClear={() => setManufacturersSearch('')}
                />
              }
              maxLines={5}
            >
              {ITEMS.map((item) => (
                <FiltersFormControlLabel
                  key={item}
                  control={<Checkbox color="secondary" size="medium" variant="hybrid" />}
                  count={10}
                  label={context.globals.locale === 'ru' ? 'Производитель' : 'Manufacturer'}
                />
              ))}
            </FiltersFormGroup>
          </FiltersFilter>
        </FiltersContent>
        <FiltersFooter sticky={args.FiltersFooterSticky}>
          <Button fullWidth color="primary" size="500" variant="contained">
            {context.globals.locale === 'ru' ? 'Показать' : 'Apply'}
          </Button>
          <Button
            aria-label={context.globals.locale === 'ru' ? 'Сбросить всё' : 'Reset all'}
            color="error"
            size="500"
            variant="outlined"
          >
            <IconTrashLineW500 />
          </Button>
        </FiltersFooter>
      </Filters>
    );
  },
}`,...(C=(_=u.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};export{u as Demo,Ye as __namedExportsOrder,Ve as default};
