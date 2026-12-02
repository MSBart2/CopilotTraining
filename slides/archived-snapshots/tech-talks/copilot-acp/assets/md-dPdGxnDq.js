import{_ as n}from"./CodeWithFeaturesSlide-Xk3Tu8Bo.js";import{o as a,b as i,w as c,g as l,d as p,v as d,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-CUet4Oqh.js";import{K as f,am as _}from"./index-BFCJWgRj.js";import"./useSectionTheme-BuBusCbi.js";import"./modules/shiki-C8oM4tIv.js";const y={__name:"copilot-acp.md__slidev_9",setup(b){const{$clicksContext:o,$frontmatter:r}=f();return o.setup(),(v,e)=>{const s=n;return a(),i(u,d(m(t(_)(t(r),8))),{default:c(()=>[e[0]||(e[0]=l("h1",null,"Context-Aware Policy: Tiered by Environment",-1)),p(s,{partNumber:2,pillIcon:"🎯",pillLabel:"Section 2 · Environment Tiers",title:"Permission Policies That Scale",codePosition:"left",code:{language:"typescript",filename:"policy.ts",content:`const SAFE = [read, search];
const BLOCKED = [delete];

async requestPermission(p) {
  if (SAFE.includes(p.tool))
    return approved;
  if (BLOCKED.includes(p.tool))
    return cancelled;
  return await promptUser(p);
}`},features:[{icon:"💾",title:"Auto-approve safe ops",description:"Reads never prompt"},{icon:"🛑",title:"Auto-block dangerous ops",description:"Deletes always blocked"},{icon:"👤",title:"Human decides the rest",description:"Writes prompt the user"}],progressDots:{current:2,total:2,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{y as default};
