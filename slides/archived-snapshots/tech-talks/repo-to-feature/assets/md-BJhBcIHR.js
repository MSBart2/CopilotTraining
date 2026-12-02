import{_ as r}from"./CodeWithFeaturesSlide-CLUr0976.js";import{o as s,b as i,w as l,g as p,d,v as c,x as u,T as t}from"./modules/vue-kivjjC44.js";import{I as m}from"./slidev/default-BYrdsJ7d.js";import{K as f,am as g}from"./index-CZEL8NfC.js";import"./useSectionTheme-BBtFGz90.js";import"./modules/shiki-C8oM4tIv.js";const w={__name:"repo-to-feature.md__slidev_17",setup(h){const{$clicksContext:a,$frontmatter:o}=f();return a.setup(),(z,e)=>{const n=r;return s(),i(m,c(u(t(g)(t(o),16))),{default:l(()=>[e[0]||(e[0]=p("h1",null,"/plan Output",-1)),d(n,{partNumber:3,pillIcon:"🗺",pillLabel:"Plan, Risk, and Ship · /plan",title:"/plan Generates a Structured Breakdown Before Any Code",codePosition:"left",code:{language:"markdown",filename:"/plan: Alphabet Puzzle Navigation",content:`## Goal
Add nav access to a 10x10 nonogram puzzle
for each letter A-Z. Deterministic seed
= letter char code.

## Tasks
1. Generator: generateLetterPuzzle(letter)
   charCode seed + 26 unit tests
2. Pages: AlphabetIndex + extend Puzzle
   for /puzzle/alpha/:letter
3. Routes: /alphabet + /puzzle/alpha/:letter
4. Nav: add 'Alphabet' link in Nav.tsx

## Open questions
- Invalid params (/puzzle/alpha/1):
  error page or redirect?
- Persist completed puzzles to localStorage?`},features:[{icon:"🎯",title:"Scope made explicit",description:"~8 files, ~200 lines estimated before a line is written"},{icon:"❓",title:"Open questions surfaced",description:"Invalid params and localStorage — decisions that cause rework if left open"},{icon:"👥",title:"Reviewable before code",description:"Any developer can read the plan and flag issues before implementation begins"}],progressDots:{current:2,total:6,activeColor:"bg-indigo-400 shadow-lg shadow-indigo-500/50"}})]),_:1},16)}}};export{w as default};
