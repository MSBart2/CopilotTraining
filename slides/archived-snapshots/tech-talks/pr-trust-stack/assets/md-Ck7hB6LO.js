import{_ as o}from"./CodeWithFeaturesSlide-D7yPtlMS.js";import{o as s,b as r,w as c,g as d,j as l,d as p,v as u,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-DM_YWCSG.js";import{K as g,am as h}from"./index-Bee-u20F.js";import"./useSectionTheme-D7bOur6Y.js";import"./modules/shiki-C8oM4tIv.js";const T={__name:"pr-trust-stack.md__slidev_18",setup(_){const{$clicksContext:n,$frontmatter:a}=g();return n.setup(),(y,e)=>{const i=o;return s(),r(f,u(m(t(h)(t(a),17))),{default:c(()=>[e[0]||(e[0]=d("h1",null,"What Is the Quality Signal on This PR?",-1)),l(" SLIDE: Code Quality PR Boundary "),p(i,{partNumber:3,pillIcon:"⚙️",pillLabel:"Code Quality · PR #198 at ba0764f",title:"The PR Scan Finds New Patterns to Triage",codePosition:"left",code:{language:"text",filename:"Rules-based PR scan · initial head",content:`main · 800c8ec (existing)
  1 empty catch in Home.razor

PR #198 · ba0764f (new)
  1 generic catch in Home.razor
  4 test HttpClient disposal findings

edeadee: specific catches + DI clients
New-head quality run: completed`},features:[{icon:"📨",title:"Trigger and scope",description:"Code Quality independently scanned the new PR head; the baseline finding stays on main."},{icon:"🔄",title:"Observed output",description:"Five inline findings identify a broad catch and four new test-client disposal patterns."},{icon:"👤",title:"Rerun",description:"The edeadee scan completed successfully; inspect current findings, not only check status."}],progressDots:{current:5,total:7,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{T as default};
