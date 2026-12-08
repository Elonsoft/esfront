import{r as u,j as n}from"./iframe-DthC5g-h.js";import{u as a}from"./useDocumentEventListener-DmbrFT2Z.js";import"./preload-helper-Dp1pzeXC.js";const l={tags:["autodocs"],title:"Hooks/useDocumentEventListener",parameters:{references:["useDocumentEventListener"]}},e={render:function(){const[t,c]=u.useState(0);return a("click",()=>{c(t+1)}),n.jsxs("div",{className:"body100",children:["Count of clicks on this page: ",n.jsx("b",{children:t}),"."]})}},f=["Demo"];var s,o,r;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: function Render() {
    const [count, setCount] = useState(0);

    useDocumentEventListener('click', () => {
      setCount(count + 1);
    });

    return (
      <div className="body100">
        Count of clicks on this page: <b>{count}</b>.
      </div>
    );
  },
}`,...(r=(o=e.parameters)==null?void 0:o.docs)==null?void 0:r.source}}};export{e as Demo,f as __namedExportsOrder,l as default};
