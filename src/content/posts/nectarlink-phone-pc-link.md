---
title: "NectarLink：手机验证码、文件和通知都进电脑，不用装三个软件"
pubDatetime: "2026-12-22T03:00:00.000Z"
description: "看通知用 Phone Link，传文件用 LocalSend，同步剪贴板用 KDE Connect——三个软件来回切。NectarLink 把这几件事收进一个应用，本地直连、端到端加密、不用注册账号。这篇写清楚它能替掉什么、怎么装、哪些平台还没跟上。"
author: 小吒
tags:
  - 开源工具
  - 效率工具
  - 安卓
  - 文件传输
  - 跨设备
draft: false
sourceUrl: "https://xiaozha.org/article/nectarlink-phone-pc-link"
ogImage: "/images/nectarlink-phone-pc-link-real.webp"
coverAlt: "NectarLink 手机与电脑互联工具示意图"
enSlug: "nectarlink-phone-pc-link"
---

手机弹了验证码，你正盯着电脑改东西。摸起手机、解锁、看一眼，再一个字一个字输进电脑。

同事把文件发在手机上，想存到电脑，得开 LocalSend 或者微信文件传输助手。

刚在手机里复制了一段地址，到电脑上按 Ctrl+V 什么也没有，只好再发给自己一遍。

通知、文件、剪贴板、短信，各有一个软件管。装了三个，设置三遍，换台电脑还要重来。

## 三个软件干的事，一个应用全接了

NectarLink 是作者 Bee 自己被这三件事烦出来的：Phone Link 看通知和消息，KDE Connect 同步剪贴板，LocalSend 传文件。他把这些合并成一个应用——电脑一个、手机一个，两端直接连，不经过服务器，也不用注册账号。

项目 2026 年 10 月才建，到核对这天（2026-12-22）有 10,526 个星、826 个 fork、136 个未关闭的 Issue。核心用 Rust 写，桌面端是 Qt Quick，安卓端是 Kotlin + Jetpack Compose。

| 你原来开的软件 | 现在这一步 |
|---|---|
| Phone Link：看通知、读短信 | 通知和短信落在电脑上，能直接回 |
| KDE Connect：复制粘贴跨设备 | 一端复制，另一端粘贴 |
| LocalSend：传文件 | 文件、文件夹双向传，断线续传 |

## 验证码和消息，在电脑上就能处理

通知会实时出现在电脑桌面上，带回复和操作按钮。快递进度、计时器这类持续更新的通知也会跟着变。

每条通知旁边有个「复制验证码」按钮。手机收到的一次性验证码，不用解锁手机抄一遍，点一下就进剪贴板。清除也一样，一边清掉，另一边跟着清掉。

短信和即时通讯集中在一个收件箱：SMS、MMS，加上 RCS、WhatsApp、Telegram、Signal 里的聊天都能收，能回、能发图片、能新建会话。来电显示、接听、拒接、挂断都在电脑上做，也能用手机拨号。

## 文件和剪贴板，不用再靠微信倒一趟

剪贴板双向同步，文字和图片都行，还能开加密历史。密码管理器复制的密码默认不传，除非你自己打开「同步复制的密码」；一次性验证码不进历史。

文件走 Wi-Fi 速度双向传，断了能续。资源管理器里右键「发送到」就能丢到手机，手机存储也能挂进资源管理器。它还能和 LocalSend 设备互通，不需要配对；跟附近的设备传文件，扫二维码就行。

照片那块有两个入口：在电脑上翻手机相册和截图，以及「照片备份」——新照片按年月复制进电脑的文件夹，只增不删。

## 手机应用能开在电脑窗口里，手机还能当摄像头

屏幕镜像最高 120 帧，带手机声音，能截图录屏。手机上的应用可以各自开一个窗口，有自己的任务栏图标，跟手机当前画面各跑各的。

不想投屏只想打字的话，电脑键盘可以直接输入到手机。

反过来也能用手机控制电脑：触控板、空鼠标、键盘、语音输入、演示遥控，还有一组 Stream Deck 风格的按钮格（媒体、快捷键、应用、OBS 命令）。锁屏、睡眠、唤醒都能从手机发。

摄像头和声音也接了：手机当电脑的摄像头，Zoom、Teams、Meet、OBS 里都能选；用手机拍照或扫文档，图片直接落到电脑剪贴板；手机还能当电脑的扬声器和麦克风（麦克风要配 VB-CABLE 这类虚拟声卡）。

## 装上就能用吗？先把系统版本对一遍

从 [GitHub Releases](https://github.com/thtbee/nectarlink/releases/latest) 拿安装包，当前版本 v0.1.7。对照自己的系统：

- Windows x64：Windows 10 2004 或更新的 64 位 Intel/AMD，或者 Windows 11；ARM64 版只支持骁龙 Windows 11。
- Android：8.0 及以上，装 APK。
- Linux：x86_64 和 ARM64 都有 .deb / .rpm / AppImage / tar.gz；要求 Ubuntu 24.04+、Debian 13 或 Fedora 40+。也可以用一行命令装，卸载时在命令末尾加 `sh -s -- --uninstall`。
- macOS：14.4 及以上，Intel 和 Apple 芯片都行，但仍是预览版，还没做 Apple 签名。

Windows 安装程序没签名，SmartScreen 第一次会拦，选「更多信息 → 仍要运行」。安卓装 APK 时，按提示允许浏览器或文件管理器安装；在印度等地区，Google Play Protect 会直接拦掉 APK 且不给「仍然安装」按钮，需要先暂停 Play Protect 扫描，装完再打开，或者用 `adb install` 从电脑装。

## 配对扫个码，敏感功能默认关着

两端都装好后，电脑上的向导会显示二维码，手机扫一下，或从附近设备列表里选电脑、比对 6 位数字码。有 USB 线也行，电脑上跑着 Android `adb` 就能连。

每个功能单独开关，敏感的默认关，比如远程控制电脑、执行 shell 命令、访问手机存储。想用「手机应用开窗口」「真实触控输入」「后台剪贴板同步」这几项，需要在手机里一次性开启无线调试，不需要 root。

连接默认走本机网络、USB 线或 Tailscale，QUIC + TLS 1.3 加密，配对时交换设备密钥。日常联网只有几项：检查 GitHub 更新（可关）、每日计数、你主动发的问题报告、以及你打开后的移动数据中继。每日计数在 PC 版和 GitHub 构建里默认开，F-Droid 版默认关，Google Play 版第一次打开时问你；在「设置 → 存储与隐私」里关掉会删除随机 ID。

## 先说清楚：它还很新

Mac 版是预览版，而且没签名，首次打开要手动放行，摄像头功能还没做（需要 Developer ID 签名）。Linux 上手机当摄像头要装 v4l2loopback。

项目才两个多月，136 个未关闭的 Issue 说明还在密集修。许可证分两块：桌面和手机应用是 GPL-3.0-or-later，核心库是 MPL-2.0。

如果现在三套软件用得也顺，换不换取决于你更在意少装几个应用，还是更在意某个单一功能的成熟度。

## 资源

- 官网：[nectarlink.org](https://nectarlink.org)
- 仓库与下载：[github.com/thtbee/nectarlink](https://github.com/thtbee/nectarlink) ／ [Releases](https://github.com/thtbee/nectarlink/releases/latest)
- 中文说明：[README.zh-CN.md](https://github.com/thtbee/nectarlink/blob/main/README.zh-CN.md)
- 用户指南：[docs/guide](https://github.com/thtbee/nectarlink/tree/main/docs/guide)
- 排错：[troubleshooting.md](https://github.com/thtbee/nectarlink/blob/main/docs/guide/troubleshooting.md)
- 社区：[Discord](https://nectarlink.org/discord)

数据核对于 2026-12-22，来自官方 README 与 GitHub 仓库。
