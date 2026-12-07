import{r as s,j as p}from"./iframe-BXfFBSsg.js";import{T as w}from"./TextField-DrHzjL5Q.js";import{B as L}from"./Button-gmEqCd2C.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useId-BQg86HGZ.js";import"./FormFieldHelperText-BOuvdR36.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-CWAmeWSN.js";import"./useForkRef-264y7rVk.js";import"./FormFieldLabel-C9qO-ESM.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./ButtonBase-BuIFCeeh.js";const z=(e,t,m)=>{const{raw:r=!0,writeInitialValue:a,serializer:n=JSON.stringify,deserializer:S=JSON.parse}={},i=s.useMemo(()=>{try{const o=window.localStorage.getItem(e);return o!==null?r?o:S(o):t??null}catch{return t}},[e]),[c,u]=s.useState(()=>({key:e,value:i}));c.key!==e&&u({key:e,value:i});const x=c.key===e?c.value:i;s.useEffect(()=>{if(a)try{window.localStorage.getItem(e)===null&&window.localStorage.setItem(e,r?t:n(t))}catch{}},[e]);const f=s.useCallback(o=>{window.localStorage.setItem(e,r?o:n(o)),u({key:e,value:o})},[e,r,n]),h=s.useCallback(()=>{window.localStorage.removeItem(e),a&&window.localStorage.setItem(e,r?t:n(t)),u({key:e,value:t})},[e,r,n,t,a]);return[x,f,h]},_={tags:["autodocs"],title:"Hooks/useLocalStorage",parameters:{references:["useLocalStorage"]}},l={render:function(){const[t,m,r]=z("useLocalStorage","");return p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"360px"},children:[p.jsx(w,{fullWidth:!0,"aria-label":"LocalStorage",helperText:"This input's value is saved inside the localStorage in 'useLocalStorage' key.",size:"500",value:t||"",variant:"outlined",onChange:a=>m(a.target.value)}),p.jsx(L,{color:"primary",size:"400",variant:"contained",onClick:()=>r(),children:"Remove"})]})}},H=["Demo"];var d,v,g;l.parameters={...l.parameters,docs:{...(d=l.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: function Render() {
    const [value, update, remove] = useLocalStorage('useLocalStorage', '');

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '360px' }}>
        <TextField
          fullWidth
          aria-label="LocalStorage"
          helperText="This input's value is saved inside the localStorage in 'useLocalStorage' key."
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
}`,...(g=(v=l.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};export{l as Demo,H as __namedExportsOrder,_ as default};
