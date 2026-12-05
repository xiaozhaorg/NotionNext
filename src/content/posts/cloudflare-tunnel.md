---
title: 家里没公网 IP，怎么把 NAS 暴露到公网？Cloudflare Tunnel 一篇讲透
pubDatetime: "2026-07-21T00:00:00.000Z"
description: 没公网 IP、怕端口映射暴露路由器？Cloudflare Tunnel 从内网主动往外连，不用公网 IP、不开放入站端口，5 分钟把家里的 NAS、树莓派暴露到公网。
author: 小吒
tags:
  - Cloudflare
  - 教程
  - 免费工具
draft: false
sourceUrl: "https://xiaozha.org/article/cloudflare-tunnel"
ogImage: "/images/cloudflare-tunnel-real.webp"
coverAlt: "数据中心服务器机架上闪烁的网络指示灯"
enSlug: "cloudflare-tunnel"
---

家里的 NAS、树莓派、Home Assistant 想在外面访问，一看运营商没给公网 IP，卡住了。

想折腾端口映射吧，又怕把路由器端口暴露出去被人扫。

这篇讲清楚一个方案：Cloudflare Tunnel。它从你的内网主动往外连，不用公网 IP，也不用在路由器上开任何入站端口。

## 一、为什么它不用公网 IP，也不用端口映射

常规做法是让外网能"进来"找你——所以要有公网 IP，要在路由器上开个口子。

Cloudflare Tunnel 反过来：你家里的 `cloudflared` 主动连到 Cloudflare 边缘节点，建立一条加密隧道。公网用户访问你的域名时，流量顺着这条已经建好的隧道流进来。

因为是"主动往外连"，你的路由器不需要开放任何入站端口，运营商有没有公网 IP 都无所谓。

## 二、cloudflared 怎么装

三个平台各一条命令：

**Windows**——从 [GitHub Releases](https://github.com/cloudflare/cloudflared/releases) 下 `.msi`，或者用 winget：

```powershell
winget install Cloudflare.cloudflared
```

**macOS**：

```bash
brew install cloudflared
```

**Linux（Debian/Ubuntu）**：

```bash
wget -q https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared-linux-amd64.deb
```

装完验证一下：

```bash
cloudflared version
```

能打印版本号就成了。

## 三、怎么登录并建一条隧道

三步，一条命令一步：

```bash
# 1. 登录 Cloudflare 账号（会弹浏览器授权）
cloudflared tunnel login

# 2. 创建一条命名隧道，名字随便起
cloudflared tunnel create my-tunnel

# 3. 把域名指到这条隧道（自动建 CNAME）
cloudflared tunnel route dns my-tunnel tunnel.yourdomain.com
```

这条命令会自动在 Cloudflare 的 DNS 里加一条 CNAME，指向 `<UUID>.cfargotunnel.com`，不用手动去控制台填。

## 四、config.yml 怎么写

把配置文件放在 `~/.cloudflared/config.yml`：

```yaml
tunnel: my-tunnel
credentials-file: ~/.cloudflared/<UUID>.json

ingress:
  - hostname: tunnel.yourdomain.com
    service: http://localhost:8080
  - service: http_status:404
```

`ingress` 是从上往下匹配的：第一条把 `tunnel.yourdomain.com` 的流量转到你本机的 8080 端口；最后一条 `http_status:404` 是兜底，其他域名一律返回 404。

一个隧道想挂多个服务，就多加几条 `hostname` + `service`。

## 五、怎么让它开机自己跑

手动 `cloudflared tunnel run my-tunnel` 能跑，但重启就没了。装成服务一劳永逸：

```bash
# Linux（systemd）
sudo cloudflared service install

# Windows（管理员 PowerShell）
cloudflared service install
```

## 六、它适合哪些场景

- NAS 远程访问（群晖、威联通）
- 树莓派上跑的各种服务
- Home Assistant 智能家居
- 游戏服务器
- 开发中的本地服务，临时给人看

## 七、动手前，这几个点先想清楚

优点：

- 不用公网 IP、不用端口映射，路由器一个口都不开
- 免费，Cloudflare 边缘还自带 HTTPS
- 一条隧道能挂多个服务

局限：

- 得有一个自己的域名，且托管在 Cloudflare
- 流量绕道 Cloudflare 边缘，国内访问速度看线路质量
- 免费版有流量和并发限制，重度用要看条款

## 资源汇总

- cloudflared 下载：https://github.com/cloudflare/cloudflared/releases
- Cloudflare Tunnel 官方文档：https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/
