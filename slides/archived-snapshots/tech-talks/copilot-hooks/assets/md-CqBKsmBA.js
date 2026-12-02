import{_ as a}from"./CodeWithFeaturesSlide-qTTX2sfa.js";import{o as r,b as i,w as c,g as m,d as l,v as d,x as p,T as e}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-mjZSLHKa.js";import{K as f,am as h}from"./index-CMm0cdvs.js";import"./useSectionTheme-BLi4rQUT.js";import"./modules/shiki-C8oM4tIv.js";const C={__name:"copilot-hooks.md__slidev_7",setup(g){const{$clicksContext:t,$frontmatter:s}=f();return t.setup(),(k,o)=>{const n=a;return r(),i(u,d(p(e(h)(e(s),6))),{default:c(()=>[o[0]||(o[0]=m("h1",null,"Hook Configuration Format",-1)),l(n,{partNumber:1,pillIcon:"📄",pillLabel:"Lifecycle · Configuration",title:"Hooks Are Defined in JSON — No Framework Required",codePosition:"left",code:{language:"json",filename:".github/hooks/security-hooks.json",content:`{
  "hooks": {
    "PreToolUse": [{
      "type": "command",
      "command": "./scripts/security-check.sh",
      "cwd": ".github/hooks",
      "timeout": 5
    }],
    "PostToolUse": [{
      "type": "command",
      "command": "./scripts/format-changed.sh"
    }],
    "SessionStart": [{
      "type": "command",
      "command": "./scripts/log-session.sh"
    }]
  }
}`},features:[{icon:"📦",title:"type: command",description:"Spawns a shell process — bash, PowerShell, or any executable"},{icon:"🖥️",title:"OS-specific overrides",description:"windows / linux / osx keys fall back to command if absent"},{icon:"⏱️",title:"timeout: default 30s",description:"Target under 5 seconds — hooks run in the agent path"}],progressDots:{current:3,total:3,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{C as default};
