---
status: active
updated: 2026-11-30
---

# Agent Debug Logs Live Walkthrough

Use this walkthrough for the Copilot Chat Internals demo. The run shows skill discovery, subagent fan-out, paired tool events, timing evidence, and the Agent Flow Chart.

The live demo takes about 4 minutes. Rehearse with a disposable chat first; captured prompts and files may contain private repository paths or code.

## Before the Talk

### 1. Open the right workspace

Open `CopilotTraining` in VS Code.

Use an Agent chat in this workspace. The prompts below read specific files and make no workspace changes.

### 2. Enable debug capture

Open Settings and search for `agentDebugLog`.

Confirm these settings are enabled:

```json
"chat.agentHost.agentDebugLog.enabled": true,
"github.copilot.chat.agentDebugLog.fileLogging.enabled": true
```

The settings apply to different captures:

- `chat.agentHost.agentDebugLog.enabled` captures Agent Host sessions in Chat and the Agents window.
- `github.copilot.chat.agentDebugLog.fileLogging.enabled` enables persistent local JSONL logging.

Reload the VS Code window if file logging was not enabled before the session starts. Capture is not retroactive.

### 3. Install the required skills

This walkthrough uses these installed `/pstack` panel skills:

- `/interrogate`
- `/troubleshoot`

Do not start from a chat that contains earlier `/pstack` work. Fresh session events make the flow easier to show.

### 4. Open the views

Open Chat.

Run:

**Developer: Open Agent Debug Logs**

The panel has these views:

- **Logs:** chronological events and paired tool calls
- **Summary:** session totals and timing
- **Agent Flow Chart:** parent, subagents, and tool handoffs
- **Cache Explorer:** context reuse

For the actual Agent Debug Logs file, open VS Code's Command Palette and run:

**Developer: Open Agent Debug Logs**

Do not rely on the Chat response alone. Use the Logs view to confirm claims.

### 5. Prepare a fallback

Keep a screenshot or short recording of:

- Three subagent branches
- One successful tool call pair
- One Agent Flow Chart
- One Summary table

Use the fallback only if a live run stalls or an agent host is unavailable.

## Run Sequence

### Step 1: Record a clean setup

In Chat, send:

```text
Do not modify any files.

Inspect these sources only:
- tech-talks/copilot-chat-internals/README.md
- slides/tech-talks/copilot-chat-internals/slides.js
- .github/skills/validate-native-deck/SKILL.md

Return only:
1. The exact native-deck validation command.
2. The README updated date.
3. Whether the deck text contains "Agent Debug Logs".

Keep the answer under 10 lines.
```

What to show:

1. Point to the skill/tool row in Chat.
2. Switch to Agent Debug Logs **Logs**.
3. Filter for `skill`, `discovery`, or `tool`.
4. Expand the skill or file-read event.
5. Say: "The chat result is the answer; the log proves discovery and execution."

Look for:

- The `validate-native-deck` skill loading
- A discovery event
- Paired start and completion events
- The exact file paths read

If the skill is not listed, stop and confirm it is installed. Do not use the prompt alone to claim the skill ran.

### Step 2: Create cross-family subagent fan-out

Start this only after the first step appears in Logs.

Send:

```text
/interrogate

Do not modify any files.

Inspect slides/tech-talks/copilot-chat-internals/slides.js.
Three adversaries should produce findings about this demo:

1. One menu label or setting in the deck is outdated.
2. The current flowchart omits an important agent handoff.
3. A live demo cue cannot be reproduced from this workspace.

Every finding must include:
- the exact command or file read that proved it
- the output or result
- why it breaks the demo

Drop a finding unless a run proved it.
Leave style and naming out of the result.
Return a compact table: seat, model, verified finding, command, result.
```

What to show:

1. **At the prompt:** say "One request becomes several bounded jobs."
2. **In Chat:** point out the three subagent cards or progress rows.
3. **In Agent Debug Logs:** switch to **Logs** and expand the subagent entries.
4. **In Agent Debug Logs:** switch to **Agent Flow Chart**.
5. Point out:
   - The parent agent
   - Three subagent branches
   - Child tool calls
   - The join or final answer

Look for:

- Three `task` or subagent starts
- Three distinct model families
- Overlapping start times
- Child tool-call start/completion pairs
- A final merged table in Chat

Say: "The flow chart shows the work, not a diagram we invented after the fact."

If this run has different models, do not invent their names. Read the model field from the log.

### Step 3: Use `/troubleshoot` to reconstruct the run

Send:

```text
/troubleshoot

Do not modify any files.

Summarize this session chronologically:
- skills loaded
- subagents started
- tool calls and durations
- model changes
- permissions
- failures

Then produce:
1. A Mermaid flowchart
2. A compact ASCII fallback

Keep private prompt content and repository secrets out of the output.
Confirm the important claims against the Logs view.
```

What to show:

1. Read the `/troubleshoot` chronological summary aloud.
2. Point to one skill-load event in Logs.
3. Point to one subagent branch in Agent Flow Chart.
4. Expand one tool call to show start, completion, and duration.
5. Compare the `/troubleshoot` Mermaid flowchart with the native Agent Flow Chart.

The reconciliation line is:

> The chat diagram is a reconstruction. The Agent Flow Chart and Logs are the ground truth.

## 4-Minute Presenter Track

| Time | Action | Point to |
|---|---|---|
| 0:00–0:30 | Start in a fresh chat | Session breadcrumb and no earlier turns |
| 0:30–1:00 | Send Prompt 1 | Skill/tool row in Chat |
| 1:00–1:25 | Open Logs | Skill or discovery event |
| 1:25–2:25 | Send Prompt 2 | Subagent cards and model names |
| 2:25–3:00 | Open Agent Flow Chart | Parent-to-child handoffs |
| 3:00–3:35 | Expand one tool call | Start/completion and duration |
| 3:35–4:00 | Run `/troubleshoot` | Reconstruction beside ground truth |

## Exact Things to Say

Use these lines instead of narrating the UI:

- "A debug log is a trail of events, not a transcript of the model's confidence."
- "Discovery tells us whether VS Code found the customization."
- "The Logs view tells us what actually ran."
- "The flow chart tells us who handed work to whom."
- "Timing belongs with evidence: the log pairs start and completion."
- "The agent can explain the run, but you confirm it in the recorded events."

## Fallback if the Live Fan-Out Is Slow

Use the recorded screenshot or video and walk the run in this order:

1. Fresh chat
2. Skill/discovery event
3. Subagent branches
4. Paired tool call
5. Agent Flow Chart
6. `/troubleshoot`

Do not imply that an absent or stalled subagent ran. Label the fallback as a recording.

## What to Collect After Rehearsal

Keep only a safe, redacted note containing:

- VS Code and harness versions
- Capture settings enabled
- Model families observed
- Prompt 1–3 timings
- One start/completion sample
- One flow-chart screenshot
- Any permission prompt or failure

Remove prompts, file paths, source snippets, or customer data before sharing the record.
