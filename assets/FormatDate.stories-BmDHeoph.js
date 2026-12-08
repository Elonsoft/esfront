import{j as r,q as d,n as i}from"./iframe-DthC5g-h.js";import{F as o}from"./FormatDate-DAaczD6j.js";import"./preload-helper-Dp1pzeXC.js";import"./useDefaultProps-BxTatoMT.js";const p=`## Requirements

This component relies on the date management library of your choice. Please install any of the libraries supported by
[date-io](https://github.com/dmtrKovalenko/date-io) and set up the date engine by wrapping your application with
\`DateAdapterProvider\`:

\`\`\`tsx
import { DateAdapterProvider } from '@esfront/react';

import DateFnsAdapter from '@date-io/date-fns';
import { ru } from 'date-fns/locale';

const App = () => {
  return (
    <DateAdapterProvider adapter={DateFnsAdapter} locale={ru}>
      ...
    </DateAdapterProvider>
  );
};
\`\`\`
`,f={tags:["autodocs"],component:o,argTypes:{children:{control:{type:"date"}},formatString:{table:{disable:!0}}},args:{children:"2021-01-30T13:00:00.000Z",format:"fullDateTime"},parameters:{references:["DateAdapterProvider","FormatDate"],docs:{page:()=>r.jsx(d,{children:r.jsx(i,{children:p})})}}},e={render:s=>r.jsx(o,{...s})},D=["Demo"];var t,a,n;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: (args) => {
    return <FormatDate {...args} />;
  },
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as Demo,D as __namedExportsOrder,f as default};
