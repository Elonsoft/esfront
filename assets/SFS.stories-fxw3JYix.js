import{j as e,r as g}from"./iframe-DthC5g-h.js";import{c as f}from"./clsx.m-CH7BE6MN.js";import{u as F}from"./useDefaultProps-BxTatoMT.js";import{I as J}from"./IconCloseLineW350-kS_-aWEz.js";import{I as K}from"./IconMagnify2LineW400-DYjQTG2c.js";import{T as v}from"./TextField-D9suS6d0.js";import{F as M}from"./FormFieldAdornment-gkIe44Ix.js";import{T as b}from"./Tooltip-D2R_JPkI.js";import{B as I}from"./Button-Bu6tCX1d.js";import{D as k}from"./Divider-D29IVYvM.js";import{I as Q,a as U,b as X,c as Y,d as Z}from"./IconSortOffLineW200-DOdM74yZ.js";import{S as $}from"./SortingMenu-b-QQ6gCe.js";import{I as ee}from"./IconCloseLineW600-ct36_F9L.js";import{D as ne}from"./Drawer-BxcqzEKq.js";import{C as te}from"./Chips-DPYnvOo4.js";import{C as D}from"./Chip-BcmbQ9qp.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-KcH3cGNf.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./Popper-C2jVnaAl.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-ClCbPWE7.js";import"./getReactElementRef-B5iA01R4.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./createTransition-DYRurcIr.js";import"./useTimeout-BYIoiukx.js";import"./useControlled-bVQcg145.js";import"./useEvent-Bnp0poA9.js";import"./ButtonBase-B1-ZjFr3.js";import"./OverlayScrollbars-Ch3G8sl_.js";import"./IconSortDescendingLineW200-etMO3wxA.js";import"./useMediaQuery-TP5mu27s.js";import"./Popover-CnI5ZZX6.js";import"./debounce-mYveAr4B.js";import"./ownerWindow-DZnlFwEW.js";import"./Modal-C_6DzCDM.js";import"./lockScroll-DuGQjS8C.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-WNWXC2Tk.js";import"./FocusTrap-BThq4UIF.js";import"./Grow-C_Rb8lKz.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./Link-DBckR-w9.js";import"./MenuItem-Drx2mQpD.js";import"./Kbd-DhGpwi_t.js";import"./InformationIcon-BMtFhm4u.js";import"./IconQuestionLineW200-DuhLS8bX.js";import"./IconInformationFillW200-B6kkzCUL.js";import"./Switch-CHzOak9c.js";import"./ListItemText-D4UYDndY.js";import"./Slide-CWLR0LSC.js";import"./IconChevronUpLineW200-CuofeDBl.js";import"./useBoolean-CSZGRaxv.js";import"./useResizeObserver-CLAnka_y.js";const H=({ref:p,...o})=>{const{className:n,style:s,children:a}=F({props:o,name:"ESSFS"});return e.jsx("div",{ref:p,className:f("es-sfs",n),style:s,children:a})},q=({ref:p,...o})=>{const{active:n,...s}=F({props:o,name:"ESSFSButton"});return e.jsx(I,{ref:p,color:"tertiary",size:"400",...s,className:f("es-sfs-button",n&&"es-sfs-button--active",s.className)})},se=({ref:p,...o})=>{const{className:n,children:s,style:a,labelDelete:i,iconDelete:d=e.jsx(Q,{container:!0,containerSize:"20px"}),onDelete:c,TooltipProps:x}=F({props:o,name:"ESSFSChips"});return e.jsxs("div",{ref:p,className:f("es-sfs-chips",n),style:a,children:[s,!!c&&e.jsx(b,{distance:2,placement:"left",title:i,...x,children:e.jsx(I,{rounded:!0,"aria-label":i,className:"es-sfs-chips__button",color:"tertiary",size:"300",variant:"text",onClick:c,children:d})})]})},re=g.memo(function({ref:o,...n}){var z,O,A;const{children:s,button:a,className:i,style:d,count:c,onReset:x,labelButton:t,labelHeader:l,labelClose:m,labelReset:u,iconFilters:h=e.jsx(U,{}),iconClose:C=e.jsx(ee,{}),FooterProps:S,TooltipProps:r}=F({props:n,name:"ESSFSFilters"}),[R,j]=g.useState(!1),y=()=>{j(!1)},_=()=>{j(!0)},T=e.jsx(b,{disableInteractive:!0,title:t,...r,slotProps:{...r==null?void 0:r.slotProps,popper:{...(z=r==null?void 0:r.slotProps)==null?void 0:z.popper,className:f("sm:hidden",(A=(O=r==null?void 0:r.slotProps)==null?void 0:O.popper)==null?void 0:A.className)}},children:e.jsxs(q,{active:!!c,className:"es-sfs-filters__button",onClick:_,children:[e.jsx("span",{className:"body100",children:t}),h,!!c&&e.jsx("span",{className:"es-sfs-button-badge es-sfs-filters__button-badge mini200",children:c})]})});return e.jsxs("div",{ref:o,className:f(i,"es-sfs-filters"),style:d,children:[a?a({open:R,setOpen:j}):T,e.jsxs(ne,{anchor:"right",className:"es-sfs-filters__drawer",open:R,onClose:y,children:[e.jsxs("div",{className:"es-sfs-filters__header h5",children:[l,e.jsx(I,{"aria-label":m,className:"es-sfs-filters__close-button",color:"tertiary",size:"500",onClick:y,children:C})]}),e.jsx("div",{className:"es-sfs-filters__container",children:s}),c?e.jsx("div",{className:"es-sfs-filters__footer",children:S?S.children:e.jsx(I,{fullWidth:!0,className:"es-sfs-filters__reset-button",color:"error",size:"600",variant:"outlined",onClick:x,children:u})}):null]})]})}),L=({ref:p,...o})=>{const{className:n,children:s,style:a,title:i}=F({props:o,name:"ESSFSFiltersGroup"});return e.jsxs("div",{ref:p,className:f("es-sfs-filters-group",n),style:a,children:[!!i&&e.jsx("div",{className:"es-sfs-filters-group__title body200-w40",children:i}),s]})},le=({ref:p,...o})=>{const{children:n,className:s,style:a}=F({props:o,name:"ESSFSRow"});return e.jsx("div",{ref:p,className:f("es-sfs-row",s),style:a,children:n})},oe=g.memo(function({ref:o,...n}){const{className:s,style:a,onClear:i,ariaLabel:d,labelClear:c,placeholder:x,iconClear:t=e.jsx(J,{}),iconSearch:l=e.jsx(K,{}),TooltipProps:m,...u}=F({props:n,name:"ESSFSSearch"});return e.jsx("div",{ref:o,className:f("es-sfs-search",s),style:a,children:e.jsx(v,{...u,fullWidth:!0,"aria-label":d,className:"es-sfs-search__input",endAdornment:i&&e.jsx(M,{position:"end",children:e.jsx(b,{disableInteractive:!0,enterDelay:300,enterNextDelay:300,title:c,...m,children:e.jsx(I,{disableTouchRipple:!0,"aria-label":c,className:"es-sfs-search__clear",color:"mono-a",size:"300",onClick:i,children:t})})}),placeholder:x,size:"400",startAdornment:e.jsx(M,{position:"start",children:l}),variant:"outlined"})})}),w=g.memo(function({ref:o,...n}){var R,j,y,_;const{className:s,style:a,options:i,labelButton:d,iconSort:c=e.jsx(X,{}),iconAsc:x=e.jsx(Y,{container:!0,containerSize:"16px"}),iconDesc:t=e.jsx(Z,{container:!0,containerSize:"16px"}),TooltipProps:l,...m}=F({props:n,name:"ESSFSSorting"}),u=m.multiple?m.value:m.value?[m.value]:[],[h,C]=g.useState(null),S=()=>{C(null)},r=T=>{C(T.currentTarget)};return e.jsxs("div",{ref:o,className:f("es-sfs-sorting",s),style:a,children:[e.jsx(b,{disableInteractive:!0,title:d,...l,slotProps:{...l==null?void 0:l.slotProps,popper:{...(R=l==null?void 0:l.slotProps)==null?void 0:R.popper,className:f("sm:hidden",(y=(j=l==null?void 0:l.slotProps)==null?void 0:j.popper)==null?void 0:y.className)}},children:e.jsxs(q,{active:!!u[0],className:"es-sfs-sorting__button",onClick:r,children:[e.jsx("span",{className:"body100",children:u.length===1?(_=i.find(T=>T.value===u[0].value))==null?void 0:_.label:d}),c,u.length===1&&e.jsx("span",{className:"es-sfs-button-badge es-sfs-sorting__button-badge",children:u[0].direction==="asc"?x:t}),u.length>1&&e.jsx("span",{className:"es-sfs-button-badge  es-sfs-sorting__button-badge mini200",children:u.length})]})}),e.jsx($,{PopoverProps:{anchorEl:h,anchorOrigin:{vertical:"bottom",horizontal:"right"},open:!!h,transformOrigin:{vertical:"top",horizontal:"right"},onClose:S},options:i,...m})]})}),B=[{label:"Кол-во квартир",value:"byCount",labelAsc:"0–9",labelDesc:"9–0"},{label:"Площадь",value:"bySquare",labelAsc:"0–9",labelDesc:"9–0"},{label:"Срок сдачи",value:"byRent"},{label:"Старт продаж",value:"bySalesStart"},{label:"Дата создания",value:"byCreationDate"},{label:"Новизна",value:"byNewest"}],P=[{label:"Number of apartments",value:"byCount",labelAsc:"0–9",labelDesc:"9–0"},{label:"Square",value:"bySquare",labelAsc:"0–9",labelDesc:"9–0"},{label:"Deadline",value:"byRent"},{label:"Start of sales",value:"bySalesStart"},{label:"Date of creation",value:"byCreationDate"},{label:"Novelty",value:"byNewest"}],fn={tags:["autodocs"],component:H,parameters:{references:["SFS","SFSChips","SFSFilters","SFSFiltersGroup","SFSRow","SFSSearch","SFSSorting"]},argTypes:{SFSSortingMultiple:{name:"SFSSorting.multiple",description:"If `true`, multiple options can be selected.",control:{type:"boolean"}}}},N={placement:"top",distance:2},E={render:function(o,{globals:{locale:n}}){const[s,a]=g.useState(""),[i,d]=g.useState(null),[c,x]=g.useState([]),[t,l]=g.useState({1:"",2:"",3:"",4:"",5:"",6:""}),m=r=>{a(r.currentTarget.value)},u=()=>{a("")},h=r=>{l({...t,[r.target.name]:r.target.value})},C=()=>{l({1:"",2:"",3:"",4:"",5:"",6:""})},S=r=>()=>{l({...t,[r]:""})};return e.jsxs(H,{children:[e.jsxs(le,{children:[e.jsx(oe,{value:s,onChange:m,onClear:s?u:void 0}),!!s&&e.jsx(k,{flexItem:!0,orientation:"vertical",style:{color:"var(--es-mono-a-a200)",margin:"8px 0"}}),o.SFSSortingMultiple?e.jsx(w,{multiple:!0,options:n==="ru"?B:P,value:c,onChange:x},"1"):e.jsx(w,{options:n==="ru"?B:P,value:i,onChange:d},"2"),e.jsx(k,{orientation:"vertical"}),e.jsxs(re,{count:Object.values(t).filter(Boolean).length,onReset:C,children:[e.jsxs(L,{title:n==="ru"?"Основное":"General",children:[e.jsx(v,{label:n==="ru"?"Ответственный":"Responsible",name:"1",size:"600",value:t[1],onChange:h}),e.jsx(v,{label:n==="ru"?"Создатель":"Author",name:"2",size:"600",value:t[2],onChange:h}),e.jsx(v,{label:n==="ru"?"Статус задачи":"Task status",name:"3",size:"600",value:t[3],onChange:h}),e.jsx(v,{label:n==="ru"?"Этап выполнения":"Execution stage",name:"4",size:"600",value:t[4],onChange:h})]}),e.jsxs(L,{title:n==="ru"?"Другое":"Other",children:[e.jsx(v,{label:n==="ru"?"Срок выполнения":"Deadline",name:"5",size:"600",value:t[5],onChange:h}),e.jsx(v,{label:n==="ru"?"Закрытие":"Closure",name:"6",size:"600",value:t[6],onChange:h})]})]})]}),!!Object.values(t).filter(Boolean).length&&e.jsx(se,{onDelete:C,children:e.jsxs(te,{children:[!!t[1]&&e.jsx(b,{...N,title:n==="ru"?"Ответственный":"Responsible",children:e.jsx(D,{tabIndex:0,onDelete:S("1"),children:t[1]})}),!!t[2]&&e.jsx(b,{...N,title:n==="ru"?"Создатель":"Author",children:e.jsx(D,{tabIndex:0,onDelete:S("2"),children:t[2]})}),!!t[3]&&e.jsx(b,{...N,title:n==="ru"?"Статус задачи":"Task status",children:e.jsx(D,{tabIndex:0,onDelete:S("3"),children:t[3]})}),!!t[4]&&e.jsx(b,{...N,title:n==="ru"?"Этап выполнения":"Execution stage",children:e.jsx(D,{tabIndex:0,onDelete:S("4"),children:t[4]})}),!!t[5]&&e.jsx(b,{...N,title:n==="ru"?"Срок выполнения":"Deadline",children:e.jsx(D,{tabIndex:0,onDelete:S("5"),children:t[5]})}),!!t[6]&&e.jsx(b,{...N,title:n==="ru"?"Закрытие":"Closure",children:e.jsx(D,{tabIndex:0,onDelete:S("6"),children:t[6]})})]})})]})}},xn=["Demo"];var W,G,V;E.parameters={...E.parameters,docs:{...(W=E.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: function Render(args, { globals: { locale } }) {
    const [search, setSearch] = useState('');

    const [value, setValue] = useState<SortingMenuValue | null>(null);
    const [values, setValues] = useState<SortingMenuValue[]>([]);
    const [filters, setFilters] = useState<Record<string, any>>({
      '1': '',
      '2': '',
      '3': '',
      '4': '',
      '5': '',
      '6': '',
    });

    const onSearchChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setSearch(e.currentTarget.value);
    };

    const onClearSearch = () => {
      setSearch('');
    };

    const onFiltersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const onFiltersReset = () => {
      setFilters({
        '1': '',
        '2': '',
        '3': '',
        '4': '',
        '5': '',
        '6': '',
      });
    };

    const onFilterReset = (name: string) => () => {
      setFilters({
        ...filters,
        [name]: '',
      });
    };

    return (
      <SFS>
        <SFSRow>
          <SFSSearch value={search} onChange={onSearchChange} onClear={search ? onClearSearch : undefined} />
          {!!search && (
            <Divider flexItem orientation="vertical" style={{ color: 'var(--es-mono-a-a200)', margin: '8px 0' }} />
          )}
          {args.SFSSortingMultiple ? (
            <SFSSorting
              key="1"
              multiple
              options={locale === 'ru' ? sortingOptionsRu : sortingOptionsEn}
              value={values}
              onChange={setValues}
            />
          ) : (
            <SFSSorting
              key="2"
              options={locale === 'ru' ? sortingOptionsRu : sortingOptionsEn}
              value={value}
              onChange={setValue}
            />
          )}
          <Divider orientation="vertical" />
          <SFSFilters count={Object.values(filters).filter(Boolean).length} onReset={onFiltersReset}>
            <SFSFiltersGroup title={locale === 'ru' ? 'Основное' : 'General'}>
              <TextField
                label={locale === 'ru' ? 'Ответственный' : 'Responsible'}
                name="1"
                size="600"
                value={filters['1']}
                onChange={onFiltersChange}
              />
              <TextField
                label={locale === 'ru' ? 'Создатель' : 'Author'}
                name="2"
                size="600"
                value={filters['2']}
                onChange={onFiltersChange}
              />
              <TextField
                label={locale === 'ru' ? 'Статус задачи' : 'Task status'}
                name="3"
                size="600"
                value={filters['3']}
                onChange={onFiltersChange}
              />
              <TextField
                label={locale === 'ru' ? 'Этап выполнения' : 'Execution stage'}
                name="4"
                size="600"
                value={filters['4']}
                onChange={onFiltersChange}
              />
            </SFSFiltersGroup>
            <SFSFiltersGroup title={locale === 'ru' ? 'Другое' : 'Other'}>
              <TextField
                label={locale === 'ru' ? 'Срок выполнения' : 'Deadline'}
                name="5"
                size="600"
                value={filters['5']}
                onChange={onFiltersChange}
              />
              <TextField
                label={locale === 'ru' ? 'Закрытие' : 'Closure'}
                name="6"
                size="600"
                value={filters['6']}
                onChange={onFiltersChange}
              />
            </SFSFiltersGroup>
          </SFSFilters>
        </SFSRow>
        {!!Object.values(filters).filter(Boolean).length && (
          <SFSChips onDelete={onFiltersReset}>
            <Chips>
              {!!filters['1'] && (
                <Tooltip {...ChipTooltipProps} title={locale === 'ru' ? 'Ответственный' : 'Responsible'}>
                  <Chip tabIndex={0} onDelete={onFilterReset('1')}>
                    {filters['1']}
                  </Chip>
                </Tooltip>
              )}
              {!!filters['2'] && (
                <Tooltip {...ChipTooltipProps} title={locale === 'ru' ? 'Создатель' : 'Author'}>
                  <Chip tabIndex={0} onDelete={onFilterReset('2')}>
                    {filters['2']}
                  </Chip>
                </Tooltip>
              )}
              {!!filters['3'] && (
                <Tooltip {...ChipTooltipProps} title={locale === 'ru' ? 'Статус задачи' : 'Task status'}>
                  <Chip tabIndex={0} onDelete={onFilterReset('3')}>
                    {filters['3']}
                  </Chip>
                </Tooltip>
              )}
              {!!filters['4'] && (
                <Tooltip {...ChipTooltipProps} title={locale === 'ru' ? 'Этап выполнения' : 'Execution stage'}>
                  <Chip tabIndex={0} onDelete={onFilterReset('4')}>
                    {filters['4']}
                  </Chip>
                </Tooltip>
              )}
              {!!filters['5'] && (
                <Tooltip {...ChipTooltipProps} title={locale === 'ru' ? 'Срок выполнения' : 'Deadline'}>
                  <Chip tabIndex={0} onDelete={onFilterReset('5')}>
                    {filters['5']}
                  </Chip>
                </Tooltip>
              )}
              {!!filters['6'] && (
                <Tooltip {...ChipTooltipProps} title={locale === 'ru' ? 'Закрытие' : 'Closure'}>
                  <Chip tabIndex={0} onDelete={onFilterReset('6')}>
                    {filters['6']}
                  </Chip>
                </Tooltip>
              )}
            </Chips>
          </SFSChips>
        )}
      </SFS>
    );
  },
}`,...(V=(G=E.parameters)==null?void 0:G.docs)==null?void 0:V.source}}};export{E as Demo,xn as __namedExportsOrder,fn as default};
