---
title: Oink：桌上两台电脑，一套键鼠来回切，剪贴板也跟着过去
pubDatetime: "2026-12-22T00:00:00.000Z"
description: 一套键鼠控制旁边几台 Mac 和 Windows，剪贴板自动同步、文件直接拖过去、音频汇到一副耳机。Oink 用对等网络做软件 KVM，免费开源，这篇记下它能替掉什么、怎么装、哪些情况先别用。
author: 小吒
tags:
  - 开源工具
  - 效率工具
  - KVM
  - Windows
  - macOS
draft: false
sourceUrl: "https://xiaozha.org/article/oink-keyboard-mouse-sharing"
ogImage: "/images/oink-keyboard-mouse-sharing-real.webp"
coverAlt: "Oink 多设备键鼠共享工具示意图"
enSlug: "oink-keyboard-mouse-sharing"
---

桌上摆两台电脑是常事，一台 Mac 干活，一台 Windows 跑游戏或者特定软件。麻烦从切换开始：鼠标推到屏幕边缘卡住，得伸手去摸另一套键鼠；复制好的东西贴不过去，靠微信文件传输助手倒一趟；想让两边声音都进同一副耳机，还得再接根线。

买过硬件 KVM 的人知道那东西不便宜，而且剪贴板、拖拽它管不了。Synergy 那一类老软件能解决一部分，但配置起来要指定主控端，Mac 和 Windows 之间还常有兼容毛病。

Oink 是这两年新出的做法，把上面几件事一起收进一个免费软件。它是 2026 年 10 月才建的项目，到 12 月 21 日还有提交，算很新。

## 一套键鼠管全部，不用指定谁是主控

Oink 全称 "Oink Is Not only a KVM"，在多台 Windows 和 Mac 之间建一张对等网络。连接在任何一台上的键盘、鼠标、触摸板，都能直接操控旁边的设备，手感跟本机一样。

关键在于它是对等（peer-to-peer）设计，不是客户端-服务端。你不用挑一台当"主机"，哪台接了键鼠就控制哪台、也能被别人控制。作者明确说过，它从零写起，用的自研协议，不兼容 Deskflow、Synergy 那些老 KVM——所以别指望把老配置搬过来。

## 剪贴板自动同步，文件直接拖过去

键鼠共享是基础，用下来最值钱的其实是另外两件。

剪贴板在设备间自动同步。在一台 Mac 上复制一段文字，直接到 Windows 那边粘贴，不用中转。文字、图片、文件都能跨设备拖，官方说可以直接拖进 Chrome 这类应用里。这两件事加起来，才是"两台电脑当一台用"的意思。

音频也能汇：把几台设备的声音，通过其中一台上接的扬声器或耳机一起播。开会时一边放资料一边接语音，不用在两个系统之间来回切音频输出。

传输默认加密，设备靠局域网自动发现，不用手动填 IP。

## 怎么装，先确认系统版本

从 [GitHub Releases](https://github.com/oinkvm/oink/releases) 下载安装包，官方把源码也放在同一页。

支持的系统卡得比较严，装之前对一下：

- Mac：Apple 芯片（arm64）要 macOS 14.2 及以上；Intel（x64）同样 14.2 及以上，但官方标注未经测试。
- Windows：x64，Windows 10 1809（build 17763）及以上，或 Windows 11。22H2 之前的 Win10 没测过。
- Windows 10 LTSC（2019/2021 这类）不自带 WebView2 Runtime，得先装 [Microsoft Edge WebView2 Runtime（Evergreen）](https://developer.microsoft.com/microsoft-edge/webview2/)，否则软件可能起不来。

安装包没签名，SmartScreen 会弹"Windows 已保护你的电脑"，UAC 也可能显示发布者未知。官方的说法是只在出现选项时点「更多信息 → 仍要运行」。介意这一点的，装前自己掂量。

## 哪些情况先别急

项目太新是绕不开的。仓库 2026 年 10 月才建，到核对这天（2026-12-22）有 138 个未关闭的 Issue，Rust 写的核心配 Tauri 做界面。星数涨得很快（4,679★，419 fork），但组件新、测试覆盖不全，官方自己就标了好几处"未经测试"：Intel 版 Mac、Win10 22H2 之前、Windows 触摸板手势。

协议不兼容老 KVM 也是一条硬边界。如果你现在靠 Synergy/Deskflow 用得好好的，Oink 不是平滑升级，得重新配。

许可证是 GPL-3.0-only 加附加条款。个人和商业使用都免费，但分发或修改版要开源码、保留署名，还不能用 Oink 的名字推广衍生品——自己用不分发，没有这些义务。

## 资源

- 仓库与下载：[github.com/oinkvm/oink](https://github.com/oinkvm/oink) ／ [Releases](https://github.com/oinkvm/oink/releases)
- 中文说明：[README.zh-CN.md](https://github.com/oinkvm/oink/blob/main/README.zh-CN.md)
- WebView2 Runtime（LTSC 必装）：[developer.microsoft.com/microsoft-edge/webview2](https://developer.microsoft.com/microsoft-edge/webview2/)
- 问题反馈：[GitHub Issues](https://github.com/oinkvm/oink/issues)

数据核对于 2026-12-22，来自官方 README 与 GitHub 仓库。
