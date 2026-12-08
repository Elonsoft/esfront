import{r as p,j as u}from"./iframe-DthC5g-h.js";import{T as R}from"./TextField-D9suS6d0.js";import{B as y}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./clsx.m-CH7BE6MN.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./ButtonBase-B1-ZjFr3.js";function T(o,n,e){const i=[];return i.push(`${encodeURIComponent(o)}=${encodeURIComponent(n)}`),e!=null&&e.expires&&i.push(`expires=${e.expires}`),e!=null&&e.maxAge&&i.push(`max-age=${e.maxAge}`),e!=null&&e.path&&i.push(`path=${e.path}`),e!=null&&e.domain&&i.push(`domain=${e.domain}`),e!=null&&e.secure&&i.push("secure"),e!=null&&e.sameSite&&i.push(`samesite=${e.sameSite}`),i.join("; ")}function s(o,n,e){document.cookie=T(o,n,e)}function k(o){const n=document.cookie.split("; ").find(e=>e.startsWith(`${encodeURIComponent(o)}=`));return n?decodeURIComponent(n.slice(n.indexOf("=")+1)):null}const $=(o,n,e)=>{const{writeInitialValue:i,writeInitialValueAttributes:r}={},d=p.useMemo(()=>{try{const c=k(o);return c!==null?c:n??null}catch{return n}},[o]),[a,m]=p.useState(()=>({name:o,value:d}));a.name!==o&&m({name:o,value:d});const C=a.name===o?a.value:d;p.useEffect(()=>{if(i)try{k(o)===null&&s(o,n,r)}catch{}},[o]);const v=p.useCallback((c,g)=>{s(o,c,g),m({name:o,value:c})},[o]),h=p.useCallback(()=>{s(o,"",{expires:new Date(0).toUTCString()}),i&&s(o,n,r),m({name:o,value:n})},[o,n,i,r]);return[C,v,h]},H={tags:["autodocs"],title:"Hooks/useCookie",parameters:{references:["useCookie"]}},l={render:function(){const[n,e,i]=$("useCookie","");return u.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"360px"},children:[u.jsx(R,{fullWidth:!0,"aria-label":"Cookie",helperText:"This input's value is saved inside the 'useCookie' cookie.",size:"500",value:n,variant:"outlined",onChange:r=>e(r.target.value)}),u.jsx(y,{color:"primary",size:"400",variant:"contained",onClick:i,children:"Remove cookie"})]})}},M=["Demo"];var t,f,x;l.parameters={...l.parameters,docs:{...(t=l.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: function Render() {
    const [cookie, updateCookie, removeCookie] = useCookie('useCookie', '');

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '360px' }}>
        <TextField
          fullWidth
          aria-label="Cookie"
          helperText="This input's value is saved inside the 'useCookie' cookie."
          size="500"
          value={cookie}
          variant="outlined"
          onChange={(event) => updateCookie(event.target.value)}
        />
        <Button color="primary" size="400" variant="contained" onClick={removeCookie}>
          Remove cookie
        </Button>
      </div>
    );
  },
}`,...(x=(f=l.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};export{l as Demo,M as __namedExportsOrder,H as default};
