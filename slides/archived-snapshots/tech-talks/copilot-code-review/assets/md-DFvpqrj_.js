import{_ as s}from"./CodeWithFeaturesSlide-D8rVmP9u.js";import{o as a,b as r,w as c,j as d,g as u,d as l,v as p,x as m,T as e}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-BSVqbtgp.js";import{K as g,am as _}from"./index-s7_d54Ij.js";import"./useSectionTheme-B9KFq-Fz.js";import"./modules/shiki-C8oM4tIv.js";const b={__name:"copilot-code-review.md__slidev_7",setup(h){const{$clicksContext:o,$frontmatter:n}=g();return o.setup(),(v,t)=>{const i=s;return a(),r(f,p(m(e(_)(e(n),6))),{default:c(()=>[d(" SLIDE: Custom Instructions "),t[0]||(t[0]=u("h1",null,"Custom Instructions: Encode Your Review Standards",-1)),l(i,{partNumber:1,pillIcon:"📋",pillLabel:"Quick Start: Custom Instructions",title:"Custom Instructions: Encode Your Review Standards",codePosition:"left",code:{language:"markdown",filename:".github/copilot-instructions.md",content:`## Security Standards
- Flag hardcoded secrets and API keys
- Require parameterized queries (no SQL concatenation)
- Check input validation on user-facing code

## Code Quality
- Suggest refactoring for functions exceeding 50 lines
- Flag unclear variable names

## Testing
- Note missing unit tests for new functions
- Flag assertions that do not validate the logic`},features:[{icon:"🎯",title:"Prioritize top rules",description:"Keep instructions concise; verify a review actually follows them"},{icon:"📁",title:"Language-specific files",description:".github/instructions/*.instructions.md with applyTo patterns"},{icon:"🏢",title:"Layer guidance",description:"Organization guidance and repository files can express different standards"}],progressDots:{current:3,total:4,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{b as default};
