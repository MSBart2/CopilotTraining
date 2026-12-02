import{_ as i}from"./CodeWithFeaturesSlide-Dn_OfFSr.js";import{o as r,b as a,w as l,g as p,d as c,v as u,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as d}from"./slidev/default-CEjAq2oD.js";import{K as f,am as g}from"./index-12PYUzpV.js";import"./useSectionTheme-CjXlzwQf.js";import"./modules/shiki-C8oM4tIv.js";const x={__name:"copilot-web.md__slidev_15",setup(_){const{$clicksContext:s,$frontmatter:o}=f();return s.setup(),(b,e)=>{const n=i;return r(),a(d,u(m(t(g)(t(o),14))),{default:l(()=>[e[0]||(e[0]=p("h1",null,"CI Parity with copilot-setup-steps.yml",-1)),c(n,{partNumber:3,pillIcon:"⚙️",pillLabel:"Trust & Config: Environment",title:"Same Runtime as Your CI Pipeline",codePosition:"left",code:{language:"yaml",filename:".github/workflows/copilot-setup-steps.yml",content:`jobs:
  copilot-setup-steps:  # required job name
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci`},features:[{icon:"🔑",title:"Job name is the contract",description:"copilot-setup-steps — only this name triggers; everything else is standard Actions syntax"},{icon:"🔒",title:"Runs before firewall",description:"Private installs and internal tools in setup steps need no allowlist entries"},{icon:"🔍",title:"Debuggable in CI",description:"Path trigger validates setup before the first agent session runs"}],progressDots:{current:1,total:2,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{x as default};
