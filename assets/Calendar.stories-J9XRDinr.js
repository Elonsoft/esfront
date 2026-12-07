import{j as n,r as g,c as re}from"./iframe-BXfFBSsg.js";import{c as C}from"./clsx.m-CH7BE6MN.js";import{u as B}from"./useDefaultProps-BU5bs4XQ.js";import{T as ce}from"./Tooltip-BMu_etZZ.js";import{B as he}from"./ButtonBase-BuIFCeeh.js";import"./preload-helper-Dp1pzeXC.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./useForkRef-264y7rVk.js";import"./getReactElementRef-B5iA01R4.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./setRef-B4em79P6.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./createTransition-C7Sbtojb.js";import"./useTimeout-te0NJI4k.js";import"./useControlled-BAPC8uO3.js";import"./useId-BQg86HGZ.js";import"./useEvent-0qKo0JAo.js";import"./SvgIcon-C5ShdeSA.js";const W=({ref:l,...e})=>{var D,y,v;const{children:d,className:i,style:s,disabled:o,inactive:h,selected:a,hovered:t,today:m,position:r,onClick:R,onHover:S,TooltipProps:c}=B({props:e,name:"ESCalendarButton"});return n.jsx("div",{ref:l,className:C("es-calendar-button",a&&"es-calendar-button--selected",t&&"es-calendar-button--hovered",r&&`es-calendar-button--position--${r}`,i),style:s,onClick:R,onFocus:S,onMouseEnter:S,children:n.jsx("div",{className:"es-calendar-button__wrapper",children:n.jsx(ce,{disableInteractive:!0,...c,TransitionProps:{timeout:0,...c==null?void 0:c.TransitionProps},slotProps:{...c==null?void 0:c.slotProps,popper:{...(D=c==null?void 0:c.slotProps)==null?void 0:D.popper,className:C("es-calendar-button__tooltip",(v=(y=c==null?void 0:c.slotProps)==null?void 0:y.popper)==null?void 0:v.className)}},title:(c==null?void 0:c.title)||"",children:n.jsx("div",{style:{width:"100%"},children:n.jsx(he,{className:C("es-calendar-button__button",h&&"es-calendar-button__button--inactive",a&&r!=="between"&&"es-calendar-button__button--selected",m&&"es-calendar-button__button--today"),disabled:o,children:d})})})})})},ue=(l,e,d,i)=>g.useMemo(()=>{const o=[],h=[],a=[],t=new Date(l,e,1),m=t.getDay()-d;for(t.setDate(1-(m>=0?m:7+m));t.getDate()!==1;)h.push(t.getDate()),t.setDate(t.getDate()+1);let r=1;for(;t.getMonth()===e;)o.push(r++),t.setDate(r);for(r=1;t.getDay()!==d||i==="max"&&a.length+h.length+o.length<42;)a.push(r++),t.setDate(r);return{dates:o,prevDates:h,nextDates:a}},[l,e,d,i]),b=({ref:l,...e})=>{const{className:d,style:i,year:s,month:o,weekStart:h=1,rows:a="max",selection:t,hover:m,showPrevMonth:r,showNextMonth:R,onSelectionChange:S,onHover:c,getButtonDisabled:D,getButtonTooltipProps:y}=B({props:e,name:"ESCalendar"}),{adapter:v}=re();if(v===void 0)throw new Error("No provider for DateAdapterContext.");const{dates:ae,prevDates:se,nextDates:le}=ue(s,o,h,a),P=(u,ie,de)=>{const p=new Date(u,ie,de);let j,E=!1,Y=!1;if(t&&t[0]){const L=new Date(t[0]),A=t[1]?new Date(t[1]):null;let x=[L,A],w=[L,A||m];x[0]&&x[1]&&x[0]>x[1]&&(x=x.reverse()),w[0]&&w[1]&&w[0]>w[1]&&(w=w.reverse()),w[1]&&v.isWithinRange(p,w)&&(j="between"),v.isSameDay(w[0],p)&&(j="start"),w[1]&&v.isSameDay(w[1],p)&&(j="end"),(v.isSameDay(x[0],p)||x[0]&&x[1]&&v.isWithinRange(p,x))&&(E=!0),m&&w[1]&&!v.isSameDay(w[0],w[1])&&(Y=v.isWithinRange(p,w))}const _=D==null?void 0:D(p);return{position:j,disabled:_,selected:E,hovered:Y,today:v.isSameDay(new Date,p),onClick:()=>!_&&(S==null?void 0:S(p)),onHover:()=>!_&&(c==null?void 0:c(p)),TooltipProps:y==null?void 0:y(p)}};return n.jsxs("div",{ref:l,className:C("es-calendar",`es-calendar--rows--${a}`,d),style:i,children:[se.map(u=>r?n.jsx(W,{inactive:!0,...P(s,o-1,u),children:u},u):n.jsx("span",{},u)),ae.map(u=>n.jsx(W,{...P(s,o,u),children:u},u)),le.map(u=>R?n.jsx(W,{inactive:!0,...P(s,o+1,u),children:u},u):n.jsx("span",{},u))]})},H=({ref:l,...e})=>{const{className:d,style:i,weekStart:s=1,getWeekDays:o}=B({props:e,name:"ESCalendarHead"}),h=g.useMemo(()=>{const a=o();for(let t=0;t<s;t++)a.push(a.shift()||"");return a},[s,o]);return n.jsx("div",{ref:l,className:C("es-calendar-head",d),style:i,children:h.map((a,t)=>n.jsx("div",{className:"es-calendar-head__day caption",children:a},t))})},F=()=>{const[l,e]=g.useState(null),[d,i]=g.useState(null),s=g.useCallback(a=>{if(!l||!l[0]||l[1])e([a,null]);else{const t=new Date(l[0]);i(null),t<a?e([t,a]):e([a,t])}},[l]);return{selection:l,hover:d,onSelectionChange:s,onHover:a=>{l&&l[0]&&!l[1]&&i(a)},onHoverDelete:()=>{i(null)}}},Be={tags:["autodocs"],component:b,parameters:{references:["Calendar","CalendarButton","CalendarHead"]},argTypes:{selection:{table:{disable:!0}},hover:{table:{disable:!0}},getButtonDisabled:{table:{disable:!0}},getButtonTooltipProps:{table:{disable:!0}}},args:{year:2024,month:1,weekStart:1}},N={render:function(e){const[d,i]=g.useState(null),s=g.useCallback(o=>{i([o,null])},[d]);return n.jsxs("div",{style:{borderRadius:"8px",boxShadow:"var(--es-shadow-down-600)",maxWidth:"400px"},children:[n.jsx(H,{weekStart:e.weekStart}),n.jsx(b,{month:e.month,rows:e.rows,selection:d,showNextMonth:e.showNextMonth,showPrevMonth:e.showPrevMonth,weekStart:e.weekStart,year:e.year,onSelectionChange:s})]})}},k={render:function(e){const{selection:d,hover:i,onSelectionChange:s,onHover:o,onHoverDelete:h}=F();return n.jsxs("div",{style:{borderRadius:"8px",boxShadow:"var(--es-shadow-down-600)",maxWidth:"400px"},onMouseLeave:h,children:[n.jsx(H,{weekStart:e.weekStart}),n.jsx(b,{hover:i,month:e.month,rows:e.rows,selection:d,showNextMonth:e.showNextMonth,showPrevMonth:e.showPrevMonth,weekStart:e.weekStart,year:e.year,onHover:o,onSelectionChange:s})]})}},f={render:function(e){const{selection:d,hover:i,onSelectionChange:s,onHover:o,onHoverDelete:h}=F();return n.jsxs("div",{style:{borderRadius:"8px",boxShadow:"var(--es-shadow-down-600)",maxWidth:"800px",display:"flex"},onMouseLeave:h,children:[n.jsxs("div",{style:{borderRight:"1px solid var(--es-mono-a-a100)",flexGrow:1},children:[n.jsx(H,{weekStart:e.weekStart}),n.jsx(b,{showPrevMonth:!0,hover:i,month:1,rows:e.rows,selection:d,weekStart:e.weekStart,year:2024,onHover:o,onSelectionChange:s})]}),n.jsxs("div",{style:{flexGrow:1},children:[n.jsx(H,{weekStart:e.weekStart}),n.jsx(b,{showNextMonth:!0,hover:i,month:2,rows:e.rows,selection:d,weekStart:e.weekStart,year:2024,onHover:o,onSelectionChange:s})]})]})}},M={render:function(e,d){const i=d.globals.locale||"en",{adapter:s}=re(),{selection:o,hover:h,onSelectionChange:a,onHover:t,onHoverDelete:m}=F();return n.jsxs("div",{style:{borderRadius:"8px",boxShadow:"var(--es-shadow-down-600)",maxWidth:"400px"},onMouseLeave:m,children:[n.jsx(H,{weekStart:e.weekStart}),n.jsx(b,{getButtonDisabled:r=>r.getFullYear()===2024&&r.getMonth()===1&&r.getDate()===9||r.getFullYear()===2024&&r.getMonth()===0&&r.getDate()===30,getButtonTooltipProps:r=>r.getFullYear()===2024&&r.getMonth()===1&&r.getDate()===9||r.getFullYear()===2024&&r.getMonth()===0&&r.getDate()===30?{title:i==="ru"?"Дата уже забронирована":"The date is already booked"}:o&&o[0]&&!o[1]&&h&&(s!=null&&s.isSameDay(r,h))?{title:i==="ru"?"N суток":"N days"}:{},hover:h,month:e.month,rows:e.rows,selection:o,showNextMonth:e.showNextMonth,showPrevMonth:e.showPrevMonth,weekStart:e.weekStart,year:e.year,onHover:t,onSelectionChange:a})]})}},Fe=["Demo","Range","DualRange","DisabledAndTooltips"];var G,T,$;N.parameters={...N.parameters,docs:{...(G=N.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: function Render(args) {
    const [selection, setSelection] = useState<[Date, Date | null] | null>(null);

    const onSelectionChange = useCallback(
      (date: Date) => {
        setSelection([date, null]);
      },
      [selection]
    );

    return (
      <div style={{ borderRadius: '8px', boxShadow: 'var(--es-shadow-down-600)', maxWidth: '400px' }}>
        <CalendarHead weekStart={args.weekStart} />
        <Calendar
          month={args.month}
          rows={args.rows}
          selection={selection}
          showNextMonth={args.showNextMonth}
          showPrevMonth={args.showPrevMonth}
          weekStart={args.weekStart}
          year={args.year}
          onSelectionChange={onSelectionChange}
        />
      </div>
    );
  },
}`,...($=(T=N.parameters)==null?void 0:T.docs)==null?void 0:$.source}}};var I,O,q,z,J;k.parameters={...k.parameters,docs:{...(I=k.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: function Render(args) {
    const { selection, hover, onSelectionChange, onHover, onHoverDelete } = useRangeDatePicker();

    return (
      <div
        style={{ borderRadius: '8px', boxShadow: 'var(--es-shadow-down-600)', maxWidth: '400px' }}
        onMouseLeave={onHoverDelete}
      >
        <CalendarHead weekStart={args.weekStart} />
        <Calendar
          hover={hover}
          month={args.month}
          rows={args.rows}
          selection={selection}
          showNextMonth={args.showNextMonth}
          showPrevMonth={args.showPrevMonth}
          weekStart={args.weekStart}
          year={args.year}
          onHover={onHover}
          onSelectionChange={onSelectionChange}
        />
      </div>
    );
  },
}`,...(q=(O=k.parameters)==null?void 0:O.docs)==null?void 0:q.source},description:{story:"We can select a range of dates.",...(J=(z=k.parameters)==null?void 0:z.docs)==null?void 0:J.description}}};var K,Q,U,V,X;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: function Render(args) {
    const { selection, hover, onSelectionChange, onHover, onHoverDelete } = useRangeDatePicker();

    return (
      <div
        style={{ borderRadius: '8px', boxShadow: 'var(--es-shadow-down-600)', maxWidth: '800px', display: 'flex' }}
        onMouseLeave={onHoverDelete}
      >
        <div style={{ borderRight: '1px solid var(--es-mono-a-a100)', flexGrow: 1 }}>
          <CalendarHead weekStart={args.weekStart} />
          <Calendar
            showPrevMonth
            hover={hover}
            month={1}
            rows={args.rows}
            selection={selection}
            weekStart={args.weekStart}
            year={2024}
            onHover={onHover}
            onSelectionChange={onSelectionChange}
          />
        </div>
        <div style={{ flexGrow: 1 }}>
          <CalendarHead weekStart={args.weekStart} />
          <Calendar
            showNextMonth
            hover={hover}
            month={2}
            rows={args.rows}
            selection={selection}
            weekStart={args.weekStart}
            year={2024}
            onHover={onHover}
            onSelectionChange={onSelectionChange}
          />
        </div>
      </div>
    );
  },
}`,...(U=(Q=f.parameters)==null?void 0:Q.docs)==null?void 0:U.source},description:{story:"We can use multiple calendars side-by-side.",...(X=(V=f.parameters)==null?void 0:V.docs)==null?void 0:X.description}}};var Z,ee,te,ne,oe;M.parameters={...M.parameters,docs:{...(Z=M.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: function Render(args, context) {
    const locale = (context.globals.locale || 'en') as 'en' | 'ru';

    const { adapter } = useDateAdapterContext();
    const { selection, hover, onSelectionChange, onHover, onHoverDelete } = useRangeDatePicker();

    return (
      <div
        style={{ borderRadius: '8px', boxShadow: 'var(--es-shadow-down-600)', maxWidth: '400px' }}
        onMouseLeave={onHoverDelete}
      >
        <CalendarHead weekStart={args.weekStart} />
        <Calendar
          getButtonDisabled={(date) => {
            if (
              (date.getFullYear() === 2024 && date.getMonth() === 1 && date.getDate() === 9) ||
              (date.getFullYear() === 2024 && date.getMonth() === 0 && date.getDate() === 30)
            ) {
              return true;
            }

            return false;
          }}
          getButtonTooltipProps={(date) => {
            if (
              (date.getFullYear() === 2024 && date.getMonth() === 1 && date.getDate() === 9) ||
              (date.getFullYear() === 2024 && date.getMonth() === 0 && date.getDate() === 30)
            ) {
              return {
                title: locale === 'ru' ? 'Дата уже забронирована' : 'The date is already booked',
              };
            }

            if (selection && selection[0] && !selection[1] && hover && adapter?.isSameDay(date, hover)) {
              return {
                title: locale === 'ru' ? 'N суток' : 'N days',
              };
            }

            return {};
          }}
          hover={hover}
          month={args.month}
          rows={args.rows}
          selection={selection}
          showNextMonth={args.showNextMonth}
          showPrevMonth={args.showPrevMonth}
          weekStart={args.weekStart}
          year={args.year}
          onHover={onHover}
          onSelectionChange={onSelectionChange}
        />
      </div>
    );
  },
}`,...(te=(ee=M.parameters)==null?void 0:ee.docs)==null?void 0:te.source},description:{story:"We can disable certain dates and show tooltips.",...(oe=(ne=M.parameters)==null?void 0:ne.docs)==null?void 0:oe.description}}};export{N as Demo,M as DisabledAndTooltips,f as DualRange,k as Range,Fe as __namedExportsOrder,Be as default};
