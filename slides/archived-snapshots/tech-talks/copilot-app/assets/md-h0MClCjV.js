import{_ as r}from"./CodeWithFeaturesSlide-qC0M8vuc.js";import{o as a,b as s,w as l,g as c,d as p,v as d,x as m,T as t}from"./modules/vue-kivjjC44.js";import{I as f}from"./slidev/default-DevTYZkO.js";import{K as u,am as $}from"./index-DWdlokc9.js";import"./useSectionTheme-DBkPj9GQ.js";import"./modules/shiki-C8oM4tIv.js";const k={__name:"copilot-app.md__slidev_11",setup(h){const{$clicksContext:o,$frontmatter:n}=u();return o.setup(),(_,e)=>{const i=r;return a(),s(f,d(m(t($)(t(n),10))),{default:l(()=>[e[0]||(e[0]=c("h1",null,"Initializing Parallel Worktrees",-1)),p(i,{partNumber:2,pillIcon:"📜",pillLabel:"Safe Parallelism: worktree-init.sh",title:"worktree-init.sh — Pre-Initialize for Fleet Sessions",codePosition:"left",code:{language:"bash",filename:"worktree-init.sh",content:`#!/usr/bin/env bash
# Usage: ./worktree-init.sh <repo> <n> [prefix]
set -euo pipefail
REPO_PATH="\${1:?}"
N_AGENTS="\${2:?}"
PREFIX="\${3:-agent}"
TIMESTAMP=$(date +%Y%m%d-%H%M)
cd "$REPO_PATH"
git fetch origin main --quiet
for i in $(seq 1 "$N_AGENTS"); do
  BRANCH="\${PREFIX}-\${TIMESTAMP}-\${i}"
  DIR="../$(basename "$REPO_PATH")-\${PREFIX}-\${i}"
  git worktree add -b "$BRANCH" "$DIR" origin/main
  echo "  ✓ Worktree $i: $DIR"
done`},features:[{icon:"🌿",title:"One branch per agent",description:"Each worktree gets its own branch from origin/main"},{icon:"📂",title:"Independent directories",description:"Agents cannot overwrite each other's working files"},{icon:"🔀",title:"Normal PRs on finish",description:"Each session branch closes as a standard pull request"}],progressDots:{current:2,total:2,activeColor:"bg-blue-400 shadow-lg shadow-blue-500/50"}})]),_:1},16)}}};export{k as default};
