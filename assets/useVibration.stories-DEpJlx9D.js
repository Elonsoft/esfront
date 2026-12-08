import{r as p,j as e}from"./iframe-DthC5g-h.js";import{B as c}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";const d=()=>p.useCallback(t=>{window.navigator.vibrate&&window.navigator.vibrate(t)},[]),V={tags:["autodocs"],title:"Hooks/useVibration",parameters:{references:["useVibration"]}},r={render:function(){const i=d(),s=()=>{i(200)};return e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px",maxWidth:"320px"},children:e.jsx(c,{color:"primary",size:"400",variant:"contained",onClick:s,children:"Vibrate"})})}},g=["Demo"];var n,a,o;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: function Render() {
    const vibrate = useVibration();

    const onVibrate = () => {
      vibrate(200);
    };

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '320px' }}>
        <Button color="primary" size="400" variant="contained" onClick={onVibrate}>
          Vibrate
        </Button>
      </div>
    );
  },
}`,...(o=(a=r.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};export{r as Demo,g as __namedExportsOrder,V as default};
