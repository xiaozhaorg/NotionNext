---
title: "Tailscale 显示已连接，却访问不了家里的设备？问题多半出在这一步"
pubDatetime: "2026-12-06T00:00:00.000Z"
description: "Tailscale 连上了，节点列表里也亮着绿灯，可就是 ping 不通家里的 NAS、打印机、摄像头。这篇一次讲透：为什么连上了却进不了局域网，以及三种把局域网设备接进来的办法，照着做就能通。"
author: 小吒
tags:
  - Tailscale
  - 教程
  - 自托管
draft: false
ogImage: "/images/tailscale-connected-cant-reach-lan-real.webp"
coverAlt: "两台设备已连成虚拟网络，但中间隔着一堵墙，墙后是局域网的 NAS 和打印机"
enSlug: "tailscale-connected-cant-reach-lan"
---

"Tailscale 明明显示已连接，怎么还是进不去家里的 NAS？"

节点列表里那台机器亮着绿灯，状态是在线。你兴冲冲打开 `192.168.1.100`，转了半天，超时。

换个 IP 还是不通。重启客户端、重新登录、甚至重装了一遍，绿灯依旧亮着，局域网设备还是一个都摸不到。

先别折腾客户端。这不是 Tailscale 坏了，是你用错了访问方式。

这篇一次讲透：为什么连上了却进不了局域网，以及怎么把整个局域网的设备接进来。

## Tailscale 到底连通了什么？

这是全部问题的起点。

Tailscale 做的事，是把**装了它的那些设备**拉进同一个虚拟网络，每台分到一个 `100.x.y.z` 的地址。手机、笔记本、家里的迷你主机，只要都装了、都登录同一个账号，它们之间用这个 `100.x` 地址就能互通。

注意关键词：**装了客户端的**。

你家里的 NAS、打印机、摄像头、旧路由器，大多装不了 Tailscale。它们不在那个虚拟网络里，也就没有 `100.x` 地址。

所以当你在外面敲 `192.168.1.100` 时，这个请求其实不知道该往哪走——Tailscale 只认得 `100.x`，不认你家的内网网段。

一句话：**绿灯代表你连上了 Tailscale 这个群，不代表你能穿进这个群后面的局域网。**

想访问没装客户端的设备，得有人替你「带路」。这个人叫**子网路由（Subnet Router）**。

## 为什么会这样？先排除最简单的几种情况

在配子网路由之前，先把这几个便宜的坑踩掉。很多时候问题根本不在路由。

**第一种：套错了地址。**

两台设备都装了 Tailscale，那就别用 `192.168.x.x`，改用对方的 `100.x` 地址。在 Tailscale 客户端里点开那台设备，复制它的 Tailscale IP，直接用这个访问。

```bash
tailscale status
```

这条命令列出你能访问的所有设备，以及各自的 `100.x` 地址。

**第二种：你开了退出节点（Exit Node），本地局域网被关在门外。**

这是官方明确写的一个坑：用了退出节点之后，本地局域网默认是不受信任的，访问不了内网 IP。

两个解法，选一个：

```bash
tailscale up --exit-node-allow-lan-access=true
```

或者在客户端里打开 **Exit Node LAN access** 这个开关。

只在可信的网络里这么开。家里可以，咖啡馆的公共 Wi-Fi 别开。

**第三种：对方设备根本不在线，或者密钥过期了。**

客户端上那台机器显示的如果是 offline，先看它是不是关机、休眠了。再看管理后台 Machines 页面，密钥有没有过期。过期了重新认证一下就好。

**第四种：防火墙挡了。**

在对方机器上，本地防火墙和网络防火墙都要检查。临时关掉防火墙试一下，如果能通，就是规则问题，再加放行规则。

## 子网路由是什么？怎么让一台设备替你带路

如果上面都排除了，你要访问的确实是一台装不了客户端的 NAS、打印机，那就需要子网路由。

原理很简单：在家里挑一台能装 Tailscale 的设备（迷你主机、树莓派、一台常开的 Linux 机器都行），让它充当网关。外面的人访问局域网 IP 时，流量先到这台机器，再由它转给局域网里的设备。

它就像一个带路的人——Tailscale 网络里的其他人通过它，找到那些没有 Tailscale 地址的设备。

### 步骤 A：打开 IP 转发（Linux）

这台机器要能转发流量，得先开系统的 IP 转发。

有 `/etc/sysctl.d` 目录的系统，执行：

```bash
echo 'net.ipv4.ip_forward = 1' | sudo tee -a /etc/sysctl.d/99-tailscale.conf
echo 'net.ipv6.conf.all.forwarding = 1' | sudo tee -a /etc/sysctl.d/99-tailscale.conf
sudo sysctl -p /etc/sysctl.d/99-tailscale.conf
```

没有这个目录的老系统：

```bash
echo 'net.ipv4.ip_forward = 1' | sudo tee -a /etc/sysctl.conf
echo 'net.ipv6.conf.all.forwarding = 1' | sudo tee -a /etc/sysctl.conf
sudo sysctl -p /etc/sysctl.conf
```

如果你用的是 `firewalld`，官方提到一个已知问题，可能还需要允许 masquerading：

```bash
firewall-cmd --permanent --add-masquerade
```

### 步骤 B：声明你要分享的网段

告诉 Tailscale，这台机器可以通往哪个网段。比如你家的局域网是 `192.168.1.0/24`：

```bash
sudo tailscale set --advertise-routes=192.168.1.0/24
```

网段要写成 CIDR 格式，不知道自己家网段的话，在路由器后台看，或者用 `ip route` 查。多个网段用逗号隔开。

### 步骤 C：去后台批准这条路由

这一步最容易漏。命令敲完不算完，路由还需要你在管理后台点一下同意。

打开 [Machines 页面](https://console.tailscale.com/admin/machines)，找到刚才那台机器，它身上会多一个 **Subnets** 标记。点进去，在 **Subnets** 区域勾选你声明的网段，点 **Save**。

没这一步，前面全白干。

### 步骤 D：确认访问权限

子网路由接进来之后，还要保证你的账号有权限访问这个网段。在后台 [Access controls](https://console.tailscale.com/admin/acls) 里检查策略，确认放行了对 `192.168.1.0/24` 的访问。

## 配好之后还是不通？查这三个点

**一：路由到底生效没有。**

在访问的设备上跑：

```bash
tailscale status
tailscale ping 100.x.y.z
```

`tailscale ping` 会告诉你连到的是对等节点（direct）还是中继（relay）。加 `--verbose` 能看到更多信息。

**二：开了退出节点又想访问局域网。**

回到前面那个开关：`--exit-node-allow-lan-access=true`。开了退出节点又没开这个，局域网就是不通。

**三：Linux 子网路由关掉了 SNAT。**

默认 Tailscale 会对经过子网路由的流量做 SNAT。如果你手动加了 `--snat-subnet-routes=false`，对端设备能收到你的请求，却不知道怎么把回包送回来——表现为「连得上但没响应」。

这个参数只在 Linux 上有效。除非你清楚自己为什么要关，否则别动它。

## 什么时候不用折腾子网路由？

如果只有一两台设备要远程访问，而且它们本身能装 Tailscale——比如就一台家用电脑——那直接装客户端、用 `100.x` 地址访问是最省事的。端到端加密、延迟低、不用开 IP 转发。

子网路由是给「一堆装不了客户端的设备」准备的：NAS、打印机、摄像头、老设备、整个办公室网络。为了访问一台能装客户端的电脑去配它，属于绕远路。

还有一点要注意：子网路由后面的设备不计入你套餐的设备数限制，但它们和 Tailscale 网络是完全连通的。分享网段的时候，只声明你真正需要的那一段，别图省事把整个大网段都放进去。

## 说到底

"已连接"只是说你和 Tailscale 网络连上了，不代表你能自动进入家里那个局域网。

访问装了客户端的设备，用 `100.x` 地址。访问没装客户端的 NAS、打印机，就在家里架一台子网路由，开 IP 转发、声明网段、后台批准，三步做完就通。

顺序别乱，先排除退出节点和地址用错这类便宜问题，再动子网路由。

## 参考

- [Tailscale 官方：Subnet routers](https://tailscale.com/docs/features/subnet-routers)
- [Tailscale 官方：Can't connect to local area network](https://tailscale.com/docs/reference/troubleshooting/connectivity/connect-lan-failure)
- [Tailscale 官方：Can't connect to other tailnet devices](https://tailscale.com/docs/reference/troubleshooting/connectivity/connect-device-failure)
- 相关阅读：[Tailscale vs Cloudflare Tunnel：自托管远程访问该选哪个？](/article/tailscale-vs-cloudflare-tunnel/)
