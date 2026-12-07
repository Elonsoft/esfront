import{r as i,b as ne,j as e}from"./iframe-BXfFBSsg.js";import{c as v}from"./clsx.m-CH7BE6MN.js";import{u as z}from"./useDefaultProps-BU5bs4XQ.js";import{u as H}from"./useForkRef-264y7rVk.js";import{A as de}from"./AutocompleteField-BT4x7R7X.js";import{u as ve}from"./useIntersectionObserver-CLZptQFt.js";import{I as Ke,a as ye}from"./IconPencilLineW500-DTDKlcOw.js";import{I as Ge}from"./IconCheckLineW400-Qd4cO1sw.js";import{I as Je}from"./IconCloseLineW350-CGIsEL8A.js";import{B as W}from"./Button-gmEqCd2C.js";import{C as te}from"./Checkbox-NqCPlGX-.js";import{T as Ye}from"./TooltipEllipsis-D87jKo12.js";import{I as Re}from"./IconDotsVerticalLineW500-DFsLqUHv.js";import{D as Se}from"./Divider-BUXrrRa0.js";import{I as je}from"./IconCloseLineW600-CtPbuMIq.js";import{P as we,a as Ee,b as ke}from"./PaginationRange-YKoE0PNh.js";import{A as Ze}from"./Avatar-CUWfcKuM.js";import"./preload-helper-Dp1pzeXC.js";import"./useControlled-BAPC8uO3.js";import"./useId-BQg86HGZ.js";import"./FormFieldHelperText-BOuvdR36.js";import"./FormField.context-CWAmeWSN.js";import"./FormFieldLabel-C9qO-ESM.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./FormFieldAdornment-CI7DWm2c.js";import"./AutocompleteMenu-DNUMmeRc.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./getReactElementRef-B5iA01R4.js";import"./IconMagnify2LineW400-BCU9aJa0.js";import"./SvgIcon-C5ShdeSA.js";import"./useRefState-BTVJFFNS.js";import"./useForceUpdate-COQvUgJ7.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerWindow-DZnlFwEW.js";import"./Grow-DNKVX-yr.js";import"./utils-BpgjKZHU.js";import"./useTimeout-te0NJI4k.js";import"./useEvent-0qKo0JAo.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./createTransition-C7Sbtojb.js";import"./FocusTrap-BpgoNHk9.js";import"./ClickAwayListener-CrWGMGPQ.js";import"./TextField-DrHzjL5Q.js";import"./SpinnerRing-DvMVUUQI.js";import"./OverlayScrollbars-CrYpswkN.js";import"./MenuItem-BIWAlZPc.js";import"./ButtonBase-BuIFCeeh.js";import"./SwitchBase-CRBzNQjc.js";import"./useOverflow-dB7_XDlk.js";import"./useResizeObserver-BN3SD19E.js";import"./useMutationObserver-CKiOaQAK.js";import"./Tooltip-BMu_etZZ.js";import"./Fade-BMB-qCfC.js";import"./IconChevronLeftLineW400-DRoo0znK.js";import"./IconChevronRightLineW400-agcvk8KA.js";import"./IconDotsHorizontalLineW100-V7q4JyJn.js";import"./useDocumentEventListener-aK0u5gN0.js";import"./IconMenuDownFillW300-pQAjq17T.js";import"./Menu-YBs2sC8_.js";import"./Popover-BY3_PLBV.js";import"./debounce-mYveAr4B.js";import"./Modal-Dgq970Ah.js";import"./createChainedFunction-Cp_t5fpS.js";import"./extractEventHandlers-DC_lrI0t.js";import"./Backdrop-CM48gB1Z.js";const Qe=(...n)=>{const a=i.useRef(0),s=ne(l=>{if(a.current>0){a.current-=1;return}a.current=n.length-1;const t=n.filter(o=>o.current!==l.target),c=l.target.scrollLeft;requestAnimationFrame(()=>{t.forEach(o=>{o.current&&(o.current.scrollLeft=c)})})});i.useLayoutEffect(()=>{const l=t=>{s.current(t)};return n.forEach(t=>{t.current&&t.current.addEventListener("scroll",l)}),()=>{n.forEach(t=>{t.current&&t.current.removeEventListener("scroll",l)})}},n.map(l=>l.current))},Pe=i.createContext(null),en=()=>{const n=i.useContext(Pe);if(n===null)throw new Error("No provider for TableContext.");return n},ze=i.createContext(null),nn=()=>{const n=i.useContext(ze);if(n===null)throw new Error("No provider for TableBodyContext.");return n},le=i.createContext(null),tn=()=>{const n=i.useContext(le);if(n===null)throw new Error("Not provider for TableCellContext.");return n},ln={ArrowLeft:-16,ArrowRight:16},on=n=>{n.preventDefault()},sn=n=>{n.stopPropagation()},b=i.memo(function({ref:a,...s}){const l=tn(),{children:t,className:c,style:o,variant:r=l.variant,rowDivider:d=l.rowDividers,colDivider:u=l.colDividers,padding:m="normal",align:p="flex-start",id:R,onResize:k,onResizeCommit:S,colSpan:g,minWidth:j,pin:P,error:A,overlap:F,editable:L,onEdit:O,onEditAccept:U,onEditCancel:T,inputComponent:D="input",inputProps:w,inputRef:V,iconEdit:x=e.jsx(Ke,{}),iconEditAccept:f=e.jsx(Ge,{container:!0,containerSize:"20px"}),iconEditCancel:_=e.jsx(Je,{container:!0,containerSize:"20px"}),labelResize:N,labelEditAccept:X,labelEditCancel:Fe}=z({props:s,name:"ESTableCell"}),E=i.useRef(null),Oe=H(E,a),K=i.useRef(null),[Y,re]=i.useState(!1),Z=ne(k),Q=ne(S),Ve=ne(h=>{if(Z.current&&E.current){if(K.current!==null){const C=Math.max(j||0,E.current.getBoundingClientRect().width+(h.screenX-K.current));Z.current(C,E.current)}K.current=h.screenX}}),$e=h=>{K.current=h.screenX,re(!0)},He=h=>{const C=ln[h.key];if(Z.current&&E.current&&C){h.preventDefault();const M=Math.max(j||0,E.current.getBoundingClientRect().width+(h.shiftKey?C*3:C));Z.current(M,E.current)}},Ue=h=>{(h.key==="ArrowLeft"||h.key==="ArrowRight")&&Q.current&&E.current&&Q.current(E.current.getBoundingClientRect().width,E.current)},[$,oe]=i.useState(!1),I=i.useRef(null),qe=H(I,V),ie=()=>{U&&I.current&&U(I.current),oe(!1)},se=()=>{T&&I.current&&T(I.current),oe(!1)},ce=h=>{(F||L)&&h.stopPropagation(),L&&($||(oe(!0),O==null||O()),requestAnimationFrame(()=>{var C,M;I.current&&((M=(C=I.current).focus)==null||M.call(C))}))};return i.useEffect(()=>{if(Y){const h=Xe=>{Ve.current(Xe)},C=()=>{K.current=null,re(!1),Q.current&&E.current&&Q.current(E.current.getBoundingClientRect().width,E.current)},M=document.createElement("STYLE");return M.textContent="* { cursor: col-resize !important; } .es-table-cell__resize::after { display: none; }",document.addEventListener("mousemove",h),document.addEventListener("mouseup",C),document.head.appendChild(M),()=>{document.removeEventListener("mousemove",h),document.removeEventListener("mouseup",C),document.head.removeChild(M)}}},[Y]),e.jsxs("div",{ref:Oe,className:v("es-table-cell",`es-table-cell--variant--${r}`,`es-table-cell--padding--${m}`,P&&`es-table-cell--pin--${P}`,A&&"es-table-cell--error",F&&"es-table-cell--overlap",L&&"es-table-cell--editable",$&&"es-table-cell--editing",Y&&"es-table-cell--resizing",d&&"es-table-cell--row-divider",u&&"es-table-cell--col-divider",r==="body"?"body100":"caption",c),"data-minwidth":j,id:R,role:r==="head"?"columnheader":"cell",style:{"--es-table-cell-col-span":g,...o},onBlur:h=>{var C;(C=E.current)!=null&&C.contains(h.relatedTarget)||(A?se():ie())},onClick:ce,children:[L&&e.jsx("button",{className:"es-table-cell__edit-enter-link",tabIndex:$?-1:0,type:"button",onFocus:ce,children:e.jsx("span",{})}),e.jsx("div",{className:"es-table-cell__wrapper",onMouseDown:h=>{$&&h.target!==I.current&&h.preventDefault()},children:e.jsxs("div",{className:"es-table-cell__container",children:[e.jsx("div",{className:v("es-table-cell__content",`es-table-cell__content--align--${p}`),children:$?e.jsx(D,{...w,ref:qe,className:v("es-table-cell__input",`es-table-cell__input--align--${p}`,w==null?void 0:w.className),onKeyDown:h=>{var C;(C=w==null?void 0:w.onKeyDown)==null||C.call(w,h),!h.defaultPrevented&&(h.key==="Enter"&&!A&&ie(),h.key==="Escape"&&se())}}):t}),!!k&&e.jsx("button",{"aria-label":N,className:v("es-table-cell__resize",Y&&"es-table-cell__resize--resizing"),onKeyDown:He,onKeyUp:Ue,onMouseDown:$e})]})}),L&&!$&&e.jsx("div",{className:v("es-table-cell__edit-icon",`es-table-cell__edit-icon--align--${p}`),children:x}),$&&e.jsxs("div",{className:"es-table-cell__buttons",onClick:sn,onMouseDown:on,children:[e.jsx(W,{"aria-label":X,color:"success",disabled:A,size:"300",variant:"text",onClick:ie,children:f}),e.jsx(W,{"aria-label":Fe,color:"tertiary",size:"300",variant:"text",onClick:se,children:_})]})]})}),an={variant:"body"},Ae=i.memo(function({ref:a,...s}){const{children:l,className:t,style:c,rowDividers:o=!0,colDividers:r=!1,striped:d}=z({props:s,name:"ESTableBody"}),{setRef:u}=nn(),m=H(u,a),p=i.useMemo(()=>({...an,rowDividers:o,colDividers:r}),[o,r]);return e.jsx(le.Provider,{value:p,children:e.jsx("div",{ref:m,className:v("es-table-body",d&&"es-table-body--striped",t),role:"rowgroup",style:c,children:e.jsx("div",{className:"es-table-body__container",children:l})})})}),Le=i.createContext(null),rn=()=>{const n=i.useContext(Le);if(n===null)throw new Error("No provider for TableHeadContext.");return n},cn={variant:"head"},De=i.memo(function({ref:a,...s}){const{children:l,className:t,sticky:c,style:o,rowDividers:r=!0,colDividers:d=!1}=z({props:s,name:"ESTableHead"}),[u,m]=i.useState(!1),{ref:p,setRef:R}=rn(),k=H(R,a);ve({current:p},g=>{m(g[0].intersectionRatio<1)},{threshold:[1],rootMargin:`-${(c||0)+1}px 0px 0px`});const S=i.useMemo(()=>({...cn,rowDividers:r,colDividers:d}),[r,d]);return e.jsx(le.Provider,{value:S,children:e.jsx("div",{ref:k,className:v("es-table-head",c!==void 0&&"es-table-head--sticky",c!==void 0&&u&&"es-table-head--stuck",t),role:"rowgroup",style:{"--es-table-head-top":c===void 0?void 0:`${c||0}px`,...o},children:e.jsx("div",{className:"es-table-head__container",children:l})})})}),_e=i.createContext(null),dn=()=>{const n=i.useContext(_e);if(n===null)throw new Error("No provider for TableScrollbarContext.");return n},Ne=i.memo(function({ref:a,...s}){const{className:l,style:t}=z({props:s,name:"ESTableScrollbar"}),{width:c,setRef:o}=dn(),r=H(o,a);return e.jsx("div",{ref:r,className:v("es-table-scrollbar","scrollbar-thin-mono-a",l),style:t,children:e.jsx("div",{style:{width:`${c}px`,height:"1px"}})})}),un=()=>{const[n,a]=i.useState(null),[s,l]=i.useState(null),[t,c]=i.useState(null),[o,r]=i.useState(0),d=i.useMemo(()=>({ref:n,setRef:a}),[n]),u=i.useMemo(()=>({ref:s,setRef:l}),[s]),m=i.useMemo(()=>({width:o,setWidth:r,ref:t,setRef:c}),[t,o]);return i.useEffect(()=>{if(n){const p=new ResizeObserver(R=>{r(R[0].target.scrollWidth)});return p.observe(n.firstChild),()=>{p.disconnect()}}},[n]),Qe({current:n},{current:s},{current:t}),{bodyContextValue:d,headContextValue:u,scrollbarContextValue:m}},ue=(n,a)=>{let s=0;if(n){if(a==="left"){let l=n.previousElementSibling;for(;l;)l.classList.contains("es-table-cell--pin--left")&&(s+=l.clientWidth),l=l.previousElementSibling}if(a==="right"){let l=n.nextElementSibling;for(;l;)l.classList.contains("es-table-cell--pin--right")&&(s+=l.clientWidth),l=l.nextElementSibling}}return`${s}px`},mn=n=>{i.useEffect(()=>{if(n.current){const a=new ResizeObserver(()=>{n.current&&(n.current.querySelectorAll(".es-table-cell--pin--left").forEach(t=>{t.style.left=ue(t,"left")}),n.current.querySelectorAll(".es-table-cell--pin--right").forEach(t=>{t.style.right=ue(t,"right")}))}),s=()=>{n.current&&n.current.querySelectorAll(".es-table-cell--pin--left, .es-table-cell--pin--right").forEach(t=>{a.observe(t)})},l=new MutationObserver(()=>{a.disconnect(),n.current&&(n.current.querySelectorAll(".es-table-cell").forEach(t=>{t.style.removeProperty("left"),t.style.removeProperty("right")}),s())});return n.current.querySelectorAll(".es-table-row__content").forEach(t=>{l.observe(t,{childList:!0})}),n.current.querySelectorAll(".es-table-cell").forEach(t=>{l.observe(t,{attributeFilter:["class"]})}),s(),()=>{a.disconnect(),l.disconnect()}}},[])},bn={variant:"body"},ae=i.memo(function({ref:a,...s}){const{children:l,className:t,columns:c,style:o}=z({props:s,name:"ESTable"}),r=i.useRef(null),d=H(r,a),u=i.useMemo(()=>({columns:c}),[c]),{bodyContextValue:m,headContextValue:p,scrollbarContextValue:R}=un();return mn(r),e.jsx(Pe.Provider,{value:u,children:e.jsx(le.Provider,{value:bn,children:e.jsx(ze.Provider,{value:m,children:e.jsx(Le.Provider,{value:p,children:e.jsx(_e.Provider,{value:R,children:e.jsx("div",{ref:d,className:v("es-table",t),role:"table",style:o,children:l})})})})})})}),Ie=i.memo(function({ref:a,...s}){const{className:l,style:t,label:c,count:o,children:r}=z({props:s,name:"ESTableActions"});return e.jsxs("div",{ref:a,className:v("es-table-actions",l),style:t,children:[e.jsxs("div",{className:"es-table-actions__text body200",children:[c," ",o]}),e.jsx("div",{className:"es-table-actions__children",children:r})]})}),Me=i.memo(function({ref:a,...s}){const{children:l,className:t,sticky:c,style:o}=z({props:s,name:"ESTableFoot"}),[r,d]=i.useState(!1),u=i.useRef(null),m=H(u,a);return ve(u,p=>{d(p[0].intersectionRatio<1)},{threshold:[1],rootMargin:`0px 0px -${(c||0)+1}px`}),e.jsx("div",{ref:m,className:v("es-table-foot",c!==void 0&&"es-table-foot--sticky",c!==void 0&&r&&"es-table-foot--stuck",t),style:{"--es-table-foot-bottom":c===void 0?void 0:`${c||0}px`,...o},children:l})}),pn=({ref:n,...a})=>{const{className:s,style:l,avatar:t,primary:c,secondary:o}=z({props:a,name:"ESTableItem"});return e.jsxs("div",{ref:n,className:v("es-table-item",s),style:l,children:[t,e.jsxs("div",{className:"es-table-item__content",children:[!!c&&e.jsx("div",{className:"es-table-item__primary body100",children:c}),!!o&&e.jsx("div",{className:"es-table-item__secondary caption",children:o})]})]})},J=i.memo(function({ref:a,...s}){const{component:l="div",children:t,className:c,style:o,selected:r,hover:d,...u}=z({props:s,name:"ESTableRow"}),{columns:m}=en();return e.jsx("div",{className:v("es-table-row",r&&"es-table-row--selected",d&&"es-table-row--hover",c),style:o,children:e.jsx(l,{ref:a,className:v("es-table-row__content",d&&"es-table-row__content--hover"),role:"row",style:{gridTemplateColumns:m.join(" ")},...u,children:t})})}),y=i.memo(function({ref:a,...s}){var d,u,m;const{children:l,className:t,style:c,tooltip:o=!0,TooltipProps:r}=z({props:s,name:"ESTableText"});return o?e.jsx(Ye,{arrow:!0,disableInteractive:!0,placement:"top",title:l||!1,...r,slotProps:{...r==null?void 0:r.slotProps,popper:{...(d=r==null?void 0:r.slotProps)==null?void 0:d.popper,className:v("es-table-text__tooltip",(m=(u=r==null?void 0:r.slotProps)==null?void 0:u.popper)==null?void 0:m.className)}},children:({ref:p})=>e.jsx("div",{ref:p,className:v("es-table-text",t),style:c,children:l})}):e.jsx("div",{ref:a,className:v("es-table-text",t),style:c,children:l})}),Be=(n,a,s,l)=>({onResize:(o,r=1)=>(d,u)=>{if(n.current&&a.current){const m=n.current.querySelectorAll(".es-table-row__content,.es-table-row__overlap"),p=s.slice(),R=Array.from(a.current.querySelectorAll(".es-table-cell")),k=u.getBoundingClientRect().width;R.forEach((S,g)=>{if(g<o)p[g]=`${S.clientWidth}px`;else if(g>=o&&g<o+r){const j=S.getBoundingClientRect().width,P=+(S.dataset.minwidth||0);p[g]=`${Math.max(P,d*(j/k))}px`}}),m.forEach(S=>{S.style.gridTemplateColumns=p.join(" ")})}},onResizeCommit:(o,r=1)=>()=>{if(a.current){const d=s.slice();Array.from(a.current.querySelectorAll(".es-table-cell")).forEach((u,m)=>{m<o+r&&(d[m]=`${u.getBoundingClientRect().width}px`)}),l(d)}}}),We=(n,a)=>{const[s,l]=i.useState(a.initialState||[]),t=i.useMemo(()=>n.every(d=>s.includes(d[a.key])),[n,s,a.key]),c=i.useMemo(()=>n.some(d=>s.includes(d[a.key]))&&!t,[n,s,t,a.key]),o=i.useCallback((d,u)=>{const m=s.indexOf(d);if(u??m===-1)l(s.concat(d));else{const p=s.slice();p.splice(m,1),l(p)}},[s]),r=i.useCallback(d=>{if(n){let u=s.filter(m=>!n.find(p=>p[a.key]===m));(d??!t)&&(u=u.concat(n.map(m=>m[a.key]))),l(u)}},[n,s,t,a.key]);return{selected:s,setSelected:l,isAllSelected:t,isSomeSelected:c,toggle:o,toggleAll:r}},q={en:[],ru:[]},B={en:{checkbox:"Checkbox",id:"ID",name:"Name",age:"Age",status:"Status",city:"City",menu:"Menu"},ru:{checkbox:"Чекбокс",id:"ID",name:"ФИО",age:"Возраст",status:"Статус",city:"Город",menu:"Меню"}},me=Object.keys(B.en);for(let n=0;n<50;n++)q.en.push({id:n+1,name:"John Doe",age:25,status:"Active",city:"New York City"}),q.ru.push({id:n+1,name:"Иванов Иван Иванович",age:25,status:"Активен",city:"Иваново"});const At={tags:["autodocs"],component:ae,parameters:{references:["Table","TableActions","TableBody","TableCell","TableFoot","TableHead","TableItem","TableRow","TableScrollbar","TableText"]},argTypes:{columns:{table:{disable:!0}}},args:{rowDividers:!0,colDividers:!1,striped:!1}},xn=({value:n,onEditAccept:a})=>{const[s,l]=i.useState(n.toString());return e.jsx(b,{editable:!0,align:"flex-end",error:!s||!Number.isInteger(+s)||+s>150,inputProps:{inputMode:"numeric",value:s,onChange:t=>{l(t.target.value)}},onEdit:()=>{l(n.toString())},onEditAccept:t=>{a(+t.value)},onEditCancel:()=>{l(n.toString())},children:e.jsx(y,{children:n})})},ee={render:function(a,s){const{striped:l,colDividers:t,rowDividers:c}=a,o=s.globals.locale||"en",r=i.useRef(null),d=i.useRef(null),[u,m]=i.useState(q),[p]=i.useState(["id","name","age","status","city"]),[R,k]=i.useState(["56px","minmax(50px, 1fr)","minmax(150px, 2fr)","150px","minmax(100px, 2fr)","minmax(100px, 1fr)","minmax(0px, auto)","72px"]),{onResize:S,onResizeCommit:g}=Be(r,d,R,k),{selected:j,setSelected:P,isAllSelected:A,isSomeSelected:F,toggle:L,toggleAll:O}=We(q[o],{key:"id"}),U=i.useCallback(()=>{P([])},[]);return e.jsxs(ae,{ref:r,columns:R,children:[e.jsxs(De,{colDividers:t,sticky:0,children:[e.jsxs(J,{children:[e.jsx(b,{padding:"checkbox",children:e.jsx(te,{checked:A,color:"secondary",indeterminate:F,inputProps:{"aria-label":A?"Unselect all":"Select all"},onChange:()=>O()})}),e.jsx(b,{colSpan:3,onResize:S(1,3),onResizeCommit:g(1,3),children:o==="en"?"Group 1":"Группа 1"}),e.jsx(b,{colSpan:2,onResize:S(4,2),onResizeCommit:g(4,2),children:o==="en"?"Group 2":"Группа 2"}),e.jsx(b,{padding:"none"}),e.jsx(b,{})]}),e.jsxs(J,{ref:d,children:[e.jsx(b,{padding:"checkbox"}),p.map((T,D)=>e.jsx(b,{align:T==="age"?"flex-end":"flex-start",minWidth:T==="name"?130:90,onResize:S(D+1),onResizeCommit:g(D+1),children:e.jsx(y,{children:B[o][T]})},T)),e.jsx(b,{padding:"none"}),e.jsx(b,{})]})]}),e.jsx(Ae,{colDividers:t,rowDividers:c,striped:l,children:u[o].map((T,D)=>{const w=j.indexOf(T.id)!==-1,V=`story-usage-checkbox-${T.id}`;return e.jsxs(J,{hover:!0,selected:w,tabIndex:0,children:[e.jsx(b,{overlap:!0,padding:"checkbox",children:e.jsx(te,{checked:w,color:"secondary",inputProps:{"aria-labelledby":V},onChange:()=>L(T.id)})}),e.jsx(b,{children:e.jsx(y,{children:T.id})}),e.jsx(b,{id:V,children:e.jsx(pn,{avatar:e.jsx(Ze,{alt:"John Sharp",src:"./avatar/6.png"}),primary:e.jsx(y,{children:T.name}),secondary:e.jsx(y,{children:T.city})})}),p.map(x=>x!=="name"&&x!=="id"&&(x==="age"?e.jsx(xn,{value:T[x],onEditAccept:f=>{u[o][D][x]=f,m({...u})}},x):e.jsx(b,{children:e.jsx(y,{children:T[x]})},x))),e.jsx(b,{padding:"none"}),e.jsx(b,{overlap:!0,align:"flex-end",children:e.jsx(W,{rounded:!0,"aria-label":o==="en"?"More":"Ещё",children:e.jsx(Re,{})})})]},T.id)})}),e.jsxs(Me,{sticky:0,children:[!!j.length&&e.jsxs(Ie,{count:j.length,label:o==="en"?"Selected":"Выбрано",style:{borderBottom:"1px solid var(--es-mono-a-a100)"},children:[e.jsx(W,{"aria-label":o==="en"?"Edit":"Редактировать",children:e.jsx(ye,{})}),e.jsx(Se,{flexItem:!0,orientation:"vertical"}),e.jsx(W,{"aria-label":o==="en"?"Unselect all":"Снять всё выделение",onClick:U,children:e.jsx(je,{})})]}),e.jsx(Ne,{}),e.jsxs(we,{count:100,itemsPerPage:10,page:1,style:{padding:"12px",paddingLeft:"16px"},onItemsPerPageChange:()=>{},onPageChange:()=>{},children:[e.jsx(Ee,{}),e.jsx(ke,{boundaryCount:0,siblingCount:0})]})]})]})}},G={render:function(a,s){const{striped:l,colDividers:t,rowDividers:c}=a,o=s.globals.locale||"en",r=i.useRef(null),d=i.useRef(null),[u,m]=i.useState(["checkbox"]),[p,R]=i.useState(["menu"]),[k,S]=i.useState(["56px","minmax(50px, 1fr)","minmax(150px, 2fr)","150px","minmax(100px, 2fr)","minmax(100px, 1fr)","minmax(0px, auto)","72px"]),{onResize:g,onResizeCommit:j}=Be(r,d,k,S),{selected:P,setSelected:A,isAllSelected:F,isSomeSelected:L,toggle:O,toggleAll:U}=We(q[o],{key:"id"}),T=()=>{A([])},D=f=>B[o][f],w=f=>f,V=f=>_=>{f==="left"&&(R(N=>N.filter(X=>!_.includes(X))),m(_)),f==="right"&&(m(N=>N.filter(X=>!_.includes(X))),R(_))},x=f=>{if(u.includes(f))return"left";if(p.includes(f))return"right"};return e.jsxs("div",{children:[e.jsxs("div",{className:"flex flex-col sm:flex-row gap-16 mb-16",style:{maxWidth:"850px"},children:[e.jsx(de,{fullWidth:!0,multiple:!0,getOptionLabel:D,getOptionValue:w,label:o==="en"?"Pin left":"Закрепить слева",options:me,size:"500",value:u,onChange:V("left")}),e.jsx(de,{fullWidth:!0,multiple:!0,getOptionLabel:D,getOptionValue:w,label:o==="en"?"Pin right":"Закрепить справа",options:me,size:"500",value:p,onChange:V("right")})]}),e.jsxs(ae,{ref:r,columns:k,children:[e.jsx(De,{colDividers:t,sticky:0,children:e.jsxs(J,{ref:d,children:[e.jsx(b,{padding:"checkbox",pin:x("checkbox"),children:e.jsx(te,{checked:F,color:"secondary",indeterminate:L,inputProps:{"aria-label":F?"Unselect all":"Select all"},onChange:()=>U()})}),e.jsx(b,{minWidth:100,pin:x("id"),onResize:g(1),onResizeCommit:j(1),children:e.jsx(y,{children:B[o].id})}),e.jsx(b,{minWidth:100,pin:x("name"),onResize:g(2),onResizeCommit:j(2),children:e.jsx(y,{children:B[o].name})}),e.jsx(b,{minWidth:100,pin:x("status"),onResize:g(3),onResizeCommit:j(3),children:e.jsx(y,{children:B[o].status})}),e.jsx(b,{minWidth:100,pin:x("age"),onResize:g(4),onResizeCommit:j(4),children:e.jsx(y,{children:B[o].age})}),e.jsx(b,{minWidth:100,pin:x("city"),onResize:g(5),onResizeCommit:j(5),children:e.jsx(y,{children:B[o].city})}),e.jsx(b,{padding:"none",pin:x("city")}),e.jsx(b,{pin:x("menu")})]})}),e.jsx(Ae,{colDividers:t,rowDividers:c,striped:l,children:q[o].map(f=>{const _=P.indexOf(f.id)!==-1,N=`story-usage-checkbox-${f.id}`;return e.jsxs(J,{hover:!1,selected:_,children:[e.jsx(b,{overlap:!0,padding:"checkbox",pin:x("checkbox"),children:e.jsx(te,{checked:_,color:"secondary",inputProps:{"aria-labelledby":N},onChange:()=>O(f.id)})}),e.jsx(b,{pin:x("id"),children:e.jsx(y,{children:f.id})}),e.jsx(b,{id:N,pin:x("name"),children:e.jsx(y,{children:f.name})}),e.jsx(b,{pin:x("status"),children:e.jsx(y,{children:f.status})}),e.jsx(b,{pin:x("age"),children:e.jsx(y,{children:f.age})}),e.jsx(b,{pin:x("city"),children:e.jsx(y,{children:f.city})}),e.jsx(b,{padding:"none",pin:x("city")}),e.jsx(b,{overlap:!0,align:"flex-end",pin:x("menu"),children:e.jsx(W,{rounded:!0,"aria-label":o==="en"?"More":"Ещё",children:e.jsx(Re,{})})})]},f.id)})}),e.jsxs(Me,{sticky:0,children:[!!P.length&&e.jsxs(Ie,{count:P.length,label:o==="en"?"Selected":"Выбрано",style:{borderBottom:"1px solid var(--es-mono-a-a100)"},children:[e.jsx(W,{"aria-label":o==="en"?"Edit":"Редактировать",children:e.jsx(ye,{})}),e.jsx(Se,{flexItem:!0,orientation:"vertical"}),e.jsx(W,{"aria-label":o==="en"?"Unselect all":"Снять всё выделение",onClick:T,children:e.jsx(je,{})})]}),e.jsx(Ne,{}),e.jsxs(we,{count:100,itemsPerPage:10,page:1,style:{padding:"12px",paddingLeft:"16px"},onItemsPerPageChange:()=>{},onPageChange:()=>{},children:[e.jsx(Ee,{}),e.jsx(ke,{boundaryCount:0,siblingCount:0})]})]})]})]})}},Lt=["Demo","ColumnPinning"];var be,pe,xe;ee.parameters={...ee.parameters,docs:{...(be=ee.parameters)==null?void 0:be.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const { striped, colDividers, rowDividers } = args;
    const locale = (context.globals.locale || 'en') as 'en' | 'ru';

    const ref = useRef<HTMLDivElement | null>(null);
    const rowRef = useRef<HTMLDivElement | null>(null);

    const [data, setData] = useState(DATA);
    const [fields] = useState<Array<keyof (typeof DATA)['en'][0]>>(['id', 'name', 'age', 'status', 'city']);
    const [columns, setColumns] = useState([
      '56px',
      'minmax(50px, 1fr)',
      'minmax(150px, 2fr)',
      '150px',
      'minmax(100px, 2fr)',
      'minmax(100px, 1fr)',
      'minmax(0px, auto)',
      '72px',
    ]);

    const { onResize, onResizeCommit } = useTableResize(ref, rowRef, columns, setColumns);

    const { selected, setSelected, isAllSelected, isSomeSelected, toggle, toggleAll } = useTableSelection(
      DATA[locale],
      {
        key: 'id',
      }
    );

    const onClose = useCallback(() => {
      setSelected([]);
    }, []);

    return (
      <Table ref={ref} columns={columns}>
        <TableHead colDividers={colDividers} sticky={0}>
          <TableRow>
            <TableCell padding="checkbox">
              <Checkbox
                checked={isAllSelected}
                color="secondary"
                indeterminate={isSomeSelected}
                inputProps={{ 'aria-label': isAllSelected ? 'Unselect all' : 'Select all' }}
                onChange={() => toggleAll()}
              />
            </TableCell>
            <TableCell colSpan={3} onResize={onResize(1, 3)} onResizeCommit={onResizeCommit(1, 3)}>
              {locale === 'en' ? 'Group 1' : 'Группа 1'}
            </TableCell>
            <TableCell colSpan={2} onResize={onResize(4, 2)} onResizeCommit={onResizeCommit(4, 2)}>
              {locale === 'en' ? 'Group 2' : 'Группа 2'}
            </TableCell>
            <TableCell padding="none" />
            <TableCell />
          </TableRow>
          <TableRow ref={rowRef}>
            <TableCell padding="checkbox" />
            {fields.map((field, index) => (
              <TableCell
                key={field}
                align={field === 'age' ? 'flex-end' : 'flex-start'}
                minWidth={field === 'name' ? 130 : 90}
                onResize={onResize(index + 1)}
                onResizeCommit={onResizeCommit(index + 1)}
              >
                <TableText>{NAMES[locale][field]}</TableText>
              </TableCell>
            ))}
            <TableCell padding="none" />
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody colDividers={colDividers} rowDividers={rowDividers} striped={striped}>
          {data[locale].map((row, i) => {
            const isSelected = selected.indexOf(row.id) !== -1;
            const labelId = \`story-usage-checkbox-\${row.id}\`;

            return (
              <TableRow key={row.id} hover selected={isSelected} tabIndex={0}>
                <TableCell overlap padding="checkbox">
                  <Checkbox
                    checked={isSelected}
                    color="secondary"
                    inputProps={{ 'aria-labelledby': labelId }}
                    onChange={() => toggle(row.id)}
                  />
                </TableCell>

                <TableCell>
                  <TableText>{row.id}</TableText>
                </TableCell>

                <TableCell id={labelId}>
                  <TableItem
                    avatar={<Avatar alt="John Sharp" src="./avatar/6.png" />}
                    primary={<TableText>{row.name}</TableText>}
                    secondary={<TableText>{row.city}</TableText>}
                  />
                </TableCell>

                {fields.map(
                  (field) =>
                    field !== 'name' &&
                    field !== 'id' &&
                    (field === 'age' ? (
                      <TableCellAge
                        key={field}
                        value={row[field]}
                        onEditAccept={(value) => {
                          data[locale][i][field as 'age'] = value;
                          setData({ ...data });
                        }}
                      />
                    ) : (
                      <TableCell key={field}>
                        <TableText>{row[field]}</TableText>
                      </TableCell>
                    ))
                )}
                <TableCell padding="none" />
                <TableCell overlap align="flex-end">
                  <Button rounded aria-label={locale === 'en' ? 'More' : 'Ещё'}>
                    <IconDotsVerticalLineW500 />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
        <TableFoot sticky={0}>
          {!!selected.length && (
            <TableActions
              count={selected.length}
              label={locale === 'en' ? 'Selected' : 'Выбрано'}
              style={{ borderBottom: '1px solid var(--es-mono-a-a100)' }}
            >
              <Button aria-label={locale === 'en' ? 'Edit' : 'Редактировать'}>
                <IconPencilLineW500 />
              </Button>
              <Divider flexItem orientation="vertical" />
              <Button aria-label={locale === 'en' ? 'Unselect all' : 'Снять всё выделение'} onClick={onClose}>
                <IconCloseLineW600 />
              </Button>
            </TableActions>
          )}
          <TableScrollbar />
          <Pagination
            count={100}
            itemsPerPage={10}
            page={1}
            style={{ padding: '12px', paddingLeft: '16px' }}
            onItemsPerPageChange={() => {
              /* */
            }}
            onPageChange={() => {
              /* */
            }}
          >
            <PaginationRange />
            <PaginationPages boundaryCount={0} siblingCount={0} />
          </Pagination>
        </TableFoot>
      </Table>
    );
  },
}`,...(xe=(pe=ee.parameters)==null?void 0:pe.docs)==null?void 0:xe.source}}};var he,fe,ge,Te,Ce;G.parameters={...G.parameters,docs:{...(he=G.parameters)==null?void 0:he.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const { striped, colDividers, rowDividers } = args;
    const locale = (context.globals.locale || 'en') as 'en' | 'ru';

    const ref = useRef<HTMLDivElement | null>(null);
    const rowRef = useRef<HTMLDivElement | null>(null);

    const [pinLeft, setPinLeft] = useState<Array<string>>(['checkbox']);
    const [pinRight, setPinRight] = useState<Array<string>>(['menu']);

    const [columns, setColumns] = useState([
      '56px',
      'minmax(50px, 1fr)',
      'minmax(150px, 2fr)',
      '150px',
      'minmax(100px, 2fr)',
      'minmax(100px, 1fr)',
      'minmax(0px, auto)',
      '72px',
    ]);

    const { onResize, onResizeCommit } = useTableResize(ref, rowRef, columns, setColumns);

    const { selected, setSelected, isAllSelected, isSomeSelected, toggle, toggleAll } = useTableSelection(
      DATA[locale],
      {
        key: 'id',
      }
    );

    const onClose = () => {
      setSelected([]);
    };

    const getFieldLabel = (field: string) => NAMES[locale][field as FieldName];
    const getFieldValue = (field: string) => field;

    const onPinChange = (pin: 'left' | 'right') => (value: string[]) => {
      if (pin === 'left') {
        setPinRight((prev) => prev.filter((e) => !value.includes(e)));
        setPinLeft(value);
      }

      if (pin === 'right') {
        setPinLeft((prev) => prev.filter((e) => !value.includes(e)));
        setPinRight(value);
      }
    };

    const getPin = (field: string) => {
      if (pinLeft.includes(field)) {
        return 'left';
      }

      if (pinRight.includes(field)) {
        return 'right';
      }

      return undefined;
    };

    return (
      <div>
        <div
          className="flex flex-col sm:flex-row gap-16 mb-16"
          style={{
            maxWidth: '850px',
          }}
        >
          <AutocompleteField<string>
            fullWidth
            multiple
            getOptionLabel={getFieldLabel}
            getOptionValue={getFieldValue}
            label={locale === 'en' ? 'Pin left' : 'Закрепить слева'}
            options={FIELDS}
            size="500"
            value={pinLeft}
            onChange={onPinChange('left')}
          />
          <AutocompleteField<string>
            fullWidth
            multiple
            getOptionLabel={getFieldLabel}
            getOptionValue={getFieldValue}
            label={locale === 'en' ? 'Pin right' : 'Закрепить справа'}
            options={FIELDS}
            size="500"
            value={pinRight}
            onChange={onPinChange('right')}
          />
        </div>
        <Table ref={ref} columns={columns}>
          <TableHead colDividers={colDividers} sticky={0}>
            <TableRow ref={rowRef}>
              <TableCell padding="checkbox" pin={getPin('checkbox')}>
                <Checkbox
                  checked={isAllSelected}
                  color="secondary"
                  indeterminate={isSomeSelected}
                  inputProps={{ 'aria-label': isAllSelected ? 'Unselect all' : 'Select all' }}
                  onChange={() => toggleAll()}
                />
              </TableCell>
              <TableCell minWidth={100} pin={getPin('id')} onResize={onResize(1)} onResizeCommit={onResizeCommit(1)}>
                <TableText>{NAMES[locale].id}</TableText>
              </TableCell>
              <TableCell minWidth={100} pin={getPin('name')} onResize={onResize(2)} onResizeCommit={onResizeCommit(2)}>
                <TableText>{NAMES[locale].name}</TableText>
              </TableCell>
              <TableCell
                minWidth={100}
                pin={getPin('status')}
                onResize={onResize(3)}
                onResizeCommit={onResizeCommit(3)}
              >
                <TableText>{NAMES[locale].status}</TableText>
              </TableCell>
              <TableCell minWidth={100} pin={getPin('age')} onResize={onResize(4)} onResizeCommit={onResizeCommit(4)}>
                <TableText>{NAMES[locale].age}</TableText>
              </TableCell>
              <TableCell minWidth={100} pin={getPin('city')} onResize={onResize(5)} onResizeCommit={onResizeCommit(5)}>
                <TableText>{NAMES[locale].city}</TableText>
              </TableCell>
              <TableCell padding="none" pin={getPin('city')} />
              <TableCell pin={getPin('menu')} />
            </TableRow>
          </TableHead>
          <TableBody colDividers={colDividers} rowDividers={rowDividers} striped={striped}>
            {DATA[locale].map((row) => {
              const isSelected = selected.indexOf(row.id) !== -1;
              const labelId = \`story-usage-checkbox-\${row.id}\`;

              return (
                <TableRow key={row.id} hover={false} selected={isSelected}>
                  <TableCell overlap padding="checkbox" pin={getPin('checkbox')}>
                    <Checkbox
                      checked={isSelected}
                      color="secondary"
                      inputProps={{ 'aria-labelledby': labelId }}
                      onChange={() => toggle(row.id)}
                    />
                  </TableCell>
                  <TableCell pin={getPin('id')}>
                    <TableText>{row.id}</TableText>
                  </TableCell>
                  <TableCell id={labelId} pin={getPin('name')}>
                    <TableText>{row.name}</TableText>
                  </TableCell>
                  <TableCell pin={getPin('status')}>
                    <TableText>{row.status}</TableText>
                  </TableCell>
                  <TableCell pin={getPin('age')}>
                    <TableText>{row.age}</TableText>
                  </TableCell>
                  <TableCell pin={getPin('city')}>
                    <TableText>{row.city}</TableText>
                  </TableCell>
                  <TableCell padding="none" pin={getPin('city')} />
                  <TableCell overlap align="flex-end" pin={getPin('menu')}>
                    <Button rounded aria-label={locale === 'en' ? 'More' : 'Ещё'}>
                      <IconDotsVerticalLineW500 />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
          <TableFoot sticky={0}>
            {!!selected.length && (
              <TableActions
                count={selected.length}
                label={locale === 'en' ? 'Selected' : 'Выбрано'}
                style={{ borderBottom: '1px solid var(--es-mono-a-a100)' }}
              >
                <Button aria-label={locale === 'en' ? 'Edit' : 'Редактировать'}>
                  <IconPencilLineW500 />
                </Button>
                <Divider flexItem orientation="vertical" />
                <Button aria-label={locale === 'en' ? 'Unselect all' : 'Снять всё выделение'} onClick={onClose}>
                  <IconCloseLineW600 />
                </Button>
              </TableActions>
            )}
            <TableScrollbar />
            <Pagination
              count={100}
              itemsPerPage={10}
              page={1}
              style={{ padding: '12px', paddingLeft: '16px' }}
              onItemsPerPageChange={() => {
                /* */
              }}
              onPageChange={() => {
                /* */
              }}
            >
              <PaginationRange />
              <PaginationPages boundaryCount={0} siblingCount={0} />
            </Pagination>
          </TableFoot>
        </Table>
      </div>
    );
  },
}`,...(ge=(fe=G.parameters)==null?void 0:fe.docs)==null?void 0:ge.source},description:{story:`Pinned (or frozen, locked, or sticky) columns are columns that are visible at all time while the user scrolls the data grid horizontally. They can be pinned either to the left or right side.

You may encounter issues if the sum of the widths of the pinned columns is larger than the width of the table. Make sure
that the table can accommodate properly, at least, these columns.`,...(Ce=(Te=G.parameters)==null?void 0:Te.docs)==null?void 0:Ce.description}}};export{G as ColumnPinning,ee as Demo,Lt as __namedExportsOrder,At as default};
