import{_ as r}from"./CodeWithFeaturesSlide-DQB67VsJ.js";import{o as s,b as i,w as l,g as c,d as p,v as d,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-C_f1rXrl.js";import{K as _,am as f}from"./index-FFasLqdf.js";import"./useSectionTheme-BeCvAT0f.js";import"./modules/shiki-C8oM4tIv.js";const P={__name:"unattended-agents.md__slidev_9",setup(h){const{$clicksContext:o,$frontmatter:n}=_();return o.setup(),(g,e)=>{const a=r;return s(),i(u,d(m(t(f)(t(n),8))),{default:l(()=>[e[0]||(e[0]=c("h1",null,"The Shared State Store",-1)),p(a,{partNumber:1,pillIcon:"📁",pillLabel:"The Loop: Simple Path",title:"loop-state.json — The Shared Brain",codePosition:"left",code:{language:"json",filename:".github/loop-state.json",content:`{
  "iteration_count": 2,
  "max_iterations": 5,
  "goal": {
    "conditions": [
      { "name": "review_approved",
        "met": true },
      { "name": "tests_passing",
        "met": false }
    ]
  },
  "tasks": {
    "pending": ["test_run"],
    "complete": ["code_review"]
  },
  "results": {
    "review": "No critical issues"
  }
}`},features:[{icon:"📖",title:"All agents read from here",description:"The orchestrator, reviewer, and tester all read the same file — no direct coupling"},{icon:"✏️",title:"All agents write back",description:"Any writable surface works. A repo file changes on the PR branch, so run one loop at a time"},{icon:"🔍",title:"State is the audit trail",description:"iteration_count, results, and goal.conditions give full provenance without extra tooling"}],progressDots:{current:5,total:5,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{P as default};
