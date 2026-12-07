import{r as u,b as ne,d as ae,j as e,R as $}from"./iframe-BXfFBSsg.js";import{c as _}from"./clsx.m-CH7BE6MN.js";import{u as ee}from"./useDefaultProps-BU5bs4XQ.js";import{u as se,S as V,b as D,a as oe,f as ue,d as ie,e as Q,c as re}from"./SidebarToggle-Jse0XyMb.js";import{u as le}from"./useForkRef-264y7rVk.js";import{T as me}from"./Tooltip-BMu_etZZ.js";import{L as ce}from"./MenuItem-BIWAlZPc.js";import{L as de}from"./ListItemIcon-CY7GAMsb.js";import{I as h}from"./IconAtLineW500-BFuszdRY.js";import{I as pe}from"./IconAccountFillW500Lc-46mb_jb0.js";import{F as z}from"./FormFieldAdornment-CI7DWm2c.js";import{T as ve}from"./TextField-DrHzjL5Q.js";import"./preload-helper-Dp1pzeXC.js";import"./useDocumentEventListener-aK0u5gN0.js";import"./IconChevronLeftLineW300-CG69dvHp.js";import"./SvgIcon-C5ShdeSA.js";import"./useMediaQuery-B5wGnPKE.js";import"./useResizeObserver-BN3SD19E.js";import"./ListItemText-CiSmvXvs.js";import"./Button-gmEqCd2C.js";import"./ButtonBase-BuIFCeeh.js";import"./Collapse-RlXI5GRY.js";import"./utils-BpgjKZHU.js";import"./useTimeout-te0NJI4k.js";import"./useEvent-0qKo0JAo.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./OverlayScrollbars-CrYpswkN.js";import"./Divider-BUXrrRa0.js";import"./useRefState-BTVJFFNS.js";import"./useForceUpdate-COQvUgJ7.js";import"./useScrollPosition-CSLNBOX9.js";import"./useMutationObserver-CKiOaQAK.js";import"./useElementEventListener-D72idM3f.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./Fade-BMB-qCfC.js";import"./createTransition-C7Sbtojb.js";import"./useControlled-BAPC8uO3.js";import"./useId-BQg86HGZ.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerWindow-DZnlFwEW.js";import"./FormField.context-CWAmeWSN.js";import"./FormFieldHelperText-BOuvdR36.js";import"./FormFieldLabel-C9qO-ESM.js";const qe=3,fe=300,be=(l,E,I,d)=>{const t=u.useRef([]),a=u.useRef(null),x=u.useRef(null),g=()=>{if(!l.current||!I)return 0;const n=l.current.getBoundingClientRect();n.left,n.top;const m={x:n.left+n.width,y:n.top};n.left+n.width,n.top;const v={x:n.left+n.width,y:n.top+n.height},s=t.current[t.current.length-1];let o=t.current[0];if(!s||(o||(o=s),o.x<n.left||o.x>v.x||o.y<n.top||o.y>v.y)||x.current&&s.x===x.current.x&&s.y===x.current.y)return 0;const i=(y,w)=>(w.y-y.y)/(w.x-y.x);let M=m,C=v;M=m,C=v;const A=i(s,M),L=i(s,C),k=i(o,M),P=i(o,C);return A<k&&L>P?(x.current=s,fe):(x.current=null,0)},c=n=>{const m=g();m?a.current=setTimeout(()=>{c(n)},m):d(n)};return{onMouseMove:n=>{t.current.push({x:n.pageX,y:n.pageY}),t.current.length>qe&&t.current.shift()},onMouseOver:n=>{a.current&&(clearTimeout(a.current),a.current=null),c(n.target)},onMouseLeave:()=>{a.current&&(clearTimeout(a.current),a.current=null)}}},O=u.createContext(null),xe=()=>{const l=u.useContext(O);if(l===null)throw new Error("No provider for SidenavContext");return l},te=({ref:l,...E})=>{const{className:I,style:d,children:t,open:a,disableEscapeKeyDown:x,disableItemHover:g,onClose:c}=ee({props:E,name:"ESSidenav"}),[p,q]=u.useState(!1),[b,n]=u.useState(null),[m,v]=u.useState(!1),s=u.useRef(null),o=u.useRef(null),i=u.useRef(null),M=ne(()=>{c&&c()});u.useEffect(()=>{const r=f=>{f.key==="Escape"&&c&&M.current()};return a&&c&&!x&&document.addEventListener("keydown",r),()=>document.removeEventListener("keydown",r)},[a,x]);const C=r=>{i.current&&clearTimeout(i.current),i.current=setTimeout(()=>{r&&(n(r),a||q(!0))},90)},A=()=>{i.current&&clearTimeout(i.current);const r=document.activeElement,f=document.querySelector(".es-sidenav__drawer");(!(f==null?void 0:f.contains(r))||(r==null?void 0:r.tagName)!=="INPUT")&&(m||q(!1))},L=r=>{if(a&&g)return;const f=r.closest(".es-sidenav-item__wrapper");f&&f.dataset.id?C(f.dataset.id):r.className.toString().includes("es-sidebar-menu")||r.className.toString().includes("es-sidebar__content")?C():(A(),i.current&&clearTimeout(i.current))},k=()=>{c==null||c(),q(!1),v(!1)},P=r=>{if(s.current&&r.key==="ArrowLeft"){const f=s.current.querySelector(`.es-sidenav-item[data-id="${b}"]`);f&&f.focus()}};ae("resize",()=>a&&c&&c());const{onMouseMove:y,onMouseOver:w,onMouseLeave:F}=be(s,"left",p,L),T=u.useMemo(()=>({open:a,hover:p,setHover:q,setItemId:n,itemId:b,disableItemHover:g,onClose:c}),[a,p,q,n,b,g]);return e.jsx(O.Provider,{value:T,children:e.jsxs("div",{ref:l,className:_("es-sidenav",I),style:d,children:[e.jsx("div",{className:"es-sidenav__container",onMouseLeave:A,children:$.Children.map(t,(r,f)=>f?e.jsx("div",{ref:o,className:_("es-sidenav__drawer",a&&"es-sidenav__drawer--open",p&&"es-sidenav__drawer--hover"),onKeyDown:P,onMouseDown:()=>v(!0),onMouseUp:()=>v(!1),children:$.cloneElement(r,{open:a||p,hover:p})}):e.jsx("div",{ref:s,className:"es-sidenav__rail",onMouseLeave:F,onMouseMove:y,onMouseOver:w,children:r}))}),!a&&p&&e.jsx("div",{"aria-hidden":"true",className:_("es-sidenav__overlay",a&&"es-sidenav__overlay--open",p&&"es-sidenav__overlay--hover"),onClick:k})]})})},R=({ref:l,...E})=>{const{className:I,id:d=null,icon:t,text:a,selected:x,onClick:g,onTouchStart:c,onKeyDown:p,onFocus:q,...b}=ee({props:E,name:"ESSidenavItem"}),{open:n,hover:m,itemId:v,setHover:s,setItemId:o,disableItemHover:i}=xe(),{color:M}=se(),[C,A]=u.useState(!1),L=C&&!(d&&d===v),k=u.useRef(null),P=le(k,l),y=u.useRef(!1),w=j=>{c==null||c(j),d&&!n&&(!m||d!==v)&&(y.current=!0)},F=j=>{if(d?(o(d),n||s(!0)):s(!1),y.current){y.current=!1,j.preventDefault(),j.stopPropagation();return}g==null||g(j)},T=j=>{q==null||q(j),d?(o(d),n||s(!0)):s(!1)},r=j=>{if(p==null||p(j),k.current&&j.key==="ArrowRight"){const K=k.current.closest(".es-sidenav").querySelector(".es-sidenav__drawer").querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');K&&K.focus()}},f=u.useCallback(()=>{A(!1)},[]),H=()=>{a&&(!d||d!==v&&n&&i)&&A(!0)};return e.jsx(me,{disableInteractive:!0,arrow:!!a,distance:-5,enterNextDelay:200,leaveDelay:120,open:L,placement:"right",slotProps:{popper:{className:"es-sidenav-item__tooltip"}},title:e.jsx(e.Fragment,{children:a}),onClose:f,onOpen:H,children:e.jsx("div",{className:"es-sidenav-item__wrapper","data-id":d,children:e.jsx(ce,{ref:P,button:!0,className:_("es-sidenav-item",`es-sidenav-item--color--${M}`,I),component:"div","data-id":d,selected:x,onClick:F,onFocus:T,onKeyDown:r,onTouchStart:w,...b,children:e.jsx(de,{children:t})})})})},U=l=>e.jsx(ve,{...l,className:_("sidenav-story-search",l.className)}),X=l=>e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"h6 px-16 py-16",style:{color:"var(--es-mono-a-a900)"},children:l.title}),e.jsx(ie,{})]}),N=l=>e.jsx("div",{className:"caption",style:{padding:"0 16px",color:"var(--es-mono-a-a600)",flexShrink:"0",flexWrap:"nowrap"},children:l.title}),S=l=>e.jsx(re,{...l,className:_("sidenav-story-menu-item",l.className)}),Y=220,B=300,qi={tags:["autodocs"],component:te,parameters:{references:["Sidenav","SidenavItem","Sidebar","SidebarDivider","SidebarItem","SidebarMenu","SidebarScrollable","SidebarSpacer","SidebarToggle"]},argTypes:{disableEscapeKeyDown:{control:{type:"boolean"}},disableItemHover:{control:{type:"boolean"}},color:{control:{type:"select"},options:["default","primary","secondary"]},open:{table:{disable:!0}}},args:{disableEscapeKeyDown:!1,disableItemHover:!1,color:"secondary"}},W={render:function({disableEscapeKeyDown:E,disableItemHover:I,color:d},{globals:{locale:t}}){const[a,x]=u.useState(!1),[g,c]=u.useState(287),[p,q]=u.useState(1),b=u.useRef(null),n=m=>{m.target.selectionStart!==0&&m.stopPropagation()};return e.jsxs("div",{style:{height:"100vh",margin:"-1rem",display:"flex",gap:"20px",overflow:"auto"},children:[e.jsxs(te,{disableEscapeKeyDown:E,disableItemHover:I,open:a,style:{position:"sticky",top:"0"},onClose:()=>x(!1),children:[e.jsxs(V,{color:d,children:[e.jsx(D,{children:e.jsx(R,{icon:e.jsx(h,{}),selected:p===1,onClick:()=>q(1)})}),e.jsx(oe,{open:a,onClick:()=>x(!a)}),e.jsxs(D,{children:[e.jsx(R,{icon:e.jsx(h,{}),id:"1",selected:p===2,text:t==="en"?"Projects":"Проекты",onClick:()=>{q(2),console.info("Projects")}}),e.jsx(R,{icon:e.jsx(h,{}),id:"2",selected:p===3,text:t==="en"?"Reports":"Отчеты",onClick:()=>{q(3),console.info("Reports")}})]}),e.jsx(ue,{}),e.jsx(ie,{}),e.jsx(D,{children:e.jsx(R,{icon:e.jsx(pe,{container:!0,containerSize:"24px"}),text:t==="en"?"Profile":"Профиль"})})]}),e.jsx(V,{maxWidth:B,minWidth:Y,width:g,onWidthChange:m=>{b.current&&a&&(b.current.style.transition="none",b.current.style.paddingLeft=`${Math.min(Math.max(m,Y),B)}px`)},onWidthChangeCommit:m=>{b.current&&a&&(b.current.style.transition="",b.current.style.paddingLeft=""),c(m)},children:e.jsx(O.Consumer,{children:m=>{switch(m==null?void 0:m.itemId){default:case"1":const v=o=>()=>{q(2),o()};return e.jsxs(u.Fragment,{children:[e.jsx(X,{title:t==="en"?"Projects":"Проекты"}),e.jsx(U,{placeholder:t==="en"?"Search":"Поиск",size:"400",startAdornment:e.jsx(z,{position:"start",children:e.jsx(h,{})}),variant:"outlined",onKeyDown:n}),e.jsxs(Q,{children:[e.jsx(N,{title:t==="en"?"Favorites":"Избранное"}),e.jsxs(D,{children:[e.jsx(S,{icon:e.jsx(h,{}),text:t==="en"?"All projects":"Все проекты",onClick:v(()=>console.info("All projects"))}),e.jsx(S,{icon:e.jsx(h,{}),id:"1",text:t==="en"?"Documents":"Документы",onClick:v(()=>console.info("Selected")),children:[...Array(10)].map((o,i)=>e.jsx(S,{inset:!0,text:(t==="en"?"Document":"Документ")+" №"+i,onClick:v(()=>console.info(`Project ${i}`))},i))}),e.jsx(S,{icon:e.jsx(h,{}),id:"2",text:t==="en"?"New projects":"Новые проекты",onClick:()=>console.info("Projects"),children:[...Array(10)].map((o,i)=>e.jsx(S,{inset:!0,text:(t==="en"?"New project":"Новый проект")+" №"+i,onClick:v(()=>console.info(`Project ${i}`))},i))})]}),e.jsx(N,{title:t==="en"?"Current projects":"Текущие проекты"}),e.jsx(D,{children:[...Array(5)].map((o,i)=>e.jsx(S,{icon:e.jsx(h,{}),text:(t==="en"?"Current project":"Текущий проект")+" №"+i,onClick:v(()=>console.info(`Current project ${i}`))},i))})]})]},"1");case"2":const s=o=>()=>{q(3),o()};return e.jsxs(u.Fragment,{children:[e.jsx(X,{title:t==="en"?"Reports":"Отчеты"}),e.jsx(U,{placeholder:t==="en"?"Search":"Поиск",size:"400",startAdornment:e.jsx(z,{position:"start",children:e.jsx(h,{})}),variant:"outlined",onKeyDown:n}),e.jsxs(Q,{children:[e.jsx(N,{title:t==="en"?"Favorites":"Избранное"}),e.jsxs(D,{children:[e.jsx(S,{icon:e.jsx(h,{}),id:"1",text:t==="en"?"All reports":"Все отчеты",onClick:s(()=>console.info("All reports"))}),e.jsx(S,{icon:e.jsx(h,{}),id:"2",text:t==="en"?"Saved reports":"Сохраненные отчеты",onClick:s(()=>console.info("Saved reports")),children:[...Array(5)].map((o,i)=>e.jsx(S,{inset:!0,text:(t==="en"?"Saved report":"Сохраненный отчет")+" №"+i,onClick:s(()=>console.info(`Saved report ${i}`))},i))}),e.jsx(S,{icon:e.jsx(h,{}),id:"3",text:t==="en"?"Scheduled reports":"Запланированные отчеты",children:[...Array(10)].map((o,i)=>e.jsx(S,{inset:!0,text:(t==="en"?"Scheduled report":"Запланированный отчет")+" №"+i,onClick:s(()=>console.info(`Report ${i}`))},i))})]}),e.jsx(N,{title:t==="en"?"Current reports":"Текущие отчеты"}),e.jsx(D,{children:[...Array(5)].map((o,i)=>e.jsx(S,{icon:e.jsx(h,{}),text:(t==="en"?"Current report":"Текущий отчет")+" №"+i,onClick:s(()=>console.info(`Current report ${i}`))},i))})]})]},"2")}}})})]}),e.jsxs("div",{ref:b,style:{transition:"padding-left 0.2s",paddingLeft:`${a?g:0}px`},children:[e.jsx("h2",{children:p}),e.jsx("p",{children:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim nostrum veniam fugit fugiat nihil possimus tenetur totam consectetur ea voluptates voluptatibus repellendus ducimus, voluptate delectus quidem. Repudiandae adipisci enim quae quibusdam dicta commodi voluptates qui numquam at libero dignissimos fugiat sequi aut quos, quod illum exercitationem facilis? Earum, ratione consectetur. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum nemo exercitationem iste? Eaque vel voluptas iusto aperiam minus omnis debitis corporis rem id vitae fugiat autem voluptatum, quidem ipsam sed perferendis voluptatibus minima laudantium quas laborum inventore a eos? Sint, pariatur. Nam consequatur ipsa ducimus? Distinctio nulla possimus officiis odit dolore accusamus? Necessitatibus voluptatibus odio accusantium minima. Esse, consectetur. Adipisci in voluptate dolore iure accusantium. Alias soluta eaque dolorem molestiae nihil numquam omnis quam vero animi perspiciatis praesentium, voluptate minima corporis atque! Voluptatum natus accusantium, recusandae voluptas maxime amet sapiente aliquam tempora repellendus dolor suscipit facere fugiat accusamus voluptatibus similique placeat labore enim voluptate odio tempore at deserunt quae dolores? Dolor, nemo? Est aliquid nihil nisi provident reiciendis dolores error fugiat minus beatae esse asperiores facere nulla enim nemo debitis, in fuga? Odio similique nisi pariatur esse ullam iure expedita sequi incidunt suscipit vel cumque deleniti architecto modi at vitae voluptatibus maxime accusantium dolorem deserunt, nostrum officiis eius consequuntur voluptate. Impedit magnam nisi enim quae atque vel, magni laboriosam amet fugiat libero voluptate in soluta corrupti tempore itaque voluptatibus repellat placeat id, alias sed. Velit ipsa voluptatem incidunt, reprehenderit rem a eos maiores? Voluptate similique dolor nihil! Numquam, minus voluptatum quidem rerum earum amet nam! Quaerat velit natus beatae, nulla a incidunt vel aliquam doloribus, explicabo omnis repellat architecto est accusamus voluptatum placeat officiis ut reiciendis dolor, illo voluptatem id. Expedita voluptatum omnis, esse veniam suscipit laboriosam facilis nulla quos molestias doloremque tempore iste. Ex, autem nesciunt nisi ut minus harum error voluptas id sapiente delectus excepturi doloremque fugiat? Assumenda distinctio, accusantium, numquam modi blanditiis aut vel explicabo officiis laborum nulla ipsa odit praesentium quas molestias tempora. Commodi est a molestias alias maiores, saepe deserunt tenetur enim exercitationem. Commodi fuga soluta repellat dolor odit quisquam vero id veniam ullam modi quis culpa, molestiae officia suscipit, atque earum. Consequuntur quasi temporibus facere voluptatem dolorem a molestiae, distinctio fugiat sint repudiandae praesentium omnis, minima tenetur nostrum fuga non quam sunt consectetur, facilis autem eum? Quibusdam accusantium assumenda illo aspernatur suscipit repellat, tempore laboriosam earum veritatis at saepe facere delectus laudantium pariatur obcaecati nisi veniam mollitia quas ea nam, minus expedita. Magnam id accusamus voluptas pariatur dolorem, ullam laudantium quis rem natus maiores ea dolore quod distinctio, corrupti rerum doloremque optio sapiente perspiciatis autem enim. Eum dignissimos iusto reprehenderit rem vel asperiores non, tempore quos quod! Modi possimus mollitia eligendi eaque ipsa sunt culpa laborum odit nulla voluptates dolore dolorem, dolorum non aspernatur! Sequi rerum eveniet doloremque vitae explicabo impedit, natus reprehenderit quas obcaecati omnis nam, blanditiis minima possimus harum id quisquam ullam et sit consequuntur quod quidem voluptatem quo iusto delectus. Animi iste molestias eveniet, aperiam ullam explicabo illum sint nisi quasi ipsum quaerat odit tempora repellat."}),e.jsx("p",{children:"Corrupti ipsum perspiciatis repellat possimus assumenda officiis quam ex, hic ratione adipisci quis eveniet tempora odio iste officia molestiae error, maxime sed rerum veritatis asperiores, ipsa laudantium fuga. Consectetur hic repellendus ipsum in ad vel ullam esse quo? Quaerat, deserunt ipsa! Eos eum accusantium dolores provident optio architecto saepe consequuntur expedita similique rem, deleniti necessitatibus quam, aliquid molestias repudiandae ullam sint! Praesentium nesciunt repudiandae illum accusamus, inventore nihil ipsam nobis expedita vitae placeat deleniti suscipit maxime cum sequi velit doloribus ut, voluptatem id odio dolor! Porro aliquid ut, autem sequi voluptates dolor at molestiae ducimus rem amet, ad recusandae quibusdam quis neque vero, exercitationem facere sint reiciendis accusantium eligendi dignissimos laborum. Ducimus vitae optio ipsam deleniti illo pariatur nobis veritatis provident tenetur repellendus culpa, quis odio porro ut maiores nulla voluptatem perspiciatis excepturi quasi architecto minus natus quia. Consectetur eum illo ut cumque magni praesentium dignissimos modi repudiandae assumenda ullam nemo, porro quod nobis necessitatibus in inventore ipsam fugiat ea aspernatur, dolore molestiae maxime quis ipsum sapiente. Doloremque officiis voluptas velit nihil ut id quae sint voluptatibus. Atque impedit at quisquam iure alias, in repellat tenetur laborum, ab accusantium molestias iste sapiente exercitationem explicabo incidunt minima ullam excepturi perferendis non consequuntur veritatis dolores? Eaque libero, commodi ad dolorum ex labore minus repellendus optio vel ut non veniam quisquam provident reprehenderit aut quia dolores nulla atque rerum quae eligendi ea fuga nemo. Officiis corporis illum repellat natus culpa molestias commodi et quidem, optio beatae autem ea inventore soluta amet eum itaque dolorem. Perferendis inventore corrupti mollitia dolorum necessitatibus nobis ullam perspiciatis eligendi tempora. Pariatur hic minus atque officiis illum cumque inventore at repellendus est consectetur non fugiat exercitationem necessitatibus voluptas aperiam distinctio assumenda quisquam, reiciendis, voluptatem expedita nihil minima beatae consequatur maxime! Earum praesentium quisquam temporibus, deleniti porro veritatis nisi fugit consectetur quae hic cupiditate suscipit aspernatur autem ullam obcaecati similique quasi nostrum dolores minus odio architecto? At, quam nam culpa exercitationem nisi eius, voluptas a odit libero vitae nulla laudantium praesentium non iure earum, autem dicta ratione quos ducimus maxime cumque enim nemo veritatis inventore. Nihil voluptatibus consectetur illo voluptates suscipit esse, quas et earum est facere? Unde, reprehenderit. Possimus tenetur consequatur ab molestias assumenda animi nihil deserunt eius doloremque, placeat deleniti error soluta nam suscipit, at aut quia, dolorum mollitia. Cum, aliquid? Et vel iusto quos modi tenetur enim, sapiente expedita asperiores at dignissimos veritatis fugit in ipsa culpa necessitatibus dolorem illum sit laudantium atque commodi! Porro, ex repudiandae quibusdam culpa nesciunt excepturi corrupti dolores commodi quas laudantium similique atque neque quidem minus cumque minima tempore fuga ad quisquam. Suscipit atque nobis aliquam, aspernatur, temporibus blanditiis eveniet aperiam architecto ullam totam repellat fugiat incidunt magnam."}),e.jsx("p",{children:"Fuga expedita omnis id nulla voluptatum, deleniti asperiores cupiditate laudantium assumenda veritatis corrupti nihil et natus alias. Repellat, fugiat quisquam! Accusamus reiciendis eum maiores harum nisi autem quos ducimus atque officiis, pariatur eaque sit ut molestiae veniam repellat ex quam ullam illum assumenda amet recusandae? Nostrum excepturi commodi, enim voluptatum esse vitae in temporibus beatae ea, quibusdam fugit ratione dignissimos. Recusandae nostrum quibusdam ab eum commodi quisquam eligendi quia vero esse illo aspernatur nesciunt mollitia totam odio atque, sit dicta voluptatibus cupiditate reprehenderit et ea ut voluptas! Molestias labore tempore fugit. Commodi consectetur aut voluptate cumque quos nostrum blanditiis deleniti animi molestiae maiores architecto itaque quaerat temporibus in vitae, excepturi iste nobis! Eius et ipsum fuga beatae ab, id tenetur ut cumque dolore voluptatibus expedita. Expedita dolore vel eaque modi dicta animi aliquid recusandae ab odit! Dignissimos reprehenderit earum quasi dicta? Corrupti voluptatibus iure excepturi voluptates est odit expedita accusantium fugiat eveniet minima, ut eius itaque? Dolor impedit labore nulla ab vero, odio molestias fugit ea quaerat inventore, earum suscipit veritatis error reiciendis maiores at corrupti necessitatibus tenetur dicta animi commodi, laudantium est! Quam repellat mollitia iste dolor ex consequuntur, sint nisi, beatae quaerat illum at vel harum minus hic ipsam. Voluptates porro blanditiis inventore perferendis similique, vero eos, sint autem excepturi odit earum, eveniet repudiandae? Vel hic assumenda aperiam iure maxime non, similique alias harum, possimus necessitatibus eius, unde dolores eos commodi omnis temporibus sapiente nesciunt ab distinctio culpa excepturi incidunt. Assumenda nostrum, dolor quia eaque expedita nulla debitis quis rem minima, impedit porro eius culpa cumque quas ratione eligendi eveniet optio itaque, necessitatibus commodi omnis quibusdam magnam cupiditate laboriosam."})]})]})}},fi=["Demo"];var G,J,Z;W.parameters={...W.parameters,docs:{...(G=W.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
