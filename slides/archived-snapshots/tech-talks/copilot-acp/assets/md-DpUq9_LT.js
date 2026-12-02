import{_ as r}from"./CodeWithFeaturesSlide-Xk3Tu8Bo.js";import{o as a,b as i,w as c,g as p,d as l,v as d,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-CUet4Oqh.js";import{K as f,am as h}from"./index-BFCJWgRj.js";import"./useSectionTheme-BuBusCbi.js";import"./modules/shiki-C8oM4tIv.js";const b={__name:"copilot-acp.md__slidev_14",setup(g){const{$clicksContext:o,$frontmatter:s}=f();return o.setup(),(_,e)=>{const n=r;return a(),i(u,d(m(t(h)(t(s),13))),{default:c(()=>[e[0]||(e[0]=p("h1",null,"Dependency Routing in Action",-1)),l(n,{partNumber:3,pillIcon:"🔄",pillLabel:"Section 3 · Dependency Routing",title:"Scenario 3: Loyalty Rollout with Cross-Repo Cascades",codePosition:"left",code:{language:"json",filename:"acp-manifest.json",content:`{
  "name": "shopfleet-storefront",
  "dependsOn": ["shopfleet-users", "shopfleet-products"]
}

// Broadcast: implement loyalty points
// Route plan: storefront <- users, products, payments
// Cascade: service-specific prompts generated per dependency`},features:[{icon:"🧠",title:"Graph-aware prompts",description:"Routes are generated from repo relationships, not guesswork"},{icon:"🎯",title:"Repo-specific execution",description:"Each worker gets the same intent but tailored implementation context"},{icon:"🧪",title:"Consistency checks",description:"Orchestrator catches schema drift across LoyaltyAccount and PointsTransaction"}],progressDots:{current:4,total:6,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{b as default};
