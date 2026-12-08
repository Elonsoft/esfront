import{r,j as o}from"./iframe-DthC5g-h.js";import"./preload-helper-Dp1pzeXC.js";const f=s=>{const[e,n]=r.useState(null),[i,v]=r.useState(null),[p,d]=r.useState(!0);return r.useEffect(()=>{const c=a=>{n(a),d(!1)},l=a=>{v(a),d(!1)};navigator.geolocation.getCurrentPosition(c,l,s);const x=navigator.geolocation.watchPosition(c,l,s);return()=>{navigator.geolocation.clearWatch(x)}},[]),{position:e,error:i,loading:p}},E={tags:["autodocs"],title:"Hooks/useGeolocation",parameters:{references:["useGeolocation"]}},t={render:function(){const{position:e,error:n,loading:i}=f();return o.jsxs("div",{className:"body100",children:[!!i&&o.jsx("div",{children:"Loading..."}),!!e&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{children:["Latitude: ",e.coords.latitude]}),o.jsxs("div",{children:["Longitude: ",e.coords.longitude]})]}),!!n&&o.jsxs("div",{children:["Error: ",n.message]})]})}},L=["Demo"];var u,g,m;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: function Render() {
    const { position, error, loading } = useGeolocation();

    return (
      <div className="body100">
        {!!loading && <div>Loading...</div>}
        {!!position && (
          <>
            <div>Latitude: {position.coords.latitude}</div>
            <div>Longitude: {position.coords.longitude}</div>
          </>
        )}
        {!!error && <div>Error: {error.message}</div>}
      </div>
    );
  },
}`,...(m=(g=t.parameters)==null?void 0:g.docs)==null?void 0:m.source}}};export{t as Demo,L as __namedExportsOrder,E as default};
