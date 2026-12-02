import{_ as r}from"./CodeWithFeaturesSlide-BI6KNNVF.js";import{o as i,b as c,w as s,g as l,j as p,d as m,v as d,x as u,T as t}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-BUaApxil.js";import{K as _,am as b}from"./index-ByWNHBvM.js";import"./useSectionTheme-BF8PBjd3.js";import"./modules/shiki-C8oM4tIv.js";const P={__name:"multi-agent-coordination.md__slidev_10",setup(k){const{$clicksContext:o,$frontmatter:n}=_();return o.setup(),(h,e)=>{const a=r;return i(),c(f,d(u(t(b)(t(n),9))),{default:s(()=>[e[0]||(e[0]=l("h1",null,"The Portable Workstream Block",-1)),p(" SLIDE: The Portable Workstream Block "),m(a,{partNumber:2,pillIcon:"📋",pillLabel:"Contract · Workstream",title:"One Workstream Block Carries the Decisive Context",codePosition:"left",code:{language:"yaml",filename:"coordination-contract.yml",content:`- id: client
  role: implementer
  dependsOn: [contract-approved]
  writableScope:
    - src/client/**
    - tests/client/**
  output: Client adoption of token v2
  evidence: npm test -- client
  autonomy: plan
  escalateWhen: >
    Backward compatibility cannot be preserved`},features:[{icon:"🎯",title:"Objective and Input",description:"The accepted contract removes hidden context."},{icon:"📁",title:"Writable Scope",description:"Paths make ownership and collision risk explicit."},{icon:"🧪",title:"Evidence and Stop",description:"A command proves the return; escalation bounds autonomy."}],progressDots:{current:1,total:4,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{P as default};
