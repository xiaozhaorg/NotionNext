---
title: 服务器半夜挂了你却早上才发现？用 Gotify 把告警推到手机
pubDatetime: "2026-12-20T12:00:00.000Z"
description: "Gotify 是一个能自己搭建的消息推送服务，几行命令装好，脚本里一条 curl 就能把告警推到手机。这篇按官方 README 和 API 文档讲清它是什么、怎么部署、怎么发第一条消息，以及 iOS 端怎么办。"
author: 小吒
tags:
  - 工具
  - 开源
  - 推送
draft: false
ogImage: "/images/gotify-self-hosted-push-real.webp"
coverAlt: "自建消息推送服务界面示意图，展示服务器告警消息推送到手机"
enSlug: "gotify-self-hosted-push"
---

服务器半夜崩了，你第二天早上才看到？
脚本跑失败了，日志里躺着一行红字，没人知道？
想搞个告警推送，微信机器人配置一堆，钉钉还要建群加 key，Telegram 又得翻墙？

如果你也遇到过这些，这篇一次讲透。用 **Gotify** 自己搭一个推送服务，装好之后脚本里一行命令就能把消息推到手机，不依赖任何第三方平台。

整条链路就四步：**装服务端 → 建应用拿 token → 脚本里发一条消息 → 手机装 App 收**。前两步在服务器上做，后两步在自己电脑和手机上做。下面按顺序来。

## Gotify 是什么

一句话：**一个能自己托管的消息推送服务，用 REST API 发消息，用 WebSocket 实时收到。**

项目在 GitHub 的 `gotify/server`，官方定位就是"一个简单到只用收发消息的服务"，并且明确要求能自托管。截至 2026-12-20 是 16,576 星、925 fork，Go 写的，MIT 协议，最近一次提交 2026-12-19——还在持续维护。[仓库地址](https://github.com/gotify/server)

它由几块拼起来：

- **服务端**：核心，负责收消息、存消息、管用户和设备
- **Web 界面**：装好直接带一个网页版，能看消息、建应用、建设备
- **命令行工具**：`gotify/cli`，在终端里发消息
- **Android App**：官方客户端，Google Play 和 F-Droid 都能装

和微信机器人、钉钉机器人比，它的差别在于数据全在自己服务器上，不经过第三方，也没有条数限制。缺点是得自己有台服务器。

## 它能干什么

官方 README 列的能力不多，但都是干实事的：

- ✅ **REST API 发消息**：任何能发 HTTP 请求的东西都能推——shell 脚本、Python、定时任务、监控工具
- ✅ **WebSocket 实时收**：消息到了立刻推，不用刷新
- ✅ **管用户、客户端、应用**：谁能发、谁能收，分开管
- ✅ **插件**：支持扩展
- ✅ **自带 Web UI**：装完就能用，不用另搭前端
- ✅ **多端客户端**：Android App + CLI + 网页版

对家里有 NAS、跑着几个脚本、或者管着服务器的场景，它解决的就是"让程序主动告诉我一声"这一件事。

## 第一步：装服务端

挑两种常用方式，命令来自[官方文档](https://gotify.net/docs/install)，核对 2026-12-20。

**Docker**（默认监听 80 端口）：

```bash
docker run -p 80:80 -v /var/gotify/data:/app/data gotify/server
```

`gotify/server` 和 `ghcr.io/gotify/server` 是同一个镜像的两个源，都是多架构（amd64 / i386 / arm64 / armv7 / riscv64），树莓派也能跑。`/app/data` 里放数据库、应用图片和证书，**记得把这个目录纳入备份**。

要改时区（比如国内）加一个 `TZ` 变量：

```bash
docker run -p 80:80 -e TZ="Asia/Shanghai" -v /var/gotify/data:/app/data gotify/server
```

**Docker Compose**（顺手把默认管理员密码设了，省得现查）：

```yaml
---
services:
  gotify:
    image: gotify/server
    ports:
      - 8080:80
    environment:
      GOTIFY_DEFAULTUSER_PASS: 'admin'
    volumes:
      - './gotify_data:/app/data'
```

不想用 Docker，官方也提供各平台的二进制（Linux / Windows / ARM / RISC-V 都有），从 [Releases 页](https://github.com/gotify/server/releases) 下载解压就能跑，默认同样监听 80 端口。

装完访问 `http://你的IP`（Compose 示例是 `http://你的IP:8080`），用 `admin` / 你设的密码登录。

## 第二步：建应用，拿 token

登录后，在 Web 界面里找到 **Applications（应用）**，新建一个，比如叫"服务器告警"。建完会给你一串 **app token**——这就是发消息的钥匙，复制存好。

这里要分清 Gotify 的两种 token，官方文档写得很明确：

| token 类型 | 谁能用 | 干什么 |
|---|---|---|
| **app token** | 发消息的（脚本、CLI、监控程序） | 往 Gotify 推消息 |
| **client token** | 收消息的（Android App、网页） | 拉消息、建 token、删消息 |

简单记：**脚本发消息用 app token，手机收消息用 client token**。这篇发告警只用前者。

## 第三步：发第一条消息

接口是 `POST /message`，token 放在 `X-Gotify-Key` 请求头里（也可以放 `token` 查询参数）。消息体只有 `message` 必填，`title`、`priority` 可选。来自[官方 API 规范](https://gotify.net/api-docs)（核对 2026-12-20）：

```bash
curl -X POST "https://gotify.example.com/message" \
  -H "X-Gotify-Key: 你的APP_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"备份完成","message":"数据库已成功备份","priority":5}'
```

把域名和 token 换成你自己的，回车——手机 App 那边就会弹一条。

几个字段说清楚：

- `message`：正文，**必填**，支持 Markdown（不含 HTML）
- `title`：标题，可选
- `priority`：优先级，整数，可选。**不填就用这个应用的默认优先级**（默认是 0），客户端会按优先级决定怎么提醒你

到这一步，告警链路其实已经通了。剩下的就是把它塞进你的脚本里——比如备份脚本结尾加一行 curl，失败分支改成发一条高优先级的消息。

## 第四步：手机装 App 收消息

Android 直接装官方客户端：[Google Play](https://play.google.com/store/apps/details?id=com.github.gotify) 或 [F-Droid](https://f-droid.org/packages/com.github.gotify/)。打开后填服务器地址，用 Web 界面里生成的 **client token** 登录就能收消息。

iPhone 用户注意：官方目前只有 Android 客户端，iOS 没有官方 App。常见的做法是 iOS 端另配一个 Bark（同样是自建推送），和 Gotify 组成双端方案——这个后面单独写。

## 几个要注意的地方

1. **别把服务器裸奔在公网**。Gotify 本身带登录鉴权，但公开访问建议套一层反向代理 + HTTPS。用 Nginx 反代时记得开启 WebSocket 支持（`Upgrade` / `Connection` 头），否则收不到实时消息。
2. **token 当密码看**。app token 泄露了，别人就能往你手机狂发消息。别写进公开仓库的代码里，用环境变量传。
3. **数据目录要备份**。前面说过，`/app/data` 里是 SQLite 数据库，容器删了数据就没了。
4. **MIT 协议**，随便用，商用也没限制。

## 资源汇总

- Gotify 官网：https://gotify.net
- 官方文档：https://gotify.net/docs
- 安装文档：https://gotify.net/docs/install
- API 文档：https://gotify.net/api-docs
- GitHub 仓库：https://github.com/gotify/server
- 命令行工具：https://github.com/gotify/cli
- Android 客户端：https://github.com/gotify/android
- Docker Hub：https://hub.docker.com/r/gotify/server

## 常见问题

### Gotify 和微信/钉钉机器人比，好在哪？

数据在自己在服务器上，不经过第三方，没有条数限制，也不依赖任何平台的账号体系。代价是你得自己有台服务器、自己维护。

### 一定要有公网 IP 吗？

不一定。有公网 IP 直接映射端口最简单；没有的话套 Cloudflare Tunnel、Tailscale 这类内网穿透也能用，手机照样能连上收消息。

### 一条消息最多能发多长？

官方 API 规范里没有对 `message` 长度写死上限，实际取决于你的部署和客户端。日常告警够用，别拿它当日志管道往里灌。

### 支持 Apple 设备吗？

官方目前只有 Android App（Google Play / F-Droid）和 Web 界面。iOS 用户通常搭配 Bark 之类的自建推送服务一起用。

---

服务器、脚本、定时任务想主动告诉你一声，用 Gotify 装一个自己的推送服务，一条 curl 直达手机。觉得有用点个赞，评论区说说你最想用它盯哪件事。
