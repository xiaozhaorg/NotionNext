---
title: "受够了国产电视那套桌面？换成 Apple TV 那样干净的一块"
pubDatetime: "2026-12-22T08:00:00.000Z"
description: "国产电视开机满屏推荐、会员、购物入口，按个主页键还老回厂商那套。Aerial 能把桌面换成 Apple TV 那样干净的一块，常用 App 摆在最底下，图标扫个码在手机上拖就行，还能设成开机直接进 HDMI。"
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

你有没有被自家电视气过。

开机先陪它播十几秒广告。好不容易进去了，满屏推荐、会员、购物入口，想找自己装的 App 得翻半天。更憋屈的是，花几千块买的电视，连按个主页键都得回它那套桌面。

Aerial 就是治后面这个毛病的：给国产安卓电视换一套桌面，长得很像 Apple TV。

## 换完桌面，看着是舒服

常用 App 排在最底下一条玻璃板上，往下拉才是全部应用。小米藏起来的「应用中心」「米家」也都在，不用再满设置里刨。

最戳我的是能在手机上排图标。拿遥控器在电视上挪图标，按得人烦躁；扫一下电视上的二维码，手机里出现一模一样的格子，拖一拖、改个名、换个图标，完事。

还有个挺贴心的小设定：开机直接进 HDMI。接的是 Apple TV 还是 Switch，图标都能换。家里拿电视当大屏显示器用的，这个实在。至于那 114 段 Apple TV 航拍屏保，4K、杜比视界都支持，好看是好看，我猜你看两天就不留意了。

不过有句话得提前说清楚：开机广告它管不了。那段是电视固件播的，Aerial 只管进系统之后那一屏。冲着「去广告」装它，准失望。

## 装上去只是开始，烦的在后面

国产电视有个特别欠揍的毛病。你装了第三方桌面，按主页键，照样把你踢回厂商那套；待机一晚上，第二天起来你的桌面又被清没了。

Aerial 为了不被踢，得一直派个无障碍服务盯着前台窗口，厂商桌面一冒头就给你切回来。被系统杀掉了，再靠通知监听把自己捞起来。它不看屏幕内容，也不读通知，这点倒让人稍微放心点。

代价是权限给得比一般 App 多得多：无障碍、通知使用权、ADB 全程开着。小米待机还会自己把 ADB 关掉，README 里专门教你怎么留个开关。

到这儿我得劝一句，这活儿不适合顺手装。你爱折腾那随便玩，要是想给爸妈家电视换一下，我劝你别给自己找麻烦。

## 海信那段，我看着都替你累

开 ADB 各家入口不一样。小米在「设置 → 关于」里连点产品型号，TCL、雷鸟在关于本机页面快速按上下左右，普通 Android TV 连点版本号七次。这些还算人干的事。

海信不一样。得进工厂菜单，把 To Fac 从 U 改成 M，再重启。官方自己都写了：改错可能让 USB 失灵，得重置电视，而且只许改一次。

这段我读了两遍。换块桌面先要动工厂菜单，这个风险我可不想替谁担。真打算弄，先掂量值不值。

索尼 BRAVIA 那种 Android 11 以上、只给无线调试的，第一次还得配对：电视上开「使用配对码配对设备」，电脑上跑 `adb pair` 输配对码，再 `adb connect` 到另一组地址。

老电视也别急着下。Android 4.0 到 4.4 得用单独的 Aerial Lite，还是测试版，桌面守护和航拍壁纸都没有；5.0 以上才用完整版，眼下是 v2.34。

## 有个玩法我倒是没想到

README 里居然教人把一段话发给能在电脑上跑命令的 AI，让它自己读安装文档、自己敲命令，需要按遥控器了再喊你。WorkBuddy、Trae、Claude Code、Codex 都行。

还要求 AI 把三条命令的原始输出贴回来，其中一条是 `dumpsys window | grep mCurrentFocus`。输出里得有 `app.orchard.tv`，才算真把主页键抢过来了。这条我挺服气——别的 README 一般说句「装好了吧」就完事，它偏要你拿证据出来。

手机上的聊天机器人干不了这活，只会给你列步骤。没电脑也能拿 U 盘拷 APK，可光装 APK 没用，主页键、开机、待机照样回原桌面，后面还得再配一遍。

## 这几种情况，别折腾了

- 冲着去开机广告来的：装了也去不掉，省省吧。
- LG webOS、三星 Tizen、不带安卓兼容的鸿蒙智慧屏：压根装不了。
- 雷鸟某些固件每分钟清一次无障碍，坚果 S621 索性不让写无障碍设置，主页键抢不过来。动手前先去机型表对一眼，别下完才发现白忙。
- 老电视、内存小的会卡。1.48 之后会自动切流畅效果，但底子太老就是太老。

小米、TCL、索尼大多数机型没事。到 2026-12-22，这项目 15,197 星、1,311 fork、390 个没关的 Issue，10 月才建，涨得挺快，也说明适配的活儿还一堆没啃完。

顺便说句宽心的：原来的桌面、会员、小爱、账号、有线电视都还在，想回去了在应用列表里能找着，不至于回不了头。

## 想要的话

- 官网和下载：[aerial.qust.me](https://aerial.qust.me)
- 仓库：[github.com/pengchujin/aerial-tv](https://github.com/pengchujin/aerial-tv) ／ [Releases](https://github.com/pengchujin/aerial-tv/releases/latest)
- 机型支持表：[README 支持的机型](https://github.com/pengchujin/aerial-tv#支持的机型)
- 分品牌开 ADB：[adb-by-brand.md](https://github.com/pengchujin/aerial-tv/blob/main/docs/devices/adb-by-brand.md)
- Agent 安装说明：[aerial.qust.me/agent.md](https://aerial.qust.me/agent.md)
- 还原：[install.sh restore](https://github.com/pengchujin/aerial-tv#还原)
