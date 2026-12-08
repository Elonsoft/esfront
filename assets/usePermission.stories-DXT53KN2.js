import{r as p,j as e}from"./iframe-DthC5g-h.js";import{A as d}from"./AutocompleteField-BUMoPTW1.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BxTatoMT.js";import"./useControlled-bVQcg145.js";import"./useId-C6k2oPdh.js";import"./FormFieldHelperText-C2gJEmu2.js";import"./FormField.context-B1zb24-8.js";import"./useForkRef-B76vKR34.js";import"./FormFieldLabel-D3tZbVz-.js";import"./setRef-B4em79P6.js";import"./useEnhancedEffect-DvdIQ7TB.js";import"./FormFieldAdornment-gkIe44Ix.js";import"./AutocompleteMenu-DYYOXKNu.js";import"./Popper-C2jVnaAl.js";import"./ownerDocument-By9UUC6B.js";import"./Portal-ClCbPWE7.js";import"./getReactElementRef-B5iA01R4.js";import"./IconMagnify2LineW400-DYjQTG2c.js";import"./SvgIcon-KcH3cGNf.js";import"./IconCloseLineW350-kS_-aWEz.js";import"./useRefState-BOPej6ig.js";import"./useForceUpdate-BSuokDNp.js";import"./lockScroll-DuGQjS8C.js";import"./getScrollbarSize-Bz_XAsBO.js";import"./ownerWindow-DZnlFwEW.js";import"./useIntersectionObserver-B1khf82c.js";import"./TooltipEllipsis-DuqiajOg.js";import"./useOverflow-BJxVrekv.js";import"./useEvent-Bnp0poA9.js";import"./useResizeObserver-CLAnka_y.js";import"./useMutationObserver-BiMpCvEO.js";import"./Tooltip-D2R_JPkI.js";import"./Fade-BTj37Y5a.js";import"./utils-WkKRVSMJ.js";import"./createTransition-DYRurcIr.js";import"./useTimeout-BYIoiukx.js";import"./Grow-C_Rb8lKz.js";import"./getAutoHeightDuration-Bbk0NHdI.js";import"./FocusTrap-BThq4UIF.js";import"./ClickAwayListener-DNowrlQv.js";import"./TextField-D9suS6d0.js";import"./Button-Bu6tCX1d.js";import"./ButtonBase-B1-ZjFr3.js";import"./SpinnerRing-BQbm7Dtb.js";import"./OverlayScrollbars-Ch3G8sl_.js";import"./MenuItem-Drx2mQpD.js";import"./Checkbox-C0DTq82_.js";import"./SwitchBase-B2idssbw.js";import"./Divider-D29IVYvM.js";const g=n=>{const[o,s]=p.useState("");return p.useEffect(()=>{let i=!0,t=null;const m=()=>{i&&s(()=>(t==null?void 0:t.state)??"")};return navigator.permissions.query(n).then(c=>{t=c,t.addEventListener("change",m),m()}),()=>{t&&t.removeEventListener("change",m),i=!1,t=null}},[n]),o},f=["camera","geolocation","microphone","midi","notifications","persistent-storage","push","screen-wake-lock","speaker","xr-spatial-tracking"],dt={tags:["autodocs"],title:"Hooks/usePermission",parameters:{references:["usePermission"]}},r={render:function(){const[o,s]=p.useState("camera"),i=g({name:o});return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{maxWidth:"320px"},children:e.jsx(d,{fullWidth:!0,getOptionLabel:t=>t,getOptionValue:t=>t,label:"Permission",options:f,size:"500",value:o,onChange:t=>s(t)})}),e.jsxs("div",{className:"body200 mt-8",children:["Permission status: ",JSON.stringify(i,null,2)]})]})}},gt=["Demo"];var a,l,u;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
