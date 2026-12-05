---
title: "Cloudflare Tunnel 慢怎么解决：先定位瓶颈，再对症提速"
pubDatetime: "2026-12-02T00:00:00.000Z"
description: "Cloudflare Tunnel 通是通了，但打开要等好几秒、Jellyfin 视频卡、Nextcloud 传个大文件就超时。慢的原因不止一个，先把瓶颈定位到「本地、隧道、边缘、客户端」哪一段，再动手改。这篇给出排查顺序和几类最常见的解法。"
author: 小吒
tags:
  - Cloudflare
  - 教程
  - 自托管
draft: false
ogImage: "/images/cloudflare-tunnel-slow-real.webp"
coverAlt: "网络链路分段示意图，标出本地服务、隧道、边缘节点和客户端四段"
enSlug: "cloudflare-tunnel-slow"
---

"隧道明明连上了，怎么比直连慢这么多？"

这是 Cloudflare Tunnel 用起来之后最常见的抱怨。分几种：点开页面要转好几秒；首页快但视频卡；小文件没事、大文件传一半断；家里快、外网慢；手机快、电视盒子慢。

表现不一样，原因就不一样。上来就照着教程改 `--protocol`、换 DNS，很可能改了个寂寞。先花三分钟定位，再动手。

## 第一步：把「慢」拆开看

一条请求走四段：**客户端 → Cloudflare 边缘 → 隧道 → 你本地的服务**。任何一段慢，体感都是"Cloudflare Tunnel 慢"。

先测两个数字，别靠感觉：

```bash
# 1. 从公网域名看首字节时间
curl -o /dev/null -s -w "TTFB=%{time_starttransfer}s 总耗时=%{time_total}s\n" https://你的域名/

# 2. 从家里同一台机器直连本地服务
curl -o /dev/null -s -w "本地TTFB=%{time_starttransfer}s\n" http://127.0.0.1:端口/
```

- **本地就慢** → 跟 tunnel 没关系，先查你自己的服务（数据库慢查询、NAS 硬盘休眠、容器 CPU 打满）。
- **本地快、域名慢，但 TTFB 和总耗时接近** → 传输慢，多半是链路或协议问题。
- **TTFB 很大、总耗时只多一点** → 边缘或隧道握手慢，看下面第 2、3 点。
- **只有特定设备慢** → 客户端问题，看第 5 点。

顺带说一句：我前几天处理过一个反代 502，现象是"网站打不开"，查到最后是后端容器整个被删了，跟反代、CDN 都无关。Tunnel 的 502/530 也一样——**先看本地服务是不是真的活着**，再怪 Cloudflare。

## 第二步：国内慢，先怀疑 QUIC

这是 `cloudflare tunnel 国内解决` 搜索里最该先试的一条。

cloudflared 默认优先用 QUIC（UDP 443）连边缘节点。国内不少运营商对 UDP 长连接不友好，表现就是：刚连上还行，过一会变慢；或者时快时慢，测速曲线跟心电图似的。

强制走 TCP 443：

```yaml
# ~/.cloudflared/config.yml 顶部加一行
protocol: http2
```

Docker 启动时也可以加参数：

```bash
cloudflared tunnel --protocol http2 run your-tunnel
```

改完重启 tunnel，再跑一遍上面的 `curl` 对比。TTFB 从几秒掉到几百毫秒，就是它的问题。

不想全局改的话，也可以先在客户端测：换一个网络（比如从 WiFi 切到手机热点），如果立刻变快，多半是运营商链路的问题，而不是你的配置。

## 第三步：隧道跑在哪台机器上

很多人把 cloudflared 塞在软路由、老旧迷你主机或者 NAS 的 Docker 里，然后奇怪为什么慢。

隧道本身不吃多少 CPU，但它要跟本地服务通信。如果 cloudflared 和你的服务不在同一个网络命名空间，请求可能绕了一圈：

- Docker 里跑 cloudflared，`service: http://localhost:8080` 指向的是**容器自己的 8080**，不是宿主机的。要写宿主机网关地址，或者用 `host.docker.internal`。
- 在 NAS 里跑 tunnel、服务在另一台机器上，`localhost` 同样指错。写对方的内网 IP。
- 机器 CPU 长期打满（比如同时在转码 Jellyfin），隧道线程抢不到资源，延迟就上去了。

一句排查话：**能用内网 IP 直接访问到服务的地址，才写进 `service:`**。写错了不会报"连不上"，可能只是慢或者偶发 502。

## 第四步：有些服务天生不适合走 Tunnel

`cloudflare tunnel jellyfin slow`、`nextcloud cloudflare tunnel slow` 这两个搜索词很说明问题——慢的往往就是这几类。

**Jellyfin / 影音类**：视频流量大且持续。Cloudflare 免费套餐的服务条款对大流量媒体分发有明确限制，把它当公共 CDN 用是游走在灰色地带。真要给家人看，更合适的是 Tailscale，或者只把 Web 界面用 Tunnel 发布、播放走本地网络。播放卡还可能是转码：如果客户端触发了服务端转码，慢的是你的 CPU，不是网络——去 Jellyfin 控制台看当前会话是 Direct Play 还是 Transcode。

**Nextcloud / 网盘类**：大文件上传对超时和缓冲敏感，经过一层代理后更容易断。先确认是上传慢还是直接失败；失败的话看是不是代理层的请求体大小限制，而不是盲目加带宽。

**Home Assistant**：搜索里 `home assistant bad request` 出现频率不低。这类多是 WebSocket 长连接被中间层掐断，表现是界面能开、状态不更新。检查反向代理有没有正确的 WebSocket 头，比调 tunnel 参数有用。

判断标准很简单：**这个服务是"网页给人看"，还是"持续传大文件或长连接"？** 前者 Tunnel 很合适，后者要重新想架构。

## 第五步：客户端那一侧

家里快、外面慢，或者只有某个设备慢，往往不在 tunnel：

- **IPv6 优先绕路**：设备拿到 IPv6 但路由不通，会先试 IPv6 超时再回 IPv4。浏览器里看到的就是"转半天才开"。
- **DNS 解析到远的节点**：Anycast 本来会就近，但本地 DNS 被污染或缓存了旧记录时可能解析到很远的地方。换一个公共 DNS 试试。
- **浏览器缓存和扩展**：广告拦截、隐私插件会拦掉不少请求。无痕窗口开一次，对比一下就知道。
- **电视盒子 / 老设备**：Wi-Fi 信号、路由器 QoS、设备本身性能都可能背锅。同一网络下换手机测一次，定位很快。

## 什么时候该换方案？

如果上面都试过还是慢，而且你的真实需求是"我自己在外网访问家里的所有服务"——包括 SSH、数据库、管理后台——那 Cloudflare Tunnel 本来就不是最合适的工具。

它是**发布**工具：把 Web 服务安全地给不特定的人访问。
你要的是**连接**：自己的设备像在家一样进内网。

这时用 Tailscale 更省事：WireGuard 点对点直连，打通后就是局域网速度，不受 Cloudflare 边缘和 QUIC 的影响。我写过一篇[详细的对比](./tailscale-vs-cloudflare-tunnel/)，这里不重复。

也可以两条腿走路：对外发布的服务走 Tunnel，自己用的管理入口走 Tailscale。

## 排查清单

按顺序走一遍，别跳：

1. 本地直连测一次，确认服务本身不慢
2. 公网 `curl` 测 TTFB，判断是握手慢还是传输慢
3. 国内访问先试 `protocol: http2`，排除 QUIC 链路问题
4. 核对 cloudflared 的 `service:` 地址是不是真能访问到
5. 看服务类型——大文件、长视频、WebSocket 是不是选错了工具
6. 换设备、换网络、换 DNS，定位客户端侧问题
7. 还是不行，考虑 Tailscale

## 说到底

"Cloudflare Tunnel 慢"不是一种病，是四种病的共同症状。先分段定位，再对号入座，比照着别人的配置抄一遍有效得多。

---

**延伸阅读**

- [Cloudflare Tunnel 免费内网穿透](./cloudflare-tunnel/)——安装、建隧道和基础配置
- [Tailscale vs Cloudflare Tunnel](./tailscale-vs-cloudflare-tunnel/)——发布和连接该怎么选
- [Cloudflare 优选 IP 实战](./cloudflare-ip-optimization/)——边缘节点选路的另一条思路
