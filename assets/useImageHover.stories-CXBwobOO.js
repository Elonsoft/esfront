import{r as w,j as r}from"./iframe-DthC5g-h.js";import{u}from"./useEvent-Bnp0poA9.js";import"./preload-helper-Dp1pzeXC.js";const I=e=>Math.max(0,Math.floor(e)),p=(e,t)=>t<=0?0:Math.min(Math.max(Math.trunc(e),0),t-1),b=(e,t)=>{const{reset:s=0}=t||{},[i,n]=w.useState(0),o=I(e),M=p(s,o),g=u(l=>{if(o<=1){n(0);return}const{left:y,width:c}=l.currentTarget.getBoundingClientRect(),d=l.clientX-y;c<=0||d<0||d>c||n(Math.min(Math.floor(d/c*o),o-1))}),f=u(()=>{n(M)});return{index:p(i,o),onMouseMove:g,onMouseLeave:f}},H={tags:["autodocs"],title:"Hooks/useImageHover",parameters:{references:["useImageHover"]},argTypes:{reset:{control:{type:"number"}}}},m=["./swiper/1.png","./swiper/2.png","./swiper/3.png","./swiper/4.png"],a={render:function(t){const{index:s,onMouseMove:i,onMouseLeave:n}=b(m.length,{reset:t.reset});return r.jsxs("div",{className:"flex flex-col gap-16",style:{maxWidth:"400px"},children:[r.jsx("div",{style:{position:"relative",overflow:"hidden",borderRadius:"8px",aspectRatio:"4 / 3"},onMouseLeave:n,onMouseMove:i,children:r.jsx("img",{alt:"",src:m[s],style:{display:"block",width:"100%",height:"100%",objectFit:"cover"}})}),r.jsxs("div",{className:"body100",children:["Move the pointer across the card to preview the images. Current index: ",s,"."]})]})}},L=["Demo"];var v,x,h;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: function Render(args) {
    const { index, onMouseMove, onMouseLeave } = useImageHover<HTMLDivElement>(IMAGES.length, {
      reset: args.reset,
    });

    return (
      <div className="flex flex-col gap-16" style={{ maxWidth: '400px' }}>
        <div
          style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px', aspectRatio: '4 / 3' }}
          onMouseLeave={onMouseLeave}
          onMouseMove={onMouseMove}
        >
          <img
            alt=""
            src={IMAGES[index]}
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div className="body100">Move the pointer across the card to preview the images. Current index: {index}.</div>
      </div>
    );
  },
}`,...(h=(x=a.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};export{a as Demo,L as __namedExportsOrder,H as default};
