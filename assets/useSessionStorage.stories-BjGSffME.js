import{r as a,j as m}from"./iframe-DthC5g-h.js";import{T as w}from"./TextField-D9suS6d0.js";import{B as z}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./ButtonBase-B1-ZjFr3.js";const I=(e,t,d)=>{const{raw:s=!0,writeInitialValue:o,serializer:n=JSON.stringify,deserializer:g=JSON.parse}={},u=a.useMemo(()=>{try{const r=window.sessionStorage.getItem(e);return r!==null?s?r:g(r):t??null}catch{return t}},[e]),[p,l]=a.useState(()=>({key:e,value:u}));p.key!==e&&l({key:e,value:u});const x=p.key===e?p.value:u;a.useEffect(()=>{if(o)try{window.sessionStorage.getItem(e)===null&&window.sessionStorage.setItem(e,s?t:n(t))}catch{}},[e]);const f=a.useCallback(r=>{window.sessionStorage.setItem(e,s?r:n(r)),l({key:e,value:r})},[e,s,n]),h=a.useCallback(()=>{window.sessionStorage.removeItem(e),o&&window.sessionStorage.setItem(e,s?t:n(t)),l({key:e,value:t})},[e,s,n,t,o]);return[x,f,h]},H={tags:["autodocs"],title:"Hooks/useSessionStorage",parameters:{references:["useSessionStorage"]}},i={render:function(){const[t,d,s]=I("useSessionStorage","");return m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"360px"},children:[m.jsx(w,{fullWidth:!0,"aria-label":"SessionStorage",helperText:"This input's value is saved inside the sessionStorage in 'useSessionStorage' key.",size:"500",value:t||"",variant:"outlined",onChange:o=>d(o.target.value)}),m.jsx(z,{color:"primary",size:"400",variant:"contained",onClick:()=>s(),children:"Remove"})]})}},M=["Demo"];var c,S,v;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: function Render() {
    const [value, update, remove] = useSessionStorage('useSessionStorage', '');

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '360px' }}>
        <TextField
          fullWidth
          aria-label="SessionStorage"
          helperText="This input's value is saved inside the sessionStorage in 'useSessionStorage' key."
          size="500"
          value={value || ''}
          variant="outlined"
          onChange={(event) => update(event.target.value)}
        />
        <Button color="primary" size="400" variant="contained" onClick={() => remove()}>
          Remove
        </Button>
      </div>
    );
  },
}`,...(v=(S=i.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};export{i as Demo,M as __namedExportsOrder,H as default};
