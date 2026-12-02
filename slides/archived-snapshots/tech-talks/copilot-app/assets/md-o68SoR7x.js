import{_ as r}from"./CodeWithFeaturesSlide-qC0M8vuc.js";import{o as s,b as i,w as l,g as c,d as p,v as d,x as m,T as n}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-DevTYZkO.js";import{K as f,am as g}from"./index-DWdlokc9.js";import"./useSectionTheme-DBkPj9GQ.js";import"./modules/shiki-C8oM4tIv.js";const C={__name:"copilot-app.md__slidev_20",setup(_){const{$clicksContext:t,$frontmatter:o}=f();return t.setup(),(y,e)=>{const a=r;return s(),i(u,d(m(n(g)(n(o),19))),{default:l(()=>[e[0]||(e[0]=c("h1",null,"Workflow Anatomy and Agent Merge",-1)),p(a,{partNumber:4,pillIcon:"⚙️",pillLabel:"Sessions to Systems: Workflow",title:"agent-workflow.yml + Agent Merge Lifecycle",codePosition:"left",code:{language:"yaml",filename:"agent-workflow.yml",content:`name: Weekly Dependency Update
trigger:
  schedule:
    cron: "0 9 * * MON"
  manual: true

session:
  mode: autopilot
  environment: cloud-sandbox
  branch_prefix: "agent/deps-update"

task: |
  Update all dev dependencies to latest minor
  versions. Run npm test and npm run lint.
  If any test fails, revert that package.

pr:
  title: "chore: weekly dev dependency update"
  labels: [dependencies, automated]
  auto_merge: true
  merge_conditions:
    ci_checks_pass: true
    approvals_required: 0`},features:[{icon:"📅",title:"Schedule + manual trigger",description:"Runs every Monday 09:00 UTC automatically; also dispatchable manually"},{icon:"🔀",title:"Agent Merge lifecycle",description:"Agent monitors CI, handles reviewer feedback, merges when conditions are met"},{icon:"🗂️",title:"Versioned in repo",description:"Workflow definitions are auditable and rollback-able like any config change"},{icon:"👤",title:"Human in the loop",description:"Keep human merge step for novel features, security paths, or uncertain-scope sessions"}],progressDots:{current:2,total:3,activeColor:"bg-purple-400 shadow-lg shadow-purple-500/50"}})]),_:1},16)}}};export{C as default};
