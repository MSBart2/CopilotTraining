import{_ as s}from"./CodeWithFeaturesSlide-DQB67VsJ.js";import{o as r,b as i,w as c,g as l,d as p,v as d,x as m,T as e}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-C_f1rXrl.js";import{K as g,am as f}from"./index-FFasLqdf.js";import"./useSectionTheme-BeCvAT0f.js";import"./modules/shiki-C8oM4tIv.js";const L={__name:"unattended-agents.md__slidev_7",setup(h){const{$clicksContext:o,$frontmatter:n}=g();return o.setup(),(_,t)=>{const a=s;return r(),i(u,d(m(e(f)(e(n),6))),{default:c(()=>[t[0]||(t[0]=l("h1",null,"The Orchestrator Agent",-1)),p(a,{partNumber:1,pillIcon:"📁",pillLabel:"The Loop: Simple Path",title:"The Orchestrator — Loop Logic in Plain Instructions",codePosition:"left",code:{language:"markdown",filename:".github/agents/loop-orchestrator.agent.md",content:`---
description: Loop orchestrator
tools: [read, edit, search,
        agent, github/*]
---
1. Read \`.github/loop-state.json\`.
2. If iteration_count >= max_iterations,
   write an escalation note and stop.
3. Check all goal.conditions — if all
   are true, write a summary and stop.
4. For each task in state.pending,
   invoke the matching worker
   custom agent (agent tool).
5. Update state.results and increment
   iteration_count.
6. Repeat from step 2.`},features:[{icon:"🔄",title:"Trigger (step 1)",description:"A kickoff prompt or /every 1h in Copilot CLI runs this file as the session's agent"},{icon:"🎯",title:"Goal + Verify (steps 2–3)",description:"Checks verifiable conditions before delegating — stops on proof, not assumption"},{icon:"⚙️",title:"Execute + Control (steps 4–6)",description:"Delegates to workers, updates state, and caps itself at max_iterations"}],progressDots:{current:3,total:5,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{L as default};
