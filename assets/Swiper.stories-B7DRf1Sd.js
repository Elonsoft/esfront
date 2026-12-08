import{j as n,r as P}from"./iframe-DthC5g-h.js";import{u as S,S as I}from"./Swiper-CJNDc71H.js";import{c as h}from"./clsx.m-CH7BE6MN.js";import{u as O}from"./useDefaultProps-BxTatoMT.js";import{u as Y}from"./useId-C6k2oPdh.js";import{I as q}from"./IconChevronLeftLineW400-hcLPfPrN.js";import{I as J}from"./IconChevronRightLineW400-B-bVeAe3.js";import{B as K}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./IconArrowRightLineW500-BWCppikT.js";import"./SvgIcon-KcH3cGNf.js";import"./IconArrowUpLineW500-QUpyB_Io.js";import"./IconArrowLeftLineW500-D5qymihA.js";import"./useDocumentEventListener-DmbrFT2Z.js";import"./useResizeObserver-CLAnka_y.js";import"./ButtonBase-B1-ZjFr3.js";import"./useForkRef-B76vKR34.js";const Q={height:0,margin:0,minHeight:0,minWidth:0,opacity:0,padding:0,width:0},U=({ref:i,index:r,active:s,from:g,to:c,siblingFrom:w,siblingTo:t,name:l,transition:u,onSlideChange:a})=>{const p=r===w&&w>g||r===t&&t<c;return n.jsxs("label",{ref:i,"aria-label":`${r}`,className:h("es-swiper-pagination-item",r===s&&"es-swiper-pagination-item--active"),style:r<w||r>t?{...Q,...u}:u,children:[n.jsx("input",{checked:r===s,className:"es-swiper-pagination-item__input",name:l,type:"radio",value:r,onChange:a}),n.jsx("span",{className:h("es-swiper-pagination-item__bullet",r===s&&"es-swiper-pagination-item__bullet--active",p&&"es-swiper-pagination-item__bullet--small"),style:u})]},r)},A=({ref:i,...r})=>{const{className:s,style:g,position:c="end",variant:w="small",siblingCount:t,transitionDuration:l}=O({props:r,name:"ESSwiperPagination"}),{direction:u,from:a,to:p,active:m,setActiveSlide:M}=S(),E=`pagination-${Y().replace(/:/g,"")}`,$=l||l===0?{transitionDuration:`${l}ms`}:{},R=P.useMemo(()=>{const o=[];for(let x=a;x<=p;x++)o.push(x);return o},[a,p]),{siblingFrom:F,siblingTo:L}=P.useMemo(()=>{const o=t?Math.max(a,m-t-Math.max(0,m+t-p)):a,x=t?Math.min(p,m+t+Math.max(0,a-(m-t))):p;return{siblingFrom:o,siblingTo:x}},[a,p,m,t]),H=o=>{M(+o.target.value)};return p<=a?null:n.jsx("div",{ref:i,className:h("es-swiper-pagination",`es-swiper-pagination--direction--${u}`,`es-swiper-pagination--position--${c}`,`es-swiper-pagination--variant--${w}`,s),style:g,children:R.map(o=>n.jsx(U,{active:m,from:a,index:o,name:E,siblingFrom:F,siblingTo:L,to:p,transition:$,onSlideChange:H},o))})},e=i=>n.jsx("img",{alt:"",height:"160px",src:i.src,style:{objectFit:"cover",borderRadius:"8px",minWidth:i.width||"160px"},width:i.width||"160px"}),In={tags:["autodocs"],component:I,parameters:{references:["Swiper","SwiperButton","SwiperPagination"]},argTypes:{direction:{table:{disable:!0}},alignment:{table:{category:"General"},options:["center","start"],control:{type:"select"}},snap:{table:{category:"General"}},snapStop:{table:{category:"General"},options:["normal","always"],control:{type:"select"}},draggable:{table:{category:"General"}},gap:{table:{category:"General"}},loop:{table:{category:"General"}},autoPlay:{table:{category:"AutoPlay"}},autoPlayCount:{table:{category:"AutoPlay"}},buttonPrev:{table:{disable:!0}},buttonNext:{table:{disable:!0}},pagination:{table:{disable:!0}},SwiperPaginationPosition:{name:"SwiperPagination.position",description:"The position of the `SwiperPagination` component.",table:{category:"Pagination",defaultValue:{summary:"end"}},options:["start","end"],control:{type:"select"}},SwiperPaginationVariant:{name:"SwiperPagination.variant",description:"The variant of the `SwiperPagination` component.",table:{category:"Pagination",defaultValue:{summary:"small"}},options:["small","long","big"],control:{type:"select"}},SwiperPaginationSiblingCount:{name:"SwiperPagination.siblingCount",description:"Number of always visible items before and after active slide.",table:{category:"Pagination"},control:{type:"number"}},SwiperPaginationTransitionDuration:{name:"SwiperPagination.transitionDuration",description:"The length of time in ms a transition animation should take to complete.",table:{category:"Pagination"},control:{type:"number"}},actions:{table:{disable:!0}}},args:{}},b={render:({SwiperPaginationPosition:i,SwiperPaginationVariant:r,SwiperPaginationSiblingCount:s,SwiperPaginationTransitionDuration:g,...c})=>n.jsxs(I,{...c,pagination:n.jsx(A,{position:i,siblingCount:s,transitionDuration:g,variant:r}),children:[n.jsx(e,{src:"./swiper/1.png"}),n.jsx(e,{src:"./swiper/2.png",width:"320px"}),n.jsx(e,{src:"./swiper/3.png"}),n.jsx(e,{src:"./swiper/4.png"}),n.jsx(e,{src:"./swiper/1.png"}),n.jsx(e,{src:"./swiper/2.png",width:"320px"}),n.jsx(e,{src:"./swiper/3.png"}),n.jsx(e,{src:"./swiper/4.png"}),n.jsx(e,{src:"./swiper/1.png"}),n.jsx(e,{src:"./swiper/2.png"}),n.jsx(e,{src:"./swiper/3.png"}),n.jsx(e,{src:"./swiper/4.png"})]})},d={render:({SwiperPaginationPosition:i,SwiperPaginationVariant:r,SwiperPaginationSiblingCount:s,SwiperPaginationTransitionDuration:g,...c})=>n.jsx("div",{style:{height:"min(512px, calc(100vh - 2rem))"},children:n.jsxs(I,{...c,direction:"vertical",pagination:n.jsx(A,{position:i,siblingCount:s,transitionDuration:g,variant:r}),children:[n.jsx(e,{src:"./swiper/1.png"}),n.jsx(e,{src:"./swiper/2.png"}),n.jsx(e,{src:"./swiper/3.png"}),n.jsx(e,{src:"./swiper/4.png"}),n.jsx(e,{src:"./swiper/1.png"}),n.jsx(e,{src:"./swiper/2.png"}),n.jsx(e,{src:"./swiper/3.png"}),n.jsx(e,{src:"./swiper/4.png"}),n.jsx(e,{src:"./swiper/1.png"}),n.jsx(e,{src:"./swiper/2.png"}),n.jsx(e,{src:"./swiper/3.png"}),n.jsx(e,{src:"./swiper/4.png"})]})})},X={position:"absolute",top:"50%",transform:"translateY(-50%)",borderRadius:"50%",backdropFilter:"blur(10px)","--background":"var(--es-white-a600)"},G=({prev:i,next:r,...s})=>n.jsx(K,{...s,style:{...X,...i&&{left:8},...r&&{right:8}}}),Z=()=>{const{active:i,setActiveSlide:r}=S(),s=()=>{r(i-1)};return n.jsx(G,{prev:!0,color:"black",onClick:s,children:n.jsx(q,{})})},nn=()=>{const{active:i,setActiveSlide:r}=S(),s=()=>{r(i+1)};return n.jsx(G,{next:!0,color:"black",onClick:s,children:n.jsx(J,{})})},j={render:i=>{const r=s=>n.jsx("img",{alt:"",height:"56px",src:s.src,style:{minWidth:"56px"},width:"56px"});return n.jsxs(I,{...i,buttonNext:n.jsx(nn,{}),buttonPrev:n.jsx(Z,{}),gap:8,children:[n.jsx(r,{src:"./swiper/2-1.png"}),n.jsx(r,{src:"./swiper/2-2.png"}),n.jsx(r,{src:"./swiper/2-3.png"}),n.jsx(r,{src:"./swiper/2-4.png"}),n.jsx(r,{src:"./swiper/2-5.png"}),n.jsx(r,{src:"./swiper/2-6.png"}),n.jsx(r,{src:"./swiper/2-7.png"}),n.jsx(r,{src:"./swiper/2-8.png"}),n.jsx(r,{src:"./swiper/2-9.png"}),n.jsx(r,{src:"./swiper/2-1.png"}),n.jsx(r,{src:"./swiper/2-2.png"}),n.jsx(r,{src:"./swiper/2-3.png"}),n.jsx(r,{src:"./swiper/2-4.png"}),n.jsx(r,{src:"./swiper/2-5.png"}),n.jsx(r,{src:"./swiper/2-6.png"}),n.jsx(r,{src:"./swiper/2-7.png"}),n.jsx(r,{src:"./swiper/2-8.png"}),n.jsx(r,{src:"./swiper/2-9.png"}),n.jsx(r,{src:"./swiper/2-1.png"}),n.jsx(r,{src:"./swiper/2-2.png"}),n.jsx(r,{src:"./swiper/2-3.png"}),n.jsx(r,{src:"./swiper/2-4.png"}),n.jsx(r,{src:"./swiper/2-5.png"}),n.jsx(r,{src:"./swiper/2-6.png"}),n.jsx(r,{src:"./swiper/2-7.png"}),n.jsx(r,{src:"./swiper/2-8.png"}),n.jsx(r,{src:"./swiper/2-9.png"})]})}},hn=["Demo","Vertical","Customization"];var y,v,f;b.parameters={...b.parameters,docs:{...(y=b.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: ({
    SwiperPaginationPosition,
    SwiperPaginationVariant,
    SwiperPaginationSiblingCount,
    SwiperPaginationTransitionDuration,
    ...args
  }) => {
    return (
      <Swiper
        {...args}
        pagination={
          <SwiperPagination
            position={SwiperPaginationPosition}
            siblingCount={SwiperPaginationSiblingCount}
            transitionDuration={SwiperPaginationTransitionDuration}
            variant={SwiperPaginationVariant}
          />
        }
      >
        <Image src="./swiper/1.png" />
        <Image src="./swiper/2.png" width="320px" />
        <Image src="./swiper/3.png" />
        <Image src="./swiper/4.png" />
        <Image src="./swiper/1.png" />
        <Image src="./swiper/2.png" width="320px" />
        <Image src="./swiper/3.png" />
        <Image src="./swiper/4.png" />
        <Image src="./swiper/1.png" />
        <Image src="./swiper/2.png" />
        <Image src="./swiper/3.png" />
        <Image src="./swiper/4.png" />
      </Swiper>
    );
  },
}`,...(f=(v=b.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var C,D,N,T,_;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: ({
    SwiperPaginationPosition,
    SwiperPaginationVariant,
    SwiperPaginationSiblingCount,
    SwiperPaginationTransitionDuration,
    ...args
  }) => {
    return (
      <div style={{ height: 'min(512px, calc(100vh - 2rem))' }}>
        <Swiper
          {...args}
          direction="vertical"
          pagination={
            <SwiperPagination
              position={SwiperPaginationPosition}
              siblingCount={SwiperPaginationSiblingCount}
              transitionDuration={SwiperPaginationTransitionDuration}
              variant={SwiperPaginationVariant}
            />
          }
        >
          <Image src="./swiper/1.png" />
          <Image src="./swiper/2.png" />
          <Image src="./swiper/3.png" />
          <Image src="./swiper/4.png" />
          <Image src="./swiper/1.png" />
          <Image src="./swiper/2.png" />
          <Image src="./swiper/3.png" />
          <Image src="./swiper/4.png" />
          <Image src="./swiper/1.png" />
          <Image src="./swiper/2.png" />
          <Image src="./swiper/3.png" />
          <Image src="./swiper/4.png" />
        </Swiper>
      </div>
    );
  },
}`,...(N=(D=d.parameters)==null?void 0:D.docs)==null?void 0:N.source},description:{story:"We can create vertical swiper.",...(_=(T=d.parameters)==null?void 0:T.docs)==null?void 0:_.description}}};var z,B,V,k,W;j.parameters={...j.parameters,docs:{...(z=j.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: (args) => {
    const Image = (props: { src: string }) => {
      return <img alt="" height="56px" src={props.src} style={{ minWidth: '56px' }} width="56px" />;
    };

    return (
      <Swiper {...args} buttonNext={<CustomizationButtonNext />} buttonPrev={<CustomizationButtonPrev />} gap={8}>
        <Image src="./swiper/2-1.png" />
        <Image src="./swiper/2-2.png" />
        <Image src="./swiper/2-3.png" />
        <Image src="./swiper/2-4.png" />
        <Image src="./swiper/2-5.png" />
        <Image src="./swiper/2-6.png" />
        <Image src="./swiper/2-7.png" />
        <Image src="./swiper/2-8.png" />
        <Image src="./swiper/2-9.png" />
        <Image src="./swiper/2-1.png" />
        <Image src="./swiper/2-2.png" />
        <Image src="./swiper/2-3.png" />
        <Image src="./swiper/2-4.png" />
        <Image src="./swiper/2-5.png" />
        <Image src="./swiper/2-6.png" />
        <Image src="./swiper/2-7.png" />
        <Image src="./swiper/2-8.png" />
        <Image src="./swiper/2-9.png" />
        <Image src="./swiper/2-1.png" />
        <Image src="./swiper/2-2.png" />
        <Image src="./swiper/2-3.png" />
        <Image src="./swiper/2-4.png" />
        <Image src="./swiper/2-5.png" />
        <Image src="./swiper/2-6.png" />
        <Image src="./swiper/2-7.png" />
        <Image src="./swiper/2-8.png" />
        <Image src="./swiper/2-9.png" />
      </Swiper>
    );
  },
}`,...(V=(B=j.parameters)==null?void 0:B.docs)==null?void 0:V.source},description:{story:"Swiper is highly customizable. We can adjust `gap` between slides, override styles for swiper, swiper buttons and\npagination, or provide our own components via `buttonPrev`, `buttonNext` and `pagination` props.",...(W=(k=j.parameters)==null?void 0:k.docs)==null?void 0:W.description}}};export{j as Customization,b as Demo,d as Vertical,hn as __namedExportsOrder,In as default};
