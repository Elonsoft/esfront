import{r as s,b as ne,d as ae,j as e,R as $}from"./iframe-DthC5g-h.js";import{c as _}from"./clsx.m-CH7BE6MN.js";import{u as ee}from"./useDefaultProps-BxTatoMT.js";import{u as se,S as V,b as k,a as oe,f as ue,d as ie,e as Q,c as re}from"./SidebarToggle-Cu8Iqc_l.js";import{u as le}from"./useForkRef-B76vKR34.js";import{T as me}from"./Tooltip-D2R_JPkI.js";import{L as ce}from"./MenuItem-Drx2mQpD.js";import{L as de}from"./ListItemIcon-ByGPnU8s.js";import{I as h}from"./IconAtLineW500-D_oRCmIO.js";import{I as pe}from"./IconAccountFillW500Lc-CKUbWa0t.js";import{F as z}from"./FormFieldAdornment-gkIe44Ix.js";import{T as ve}from"./TextField-D9suS6d0.js";import"./preload-helper-Dp1pzeXC.js";import"./useDocumentEventListener-DmbrFT2Z.js";import"./IconChevronLeftLineW300-z6Xo5zX4.js";import"./SvgIcon-KcH3cGNf.js";import"./useMediaQuery-TP5mu27s.js";import"./useResizeObserver-CLAnka_y.js";import"./ListItemText-D4UYDndY.js";import"./Button-Bu6tCX1d.js";import"./ButtonBase-B1-ZjFr3.js";import"./Collapse-Sk9R9vg2.js";import"./utils-WkKRVSMJ.js";import"./useTimeout-BYIoiukx.js";import"./useEvent-Bnp0poA9.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./OverlayScrollbars-Ch3G8sl_.js";import"./Divider-D29IVYvM.js";import"./useRefState-BOPej6ig.js";import"./useForceUpdate-BSuokDNp.js";import"./useScrollPosition-YAdZH4tP.js";import"./useMutationObserver-BiMpCvEO.js";import"./useElementEventListener-BSxKq18e.js";import"./Popper-C2jVnaAl.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-ClCbPWE7.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./setRef-B4em79P6.js";import"./Fade-BTj37Y5a.js";import"./createTransition-DYRurcIr.js";import"./useControlled-bVQcg145.js";import"./useId-C6k2oPdh.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerWindow-DZnlFwEW.js";import"./FormField.context-B1zb24-8.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./FormFieldLabel-D3tZbVz-.js";const qe=3,fe=300,be=(l,D,y,d)=>{const t=s.useRef([]),a=s.useRef(null),x=s.useRef(null),g=()=>{if(!l.current||!y)return 0;const n=l.current.getBoundingClientRect();n.left,n.top;const c={x:n.left+n.width,y:n.top};n.left,n.top+n.height;const v={x:n.left+n.width,y:n.top+n.height},o=t.current[t.current.length-1];let u=t.current[0];if(!o||(u||(u=o),u.x<n.left||u.x>v.x||u.y<n.top||u.y>v.y)||x.current&&o.x===x.current.x&&o.y===x.current.y)return 0;const i=(C,w)=>(w.y-C.y)/(w.x-C.x);let E=c,I=v;const M=i(o,E),L=i(o,I),A=i(u,E),P=i(u,I);return M<A&&L>P?(x.current=o,fe):(x.current=null,0)},m=n=>{const c=g();c?a.current=setTimeout(()=>{m(n)},c):d(n)};return s.useEffect(()=>()=>{a.current&&clearTimeout(a.current)},[]),{onMouseMove:n=>{t.current.push({x:n.pageX,y:n.pageY}),t.current.length>qe&&t.current.shift()},onMouseOver:n=>{a.current&&(clearTimeout(a.current),a.current=null),m(n.target)},onMouseLeave:()=>{a.current&&(clearTimeout(a.current),a.current=null)}}},O=s.createContext(null),xe=()=>{const l=s.useContext(O);if(l===null)throw new Error("No provider for SidenavContext");return l},te=({ref:l,...D})=>{const{className:y,style:d,children:t,open:a,disableEscapeKeyDown:x,disableItemHover:g,onClose:m}=ee({props:D,name:"ESSidenav"}),[p,q]=s.useState(!1),[b,n]=s.useState(null),[c,v]=s.useState(!1),o=s.useRef(null),u=s.useRef(null),i=s.useRef(null),E=ne(()=>{m&&m()});s.useEffect(()=>{const r=f=>{f.key==="Escape"&&m&&E.current()};return a&&m&&!x&&document.addEventListener("keydown",r),()=>document.removeEventListener("keydown",r)},[a,x]);const I=r=>{i.current&&clearTimeout(i.current),i.current=setTimeout(()=>{r&&(n(r),a||q(!0))},90)},M=()=>{i.current&&clearTimeout(i.current);const r=document.activeElement,f=document.querySelector(".es-sidenav__drawer");(!(f==null?void 0:f.contains(r))||(r==null?void 0:r.tagName)!=="INPUT")&&(c||q(!1))},L=r=>{if(a&&g)return;const f=r.closest(".es-sidenav-item__wrapper");f&&f.dataset.id?I(f.dataset.id):r.className.toString().includes("es-sidebar-menu")||r.className.toString().includes("es-sidebar__content")?I():(M(),i.current&&clearTimeout(i.current))},A=()=>{m==null||m(),q(!1),v(!1)},P=r=>{if(o.current&&r.key==="ArrowLeft"){const f=o.current.querySelector(`.es-sidenav-item[data-id="${b}"]`);f&&f.focus()}};ae("resize",()=>a&&m&&m());const{onMouseMove:C,onMouseOver:w,onMouseLeave:F}=be(o,"right",p,L),T=s.useMemo(()=>({open:a,hover:p,setHover:q,setItemId:n,itemId:b,disableItemHover:g,onClose:m}),[a,p,q,n,b,g]);return e.jsx(O.Provider,{value:T,children:e.jsxs("div",{ref:l,className:_("es-sidenav",y),style:d,children:[e.jsx("div",{className:"es-sidenav__container",onMouseLeave:M,children:$.Children.map(t,(r,f)=>f?e.jsx("div",{ref:u,className:_("es-sidenav__drawer",a&&"es-sidenav__drawer--open",p&&"es-sidenav__drawer--hover"),onKeyDown:P,onMouseDown:()=>v(!0),onMouseUp:()=>v(!1),children:$.cloneElement(r,{open:a||p,hover:p})}):e.jsx("div",{ref:o,className:"es-sidenav__rail",onMouseLeave:F,onMouseMove:C,onMouseOver:w,children:r}))}),!a&&p&&e.jsx("div",{"aria-hidden":"true",className:_("es-sidenav__overlay",a&&"es-sidenav__overlay--open",p&&"es-sidenav__overlay--hover"),onClick:A})]})})},R=({ref:l,...D})=>{const{className:y,id:d=null,icon:t,text:a,selected:x,onClick:g,onTouchStart:m,onKeyDown:p,onFocus:q,...b}=ee({props:D,name:"ESSidenavItem"}),{open:n,hover:c,itemId:v,setHover:o,setItemId:u,disableItemHover:i}=xe(),{color:E}=se(),[I,M]=s.useState(!1),L=I&&!(d&&d===v),A=s.useRef(null),P=le(A,l),C=s.useRef(!1),w=j=>{m==null||m(j),d&&!n&&(!c||d!==v)&&(C.current=!0)},F=j=>{if(d?(u(d),n||o(!0)):o(!1),C.current){C.current=!1,j.preventDefault(),j.stopPropagation();return}g==null||g(j)},T=j=>{q==null||q(j),d?(u(d),n||o(!0)):o(!1)},r=j=>{if(p==null||p(j),A.current&&j.key==="ArrowRight"){const K=A.current.closest(".es-sidenav").querySelector(".es-sidenav__drawer").querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');K&&K.focus()}},f=s.useCallback(()=>{M(!1)},[]),H=()=>{a&&(!d||d!==v&&n&&i)&&M(!0)};return e.jsx(me,{disableInteractive:!0,arrow:!!a,distance:-5,enterNextDelay:200,leaveDelay:120,open:L,placement:"right",slotProps:{popper:{className:"es-sidenav-item__tooltip"}},title:e.jsx(e.Fragment,{children:a}),onClose:f,onOpen:H,children:e.jsx("div",{className:"es-sidenav-item__wrapper","data-id":d,children:e.jsx(ce,{ref:P,button:!0,className:_("es-sidenav-item",`es-sidenav-item--color--${E}`,y),component:"div","data-id":d,selected:x,onClick:F,onFocus:T,onKeyDown:r,onTouchStart:w,...b,children:e.jsx(de,{children:t})})})})},U=l=>e.jsx(ve,{...l,className:_("sidenav-story-search",l.className)}),X=l=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"h6 px-16 py-16",style:{color:"var(--es-mono-a-a900)"},children:l.title}),e.jsx(ie,{})]}),N=l=>e.jsx("div",{className:"caption",style:{padding:"0 16px",color:"var(--es-mono-a-a600)",flexShrink:"0",flexWrap:"nowrap"},children:l.title}),S=l=>e.jsx(re,{...l,className:_("sidenav-story-menu-item",l.className)}),Y=220,B=300,qi={tags:["autodocs"],component:te,parameters:{references:["Sidenav","SidenavItem","Sidebar","SidebarDivider","SidebarItem","SidebarMenu","SidebarScrollable","SidebarSpacer","SidebarToggle"]},argTypes:{disableEscapeKeyDown:{control:{type:"boolean"}},disableItemHover:{control:{type:"boolean"}},color:{control:{type:"select"},options:["default","primary","secondary"]},open:{table:{disable:!0}}},args:{disableEscapeKeyDown:!1,disableItemHover:!1,color:"secondary"}},W={render:function({disableEscapeKeyDown:D,disableItemHover:y,color:d},{globals:{locale:t}}){const[a,x]=s.useState(!1),[g,m]=s.useState(287),[p,q]=s.useState(1),b=s.useRef(null),n=c=>{c.target.selectionStart!==0&&c.stopPropagation()};return e.jsxs("div",{style:{height:"100vh",margin:"-1rem",display:"flex",gap:"20px",overflow:"auto"},children:[e.jsxs(te,{disableEscapeKeyDown:D,disableItemHover:y,open:a,style:{position:"sticky",top:"0"},onClose:()=>x(!1),children:[e.jsxs(V,{color:d,children:[e.jsx(k,{children:e.jsx(R,{icon:e.jsx(h,{}),selected:p===1,onClick:()=>q(1)})}),e.jsx(oe,{open:a,onClick:()=>x(!a)}),e.jsxs(k,{children:[e.jsx(R,{icon:e.jsx(h,{}),id:"1",selected:p===2,text:t==="en"?"Projects":"Проекты",onClick:()=>{q(2),console.info("Projects")}}),e.jsx(R,{icon:e.jsx(h,{}),id:"2",selected:p===3,text:t==="en"?"Reports":"Отчеты",onClick:()=>{q(3),console.info("Reports")}})]}),e.jsx(ue,{}),e.jsx(ie,{}),e.jsx(k,{children:e.jsx(R,{icon:e.jsx(pe,{container:!0,containerSize:"24px"}),text:t==="en"?"Profile":"Профиль"})})]}),e.jsx(V,{maxWidth:B,minWidth:Y,width:g,onWidthChange:c=>{b.current&&a&&(b.current.style.transition="none",b.current.style.paddingLeft=`${Math.min(Math.max(c,Y),B)}px`)},onWidthChangeCommit:c=>{b.current&&a&&(b.current.style.transition="",b.current.style.paddingLeft=""),m(c)},children:e.jsx(O.Consumer,{children:c=>{switch(c==null?void 0:c.itemId){default:case"1":const v=u=>()=>{q(2),u()};return e.jsxs(s.Fragment,{children:[e.jsx(X,{title:t==="en"?"Projects":"Проекты"}),e.jsx(U,{placeholder:t==="en"?"Search":"Поиск",size:"400",startAdornment:e.jsx(z,{position:"start",children:e.jsx(h,{})}),variant:"outlined",onKeyDown:n}),e.jsxs(Q,{children:[e.jsx(N,{title:t==="en"?"Favorites":"Избранное"}),e.jsxs(k,{children:[e.jsx(S,{icon:e.jsx(h,{}),text:t==="en"?"All projects":"Все проекты",onClick:v(()=>console.info("All projects"))}),e.jsx(S,{icon:e.jsx(h,{}),id:"1",text:t==="en"?"Documents":"Документы",onClick:v(()=>console.info("Selected")),children:[...Array(10)].map((u,i)=>e.jsx(S,{inset:!0,text:(t==="en"?"Document":"Документ")+" №"+i,onClick:v(()=>console.info(`Project ${i}`))},i))}),e.jsx(S,{icon:e.jsx(h,{}),id:"2",text:t==="en"?"New projects":"Новые проекты",onClick:()=>console.info("Projects"),children:[...Array(10)].map((u,i)=>e.jsx(S,{inset:!0,text:(t==="en"?"New project":"Новый проект")+" №"+i,onClick:v(()=>console.info(`Project ${i}`))},i))})]}),e.jsx(N,{title:t==="en"?"Current projects":"Текущие проекты"}),e.jsx(k,{children:[...Array(5)].map((u,i)=>e.jsx(S,{icon:e.jsx(h,{}),text:(t==="en"?"Current project":"Текущий проект")+" №"+i,onClick:v(()=>console.info(`Current project ${i}`))},i))})]})]},"1");case"2":const o=u=>()=>{q(3),u()};return e.jsxs(s.Fragment,{children:[e.jsx(X,{title:t==="en"?"Reports":"Отчеты"}),e.jsx(U,{placeholder:t==="en"?"Search":"Поиск",size:"400",startAdornment:e.jsx(z,{position:"start",children:e.jsx(h,{})}),variant:"outlined",onKeyDown:n}),e.jsxs(Q,{children:[e.jsx(N,{title:t==="en"?"Favorites":"Избранное"}),e.jsxs(k,{children:[e.jsx(S,{icon:e.jsx(h,{}),id:"1",text:t==="en"?"All reports":"Все отчеты",onClick:o(()=>console.info("All reports"))}),e.jsx(S,{icon:e.jsx(h,{}),id:"2",text:t==="en"?"Saved reports":"Сохраненные отчеты",onClick:o(()=>console.info("Saved reports")),children:[...Array(5)].map((u,i)=>e.jsx(S,{inset:!0,text:(t==="en"?"Saved report":"Сохраненный отчет")+" №"+i,onClick:o(()=>console.info(`Saved report ${i}`))},i))}),e.jsx(S,{icon:e.jsx(h,{}),id:"3",text:t==="en"?"Scheduled reports":"Запланированные отчеты",children:[...Array(10)].map((u,i)=>e.jsx(S,{inset:!0,text:(t==="en"?"Scheduled report":"Запланированный отчет")+" №"+i,onClick:o(()=>console.info(`Report ${i}`))},i))})]}),e.jsx(N,{title:t==="en"?"Current reports":"Текущие отчеты"}),e.jsx(k,{children:[...Array(5)].map((u,i)=>e.jsx(S,{icon:e.jsx(h,{}),text:(t==="en"?"Current report":"Текущий отчет")+" №"+i,onClick:o(()=>console.info(`Current report ${i}`))},i))})]})]},"2")}}})})]}),e.jsxs("div",{ref:b,style:{transition:"padding-left 0.2s",paddingLeft:`${a?g:0}px`},children:[e.jsx("h2",{children:p}),e.jsx("p",{children:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim nostrum veniam fugit fugiat nihil possimus tenetur totam consectetur ea voluptates voluptatibus repellendus ducimus, voluptate delectus quidem. Repudiandae adipisci enim quae quibusdam dicta commodi voluptates qui numquam at libero dignissimos fugiat sequi aut quos, quod illum exercitationem facilis? Earum, ratione consectetur. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum nemo exercitationem iste? Eaque vel voluptas iusto aperiam minus omnis debitis corporis rem id vitae fugiat autem voluptatum, quidem ipsam sed perferendis voluptatibus minima laudantium quas laborum inventore a eos? Sint, pariatur. Nam consequatur ipsa ducimus? Distinctio nulla possimus officiis odit dolore accusamus? Necessitatibus voluptatibus odio accusantium minima. Esse, consectetur. Adipisci in voluptate dolore iure accusantium. Alias soluta eaque dolorem molestiae nihil numquam omnis quam vero animi perspiciatis praesentium, voluptate minima corporis atque! Voluptatum natus accusantium, recusandae voluptas maxime amet sapiente aliquam tempora repellendus dolor suscipit facere fugiat accusamus voluptatibus similique placeat labore enim voluptate odio tempore at deserunt quae dolores? Dolor, nemo? Est aliquid nihil nisi provident reiciendis dolores error fugiat minus beatae esse asperiores facere nulla enim nemo debitis, in fuga? Odio similique nisi pariatur esse ullam iure expedita sequi incidunt suscipit vel cumque deleniti architecto modi at vitae voluptatibus maxime accusantium dolorem deserunt, nostrum officiis eius consequuntur voluptate. Impedit magnam nisi enim quae atque vel, magni laboriosam amet fugiat libero voluptate in soluta corrupti tempore itaque voluptatibus repellat placeat id, alias sed. Velit ipsa voluptatem incidunt, reprehenderit rem a eos maiores? Voluptate similique dolor nihil! Numquam, minus voluptatum quidem rerum earum amet nam! Quaerat velit natus beatae, nulla a incidunt vel aliquam doloribus, explicabo omnis repellat architecto est accusamus voluptatum placeat officiis ut reiciendis dolor, illo voluptatem id. Expedita voluptatum omnis, esse veniam suscipit laboriosam facilis nulla quos molestias doloremque tempore iste. Ex, autem nesciunt nisi ut minus harum error voluptas id sapiente delectus excepturi doloremque fugiat? Assumenda distinctio, accusantium, numquam modi blanditiis aut vel explicabo officiis laborum nulla ipsa odit praesentium quas molestias tempora. Commodi est a molestias alias maiores, saepe deserunt tenetur enim exercitationem. Commodi fuga soluta repellat dolor odit quisquam vero id veniam ullam modi quis culpa, molestiae officia suscipit, atque earum. Consequuntur quasi temporibus facere voluptatem dolorem a molestiae, distinctio fugiat sint repudiandae praesentium omnis, minima tenetur nostrum fuga non quam sunt consectetur, facilis autem eum? Quibusdam accusantium assumenda illo aspernatur suscipit repellat, tempore laboriosam earum veritatis at saepe facere delectus laudantium pariatur obcaecati nisi veniam mollitia quas ea nam, minus expedita. Magnam id accusamus voluptas pariatur dolorem, ullam laudantium quis rem natus maiores ea dolore quod distinctio, corrupti rerum doloremque optio sapiente perspiciatis autem enim. Eum dignissimos iusto reprehenderit rem vel asperiores non, tempore quos quod! Modi possimus mollitia eligendi eaque ipsa sunt culpa laborum odit nulla voluptates dolore dolorem, dolorum non aspernatur! Sequi rerum eveniet doloremque vitae explicabo impedit, natus reprehenderit quas obcaecati omnis nam, blanditiis minima possimus harum id quisquam ullam et sit consequuntur quod quidem voluptatem quo iusto delectus. Animi iste molestias eveniet, aperiam ullam explicabo illum sint nisi quasi ipsum quaerat odit tempora repellat."}),e.jsx("p",{children:"Corrupti ipsum perspiciatis repellat possimus assumenda officiis quam ex, hic ratione adipisci quis eveniet tempora odio iste officia molestiae error, maxime sed rerum veritatis asperiores, ipsa laudantium fuga. Consectetur hic repellendus ipsum in ad vel ullam esse quo? Quaerat, deserunt ipsa! Eos eum accusantium dolores provident optio architecto saepe consequuntur expedita similique rem, deleniti necessitatibus quam, aliquid molestias repudiandae ullam sint! Praesentium nesciunt repudiandae illum accusamus, inventore nihil ipsam nobis expedita vitae placeat deleniti suscipit maxime cum sequi velit doloribus ut, voluptatem id odio dolor! Porro aliquid ut, autem sequi voluptates dolor at molestiae ducimus rem amet, ad recusandae quibusdam quis neque vero, exercitationem facere sint reiciendis accusantium eligendi dignissimos laborum. Ducimus vitae optio ipsam deleniti illo pariatur nobis veritatis provident tenetur repellendus culpa, quis odio porro ut maiores nulla voluptatem perspiciatis excepturi quasi architecto minus natus quia. Consectetur eum illo ut cumque magni praesentium dignissimos modi repudiandae assumenda ullam nemo, porro quod nobis necessitatibus in inventore ipsam fugiat ea aspernatur, dolore molestiae maxime quis ipsum sapiente. Doloremque officiis voluptas velit nihil ut id quae sint voluptatibus. Atque impedit at quisquam iure alias, in repellat tenetur laborum, ab accusantium molestias iste sapiente exercitationem explicabo incidunt minima ullam excepturi perferendis non consequuntur veritatis dolores? Eaque libero, commodi ad dolorum ex labore minus repellendus optio vel ut non veniam quisquam provident reprehenderit aut quia dolores nulla atque rerum quae eligendi ea fuga nemo. Officiis corporis illum repellat natus culpa molestias commodi et quidem, optio beatae autem ea inventore soluta amet eum itaque dolorem. Perferendis inventore corrupti mollitia dolorum necessitatibus nobis ullam perspiciatis eligendi tempora. Pariatur hic minus atque officiis illum cumque inventore at repellendus est consectetur non fugiat exercitationem necessitatibus voluptas aperiam distinctio assumenda quisquam, reiciendis, voluptatem expedita nihil minima beatae consequatur maxime! Earum praesentium quisquam temporibus, deleniti porro veritatis nisi fugit consectetur quae hic cupiditate suscipit aspernatur autem ullam obcaecati similique quasi nostrum dolores minus odio architecto? At, quam nam culpa exercitationem nisi eius, voluptas a odit libero vitae nulla laudantium praesentium non iure earum, autem dicta ratione quos ducimus maxime cumque enim nemo veritatis inventore. Nihil voluptatibus consectetur illo voluptates suscipit esse, quas et earum est facere? Unde, reprehenderit. Possimus tenetur consequatur ab molestias assumenda animi nihil deserunt eius doloremque, placeat deleniti error soluta nam suscipit, at aut quia, dolorum mollitia. Cum, aliquid? Et vel iusto quos modi tenetur enim, sapiente expedita asperiores at dignissimos veritatis fugit in ipsa culpa necessitatibus dolorem illum sit laudantium atque commodi! Porro, ex repudiandae quibusdam culpa nesciunt excepturi corrupti dolores commodi quas laudantium similique atque neque quidem minus cumque minima tempore fuga ad quisquam. Suscipit atque nobis aliquam, aspernatur, temporibus blanditiis eveniet aperiam architecto ullam totam repellat fugiat incidunt magnam."}),e.jsx("p",{children:"Fuga expedita omnis id nulla voluptatum, deleniti asperiores cupiditate laudantium assumenda veritatis corrupti nihil et natus alias. Repellat, fugiat quisquam! Accusamus reiciendis eum maiores harum nisi autem quos ducimus atque officiis, pariatur eaque sit ut molestiae veniam repellat ex quam ullam illum assumenda amet recusandae? Nostrum excepturi commodi, enim voluptatum esse vitae in temporibus beatae ea, quibusdam fugit ratione dignissimos. Recusandae nostrum quibusdam ab eum commodi quisquam eligendi quia vero esse illo aspernatur nesciunt mollitia totam odio atque, sit dicta voluptatibus cupiditate reprehenderit et ea ut voluptas! Molestias labore tempore fugit. Commodi consectetur aut voluptate cumque quos nostrum blanditiis deleniti animi molestiae maiores architecto itaque quaerat temporibus in vitae, excepturi iste nobis! Eius et ipsum fuga beatae ab, id tenetur ut cumque dolore voluptatibus expedita. Expedita dolore vel eaque modi dicta animi aliquid recusandae ab odit! Dignissimos reprehenderit earum quasi dicta? Corrupti voluptatibus iure excepturi voluptates est odit expedita accusantium fugiat eveniet minima, ut eius itaque? Dolor impedit labore nulla ab vero, odio molestias fugit ea quaerat inventore, earum suscipit veritatis error reiciendis maiores at corrupti necessitatibus tenetur dicta animi commodi, laudantium est! Quam repellat mollitia iste dolor ex consequuntur, sint nisi, beatae quaerat illum at vel harum minus hic ipsam. Voluptates porro blanditiis inventore perferendis similique, vero eos, sint autem excepturi odit earum, eveniet repudiandae? Vel hic assumenda aperiam iure maxime non, similique alias harum, possimus necessitatibus eius, unde dolores eos commodi omnis temporibus sapiente nesciunt ab distinctio culpa excepturi incidunt. Assumenda nostrum, dolor quia eaque expedita nulla debitis quis rem minima, impedit porro eius culpa cumque quas ratione eligendi eveniet optio itaque, necessitatibus commodi omnis quibusdam magnam cupiditate laboriosam."})]})]})}},fi=["Demo"];var G,J,Z;W.parameters={...W.parameters,docs:{...(G=W.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: function Render({ disableEscapeKeyDown, disableItemHover, color }, { globals: { locale } }) {
    const [isOpen, setIsOpen] = useState(false);
    const [width, setWidth] = useState(287);

    const [page, setPage] = useState(1);

    const ref = useRef<HTMLDivElement | null>(null);

    const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if ((event.target as HTMLInputElement).selectionStart !== 0) {
        event.stopPropagation();
      }
    };

    return (
      <div style={{ height: '100vh', margin: '-1rem', display: 'flex', gap: '20px', overflow: 'auto' }}>
        <Sidenav
          disableEscapeKeyDown={disableEscapeKeyDown}
          disableItemHover={disableItemHover}
          open={isOpen}
          style={{ position: 'sticky', top: '0' }}
          onClose={() => setIsOpen(false)}
        >
          <Sidebar color={color}>
            <SidebarMenu>
              <SidenavItem icon={<IconAtLineW500 />} selected={page === 1} onClick={() => setPage(1)} />
            </SidebarMenu>

            <SidebarToggle open={isOpen} onClick={() => setIsOpen(!isOpen)} />

            <SidebarMenu>
              <SidenavItem
                icon={<IconAtLineW500 />}
                id="1"
                selected={page === 2}
                text={locale === 'en' ? 'Projects' : 'Проекты'}
                onClick={() => {
                  setPage(2);
                  console.info('Projects');
                }}
              />
              <SidenavItem
                icon={<IconAtLineW500 />}
                id="2"
                selected={page === 3}
                text={locale === 'en' ? 'Reports' : 'Отчеты'}
                onClick={() => {
                  setPage(3);
                  console.info('Reports');
                }}
              />
            </SidebarMenu>

            <SidebarSpacer />
            <SidebarDivider />

            <SidebarMenu>
              <SidenavItem
                icon={<IconAccountFillW500Lc container containerSize="24px" />}
                text={locale === 'en' ? 'Profile' : 'Профиль'}
              />
            </SidebarMenu>
          </Sidebar>

          <Sidebar
            maxWidth={MAX_WIDTH}
            minWidth={MIN_WIDTH}
            width={width}
            onWidthChange={(value) => {
              if (ref.current && isOpen) {
                ref.current.style.transition = 'none';
                ref.current.style.paddingLeft = \`\${Math.min(Math.max(value, MIN_WIDTH), MAX_WIDTH)}px\`;
              }
            }}
            onWidthChangeCommit={(value: number) => {
              if (ref.current && isOpen) {
                ref.current.style.transition = '';
                ref.current.style.paddingLeft = '';
              }

              setWidth(value);
            }}
          >
            <SidenavContext.Consumer>
              {(value) => {
                switch (value?.itemId) {
                  default:
                  case '1':
                    const onProjectClick = (callback: () => void) => () => {
                      setPage(2);
                      callback();
                    };

                    return (
                      <Fragment key="1">
                        <SidebarHeading title={locale === 'en' ? 'Projects' : 'Проекты'} />
                        <SearchField
                          placeholder={locale === 'en' ? 'Search' : 'Поиск'}
                          size="400"
                          startAdornment={
                            <FormFieldAdornment position="start">
                              <IconAtLineW500 />
                            </FormFieldAdornment>
                          }
                          variant="outlined"
                          onKeyDown={onInputKeyDown}
                        />

                        <SidebarScrollable>
                          <SidebarCaption title={locale === 'en' ? 'Favorites' : 'Избранное'} />
                          <SidebarMenu>
                            <SidebarMenuItem
                              icon={<IconAtLineW500 />}
                              text={locale === 'en' ? 'All projects' : 'Все проекты'}
                              onClick={onProjectClick(() => console.info(\`All projects\`))}
                            />
                            <SidebarMenuItem
                              icon={<IconAtLineW500 />}
                              id="1"
                              text={locale === 'en' ? 'Documents' : 'Документы'}
                              onClick={onProjectClick(() => console.info(\`Selected\`))}
                            >
                              {[...Array(10)].map((_, idx) => (
                                <SidebarMenuItem
                                  key={idx}
                                  inset
                                  text={(locale === 'en' ? 'Document' : 'Документ') + ' №' + idx}
                                  onClick={onProjectClick(() => console.info(\`Project \${idx}\`))}
                                />
                              ))}
                            </SidebarMenuItem>
                            <SidebarMenuItem
                              icon={<IconAtLineW500 />}
                              id="2"
                              text={locale === 'en' ? 'New projects' : 'Новые проекты'}
                              onClick={() => console.info(\`Projects\`)}
                            >
                              {[...Array(10)].map((_, idx) => (
                                <SidebarMenuItem
                                  key={idx}
                                  inset
                                  text={(locale === 'en' ? 'New project' : 'Новый проект') + ' №' + idx}
                                  onClick={onProjectClick(() => console.info(\`Project \${idx}\`))}
                                />
                              ))}
                            </SidebarMenuItem>
                          </SidebarMenu>

                          <SidebarCaption title={locale === 'en' ? 'Current projects' : 'Текущие проекты'} />
                          <SidebarMenu>
                            {[...Array(5)].map((_, idx) => (
                              <SidebarMenuItem
                                key={idx}
                                icon={<IconAtLineW500 />}
                                text={(locale === 'en' ? 'Current project' : 'Текущий проект') + ' №' + idx}
                                onClick={onProjectClick(() => console.info(\`Current project \${idx}\`))}
                              />
                            ))}
                          </SidebarMenu>
                        </SidebarScrollable>
                      </Fragment>
                    );
                  case '2':
                    const onReportClick = (callback: () => void) => () => {
                      setPage(3);
                      callback();
                    };

                    return (
                      <Fragment key="2">
                        <SidebarHeading title={locale === 'en' ? 'Reports' : 'Отчеты'} />
                        <SearchField
                          placeholder={locale === 'en' ? 'Search' : 'Поиск'}
                          size="400"
                          startAdornment={
                            <FormFieldAdornment position="start">
                              <IconAtLineW500 />
                            </FormFieldAdornment>
                          }
                          variant="outlined"
                          onKeyDown={onInputKeyDown}
                        />

                        <SidebarScrollable>
                          <SidebarCaption title={locale === 'en' ? 'Favorites' : 'Избранное'} />
                          <SidebarMenu>
                            <SidebarMenuItem
                              icon={<IconAtLineW500 />}
                              id="1"
                              text={locale === 'en' ? 'All reports' : 'Все отчеты'}
                              onClick={onReportClick(() => console.info(\`All reports\`))}
                            />
                            <SidebarMenuItem
                              icon={<IconAtLineW500 />}
                              id="2"
                              text={locale === 'en' ? 'Saved reports' : 'Сохраненные отчеты'}
                              onClick={onReportClick(() => console.info(\`Saved reports\`))}
                            >
                              {[...Array(5)].map((_, idx) => (
                                <SidebarMenuItem
                                  key={idx}
                                  inset
                                  text={(locale === 'en' ? 'Saved report' : 'Сохраненный отчет') + ' №' + idx}
                                  onClick={onReportClick(() => console.info(\`Saved report \${idx}\`))}
                                />
                              ))}
                            </SidebarMenuItem>

                            <SidebarMenuItem
                              icon={<IconAtLineW500 />}
                              id="3"
                              text={locale === 'en' ? 'Scheduled reports' : 'Запланированные отчеты'}
                            >
                              {[...Array(10)].map((_, idx) => (
                                <SidebarMenuItem
                                  key={idx}
                                  inset
                                  text={(locale === 'en' ? 'Scheduled report' : 'Запланированный отчет') + ' №' + idx}
                                  onClick={onReportClick(() => console.info(\`Report \${idx}\`))}
                                />
                              ))}
                            </SidebarMenuItem>
                          </SidebarMenu>

                          <SidebarCaption title={locale === 'en' ? 'Current reports' : 'Текущие отчеты'} />
                          <SidebarMenu>
                            {[...Array(5)].map((_, idx) => (
                              <SidebarMenuItem
                                key={idx}
                                icon={<IconAtLineW500 />}
                                text={(locale === 'en' ? 'Current report' : 'Текущий отчет') + ' №' + idx}
                                onClick={onReportClick(() => console.info(\`Current report \${idx}\`))}
                              />
                            ))}
                          </SidebarMenu>
                        </SidebarScrollable>
                      </Fragment>
                    );
                }
              }}
            </SidenavContext.Consumer>
          </Sidebar>
        </Sidenav>

        <div ref={ref} style={{ transition: 'padding-left 0.2s', paddingLeft: \`\${isOpen ? width : 0}px\` }}>
          <h2>{page}</h2>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim nostrum veniam fugit fugiat nihil possimus
            tenetur totam consectetur ea voluptates voluptatibus repellendus ducimus, voluptate delectus quidem.
            Repudiandae adipisci enim quae quibusdam dicta commodi voluptates qui numquam at libero dignissimos fugiat
            sequi aut quos, quod illum exercitationem facilis? Earum, ratione consectetur. Lorem ipsum dolor, sit amet
            consectetur adipisicing elit. Cum nemo exercitationem iste? Eaque vel voluptas iusto aperiam minus omnis
            debitis corporis rem id vitae fugiat autem voluptatum, quidem ipsam sed perferendis voluptatibus minima
            laudantium quas laborum inventore a eos? Sint, pariatur. Nam consequatur ipsa ducimus? Distinctio nulla
            possimus officiis odit dolore accusamus? Necessitatibus voluptatibus odio accusantium minima. Esse,
            consectetur. Adipisci in voluptate dolore iure accusantium. Alias soluta eaque dolorem molestiae nihil
            numquam omnis quam vero animi perspiciatis praesentium, voluptate minima corporis atque! Voluptatum natus
            accusantium, recusandae voluptas maxime amet sapiente aliquam tempora repellendus dolor suscipit facere
            fugiat accusamus voluptatibus similique placeat labore enim voluptate odio tempore at deserunt quae dolores?
            Dolor, nemo? Est aliquid nihil nisi provident reiciendis dolores error fugiat minus beatae esse asperiores
            facere nulla enim nemo debitis, in fuga? Odio similique nisi pariatur esse ullam iure expedita sequi
            incidunt suscipit vel cumque deleniti architecto modi at vitae voluptatibus maxime accusantium dolorem
            deserunt, nostrum officiis eius consequuntur voluptate. Impedit magnam nisi enim quae atque vel, magni
            laboriosam amet fugiat libero voluptate in soluta corrupti tempore itaque voluptatibus repellat placeat id,
            alias sed. Velit ipsa voluptatem incidunt, reprehenderit rem a eos maiores? Voluptate similique dolor nihil!
            Numquam, minus voluptatum quidem rerum earum amet nam! Quaerat velit natus beatae, nulla a incidunt vel
            aliquam doloribus, explicabo omnis repellat architecto est accusamus voluptatum placeat officiis ut
            reiciendis dolor, illo voluptatem id. Expedita voluptatum omnis, esse veniam suscipit laboriosam facilis
            nulla quos molestias doloremque tempore iste. Ex, autem nesciunt nisi ut minus harum error voluptas id
            sapiente delectus excepturi doloremque fugiat? Assumenda distinctio, accusantium, numquam modi blanditiis
            aut vel explicabo officiis laborum nulla ipsa odit praesentium quas molestias tempora. Commodi est a
            molestias alias maiores, saepe deserunt tenetur enim exercitationem. Commodi fuga soluta repellat dolor odit
            quisquam vero id veniam ullam modi quis culpa, molestiae officia suscipit, atque earum. Consequuntur quasi
            temporibus facere voluptatem dolorem a molestiae, distinctio fugiat sint repudiandae praesentium omnis,
            minima tenetur nostrum fuga non quam sunt consectetur, facilis autem eum? Quibusdam accusantium assumenda
            illo aspernatur suscipit repellat, tempore laboriosam earum veritatis at saepe facere delectus laudantium
            pariatur obcaecati nisi veniam mollitia quas ea nam, minus expedita. Magnam id accusamus voluptas pariatur
            dolorem, ullam laudantium quis rem natus maiores ea dolore quod distinctio, corrupti rerum doloremque optio
            sapiente perspiciatis autem enim. Eum dignissimos iusto reprehenderit rem vel asperiores non, tempore quos
            quod! Modi possimus mollitia eligendi eaque ipsa sunt culpa laborum odit nulla voluptates dolore dolorem,
            dolorum non aspernatur! Sequi rerum eveniet doloremque vitae explicabo impedit, natus reprehenderit quas
            obcaecati omnis nam, blanditiis minima possimus harum id quisquam ullam et sit consequuntur quod quidem
            voluptatem quo iusto delectus. Animi iste molestias eveniet, aperiam ullam explicabo illum sint nisi quasi
            ipsum quaerat odit tempora repellat.
          </p>
          <p>
            Corrupti ipsum perspiciatis repellat possimus assumenda officiis quam ex, hic ratione adipisci quis eveniet
            tempora odio iste officia molestiae error, maxime sed rerum veritatis asperiores, ipsa laudantium fuga.
            Consectetur hic repellendus ipsum in ad vel ullam esse quo? Quaerat, deserunt ipsa! Eos eum accusantium
            dolores provident optio architecto saepe consequuntur expedita similique rem, deleniti necessitatibus quam,
            aliquid molestias repudiandae ullam sint! Praesentium nesciunt repudiandae illum accusamus, inventore nihil
            ipsam nobis expedita vitae placeat deleniti suscipit maxime cum sequi velit doloribus ut, voluptatem id odio
            dolor! Porro aliquid ut, autem sequi voluptates dolor at molestiae ducimus rem amet, ad recusandae quibusdam
            quis neque vero, exercitationem facere sint reiciendis accusantium eligendi dignissimos laborum. Ducimus
            vitae optio ipsam deleniti illo pariatur nobis veritatis provident tenetur repellendus culpa, quis odio
            porro ut maiores nulla voluptatem perspiciatis excepturi quasi architecto minus natus quia. Consectetur eum
            illo ut cumque magni praesentium dignissimos modi repudiandae assumenda ullam nemo, porro quod nobis
            necessitatibus in inventore ipsam fugiat ea aspernatur, dolore molestiae maxime quis ipsum sapiente.
            Doloremque officiis voluptas velit nihil ut id quae sint voluptatibus. Atque impedit at quisquam iure alias,
            in repellat tenetur laborum, ab accusantium molestias iste sapiente exercitationem explicabo incidunt minima
            ullam excepturi perferendis non consequuntur veritatis dolores? Eaque libero, commodi ad dolorum ex labore
            minus repellendus optio vel ut non veniam quisquam provident reprehenderit aut quia dolores nulla atque
            rerum quae eligendi ea fuga nemo. Officiis corporis illum repellat natus culpa molestias commodi et quidem,
            optio beatae autem ea inventore soluta amet eum itaque dolorem. Perferendis inventore corrupti mollitia
            dolorum necessitatibus nobis ullam perspiciatis eligendi tempora. Pariatur hic minus atque officiis illum
            cumque inventore at repellendus est consectetur non fugiat exercitationem necessitatibus voluptas aperiam
            distinctio assumenda quisquam, reiciendis, voluptatem expedita nihil minima beatae consequatur maxime! Earum
            praesentium quisquam temporibus, deleniti porro veritatis nisi fugit consectetur quae hic cupiditate
            suscipit aspernatur autem ullam obcaecati similique quasi nostrum dolores minus odio architecto? At, quam
            nam culpa exercitationem nisi eius, voluptas a odit libero vitae nulla laudantium praesentium non iure
            earum, autem dicta ratione quos ducimus maxime cumque enim nemo veritatis inventore. Nihil voluptatibus
            consectetur illo voluptates suscipit esse, quas et earum est facere? Unde, reprehenderit. Possimus tenetur
            consequatur ab molestias assumenda animi nihil deserunt eius doloremque, placeat deleniti error soluta nam
            suscipit, at aut quia, dolorum mollitia. Cum, aliquid? Et vel iusto quos modi tenetur enim, sapiente
            expedita asperiores at dignissimos veritatis fugit in ipsa culpa necessitatibus dolorem illum sit laudantium
            atque commodi! Porro, ex repudiandae quibusdam culpa nesciunt excepturi corrupti dolores commodi quas
            laudantium similique atque neque quidem minus cumque minima tempore fuga ad quisquam. Suscipit atque nobis
            aliquam, aspernatur, temporibus blanditiis eveniet aperiam architecto ullam totam repellat fugiat incidunt
            magnam.
          </p>
          <p>
            Fuga expedita omnis id nulla voluptatum, deleniti asperiores cupiditate laudantium assumenda veritatis
            corrupti nihil et natus alias. Repellat, fugiat quisquam! Accusamus reiciendis eum maiores harum nisi autem
            quos ducimus atque officiis, pariatur eaque sit ut molestiae veniam repellat ex quam ullam illum assumenda
            amet recusandae? Nostrum excepturi commodi, enim voluptatum esse vitae in temporibus beatae ea, quibusdam
            fugit ratione dignissimos. Recusandae nostrum quibusdam ab eum commodi quisquam eligendi quia vero esse illo
            aspernatur nesciunt mollitia totam odio atque, sit dicta voluptatibus cupiditate reprehenderit et ea ut
            voluptas! Molestias labore tempore fugit. Commodi consectetur aut voluptate cumque quos nostrum blanditiis
            deleniti animi molestiae maiores architecto itaque quaerat temporibus in vitae, excepturi iste nobis! Eius
            et ipsum fuga beatae ab, id tenetur ut cumque dolore voluptatibus expedita. Expedita dolore vel eaque modi
            dicta animi aliquid recusandae ab odit! Dignissimos reprehenderit earum quasi dicta? Corrupti voluptatibus
            iure excepturi voluptates est odit expedita accusantium fugiat eveniet minima, ut eius itaque? Dolor impedit
            labore nulla ab vero, odio molestias fugit ea quaerat inventore, earum suscipit veritatis error reiciendis
            maiores at corrupti necessitatibus tenetur dicta animi commodi, laudantium est! Quam repellat mollitia iste
            dolor ex consequuntur, sint nisi, beatae quaerat illum at vel harum minus hic ipsam. Voluptates porro
            blanditiis inventore perferendis similique, vero eos, sint autem excepturi odit earum, eveniet repudiandae?
            Vel hic assumenda aperiam iure maxime non, similique alias harum, possimus necessitatibus eius, unde dolores
            eos commodi omnis temporibus sapiente nesciunt ab distinctio culpa excepturi incidunt. Assumenda nostrum,
            dolor quia eaque expedita nulla debitis quis rem minima, impedit porro eius culpa cumque quas ratione
            eligendi eveniet optio itaque, necessitatibus commodi omnis quibusdam magnam cupiditate laboriosam.
          </p>
        </div>
      </div>
    );
  },
}`,...(Z=(J=W.parameters)==null?void 0:J.docs)==null?void 0:Z.source}}};export{W as Demo,fi as __namedExportsOrder,qi as default};
