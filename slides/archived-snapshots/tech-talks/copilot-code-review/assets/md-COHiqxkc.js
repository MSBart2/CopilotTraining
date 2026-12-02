import{_ as r}from"./CodeWithFeaturesSlide-D8rVmP9u.js";import{o as i,b as s,w as c,j as l,g as p,d,v as u,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as h}from"./slidev/default-BSVqbtgp.js";import{K as f,am as g}from"./index-s7_d54Ij.js";import"./useSectionTheme-B9KFq-Fz.js";import"./modules/shiki-C8oM4tIv.js";const P={__name:"copilot-code-review.md__slidev_20",setup(_){const{$clicksContext:o,$frontmatter:n}=f();return o.setup(),(v,e)=>{const a=r;return i(),s(h,u(m(t(g)(t(n),19))),{default:c(()=>[l(" SLIDE: Scoped Review Instructions "),e[0]||(e[0]=p("h1",null,"Compliance Instruction File Pattern",-1)),d(a,{partNumber:4,pillIcon:"📝",pillLabel:"Compliance: Instruction File",title:"Compliance Instruction File Pattern",codePosition:"left",code:{language:"markdown",filename:".github/instructions/health-data.instructions.md",content:`---
applyTo: "dotnet/Frontend/**/*.razor"
---
# Review guidance (illustrative)

- For touched health-data paths, identify the
  documented access and logging controls.
- Ask for a test of denied access or redaction.
- Flag an unexplained departure from the
  repository pattern for a human reviewer.
- Escalate policy interpretation to the
  privacy and security owners.`},features:[{icon:"📂",title:"applyTo pattern",description:"Target the changed paths where this guidance is relevant."},{icon:"🔍",title:"Inspect output",description:"Copilot may raise a useful question; run the actual controls and tests."},{icon:"📋",title:"Human evidence",description:"Record test results and the control owner's decision under your audit policy."}],progressDots:{current:2,total:2,activeColor:"bg-purple-400 shadow-lg shadow-purple-500/50"}})]),_:1},16)}}};export{P as default};
