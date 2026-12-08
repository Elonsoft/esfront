import{r as a,j as s}from"./iframe-DthC5g-h.js";import"./preload-helper-Dp1pzeXC.js";const c=e=>(window.addEventListener("online",e),window.addEventListener("offline",e),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",e)}),d=()=>navigator.onLine,u=()=>!1,m=()=>a.useSyncExternalStore(c,d,u),p={tags:["autodocs"],title:"Hooks/useOnLine",parameters:{references:["useOnLine"]}},n={render:function(){const i=m();return s.jsxs("div",{className:"body100",children:["Network status is ",s.jsx("b",{children:i?"ONLINE":"OFFLINE"}),"."]})}},E=["Demo"];var r,t,o;n.parameters={...n.parameters,docs:{...(r=n.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: function Render() {
    const isOnLine = useOnLine();

    return (
      <div className="body100">
        Network status is <b>{isOnLine ? 'ONLINE' : 'OFFLINE'}</b>.
      </div>
    );
  },
}`,...(o=(t=n.parameters)==null?void 0:t.docs)==null?void 0:o.source}}};export{n as Demo,E as __namedExportsOrder,p as default};
