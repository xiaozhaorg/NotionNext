---
title: iPhone 收不到自建推送？用 Bark 把告警送进 iOS，和 Gotify 组双端
pubDatetime: "2026-12-20T13:00:00.000Z"
description: "Gotify 的官方客户端只有 Android，iPhone 怎么办？这篇用 Bark 补上 iOS 这一端：装 App、自建 bark-server、脚本里一条 POST 请求，把服务器告警推到 iPhone。按官方文档核实，含加密推送与常见坑。"
author: 小吒
tags:
  - 工具
  - 开源
  - 推送
draft: false
ogImage: "/images/bark-ios-self-hosted-push-real.webp"
coverAlt: "iOS 自建消息推送示意图，展示服务器告警推送到 iPhone 通知栏"
enSlug: "bark-ios-self-hosted-push"
---

上一篇写了 Gotify，评论区估计有一半人是 iPhone 用户，看完发现——官方客户端只有 Android。
脚本告警发出来了，安卓那边弹得欢，iPhone 安安静静。
想找个 iOS 能用的，又不想把消息交给第三方服务器？

这篇补上另一半。用 **Bark** 把告警送进 iPhone，同样能自己搭服务器，脚本里一条请求就推过去。和 Gotify 一起，安卓、iOS 双端就齐了。

整条链路四步：**App 装好拿 key → 自建服务器 → App 连到自己的服务器 → 脚本发消息**。前两步一个在手机、一个在服务器，后两步把两边接起来再发一条。

## Bark 是什么

一句话：**一个 iOS 推送 App，配一个能自己搭的服务器，用一条 URL 或一次 POST 就把通知推到 iPhone。**

客户端在 GitHub 的 `Finb/Bark`，服务端在 `Finb/bark-server`，是两个仓库。截至 2026-12-20：App 端 9,795 星、Swift 写的；服务端 3,763 星、Go 写的，都是 MIT 协议，最近提交都在 2026-12-17。[客户端仓库](https://github.com/Finb/Bark) · [服务端仓库](https://github.com/Finb/bark-server)

它走 APNs（苹果官方推送通道），所以不耗电、不用 App 常驻后台。支持的能力比一般推送工具全：

- ✅ 通知分组、自定义图标、自定义铃声
- ✅ 时效性通知（专注模式下也能显示）
- ✅ 关键警报（critical，忽略静音和勿扰）
- ✅ 点击通知跳转指定 URL
- ✅ 加密推送（消息端到端，服务器看不到明文）
- ✅ 自建服务器，数据自己掌握

和 Gotify 的分工：**Gotify 是服务端 + 全平台客户端（主推 Android），Bark 是 iOS 专用客户端 + 独立服务端**。iPhone 用户用 Bark，安卓用户用 Gotify，脚本两边各发一条就行。

## 第一步：装 App，拿 key

App Store 搜 Bark，或直接打开[下载页](https://apps.apple.com/app/bark-custom-notifications/id1403753865)（应用名 `Bark - Custom Notifications`）。

装好后打开，首页会显示一条测试 URL，长这样：

```
https://api.day.app/你的key/测试内容
```

中间那串 `你的key` 就是设备 key，相当于这台手机的推送地址。先复制存好。

官方默认服务器是 `api.day.app`，直接用它能推送，但消息经过作者的服务器。要完全自己掌握，就往下自建。

## 第二步：自建 bark-server

命令来自[官方服务端 README](https://github.com/Finb/bark-server)，核对 2026-12-20。

**Docker**（默认 8080 端口）：

```bash
docker run -dt --name bark -p 8080:8080 -v `pwd`/bark-data:/data finab/bark-server
```

也能用 GHCR 的镜像：

```bash
docker run -dt --name bark -p 8080:8080 -v `pwd`/bark-data:/data ghcr.io/finb/bark-server
```

`/data` 是数据目录，记得纳入备份。

**Docker Compose**：

```bash
mkdir bark-server && cd bark-server
curl -sL https://github.com/Finb/bark-server/raw/master/deploy/docker-compose.yaml > docker-compose.yaml
docker compose up -d
```

**二进制**（不想装 Docker）：从 [Releases](https://github.com/Finb/bark-server/releases) 下载对应平台，然后：

```bash
chmod +x bark-server
./bark-server --addr 0.0.0.0:8080 --data ./bark-data
```

装完测一下，返回 `pong` 就通了：

```bash
curl http://127.0.0.1:8080/ping
```

## 第三步：把 App 连到自己的服务器

打开 Bark App，进入服务器设置（新建服务器），填你自己的地址，比如 `https://bark.你的域名.com`。保存后，App 会给这台设备重新生成一条指向你自己服务器的 URL——用这条 URL 里的 key 发消息，才会走你的服务器。

公网访问建议套反向代理 + HTTPS，别裸奔。Bark 服务端本身不带鉴权，谁拿到地址都能往你手机推消息，所以域名别公开传播。

## 第四步：发第一条消息

有两种姿势，看你习惯哪种。

**最省事：直接请求 URL**（来自[官方客户端 README](https://github.com/Finb/Bark)，核对 2026-12-20）：

```
https://bark.你的域名.com/你的key/消息正文
https://bark.你的域名.com/你的key/标题/消息正文
https://bark.你的域名.com/你的key/标题/副标题/消息正文
```

浏览器打开、curl 请求、脚本里拼字符串都行，GET 或 POST 都可以。

**更规范：V2 的 POST 接口**（来自[官方 API_V2 文档](https://github.com/Finb/bark-server/blob/master/docs/API_V2.md)，核对 2026-12-20）：

```bash
curl -X POST "http://127.0.0.1:8080/push" \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d '{
    "body": "数据库备份完成",
    "device_key": "你的设备key",
    "title": "服务器告警",
    "group": "运维",
    "sound": "minuet"
  }'
```

必填只有 `body` 和 `device_key`，其余可选。常用的几个：

- `title` / `subtitle`：标题、副标题
- `group`：通知分组，按组查看
- `sound`：铃声，取值见[官方 Sounds 目录](https://github.com/Finb/Bark/tree/master/Sounds)
- `level`：`active`（默认亮屏）、`timeSensitive`（专注模式下也显示）、`passive`（只进通知列表不亮屏）、`critical`（关键警报，忽略静音和勿扰）
- `url`：点击通知跳转的链接
- `ciphertext`：加密推送的密文

想让告警更"炸"，用 `level: critical`；不想半夜被吵醒，用 `passive`。

## 加密推送

Bark 支持端到端加密，开了之后服务器只看得到密文，明文只有你的手机能解。做法是 App 里配置加密密钥，发送端用同一把密钥对消息加密后放进 `ciphertext` 字段。具体密钥生成和加密流程见[官方文档站](https://bark.day.app/#/en-us/)——这块官方没有在 README 里给出可直接复制的完整命令，我就不凭空写，按文档走。

## 几个要注意的地方

1. **服务端没有鉴权**。地址 + key 就是全部凭证，泄露了别人就能推消息。域名别公开、key 别进公开仓库。
2. **连错服务器会收不到**。App 里的 key 必须指向你自建的服务器；拿官方 `api.day.app` 的 key 往自己的服务器发，是收不到的。
3. **关键警报是系统级权限**。iOS 的 critical alert 需要在系统设置里单独授权 Bark，没授权的话 `level: critical` 不生效。
4. **数据目录要备份**，`/data` 里存着设备信息。
5. **MIT 协议**，随便用。

## 资源汇总

- Bark 官网文档：https://bark.day.app
- App Store 下载：https://apps.apple.com/app/bark-custom-notifications/id1403753865
- 客户端仓库：https://github.com/Finb/Bark
- 服务端仓库：https://github.com/Finb/bark-server
- API V2 文档：https://github.com/Finb/bark-server/blob/master/docs/API_V2.md
- Docker 镜像：https://hub.docker.com/r/finab/bark-server
- 官方 Sounds 目录：https://github.com/Finb/Bark/tree/master/Sounds
- 浏览器扩展 bark-sender：https://github.com/ij369/bark-sender
- 命令行工具 bark-cli：https://github.com/JasonkayZK/bark-cli

## 常见问题

### Bark 和 Gotify 要装两个吗？

不用都装服务端，但客户端得分开：iPhone 用 Bark，Android 用 Gotify。服务端各搭各的，脚本里两边各发一条。如果你只有 iPhone，装 Bark 一个就够了。

### 一定要自建服务器吗？

不一定。官方默认服务器 `api.day.app` 开箱即用，但消息经过第三方。追求隐私或不想依赖别人，就自建 `bark-server`。

### 免费吗？

App 免费下载，服务端开源免费（MIT）。
自建的话服务器成本自己出；用官方服务器，官方 README 没写发送条数限制。

### Android 能用吗？

Bark 是 iOS 专用。Android 用上一篇的 Gotify，或者用 Bark 的第三方安卓客户端（非官方，自己掂量）。

---

iPhone 终于能收到自己的服务器告警了。用 Bark 补上 iOS 这一端，和 Gotify 组双端，脚本一条请求直达通知栏。觉得有用点个赞，评论区说说你还在用哪些推送方案。
