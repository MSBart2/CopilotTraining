import{_ as i}from"./CodeWithFeaturesSlide-zEYJ6HC0.js";import{o as a,b as r,w as c,g as d,j as l,d as p,v as u,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as h}from"./slidev/default-BHAflYUe.js";import{K as f,am as v}from"./index-D-dB79ER.js";import"./useSectionTheme-CYNVZ7bv.js";import"./modules/shiki-C8oM4tIv.js";const x={__name:"copilot-governance.md__slidev_17",setup(_){const{$clicksContext:n,$frontmatter:o}=f();return n.setup(),(g,e)=>{const s=i;return a(),r(h,u(m(t(v)(t(o),16))),{default:c(()=>[e[0]||(e[0]=d("h1",null,"Produce Machine-Observed Results",-1)),l(" SLIDE: Produce Machine-Observed Results "),p(s,{partNumber:3,pillIcon:"✅",pillLabel:"Reviewable Evidence · Workflow",title:"Automated Checks Attach Reproducible Proof to the Commit",codePosition:"left",code:{language:"yaml",filename:".github/workflows/change-evidence.yml",content:`permissions:
  contents: read

steps:
  - run: npm ci
  - name: Focused authentication tests
    run: npm test -- --runInBand test/auth
  - name: Lint
    run: npm run lint
  - name: Dependency review
    uses: actions/dependency-review-action@v4`},features:[{icon:"🧪",title:"Focused tests",description:"Authentication behavior gets a dedicated test path"},{icon:"🧹",title:"Lint",description:"Repository quality rules publish their result"},{icon:"📦",title:"Dependencies",description:"Dependency review adds an independent signal"}],progressDots:{current:2,total:3,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{x as default};
