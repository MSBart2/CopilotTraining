import{_ as n}from"./CodeWithFeaturesSlide-zEYJ6HC0.js";import{o as a,b as i,w as l,g as c,j as p,d,v as m,x as u,T as t}from"./modules/vue-kivjjC44.js";import{I as v}from"./slidev/default-BHAflYUe.js";import{K as C,am as f}from"./index-D-dB79ER.js";import"./useSectionTheme-CYNVZ7bv.js";import"./modules/shiki-C8oM4tIv.js";const y={__name:"copilot-governance.md__slidev_11",setup(g){const{$clicksContext:o,$frontmatter:s}=C();return o.setup(),(b,e)=>{const r=n;return a(),i(v,m(u(t(f)(t(s),10))),{default:l(()=>[e[0]||(e[0]=c("h1",null,"Enable Approved MCP Capabilities",-1)),p(" SLIDE: Enable Approved MCP Capabilities "),d(r,{partNumber:2,pillIcon:"🔌",pillLabel:"Explicit Decision Rights · MCP Policy",title:"Enterprise Policy Enables Approved MCP Capabilities",codePosition:"left",code:{language:"json",filename:"governance/mcp-managed-settings.json",content:`{
  "allowedMcpServers": [
    { "serverUrl": "https://mcp.example.com/*" }
  ],
  "deniedMcpServers": [
    { "serverCommand": [
      "npx", "-y",
      "@modelcontextprotocol/server-filesystem", "/"
    ] }
  ]
}`},features:[{icon:"🔛",title:"Enable MCP",description:"Copilot → Policies → MCP must permit MCP servers"},{icon:"✓",title:"Match an allow rule",description:"Approved URLs or commands may start; unmatched servers are blocked"},{icon:"⛔",title:"Deny wins",description:"A denied server stays blocked even when an allow rule matches"}],insight:{icon:"💡",text:"Registries support discovery. Managed allow and deny settings enforce access."},progressDots:{current:2,total:5,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{y as default};
