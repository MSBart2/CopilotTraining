import{_ as a}from"./CodeWithFeaturesSlide-CWhFnsM1.js";import{o as s,b as i,w as c,g as l,d as p,v as m,x as d,T as e}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-CDamTac7.js";import{K as h,am as b}from"./index-DPpRs6Ky.js";import"./useSectionTheme-AIFVJ4Yj.js";import"./modules/shiki-C8oM4tIv.js";const C={__name:"mcp-apps.md__slidev_14",setup(f){const{$clicksContext:o,$frontmatter:n}=h();return o.setup(),(y,t)=>{const r=a;return s(),i(u,m(d(e(b)(e(n),13))),{default:c(()=>[t[0]||(t[0]=l("h1",null,"Dashboard Pattern",-1)),p(r,{partNumber:3,pillIcon:"📊",pillLabel:"Patterns: Dashboard",title:"Dashboard — Multi-Component Response from One Query",codePosition:"top",code:{language:"typescript",content:`// One tool call returns chart + table together
return {
  content: [
    { type: "component", component: { type: "chart",
      chartType: "bar", title: "Commits by Author", data: authorStats } },
    { type: "component", component: { type: "table",
      title: "Recent Pull Requests",
      columns: [{ key: "title", sortable: true }, { key: "status", filterable: true }],
      data: recentPRs, options: { pagination: true } } }
  ]
};`},features:[{icon:"🔄",title:"Multiple components in one response",description:"Return array with chart + table + cards together — comprehensive view from a single query"},{icon:"🧩",title:"Each component independent",description:"Sort the table, hover the chart — components interact independently with their own callbacks"},{icon:"⚡",title:"No context switch",description:"Entire monitoring dashboard inline — developer never leaves chat to build the same view externally"}],progressDots:{current:1,total:4,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{C as default};
