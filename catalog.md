# CopilotTraining Catalog

> One-page catalog of active tech talks and hands-on workshop modules. Browse the live decks on [GitHub Pages](https://msbart2.github.io/CopilotTraining/).

## Tech Talks

### Foundations
*Where Copilot runs, and how to teach it your team's conventions.*

| Talk | Duration & Level | Description |
|---|---|---|
| [Which Copilot Where?](./tech-talks/surfaces/) | 45 min · Foundational | Tour the seven places Copilot runs, from the editor to GitHub, and get a simple way to pick where a task starts and when to hand it off. |
| [Copilot Configuration Primitives](./tech-talks/copilot-primitives/) | 50 min · Foundational | Build instructions, prompts, skills, and agents one at a time on a real repo, with a rule of thumb for which one fits each piece of team know-how. |
| [Custom Agents](./tech-talks/custom-agents/) | 45 min · Applied | Run the same agent file in VS Code, the CLI, and the cloud agent, see what each one loaded, and learn which settings travel with the file. |

### Agents at Your Keyboard
*Working with agents in VS Code and the terminal.*

| Talk | Duration & Level | Description |
|---|---|---|
| [Copilot CLI](./tech-talks/copilot-cli/) | 45 min · Applied | Copilot in the terminal: plan before it builds, rewind a bad step, search past sessions, fan work out with `/fleet`, and hand long tasks to the cloud. |
| [What's New in VS Code](./tech-talks/vscode-latest/) | 50 min · Applied | Releases 1.140–1.144 sorted into four everyday choices: which model, where the agent runs, how to steer it, and which changes to keep. |
| [Local Agentic SDLC](./tech-talks/local-agentic-sdlc/) | 45 min · Applied | A small crew of agents plans, implements, tests, and reviews on your machine. Tests decide when the work is done; a person decides what merges. |
| [Copilot Chat Internals](./tech-talks/copilot-chat-internals/) | 55 min · Applied | Start a live `pstack` review, then read two recorded runs in Agent Debug Logs: why an agent made each decision, what agents said to each other, and which parts of a `/troubleshoot` reconstruction hold up. |

### Agents on GitHub
*Agents that work in GitHub on issues, pull requests, and schedules.*

| Talk | Duration & Level | Description |
|---|---|---|
| [GitHub Agentic Workflows](./tech-talks/agentic-workflows/) | 55 min · Advanced | Write a recurring repo chore as a Markdown workflow with limited permissions, controlled outputs, and an audit trail for every run. |
| [Copilot on GitHub](./tech-talks/copilot-on-github/) | 60 min · Applied | Follow one pull request through the cloud agent, Copilot code review, and Code Quality, and see where a person steers rework and approves the merge. |

### Trust and Govern
*Rolling Copilot out across teams with consistent settings and trustworthy checks.*

| Talk | Duration & Level | Description |
|---|---|---|
| [Agentic SDLC](./tech-talks/agentic-sdlc/) | 90 min · Advanced | The repository and CI groundwork (reliable context, repeatable checks, everyday habits) that lets a team raise agent autonomy one measured step at a time. |
| [Enterprise Patterns](./tech-talks/enterprise-patterns/) | 60 min · Advanced | Place plugins, models, MCP servers, and policies at the enterprise, org, team, repo, or personal layer, then check what one developer actually gets. |

### Extend and Embed
*Building Copilot into your own apps, Azure, and company knowledge.*

| Talk | Duration & Level | Description |
|---|---|---|
| [Harness Fundamentals](./tech-talks/harness-fundamentals/) | 45 min · Applied | Learn the five jobs every harness does through `pi`, then embed Microsoft Copilot SDK 2.0 in your TypeScript app while your app keeps identity, approval, and audit. |
| [Azure MCP and Skills](./tech-talks/copilot-azure-mcp/) | 45 min · Applied | Let Copilot read live Azure resources through Azure MCP and skills to draft an infrastructure change you review, with a scoped, least-privilege identity. |
| [GitHub Copilot with Microsoft Foundry](./tech-talks/copilot-with-foundry/) | 45 min · Advanced | Connect a Microsoft Foundry knowledge source when the answer to a "why" question lives outside the repository, and keep permissions and approval separate. |

### Executive
*Briefings for technical leaders choosing and scaling an AI platform.*

| Talk | Duration & Level | Description |
|---|---|---|
| [Choosing the AI Platform for Your SDLC](./tech-talks/exec-strategy/) | 45 min · Executive | Four questions to hold any AI coding platform to, what an AI-enabled SDLC looks like on GitHub, and a 90-day pilot that proves it. |

---

## Workshop Modules

Hands-on training modules with personas, exercises, and metrics centered on the FanHub application.

| Module | Description |
|---|---|
| [00 - Orientation](./workshop/00-orientation/) | The Challenge: Build FanHub in 8 hours. Meet the team, understand the messy codebase, and embrace the constraint. |
| [01 - Instructions](./workshop/01-instructions/) | Layered instructions. Stop Copilot from guessing—document your architecture and patterns so AI suggestions are consistent. |
| [02 - Agent Plan Mode](./workshop/02-agent-plan-mode/) | From implementation to orchestration. Let AI research dependencies and plan multi-file features before coding. |
| [03 - Prompts & Skills](./workshop/03-prompts-and-skills/) | Build reusable prompt functions, then package workflows, scripts, and domain resources into portable Agent Skills. |
| [04 - MCP Servers](./workshop/04-mcp-servers/) | Beyond static files. Connect Copilot to live databases, APIs, and external tools as first-class context sources. |
| [05 - Custom Agents](./workshop/05-custom-agents/) | End context-switching overhead. Bundle tools, skills, and instructions into role-based presets you switch instantly. |
| [FanHub Unplugged](./workshop/fanhub-unplugged/) | 60-minute agent-directed sprint. You hold the vision, the agent implements. Four paths: Bug Blitz, Rebrand, Build New, or Delight Mode. |
