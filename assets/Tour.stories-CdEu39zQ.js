import{r as h,j as s}from"./iframe-DthC5g-h.js";import{c as z}from"./clsx.m-CH7BE6MN.js";import{u as Rt}from"./useEnhancedEffect-DvdIQ7TB.js";import{b as jt,P as Pt,f as Bt,s as $t,l as Dt}from"./Popper-C2jVnaAl.js";import{u as Ot}from"./useDefaultProps-BxTatoMT.js";import{u as Lt}from"./useControlled-bVQcg145.js";import{u as At}from"./useForkRef-B76vKR34.js";import{u as H}from"./useEvent-Bnp0poA9.js";import{o as K}from"./ownerDocument-By9UUC6B.js";import{u as Ft}from"./useDocumentEventListener-DmbrFT2Z.js";import{P as Mt}from"./Portal-ClCbPWE7.js";import{B as U}from"./Button-Bu6tCX1d.js";import"./preload-helper-Dp1pzeXC.js";import"./getReactElementRef-B5iA01R4.js";import"./setRef-B4em79P6.js";import"./ButtonBase-B1-ZjFr3.js";const yt=t=>{const e=t.ownerDocument.defaultView;if(!e)return null;const a=t.getBoundingClientRect(),n=Math.max(a.top,0),m=Math.max(a.left,0),d=Math.min(a.bottom,e.innerHeight),f=Math.min(a.right,e.innerWidth);return d<=n||f<=m?null:{top:n,left:m,width:f-m,height:d-n,gap:{top:a.top<n?0:null,right:a.right>f?0:null,bottom:a.bottom>d?0:null,left:a.left<m?0:null},cut:{top:a.top<n,right:a.right>f,bottom:a.bottom>d,left:a.left<m}}},It=12,ht=.5,Vt=64,xt=[.5,.25,.75,.125,.375,.625,.875,.0625,.9375],Wt=(t,e)=>{const a=t.ownerDocument,n=yt(t);if(!n)return null;const m=(r,o)=>{for(const p of a.elementsFromPoint(r,o))if(!(e!=null&&e.contains(p)))return p;return null},d=(r,o)=>{const p=m(r,o);return!!p&&(p===t||t.contains(p))},f=(r,o)=>{const p=m(r,o);return!p||p===t||t.contains(p)||p.contains(t)},u=n.left+n.width/2,g=n.top+n.height/2,i=(()=>{for(const r of xt){const o=n.top+n.height*r;if(d(u,o))return{x:u,y:o}}for(const r of xt){const o=n.left+n.width*r;if(d(o,g))return{x:o,y:g}}return null})();if(!i)return null;const b=(r,o,p)=>{let _=o,w=p;for(let y=0;y<It&&Math.abs(w-_)>ht;y++){const B=(_+w)/2;r(B)?w=B:_=B}return w},T=(r,o,p,_)=>{const w=Math.sign(o-p),y=o-w*ht;if(!r(y))return{value:b(r,y,p),gap:0,isCut:!0};if(_===0)return{value:o,gap:0,isCut:!0};const B=o+w*Vt;return r(B)?{value:o,gap:null,isCut:!1}:{value:o,gap:Math.abs(b(r,B,o)-o),isCut:!1}},x=r=>d(i.x,r),j=r=>d(r,i.y),P=r=>f(i.x,r),L=r=>f(r,i.y),N=T(r=>r<n.top?P(r):x(r),n.top,i.y,n.gap.top),C=T(r=>r<n.left?L(r):j(r),n.left,i.x,n.gap.left),F=n.top+n.height,E=n.left+n.width,A=T(r=>r>F?P(r):x(r),F,i.y,n.gap.bottom),k=T(r=>r>E?L(r):j(r),E,i.x,n.gap.right);return A.value<=N.value||k.value<=C.value?null:{top:N.value,left:C.value,width:k.value-C.value,height:A.value-N.value,gap:{top:N.gap,right:k.gap,bottom:A.gap,left:C.gap},cut:{top:N.isCut,right:k.isCut,bottom:A.isCut,left:C.isCut}}},Gt=(t,e)=>!t||!e?t===e:t.top===e.top&&t.left===e.left&&t.width===e.width&&t.height===e.height&&t.gap.top===e.gap.top&&t.gap.right===e.gap.right&&t.gap.bottom===e.gap.bottom&&t.gap.left===e.gap.left&&t.cut.top===e.cut.top&&t.cut.right===e.cut.right&&t.cut.bottom===e.cut.bottom&&t.cut.left===e.cut.left,J=(t,e)=>typeof e=="function"?e():t.querySelector(e),Yt=(t,e,a,n)=>new Promise((m,d)=>{var T;const f=J(t,e);if(f){m(f);return}const u=()=>new DOMException("The tour was closed while waiting for an element.","AbortError");if(n.aborted){d(u());return}let g=0,v=null,i=!1;const b=()=>{var x;i=!0,v==null||v.disconnect(),(x=t.defaultView)==null||x.clearTimeout(g)};n.addEventListener("abort",()=>{i||(b(),d(u()))},{once:!0}),v=new MutationObserver(()=>{const x=J(t,e);x&&(b(),m(x))}),v.observe(t.documentElement,{attributes:!0,childList:!0,subtree:!0}),g=((T=t.defaultView)==null?void 0:T.setTimeout(()=>{b(),d(new Error(`ESTour: no element matched ${typeof e=="function"?"the selector function":`\`${e}\``} within ${a}ms.`))},a))??0}),Ut=({element:t,overlay:e,disableOcclusionTracking:a})=>{const[n,m]=h.useState(null);return Rt(()=>{if(!t||!e){m(null);return}let d=0,f=!0;const u=()=>{const i=a?yt(t):Wt(t,e);m(b=>Gt(b,i)?b:i)},v=jt(t,e,()=>{const i=t.ownerDocument.defaultView;if(i){if(f){f=!1,u();return}i.cancelAnimationFrame(d),d=i.requestAnimationFrame(u)}});return()=>{var i;(i=t.ownerDocument.defaultView)==null||i.cancelAnimationFrame(d),v()}},[t,e,a]),n},gt=8,Xt=[Bt({padding:gt}),$t({padding:gt,crossAxis:!0,limiter:Dt({crossAxis:!1})})],qt=t=>({x:t.left,y:t.top,top:t.top,left:t.left,right:t.left+t.width,bottom:t.top+t.height,width:t.width,height:t.height}),Tt=({ref:t,...e})=>{var lt,ct,ut,dt,pt;const{steps:a,open:n,step:m,defaultStep:d=0,onStepChange:f,onClose:u,padding:g,radius:v,timeout:i=5e3,container:b,disablePortal:T=!1,disableEscapeKeyDown:x=!1,disableInteraction:j=!1,disableOcclusionTracking:P=!1,disableScrollIntoView:L=!1,className:N,style:C,slots:F={},slotProps:E={},...A}=Ot({props:e,name:"ESTour"}),[k,r]=Lt(d,m),[o,p]=h.useState(null),[_,w]=h.useState(!1),[y,B]=h.useState(null),Et=At(B,t),Q=h.useRef(null),Z=h.useRef(null),M=h.useRef(null),I=h.useRef(null),q=a.length,l=Ut({element:(o==null?void 0:o.element)||null,overlay:y,disableOcclusionTracking:P}),tt=H(async(c,S)=>{var mt;const R=a[c];if(!R)return;(mt=M.current)==null||mt.abort();const O=new AbortController,{signal:W}=O;M.current=O,I.current=c;const ft={step:c,count:q,direction:S},G=o?a[o.step]:void 0;w(!0);try{if(G!=null&&G.after&&(await G.after(ft),W.aborted)||R.before&&(await R.before(ft),W.aborted))return;let Y=null;if(R.selector){if(Y=await Yt(K(y),R.selector,R.timeout??i,W),W.aborted)return;L||Y.scrollIntoView({block:"center",inline:"center"})}I.current=null,p({step:c,element:Y}),w(!1)}catch{if(W.aborted)return;I.current=null,w(!1),u==null||u("error")}});h.useEffect(()=>{var c;if(!n){(c=M.current)==null||c.abort(),M.current=null,I.current=null,p(null),w(!1);return}(o==null?void 0:o.step)===k||I.current===k||tt(k,o?k>o.step?"next":"prev":"init")},[n,k,o,tt]),h.useEffect(()=>()=>{var c;(c=M.current)==null||c.abort()},[]);const D=o==null?void 0:o.step,et=D!==void 0&&!!((lt=a[D])!=null&&lt.selector),nt=H(()=>{var R;const c=D===void 0||(R=a[D])==null?void 0:R.selector;if(!c)return;const S=J(K(y),c);p(O=>O&&O.element!==S?{...O,element:S}:O)});h.useEffect(()=>{if(!n||!et)return;const c=K(y),S=new MutationObserver(nt);return S.observe(c.documentElement,{attributes:!0,childList:!0,subtree:!0}),()=>{S.disconnect()}},[n,y,D,et,nt]),h.useEffect(()=>{var c;D!==void 0&&((c=Q.current)==null||c.focus())},[D]),Ft("keydown",c=>{n&&!x&&c.key==="Escape"&&(c.stopPropagation(),u==null||u("escapeKeyDown"))});const ot=H((c,S)=>{_||(r(c),f==null||f(c,{direction:S}))}),V=(o==null?void 0:o.element)||null,rt=h.useMemo(()=>V?l?{getBoundingClientRect:()=>{var c;return((c=Z.current)==null?void 0:c.getBoundingClientRect())??qt(l)},contextElement:V}:V:null,[V,l]),$=o?a[o.step]:void 0;if(!n||!o||!$)return null;const kt={step:o.step,count:q,loading:_,next:()=>{_||(o.step>=q-1?u==null||u("complete"):ot(o.step+1,"next"))},prev:()=>{o.step>0&&ot(o.step-1,"prev")},skip:()=>{u==null||u("skip")}},_t=!$.selector||!!V,st=$.padding??g,at=$.radius??v,Nt={...l&&{"--es-tour-rect-top":`${l.top}px`,"--es-tour-rect-left":`${l.left}px`,"--es-tour-rect-width":`${l.width}px`,"--es-tour-rect-height":`${l.height}px`,...l.gap.top!==null&&{"--es-tour-gap-top":`${l.gap.top}px`},...l.gap.right!==null&&{"--es-tour-gap-right":`${l.gap.right}px`},...l.gap.bottom!==null&&{"--es-tour-gap-bottom":`${l.gap.bottom}px`},...l.gap.left!==null&&{"--es-tour-gap-left":`${l.gap.left}px`},...(l.cut.top||l.cut.left)&&{"--es-tour-radius-top-left":"0px"},...(l.cut.top||l.cut.right)&&{"--es-tour-radius-top-right":"0px"},...(l.cut.bottom||l.cut.right)&&{"--es-tour-radius-bottom-right":"0px"},...(l.cut.bottom||l.cut.left)&&{"--es-tour-radius-bottom-left":"0px"}},...st&&{"--es-tour-padding":st},...at&&{"--es-tour-radius":at},...C,...(ct=E.root)==null?void 0:ct.style},Ct=F.root||"div",St=F.card||"div",it=s.jsx(St,{"aria-modal":j,role:"dialog",tabIndex:-1,...E.card,ref:Q,className:z("es-tour__card",(ut=E.card)==null?void 0:ut.className),children:typeof $.content=="function"?$.content(kt):$.content});return s.jsx(Mt,{container:b,disablePortal:T,children:s.jsxs(Ct,{...A,...E.root,ref:Et,className:z(N,"es-tour",!l&&"es-tour--dimmed",_&&"es-tour--loading",(dt=E.root)==null?void 0:dt.className),style:Nt,children:[!!l&&s.jsx("div",{ref:Z,className:"es-tour__spotlight"}),l&&!j?s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"es-tour__blocker es-tour__blocker--top"}),s.jsx("div",{className:"es-tour__blocker es-tour__blocker--bottom"}),s.jsx("div",{className:"es-tour__blocker es-tour__blocker--left"}),s.jsx("div",{className:"es-tour__blocker es-tour__blocker--right"})]}):s.jsx("div",{className:"es-tour__blocker es-tour__blocker--full"}),_t&&(rt?s.jsx(Pt,{disablePortal:!0,open:!0,anchorEl:rt,middleware:Xt,placement:$.placement||"bottom",...E.popper,className:z("es-tour__popper",(pt=E.popper)==null?void 0:pt.className),children:it}):s.jsx("div",{className:"es-tour__center",children:it}))]})})},zt=t=>{const e=t.globals.locale==="en";return{start:e?"Start the tour":"Начать тур",back:e?"Back":"Назад",next:e?"Next":"Далее",done:e?"Done":"Готово",skip:e?"Skip":"Пропустить",loading:e?"Loading…":"Загрузка…",welcome:e?"Welcome":"Добро пожаловать",welcomeText:e?"This short tour shows where everything lives.":"Короткий тур покажет, где что находится.",header:e?"Header":"Шапка",headerText:e?"The header stays pinned to the top of the page.":"Шапка всегда закреплена в верхней части страницы.",content:e?"Content":"Контент",contentText:e?"The cutout follows only the part the header does not cover.":"Подсветка охватывает только ту часть, которую не закрывает шапка.",late:e?"Loaded on demand":"Загружается по требованию",lateText:e?"This panel is fetched when the step opens and the tour waits for it.":"Эта панель запрашивается при открытии шага и тур дожидается её.",panel:e?"Fetched panel":"Полученная панель",row:e?"Row":"Строка"}},Ht=t=>new Promise(e=>{setTimeout(e,t)}),pe={tags:["autodocs"],component:Tt,parameters:{references:["Tour"]},argTypes:{steps:{table:{disable:!0}},open:{table:{disable:!0}},step:{table:{disable:!0}}}},X={render:function(e,a){const n=zt(a),[m,d]=h.useState(!1),[f,u]=h.useState(!1),g=(i,b)=>({step:x,count:j,loading:P,next:L,prev:N,skip:C})=>s.jsxs("div",{className:"px-16 py-16",style:{maxWidth:"330px"},children:[s.jsx("div",{className:"caption mb-8",children:P?n.loading:`${x+1} / ${j}`}),s.jsx("div",{className:"body100-w50 mb-8",children:i}),s.jsx("div",{className:"body100 mb-16",children:b}),s.jsxs("div",{className:"flex gap-8",children:[s.jsx(U,{disabled:x===0||P,variant:"outlined",onClick:N,children:n.back}),s.jsx(U,{color:"primary",disabled:P,variant:"contained",onClick:L,children:x===j-1?n.done:n.next}),s.jsx(U,{className:"ml-auto",variant:"text",onClick:C,children:n.skip})]})]}),v=[{content:g(n.welcome,n.welcomeText)},{placement:"bottom-start",selector:"#tour-header",content:g(n.header,n.headerText)},{placement:"right",selector:"#tour-content",padding:"12px",radius:"12px",content:g(n.content,n.contentText)},{placement:"top",selector:"#tour-panel",content:g(n.late,n.lateText),before:async()=>{await Ht(1e3),u(!0)},after:()=>{u(!1)}}];return s.jsxs("div",{style:{height:"150vh",position:"relative",margin:"-1rem"},children:[s.jsxs("div",{className:"flex align-items-center gap-16 px-32 py-12",style:{backgroundColor:"var(--es-surface-400)",borderBottom:"1px solid var(--es-mono-a-a100)",position:"sticky",top:0,zIndex:10},children:[s.jsx("div",{className:"h6",id:"tour-header",children:n.header}),s.jsx(U,{color:"primary",variant:"contained",onClick:()=>d(!0),children:n.start})]}),s.jsxs("div",{className:"flex flex-col gap-24 px-32 py-16",children:[s.jsx("div",{className:"flex flex-col gap-8",id:"tour-content",style:{width:"320px"},children:[1,2,3,4,5,6,7,8].map(i=>s.jsx("span",{children:`${n.row} ${i}`},i))}),f&&s.jsx("div",{id:"tour-panel",style:{width:"320px"},children:n.panel})]}),s.jsx(Tt,{...e,open:m,steps:v,onClose:()=>{d(!1),u(!1)}})]})}},fe=["Demo"];var bt,vt,wt;X.parameters={...X.parameters,docs:{...(bt=X.parameters)==null?void 0:bt.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const text = getText(context);

    const [isOpen, setOpen] = useState(false);
    const [isPanelLoaded, setPanelLoaded] = useState(false);

    const renderContent = (title: string, body: string) => {
      const render = ({ step, count, loading, next, prev, skip }: TourContentProps) => (
        <div className="px-16 py-16" style={{ maxWidth: '330px' }}>
          <div className="caption mb-8">{loading ? text.loading : \`\${step + 1} / \${count}\`}</div>
          <div className="body100-w50 mb-8">{title}</div>
          <div className="body100 mb-16">{body}</div>
          <div className="flex gap-8">
            <Button disabled={step === 0 || loading} variant="outlined" onClick={prev}>
              {text.back}
            </Button>
            <Button color="primary" disabled={loading} variant="contained" onClick={next}>
              {step === count - 1 ? text.done : text.next}
            </Button>

            <Button className="ml-auto" variant="text" onClick={skip}>
              {text.skip}
            </Button>
          </div>
        </div>
      );

      return render;
    };

    const steps: TourStep[] = [
      {
        content: renderContent(text.welcome, text.welcomeText),
      },
      {
        placement: 'bottom-start',
        selector: '#tour-header',
        content: renderContent(text.header, text.headerText),
      },
      {
        placement: 'right',
        selector: '#tour-content',
        padding: '12px',
        radius: '12px',
        content: renderContent(text.content, text.contentText),
      },
      {
        placement: 'top',
        selector: '#tour-panel',
        content: renderContent(text.late, text.lateText),
        before: async () => {
          await delay(1000);
          setPanelLoaded(true);
        },
        after: () => {
          setPanelLoaded(false);
        },
      },
    ];

    return (
      <div style={{ height: '150vh', position: 'relative', margin: '-1rem' }}>
        <div
          className="flex align-items-center gap-16 px-32 py-12"
          style={{
            backgroundColor: 'var(--es-surface-400)',
            borderBottom: '1px solid var(--es-mono-a-a100)',
            position: 'sticky',
            top: 0,
            zIndex: 10,
          }}
        >
          <div className="h6" id="tour-header">
            {text.header}
          </div>

          <Button color="primary" variant="contained" onClick={() => setOpen(true)}>
            {text.start}
          </Button>
        </div>

        <div className="flex flex-col gap-24 px-32 py-16">
          <div
            className="flex flex-col gap-8"
            id="tour-content"
            style={{
              width: '320px',
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((row) => (
              <span key={row}>{\`\${text.row} \${row}\`}</span>
            ))}
          </div>

          {isPanelLoaded && (
            <div
              id="tour-panel"
              style={{
                width: '320px',
              }}
            >
              {text.panel}
            </div>
          )}
        </div>

        <Tour
          {...args}
          open={isOpen}
          steps={steps}
          onClose={() => {
            setOpen(false);
            setPanelLoaded(false);
          }}
        />
      </div>
    );
  },
}`,...(wt=(vt=X.parameters)==null?void 0:vt.docs)==null?void 0:wt.source}}};export{X as Demo,fe as __namedExportsOrder,pe as default};
