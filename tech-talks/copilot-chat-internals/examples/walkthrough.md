---
status: active
updated: 2026-12-01
---

# Agent Debug Logs live walkthrough

We want the audience to leave able to check a multi-agent run before trusting it. The talk alternates between slides and VS Code. A live `/interrogate` run starts in Part 1 and keeps working in the background; two recorded sessions carry every deep dive, so each step has data even while the live run is still landing in the logs.

| Session | What it is | Where it shows up in the talk |
|---|---|---|
| **Live** | `/pstack-ghcp:interrogate` review of this deck, started in Part 1 | Kickoff and a closing glance at its result |
| **A: snarky commit** | One request that handed a commit to the Deploy agent (`agent-host-copilotcli:/47b30…`) | Part 2: why the agent made each decision |
| **B: interrogate** | Read-only review with three adversaries on three model families, then `/troubleshoot` (`6dec45ab…`) | Part 3: handoffs and report-backs; Part 4: `/troubleshoot` |

The numbers on the slides come from the recorded events for Sessions A and B. The panel can count or label differently, so read its own values aloud.

## Prepare before the talk

1. Open `CopilotTraining` in VS Code on the Copilot harness. Confirm model access, network access, and organizational policy for the demonstration.
2. Confirm that the [pstack-ghcp](https://github.com/TsuyoshiUshio/pstack-ghcp) plugin is installed and that `/pstack-ghcp:interrogate` appears in the chat picker.
3. Search Settings for `agentDebugLog` and confirm `chat.agentHost.agentDebugLog.enabled` is on. Capture starts with the next run.
4. Open **Developer: Open Agent Debug Logs**. Confirm that Sessions A and B appear in the session list, and note the label each one shows.
5. **Session A:** confirm the Flow Chart shows the Deploy subagent, the `ask_user` call, and the later git calls. Expand the `task` call and find the line about stopping on unrelated changes.
6. **Session B:** open panel-3's first events and confirm the system message and the user message (its assignment) are visible. In the parent's Logs, find the notification events and the three `read_agent` calls, and note how the panel labels them.
7. In Session B's chat, confirm that `/troubleshoot` resolves to the Copilot harness skill and that its recorded answer matches slide 32.
8. Review the workspace, open tabs, and the recorded sessions for material unsuitable for display. Logs can contain prompts, code, paths, and tool inputs and outputs. Never expose credentials or secrets.

## 1. Meet pstack (minutes 3–12)

1. **pstack slide.** Name the lineage and the idea: go deep first, prove the work, then parallelize.
2. **Start the live run (slide 6).** In a fresh Agent chat, submit:

   ```text
   /pstack-ghcp:interrogate

   Do not modify any files. Inspect slides.js for this talk.
   Adversary 1: prove a menu label or setting is out of date.
   Adversary 2: prove the flow chart misses a handoff.
   Adversary 3: prove a demo cue cannot be reproduced.
   For each finding, give the exact command or file read, the result, and why it matters.
   ```

   Approve read-only tool requests as they appear, then return to the deck while it works.
3. **Skills slide.** Talk through `/interrogate`, `/arena`, `/blast-radius`, `/unslop`, and the panel seats while the run continues.
4. **Panel tour.** Open **Developer: Open Agent Debug Logs**. Point to the session list, the breadcrumb, Summary, Flow Chart, Logs, and Cache Explorer. The live run takes a moment to appear, so we read the recorded runs.
5. **Chat Debug View aside.** No demo. It covers the Local harness, which VS Code 1.146 deprecated and which is removed in February 2027. Agent Debug Logs covers the Copilot harness. To move a session, start a new one and pick Copilot under Session Target.

If `/interrogate` is unavailable, submit the same request without the command and say so. Sessions A and B cover every deep dive either way.

## 2. Follow the decisions (minutes 12–27)

1. **Chat window.** Open Session A's chat. Read the request, the stopped Deploy card, the question, and the final commit.
2. **Flow Chart.** Open Session A's chart and select Deploy: model, source, tool calls, result.
3. **Which agent?** Open `.github/agents/deploy.agent.md` and read its `description`. Point to the words it shares with the request.
4. **What did the parent ask for?** In Logs, expand the `task` call and read the prompt the parent wrote: pre-flight, never amend, stop and report on unrelated changes.
5. **Which model?** Expand Deploy's completion event and read the model and its source, the agent definition. Point to the `model:` and `tools:` lines in `deploy.agent.md`.
6. **Why stop?** In Tree view, expand Deploy: three file reads, one `git status/diff/branch` call (28.1 s), then the report.
7. **Who decides?** Turn on the Tool calls filter and sort by duration. `ask_user` waited 119.4 s while I chose.
8. **Who finishes?** Show the parent's later git calls: fetch and worktree, commit and push, verify and clean up. Commit `669e99c`.

## 3. Read the handoffs (minutes 27–41)

1. **Flow Chart.** Open Session B's chart. Three seats, three model families, started in the same second. Select panel-3.
2. **Assignments.** Expand each `task` call and read the claim each seat had to prove.
3. **A seat's first messages.** Open panel-3's first events: the system message from its agent definition, then the user message with its assignment.
4. **Report-backs.** In the parent's Logs, show the task calls returning at once, the parent's "waiting" response, the completion events, the notifications, and the three `read_agent` calls. Expand one `read_agent` result and read the seat's report.
5. **One seat's lane.** Switch to Tree view and expand panel-3. Point to the parallel globs that took 67–70 s each.
6. **Re-verification.** Show the parent's 20:36:42 `Get-Command code -All` and the 20:36:55 read of `nls.messages.json`. The seat guessed the install path; the parent found the real one and confirmed the finding.
7. **Cache.** Optional: open Cache Explorer at the 20:37:08 turn, where reuse fell from 99% to 7%.
8. **Findings.** Open `slides.js` and show the corrected speaker cue. The findings rewrote this deck.

## 4. Ask /troubleshoot (minutes 41–49)

1. **Uses.** Slow requests, tool failures, customization loading, and reconstructing what happened.
2. **The prompt.** Scroll to Session B's recorded `/troubleshoot` request and answer. When time allows, send this in the live chat after the review finishes:

   ```text
   /troubleshoot

   Do not modify files.
   Summarize this session chronologically: skills loaded, subagents started,
   tool calls and durations, model changes, permissions, failures.
   Then produce a Mermaid flowchart and a compact ASCII fallback.
   Confirm the important claims against the Logs view.
   ```

3. **Check two claims.** In the parent's Logs, find the 20:33:18 arena skill and the 20:33:38 `task` × 3: arena shaped the plan, and the parent's task calls launched the seats. Then compare tool counts: the answer reported 62 starts and 61 completions; the finished log shows 62 and 62, because one call was still running when it counted.
4. **Keep and share.** Point to the capture setting and the Export and Import controls without exporting.

## 5. Close (minutes 49–55)

Glance at the live run's result if it has finished, then return to the deck for the before-and-after note, Today, and questions.

## Slide-to-VS Code route

| Target | Slides | Live observation |
|---|---|---|
| 0–3 min | 1–3 · title, question, contents | Introduce the question |
| 3–12 min | 4–9 · Meet pstack | Live `/interrogate` kickoff, panel tour |
| 12–27 min | 10–19 · Follow the decisions | Session A chat, Flow Chart, `deploy.agent.md`, task prompt, tool timing, worktree commit |
| 27–41 min | 20–28 · Read the handoffs | Session B chart, assignments, panel-3 messages, notifications, `read_agent`, re-verification |
| 41–49 min | 29–34 · Ask /troubleshoot | Recorded answer, two claims checked in Logs, export controls |
| 49–55 min | 35–38 · Close and questions | Live run result, then references |

## Sharing boundary

Show the export control without transmitting a session. Before a real export is shared, an authorized owner reviews it, removes sensitive prompts, paths, source content, tool inputs and outputs, and secrets, and checks the recipient and retention policy. When the export cannot be made safe, share a short redacted note instead. Telemetry export needs an approved destination and access policy and is outside this demo.

First-party references: [Debug chat interactions](https://code.visualstudio.com/docs/agents/agent-troubleshooting/chat-debug-view), [Cache Explorer](https://code.visualstudio.com/docs/agents/agent-troubleshooting/cache-explorer), [Troubleshoot agents](https://code.visualstudio.com/docs/agents/agent-troubleshooting/troubleshooting), [Use subagents](https://code.visualstudio.com/docs/agents/run/subagents), and [Agent customization overview](https://code.visualstudio.com/docs/agent-customization/overview). The `/interrogate` skill and panel seats come from the [pstack-ghcp](https://github.com/TsuyoshiUshio/pstack-ghcp) community plugin.
