import{j as e}from"./iframe-DthC5g-h.js";import{u as d}from"./useMediaQuery-TP5mu27s.js";import"./preload-helper-Dp1pzeXC.js";const l={tags:["autodocs"],title:"Hooks/useMediaQuery",parameters:{references:["useMediaQuery"]}},c=["(min-width: 640px)","(min-width: 1280px)","(hover: none) and (pointer: coarse)"],i=({query:s})=>{const r=d(s);return e.jsxs("div",{children:[e.jsx("code",{children:s})," is ",e.jsx("b",{children:String(r)}),"."]})},n={render:function(){return e.jsx("div",{className:"body100 flex flex-col",children:c.map(r=>e.jsx(i,{query:r},r))})}},x=["Demo"];var o,t,a;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: function Render() {
    return (
      <div className="body100 flex flex-col">
        {QUERIES.map((query) => (
          <Query key={query} query={query} />
        ))}
      </div>
    );
  },
}`,...(a=(t=n.parameters)==null?void 0:t.docs)==null?void 0:a.source}}};export{n as Demo,x as __namedExportsOrder,l as default};
