<div align="center">

<img src="apps/web/public/icons/icon-512.png" width="120" alt="Orange Cloud" />

# Orange Cloud

**A native Cloudflare client for iPhone, iPad, Apple Watch, Android & HarmonyOS — sign in with OAuth, no API tokens to paste.**

<a href="https://appgallery.huawei.com/app/detail?id=ltd.zhe.orange_cloud"><img src="apps/web/public/appgallery/black.png" alt="Get Orange Cloud for HarmonyOS on AppGallery" height="54" /></a>

<a href="https://trendshift.io/repositories/53962" target="_blank"><img src="https://trendshift.io/api/badge/trendshift/repositories/53962/daily?language=Swift" alt="#3 Swift Repository Of The Day" height="20" /></a>
<a href="https://atomgit.com/chen2he/orange-cloud"><img src="https://atomgit.com/chen2he/orange-cloud/star/badge.svg" alt="AtomGit Stars" height="20" /></a>

[Website](https://o-c.do) · [AtomGit](https://atomgit.com/chen2he/orange-cloud) · [Privacy](https://o-c.do/privacy) · [Terms](https://o-c.do/terms) · [Telegram](https://t.me/orange_cloud_channel) · [Ko-fi](https://ko-fi.com/chen2he)

[English](#english) | [中文](#中文)

</div>

> [!IMPORTANT]
> **Orange Cloud is currently unavailable on the App Store and Google Play** (December 19, 2026)
>
> - **App Store:** Apple has terminated our developer account, citing section 3.2(f) of the Apple Developer Program License Agreement. We appealed, but Apple did not give us a specific reason.
> - **Google Play:** the app was removed after Orange, the French telecom operator, repeatedly complained that our app's name contains the word "Orange" and infringes its trademark. We had explained that "Orange Cloud" refers only to Cloudflare's proxy service, which Cloudflare shows as an orange cloud icon.
> - **Refunds:** the stores do not give us buyers' contact details, so we cannot reach you individually. Please request a refund from [Apple](https://reportaproblem.apple.com/) or [Google Play](https://support.google.com/googleplay/answer/15574897) yourself, and check that any subscription is cancelled. Purchases made on our website are not affected; we will email those users.
> - **What's next (updated December 27, 2026):** our plans have changed. Orange Cloud will not be transferred to another company, and we no longer plan to bring it back to the App Store. If you want to manage Cloudflare from your iPhone, we suggest [c0nsole](https://c0nsole.com), now in TestFlight beta. It is a separate, closed-source app written from scratch by All Right LLC, not a new version of Orange Cloud, and its code is not in this repository.
> - **Already paid on the App Store or Google Play?** You are welcome to email your proof of purchase to [support@zhe.ltd](mailto:support@zhe.ltd). Once the new app is released, we will send you a redemption code. This also applies if you have already received a refund. Please hide payment card details.
>
> We sincerely apologize that we cannot continue to provide the service to you for now.
>
> **[Read the full notice and sign up to hear when the new app is out →](https://o-c.do/notice)**

> [!IMPORTANT]
> **Orange Cloud 目前已从 App Store 和 Google Play 下架**（2026 年 12 月 19 日）
>
> - **App Store：** Apple 依据《Apple Developer Program 许可协议》第 3.2(f) 条终止了我们的开发者账户。我们提出过申诉，但 Apple 没有给出具体原因。
> - **Google Play：** 法国电信运营商 Orange 多次投诉，称我们的应用名称包含「Orange」一词，侵犯了他们的商标，应用因此被下架。我们此前已作出解释：「Orange Cloud」仅指 Cloudflare 的代理（Proxy）服务，它在 Cloudflare 中以橙色云朵图标表示。
> - **退款：** 商店不会向我们提供购买者的联系方式，我们无法逐一通知。请自行向 [Apple](https://reportaproblem.apple.com/) 或 [Google Play](https://support.google.com/googleplay/answer/15574897) 申请退款，并确认订阅已取消。在官网购买的用户不受影响，我们会通过邮件通知。
> - **后续安排（2026 年 12 月 27 日更新）：** 安排有所调整。Orange Cloud 不会转让给其他公司，我们也不再计划让它重新上架 App Store。如果你想在 iPhone 上管理 Cloudflare，推荐使用 [c0nsole](https://c0nsole.com/zh-Hans)，目前正在进行 TestFlight 测试。它是 All Right LLC 从零开发的一款独立的闭源应用，不是 Orange Cloud 的新版本，代码也不在本仓库中。
> - **曾在 App Store 或 Google Play 付费？** 欢迎将购买凭证发送至 [support@zhe.ltd](mailto:support@zhe.ltd)，新应用上架后，我们会为你提供兑换码。即使你已经获得退款，也同样可以领取。请遮住银行卡信息。
>
> 对于目前无法继续为你提供服务，我们致以诚挚的歉意。
>
> **[查看完整说明，并登记新应用上架通知 →](https://o-c.do/zh-Hans/notice)**

---

## English

Orange Cloud is a native third-party Cloudflare management app for Apple devices, Android, and HarmonyOS. It signs you in through Cloudflare's official **OAuth 2.0 + PKCE** flow — there's no API token to copy and paste. The iPhone, iPad, and Apple Watch app is built with Swift and SwiftUI, with iOS 17 as its baseline and newer system capabilities added progressively.

<div align="center">
<img src="apps/web/public/shots/en/01_dashboard.jpg" width="230" alt="Dashboard" />
<img src="apps/web/public/shots/en/02_analytics.jpg" width="230" alt="Analytics" />
<img src="apps/web/public/shots/en/06_workers_tail.jpg" width="230" alt="Workers live tail" />
</div>

### iOS features

- **OAuth 2.0 + PKCE sign-in** with per-scope permission selection, one-tap re-authorization; tokens live in the Keychain only, and multiple Cloudflare accounts can stay signed in side by side.
- **Domains & Network** — zone list, full DNS record CRUD, Cache Rules, Load Balancing, Bulk Redirects, Purge Cache by URL, Global Traffic Map, one-tap proxy toggle, and zone settings.
- **Developer Platform** — aggregated tab for Workers & Pages. View script details, **create & deploy** resources directly. Real-time log streaming (`wrangler tail`-style WebSocket trace) with a Live Activity on the Lock Screen and in the Dynamic Island. Snippets support (view, edit, and create zone-level edge code).
- **Storage & AI** — R2 object storage (natively integrated into the iOS **Files app**), D1 SQL console, KV key-value management, and **On-device AI** capabilities.
- **Security & Zero Trust** — WAF custom rules (full editor), Domain Security (SSL / Transform Rules / IP Access Rules), Zero Trust settings, and Cloudflare Tunnel status.
- **Analytics** — zone traffic via the GraphQL Analytics API, rendered with Swift Charts (24-hour for free, 7-day / 30-day with Pro).
- **Apple Watch app** — your domains and 24-hour requests on your wrist, with watch-face complications.
- **Deep system integration** — Home Screen and Lock Screen widgets, Control Center controls, Siri / App Intents, Spotlight indexing, background token refresh, and an iPad split-view layout.
- **Localized** in 13 languages: English, 简体中文, 繁體中文（台灣）, 繁體中文（香港）, 日本語, Español (México), 한국어, Português (Brasil), Português (Portugal), Deutsch, Français, العربية, and Türkçe.

### Free, Pro, and open source

The app is free with a single account and the complete Domains / DNS toolset. A Pro subscription — or a one-time purchase — in the official build unlocks multiple accounts, the Storage tab (R2 / D1 / KV), live Workers logs, WAF, Tunnel, Snippets, and 7-day / 30-day analytics. Every Home Screen and Lock Screen widget, the Apple Watch app, and all Siri shortcuts stay free.

This repository is licensed under **AGPL-3.0 + Commons Clause**. You're free to build the app for yourself — adding the `OPENSOURCE_UNLOCKED` compilation condition unlocks **every** Pro feature in your own build at no cost. The Commons Clause only forbids selling the software commercially; everything else the AGPL allows. See [LICENSE](LICENSE), [TRADEMARK.md](TRADEMARK.md), and [CLA.md](CLA.md) for the details.

### Repository layout

```
orange-cloud/
├── apps/
│   ├── ios/        # The iOS / iPadOS / watchOS app (Swift / SwiftUI, Xcode project)
│   ├── android/    # The Android client (Kotlin / Jetpack Compose) — feature-complete
│   ├── harmonyos/  # The HarmonyOS client (ArkTS / ArkUI) — on AppGallery
│   └── web/        # Landing page + OAuth callback relay (Next.js on Cloudflare Workers)
├── package.json    # pnpm workspaces root
└── turbo.json
```

### Android

A native **Kotlin + Jetpack Compose** client lives in [`apps/android/`](apps/android/README.md). It carries iOS's design language and OAuth-first approach, rebuilt the Android-native way rather than mirrored screen for screen. It is now feature-complete and aligned with iOS:

- **OAuth 2.0 + PKCE** multi-account sign-in, with tokens kept in the Android Keystore.
- **Domains, Network & Analytics** (GraphQL + hand-drawn charts, Global Traffic Map, Cache Rules, Purge Cache).
- **Developer Platform** — Workers & Pages with resource creation and live log tailing via an ongoing notification.
- **Storage** — R2 (browse / upload / download), D1 (SQL console plus table browsing and row editing), and KV.
- **Security & Zero Trust** — WAF custom rules (create / toggle / delete), Domain Security, and Cloudflare Tunnel.
- **Android touches** — Material You dynamic color over the daybreak theme, an adaptive two-pane layout for tablets and foldables, home-screen shortcuts, a Quick Settings tile, predictive back, and per-app language — localized in the same 13 languages.

The open-source story matches iOS: the `oss` build flavor unlocks every Pro feature at no cost.

### HarmonyOS

The native **ArkTS + ArkUI** client lives in [`apps/harmonyos/`](apps/harmonyos/). It is available as **橙云** on [Huawei AppGallery](https://appgallery.huawei.com/app/detail?id=ltd.zhe.orange_cloud) for HarmonyOS 6.0 and later. It uses Cloudflare OAuth 2.0 + PKCE and supports domains and DNS, traffic analytics, Workers and Pages, R2 / D1 / KV storage, WAF and security rules, tunnels, and home-screen service cards. Core features are free; optional Pro subscriptions and a lifetime purchase are offered through Huawei's in-app purchase system.

The repository is also [hosted on AtomGit](https://atomgit.com/chen2he/orange-cloud) for the Chinese open-source community.

### Community

Follow the [Telegram channel](https://t.me/orange_cloud_channel) for release notes, news, and announcements.

If Orange Cloud is useful to you, you can support the project on [Ko-fi](https://ko-fi.com/chen2he) ☕. It's entirely optional — the app stays free and open source either way.

### Another app from the developer

[usAge](https://tryusage.app) puts your AI service usage in one place. See how much of your Codex, Claude, Cursor, and other limits you have used, when they reset, and what balance remains. Home screen widgets keep the numbers in view; service credentials stay on your device.

### Building from source

1. **Xcode 26 or later.** Open `apps/ios/Orange Cloud/Orange Cloud.xcodeproj`. The app targets iOS 17 and watchOS 10.6, with an embedded Apple Watch companion app.
2. Create your own **Cloudflare OAuth client** and deploy your own callback relay (see [`apps/web/`](apps/web/README.md)) — the official client ID and the `o-c.do` relay are not available to third-party builds.
3. Add `OPENSOURCE_UNLOCKED` to the main target's `SWIFT_ACTIVE_COMPILATION_CONDITIONS` for the full feature set.
4. Change the Bundle ID, App Group, and signing team to your own.

Full details, including the contribution workflow and CLA, are in [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 中文

Orange Cloud 是一款面向 Apple 设备、Android 与 HarmonyOS 的原生 Cloudflare 第三方管理客户端。它通过 Cloudflare 官方 **OAuth 2.0 + PKCE** 流程登录——无需手动复制粘贴 API Token。其中 iPhone、iPad 与 Apple Watch 版使用 Swift 和 SwiftUI 构建，以 iOS 17 为基线，并在支持的设备上渐进增强新系统能力。

<div align="center">
<img src="apps/web/public/shots/zh-Hans/01_dashboard.jpg" width="230" alt="概览" />
<img src="apps/web/public/shots/zh-Hans/02_analytics.jpg" width="230" alt="流量分析" />
<img src="apps/web/public/shots/zh-Hans/06_workers_tail.jpg" width="230" alt="Workers 实时日志" />
</div>

### iOS 功能

- **OAuth 2.0 + PKCE 登录**，按 scope 勾选授权，支持一键重授权；Token 仅存 Keychain，支持多个 Cloudflare 账号并存切换。
- **域名与网络**——域名列表、DNS 记录增删改查、缓存规则、负载均衡、批量重定向 (Bulk Redirects)、按 URL 清理缓存、全球流量地图、一键代理开关及域名设置。
- **开发者平台 (Developer Platform)**——聚合 Workers 与 Pages。支持查看脚本详情，**直接创建与部署**资源；实时日志流（类似 `wrangler tail` 的 WebSocket trace），配合锁屏与灵动岛 Live Activity。支持 Snippets（边缘代码查看、编辑与新建）。
- **存储与 AI**——R2 存储桶与对象浏览（已原生挂载至 iOS **「文件」App**）、D1 SQL 查询控制台、KV 键值管理以及**设备端 AI** 体验。
- **安全与 Zero Trust**——WAF 自定义规则（完整编辑器）、域名安全（SSL / Transform Rules / IP 访问规则）、Zero Trust 设置以及 Cloudflare 隧道状态。
- **流量分析**——基于 GraphQL Analytics API，用 Swift Charts 绘制图表（24 小时免费，7 天 / 30 天需 Pro）。
- **Apple Watch App**——在手腕上查看域名与 24 小时请求，并支持表盘 complication。
- **系统深度集成**——主屏与锁屏小组件、控制中心控件、Siri / App Intents、Spotlight 索引、后台 Token 静默刷新、iPad 双栏布局。
- **13 语言本地化**：简体中文、繁體中文（台灣）、繁體中文（香港）、English、日本語、Español（墨西哥）、한국어、Português（巴西）、Português（葡萄牙）、Deutsch、Français、العربية、Türkçe。

### 免费、Pro 与开源

App 免费版支持单账号与完整的域名 / DNS 功能。在官方版中，Pro 订阅（或一次性买断）可解锁多账号、存储 Tab（R2 / D1 / KV）、Workers 实时日志、WAF、隧道、Snippets，以及 7 天 / 30 天流量分析。所有主屏与锁屏小组件、Apple Watch App 以及全部 Siri 捷径始终免费。

本仓库采用 **AGPL-3.0 + Commons Clause** 许可：自行编译自用完全自由——为自编译构建添加 `OPENSOURCE_UNLOCKED` 编译条件，即可零成本解锁**全部** Pro 功能。Commons Clause 仅限制将本软件用于商业销售，AGPL 允许的其余权利不受影响。详见 [LICENSE](LICENSE)、[TRADEMARK.md](TRADEMARK.md) 与 [CLA.md](CLA.md)。

### 仓库结构

```
orange-cloud/
├── apps/
│   ├── ios/        # iOS / iPadOS / watchOS App（Swift / SwiftUI，Xcode 工程）
│   ├── android/    # Android 客户端（Kotlin / Jetpack Compose）——功能完整
│   ├── harmonyos/  # HarmonyOS 客户端（ArkTS / ArkUI）——已上架华为应用市场
│   └── web/        # 落地页 + OAuth 回调中转（Next.js on Cloudflare Workers）
├── package.json    # pnpm workspaces 根
└── turbo.json
```

### Android 版

原生 **Kotlin + Jetpack Compose** 客户端位于 [`apps/android/`](apps/android/README.md)。它延续 iOS 的设计语言与「OAuth 免贴 Token」理念，以 Android 原生方式重写。目前功能已全面爆发对齐 iOS 版本：

- **OAuth 2.0 + PKCE** 多账号登录，Token 仅存 Android Keystore。
- **域名、网络与流量分析**（GraphQL + 自绘图表、全球流量地图、缓存规则、按 URL 清缓存）。
- **开发者平台**——Workers 与 Pages 支持创建、部署及实时日志（常驻通知）。
- **存储**——R2（浏览 / 上传 / 下载）、D1（SQL 控制台，含表浏览与行编辑）、KV。
- **安全与 Zero Trust**——WAF 自定义规则（完整编辑器）、域名安全配置与 Cloudflare 隧道。
- **Android 特色**——晨昏主题之上的 Material You 动态取色、平板与折叠屏自适应双栏、主屏长按快捷、快速设置磁贴、predictive back、每应用语言——同样本地化为 13 种语言。

开源策略与 iOS 一致：`oss` 构建风味零成本解锁全部 Pro 功能。

### 鸿蒙版

原生 **ArkTS + ArkUI** 客户端位于 [`apps/harmonyos/`](apps/harmonyos/)，以「**橙云**」之名上架[华为应用市场](https://appgallery.huawei.com/app/detail?id=ltd.zhe.orange_cloud)，支持 HarmonyOS 6.0 及更高版本。通过 Cloudflare OAuth 2.0 + PKCE 登录，可管理域名与 DNS、流量分析、Workers 与 Pages、R2 / D1 / KV 存储、WAF 与安全规则、隧道等，并提供桌面服务卡片。核心功能免费；Pro 年度订阅与终身买断通过华为应用内支付提供。

项目也在国内 [AtomGit 托管](https://atomgit.com/chen2he/orange-cloud)，方便浏览、Star 与参与贡献。

### 社区

关注 [Telegram 频道](https://t.me/orange_cloud_channel)，获取版本更新、项目动态与发布公告。

如果 Orange Cloud 对你有帮助，欢迎在 [Ko-fi](https://ko-fi.com/chen2he) 上请作者喝杯咖啡 ☕。这完全是自愿的——无论是否赞助，App 始终免费且开源。

### 开发者的另一款应用

[usAge](https://tryusage.app/zh-Hans) 把 Codex、Claude、Cursor 等 AI 服务的用量放在一起，随时查看已用额度、重置时间和剩余余额。桌面小组件让这些数字抬头可见；服务凭证只保存在你的设备上。

### 自行编译

1. **Xcode 26 或更高版本**，打开 `apps/ios/Orange Cloud/Orange Cloud.xcodeproj`。App 面向 iOS 17 与 watchOS 10.6，并内嵌 Apple Watch 配套 App。
2. 自建 **Cloudflare OAuth Client** 并部署你自己的回调中转（见 [`apps/web/`](apps/web/README.md)）——官方 Client ID 与 `o-c.do` 中转不向第三方构建开放。
3. 向主 target 的 `SWIFT_ACTIVE_COMPILATION_CONDITIONS` 添加 `OPENSOURCE_UNLOCKED` 以解锁全部功能。
4. 将 Bundle ID、App Group 与签名团队改为你自己的。

贡献流程与 CLA 详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

<div align="center">

© 2026 柘家科技有限公司 (Zhe Tech Co., Ltd.) · AGPL-3.0 + Commons Clause

</div>
