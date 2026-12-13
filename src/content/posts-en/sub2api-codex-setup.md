---
title: "How to Connect Codex to sub2api: 7 Steps, With Error Fixes"
pubDatetime: "2026-12-13T10:00:00.000Z"
description: "Full sub2api-to-Codex setup: register, log in and check balance, create an API key, copy the config (4 steps on the site); install Codex, write config.toml, verify (3 steps on your computer). Conditionals marked, UI mockups per step, error table at the end."
author: "Xiaozha"
tags: ["Tools", "Tutorial", "AI"]
draft: false
ogImage: "/images/sub2api-codex-setup-en-real.webp"
coverAlt: "Browser config page and terminal side by side, showing the sub2api-to-Codex setup flow"
zhSlug: "sub2api-codex-setup"
---

Stuck connecting Codex to sub2api?

Signed up but not sure if email verification is required? Which "provider" and "group" do you pick when creating a key? Where do you paste the config, and into which file? And when it throws a 401, which step do you go back to?

This covers it in one pass. Seven steps: **the first four happen on the sub2api site, the last three on your own computer**. Each step tells you what it does, where you do it, and when you need it.

## See the whole flow first

Keep this chain in mind so you don't lose your place:

**On the site**: register → log in and check balance → create an API key → copy the Codex config
↓ carry the copied config back to your computer
**On your computer**: install Codex → write config.toml → verify

- ✅ Site steps 1–4: all in a browser
- ✅ Local steps 5–7: all in a terminal
- ✅ Only the config from step 4 crosses over to step 6; the other steps are independent

## Part one: on the sub2api site

### Step 1: Register (new users, once)

**What it does**: create an account. After that you just log in.

1. Open the registration address your admin gave you (usually the site domain plus `/register`). Or click "Register" on the home page, or "Register" after "No account yet?" at the bottom of the login page.
2. Fill in **email**, **password** (at least 6 characters), and **confirm password**.
3. The following only appear if the site enables them. Fill them in as prompted:
   - **Invite code**: if it appears it's required — ask your admin for it.
   - **Promo code**: optional. A valid code credits your balance after signup.
   - **CAPTCHA**: click to complete.
   - **Terms of service**: tick to agree.
4. Click "Continue".
5. **Only if it jumps to the "Verify your email" page**: click "Send code" → find the 6-digit code in your inbox (check spam if it's not there) → enter it → click "Verify and create account". If it never shows that page, email verification is off — skip this.
6. Once it says "Account created", you're logged in and land on the dashboard.

> **The register page looks roughly like this** (dashed fields = only if the site enables them)
> - Email: enter your email
> - Password: create a secure password
> - Confirm password: re-enter the password
> - Invite code (if enabled): enter the invite code
> - Promo code (optional): enter a promo code
> - [ Continue ]
>
> **Verification page (only if email verification is on)**
> - [ Send code ]
> - Code: enter the 6-digit code sent to your email
> - [ Verify and create account ]

> **Tip**: if the page says "Registration is disabled, please contact the administrator", you can't self-register — ask an admin to open an account for you. If there's a "Sign in with Linux.do" style button, you can also use a third-party account.

### Step 2: Log in and check your balance (every time)

**What it does**: log in and confirm you have funds — this decides whether a key can actually make calls.

1. Next time, open the login page (domain plus `/login`), enter email and password, click "Log in". Accounts with 2FA will ask for a one-time code as well.
2. On the dashboard, check your balance first.
3. **If the balance is 0 and there's no subscription**:
   - Click "Redeem" in the left menu, enter the code your admin gave you — the balance is credited.
   - If the site has online payments enabled, there's also "Top up / Subscribe" on the left.

> **The left menu looks roughly like this**
> - Dashboard
> - API Keys
> - Usage
> - Redeem ← come here when the balance is 0
> - Top up / Subscribe (only if payments are enabled)

> **Tip**: you can create a key and finish the Codex config with zero balance — but the first request will fail with "insufficient balance". Sort this out now and you'll halve your debugging later.

### Step 3: Create an API key (one per client)

**What it does**: generate the key Codex will use. Codex speaks the OpenAI API, so create it under an OpenAI group.

1. Click "API Keys" in the left menu.
2. Click "Create key" in the top right.
3. **Name**: anything you recognize, e.g. `codex`.
4. **Provider**: choose "OpenAI". Older site versions don't have this field — just use the group.
5. **Group**: pick an OpenAI group. If there are several, ask your admin which one — different groups can have different prices and available models.
6. Leave custom key, IP limit, quota limit, rate limit, and key expiry **untouched** (defaults).
7. Click "Create" and wait for "API key created".

> **The "Create key" dialog looks roughly like this**
> - Name: codex
> - Provider: [ Anthropic ] [ OpenAI ✓ ] [ Domestic models ] [ Other ] ← choose OpenAI
> - Group: pick an OpenAI group
> - Custom key / IP limit / quota / rate limit / expiry: leave at defaults
> - [ Cancel ] [ Create ]

> **Warning**: the key is your payment credential — anyone holding it can spend your balance. Don't post it in chats, don't share screenshots of it, don't commit it to a repo. If it leaks, disable or delete it in the key list and create a new one.

### Step 4: Copy the Codex config (its output goes to your computer)

**What it does**: have the site generate a ready-made config from your key, then copy it.

1. Find the row for the key you just made and click "Use key" on the right.
2. In the "Use API key" dialog, choose:
   - **Client tab**: Codex CLI. Do NOT pick "Codex CLI (WebSocket)".
   - **Codex auth mode**: API Key mode (recommended). Only pick "Compatibility mode" if your Codex is too old to upgrade.
   - **OS tab**: Windows or macOS / Linux — match your own computer.
   - **Codex model catalog**: keep the default "remote catalog".
3. Click "Copy" at the top right of the code block:
   - API Key mode: one `config.toml` — copy it.
   - Compatibility mode: there's also an `auth.json` — copy both.
4. **Don't close this dialog yet** — you'll paste it in step 6.

> **The "Use API key" dialog looks roughly like this**
> - Tabs: [ Codex CLI ] [ Codex CLI (WebSocket) ] [ OpenCode ] ← first one
> - Codex auth mode: [ Compatibility ] [ API Key mode (recommended) ] ← second one
> - OS: [ macOS / Linux ] [ Windows ] ← match your computer
> - Code block: `config.toml` [ Copy ]

> **Tip**: if the dialog says "Please assign a group first", close it, click the "Group" cell on that key's row, pick an OpenAI group, then click "Use key" again.

> **Tip**: the config the site generates already contains the address, model, and key — use it first. The manual template in step 6 is only a fallback when you can't get that config.

## Part two: on your own computer

### Step 5: Install Codex (if already installed, just upgrade)

**What it does**: install the Codex CLI. Confirm Node.js first, then install Codex.

1. Open a terminal: Windows — search "PowerShell" in the Start menu; macOS — open the "Terminal" app; Linux — any terminal.
2. Confirm Node.js: run `node -v`. If it prints a version you're fine. If not, download the LTS build from nodejs.org, install it, and reopen the terminal.
3. Install or upgrade Codex:

   **Windows / macOS / Linux (npm, universal)**
   ```bash
   npm install -g @openai/codex@latest
   ```

   **macOS / Linux (official standalone installer)**
   ```bash
   curl -fsSL https://chatgpt.com/codex/install.sh | sh
   ```

   **Slow or stalled downloads in China**:
   ```bash
   npm install -g @openai/codex@latest --registry=https://registry.npmmirror.com
   ```

4. Check it installed: `codex --version` should print a version.

> **Your terminal looks roughly like this** (versions will vary)
> ```
> node -v
> v22.x.x
> npm install -g @openai/codex@latest
> ……(install output; no red ERR means success)
> codex --version
> codex-cli 0.x.x
> ```

> **Tip**: API Key mode needs a recent Codex version, so run the upgrade command even if it's already installed.

### Step 6: Write config.toml (Codex reads this on every start)

**What it does**: save the config you copied in step 4 where Codex will read it.

1. Create the folder, back up the old config, and open the file. Run the set for your OS:

   **Windows (PowerShell)**
   ```powershell
   New-Item -ItemType Directory -Force "$env:USERPROFILE\.codex" | Out-Null
   if (Test-Path "$env:USERPROFILE\.codex\config.toml") { Copy-Item "$env:USERPROFILE\.codex\config.toml" "$env:USERPROFILE\.codex\config.toml.bak" }
   notepad "$env:USERPROFILE\.codex\config.toml"
   ```

   **macOS / Linux (terminal)**
   ```bash
   mkdir -p ~/.codex
   [ -f ~/.codex/config.toml ] && cp ~/.codex/config.toml ~/.codex/config.toml.bak
   nano ~/.codex/config.toml
   ```

2. If Notepad asks to create a new file, click Yes. Paste the config from step 4, **replacing all existing content**. On Windows press `Ctrl`+`S` and close Notepad; on macOS/Linux press `Ctrl`+`O` then Enter to save, `Ctrl`+`X` to exit.
3. **Only if you chose "Compatibility mode"**: do the same to create `auth.json` with the second block of content. If you've ever logged into Codex with a ChatGPT account, `auth.json` holds that login — overwriting it logs you out. The commands above already back it up as `auth.json.bak`.

   **Windows (PowerShell)**
   ```powershell
   if (Test-Path "$env:USERPROFILE\.codex\auth.json") { Copy-Item "$env:USERPROFILE\.codex\auth.json" "$env:USERPROFILE\.codex\auth.json.bak" }
   notepad "$env:USERPROFILE\.codex\auth.json"
   ```

   **macOS / Linux (terminal)**
   ```bash
   [ -f ~/.codex/auth.json ] && cp ~/.codex/auth.json ~/.codex/auth.json.bak
   nano ~/.codex/auth.json
   ```

> **The files look roughly like this**
> ```
> C:\Users\your-name\
> └─ .codex\
>    ├─ config.toml       ← what you just pasted
>    ├─ config.toml.bak   ← old config backup (if there was one)
>    └─ auth.json         ← compatibility mode only
> ```

> **Tip**: if your old config has things you added (MCP servers, for example) and you don't want to replace the whole file, put the site's config **at the top**, then delete the duplicate keys from the old content (`model`, `model_provider`, `[model_providers.OpenAI]`, `[features]`, etc.). Duplicate keys make Codex report a config error.

> **Tip (Windows)**: after saving, press `Win`+`R`, type `%userprofile%\.codex`, and check the filename is `config.toml`, not `config.toml.txt` — Notepad loves to append `.txt`.

#### Fallback: manual template (only if you can't get the site-generated config)

**Use this only if you couldn't copy the config in step 4**. Below follows the default output of the sub2api open-source "Use key" dialog (Codex CLI tab, remote model catalog). Replace `your site address` with your real address (no `/v1` — the config adds it), `your key` with the key you created, and the model with whatever your site's dialog shows.

**Windows**: `%USERPROFILE%\.codex\config.toml`　**macOS / Linux**: `~/.codex/config.toml`

```toml
model_provider = "OpenAI"
model = "the actual model name your site shows"
review_model = "the actual model name your site shows"
web_search = "live"
disable_response_storage = true
network_access = "enabled"
windows_wsl_setup_acknowledged = true

[model_providers.OpenAI]
name = "OpenAI"
base_url = "https://your-site-address/v1"
model_catalog_url = "https://your-site-address/v1/models"
wire_api = "responses"
requires_openai_auth = false
experimental_bearer_token = "sk-your-key"
http_headers = { "x-openai-actor-authorization" = "local-image-extension" }

[features]
api_key_model_discovery = true
image_generation = true
goals = true
```

> **Compatibility mode**: change `requires_openai_auth = false` to `true`, delete the `experimental_bearer_token` and `http_headers` lines, then create a separate `auth.json` containing `{"OPENAI_API_KEY": "sk-your-key"}`.

### Step 7: Verify (a reply plus a usage record means it works)

**What it does**: confirm Codex is actually going through sub2api and spending your balance.

1. **Close the old terminal and open a new one.** If you use the Codex plugin in VS Code, it reads the same config — restart VS Code after the change.
2. Go into the project folder you want to work in and run `codex`. On first entry Codex may ask if you trust the directory — follow the prompt.
3. Ask anything, e.g. "In one sentence, introduce yourself". A normal reply means you're connected.
4. Type `/status` in Codex and press Enter to see the current model and other info.
5. Back on the sub2api site, click "Usage" in the left menu. If you see that request (time, key name, model, cost), it went through sub2api.

> **Your terminal looks roughly like this**
> ```
> codex
> › In one sentence, introduce yourself
> • I'm a coding assistant running in your terminal……
> ```

> **Tip**: if you changed the config but Codex seems unaffected, start a new session first; if that still fails, quit Codex completely and restart it.

## If something breaks, check here

Work down this list — most issues are a one-line fix:

| What you see | Common cause | What to do |
|---|---|---|
| 401, Unauthorized, invalid api key | Key copied incompletely; key disabled or expired; config not applied | Go back to step 4 and recopy the whole config; check the key is "active" on the API Keys page |
| Insufficient balance, quota | Balance is 0 or subscription expired; or this key has its own quota cap | Go back to step 2 to redeem or top up; a quota of 0 when creating a key means unlimited |
| model not found, unsupported model | This group doesn't have the model in your config | Use the model name from the site's "Use key" dialog, or ask your admin which models the group supports |
| Codex still asks you to log in with ChatGPT, or there's no request in "Usage" | Config in the wrong place; filename became `config.toml.txt`; the `model_provider` lines aren't at the top of the file | Recheck the path and filename from step 6, move the config to the top of the file, reopen the terminal |
| Config error on startup (TOML, duplicate key) | Duplicate keys between old and new config | Compare with `config.toml.bak`, delete the duplicates, or replace the whole file with the site's config |
| Can't connect, timeout | Site address wrong; network can't reach the site | If the browser opens the site's home page the network is fine; `base_url` should be "site address `/v1`"; if the API Keys page shows a separate "API endpoint", use that |
| Image generation fails in Codex | Group lacks image permission, insufficient balance, or upstream doesn't support it | Ask your admin if the group supports images; if in compatibility mode, switch to API Key mode |
| "Use key" dialog says "Please assign a group first" | This key has no group | Click the "Group" cell on that key's row and pick an OpenAI group |
| Key got posted in a chat or seen by someone | — | Immediately disable or delete it on the API Keys page, create a new one, then redo steps 4 and 6 |

## FAQ

### What is sub2api and why connect Codex to it?

sub2api is an open-source relay service that unifies several model APIs into one format, so clients like Codex that expect an official API can use it. It's written in Go, LGPL-3.0, with 47,333 GitHub stars (verified 2026-12-13). People usually connect it for a single entry point and centralized key/usage management.

### Do I need sub2api to run Codex?

No. Codex can sign in with an official account directly — this guide is only for the case where you want to go through a relay. If you don't have your own sub2api site and no admin gave you an address and invite code, official sign-in is simpler.

### Should I use API Key mode or compatibility mode?

API Key mode first — it's simpler and generates only a `config.toml`. Compatibility mode is for Codex versions too old to upgrade; it needs an extra `auth.json` and overwrites any existing ChatGPT login on the machine.

## Resources

- sub2api repo: https://github.com/Wei-Shaw/sub2api
- Codex CLI docs: https://developers.openai.com/codex/cli/
- Node.js: https://nodejs.org
- China npm mirror: https://registry.npmmirror.com

Button names, field labels, and config format follow the front-end source on sub2api's open-source repo main branch (verified 2026-12-13). Sites on different versions may word buttons slightly differently — go by what you see. Always prefer the config generated by the site's "Use key" dialog.

Stuck? Check the error table above and match your symptom. If this helped, pass it to a friend setting up Codex — and leave a comment for any error I missed so I can add it to the table.
