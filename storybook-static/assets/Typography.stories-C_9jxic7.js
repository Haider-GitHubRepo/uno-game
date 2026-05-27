import{j as e}from"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";const d={h1:"h1",h2:"h2",h3:"h3",body:"p",label:"span"},y={h1:"text-4xl font-semibold text-slate-50",h2:"text-3xl font-semibold text-slate-100",h3:"text-2xl font-semibold text-slate-100",body:"text-base text-slate-300 leading-8",label:"text-xs uppercase tracking-[0.24em] text-brand"};function a({variant:r="body",className:l="",children:p}){const i=d[r];return e.jsx(i,{className:`${y[r]} ${l}`,children:p})}a.__docgenInfo={description:"",methods:[],displayName:"Typography",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},variant:{required:!1,tsType:{name:"union",raw:"'h1' | 'h2' | 'h3' | 'body' | 'label'",elements:[{name:"literal",value:"'h1'"},{name:"literal",value:"'h2'"},{name:"literal",value:"'h3'"},{name:"literal",value:"'body'"},{name:"literal",value:"'label'"}]},description:"",defaultValue:{value:"'body'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}}}};const m={title:"UI/Typography",component:a},t={render:()=>e.jsxs("div",{className:"space-y-4",children:[e.jsx(a,{variant:"h1",children:"Uno platform heading"}),e.jsx(a,{variant:"h2",children:"Storybook typography preview"}),e.jsx(a,{variant:"h3",children:"Scalable design system"}),e.jsx(a,{variant:"body",children:"This is a body text sample for the UNO layout and story showcase."}),e.jsx(a,{variant:"label",children:"Label text"})]})};var s,o,n;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => <div className="space-y-4">
      <Typography variant="h1">Uno platform heading</Typography>
      <Typography variant="h2">Storybook typography preview</Typography>
      <Typography variant="h3">Scalable design system</Typography>
      <Typography variant="body">
        This is a body text sample for the UNO layout and story showcase.
      </Typography>
      <Typography variant="label">Label text</Typography>
    </div>
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};const x=["Headings"];export{t as Headings,x as __namedExportsOrder,m as default};
