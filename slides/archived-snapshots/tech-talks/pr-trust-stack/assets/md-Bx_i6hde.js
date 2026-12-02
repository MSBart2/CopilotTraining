import{_ as r}from"./CodeWithFeaturesSlide-D7yPtlMS.js";import{o as s,b as i,w as c,g as l,j as d,d as p,v as m,x as u,T as t}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-DM_YWCSG.js";import{K as h,am as _}from"./index-Bee-u20F.js";import"./useSectionTheme-D7bOur6Y.js";import"./modules/shiki-C8oM4tIv.js";const w={__name:"pr-trust-stack.md__slidev_6",setup(g){const{$clicksContext:n,$frontmatter:o}=h();return n.setup(),(b,e)=>{const a=r;return s(),i(f,m(u(t(_)(t(o),5))),{default:c(()=>[e[0]||(e[0]=l("h1",null,"What Makes the Request Runnable?",-1)),d(" SLIDE: Corrected Lifecycle Plan "),p(a,{partNumber:1,pillIcon:"🧭",pillLabel:"FanHub #110 · Human-checked plan",title:"A Failed Build Command Changes the Plan",codePosition:"left",code:{language:"text",filename:"FanHub #110 · revised plan",content:`Request: move inline layout CSS
Scope: .main-content + .footer only

First command: dotnet build dotnet/FanHub.sln
→ fails on missing project paths

Corrected command:
dotnet build dotnet/Frontend/Frontend.csproj
→ 0 errors; 7 existing warnings`},features:[{icon:"👤",title:"Actor",description:"The maintainer tests the proposed command and asks for a corrected plan."},{icon:"🧪",title:"Evidence",description:"A project build actually runs; existing warnings are recorded separately."},{icon:"📌",title:"Boundary",description:"A plan-ready label records output; the human approval event authorizes implementation."}],progressDots:{current:1,total:3,activeColor:"bg-cyan-400 shadow-lg shadow-cyan-500/50"}})]),_:1},16)}}};export{w as default};
