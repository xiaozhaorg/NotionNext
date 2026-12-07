---
title: "How to Install Codex in VS Code: From Setup to Your First Task"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "Use OpenAI Codex inside VS Code to let AI read your whole project and edit across files. This guide covers installing the official extension, choosing a sign-in method, running your first task, and the mode/approval mechanics you need to know."
author: "Xiaozha"
tags: ["AI", "Tutorial"]
draft: false
ogImage: "/images/vscode-codex-integration-en-real.webp"
coverAlt: "Close-up of a glowing AI chip and circuit board, symbolizing the computing power behind large language models"
zhSlug: "vscode-codex-integration"
---

Copilot only completes a single line — change something spanning several files and you still open and paste each one yourself?

Want to say one sentence in VS Code and have the AI read the whole project and edit multiple files on its own?

**VS Code + Codex** does exactly that. This guide answers one question: how do you install it and run your first task? It also covers two easy-to-miss details — sign-in methods and approval mechanics.

## 1. First, What Is Codex?

Codex is OpenAI's coding agent, available as a desktop app, a CLI, and an IDE extension. In VS Code you use the **IDE extension**: it reads your project, edits files, runs commands, and presents changes as a diff for you to review.

The core difference from a traditional completion tool:

- **Whole-repo context:** it senses the project structure, not just the open file
- **Agent mode:** it can run multi-step tasks on its own, like "refactor this module's error handling"
- **Reviewable changes:** you see every change and can approve or reject it

## 2. How to Install the Extension

Install **only the extension published by OpenAI** — avoid similarly named third-party plugins.

1. Open VS Code and press `Ctrl+Shift+X` (`Cmd+Shift+X` on macOS) for Extensions
2. Search for `Codex`
3. Check the publisher is **OpenAI**, then click Install
4. Once installed, a Codex entry appears in the left activity bar — open it

⚠️ The extension's identifier can change between versions, so don't judge by name alone — **verify the publisher is OpenAI**. The current entry point is in the [official Codex docs](https://developers.openai.com/codex).

If you prefer the terminal, you can install the CLI too:

```bash
npm install -g @openai/codex
codex --version
```

The CLI and IDE extension share sign-in state — signing out of one may require signing in again in the other.

## 3. Which Sign-In Method Should You Use?

Codex supports two OpenAI sign-in methods. Which one you pick depends on how you pay:

| Method | Good for | Billing |
| --- | --- | --- |
| **ChatGPT account** | Existing Plus / Pro / Business / Edu / Enterprise subscribers | Uses the Codex allowance in your plan |
| **API Key** | Teams with centralized billing, or corporate networks that block account auth | Pay per [API usage](https://platform.openai.com/api-keys) |

✅ Most people should just sign in with ChatGPT: click `Sign in with ChatGPT`, complete authorization in the browser, and return to the editor.

⚠️ The credentials aren't interchangeable: an API Key, a third-party compatible API, and ChatGPT sign-in are different things. Using a third-party model provider needs its own Provider and Base URL setup — don't paste your Key into project source.

**Sign-in stuck?** Run `Developer: Reload Window` from the command palette. If browser auth succeeded but the editor still shows signed out, sign out and back in once, and check for blocked pop-ups.

## 4. Run Your First Task

Follow this order — don't throw a big task at it immediately:

**Step A: Open the full project folder** — not a single file. Codex needs project context.

↓

**Step B: Ask first, don't edit** — open the Codex panel and type "analyze this project's structure" or "where is login implemented." Confirm it can read your project first.

↓

**Step C: Give one clear, small task** — e.g. "check the selected pagination code: page 1 works, page 2 has duplicates. Find the sort and pagination conditions, explain the cause, then make the smallest fix."

↓

**Step D: Review the diff and the verification** — changes appear as a diff. Check which verifications passed and which didn't run. **Don't treat "done" as "all tests passed."**

↓

**Step E: Keep or revert** — make a Git checkpoint before and after the task so you can roll back if needed.

## 5. Three Things You Must Understand: Modes, Sandbox, Approval

Whether Codex works well for you comes down to keeping it controllable:

- **Modes:** `Chat` discusses and plans without touching files; `Agent` (default) reads, edits, and runs commands within the working directory; `Agent (Full Access)` has broader permissions — use with care
- **Sandbox:** commands run in an isolated environment, limiting the blast radius of mistakes
- **Approval:** access outside the workspace or to the network usually needs your confirmation. **When it lists the files it will modify, review each one before approving**

⚠️ If Agent changed a file it shouldn't have, don't start over in a panic — check its file list and restrict the access scope in workspace settings.

## 6. How Does It Compare?

| Tool | Strengths | Weaknesses |
| --- | --- | --- |
| **VS Code + Codex** | No IDE switch, strong Agent, reviewable changes | Sign-in needs network access in mainland China |
| GitHub Copilot | Mature, stable | Weaker Agent capability |
| Cursor | Good multi-model support | Requires switching IDEs, pricey subscription |

If you already use VS Code, the Codex extension has the lowest switching cost.

## Summary

Codex's value isn't writing a few lines of code — it's **taking over cross-file, multi-step grunt work and handing the changes back for you to review**. Install the official extension → pick a sign-in method → ask before editing → review the diff. That's the whole workflow.

Which model to use or how to map shortcuts changes fast — trust the panel in your current version and the [official docs](https://developers.openai.com/codex) rather than memorizing specific commands.

What tasks are you running through Codex? Share in the comments.

## Resources

- [Official Codex docs](https://developers.openai.com/codex)
- [VS Code website](https://code.visualstudio.com/)
- [OpenAI API Keys](https://platform.openai.com/api-keys)
