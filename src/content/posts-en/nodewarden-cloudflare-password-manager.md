---
title: Self-Host a Password Manager Without a Server? NodeWarden Puts Bitwarden on Cloudflare
pubDatetime: "2026-12-20T21:00:00.000Z"
description: "NodeWarden is a Bitwarden-compatible server running on Cloudflare Workers, with TOTP, PWA offline, passkeys, multi-user support and cloud backups, free within the free tier. This post covers how it differs from Vaultwarden, how to deploy it, the feature gaps, and what to watch, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - password-manager
draft: false
ogImage: "/images/nodewarden-cloudflare-password-manager-en-real.webp"
coverAlt: "Cloudflare self-hosted password manager with vault synced across clients"
zhSlug: "nodewarden-cloudflare-password-manager"
---

Official cloud password manager, and your data sits on someone else's infrastructure — uncomfortable.
Self-host Vaultwarden, but that means an always-on server, a reverse proxy, and domain filing.
You also want TOTP, offline access, multi-device sync, and free — a hard combination?

This one's for you. With **NodeWarden**, a Bitwarden-compatible server running on Cloudflare Workers — no server, free within the free tier, and the official Bitwarden clients connect directly.

The whole path: **fork the repo → deploy on Cloudflare → set JWT_SECRET → open the URL and sign up → connect with a Bitwarden client.**

## What is NodeWarden

In one line: **a Bitwarden-compatible password server on Cloudflare Workers — no server, free within the free tier.**

The project is `shuaiplus/nodewarden` on GitHub. As of 2026-12-20 it has 4,638 stars, is written in TypeScript, licensed LGPL-3.0, and its latest commit was 2026-12-13. [Repository](https://github.com/shuaiplus/nodewarden)

Disclaimer (from the docs): for learning and discussion only; back up your vault regularly; not affiliated with Bitwarden — don't report NodeWarden issues to the Bitwarden team.

## How it differs from Vaultwarden

This site has covered Vaultwarden (bitwarden-self-host). The distinction:

- **Vaultwarden**: a Rust Bitwarden-compatible server that runs on an always-on server / NAS you maintain
- **NodeWarden**: a TypeScript one that runs on Cloudflare Workers serverless — no server, no ops

Both are Bitwarden-compatible servers. The core difference is **deployment shape**: one has a server, one doesn't. Feature-by-feature there are gaps, below.

## Feature comparison (official data)

From the official README (checked 2026-12-20):

| Feature | Bitwarden Free | NodeWarden |
|---|---|---|
| Web vault | ✅ | ✅ Original Web Vault UI |
| TOTP | ❌ | ✅ incl. `steam://` |
| PWA / offline | ❌ | ✅ Installable, offline |
| Passkey login | ✅ | ✅ passwordless |
| API keys | ✅ | ✅ CLI keys, rotatable |
| Login 2FA | ✅ | ✅ TOTP, YubiKey, Passkey |
| 2FA recovery codes | ✅ | ✅ |
| Realtime push sync | ✅ | ✅ all devices |
| Attachments / Send | ✅ | ✅ R2 or KV |
| Import / export | ✅ | ✅ JSON / CSV / ZIP |
| Cloud backup center | ❌ | ✅ scheduled WebDAV / S3 incrementals |
| Device management | ✅ | ✅ remove devices, trust controls |
| Login requests | ✅ | ✅ cross-device approval |
| Multi-user | ✅ | ✅ invite-code registration |
| Organizations / collections / roles | ✅ | ❌ not implemented |
| SSO / SCIM / directory | ✅ | ❌ not implemented |

Note the last two: **organizations/collections/roles and SSO/SCIM aren't implemented**. Fine for personal and family use; not enough for enterprise.

Tested clients: Windows desktop, mobile, browser extension, and Linux desktop are all ✅; macOS desktop isn't fully verified.

## How to deploy

The graphical route is recommended. Steps from the [README](https://github.com/shuaiplus/nodewarden), checked 2026-12-20.

**Graphical deployment**:

1. Fork the repo — and **rename it** (e.g. `2233warden`) and change the description; the docs say forks too similar to upstream can trigger Cloudflare authorization/sync issues
2. Open [Cloudflare Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create)
3. Choose **Continue with GitHub** and select your fork
4. Build command `npm run build`, deploy command `npm run deploy` (KV mode: `npm run deploy:kv`)
5. Open the generated Workers URL when done

**Key config**:

- **`JWT_SECRET`**: add it under Workers → Settings → Variables and Secrets as a **Secret** (not a Build variable), at least 32 random characters. Wrong placement causes a persistent "missing JWT_SECRET" error.
- **Default Workers hostname may be unreachable on some networks**: bind a custom domain in Workers settings.
- **`HIDE_WEB_VAULT=1`**: set this text variable to hide the web vault and keep only the client APIs.

**CLI deployment**:

```bash
git clone https://github.com/shuaiplus/NodeWarden.git
cd NodeWarden
npm install
npx wrangler login
npm run deploy        # default R2 mode
# npm run deploy:kv   # KV mode
```

## R2 or KV

Official comparison:

| Storage | Card required | Max attachment | Free tier |
|---|---|---|---|
| R2 | Yes | 100 MB (soft, adjustable) | 10GB |
| KV | No | 25 MiB (Cloudflare limit) | 1GB |

Have a card? R2 gives bigger attachments and more space. No card? KV, with a 25MiB file cap.

## A few things to watch

1. **Deleting the Worker doesn't delete data.** After redeploying, the invite code is still required because D1 and KV data persists. To start fresh, delete the D1 database and KV namespace too.
2. **Store JWT_SECRET as a Secret**, not a plaintext variable, and never commit it.
3. **Learning-purpose only + back up regularly**, per the official disclaimer. Back up the vault.
4. **LGPL-3.0 license.**
5. **No orgs/SSO.** Not for enterprise scenarios.

## Resources

- GitHub repo: https://github.com/shuaiplus/nodewarden
- Docs wiki: https://github.com/shuaiplus/nodewarden-wiki
- Cloudflare Workers dashboard: https://dash.cloudflare.com/?to=/:account/workers-and-pages/create
- Bitwarden: https://bitwarden.com/
- Vaultwarden repo: https://github.com/dani-garcia/vaultwarden

## FAQ

### Is NodeWarden secure?

It's a Bitwarden-compatible server; security depends on your deployment: a random JWT_SECRET, a custom domain, and regular backups. The docs say it's for learning and discussion — for important vaults, use the official clients with 2FA.

### Do official Bitwarden clients work?

Yes. Windows desktop, mobile, browser extension, and Linux desktop are tested; macOS desktop isn't fully verified.

### NodeWarden or Vaultwarden?

Have a server/NAS and want full features (orgs, SSO complete)? Vaultwarden. No server and want zero ops at zero cost? NodeWarden. Note NodeWarden lacks organizations/collections/roles and SSO/SCIM.

### Is it free?

Open-source and free (LGPL-3.0). Free within Cloudflare's free tier. R2 requires a card but costs nothing at that level.

---

Want a self-hosted password manager without a server? Put NodeWarden on Cloudflare — free, with TOTP and offline sync. Found it useful? Tell me how you manage passwords in the comments.
