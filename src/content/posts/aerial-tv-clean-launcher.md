---
title: "Aerial：国产电视桌面能换，开机广告去不掉"
pubDatetime: "2026-12-22T08:00:00.000Z"
description: "翻 Aerial 的 README 时有两句话让我停了一下：一句是开机广告去不掉，一句是装的时候可以交给 AI。这是个给国产安卓电视换桌面的项目，桌面做成 Apple TV 的样子。这篇记下我翻完机型适配表后的判断，以及哪些功能天天用、哪些看看就好。"
author: 小吒
tags:
  - 开源工具
  - 安卓电视
  - 电视桌面
  - 去广告
  - Kotlin
draft: false
sourceUrl: "https://xiaozha.org/article/aerial-tv-clean-launcher"
ogImage: "/images/aerial-tv-clean-launcher-real.webp"
coverAlt: "Aerial 国产电视干净桌面示意图"
enSlug: "aerial-tv-clean-launcher"
---

翻 Aerial 的 README 时，有两句话让我停了一下。一句是「开机广告去不掉」，一句是「装的时候可以交给 AI」。

这是个给国产安卓电视换桌面的项目，桌面做成 Apple TV 的样子。2026-12-22 查的，仓库 15,197 星，10 月才建。

先说桌面。常用应用排在最下面一块玻璃底板上，往下滚是全部应用，连小米藏起来的「应用中心」「米家」都在。长按 OK 键能拖动图标、建文件夹、隐藏，也能设成开机直接进 HDMI——接的是 Apple TV 还是 Switch，可以选对应的图标。

屏保是 Apple TV 那 114 段航拍，电视支持的话走 4K 或杜比视界，画面停十秒就在磁贴后面播。这个看看就好，玻璃底板倒是天天用。

整理图标不用在电视上按遥控器。扫电视上的二维码，手机里出现一模一样的网格，拖动排序、改名、换图标都在手机上做。这一条比航拍屏保实用。

## 麻烦出在装完之后

国产电视的桌面有个通病：你装了第三方桌面，按主页键它还是回厂商那套；待机一晚上，第二天开机你的桌面又被清掉了。

Aerial 派一个无障碍服务盯着前台窗口，厂商桌面一冒头就切回来。它只看哪个窗口在前台，不读屏幕内容。被系统清掉了，就靠通知监听把自己拉起来，也不读通知。老小米的桌面不报告窗口变化，它改看系统用量统计。

所以装它比装普通 App 麻烦：无障碍、通知使用权都得给，ADB 还得一直开着。小米待机会关 ADB，README 里专门提了一句要留个开关。

## 海信那段我读了两遍

开 ADB 这一步，各品牌入口不一样。小米在设置 → 关于里连按产品型号，TCL、雷鸟在关于本机信息里快速按上下左右，一般 Android TV 是连按版本号七次。

海信最折腾。要在工厂菜单里把 To Fac 从 U 改成 M，重启，官方还专门提醒改错可能让 USB 失灵、要重置电视，只改一次。我看到这段停了一下：换块桌面先要动工厂菜单，这个门槛不低。

Android 11 以上只有无线调试的电视（比如索尼 BRAVIA 的 Android 14），第一次还得配对。电视上开「使用配对码配对设备」，电脑上跑 `adb pair` 输配对码，再 `adb connect` 到另一组地址。

Android 4.0 到 4.4 的老电视用单独的 Aerial Lite，还是测试版，没有桌面守护和航拍壁纸。5.0 以上用完整版，现在是 v2.34。

## 安装说明里藏了个新玩法

README 里最让我意外的一段，是它教你把一段话发给能在电脑上跑命令的 AI（WorkBuddy、Trae、Claude Code、Codex 都行），让它自己读安装文档、自己动手，需要你按遥控器时它会提醒。

装完还要它把三条命令的原始输出贴回来，其中一条是 `dumpsys window | grep mCurrentFocus`。看到输出里有 `app.orchard.tv`，才算真的把主页键接管了。把验收命令都写进 README 这点，我见得不多。

手机上的聊天机器人只会给你步骤，不会动手，得用能跑命令的电脑版。没电脑也能用 U 盘拷 APK，但只装 APK 的话，主页键、开机和待机仍然回原桌面，还得再设置一次。

## 丑话说在前面

开机广告去不掉。那是固件播的，Aerial 只管桌面。原来的桌面、会员、小爱、账号和有线电视都还在，原桌面在应用列表里能找到。

机型表里有 ✅⚠️❌ 三种标记，小米、TCL、索尼多数能用，也有反例：雷鸟某些固件每分钟清一次无障碍，坚果 S621 不让写无障碍设置，直接接管不了。到 2026-12-22 有 1,311 fork、390 个未关闭 Issue，多数在啃这些适配。老电视或内存小的会卡，1.48 起自动切到流畅效果。LG webOS、三星 Tizen、不带安卓兼容的鸿蒙智慧屏装不了。

## 资源

- 官网与下载：[aerial.qust.me](https://aerial.qust.me)
- 仓库：[github.com/pengchujin/aerial-tv](https://github.com/pengchujin/aerial-tv) ／ [Releases](https://github.com/pengchujin/aerial-tv/releases/latest)
- 机型支持表：[README 支持的机型](https://github.com/pengchujin/aerial-tv#支持的机型)
- 分品牌开 ADB：[adb-by-brand.md](https://github.com/pengchujin/aerial-tv/blob/main/docs/devices/adb-by-brand.md)
- Agent 安装说明：[aerial.qust.me/agent.md](https://aerial.qust.me/agent.md)
- 还原：[install.sh restore](https://github.com/pengchujin/aerial-tv#还原)
