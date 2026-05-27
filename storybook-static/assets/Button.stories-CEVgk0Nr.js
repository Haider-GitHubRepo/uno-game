import{j as v}from"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";const b={primary:"bg-brand text-slate-950 hover:bg-brand-600",secondary:"bg-slate-800 text-slate-100 hover:bg-slate-700",ghost:"bg-transparent text-slate-100 hover:bg-white/5 border border-slate-700"};function p({children:u,variant:y="primary",className:g="",...h}){return v.jsx("button",{type:"button",className:`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${b[y]} ${g}`,...h,children:u})}p.__docgenInfo={description:"",methods:[],displayName:"Button",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},variant:{required:!1,tsType:{name:"union",raw:"'primary' | 'secondary' | 'ghost'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"},{name:"literal",value:"'ghost'"}]},description:"",defaultValue:{value:"'primary'",computed:!1}},className:{defaultValue:{value:"''",computed:!1},required:!1}},composes:["ButtonHTMLAttributes"]};const S={title:"UI/Button",component:p},e={args:{children:"Primary action",variant:"primary"}},r={args:{children:"Secondary action",variant:"secondary"}},a={args:{children:"Ghost action",variant:"ghost"}};var t,n,s;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    children: 'Primary action',
    variant: 'primary'
  }
}`,...(s=(n=e.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};var o,i,c;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    children: 'Secondary action',
    variant: 'secondary'
  }
}`,...(c=(i=r.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var d,l,m;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    children: 'Ghost action',
    variant: 'ghost'
  }
}`,...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};const j=["Primary","Secondary","Ghost"];export{a as Ghost,e as Primary,r as Secondary,j as __namedExportsOrder,S as default};
