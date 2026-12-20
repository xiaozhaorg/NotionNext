---
title: Paid for Several Cloud Drives, Still Hunting Files One by One? Unify Them With OpenList
pubDatetime: "2026-12-20T11:00:00.000Z"
description: "OpenList is a community fork of AList that brings 45 cloud drives and storage services into one page, with online preview, WebDAV, offline downloads and multi-threaded acceleration. This post covers what it is, how it relates to AList, how to deploy it, and the current version's gotchas, all from the official README and docs."
author: 小吒
tags:
  - tool
  - open-source
  - cloud-drive
draft: false
ogImage: "/images/openlist-multi-drive-hub-en-real.webp"
coverAlt: "Multi-cloud-drive hub interface illustration with unified file list and multiple drive sources"
zhSlug: "openlist-multi-drive-hub"
---

Aliyun Drive, Baidu Netdisk, OneDrive, Quark — sound familiar? You've paid for several memberships, yet your files are still scattered everywhere. To find one show, you first have to remember which drive you put it on, then open each app and dig around.

There was a popular fix for this: AList, which aggregated all your drives into one page. But in 2025 the original project went through a trust crisis — code ownership and commercialization direction left people uneasy, and many started looking for an alternative.

Enter **OpenList**, a community fork that came out of that crisis. I went through its official README and docs to check its capabilities, deployment, and current version's gotchas. Here's whether it's worth adopting now.

## What is OpenList

In one line: **it brings 45 cloud drives and storage services into a single file list, where you can browse, preview, and download.**

The project is `OpenListTeam/OpenList` on GitHub, maintained by a community team separate from the original AList author. Its official positioning is "community-driven, long-term governance, defending open source against trust-based attacks." As of 2026-12-20 it has 26,301 stars and 2,561 forks, is licensed AGPL-3.0, written in Go, and its latest commit was 2026-12-20 — very active. [Repository](https://github.com/OpenListTeam/OpenList)

Its relationship to AList: after the original `AlistGo/alist` trust crisis in 2025, the community started this fork. The README specifically thanks original author Xhofe and all contributors. So it's not a from-scratch rewrite — it carries the original project forward, with broadly matching features and community-based governance.

## Which drives it supports

The official README lists 45 storage drivers (checked 2026-12-20), covering major services at home and abroad:

- **Chinese cloud drives**: Aliyun Drive, Baidu Netdisk, Quark, UC, Xunlei, 123pan, 189cloud, 139yun, 115, Lanzou, WeChat files, DingTalk Docs, Doubao and more
- **International drives**: OneDrive / SharePoint (Global, CN, DE, US), Google Drive, Google Photos, Dropbox, Mega, MediaFire, Proton Drive, Yandex Disk, Terabox and more
- **Generic protocols**: local storage, FTP / SFTP, SMB, WebDAV, S3, Azure Blob, Aliyun OSS, UPYUN, Cloudreve
- **Others**: GitHub, Teambition, CNB, Teldrive and more

The full list is in the [README's Features section](https://github.com/OpenListTeam/OpenList#features). Note: drives are connected through official SDKs/APIs — no cracking or scraping. The disclaimer states it only performs HTTP 302 redirects and traffic forwarding, and never touches user data.

## What it actually does

More than just listing files. The official feature set is fairly complete:

- **Online preview**: PDF, Markdown, code, plain text, image gallery mode, audio/video (with subtitles and lyrics), Office documents (docx/pptx/xlsx), README rendering
- **Download acceleration**: multi-threaded acceleration for single-thread downloads/streaming; offline downloads (aria2); file/folder package downloads
- **File management**: web upload (can be opened to visitors), delete, mkdir, rename, move, copy; copy files directly between two storages
- **Sharing and access**: direct file links, permalink copy, password protection and route authentication, dark mode, i18n
- **Flexible deployment**: Docker, one-click script, manual binary, Cloudflare Workers proxy, WebDAV mounting

If you run a NAS or hold several cloud-drive memberships, it solves one thing — a unified entry point. No more guessing which drive holds which file.

## How to deploy

The official docs give several options. Here are the common ones (commands from the official docs, checked 2026-12-20).

**Docker** (default port 5244):

```bash
docker run -d --restart=unless-stopped -v /etc/openlist:/opt/openlist/data -p 5244:5244 -e PUID=0 -e PGID=0 -e UMASK=022 --name="openlist" openlistteam/openlist:latest
```

**One-click script on Linux** (amd64/arm64 only):

```bash
curl -fsSL "https://docs.openlist.team/v3.sh" -o v3.sh && bash v3.sh
```

Then open `http://YOUR_IP:5244`. Check admin credentials via command (the command differs by version — see gotchas below).

Full install docs (Docker Compose, manual deploy, 1Panel, reverse proxy) are at the [official docs site](https://doc.oplist.org/guide/installation); the Chinese mirror is [doc.oplist.org.cn](https://doc.oplist.org.cn).

## Current version gotchas

These are flagged in the official docs themselves — worth knowing before you start:

1. **The official Docker image isn't formally released yet.** The docs literally say "the official OpenList Docker image has not been released" and the `latest` tag is "not online yet." The `latest` command above is as given in the docs; whether it actually pulls depends on the current state of [Docker Hub tags](https://hub.docker.com/r/openlistteam/openlist/tags).
2. **Admin password retrieval differs by version.** Below v3.25.0: `docker exec -it openlist ./openlist admin`. At v3.25.0+, passwords are stored as hashes and can't be reversed — you can only `admin random` to generate one or `admin set PASSWORD` to set it manually.
3. **AGPL-3.0 license.** Fine for personal and home use — AGPL requires you to open-source derivative code when offering a network service to the public. Use it at home without worry; don't ship it as a closed-source commercial service.
4. **Connecting drives carries account risk.** The disclaimer plainly states that account bans and download throttling are the user's responsibility. It aggregates official APIs, but platforms differ in their attitude toward third-party clients — weigh that yourself.

## Resources

- OpenList docs: https://doc.oplist.org
- Chinese docs mirror: https://doc.oplist.org.cn
- GitHub repo: https://github.com/OpenListTeam/OpenList
- Docker Hub: https://hub.docker.com/r/openlistteam/openlist/tags
- Online demo: https://demo.oplist.org (CN: https://demo.oplist.org.cn)
- Community discussions: https://github.com/OpenListTeam/OpenList/discussions
- Original project AList: https://github.com/AlistGo/alist

## FAQ

### What's the difference between OpenList and AList?

OpenList is a community fork that emerged from AList's 2025 trust crisis. Features broadly match; the difference is governance — community-led, with transparent code and decision-making. It builds on and credits the original project rather than being an independent rewrite.

### Is OpenList free?

Yes, and open-source (AGPL-3.0). The official statement says docs and API services rely on Cloudflare's charitable resources, with no paid plans or commercial deployments at present — existing features cost nothing.

### Will connecting my drives get my account banned?

The project uses each platform's official SDKs/APIs and only performs redirects and forwarding — no cracking or scraping. But platforms differ in their policies toward third-party clients, and the risk of bans or throttling is the user's responsibility, as the official disclaimer makes clear.

---

Still hopping between drives to find a file? Put OpenList in front of 45 storage services and get one unified entry point. Found it useful? Tell me which drive you'd connect first in the comments.
