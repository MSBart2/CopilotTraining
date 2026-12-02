import{_ as s}from"./CodeWithFeaturesSlide-zEYJ6HC0.js";import{o as i,b as r,w as c,g as u,j as d,d as l,v as p,x as m,T as e}from"./modules/vue-kivjjC44.js";import{I as h}from"./slidev/default-BHAflYUe.js";import{K as g,am as f}from"./index-D-dB79ER.js";import"./useSectionTheme-CYNVZ7bv.js";import"./modules/shiki-C8oM4tIv.js";const I={__name:"copilot-governance.md__slidev_16",setup(_){const{$clicksContext:n,$frontmatter:o}=g();return n.setup(),(b,t)=>{const a=s;return i(),r(h,p(m(e(f)(e(o),15))),{default:c(()=>[t[0]||(t[0]=u("h1",null,"Guide the Authentication Change",-1)),d(" SLIDE: Guide the Authentication Change "),l(a,{partNumber:3,pillIcon:"📘",pillLabel:"Reviewable Evidence · Instructions",title:"Custom Instructions Anchor Output in Repository Standards",codePosition:"top",code:{language:"markdown",filename:"Repository baseline + path-scoped auth guidance",content:`.github/copilot-instructions.md
- Use Node.js 22 and the committed npm lockfile.
- Run focused tests and npm run lint.
- Report commands, outcomes, and unresolved findings.

.github/instructions/auth.instructions.md
applyTo: src/auth/**
- Preserve deny-by-default authentication.
- Test invalid credentials, timeouts, and downstream failure.
- Run npm test -- --runInBand test/auth.`},features:[{icon:"🌐",title:"Repository baseline",description:"Stable runtime, structure, and validation guidance applies everywhere"},{icon:"🎯",title:"Auth-only contract",description:"The applyTo selector adds trust-boundary and test guidance only under src/auth"},{icon:"🔐",title:"Enforcement stays separate",description:"Hooks gate tools; CODEOWNERS and rulesets preserve acceptance authority"}],insight:{icon:"✓",text:"Instructions guide Copilot. Executable controls enforce consequential boundaries."},progressDots:{current:1,total:3,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{I as default};
