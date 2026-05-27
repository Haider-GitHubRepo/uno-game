import{j as e}from"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";const p={red:"bg-gradient-to-br from-red-500 to-red-600",yellow:"bg-gradient-to-br from-amber-400 to-amber-500",blue:"bg-gradient-to-br from-sky-500 to-blue-600",green:"bg-gradient-to-br from-emerald-500 to-emerald-600"};function i({title:c="UNO",label:m="Play",color:u="red"}){return e.jsx("div",{className:`grid place-items-center rounded-[28px] border border-slate-700 p-8 shadow-soft ${p[u]}`,children:e.jsxs("div",{className:"grid gap-4 text-center text-slate-100",children:[e.jsx("span",{className:"text-sm uppercase tracking-[0.32em] text-slate-400",children:"Card preview"}),e.jsx("div",{className:"text-5xl font-bold",children:c}),e.jsx("div",{className:"text-3xl font-semibold text-slate-200",children:m})]})})}i.__docgenInfo={description:"",methods:[],displayName:"PlaceholderCard",props:{title:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'UNO'",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Play'",computed:!1}},color:{required:!1,tsType:{name:"union",raw:"'red' | 'yellow' | 'blue' | 'green'",elements:[{name:"literal",value:"'red'"},{name:"literal",value:"'yellow'"},{name:"literal",value:"'blue'"},{name:"literal",value:"'green'"}]},description:"",defaultValue:{value:"'red'",computed:!1}}}};const f={title:"UI/PlaceholderCard",component:i},r={args:{title:"UNO",label:"+2",color:"red"}},a={args:{title:"Reverse",label:"Blue",color:"blue"}};var l,t,s;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    title: 'UNO',
    label: '+2',
    color: 'red'
  }
}`,...(s=(t=r.parameters)==null?void 0:t.docs)==null?void 0:s.source}}};var o,d,n;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    title: 'Reverse',
    label: 'Blue',
    color: 'blue'
  }
}`,...(n=(d=a.parameters)==null?void 0:d.docs)==null?void 0:n.source}}};const x=["RedCard","BlueCard"];export{a as BlueCard,r as RedCard,x as __namedExportsOrder,f as default};
