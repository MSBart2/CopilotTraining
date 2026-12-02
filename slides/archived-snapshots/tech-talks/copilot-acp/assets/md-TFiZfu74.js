import{_ as n}from"./CodeWithFeaturesSlide-Xk3Tu8Bo.js";import{o as a,b as i,w as c,g as p,d as l,v as m,x as d,T as o}from"./modules/vue-kivjjC44.js";import{I as u}from"./slidev/default-CUet4Oqh.js";import{K as f,am as w}from"./index-BFCJWgRj.js";import"./useSectionTheme-BuBusCbi.js";import"./modules/shiki-C8oM4tIv.js";const y={__name:"copilot-acp.md__slidev_11",setup(_){const{$clicksContext:t,$frontmatter:r}=f();return t.setup(),(g,e)=>{const s=n;return a(),i(u,m(d(o(w)(o(r),10))),{default:c(()=>[e[0]||(e[0]=p("h1",null,"Architecture: One Orchestrator, Many Workers",-1)),l(s,{partNumber:3,pillIcon:"🤖",pillLabel:"Section 3 · Architecture",title:"Spawning Multi-Agent Sessions",codePosition:"left",code:{language:"typescript",filename:"orchestrator.ts",content:`const workers = repos.map(repo => ({
  process: spawn(copilot, [--acp, --stdio]),
  repo
}));

for (const worker of workers) {
  const sess = await connection.newSession({
    cwd: worker.repo.path,
    mcpServers: [filesystemServer(repo.path)]
  });
}`},features:[{icon:"📦",title:"One process per repo",description:"Isolated context and state"},{icon:"🔀",title:"Same protocol everywhere",description:"No special multi-agent mode"},{icon:"🧩",title:"Compose at will",description:"Standard ACP sessions compose naturally"}],progressDots:{current:1,total:6,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{y as default};
