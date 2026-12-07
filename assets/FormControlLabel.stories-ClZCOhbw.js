import{j as e}from"./iframe-BXfFBSsg.js";import{F as o}from"./FormControlLabel-69dUF7Ms.js";import{C as a}from"./Checkbox-NqCPlGX-.js";import{F as i,a as d}from"./FormFieldHelperText-BOuvdR36.js";import{R as j}from"./RadioGroup-jk9c2nuH.js";import{R as p}from"./Radio-opxfcuZG.js";import"./preload-helper-Dp1pzeXC.js";import"./clsx.m-CH7BE6MN.js";import"./useDefaultProps-BU5bs4XQ.js";import"./SwitchBase-CRBzNQjc.js";import"./useControlled-BAPC8uO3.js";import"./FormField.context-CWAmeWSN.js";import"./ButtonBase-BuIFCeeh.js";import"./useForkRef-264y7rVk.js";import"./SvgIcon-C5ShdeSA.js";import"./useId-BQg86HGZ.js";import"./createChainedFunction-Cp_t5fpS.js";const O={tags:["autodocs"],component:o,parameters:{references:["FormControlLabel"]},argTypes:{control:{table:{disable:!0}},label:{control:{type:"text"}},labelPlacement:{control:{type:"select"},options:["bottom","end","start","top"]},size:{control:{type:"select"},options:["large","medium","small"]},disabled:{control:{type:"boolean"}}}},s={render:l=>{const r={label:l.label||"Control",labelPlacement:l.labelPlacement,slotProps:{typography:{className:l.size==="small"?"body100":"subtitle1"}}};return e.jsxs("div",{className:"flex flex-col align-items-start gap-16",children:[e.jsx(o,{control:e.jsx(a,{disabled:l.disabled,size:l.size}),...r}),e.jsx(o,{control:e.jsx(a,{disabled:l.disabled,size:l.size}),...r}),e.jsx(o,{control:e.jsx(a,{disabled:l.disabled,size:l.size}),...r})]})}},n={render:l=>{const r={label:l.label||"Control",labelPlacement:l.labelPlacement,slotProps:{typography:{className:l.size==="small"?"body100":"subtitle1"}}};return e.jsxs(j,{"aria-labelledby":"demo-radio-buttons-group-label",defaultValue:"female",name:"radio-buttons-group",style:{gap:"16px"},children:[e.jsx(o,{control:e.jsx(p,{disabled:l.disabled,name:"radio",size:l.size,value:"1"}),...r}),e.jsx(o,{control:e.jsx(p,{disabled:l.disabled,name:"radio",size:l.size,value:"2"}),...r}),e.jsx(o,{control:e.jsx(p,{disabled:l.disabled,name:"radio",size:l.size,value:"3"}),...r})]})}},t={render:l=>e.jsxs("div",{className:"flex flex-col align-items-start gap-16",children:[e.jsxs(i,{children:[e.jsx(o,{control:e.jsx(a,{size:"large"}),label:l.label||"Control"}),e.jsx(d,{style:{margin:"2px 0 0 32px",padding:0},children:"Helper text"})]}),e.jsxs(i,{children:[e.jsx(o,{control:e.jsx(a,{size:"medium"}),label:l.label||"Control"}),e.jsx(d,{style:{margin:"2px 0 0 28px",padding:0},children:"Helper text"})]}),e.jsxs(i,{children:[e.jsx(o,{control:e.jsx(a,{size:"small"}),label:l.label||"Control",slotProps:{typography:{className:"body100"}}}),e.jsx(d,{style:{margin:"4px 0 0 24px",padding:0},children:"Helper text"})]})]})},$=["Demo","Radio","HelperText"];var m,b,c;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: (args) => {
    const props = {
      label: args.label || 'Control',
      labelPlacement: args.labelPlacement,
      slotProps: {
        typography: {
          className: args.size === 'small' ? 'body100' : 'subtitle1',
        },
      },
    };

    return (
      <div className="flex flex-col align-items-start gap-16">
        <FormControlLabel control={<Checkbox disabled={args.disabled} size={args.size} />} {...props} />
        <FormControlLabel control={<Checkbox disabled={args.disabled} size={args.size} />} {...props} />
        <FormControlLabel control={<Checkbox disabled={args.disabled} size={args.size} />} {...props} />
      </div>
    );
  },
}`,...(c=(b=s.parameters)==null?void 0:b.docs)==null?void 0:c.source}}};var x,u,g;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: (args) => {
    const props = {
      label: args.label || 'Control',
      labelPlacement: args.labelPlacement,
      slotProps: {
        typography: {
          className: args.size === 'small' ? 'body100' : 'subtitle1',
        },
      },
    };

    return (
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue="female"
        name="radio-buttons-group"
        style={{
          gap: '16px',
        }}
      >
        <FormControlLabel
          control={<ESRadio disabled={args.disabled} name="radio" size={args.size} value="1" />}
          {...props}
        />
        <FormControlLabel
          control={<ESRadio disabled={args.disabled} name="radio" size={args.size} value="2" />}
          {...props}
        />
        <FormControlLabel
          control={<ESRadio disabled={args.disabled} name="radio" size={args.size} value="3" />}
          {...props}
        />
      </RadioGroup>
    );
  },
}`,...(g=(u=n.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var F,z,y;t.parameters={...t.parameters,docs:{...(F=t.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: (args) => {
    return (
      <div className="flex flex-col align-items-start gap-16">
        <FormField>
          <FormControlLabel control={<Checkbox size="large" />} label={args.label || 'Control'} />
          <FormFieldHelperText style={{ margin: '2px 0 0 32px', padding: 0 }}>Helper text</FormFieldHelperText>
        </FormField>
        <FormField>
          <FormControlLabel control={<Checkbox size="medium" />} label={args.label || 'Control'} />
          <FormFieldHelperText style={{ margin: '2px 0 0 28px', padding: 0 }}>Helper text</FormFieldHelperText>
        </FormField>
        <FormField>
          <FormControlLabel
            control={<Checkbox size="small" />}
            label={args.label || 'Control'}
            slotProps={{ typography: { className: 'body100' } }}
          />
          <FormFieldHelperText style={{ margin: '4px 0 0 24px', padding: 0 }}>Helper text</FormFieldHelperText>
        </FormField>
      </div>
    );
  },
}`,...(y=(z=t.parameters)==null?void 0:z.docs)==null?void 0:y.source}}};export{s as Demo,t as HelperText,n as Radio,$ as __namedExportsOrder,O as default};
