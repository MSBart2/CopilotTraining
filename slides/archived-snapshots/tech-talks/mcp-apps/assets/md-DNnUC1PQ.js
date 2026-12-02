import{_ as r}from"./CodeWithFeaturesSlide-CWhFnsM1.js";import{o as i,b as s,w as c,g as l,d as p,v as d,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-CDamTac7.js";import{K as h,am as f}from"./index-DPpRs6Ky.js";import"./useSectionTheme-AIFVJ4Yj.js";import"./modules/shiki-C8oM4tIv.js";const w={__name:"mcp-apps.md__slidev_9",setup(b){const{$clicksContext:n,$frontmatter:o}=h();return n.setup(),(v,e)=>{const a=r;return i(),s(u,d(m(t(f)(t(o),8))),{default:c(()=>[e[0]||(e[0]=l("h1",null,"The Pivotal Moment",-1)),p(a,{partNumber:2,pillIcon:"⚡",pillLabel:"Building: The Key Change",title:"One Field — From Text String to Interactive Chart",codePosition:"left",code:{language:"typescript",content:`// Before: plain text response
return {
  content: [{
    type: "text",
    text: "Jan: 45000, Feb: 52000"
  }]
};

// After: interactive chart
return {
  content: [{
    type: "component",
    component: {
      type: "chart",
      chartType: "bar",
      title: "Monthly Revenue",
      data: [
        { label: "Jan", value: 45000 },
        { label: "Feb", value: 52000 }
      ],
      options: { interactive: true }
    }
  }]
};`},features:[{icon:"🔍",title:"VS Code detects it",description:"type: component in the content array triggers the chat renderer — no other config needed"},{icon:"📦",title:"Sandboxed iframe",description:"Component renders in an isolated iframe with VS Code theme variables available"},{icon:"🎨",title:"Theme-aware",description:"var(--vscode-editor-background) and all theme tokens accessible in custom components"}],progressDots:{current:1,total:4,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{w as default};
