import{_ as o}from"./CodeWithFeaturesSlide-D7yPtlMS.js";import{o as r,b as l,w as s,g as d,j as c,d as u,v as m,x as p,T as t}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-DM_YWCSG.js";import{K as y,am as g}from"./index-Bee-u20F.js";import"./useSectionTheme-D7bOur6Y.js";import"./modules/shiki-C8oM4tIv.js";const P={__name:"pr-trust-stack.md__slidev_17",setup(_){const{$clicksContext:a,$frontmatter:i}=y();return a.setup(),(C,e)=>{const n=o;return r(),l(f,m(p(t(g)(t(i),16))),{default:s(()=>[e[0]||(e[0]=d("h1",null,"What Did Code Quality Actually Find?",-1)),c(" SLIDE: Code Quality Baseline "),u(n,{partNumber:3,pillIcon:"📊",pillLabel:"Code Quality · MAIN at 800c8ec",title:"One Reliability Rule Finds a Silent Home-Page Failure",codePosition:"left",code:{language:"text",filename:"Initial Code Quality scan · main · 800c8ec",content:`Rule: Poor error handling: empty catch block
Category: Reliability · severity: Note
File: dotnet/Frontend/.../Home.razor:332

catch { }
→ failed API request goes unexplained

71 maintainability + 9 reliability
Existing default-branch findings`},features:[{icon:"⚙️",title:"Setup",description:"A maintainer enabled Code Quality; rules-based CodeQL scanned main after activation."},{icon:"🔎",title:"Open live",description:"Security and quality → Code quality → Standard findings; inspect the Home.razor rule and location."},{icon:"📌",title:"Human response",description:"Select issue #95, specify a friendly error and Retry, then verify the behavior."}],progressDots:{current:4,total:7,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{P as default};
