import{_ as i}from"./CodeWithFeaturesSlide-zEYJ6HC0.js";import{o as r,b as a,w as c,g as l,j as p,d as m,v as u,x as d,T as o}from"./modules/vue-kivjjC44.js";import{I as h}from"./slidev/default-BHAflYUe.js";import{K as f,am as _}from"./index-D-dB79ER.js";import"./useSectionTheme-CYNVZ7bv.js";import"./modules/shiki-C8oM4tIv.js";const b={__name:"copilot-governance.md__slidev_5",setup(g){const{$clicksContext:t,$frontmatter:s}=f();return t.setup(),(y,e)=>{const n=i;return r(),a(h,u(d(o(_)(o(s),4))),{default:c(()=>[e[0]||(e[0]=l("h1",null,"Register the Runtime Boundary",-1)),p(" SLIDE: Register the Runtime Boundary "),m(n,{partNumber:1,pillIcon:"⚙️",pillLabel:"Clear Runtime Routes · Hook",title:"The Repository Hook Establishes the Runtime Boundary",codePosition:"left",code:{language:"json",filename:".github/hooks/governance.json",content:`{
  "hooks": {
    "PreToolUse": [{
      "type": "command",
      "command": "node scripts/pre-tool-use.mjs",
      "timeout": 5
    }]
  }
}`},features:[{icon:"📥",title:"Copilot requests a tool",description:"PreToolUse sends the pending action to the hook as JSON"},{icon:"⚙️",title:"The hook evaluates it",description:"The repository script applies the team policy to that request"},{icon:"⏱",title:"The tool waits",description:"The hook has five seconds to return allow, ask, or deny"}],insight:{icon:"✓",text:"Copilot receives a policy decision before its requested tool executes."},progressDots:{current:1,total:4,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{b as default};
