import{_ as a}from"./CodeWithFeaturesSlide-D7yPtlMS.js";import{o as i,b as s,w as c,g as l,j as d,d as p,v as m,x as u,T as e}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-DM_YWCSG.js";import{K as h,am as g}from"./index-Bee-u20F.js";import"./useSectionTheme-D7bOur6Y.js";import"./modules/shiki-C8oM4tIv.js";const x={__name:"pr-trust-stack.md__slidev_15",setup(_){const{$clicksContext:o,$frontmatter:r}=h();return o.setup(),(C,t)=>{const n=a;return i(),s(f,m(u(e(g)(e(r),14))),{default:c(()=>[t[0]||(t[0]=l("h1",null,"What Did Copilot Catch on the Agent’s PR?",-1)),d(" SLIDE: Automatic Copilot Findings "),p(n,{partNumber:3,pillIcon:"🔍",pillLabel:"PR #198 · Copilot Review on ba0764f",title:"Copilot Spots the Inert Retry Button",codePosition:"left",code:{language:"text",filename:"PR #198 · COMMENTED · 2 findings",content:`Home.razor: button @onclick=LoadHomeDataAsync
Home: no interactive render mode
Routes.razor: <Routes /> (static)
→ click handler cannot run in browser

Retry also clears loadError first
→ alert and disabled state disappear

Agent reports 4/4 component tests pass`},features:[{icon:"📨",title:"Actual review",description:"Automatic Copilot review returned COMMENTED with two findings on the bot-created draft."},{icon:"🧩",title:"Why it matters",description:"bUnit can invoke a click even when the real route renders only static HTML."},{icon:"👤",title:"Next",description:"Enable interactivity, keep the alert through Retry, then prove browser recovery."}],progressDots:{current:2,total:7,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{x as default};
