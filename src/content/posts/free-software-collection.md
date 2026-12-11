---
title: 那些免费又好用的软件，真能替掉付费工具吗？22 个逐个说
pubDatetime: "2026-12-11T10:00:00.000Z"
description: Blender、OBS、7-Zip、LocalSend、KeePassXC、Stirling PDF、Ollama……按剪辑、压缩、同步、密码、笔记、本地 AI 六大场景，整理 22 个免费（多数开源）的实用软件，每个都给官网、讲清能干什么、以及为什么值得换。
author: 小吒
tags:
  - 免费工具
  - 开源
  - 软件推荐
draft: false
ogImage: "/images/free-software-collection-real.webp"
coverAlt: "桌面上排列的多个免费开源软件图标与工具界面"
enSlug: "free-software-collection"
---

剪辑软件一年几千，PDF 编辑器按月订阅，解压工具弹广告，传个文件还要先传服务器。

这些钱和功能，其实很多免费软件就能给你——而且不少是开源的，数据不用交给别人。

这篇按六个真实场景整理 22 个我筛过的免费软件：能替掉什么、官网在哪、为什么值得换，一次说清。全是能在自己电脑上跑的桌面工具；想搭服务器自托管的，看这篇的姊妹篇《[自托管 20 个必备开源应用](/article/self-host-apps/)》。

## 一、能替掉几千块正版的大件

先说最占预算的那几个。这几个不是"免费版的阉割品"，而是专业人士真在用的完整工具。

### Blender

- ✅ 3D 建模、雕刻、绑定、动画、渲染、合成、剪辑一条龙，完全免费，商用也不收费
- ✅ 对标的是每年几千上万的商业 3D 软件，功能不是"够用"，是专业工作室真在用
- ✅ 官网：https://www.blender.org

### Krita

- ✅ 专为画师做的数字绘画软件，笔刷引擎、压感、混色、笔迹延迟都做了针对优化
- ✅ 不追求"什么都能干"，只把画画这件事做透，很多职业插画师拿它当主力
- ✅ 官网：https://krita.org

### Inkscape

- ✅ 矢量绘图，做 Logo、图标、示意图、印刷品都行，输出标准 SVG
- ✅ SVG 是开放格式——你做的东西不会被锁在某个软件的私有格式里
- ✅ 官网：https://inkscape.org

### LibreOffice

- ✅ 完整办公套件：文字、表格、演示、绘图、数据库、公式六个组件
- ✅ docx / xlsx / pptx 都能正常打开保存，日常写文档做表格感知不到区别
- ✅ 官网：https://www.libreoffice.org

## 二、剪片、录屏、转码、修音

### OBS Studio

- ✅ 录屏和直播的行业标准，多场景切换、多路采集、实时混音、滤镜全都有
- ✅ 游戏主播和网课老师几乎都在用它，收费录屏软件在功能上很难超过
- ✅ 官网：https://obsproject.com

### HandBrake

- ✅ 视频转码工具：把大视频压小、换格式、裁切、加字幕、批量处理都靠它
- ✅ 手机拍的 4K 素材动辄几个 G，压一遍体积能小一大截，画质损失肉眼很难看出
- ✅ 本地处理，不上传，官网：https://handbrake.fr

### Audacity

- ✅ 音频录制和编辑：降噪、去背景音、剪切、变速、批量处理
- ✅ 播客和配音常用工具，降噪功能救过一堆在出租屋里录音的人
- ✅ 官网：https://www.audacityteam.org

## 三、每天都会点开的小工具

### 7-Zip

- ✅ 压缩解压，7z / zip / rar / tar 几乎所有格式都支持，压缩率比很多收费软件还高
- ✅ 界面二十年没怎么改，长得像 2005 年的软件，但一直好用
- ✅ 官网：https://www.7-zip.org

### ShareX

- ✅ 截图录屏工具：区域截图、滚动截图、OCR 取字、自动上传、GIF 录制，全免费
- ✅ 功能密度高到离谱——很多付费截图工具只做了它一小部分
- ✅ 官网：https://getsharex.com

### LocalSend

- ✅ 同一个局域网里传文件，手机、电脑、平板互通，不经过任何服务器
- ✅ 相当于跨平台版 AirDrop，传几个 G 的视频不用等上传，也没有大小限制
- ✅ 官网：https://localsend.org

### Rufus

- ✅ 做启动 U 盘：把 Windows 或 Linux 镜像写进 U 盘，几分钟搞定
- ✅ 重装系统、装 Linux、做 PE 盘，体积最小、最不用学的那个
- ✅ 官网：https://rufus.ie

### Stirling PDF

- ✅ 本地跑的 PDF 工具箱：合并、拆分、压缩、加密、OCR、格式转换、加水印，几十个功能
- ✅ 关键是文件跑在自己电脑上不上传——网上那些免费 PDF 站，你的合同是要传到别人服务器上的
- ✅ 核心代码 MIT 开源，自托管免费；云端和自动化流水线有免费额度限制，别当"完全无限"用
- ✅ 官网：https://www.stirling.com ／ 仓库：https://github.com/Stirling-Tools/Stirling-PDF

### KeePassXC

- ✅ 本地密码管理器：所有密码存在一个加密文件里，不上云，自己保管
- ✅ 主流密码管理器都是订阅制，一年几十到上百；它是买断思路——一次都不用付
- ✅ 跟自托管的 Vaultwarden 不同，它不用你跑服务器，一个文件就能带走（自建服务看《[Vaultwarden 自托管密码管理器](/article/bitwarden-self-host/)》）
- ✅ 官网：https://keepassxc.org

## 四、把资料管住

### Joplin

- ✅ 笔记软件，支持 Markdown，能端到端加密，可以同步到自己的网盘
- ✅ 笔记存在自己的存储里，不是某家公司的服务器——那家哪天倒闭了，笔记还在
- ✅ 官网：https://joplinapp.org

### Zotero

- ✅ 文献管理：一键抓取网页上的论文信息，自动生成引用格式，写论文时直接插入
- ✅ 手动整理参考文献有多痛，写过论文的人都懂，它把这个环节省掉了
- ✅ 官网：https://www.zotero.org

### Anki

- ✅ 间隔重复记忆卡片，按遗忘曲线安排复习，背单词、背考点、记专业知识都行
- ✅ 算法是公开的，被研究过很多次；付费记忆软件的底层逻辑大多来自它
- ✅ 官网：https://apps.ankiweb.net

### Calibre

- ✅ 电子书管理：格式转换、元数据整理、推送到阅读器，一套全包
- ✅ 手里有几百本电子书的人，最后基本都会装它
- ✅ 官网：https://calibre-ebook.com

### Syncthing

- ✅ 设备之间直接同步文件，点对点，不经过任何服务器
- ✅ 解决的是：一台台式机、一台笔记本、一部手机，怎么让某个文件夹在三处都一样
- ✅ 官网：https://syncthing.net

## 五、在自己电脑上跑 AI

### Ollama

- ✅ 一条命令在本机跑大模型，下载、运行、切换全在终端完成
- ✅ 不联网也能用，对话内容不出本机，想试本地模型从它开始最省事
- ✅ 官网：https://ollama.com ／ 本站教程：《[Ollama 本地部署大模型完全指南](/article/ollama-local-llm/)》

### Open WebUI

- ✅ 给本地模型套一个网页界面，能对话、能传文件、能建知识库，用起来像常见聊天工具
- ✅ Ollama 只有命令行，很多人卡在这一步；装上它，本地模型就有了一个能日常用的壳
- ✅ 官网：https://openwebui.com

## 六、画图、画流程、看数据

### Penpot

- ✅ 开源界面设计协作平台，浏览器里直接用，多人实时编辑
- ✅ 对标按月订阅的设计工具，团队小、预算紧的时候它能顶上去
- ✅ 官网：https://penpot.app

### DBeaver

- ✅ 数据库管理工具：MySQL、PostgreSQL、SQLite、Oracle、SQL Server 都能连
- ✅ 一个界面管所有数据库，写 SQL、看表结构、导数据；社区版免费，功能已经够用
- ✅ 官网：https://dbeaver.io

## 常见问题

### 这些软件真的全免费吗？

绝大多数是免费的，而且开源，下载使用不需要花钱。付钱的地方主要在云服务和自动化功能上，挑之前先看清楚属于哪一类。

- ✅ 绝大多数是免费且开源（GPL / MIT / AGPL 等），下载使用不花钱
- ✅ 要留意的是少数"开源核心 + 商业云服务"模式，比如 Stirling PDF：自己部署免费，用它的云端和自动化流水线有免费额度
- ✅ 下载一律走上面给的官网，别从第三方"高速下载站"下，那些最爱塞捆绑软件

### 免费软件会不会在功能上差一截？

这里面不少反而是所在品类的标杆，省掉的是授权费，不是功能。要权衡的主要是上手门槛和自己查文档的时间。

- ✅ 这 22 个里有不少是所在品类的行业标准——OBS 是直播录屏的标准，Blender 被专业工作室用，7-Zip 的压缩率高于很多收费工具
- ✅ 它们省掉的是授权费，不是功能；代价往往是界面朴素、没有的正版"售后服务"，得自己查文档
- ✅ 真要挑毛病：部分软件上手曲线陡（Blender、DBeaver），但网上的教程资源非常充分

### 和自托管应用有什么区别？

简单说，这篇是装在自己电脑上用的桌面软件，装完就能跑；自托管那篇是跑在服务器上的服务，全家设备都能访问，但要自己维护。按你的需求选。

- ✅ 这篇是**装在自己电脑上用**的桌面软件，装完就能用，不用配服务器
- ✅ 《[自托管 20 个必备开源应用](/article/self-host-apps/)》那篇是**跑在服务器上**的服务，全家设备都能访问，但要自己维护
- ✅ 想零门槛先换掉付费工具，从这篇开始；想掌控全家数据，再看自托管那篇

## 资源汇总

- Blender：https://www.blender.org
- Krita：https://krita.org
- Inkscape：https://inkscape.org
- LibreOffice：https://www.libreoffice.org
- OBS Studio：https://obsproject.com
- HandBrake：https://handbrake.fr
- Audacity：https://www.audacityteam.org
- 7-Zip：https://www.7-zip.org
- ShareX：https://getsharex.com
- LocalSend：https://localsend.org
- Rufus：https://rufus.ie
- Stirling PDF：https://www.stirling.com
- KeePassXC：https://keepassxc.org
- Joplin：https://joplinapp.org
- Zotero：https://www.zotero.org
- Anki：https://apps.ankiweb.net
- Calibre：https://calibre-ebook.com
- Syncthing：https://syncthing.net
- Ollama：https://ollama.com
- Open WebUI：https://openwebui.com
- Penpot：https://penpot.app
- DBeaver：https://dbeaver.io

功能描述来自各项目官网，官网地址核对日期 2026-12-11。免费政策和额度会变，下载前以官网当前说明为准。

不用一次性全换。先挑你最常打开的那一个——比如每次弹广告的解压工具、按月付费的 PDF 编辑器——换成这里的对应软件，试一周。真顺手了，再换下一个。

觉得有用就转给还在为订阅费纠结的朋友；你自己在用的好工具，欢迎留言补进这份清单。
