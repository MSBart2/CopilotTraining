---
status: active
updated: 2026-12-01
section: "Agents at Your Keyboard"
audience: [developer, team-lead, platform-engineer]
level: applied
duration: 55
format: clinic
decision: "Before I trust a multi-agent workflow, how do I check its work?"
prerequisites: [copilot-primitives]
related: [copilot-memory, copilot-hooks]
references:
  - url: https://code.visualstudio.com/docs/agents/agent-troubleshooting/chat-debug-view
    label: "Debug chat interactions (Chat Debug view and Agent Debug Logs)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/docs/agents/agent-troubleshooting/troubleshooting
    label: "Troubleshoot agents (/troubleshoot and customization diagnostics)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/docs/agents/agent-troubleshooting/cache-explorer
    label: "Cache Explorer"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/docs/agent-customization/overview
    label: "Agent customization overview (Agent Customizations editor)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/docs/agents/concepts/context
    label: "Context in agent sessions (compaction)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/docs/agents/run/subagents
    label: "Subagents"
    verified: 2026-11-06
  - url: https://github.com/TsuyoshiUshio/pstack-ghcp
    label: "pstack-ghcp (community plugin used in the demos)"
    verified: 2026-12-01
  - url: https://code.visualstudio.com/docs/agents/run/agents-window
    label: "Use the Agents window"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/docs/agent-customization/hooks
    label: "Hooks"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/docs/agents/run/manage-mcp-servers
    label: "Manage MCP servers (troubleshooting)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/docs/agents/guides/monitoring-agents
    label: "Monitor agents with OpenTelemetry"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/updates/v1_110
    label: "VS Code release notes: v1.110 (Agent Debug panel, context compaction)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/updates/v1_112
    label: "VS Code release notes: v1.112 (JSONL debug logs, export and import, /troubleshoot)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/updates/v1_116
    label: "VS Code release notes: v1.116 (Agent Debug Logs rename, persistent file logging)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/updates/v1_119
    label: "VS Code release notes: v1.119 (OpenTelemetry tracing for agent sessions)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/updates/v1_128
    label: "VS Code release notes: v1.128 (managed OpenTelemetry export)"
    verified: 2026-11-06
  - url: https://code.visualstudio.com/updates/v1_145
    label: "VS Code release notes: v1.145 (agent verbosity)"
    verified: 2026-11-06
---

# Copilot Chat Internals: Check a Multi-Agent Run Before You Trust It

> **The Question This Talk Answers:**
> *"Before I trust a multi-agent workflow, how do I check its work?"*

**Duration:** 55 minutes: about 51 minutes estimated talk and about 4 minutes for questions | **Audience:** Developers, team leads, and platform engineers who run custom agents and multi-agent skills in VS Code

**Thesis:** Agent Debug Logs records every decision, handoff, and report in a multi-agent run. Read them there, and check `/troubleshoot`'s reconstruction against the record, before you trust the result.

## Present and Study

- **[Open the deck](../../slides/tech-talks/copilot-chat-internals/index.html)**: 38 slides that alternate with VS Code. A live `/interrogate` run starts early, and two recorded sessions carry the deep dives. Press `N` to open the speaker notes beside it.
- **[Read the speaker notes](../../slides/tech-talks/copilot-chat-internals/notes.html)**: what to say and show on each slide, with live steps, fallbacks, and sources. The notes also print as a handout.
- **[Live walkthrough](examples/walkthrough.md)**: setup, the live prompt, the two recorded sessions, and the route between slides and VS Code.

The deck and notes live in [`slides/tech-talks/copilot-chat-internals/slides.js`](../../slides/tech-talks/copilot-chat-internals/slides.js). Views and capture depend on the VS Code build, harness, and settings.

## 1. Meet pstack

[pstack-ghcp](https://github.com/TsuyoshiUshio/pstack-ghcp) is a community plugin that packages rigorous agent workflows, such as `/interrogate` and `/arena`, as skills and agents for GitHub Copilot. One command starts several agents on several models. We start a live `/interrogate` review of this deck, tour Agent Debug Logs, and note that Chat Debug View leaves with the Local harness in February 2027.

## 2. Follow the Decisions

One sentence asked for a snarky commit. The chat showed a Deploy card, a question, and a commit. The record shows why: the parent matched the request to Deploy's description, wrote handoff rules into the task prompt, and Deploy ran on the model its definition named. Deploy stopped on unrelated changes, the parent asked me how to proceed, then finished the commit in a clean worktree.

## 3. Read the Handoffs

Session B's three adversaries ran on GPT, Claude, and Gemini. Read each assignment going out, the system and user messages a seat starts with, and the reports that return as notifications. The parent re-ran a proof, corrected a guessed install path, and confirmed the finding. The findings rewrote this deck.

## 4. Ask /troubleshoot

`/troubleshoot` reads a session's event log and answers in chat: slow requests, tool failures, customization loading, and what happened in order. Its reconstruction of Session B is a useful map; we check two of its claims against Logs with what the audience now knows. Capture starts with the next run, and a reviewed export lets a teammate read the same record.

## What You Can Do Today

### Today

- **Try:** Open **Developer: Open Agent Debug Logs** on a recent agent run.
- **Inspect:** Find one subagent, its model, and the source of that model.
- **Read:** Expand one `task` call and read the prompt the parent wrote.

### This Week

- **Run:** Try `/interrogate` or another multi-agent skill on a small change.
- **Validate:** Read each report before acting on it, and check one `/troubleshoot` claim against its event in Logs.

### With Your Team

- **Decide:** Agree on who can read agent logs and how long they are kept.
- **Review:** Review a session before exporting it; diagnostic data can include prompts, paths, and code.
- **Authority:** Decide which agents may run git or other write operations, and record that in their definitions.

### Apply It to Your Work

- **Candidate task:** A recent multi-agent result your team wants to rely on.
- **Decisive context:** The request, the agent definitions, the task prompts, and the captured session.
- **Delegation and authority:** Agents propose and report; the parent re-checks; the reviewer accepts the result from evidence.
- **Evidence:** A specific event, handoff, or source file, with any coverage gap named.

The live `/interrogate` skill comes from the pstack-ghcp plugin. The walkthrough includes a fallback when it is unavailable and a rehearsal check for `/troubleshoot`.

## Related Patterns

- **[Copilot Primitives](../copilot-primitives/README.md)**: the instructions, agents, skills, and hooks that shape agent work.
- **[Copilot Hooks](../copilot-hooks/README.md)**: hook design; this talk shows how to read hook outcomes in logs and traces.
- **[Copilot Memory](../copilot-memory/README.md)**: what persists across sessions, alongside the logs that persist here.

## References

First-party sources for every claim are listed per slide in the [speaker notes](../../slides/tech-talks/copilot-chat-internals/notes.html) and in the `references` frontmatter above.