import{_ as i}from"./CodeWithFeaturesSlide-Xk3Tu8Bo.js";import{o as r,b as s,w as l,g as c,d as p,v as m,x as d,T as e}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-CUet4Oqh.js";import{K as u,am as g}from"./index-BFCJWgRj.js";import"./useSectionTheme-BuBusCbi.js";import"./modules/shiki-C8oM4tIv.js";const b={__name:"copilot-acp.md__slidev_5",setup(h){const{$clicksContext:o,$frontmatter:n}=u();return o.setup(),(_,t)=>{const a=i;return r(),s(f,m(d(e(g)(e(n),4))),{default:l(()=>[t[0]||(t[0]=c("h1",null,"The 14-Line Integration",-1)),p(a,{partNumber:1,pillIcon:"🚀",pillLabel:"Section 1 · Integration",title:"From Command to Live Agent Workflow",codePosition:"left",code:{language:"json",filename:"acp-protocol",content:`→ {method: initialize, params: {...}}
← {result: initialized}

→ {method: prompt, text: Refactor fetch}
← {event: thinking, text: Analyzing...}
← {event: tool, tool: read_files, path: *.ts}
← {event: thinking, text: Found 3 fetches}
← {event: text, delta: function getUsers() {
  return Promise.all([
    fetch(/api/users),
    fetch(/api/posts)
  ])
}}`},features:[{icon:"💭",title:"Streaming protocol",description:"Real JSON-RPC messages: → client, ← server"},{icon:"🔧",title:"Visible agent internals",description:"See thinking, tool calls, and code as it streams"},{icon:"📡",title:"Language-agnostic",description:"Any editor can implement this protocol"}],progressDots:{current:1,total:2,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{b as default};
