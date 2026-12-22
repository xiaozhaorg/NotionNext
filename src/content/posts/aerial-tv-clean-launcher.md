---
title: "Aerial：给国产电视换块干净桌面，开机广告仍在"
pubDatetime: "2026-12-22T08:00:00.000Z"
description: "国产电视开机先播广告、进桌面又是一屏推荐流。Aerial 给安卓电视装一块 tvOS 样式的桌面，没有推荐位，只有应用、壁纸和航拍屏保。但换桌面真正的难处是守住主页键，这篇讲清楚它怎么做、装机门槛在哪、哪些电视装不了。"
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

电视开机，先播十几秒广告，进桌面又是一屏剧集推荐，右上角挂着会员和限免角标。想找个刚装的应用，得在一堆卡片里翻。遥控器的主页键按下去，回的还是这块桌面。

这块桌面是厂商给的，改不了。桌面本身可以换——Aerial 给国产安卓电视装一块 tvOS 样子的桌面，没有推荐流，没有广告位，只有你的应用、壁纸和航拍屏保。

翻完它的 README 和机型表（2026-12-22 查的），最值得说的其实不是桌面长什么样，是它解决了一件更麻烦的事：让这块桌面在国产电视上待得住。

## 难的是守住主页键，不是装个 App

国产电视有个通病：第三方桌面装上了，按主页键还是回厂商桌面；待机一晚，第二天开机桌面又被系统清掉。

Aerial 用一个无障碍服务盯着前台窗口，厂商桌面一冒头就切回来——只看哪个窗口在前台，不读屏幕内容。被系统清掉之后，再靠通知监听把自己拉起来（也不读通知）。老小米的桌面不报告窗口变化，它改看系统用量统计；有些酷开、创维固件不按标准方式启动桌面，它也认得自家那套。原生 Android TV 没这些毛病，直接设成默认桌面就行。

这套接管机制，是它装机门槛比普通 App 高的原因：要给无障碍和通知使用权，还得让 ADB 保持打开。

## 桌面本身，和它顺手解决的几件事

桌面是照着 Apple TV 做的。常用应用放在屏幕下方的玻璃底板上，往下滑是全部应用，小米藏起来的「应用中心」「米家」也在里面。长按确认键能把应用移动、建文件夹、隐藏，或者设成开机直达——比如开机直接进 HDMI 信号源，接的是 Apple TV 还是 PlayStation 可以选对应图标。

画面停十秒，磁贴后面会放航拍；屏保用的是 Apple TV 那 114 段航拍影片，电视支持的话走 4K 或 4K 杜比视界，也能换成照片、时钟或手机传上去的视频。

整理图标不用在电视上按遥控器。扫电视上的二维码，手机里出现一样的图标网格，拖动排序、改名、换图标、建文件夹都在手机上做。第一排按上键到右上角是控制中心，信号源、网络、设置、音量、亮度都在那儿。

## 装机前先看两件事

第一件是 ADB。各品牌入口不一样，README 里列了：小米在设置 → 关于里连按产品型号进开发者模式，再去账号与安全开 ADB 调试；TCL、雷鸟在关于本机信息里快速按上下左右；一般 Android TV 是连按版本号七次。海信最麻烦，要在工厂菜单里把 To Fac 从 U 改成 M 再重启，官方专门提醒改错可能让 USB 失灵、要重置电视，只改一次。老乐视、荣耀智慧屏、看不到版本号的老康佳基本开不了 ADB，也就装不了。

Android 11 以上只有无线调试的电视（比如索尼 BRAVIA 的 Android 14）第一次要先配对：电视上打开无线调试 → 使用配对码配对设备，电脑上跑 `adb pair 电视IP:端口` 输入配对码，再 `adb connect` 到无线调试主页显示的另一组地址。

第二件是版本。Android 5.0 及以上装完整版。4.0 到 4.4 的老电视得用单独的 Aerial Lite，还是第一版测试版，只在虚拟机和几台新电视上测过，没有桌面守护、航拍壁纸和信号源磁贴。

软件本身到核对这天是 v2.34。

## 把安装交给能跑命令的 Agent

README 里给了一条省事的路：把一段话发给能在电脑上跑命令的 Agent（WorkBuddy、Trae、Claude Code、Codex 都行），让它读 https://aerial.qust.me/agent.md 后自己动手，需要你按电视遥控器时它会提醒。

装完让它把三条验收命令的原始输出贴回来，其中一条是 `dumpsys window | grep mCurrentFocus`。看到输出里有 `app.orchard.tv`，才算真的接管了主页键。手机上的聊天机器人只会把步骤告诉你，得用能跑命令的电脑版。

没电脑也能用 U 盘：下载 APK 拷进去，用电视的文件管理器打开。但只装 APK，按主页键、开机和待机后还是原桌面，要用命令或 Agent 再设置一次。

## 两个得先说清楚的边界

开机广告去不掉。那是固件播的，Aerial 只换桌面，原来的桌面、会员、小爱、账号和有线电视都还在，原桌面在应用列表里能找到。

接管主页键靠的是各家固件的空隙，机型表里 ✅⚠️❌ 三种标记都有。小米、TCL、索尼多数型号能用，也有反例：雷鸟某些固件每分钟清一次无障碍，坚果 S621 不让写无障碍设置，直接接管不了。装之前先在这张表里找自己的型号，比看介绍有用。源码 2026-10 才建，到核对这天有 15,197 星、1,311 fork、390 个未关闭 Issue，多数在啃机型适配。老电视或内存小的会卡，1.48 起自动切到流畅效果。LG webOS、三星 Tizen、不带安卓兼容的鸿蒙智慧屏装不了。

## 资源

- 官网与下载：[aerial.qust.me](https://aerial.qust.me)
- 仓库：[github.com/pengchujin/aerial-tv](https://github.com/pengchujin/aerial-tv) ／ [Releases](https://github.com/pengchujin/aerial-tv/releases/latest)
- 机型支持表：[README 支持的机型](https://github.com/pengchujin/aerial-tv#支持的机型)
- 分品牌开 ADB：[adb-by-brand.md](https://github.com/pengchujin/aerial-tv/blob/main/docs/devices/adb-by-brand.md)
- Agent 安装说明：[aerial.qust.me/agent.md](https://aerial.qust.me/agent.md)
- 还原：[install.sh restore](https://github.com/pengchujin/aerial-tv#还原)

数据核对于 2026-12-22，来自官方 README 与 GitHub 仓库。
