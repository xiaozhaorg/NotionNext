---
title: 阿里云 ESA 免费版：不限流量的海外 CDN，长期能白嫖吗
pubDatetime: "2026-12-21T00:00:00.000Z"
description: 阿里云边缘安全加速 ESA 免费版长期免费、不限流量、无需邀请码，把 CDN、WAF、DDoS 防护和边缘函数打包在一起。这篇讲清免费版到底免在哪、怎么三步开通、中国大陆为什么用不了，以及与 EdgeOne、Cloudflare 该怎么选。
author: 小吒
tags:
  - CDN
  - 免费工具
  - 白嫖
  - 阿里云
draft: false
sourceUrl: "https://xiaozha.org/article/aliyun-esa-free-cdn"
ogImage: "/images/aliyun-esa-free-cdn-real.webp"
coverAlt: "全球网络节点与数据安全加速示意图"
enSlug: "aliyun-esa-free-cdn"
---

Cloudflare 免费，但国内访问慢半拍；腾讯云 EdgeOne 国内快，可免费流量只有 10GB。

如果你要的是**海外访问加速、又不想被流量计费绑住**，还有个选择值得看——阿里云 ESA 免费版。

它把 CDN、WAF、DDoS 防护、边缘函数、DNS 塞进一个产品，免费版官方写明「长期免费、不限流量、无需邀请码」。听着很香，但有一条限制必须先说清，否则容易踩坑。

## 一、ESA 是什么

ESA 全称 Edge Security Acceleration，边缘安全加速，前身是阿里云的 DCDN。

它不是单纯的 CDN，而是把一堆东西打包在一起：

- **CDN 加速**：全球节点分发静态资源
- **WAF**：拦 SQL 注入、XSS、恶意扫描
- **DDoS 防护**：平台级清洗
- **边缘函数**：在边缘节点跑 JavaScript
- **DNS 与证书**：免费 SSL、智能解析

对个人站点来说，最值钱的是它把「加速 + 防护」合到一处，不用 CDN 一家、WAF 一家地东拼西凑。

## 二、免费版到底免在哪

先把最关键的一句放最前面：**免费版长期免费、不限流量，不需要邀请码，也不需要做任何任务。**

这是阿里云国际站活动页的原话——Entrance 版「Eternal-Free」「Unlimited free traffic (no SLA)」「No redemption codes required, and no tasks to unlock」，随时可去控制台添加站点开通。

摊开看免费版给你什么：

- **长期免费**：不是试用一个月，是永久免费档
- **不限流量**：不按 GB 计费，这是它和 EdgeOne 免费版最大的差别
- **无需邀请码**：不用找人助力、不用拉新
- **全球加速**：覆盖中国大陆以外的全球区域
- **免费证书**：SSL/TLS 全链路，自动签发
- **基础防护**：平台级 DDoS、智能防刷、基础 Bot 管理
- **边缘函数**：每天 10 万次请求额度
- **日志与数据分析**：基础统计可用

对一堆按流量收费的 CDN 来说，「不限量 + 不花钱」这两条叠在一起，确实能省不少。

## 三、最重要的一条限制：不含中国大陆

这条必须单独讲，否则你会白忙一场。

**免费版的加速区域不包含中国大陆。**

官方活动页写得很直白：CDN in global regions (exclude the regions in the Chinese mainland)。也就是说，它加速的是海外访问——你的访客主要在海外、或者你的站是面向海外的业务，用它才对路。

如果你的访客主要在国内，免费版帮不上忙，该用 EdgeOne 或备案后的国内 CDN。

一句话给自己定位：**访客在海外选 ESA 免费版，访客在国内选 EdgeOne，两头都要就各配一套。**

## 四、三步开通

国际站免费版不需要邀请码，直接开：

**1. 进控制台**——打开 ESA 控制台（入口见文末），用阿里云国际站账号登录，没有就先注册。

**2. 添加站点**——填入你的域名，按提示完成归属验证（一般是加一条 DNS 记录）。

**3. 选 Entrance 套餐**——套餐选择页挑免费版（Entrance），确认后按指引把域名 CNAME 到它给的地址，等 DNS 生效即可。

全程不用找人助力、不用填邀请码。

## 五、免费版能干什么、不能干什么

能干的事前面说了——加速、防护、证书、边缘函数都给。

但要把丑话说前头：

- **没有 SLA**：官方明写「no SLA」，免费版不承诺可用性，别把核心生产业务全押上去
- **仅供测试定位**：中国站把免费版定义为「仅供个人、企业非核心业务测试使用，不支持大流量业务」；国际站虽不限流量，但同样不承诺 SLA
- **规则配额少**：缓存、安全、回源等规则各 5 条，复杂场景不够用
- **不含中国大陆**：再说一遍，这是最容易忽略的一条

所以合理用法是：个人站、海外博客、测试环境、非核心业务，拿它白嫖很划算；真金白银的核心业务，老老实实上付费档。

## 六、和 EdgeOne、Cloudflare 怎么选

三者的分界其实挺清楚：

- **ESA 免费版**：访客在海外、要不限流量、要加速+防护一体 → 选它
- **EdgeOne**：访客在国内、要国内节点速度、10GB 免费流量够用 → 选它
- **Cloudflare**：要全球生态、丰富功能和成熟文档 → 选它

ESA 免费版和 EdgeOne 免费版不是替代关系，是管不同方向的——一个补海外，一个补国内。预算为零的个人站，完全可以两个都上，各管一段。

## 资源汇总

- ESA 免费版开通入口：https://esa.console.aliyun.com/commonBuy
- 免费版领取说明（官方文档）：https://www.alibabacloud.com/help/doc-detail/2936616.html
- 套餐功能对比：https://www.alibabacloud.com/help/edge-security-acceleration/esa/product-overview/package-function-comparison
- 免费活动页（国际站）：https://www.alibabacloud.com/campaign/esa-referral-program
- ESA 产品文档：https://help.aliyun.com/zh/edge-security-acceleration/esa

## FAQ

### ESA 免费版真的永久免费吗？
国际站 Entrance 版官方标注「Eternal-Free」，长期免费档，不限流量、无需邀请码。但无 SLA，不承诺可用性。

### 国内访客能用吗？
免费版加速区域不含中国大陆。国内访客请用 EdgeOne 或国内 CDN。

### 需要邀请码或者拉新吗？
不需要，直接控制台开通。

### 免费版流量真的不限？
国际站 Entrance 版官方写「Unlimited free traffic」。但中国站免费版定位是测试用途、不支持大流量业务，别当生产环境核心用。

### 和 EdgeOne 免费版选哪个？
访客在海外选 ESA，访客在国内选 EdgeOne。两者覆盖方向不同，可同时用。

---

*本文数据核对于 2026-12-21，来自阿里云官方活动页与产品文档。免费政策可能调整，开通前请以官方页面当前说明为准。*
