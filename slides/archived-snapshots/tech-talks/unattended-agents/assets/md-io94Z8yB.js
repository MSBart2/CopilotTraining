import{_ as r}from"./CodeWithFeaturesSlide-DQB67VsJ.js";import{o as a,b as i,w as l,g as p,d as c,v as d,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as h}from"./slidev/default-C_f1rXrl.js";import{K as u,am as f}from"./index-FFasLqdf.js";import"./useSectionTheme-BeCvAT0f.js";import"./modules/shiki-C8oM4tIv.js";const k={__name:"unattended-agents.md__slidev_6",setup(y){const{$clicksContext:o,$frontmatter:s}=u();return o.setup(),(g,e)=>{const n=r;return a(),i(h,d(m(t(f)(t(s),5))),{default:l(()=>[e[0]||(e[0]=p("h1",null,"The Trigger — Copilot CLI /every",-1)),c(n,{partNumber:1,pillIcon:"⚡",pillLabel:"The Loop: Trigger",title:"One Kickoff, Then /every Keeps It Looping",codePosition:"left",code:{language:"bash",filename:"Copilot CLI session",content:`$ copilot --experimental

# one pass, on demand:
> Use gh to review all open issues.
  Apply 'stale' to any with no activity
  for 3 days. Close issues stale 7+ days
  with a polite note.

# the same pass, every day:
> /every 1d Use gh to review all open
  issues ... (same prompt)

# review or remove schedules:
> /every`},features:[{icon:"▶️",title:"Kick off by hand",description:"One prompt to the orchestrator runs a pass — the fastest way to watch the loop work"},{icon:"⏰",title:"Repeat with /every",description:"/every 1h repeats the prompt on an interval; /after 30m schedules one later run (experimental)"},{icon:"💻",title:"Where the loop runs",description:"In your CLI session, with your credentials and working tree — the schedule lasts as long as the session"}],progressDots:{current:2,total:5,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{k as default};
