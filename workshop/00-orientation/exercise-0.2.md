# Exercise 0.1: Context Fundamentals — Quick Start

## 🔨 Exercise

**Lead:** Everyone ⭐ | **Time:** 10 min

> 📚 **Deep Dive:** For comprehensive coverage of Copilot Chat, context mechanisms, and VS Code 1.109 enhancements, see the [Copilot Chat Tech Talk](../../tech-talks/copilot-chat/README.md).

#### 📖 The Challenge

It's Monday, 9:15 AM. Marcus asks Copilot Chat a basic question:

> "How do I add a new character to the database?"

Copilot responds with... generic SQL syntax. It doesn't know about FanHub's database schema. **The quality of AI responses is directly proportional to the quality of context you provide.**

#### 🎯 Your Goal

Practice the five context mechanisms so you're ready for the rest of the workshop.

---

#### 📋 Quick Practice (5 minutes)

Try each mechanism in the standardized **Copilot harness** to feel the difference:

**1. `#<file>` or `@<file>` — Known files & folders**
Type `#` (or `@`, matching Copilot CLI) followed by a file name, drag-and-drop from Explorer, or click **Add Context (`+`) > Files & Folders**:
```
What database tables exist? #schema.sql
```

**2. `#selection` — Highlighted code in the active editor**
Select a function or route in your editor, then ask:
```
Explain what #selection does and list any edge cases it misses.
```

**3. Plain English — Workspace search (no `@workspace` or `#codebase` needed)**
In the Copilot harness, describe what you want to find and the agent selects its built-in search and file-reading tools automatically:
```
Where is authentication configured in this repository?
```

**4. Direct URLs & GitHub Issues/PRs (no `#fetch` needed)**
Paste a web URL or GitHub Issue/PR URL straight into your prompt (or use **Add Context (`+`) > Issue / Pull Request / Sessions**):
```
Check https://react.dev/learn/thinking-in-react and suggest how to structure FanHub's character components.
```

**5. Images, Screenshots & Integrated Browser**
- Drag-and-drop a screenshot or UI mockup into Chat, or use **Add Context (`+`) > Screenshot Window** (with **Mark Up** to annotate)
- Or from VS Code's integrated browser, use **Add Element / Screenshot / Console Logs to Chat**

---

#### 💡 Context Decision Guide

| When you... | Use... |
|-------------|--------|
| Know the exact file or folder | `#<file>` / `@<file>`, drag-and-drop, or `+` > Files & Folders |
| Want to focus on highlighted code | `#selection` |
| Need a repo-wide overview or search | Ask in plain English (built-in search tools run automatically) |
| Need external docs or a GitHub item | Paste the URL directly (or `+` > Issue / Pull Request / Sessions) |
| Have a UI mockup or error screenshot | Drag image, `+` > Screenshot Window, or Integrated Browser |
| Have a stack trace or terminal error | Paste it directly into Chat (large blocks attach cleanly) |

---

#### ✅ Success Criteria

- [ ] Tried at least 3 of the 5 context mechanisms
- [ ] Noticed the difference between generic and context-aware responses
- [ ] Ready to use context throughout the workshop

#### 🧠 Mindful Moment

**Marcus's insight:** "This is like giving someone directions. 'Go there' is useless. 'Go to 123 Main St' gets results."

**Sarah's validation:** "Context is how you scale expertise. When I add architecture docs and standards, Copilot gives senior-dev answers."

---

## 🔗 What's Next

You've got the fundamentals. Now let's see what happens when Copilot has **no** context about your codebase patterns and standards.

**Continue to:** [Exercise 0.2: Experience "The Struggle"](exercise-0.2.md)

---

## ➡️ Next Exercise

**[Exercise 0.2: The Character Detail Challenge](exercise-0.2.md)** — Now that you know how to provide context, experience what happens when you build WITHOUT configuration or documentation. Feel the struggle, then we'll fix it in Module 1.
