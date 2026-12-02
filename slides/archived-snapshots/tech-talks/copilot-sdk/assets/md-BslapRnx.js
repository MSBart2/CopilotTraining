import{_ as i}from"./CodeWithFeaturesSlide-2bV_D8f_.js";import{o as s,b as r,w as a,g as p,d as c,v as d,x as u,T as o}from"./modules/vue-kivjjC44.js";import{I as m}from"./slidev/default-Bb_39ryK.js";import{K as _,am as f}from"./index-CK5vwT3X.js";import"./useSectionTheme-CJqXQBB3.js";import"./modules/shiki-C8oM4tIv.js";const v={__name:"copilot-sdk.md__slidev_9",setup(g){const{$clicksContext:e,$frontmatter:l}=_();return e.setup(),(h,t)=>{const n=i;return s(),r(m,d(u(o(f)(o(l),8))),{default:a(()=>[t[0]||(t[0]=p("h1",null,"10-Line Hello World",-1)),c(n,{partNumber:2,pillIcon:"⚡",pillLabel:"Getting Started: Hello World",title:"The Full Agentic Loop in 10 Lines",codePosition:"left",code:{language:"python",content:`from copilot_sdk import CopilotClient

client = CopilotClient()

result = client.run_agent(
    prompt="Summarize changes in CHANGELOG.md",
    working_dir="/repo",
    allowed_tools=["read_file", "list_files"]
)

print(result.output)`},features:[{icon:"🔄",title:"Full planning loop",description:"Multi-turn tool use — not a single LLM call"},{icon:"🔒",title:"Tool allowlist",description:"allowed_tools scopes what the agent can touch"},{icon:"📂",title:"Working dir scope",description:"Agent's file access stays inside /repo"}],progressDots:{current:1,total:2,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{v as default};
