import{r as p,j as e}from"./iframe-DthC5g-h.js";import{c as P}from"./clsx.m-CH7BE6MN.js";import{u as A}from"./useDefaultProps-BxTatoMT.js";import{I as j}from"./IconAtLineW500-D_oRCmIO.js";import{I as S}from"./IconMenuDownFillW400-CdO1WSHx.js";import{B as G}from"./ButtonBase-B1-ZjFr3.js";import"./preload-helper-Dp1pzeXC.js";import"./SvgIcon-KcH3cGNf.js";import"./useForkRef-B76vKR34.js";function M(a,n){return Array.isArray(n)?n.includes(a):a===n}const D=p.createContext({}),y=({ref:a,...n})=>{const{value:d,onChange:r,size:u="500",disabled:x,fullWidth:i}=p.useContext(D),{className:c,children:o,value:s,selected:l=M(s,d),size:t=u,disabled:B=x,fullWidth:f=i,startIcon:h,endIcon:z,onClick:m,...g}=A({props:n,name:"ESToggleButton"}),I=b=>{m&&(m(b,s),b.defaultPrevented)||r&&r(b,s)};return e.jsxs(G,{ref:a,"aria-pressed":l,className:P(c,"es-toggle-button",`es-toggle-button--size--${t}`,l&&"es-toggle-button--selected",f&&"es-toggle-button--full-width",!o&&"es-toggle-button--element"),disabled:B,...g,onClick:I,children:[h&&e.jsx("span",{className:"es-toggle-button__start-icon",children:h}),o&&e.jsx("span",{className:"es-toggle-button__label",children:o}),z&&e.jsx("span",{className:"es-toggle-button__end-icon",children:z})]})},O=({ref:a,...n})=>{const{className:d,children:r,breakpoint:u="0",orientation:x="horizontal",exclusive:i=!1,disabled:c=!1,fullWidth:o=!1,size:s="500",onChange:l,value:t,...B}=A({props:n,name:"ESToggleButtonGroup"}),f=p.useCallback((m,g)=>{if(!l)return;const I=Array.isArray(t)?t:t?[t]:[],b=I.includes(g)?I.filter(E=>E!==g):[...I,g];l(m,b)},[l,t]),h=p.useCallback((m,g)=>{l&&l(m,t===g?null:g)},[l,t]),z=p.useMemo(()=>({onChange:i?h:f,disabled:c,fullWidth:o,value:t,size:s}),[i,h,f,t,c,o,s]);return e.jsx("div",{ref:a,className:P(d,"es-toggle-button-group",`es-toggle-button-group--size--${s}`,`es-toggle-button-group--orientation--${x}`,u&&`es-toggle-button-group--breakpoint--${u}`,o&&"es-toggle-button-group--full-width"),...B,children:e.jsx(D.Provider,{value:z,children:r})})},X={tags:["autodocs"],component:O,parameters:{references:["ToggleButton","ToggleButtonGroup"]},args:{exclusive:!0,orientation:"horizontal",size:"500",disabled:!1,fullWidth:!1,breakpoint:"0"},argTypes:{breakpoint:{options:[null,"0","sm","lg"],control:{type:"select"}},children:{table:{disable:!0}},onChange:{table:{disable:!0}},orientation:{control:"radio",options:["horizontal","vertical"]},size:{control:"select",options:["400","500","600","700"]},value:{table:{disable:!0}}}},v=["value1","value2","value3","value4","value5"],$=a=>a.globals.locale==="en"?"Text":"Текст",T={render:function(n,d){const[r,u]=p.useState(v[0]),[x,i]=p.useState([v[0],v[1]]),c=(l,t)=>{n.exclusive?u(t):i(t||[])},o=n.size==="400"?e.jsx(j,{size:"20px"}):e.jsx(j,{}),s=n.size==="400"?e.jsx(S,{size:"20px"}):e.jsx(S,{});return e.jsx(O,{...n,value:n.exclusive?r:x,onChange:c,children:v.map((l,t)=>e.jsxs(y,{disabled:t>2,endIcon:s,startIcon:o,value:l,children:[$(d)," ",t+1]},l))})}},C={args:{exclusive:!0},render:function(n,d){const[r,u]=p.useState(v[0]),x=(o,s)=>{u(s)},i=n.size==="400"?e.jsx(j,{size:"20px"}):e.jsx(j,{}),c=n.size==="400"?e.jsx(S,{size:"20px"}):e.jsx(S,{});return e.jsx(O,{...n,value:r,onChange:x,children:v.map((o,s)=>e.jsx(y,{"aria-label":`${d.globals.locale==="en"?"Icon":"Иконка"} ${s+1}`,endIcon:c,startIcon:i,value:o},o))})}},Y=["Demo","Icons"];var W,N,V;T.parameters={...T.parameters,docs:{...(W=T.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const [value, setValue] = useState<string | null>(OPTIONS[0]);
    const [values, setValues] = useState<string[]>([OPTIONS[0], OPTIONS[1]]);

    const onChange = (_event: MouseEvent, newValue: string | string[] | null) => {
      if (args.exclusive) {
        setValue(newValue as string | null);
      } else {
        setValues((newValue as string[]) || []);
      }
    };

    const icon = args.size === '400' ? <IconAtLineW500 size="20px" /> : <IconAtLineW500 />;
    const endIcon = args.size === '400' ? <IconMenuDownFillW400 size="20px" /> : <IconMenuDownFillW400 />;

    return (
      <ToggleButtonGroup {...args} value={args.exclusive ? value : values} onChange={onChange}>
        {OPTIONS.map((option, index) => (
          <ToggleButton key={option} disabled={index > 2} endIcon={endIcon} startIcon={icon} value={option}>
            {getText(context)} {index + 1}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    );
  },
}`,...(V=(N=T.parameters)==null?void 0:N.docs)==null?void 0:V.source}}};var w,_,k;C.parameters={...C.parameters,docs:{...(w=C.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    exclusive: true,
  },
  render: function Render(args, context) {
    const [value, setValue] = useState<string | null>(OPTIONS[0]);

    const onChange = (_event: MouseEvent, newValue: string | string[] | null) => {
      setValue(newValue as string | null);
    };

    const icon = args.size === '400' ? <IconAtLineW500 size="20px" /> : <IconAtLineW500 />;
    const endIcon = args.size === '400' ? <IconMenuDownFillW400 size="20px" /> : <IconMenuDownFillW400 />;

    return (
      <ToggleButtonGroup {...args} value={value} onChange={onChange}>
        {OPTIONS.map((option, index) => (
          <ToggleButton
            key={option}
            aria-label={\`\${context.globals.locale === 'en' ? 'Icon' : 'Иконка'} \${index + 1}\`}
            endIcon={endIcon}
            startIcon={icon}
            value={option}
          />
        ))}
      </ToggleButtonGroup>
    );
  },
}`,...(k=(_=C.parameters)==null?void 0:_.docs)==null?void 0:k.source}}};export{T as Demo,C as Icons,Y as __namedExportsOrder,X as default};
