---
title: "别再为打一页纸专门开电脑了，USB 打印机挂上去全家都能直接打"
pubDatetime: "2026-12-24T03:00:00.000Z"
description: "打印机插在台式机上，你拿着笔记本或手机想打点东西，只好先开电脑、把文件传过去，再回来按打印。cups-web 把家用 USB 打印机变成局域网里的网页打印服务，浏览器里上传预览、选页码双面，手机走 AirPrint 也能直接打。这篇写清楚怎么装、两套密码分别管什么、特权容器和 USB 映射的坑。"
author: 小吒
tags:
  - 开源工具
  - Docker
  - NAS
  - 效率工具
  - 打印
draft: false
sourceUrl: "https://xiaozha.org/article/cups-web-home-print-server"
ogImage: "/images/cups-web-home-print-server-real.webp"
coverAlt: "cups-web 网页打印服务界面示意图"
enSlug: "cups-web-home-print-server"
---

打印机插在书房那台台式机上，你在客厅拿着平板想打一张单子。

只好起身去开机，等它慢悠悠进系统，把文件用微信传过去，再回到电脑前点打印。打完还得记得把文件删了。就为一页纸，折腾五分钟。

要是家里有台常年开着的 NAS 或小主机，打印机插在它上面，这事本该简单得多。cups-web 做的就是这层转换。项目在 [GitHub](https://github.com/hanxi/cups-web)，作者主页有[项目网站](https://hanxi.cc/cups-web/)，到 2026-12-24 查是 1,904 个星、227 个 fork、4 个未关闭的 Issue，最新正式版 v0.3.0 前一天刚发，Go 加 Vue 3，MIT 许可。

## 浏览器里先看清再打，这事比想象中重要

它给 CUPS 套了个网页界面，顺便把文档转换也做了。PDF、Office、OFD、图片、文本都能直接拖进浏览器，先在预览里看分页、字体和图片位置，再选页面范围、纸张、缩放、份数和双面方式，满意了才提交。

页面范围支持 `1-3,5` 这种写法。换打印机时要重新核对驱动选项，纸张或分辨率不全可以先点「刷新选项」。预览这步我是真喜欢，以前最怕的是打出来才发现表格被截成两半，一不留神白费一张纸。

调好的打印设置能存成预置，下次选一下就行。打印记录里还留着原文件，没出纸或者打歪了直接点重打，不用重新找文件。照片队列支持定时打印，最多 100 张 JPG、PNG 或 GIF，按每天每周每月循环出，给家里小朋友洗照片挺顺手。一体机的话还能在网页里扫多页 PDF，平板逐页确认，送稿器按装纸量填页数就能合成一份文件。

网页打的是「我主动传文件」这条路。手机上的照片、备忘录里的内容想直接送打印机，走的是另一条。cups-web 默认 Compose 里带了 Avahi，局域网里能广播 AirPrint，iPhone 和 iPad 在分享菜单里直接选打印机就行，不用装任何 App。飞牛 fnOS 的用户更省事，项目文档里给了 FPK 安装包，图形界面点几下就起来了。

## 装的时候只需要记住两件事

从[正式版附件](https://github.com/hanxi/cups-web/releases/latest)下载 `docker-compose.yml` 放到空目录，同目录建 `.env`，把 `CUPSPASSWORD` 从默认的 `print` 改掉，然后 `docker compose up -d`。默认 AIO 镜像在一个容器里跑 Web、CUPS 和 Agent，USB、扫描、驱动管理、Windows 共享打印机都收进来了。

第一件事是别把两套账号搞混。631 端口是 CUPS 自己的管理页，账号 `print`，密码取自 `.env` 里的 `CUPSPASSWORD`，打印机是在这里添加并共享的。1180 端口才是 cups-web 的网页，首次用 `admin` / `admin` 登录，进去第一件事改密码。很多人卡在「网页里看不到打印机」，八成是压根没去 631 里把队列加好。

第二件事是看清这个容器的权限。默认 AIO 跑在特权容器里，用宿主网络去够 USB 和局域网设备，文档自己写得很直白，只适合部署在可信主机上，631 和 1180 两个端口别往公网放。你要是本来就有台 CUPS 打印服务器，没必要再起一套，用 `docker-compose.web.yml` 挂过去就行，TCP 填容器能访问的地址，或者挂载 `/var/run/cups` 走 Unix Socket。嫌特权容器碍事，可以用 `docker-compose.socket.yml` 分体部署，只有 CUPS 容器拿特权。

## 真出问题时，去哪找

USB 认不到，先确认 `/dev/bus/usb` 和 `/run/udev` 挂进去了。AirPrint 在手机上搜不到，多半是局域网组播被挡，去 CUPS 日志里翻 Avahi 和 D-Bus 的报错，文档特意提醒别挂宿主机的 D-Bus Socket。

提交成功却不出纸，说明 CUPS 已经收下任务了，先别急着重提交。跑 `docker compose exec cups lpstat -o` 看队列里压着什么，再检查是不是暂停、缺纸或缺墨，重复点反而会攒出一摞任务。

文档转换报缺字，是服务器或浏览器少了对应字体，管理页里装一下字体或确认替换后再核对版式。还有个容易忽略的差别，Web Lite 版把转换放在浏览器里做，服务端只收成品 PDF，定时任务和服务端转换都没有，想要这些得用完整版。

项目在 [github.com/hanxi/cups-web](https://github.com/hanxi/cups-web)，部署与迁移看 [quick-start.md](https://github.com/hanxi/cups-web/blob/master/docs/quick-start.md)，排错看 [faq.md](https://github.com/hanxi/cups-web/blob/master/docs/faq.md)，安装包去 [Releases](https://github.com/hanxi/cups-web/releases/latest) 拿。上面这些数字核对于 2026-12-24。
