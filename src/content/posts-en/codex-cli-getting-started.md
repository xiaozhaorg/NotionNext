---
title: "Codex CLI From Zero to First Chat: Install, Sign In, Run (2026 Official Flow)"
pubDatetime: "2026-12-13T12:00:00.000Z"
description: "Codex CLI is OpenAI's open-source local coding agent. This walkthrough follows the official Quickstart: how to pick among the four install methods (macOS/Linux, Windows, npm, Homebrew), who should use ChatGPT sign-in versus an API key, running codex for the first time, six slash commands worth knowing, and what to do when install, sign-in, or quota fails."
author: 小吒
tags:
  - AI
  - Tool
  - Tutorial
draft: false
ogImage: "/images/codex-cli-getting-started-en-real.webp"
coverAlt: "A terminal window running the codex command, showing a local AI coding assistant"
zhSlug: "codex-cli-getting-started"
---

Want to use Codex in your terminal but got stuck at step one? The official site shows four install tabs (macOS/Linux, Windows, npm, Homebrew) — which one is yours? And at sign-in, should you pick "Sign in with ChatGPT" or an API key?

This walkthrough follows OpenAI's current official Quickstart. Three steps: **install → sign in → run it**. Everything happens in your own terminal, no server needed. Each step tells you what it does, which OS it is for, and when you actually need it.

> Commands and wording here were checked against OpenAI's official repository README and docs on 2026-12-13. The software moves fast — trust what the official page shows when you run it.

## See the whole flow first

Keep this chain in mind and you won't get lost:

**Pick one install method** → **Run `codex` and sign in for the first time** → **Ask one question to confirm it works**

- ✅ Pick one of four install methods — all end in the same `codex` command
- ✅ Pick one of two sign-in methods — ChatGPT account if you have one, API key if not
- ✅ All three steps happen in the terminal; step three is when it is truly working

## Step 1: Install (pick one, don't install all four)

### First, figure out which of the four to use

| Your situation | Use this | Why in one line |
|---|---|---|
| macOS or Linux, want the simplest path | Standalone installer | Official recommendation, one command |
| Windows | PowerShell installer | The dedicated official command for Windows |
| Node.js already installed, want easy version management | npm | Upgrade and uninstall go through npm |
| macOS, used to managing software with Homebrew | Homebrew | A single `brew install` |

All four install the same Codex CLI and start with `codex`. **Pick one.**

### macOS / Linux: standalone installer

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

> **Tip**: This downloads from `releases.openai.com`. Per the official note, if the metadata or asset download fails there, it falls back to GitHub Releases automatically.

**If downloads stall in mainland China**: the official installer supports forcing GitHub Releases with an environment variable in front of the command:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | CODEX_INSTALLER_USE_RELEASES_OPENAI_COM=false sh
```

> **Conditional**: only needed when the default source fails. With a working connection, use the original command above.

### Windows: PowerShell installer

Run this in PowerShell (not CMD, not Git Bash):

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

> **Conditional**: `-ExecutionPolicy ByPass` lets this one run bypass the script policy; it does not permanently change your machine's execution policy. If downloads stall in mainland China, force GitHub Releases the same way:
> ```powershell
> $env:CODEX_INSTALLER_USE_RELEASES_OPENAI_COM='false'; irm https://chatgpt.com/codex/install.ps1 | iex
> ```

### npm (Node.js already installed)

```bash
npm install -g @openai/codex
```

> **Tip**: This comes from the install section of the official README. No Node.js? Use a standalone installer instead.

### Homebrew (macOS)

```bash
brew install --cask codex
```

### Confirm the install

Whichever method you used, run:

```bash
codex --version
```

A version number means it is installed. "command not found" means jump to the troubleshooting table at the end.

## Step 2: Sign in (pick one)

Open a project folder and run:

```bash
codex
```

On first run you will be asked to choose a sign-in method. The two choices bill completely differently:

### Option 1: Sign in with ChatGPT (what most people want)

At the sign-in prompt pick **Sign in with ChatGPT** and complete sign-in in the browser.

- For: anyone with a ChatGPT Plus / Pro / Business / Edu / Enterprise account
- Quota: follows your ChatGPT plan, no separate pay-as-you-go charge
- This is the option the official docs recommend and show first

### Option 2: Sign in with an API key (for pay-as-you-go)

Pick the API key sign-in option and create a key in the OpenAI dashboard at `platform.openai.com/api-keys`.

The difference is more than billing — it decides your data policy. The official docs are explicit: ChatGPT sign-in follows your ChatGPT workspace permissions and data retention settings; API key sign-in follows your API organization's retention and data-sharing settings. If you are on a company machine with compliance requirements, ask your admin before choosing.

> **Tip**: You will see advice online saying "just set an `OPENAI_API_KEY` environment variable." That is not the current interactive Codex CLI flow. Interactive sign-in happens inside `codex`; `CODEX_API_KEY` appears in the official environment-variable docs for non-interactive processes (scripts, automation). Don't mix the two scenarios.

> **Warning**: An API key is a paid credential. Never commit it to a repository or post it in a group. If it leaks, revoke it in the dashboard and create a new one.

## Step 3: First chat and the commands worth knowing

Sign in, open your project folder (Codex may ask whether you trust the directory the first time — follow the prompt), and just ask:

```bash
codex
```

Then type "Introduce yourself in one sentence." A normal reply means the whole chain works.

These six slash commands cover most daily needs — all from the official CLI docs:

| Command | What it does |
|---|---|
| `/init` | Create `AGENTS.md` with project instructions so Codex follows them every time |
| `/status` | Show the current session's model and configuration |
| `/model` | Change the model and reasoning effort |
| `/permissions` | Choose what Codex can do without asking, and inspect the active sandbox and writable roots |
| `/review` | Review recent changes and find issues |
| `/help` | List all commands |

> **Tip**: Run `/init` the first time you enter a project. The generated `AGENTS.md` is read as project instructions, so you don't have to re-explain the background each session.

## Check here when something breaks

| Symptom | Common cause | Fix |
|---|---|---|
| `command not found: codex` | Terminal not restarted after install; npm global bin not on PATH | Close and reopen the terminal; if still failing, reinstall with a standalone installer |
| Windows blocks the script | Execution policy blocked it | Use the official PowerShell command with `-ExecutionPolicy ByPass`; don't run it in CMD |
| Download stalls or times out | Default source unreachable | Use the conditional branch in step 1 to force GitHub Releases (macOS/Linux or Windows version) |
| No "Sign in with ChatGPT" option | Account or region not supported | Sign in with an API key instead; create one at `platform.openai.com/api-keys` |
| Quota exceeded / insufficient credits | ChatGPT plan quota used up, or the API key account has no balance | ChatGPT sign-in: check plan usage. API key: check billing and limits in the dashboard |
| Codex ignores project conventions | No `AGENTS.md` | Run `/init` inside the project |
| Want to switch models but don't know the names | Model name not at hand | Use `/model` in the session to view and switch |

## FAQ

### Is Codex CLI free?

The software itself is open source (Apache-2.0), but calling models costs money or quota. ChatGPT sign-in uses your existing plan; API key sign-in is pay-as-you-go. There is no "completely free model access."

### Are Codex CLI, the IDE extension, and Codex App the same thing?

All are Codex, with different entry points. This article covers the terminal CLI; IDE extensions are for VS Code / Cursor / Windsurf; the desktop experience is Codex App. Sign-in works across them and they read the same configuration.

### Should I use ChatGPT sign-in or an API key?

With a paid ChatGPT account, sign in with ChatGPT — quota is bundled into the plan and it is the simplest path. Use an API key for pay-as-you-go or unattended scripts. On a company machine, ask your admin first: the two sign-in methods carry different data retention policies.

## Resources

- Codex CLI official repository: https://github.com/openai/codex
- Official CLI quickstart: https://developers.openai.com/codex/cli/
- Sign-in and authentication: https://developers.openai.com/codex/auth
- API key dashboard: https://platform.openai.com/api-keys
- Official environment variables: https://learn.chatgpt.com/docs/config-file/environment-variables

Install commands, sign-in methods, and slash commands were compiled from the official repository README and docs, checked on 2026-12-13. Official pages change; trust what they show when you run it.

Stuck on a step? Check the troubleshooting table above first. If this helped, share it with someone just getting started with Codex. Any errors not covered here — leave a comment and I will add them to the table.
