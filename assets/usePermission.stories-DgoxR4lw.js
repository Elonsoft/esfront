import{r as p,j as e}from"./iframe-BXfFBSsg.js";import{A as d}from"./AutocompleteField-BT4x7R7X.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./useControlled-BAPC8uO3.js";import"./useId-BQg86HGZ.js";import"./FormFieldHelperText-BOuvdR36.js";import"./FormField.context-CWAmeWSN.js";import"./useForkRef-264y7rVk.js";import"./FormFieldLabel-C9qO-ESM.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DLmxJHaR.js";import"./FormFieldAdornment-CI7DWm2c.js";import"./AutocompleteMenu-DNUMmeRc.js";import"./Popper-8lycDLoW.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-BIcqwtW4.js";import"./getReactElementRef-B5iA01R4.js";import"./IconMagnify2LineW400-BCU9aJa0.js";import"./SvgIcon-C5ShdeSA.js";import"./IconCloseLineW350-CGIsEL8A.js";import"./useRefState-BTVJFFNS.js";import"./useForceUpdate-COQvUgJ7.js";import"./lockScroll-qqOLVCfx.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerWindow-DZnlFwEW.js";import"./useIntersectionObserver-CLZptQFt.js";import"./TooltipEllipsis-D87jKo12.js";import"./useOverflow-dB7_XDlk.js";import"./useEvent-0qKo0JAo.js";import"./useResizeObserver-BN3SD19E.js";import"./useMutationObserver-CKiOaQAK.js";import"./Tooltip-BMu_etZZ.js";import"./Fade-BMB-qCfC.js";import"./utils-BpgjKZHU.js";import"./createTransition-C7Sbtojb.js";import"./useTimeout-te0NJI4k.js";import"./Grow-DNKVX-yr.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./FocusTrap-BpgoNHk9.js";import"./ClickAwayListener-CrWGMGPQ.js";import"./TextField-DrHzjL5Q.js";import"./Button-gmEqCd2C.js";import"./ButtonBase-BuIFCeeh.js";import"./SpinnerRing-DvMVUUQI.js";import"./OverlayScrollbars-CrYpswkN.js";import"./MenuItem-BIWAlZPc.js";import"./Checkbox-NqCPlGX-.js";import"./SwitchBase-CRBzNQjc.js";import"./Divider-BUXrrRa0.js";const g=n=>{const[o,s]=p.useState("");return p.useEffect(()=>{let i=!0,t=null;const m=()=>{i&&s(()=>(t==null?void 0:t.state)??"")};return navigator.permissions.query(n).then(c=>{t=c,t.addEventListener("change",m),m()}),()=>{t&&t.removeEventListener("change",m),i=!1,t=null}},[n]),o},f=["camera","geolocation","microphone","midi","notifications","persistent-storage","push","screen-wake-lock","speaker","xr-spatial-tracking"],dt={tags:["autodocs"],title:"Hooks/usePermission",parameters:{references:["usePermission"]}},r={render:function(){const[o,s]=p.useState("camera"),i=g({name:o});return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"320px"},children:e.jsx(d,{fullWidth:!0,getOptionLabel:t=>t,getOptionValue:t=>t,label:"Permission",options:f,size:"500",value:o,onChange:t=>s(t)})}),e.jsxs("div",{className:"body200 mt-8",children:["Permission status: ",JSON.stringify(i,null,2)]})]})}},gt=["Demo"];var a,l,u;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: function Render() {
    const [permission, setPermission] = useState<any>('camera');
    const state = usePermission({ name: permission });

    return (
      <>
        <div style={{ maxWidth: '320px' }}>
          <AutocompleteField
            fullWidth
            getOptionLabel={(option: string) => option}
            getOptionValue={(option: string) => option}
            label="Permission"
            options={PERMISSIONS}
            size="500"
            value={permission}
            onChange={(value) => setPermission(value)}
          />
        </div>
        <div className="body200 mt-8">Permission status: {JSON.stringify(state, null, 2)}</div>
      </>
    );
  },
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};export{r as Demo,gt as __namedExportsOrder,dt as default};
