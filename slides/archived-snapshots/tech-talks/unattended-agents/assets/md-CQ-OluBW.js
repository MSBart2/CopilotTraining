import{_ as s}from"./CodeWithFeaturesSlide-DQB67VsJ.js";import{o as n,b as i,w as d,g as c,d as l,v as p,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-C_f1rXrl.js";import{K as h,am as f}from"./index-FFasLqdf.js";import"./useSectionTheme-BeCvAT0f.js";import"./modules/shiki-C8oM4tIv.js";const T={__name:"unattended-agents.md__slidev_8",setup(g){const{$clicksContext:o,$frontmatter:a}=h();return o.setup(),(k,e)=>{const r=s;return n(),i(u,p(m(t(f)(t(a),7))),{default:d(()=>[e[0]||(e[0]=c("h1",null,"The Worker Agent",-1)),l(r,{partNumber:1,pillIcon:"📁",pillLabel:"The Loop: Simple Path",title:"The Worker — Accepts a Task, Returns a Result",codePosition:"left",code:{language:"markdown",filename:".github/agents/loop-reviewer.agent.md",content:`---
description: Code review worker
tools: [read, edit, search,
        github/*]
---
1. Read your task from
   .github/loop-state.json
   (tasks.pending[0]).
2. Perform the code review
   for the assigned PR.
3. Write findings back to
   state.results.review.
4. Set tasks.complete[] and
   remove from tasks.pending.
5. Update goal.conditions
   [review_approved] to true
   if review passes.`},features:[{icon:"📥",title:"Reads task from shared state",description:"The state file is the handoff — no direct agent-to-agent call needed"},{icon:"📤",title:"Writes result back to state",description:"Orchestrator reads results on next iteration and decides what to do next"},{icon:"✅",title:"Updates goal conditions",description:"Workers own their piece of the goal — the orchestrator just checks the total"}],progressDots:{current:4,total:5,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{T as default};
