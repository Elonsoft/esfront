import{r as a,d as i,j as t}from"./iframe-BXfFBSsg.js";import"./preload-helper-Dp1pzeXC.js";const p={tags:["autodocs"],title:"Hooks/useWindowEventListener",parameters:{references:["useWindowEventListener"]}},e={render:function(){const[n,c]=a.useState(0);return i("click",()=>{c(n+1)}),t.jsxs("div",{className:"body100",children:["Count of clicks on this page: ",t.jsx("b",{children:n}),"."]})}},l=["Demo"];var s,o,r;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: function Render() {
    const [count, setCount] = useState(0);

    useWindowEventListener('click', () => {
      setCount(count + 1);
    });

    return (
      <div className="body100">
        Count of clicks on this page: <b>{count}</b>.
      </div>
    );
  },
}`,...(r=(o=e.parameters)==null?void 0:o.docs)==null?void 0:r.source}}};export{e as Demo,l as __namedExportsOrder,p as default};
