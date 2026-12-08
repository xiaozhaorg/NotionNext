---
title: "Which OpenCode Plugins Should You Install? 7 I Actually Keep Around"
pubDatetime: "2026-12-08T06:00:00.000Z"
description: "You've been using OpenCode for a while and hit the usual snags: sessions stall and don't resume, context balloons and burns tokens, there's no token-speed readout, and you lose track of your sessions. There are plugins for all of it. Here are 7 I keep installed: auto-resume, obsolete tool-output pruning, editable memory blocks, a session sidebar, a TPS meter, persistent SSH, and lazy-senior-dev mode. Each has its npm package name, real description, and use case, checked against the npm registry on 2026-12-08."
author: "Xiaozha"
tags: ["Tool", "AI", "Productivity"]
draft: false
ogImage: "/images/opencode-plugins-en-real.webp"
coverAlt: "OpenCode terminal with a plugin list showing what seven plugins do"
zhSlug: "opencode-plugins"
---

After a while with OpenCode, the same annoyances show up.

A session stalls and you have to go back and restart it by hand. Context keeps growing, burning tokens with no obvious way to stop it. You want to see tokens per second and there's nowhere to look. With several sessions open, you can't keep track of which is which. Editing code over SSH means reconnecting every time.

There are plugins for all of it — but plugins have their own trap: install too many you don't need and you slow down startup and eat context for nothing.

Here are the 7 I keep. **Package names, versions, and official descriptions were each verified against the npm registry** (checked 2026-12-08) — check again yourself before installing.

## One Command to Install

```
opencode plugin add <package>
```

## Seven Plugins, Pick by Your Pain

**1. Auto-resume stalled sessions — `opencode-auto-resume`** v1.2.13

Official description: automatically resumes stalled LLM sessions. When a session stalls or dies, it picks back up on its own. The most useful one here for long-running tasks.

**2. Trim context — `@tarquinen/opencode-dcp`** v3.2.2

Official description: optimizes token usage by pruning obsolete tool outputs. Old tool outputs get pruned so context doesn't grow without bound. The longer the task and the more tool calls, the more it saves.

**3. Editable memory blocks — `opencode-agent-memory`** v0.3.1

Official description: Letta-style editable memory blocks for OpenCode. Gives the agent a memory layer you can edit directly, instead of re-explaining your project every new session. Good for repos with stable conventions.

**4. Session sidebar — `opencode-sessions-sidebar`** v0.2.0

Official description: OpenCode TUI plugin displaying active sessions list in the sidebar. Active sessions listed in the TUI sidebar, so you don't have to remember session numbers when working in parallel.

**5. Token speed meter — `opencode-tps-meter`** v0.4.2

Official description: Live tokens-per-second meter for OpenCode (v1 and v2). A live tokens-per-second readout. Useful for spotting a model that's dragging its feet or comparing endpoints.

**6. SSH sessions — `opencode-plugin-ssh`** v0.3.0

Official description: Persistent interactive SSH sessions, profiles, remote SFTP/SCP transfers. Persistent sessions, saved profiles, and remote file transfers — no reconnecting every time you edit code on a server.

**7. Lazy mode — `@dietrichgebert/ponytail`** v5.3.3

Official description: Lazy senior dev mode for AI agents. The best code is the code you never wrote. The idea is to make the agent write less and reuse more. The name is cheeky; the principle isn't.

## Why Not Install All Seven

These seven solve seven different problems. You probably don't have all of them.

- ✅ **Short tasks only:** start with 1 and 5 — resume and speed, that's enough
- ✅ **Context keeps blowing up:** add 2 to prune old tool output
- ✅ **Parallel sessions:** add 4 for the sidebar
- ✅ **Editing on a server:** add 6
- ✅ **Stable project conventions:** add 3
- ✅ **Want less code written:** add 7

Add one at a time based on the pain you actually feel — that way, when something breaks, you know which plugin did it. **Installing all seven at once** is the slowest way to debug a problem.

## Known Limits

- These are community plugins, **versions change**, and APIs may move with the OpenCode main program. Run `npm view <package>` yourself to check the latest.
- They aren't built-in features. If one breaks, check its own repo before filing against OpenCode core.
- Context-pruning plugins change what the agent can see. Behaviour shifts are expected — if answers start going sideways, check whether pruning went too far first.

## Resources

- OpenCode: https://opencode.ai/
- Plugin docs: https://opencode.ai/docs/plugins/
- npm search: https://www.npmjs.com/

Versions and descriptions from the npm registry, checked 2026-12-08. If a plugin misbehaves, open an Issue on its own repo — don't just put up with it.
