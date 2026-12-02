import{_ as s}from"./CodeWithFeaturesSlide-D7yPtlMS.js";import{o as n,b as l,w as i,g as p,j as c,d as u,v as m,x as d,T as t}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-DM_YWCSG.js";import{K as _,am as h}from"./index-Bee-u20F.js";import"./useSectionTheme-D7bOur6Y.js";import"./modules/shiki-C8oM4tIv.js";const B={__name:"pr-trust-stack.md__slidev_10",setup(g){const{$clicksContext:a,$frontmatter:o}=_();return a.setup(),(v,e)=>{const r=s;return n(),l(f,m(d(t(h)(t(o),9))),{default:i(()=>[e[0]||(e[0]=p("h1",null,"What May the Workflow Create?",-1)),c(" SLIDE: Draft Output Boundary "),u(r,{partNumber:2,pillIcon:"📦",pillLabel:"Implementation · Safe Output",title:"The Approved Request Becomes a Draft, Not a Merge",codePosition:"left",code:{language:"yaml",filename:"gh-aw-implement-approved.md · source excerpt",content:`on:
  issues:
    types: [labeled]
    names: [lifecycle:implement-approved]
safe-outputs:
  create-pull-request:
    title-prefix: "[lifecycle] "
    labels: [agent-generated, lifecycle:in-review]
    draft: true
    max: 1`},features:[{icon:"🔐",title:"Trusted approval",description:"A pre-agent check verifies the label actor and latest approved plan."},{icon:"🛠️",title:"Actual change",description:"PR #193 moves two layout rules across MainLayout.razor and MainLayout.razor.css."},{icon:"📬",title:"Output",description:"The workflow offers a draft; compare the diff to the plan before any review."}],progressDots:{current:1,total:3,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{B as default};
