---
title: "别再为传文件单独开个 WinSCP 了，这个 SSH 客户端一个窗口全包"
pubDatetime: "2026-12-24T02:00:00.000Z"
description: "连服务器改个配置，终端开一个、传文件开 WinSCP、看后台再开浏览器，切得人烦躁。Motty 用 Go 写了个不套 webview 的原生窗口，终端、SFTP、端口转发、VNC/RDP 和 AI 助手全收进去，还能直接从 Xshell、MobaXterm、OpenSSH config 导入主机。这篇说说它顺手在哪、哪些地方得留神。"
author: 小吒
tags:
  - 开源工具
  - SSH
  - 效率工具
  - 终端
  - Go
draft: false
sourceUrl: "https://xiaozha.org/article/motty-native-ssh-client"
ogImage: "/images/motty-native-ssh-client-real.webp"
coverAlt: "Motty 原生 SSH 客户端界面示意图"
enSlug: "motty-native-ssh-client"
---

你有没有过这种时候。服务器上改个 nginx 配置，终端开一个窗口。改完要把本地文件传上去，再开 WinSCP 或 FileZilla，重新输一遍地址、账号、密码。传完想看一眼后台监控，又开浏览器登面板。

三个窗口并排摆着，光标在哪都得找半天。

更憋屈的是有些客户端明明只是开个终端，任务管理器里却挂着一串进程，内存蹭蹭涨，风扇呼呼转。就为了敲几行命令，值得吗。

Motty 干的就是把这摊事收进一个窗口。官方网站在 [motty.page](https://motty.page)，代码在 [GitHub](https://github.com/t8y2/motty)，Go 写的，基于 Viva 框架，没有 webview。到 2026-12-24 查的时候，仓库 5,406 个星、506 个 fork、693 个未关闭的 Issue，最新发布是 v0.5.3（前一天发的），Apache-2.0 许可。

## 最舒坦的是文件栏会自己跟着终端走

很多人换 SSH 客户端，卡在传文件这一步。分屏左边是 shell，右边是 SFTP 面板，你 `cd` 进 `/etc/nginx/conf.d`，右边还是停在根目录，得手动一层层点回去。

Motty 的文件面板能跟着 Bash 和 Zsh 的当前目录自动走。你在终端里 `cd` 到哪，右边就显示哪。传个配置文件上去，拖过去就行，不用再找路径。

覆盖文件这件事它也做得很稳。先在同目录写个 partial 临时文件，校验续传的前缀，完整同步完了才原子重命名。中途断了，原来那个文件还好端端待着。这点比某些传一半把原文件截没了的工具让人安心。

碰上 root 才知道的坑，比如要改 `/etc` 下不属于自己账号的配置，文件栏标题旁边有个 sudo 开关，点开输一次密码，当前文件栏和传输就走特权 SFTP 了。默认关着，密码只留在本次连接里，不保存，终端本身也不会被提权。挑服务器的时候得注意，Windows 服务器和只支持 SCP 的服务器用不了这个。

内置的编辑器能开 1 MiB 以下的 UTF-8 文件，带行号、语法着色、查找替换、正则，保存前后还会各算一次远端文件哈希。改个几十行的配置文件完全够用，不用为此专门拉个 VS Code。

## 老客户不用重新填一遍主机

装软件花不了五分钟，磨人的是把那几十台主机重新填一遍。Motty 能从 OpenSSH config、PuTTY、Xshell、MobaXterm 这些常见来源导入，README 里列了十几种，主机可以分组、打标签、上颜色。

密码和私钥口令进 AES-256-GCM 保险库，保险库的钥匙放在系统密钥存储里；便携版没有系统密钥存储，就放保险库旁边一个密钥文件。连服务器之前先核对主机密钥指纹，这步没省。TOTP/HOTP 种子也能存进去自动填，堡垒机那种密码加动态码一起问的，会合成一个多字段弹窗。

有一处得先打个预防针。SecureCRT、FinalShell 这类客户端把密码加密存着，导入时只带连接信息，密码得自己补。Electerm 和 Netcatty 的明文密码可以经你明确同意后导入。

## 顺手摸到的几个东西

端口转发做成了规则表，本地、远程、SOCKS5、HTTP CONNECT 都有，默认只绑回环地址，保存之后要你点才会启动。隧道跟着所属的 SSH 标签页一起停，不会关了窗口还留个监听端口在后台。跳板链每一跳单独验主机密钥和认证。

分屏之后能直接在终端旁边看这台机器的 CPU、内存、磁盘和网络曲线。排查「到底是谁把内存吃满了」的时候，比来回切监控页面方便。

VNC 和 RDP 也能连，服务器只监听自己回环地址时，可以借一台 SSH 主机穿过去。RDP 支持把本机文件直接拖进远程画面，链接还能带 `?width=1920&height=1080` 指定首次分辨率。不过它俩的实现有明确的边界，README 干脆单列了一份 [remote-desktop.md](https://github.com/t8y2/motty/blob/main/docs/remote-desktop.md) 写做不到什么，连隧道的 Mosh 也单独列了不支持的场景。肯把「不做什么」写明白的项目，我更愿意信一点。

键盘党应该会喜欢命令面板。Ctrl+Shift+P 能调出几乎所有操作，标签、分屏、SFTP、转发全在里面，基本可以不用摸鼠标。Windows 下本地 Shell 下拉框里会直接列出各个已安装的 WSL 发行版，选发行版之后文件面板走 `\\wsl.localhost` 打开里面的文件，监控也读发行版自己的数据，不用自己在 PowerShell 里敲 `wsl`。

## AI 助手能读你终端里的字，先想清楚再开

Motty 内置了 AI 助手，Ask 模式拿当前终端可见内容当上下文回答问题，Agent 模式还能在终端里执行命令，带风险分级和审批门。发给模型之前会对私钥、赋值、URL 里嵌的凭据和常见 token 格式做脱敏，模型密钥存在保险库里，长会话只按固定预算带最近的几轮。

看着挺美，用之前我还是劝你多想两秒。终端里滚过的东西不全是代码，环境变量、内网地址、临时打出来的口令，脱敏规则再全也保不齐漏掉点什么。真要用，先只开 Ask，别一上来就给 Agent 放行。

MCP 服务默认是关的，只监听回环地址，得 bearer token；不开窗口的 `motty mcp-serve` 走 stdio，按主机逐个授权。另外 README 顶部挂了个第三方模型中转的赞助位，那家是赞助商不是 Motty 自带的服务，跟 AI 助手没绑定关系，别顺手就注册了。

## 装起来不难，但别指望它已经打磨得圆光滑亮

[Releases](https://github.com/t8y2/motty/releases) 按平台给包，Windows 有安装程序和便携 zip，macOS 有 dmg 和 zip，Linux 有 deb、rpm、tar.gz 和 AppImage。用包管理器也行，macOS 走 `brew install --cask motty`，Windows 走 Scoop 加 `t8y2` 这个 bucket 再 `scoop install t8y2/motty`。它还出了个浏览器版，用 Docker 起 `t8y2/motty-web`，容器自己监听 8090 端口，要对外放出去记得前面套 TLS 并设置 `MOTTY_SECURE_COOKIES=1`。

Windows 安装包要 Windows 8 以上，本地终端要 Windows 10 1809 以上。macOS 包在发布带证书时签名并公证，Windows 包看有没有配证书，Linux 包不签名，AUR 暂时也没有。装之前建议翻一下 v0.5.3 的发布说明，最近几版修了不少 Windows 资源监视被安全软件拦掉、Alt+F4 关不掉窗口这类问题，说明它还年轻。693 个未关闭 Issue 也是这个年纪该有的样子，冲着「稳如老狗」来的可以再等几个月。

真要图省事，我建议先拿一台不重要的测试机试两天，顺手了再把主机导进去。

项目在 [github.com/t8y2/motty](https://github.com/t8y2/motty)，文档在 [motty.page](https://motty.page/zh/docs)，安装包去 [Releases](https://github.com/t8y2/motty/releases) 拿。上面这些数字核对于 2026-12-24。
