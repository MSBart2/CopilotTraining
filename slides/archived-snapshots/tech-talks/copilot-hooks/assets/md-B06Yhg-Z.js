import{_ as i}from"./CodeWithFeaturesSlide-qTTX2sfa.js";import{o as r,b as a,w as c,g as l,d as p,v as d,x as m,T as o}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-mjZSLHKa.js";import{K as f,am as h}from"./index-CMm0cdvs.js";import"./useSectionTheme-BLi4rQUT.js";import"./modules/shiki-C8oM4tIv.js";const x={__name:"copilot-hooks.md__slidev_10",setup(_){const{$clicksContext:t,$frontmatter:s}=f();return t.setup(),(k,e)=>{const n=i;return r(),a(u,d(m(o(h)(o(s),9))),{default:c(()=>[e[0]||(e[0]=l("h1",null,"PreToolUse Deny Response Format",-1)),p(n,{partNumber:2,pillIcon:"🚫",pillLabel:"PreToolUse · Deny Response",title:"What Your Script Returns — Three Decision Shapes",codePosition:"left",code:{language:"json",filename:"stdout — PreToolUse hook response",content:`{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "deny",
    "permissionDecisionReason": "rm -rf outside approved dirs blocked by security policy"
  }
}

// OR — modify before allowing:
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "allow",
    "updatedInput": { "command": "rm -rf dist --dry-run" }
  }
}`},features:[{icon:"🔑",title:"permissionDecisionReason",description:"Shown to the model — it uses this to explain and self-correct"},{icon:"✏️",title:"updatedInput",description:"Replaces tool args — must match the tool schema exactly"},{icon:"🔗",title:"First deny wins",description:"Multiple hooks chain in order — most restrictive takes precedence"}],progressDots:{current:2,total:4,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{x as default};
