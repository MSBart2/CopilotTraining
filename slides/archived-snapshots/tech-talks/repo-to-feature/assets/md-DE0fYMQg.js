import{_ as r}from"./CodeWithFeaturesSlide-CLUr0976.js";import{o as i,b as n,w as p,g as l,d as c,v as m,x as u,T as t}from"./modules/vue-kivjjC44.js";import{I as d}from"./slidev/default-BYrdsJ7d.js";import{K as f,am as b}from"./index-CZEL8NfC.js";import"./useSectionTheme-BBtFGz90.js";import"./modules/shiki-C8oM4tIv.js";const S={__name:"repo-to-feature.md__slidev_10",setup(g){const{$clicksContext:o,$frontmatter:s}=f();return o.setup(),(v,e)=>{const a=r;return i(),n(d,m(u(t(b)(t(s),9))),{default:p(()=>[e[0]||(e[0]=l("h1",null,"evaluate-issue Artifact",-1)),c(a,{partNumber:2,pillIcon:"📝",pillLabel:"Build the Toolkit · Prompt Artifact",title:"evaluate-issue.prompt.md — Completeness Checker for Any Ticket",codePosition:"left",code:{language:"markdown",filename:".github/prompts/evaluate-issue.prompt.md",content:`---
description: Evaluate a bug report or feature
  request for completeness before work begins.
---
For Bug Reports, check:
- [ ] Problem statement clearly described?
- [ ] Expected behavior stated?
- [ ] Reproduction steps: numbered + repeatable?
- [ ] Severity: how many users affected?

Return:
**Type** · **Completeness** · **Missing elements**
**Suggested additions** · **Ready to implement?**

Issue: {{ISSUE}}`},features:[{icon:"🔄",title:"Reusable across projects",description:"Same prompt works for any issue in any codebase — not tied to the SPA"},{icon:"⚡",title:"Invokable as /evaluate-issue",description:"Saved to .github/prompts/ — available as a slash command immediately"},{icon:"🛡",title:"Catches gaps before work starts",description:"Missing repro steps, expected behavior, severity — surfaced before a dev picks it up"}],progressDots:{current:2,total:6,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{S as default};
