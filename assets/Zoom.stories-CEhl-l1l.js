import{r as h,j as s}from"./iframe-DthC5g-h.js";import{d as b,T as O,u as q,r as z,g as T}from"./utils-WkKRVSMJ.js";import{u as G}from"./useDefaultProps-BxTatoMT.js";import{u as H}from"./useForkRef-B76vKR34.js";import{g as J}from"./getReactElementRef-B5iA01R4.js";import{c as d}from"./createTransition-DYRurcIr.js";import{B as K}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./ButtonBase-B1-ZjFr3.js";const M={enter:b.enteringScreen,exit:b.leavingScreen},N={entering:{transform:"none"},entered:{transform:"none"}},j=({ref:i,...p})=>{const{addEndListener:a,appear:u=!0,children:r,easing:l,in:c,onEnter:g,onEntered:B,onEntering:S,onExit:x,onExited:V,onExiting:w,style:f,timeout:E=M,...C}=G({props:p,name:"ESZoom"}),o=h.useRef(null),D=H(o,J(r),i),n=q(o),P=n.enter((e,t)=>{z(e);const y=T({style:f,timeout:E,easing:l},{mode:"enter"});e.style.webkitTransition=d("transform",y),e.style.transition=d("transform",y),g==null||g(e,t)}),Z=n.exit(e=>{const t=T({style:f,timeout:E,easing:l},{mode:"exit"});e.style.webkitTransition=d("transform",t),e.style.transition=d("transform",t),x==null||x(e)}),L=n.enter(S),I=n.enter(B),_=n.exit(w),A=n.exit(V),F=e=>{a&&o.current&&a(o.current,e)};return s.jsx(O,{addEndListener:F,appear:u,in:c,nodeRef:o,timeout:E,onEnter:P,onEntered:I,onEntering:L,onExit:Z,onExited:A,onExiting:_,...C,children:(e,t)=>h.cloneElement(r,{ref:D,style:{transform:"scale(0)",visibility:e==="exited"&&!c?"hidden":void 0,...N[e],...f,...r.props.style},...t})})},Q=i=>i.globals.locale==="en"?"Toggle":"Переключить",se={tags:["autodocs"],component:j,parameters:{references:["Zoom"]},argTypes:{children:{table:{disable:!0}},in:{table:{disable:!0}}}},m={render:function(p,a){const[u,r]=h.useState(!0),l=()=>{r(c=>!c)};return s.jsxs("div",{style:{alignItems:"flex-start",display:"flex",flexDirection:"column",gap:"16px"},children:[s.jsx(K,{color:"primary",variant:"contained",onClick:l,children:Q(a)}),s.jsx(j,{...p,in:u,children:s.jsx("div",{style:{backgroundColor:"var(--es-primary-500)",height:"120px",width:"120px"}})})]})}},ie=["Demo"];var v,k,R;m.parameters={...m.parameters,docs:{...(v=m.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const [isVisible, setVisible] = useState(true);

    const onToggle = () => {
      setVisible((value) => !value);
    };

    return (
      <div style={{ alignItems: 'flex-start', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Button color="primary" variant="contained" onClick={onToggle}>
          {getToggleButtonText(context)}
        </Button>
        <Zoom {...args} in={isVisible}>
          <div style={{ backgroundColor: 'var(--es-primary-500)', height: '120px', width: '120px' }} />
        </Zoom>
      </div>
    );
  },
}`,...(R=(k=m.parameters)==null?void 0:k.docs)==null?void 0:R.source}}};export{m as Demo,ie as __namedExportsOrder,se as default};
