import{_ as a}from"./CodeWithFeaturesSlide-CWhFnsM1.js";import{o as s,b as l,w as i,g as c,d as p,v as m,x as u,T as t}from"./modules/vue-kivjjC44.js";import{I as d}from"./slidev/default-CDamTac7.js";import{K as f,am as b}from"./index-DPpRs6Ky.js";import"./useSectionTheme-AIFVJ4Yj.js";import"./modules/shiki-C8oM4tIv.js";const v={__name:"mcp-apps.md__slidev_11",setup(_){const{$clicksContext:o,$frontmatter:n}=f();return o.setup(),(h,e)=>{const r=a;return s(),l(d,m(u(t(b)(t(n),10))),{default:i(()=>[e[0]||(e[0]=c("h1",null,"Callback Code Example",-1)),p(r,{partNumber:2,pillIcon:"🔗",pillLabel:"Building: Callbacks",title:"Callback Pattern — Form Collects, Tool Processes",codePosition:"left",code:{language:"typescript",content:`// Tool 1: return form with callback
return {
  content: [{
    type: "component",
    component: {
      type: "form",
      title: "Create User",
      fields: [
        { name: "username", type: "text", required: true },
        { name: "role", type: "select",
          options: ["Admin","Editor","Viewer"] }
      ],
      onSubmit: "process-user-creation"
    }
  }]
};

// Tool 2: onSubmit callback
if (name === "process-user-creation") {
  const { username, role } = args;
  await createUser(username, role);
  return { content: [{ type: "text",
    text: \`User \${username} created!\` }] };
}`},features:[{icon:"📋",title:"onSubmit names the tool",description:"String value is the exact MCP tool name VS Code will call with the form data as arguments"},{icon:"🌲",title:"onSelect for trees",description:"Tree node clicks call the specified tool with the node's data payload as arguments"},{icon:"✅",title:"Explicit approval",description:"VS Code shows approval prompt before invoking callback tool — user controls what executes"}],progressDots:{current:3,total:4,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{v as default};
