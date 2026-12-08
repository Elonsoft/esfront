import{j as s,r as o}from"./iframe-DthC5g-h.js";import{A as g}from"./AutocompleteField-BUMoPTW1.js";import{c as D}from"./clsx.m-CH7BE6MN.js";import{u as z}from"./useDefaultProps-BxTatoMT.js";import"./preload-helper-Dp1pzeXC.js";import"./useControlled-bVQcg145.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./FormFieldAdornment-gkIe44Ix.js";import"./AutocompleteMenu-DYYOXKNu.js";import"./Popper-C2jVnaAl.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-ClCbPWE7.js";import"./getReactElementRef-B5iA01R4.js";import"./IconMagnify2LineW400-DYjQTG2c.js";import"./SvgIcon-KcH3cGNf.js";import"./IconCloseLineW350-kS_-aWEz.js";import"./useRefState-BOPej6ig.js";import"./useForceUpdate-BSuokDNp.js";import"./lockScroll-DuGQjS8C.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerWindow-DZnlFwEW.js";import"./useIntersectionObserver-B1khf82c.js";import"./TooltipEllipsis-DuqiajOg.js";import"./useOverflow-BJxVrekv.js";import"./useEvent-Bnp0poA9.js";import"./useResizeObserver-CLAnka_y.js";import"./useMutationObserver-BiMpCvEO.js";import"./Tooltip-D2R_JPkI.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./createTransition-DYRurcIr.js";import"./useTimeout-BYIoiukx.js";import"./Grow-C_Rb8lKz.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./FocusTrap-BThq4UIF.js";import"./ClickAwayListener-DNowrlQv.js";import"./TextField-D9suS6d0.js";import"./Button-Bu6tCX1d.js";import"./ButtonBase-B1-ZjFr3.js";import"./SpinnerRing-BQbm7Dtb.js";import"./OverlayScrollbars-Ch3G8sl_.js";import"./MenuItem-Drx2mQpD.js";import"./Checkbox-C0DTq82_.js";import"./SwitchBase-B2idssbw.js";import"./Divider-D29IVYvM.js";const H=({ref:t,...e})=>{const{className:n,style:a,children:r}=z({props:e,name:"ESAutocompleteMenuFooter"});return s.jsx("div",{ref:t,className:D(n,"es-autocomplete-menu-footer","caption"),style:a,children:r})},N=({ref:t,...e})=>{const{className:n,style:a,children:r}=z({props:e,name:"ESAutocompleteMenuHeader"});return s.jsx("div",{ref:t,className:D(n,"es-autocomplete-menu-header","caption"),style:a,children:r})},d={en:[],ru:[]};for(let t=0;t<25;t++)d.en.push({id:t+1,name:`John Doe ${t+1}`}),d.ru.push({id:t+1,name:`Иванов Иван ${t+1}`});const x=t=>t.id,v=t=>t.name,_=t=>s.jsx("i",{children:t.name}),$=t=>s.jsx("span",{children:t.map((e,n)=>s.jsxs(s.Fragment,{children:[s.jsx("i",{children:e.name},e.id),n<t.length-1&&", "]}))}),Ne={tags:["autodocs"],component:g,parameters:{references:["Autocomplete","AutocompleteField","AutocompleteMenu","AutocompleteMenuFooter","AutocompleteMenuHeader","MenuGroup"]},argTypes:{MenuGroupPaddingBottom:{name:"paddingBottom",description:"The bottom padding of the `MenuGroup` component.",table:{category:"MenuGroup",defaultValue:{summary:"l"}},options:["s","m","l"],control:{type:"select"}},MenuGroupSticky:{name:"sticky",description:"The sticky of the `MenuGroup` component.",table:{category:"MenuGroup"},control:{type:"boolean"}},multiple:{control:{type:"boolean"}},inlineSearch:{control:{type:"boolean"}},closeAfterSelect:{control:{type:"boolean"}},header:{control:{type:"text"}},footer:{control:{type:"text"}},disabled:{control:{type:"boolean"}},required:{control:{type:"boolean"}},error:{control:{type:"boolean"}},size:{options:["400","500","600","700","800","900","1000"],control:{type:"select"}},helperText:{control:{type:"text"}},placeholder:{control:{type:"text"}},InputProps:{table:{disable:!0}},InputLabelProps:{table:{disable:!0}},FormHelperTextProps:{table:{disable:!0}},value:{table:{disable:!0}},getDisplayValue:{table:{disable:!0}},getOptionDisabled:{table:{disable:!0}},getOptionLabel:{table:{disable:!0}},getOptionValue:{table:{disable:!0}},loading:{table:{disable:!0}},options:{table:{disable:!0}}}},b={render:function(e,{globals:{locale:n}}){const[a,r]=o.useState([]),[p,l]=o.useState(!1),[c,u]=o.useState(null),[m,y]=o.useState([]),[O,C]=o.useState(""),I=i=>{u(i),e.inlineSearch&&i&&C(i.name)},q=i=>{y(i)};o.useEffect(()=>{r(d[n]),C(""),l(!1)},[n]);const f=o.useRef(null);o.useEffect(()=>(l(!0),f.current=setTimeout(()=>{r(d[n].filter(i=>i.name.toLowerCase().includes(O.toLowerCase()))),l(!1)},1e3),()=>{f.current&&(clearTimeout(f.current),f.current=null)}),[O]);const A={closeAfterSelect:e.closeAfterSelect,disabled:e.disabled,error:e.error,header:e.header&&s.jsx(N,{children:e.header}),footer:e.footer&&s.jsx(H,{children:e.footer}),fullWidth:!0,inlineSearch:e.inlineSearch,getOptionLabel:v,getOptionValue:x,helperText:e.helperText,loading:p,options:a,placeholder:e.placeholder,required:e.required,size:e.size,variant:e.variant,InputProps:{SearchProps:{value:O,onChange:i=>C(i.target.value)}},onBlur:e.onBlur};return s.jsx("div",{style:{maxWidth:"500px"},children:e.multiple?s.jsx(g,{multiple:!0,label:n==="en"?"Users":"Пользователи",value:m,onChange:q,...A}):s.jsx(g,{label:n==="en"?"Users":"Пользователи",value:c,onChange:I,...A})})}},h={render:function(e,{globals:{locale:n}}){const[a,r]=o.useState([]),[p,l]=o.useState([]),c=u=>{l(u)};return o.useEffect(()=>{r(d[n])},[n]),s.jsx("div",{style:{maxWidth:"500px"},children:s.jsx(g,{fullWidth:!0,multiple:!0,MenuGroupProps:{paddingBottom:e.MenuGroupPaddingBottom,sticky:e.MenuGroupSticky},getOptionLabel:v,getOptionValue:x,groupBy:u=>{const m=Math.floor(u.id/10);return`${m*10} - ${(m+1)*10-1}`},label:n==="en"?"Users":"Пользователи",options:a,value:p,onChange:c})})}},U={render:function(e,{globals:{locale:n}}){const[a,r]=o.useState([]),[p,l]=o.useState([]),c=u=>{l(u)};return o.useEffect(()=>{r(d[n])},[n]),s.jsx("div",{style:{maxWidth:"500px"},children:s.jsx(g,{fullWidth:!0,multiple:!0,getDisplayValue:$,getOptionLabel:_,getOptionValue:x,label:n==="en"?"Users":"Пользователи",options:a,value:p,onChange:c})})}},S={render:function(e,{globals:{locale:n}}){const[a,r]=o.useState(!1),[p,l]=o.useState([]),[c,u]=o.useState([]),m=y=>{u(y)};return o.useEffect(()=>{l(d[n])},[n]),s.jsx("div",{style:{maxWidth:"500px"},children:s.jsx(g,{fullWidth:!0,multiple:!0,InputProps:{onOpen:()=>r(!0),onClose:()=>r(!1)},getOptionLabel:v,getOptionValue:x,label:n==="en"?"Users":"Пользователи",open:a,options:p,value:c,onChange:m})})}},_e=["Demo","Groups","Customization","Controlled"];var M,L,E;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: function Render(args: Args, { globals: { locale } }: StoryContext<unknown>) {
    const [options, setOptions] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    const [user, setUser] = useState<User | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [search, setSearch] = useState('');

    const onChange = (user: User | null) => {
      setUser(user);

      if (args.inlineSearch && user) {
        setSearch(user.name);
      }
    };

    const onChangeUsers = (users: User[]) => {
      setUsers(users);
    };

    useEffect(() => {
      setOptions(USERS[locale as 'en' | 'ru']);
      setSearch('');
      setLoading(false);
    }, [locale]);

    const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      setLoading(true);

      timeout.current = setTimeout(() => {
        setOptions(USERS[locale as 'en' | 'ru'].filter((e) => e.name.toLowerCase().includes(search.toLowerCase())));
        setLoading(false);
      }, 1000);

      return () => {
        if (timeout.current) {
          clearTimeout(timeout.current);
          timeout.current = null;
        }
      };
    }, [search]);

    const props: Pick<
      AutocompleteFieldProps<any>,
      | 'closeAfterSelect'
      | 'disabled'
      | 'error'
      | 'inlineSearch'
      | 'header'
      | 'footer'
      | 'fullWidth'
      | 'getOptionLabel'
      | 'getOptionValue'
      | 'helperText'
      | 'loading'
      | 'options'
      | 'placeholder'
      | 'required'
      | 'size'
      | 'variant'
      | 'InputProps'
      | 'onBlur'
    > = {
      closeAfterSelect: args.closeAfterSelect,
      disabled: args.disabled,
      error: args.error,
      header: args.header && <AutocompleteMenuHeader>{args.header}</AutocompleteMenuHeader>,
      footer: args.footer && <AutocompleteMenuFooter>{args.footer}</AutocompleteMenuFooter>,
      fullWidth: true,
      inlineSearch: args.inlineSearch,
      getOptionLabel: getUserLabel,
      getOptionValue: getUserValue,
      helperText: args.helperText,
      loading,
      options,
      placeholder: args.placeholder,
      required: args.required,
      size: args.size,
      variant: args.variant,
      InputProps: {
        SearchProps: {
          value: search,
          onChange: (e) => setSearch(e.target.value),
        },
      },
      onBlur: args.onBlur,
    };

    return (
      <div style={{ maxWidth: '500px' }}>
        {args.multiple ? (
          <AutocompleteField<User>
            multiple
            label={locale === 'en' ? 'Users' : 'Пользователи'}
            value={users}
            onChange={onChangeUsers}
            {...props}
          />
        ) : (
          <AutocompleteField
            label={locale === 'en' ? 'Users' : 'Пользователи'}
            value={user}
            onChange={onChange}
            {...props}
          />
        )}
      </div>
    );
  },
}`,...(E=(L=b.parameters)==null?void 0:L.docs)==null?void 0:E.source}}};var V,R,j,P,W;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: function Render(args: Args, { globals: { locale } }: StoryContext<unknown>) {
    const [options, setOptions] = useState<User[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    const onChangeUsers = (users: User[]) => {
      setUsers(users);
    };

    useEffect(() => {
      setOptions(USERS[locale as 'en' | 'ru']);
    }, [locale]);

    return (
      <div style={{ maxWidth: '500px' }}>
        <AutocompleteField<User>
          fullWidth
          multiple
          MenuGroupProps={{
            paddingBottom: args.MenuGroupPaddingBottom,
            sticky: args.MenuGroupSticky,
          }}
          getOptionLabel={getUserLabel}
          getOptionValue={getUserValue}
          groupBy={(user) => {
            const base = Math.floor(user.id / 10);
            return \`\${base * 10} - \${(base + 1) * 10 - 1}\`;
          }}
          label={locale === 'en' ? 'Users' : 'Пользователи'}
          options={options}
          value={users}
          onChange={onChangeUsers}
        />
      </div>
    );
  },
}`,...(j=(R=h.parameters)==null?void 0:R.docs)==null?void 0:j.source},description:{story:"We can group the options with the `groupBy` prop. Make sure that the options are also sorted with the same dimension that they are grouped by, otherwise, you will notice duplicate headers.",...(W=(P=h.parameters)==null?void 0:P.docs)==null?void 0:W.description}}};var T,F,G;U.parameters={...U.parameters,docs:{...(T=U.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: function Render(_args: Args, { globals: { locale } }: StoryContext<unknown>) {
    const [options, setOptions] = useState<User[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    const onChangeUsers = (users: User[]) => {
      setUsers(users);
    };

    useEffect(() => {
      setOptions(USERS[locale as 'en' | 'ru']);
    }, [locale]);

    return (
      <div style={{ maxWidth: '500px' }}>
        <AutocompleteField<User>
          fullWidth
          multiple
          getDisplayValue={getUsersDisplayValue}
          getOptionLabel={getUserLabelReactNode}
          getOptionValue={getUserValue}
          label={locale === 'en' ? 'Users' : 'Пользователи'}
          options={options}
          value={users}
          onChange={onChangeUsers}
        />
      </div>
    );
  },
}`,...(G=(F=U.parameters)==null?void 0:F.docs)==null?void 0:G.source}}};var B,k,w;S.parameters={...S.parameters,docs:{...(B=S.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: function Render(_args: Args, { globals: { locale } }: StoryContext<unknown>) {
    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState<User[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    const onChangeUsers = (users: User[]) => {
      setUsers(users);
    };

    useEffect(() => {
      setOptions(USERS[locale as 'en' | 'ru']);
    }, [locale]);

    return (
      <div style={{ maxWidth: '500px' }}>
        <AutocompleteField<User>
          fullWidth
          multiple
          InputProps={{ onOpen: () => setOpen(true), onClose: () => setOpen(false) }}
          getOptionLabel={getUserLabel}
          getOptionValue={getUserValue}
          label={locale === 'en' ? 'Users' : 'Пользователи'}
          open={open}
          options={options}
          value={users}
          onChange={onChangeUsers}
        />
      </div>
    );
  },
}`,...(w=(k=S.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};export{S as Controlled,U as Customization,b as Demo,h as Groups,_e as __namedExportsOrder,Ne as default};
