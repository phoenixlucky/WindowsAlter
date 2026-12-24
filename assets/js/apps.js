/* 由 scripts/sync.mjs 自动生成，请勿直接编辑。
 * 修改软件信息请编辑 data/apps.json，然后运行 npm run sync。
 * 同步时间：2026-12-24T12:46:27.864Z
 */

const META = {
  "syncedAt": "2026-12-24T12:46:27.864Z",
  "source": "github-api"
};

const CATEGORIES = [
  {
    "id": "system",
    "name": "系统工具",
    "c1": "#60a5fa",
    "c2": "#8b5cf6"
  },
  {
    "id": "files",
    "name": "文件管理",
    "c1": "#fbbf24",
    "c2": "#fb923c"
  },
  {
    "id": "net",
    "name": "网络联机",
    "c1": "#38bdf8",
    "c2": "#818cf8"
  },
  {
    "id": "media",
    "name": "影音娱乐",
    "c1": "#f472b6",
    "c2": "#fb7185"
  },
  {
    "id": "dev",
    "name": "开发工具",
    "c1": "#34d399",
    "c2": "#22d3ee"
  },
  {
    "id": "ai",
    "name": "AI 工具",
    "c1": "#a78bfa",
    "c2": "#38bdf8"
  },
  {
    "id": "office",
    "name": "效率办公",
    "c1": "#f59e0b",
    "c2": "#84cc16"
  },
  {
    "id": "mobile",
    "name": "移动端",
    "c1": "#4ade80",
    "c2": "#14b8a6"
  }
];

const APPS = [
  {
    "id": "rustyfiles",
    "name": "RustyFiles",
    "repo": "gelenmedya/rustyfiles",
    "desc": "用 Rust 重写的 Windows / macOS 文件管理器：标签页、双栏、压缩包直读、空格预览，主打打开十万个文件也不卡。",
    "category": "files",
    "tags": [
      "文件管理",
      "双栏",
      "Rust"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac"
    ],
    "icon": "🗂️",
    "homepage": "https://rustyfiles.com",
    "stars": 20511,
    "version": "v1.3.3",
    "versionSource": "release",
    "publishedAt": "2026-12-22T08:49:44Z",
    "updatedAt": "2026-12-24T12:25:42Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "argus",
    "name": "Argus",
    "repo": "Ray-lea/Argus",
    "desc": "现代 Windows 任务管理器：进程树、GPU / 磁盘 / 网络监控、启动项管理，信息密度高，Rust + GPUI 打造。",
    "category": "system",
    "tags": [
      "实测",
      "推荐",
      "任务管理器",
      "系统监控",
      "Rust"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "📈",
    "homepage": "https://argustask.com",
    "stars": 35593,
    "version": "v0.9.2",
    "versionSource": "release",
    "publishedAt": "2026-12-21T16:51:43Z",
    "updatedAt": "2026-12-24T11:45:03Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "lx-music-mobile",
    "name": "LX Music 移动版",
    "repo": "lyswhut/lx-music-mobile",
    "desc": "洛雪音乐移动版，基于 React Native：多音源搜索、歌单、歌词与下载，Android 上的开源听歌方案。",
    "category": "media",
    "tags": [
      "音乐",
      "React Native",
      "Android"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "android"
    ],
    "icon": "🎵",
    "homepage": "https://lyswhut.github.io/lx-music-doc/",
    "stars": 20390,
    "version": "v1.9.4",
    "versionSource": "release",
    "publishedAt": "2026-11-29T15:48:15Z",
    "updatedAt": "2026-12-12T06:34:37Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "moli",
    "name": "Moli",
    "repo": "lexmount/moli",
    "desc": "为 AI Agent 打造的开源无头浏览器：Rust 编写，轻量、快速，兼容 Playwright / Puppeteer，适合抓取与自动化。",
    "category": "ai",
    "tags": [
      "AI Agent",
      "无头浏览器",
      "Rust"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🌐",
    "homepage": "https://browser.lexmount.com",
    "stars": 25480,
    "version": "v1.1.35",
    "versionSource": "release",
    "publishedAt": "2026-12-23T12:40:18Z",
    "updatedAt": "2026-12-24T12:24:41Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "liquid-glass",
    "name": "Liquid Glass UI",
    "repo": "bilalgursen/liquid-glass",
    "desc": "把「液态玻璃」视觉带进 React：按钮、开关、滑块都是带弹簧物理的 WebGL2 折射镜片，shadcn 一条命令接入。",
    "category": "dev",
    "tags": [
      "React",
      "WebGL",
      "UI 组件"
    ],
    "license": "MIT",
    "platforms": [
      "web"
    ],
    "icon": "🧊",
    "homepage": "https://liquidglass.onemorethink.dev",
    "stars": 7943,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-23T23:02:47Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "arke",
    "name": "Arke",
    "repo": "Koimsurai/Arke",
    "desc": "Rust + GPUI 打造的高性能文件管理器，GPU 渲染、单文件 exe，界面干净，打开大目录也不冻结。",
    "category": "files",
    "tags": [
      "实测",
      "推荐",
      "文件管理器",
      "GPUI",
      "Rust"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "📂",
    "stars": 25847,
    "version": "v0.15.0",
    "versionSource": "release",
    "publishedAt": "2026-12-24T08:33:50Z",
    "updatedAt": "2026-12-24T12:09:33Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "winrust",
    "name": "WinRust",
    "repo": "Lemxy/WinRust",
    "desc": "用 Rust 重做 Windows 外壳：任务栏、文件管理器、NTFS 搜索、任务管理器与磁盘清理，一个安装包全带走。",
    "category": "system",
    "tags": [
      "Windows 外壳",
      "任务栏",
      "Rust"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win"
    ],
    "icon": "🪟",
    "stars": 12479,
    "version": "v0.8.8",
    "versionSource": "release",
    "publishedAt": "2026-12-21T21:13:11Z",
    "updatedAt": "2026-12-24T12:04:09Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "idroid",
    "name": "iDroid",
    "repo": "tiann/iDroid",
    "desc": "在 Android 上原生运行未修改的 iOS 系统与 App：不用 Root、不刷机、无 CPU 模拟，项目仍在早期。",
    "category": "mobile",
    "tags": [
      "实测",
      "一般",
      "iOS",
      "Android",
      "虚拟机"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "android"
    ],
    "icon": "📱",
    "homepage": "https://idroid.run/",
    "stars": 20384,
    "version": "v0.12.0",
    "versionSource": "release",
    "publishedAt": "2026-12-22T16:41:53Z",
    "updatedAt": "2026-12-24T12:01:33Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "light-c",
    "name": "LightC",
    "repo": "Chunyu33/light-c",
    "desc": "轻量 C 盘清理与磁盘分析工具：垃圾、大文件、微信 / QQ / AI 工具缓存、旧驱动和卸载残留，看清后再清理。",
    "category": "system",
    "tags": [
      "C盘清理",
      "磁盘分析",
      "Tauri"
    ],
    "license": "Source Available",
    "platforms": [
      "win"
    ],
    "icon": "🧹",
    "homepage": "https://www.lightc.app/",
    "stars": 5364,
    "version": "v2.20.1",
    "versionSource": "release",
    "publishedAt": "2026-12-23T03:22:44Z",
    "updatedAt": "2026-12-23T03:14:29Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "lx-music-source",
    "name": "LX Music 音源",
    "repo": "pdone/lx-music-source",
    "desc": "洛雪音乐（LX Music）音源合集与导入说明，在桌面端 / 移动端填入链接即可扩展曲库。",
    "category": "media",
    "tags": [
      "洛雪音乐",
      "音源",
      "配置"
    ],
    "license": "未标注",
    "platforms": [
      "all"
    ],
    "icon": "🎼",
    "stars": 13742,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-24T01:21:19Z",
    "language": "JavaScript",
    "archived": false
  },
  {
    "id": "fastsh",
    "name": "fastsh",
    "repo": "QwinkleTee/fastsh",
    "desc": "给 Windows 上的 AI 编程 Agent 加速：常驻进程替代反复启动 shell，内置 59 个常用命令，单个 exe 即用。",
    "category": "dev",
    "tags": [
      "AI Agent",
      "命令行",
      "Rust"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "⚡",
    "stars": 2818,
    "version": "v2.0.3",
    "versionSource": "release",
    "publishedAt": "2026-12-23T05:59:42Z",
    "updatedAt": "2026-12-23T06:18:20Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "rustwtm",
    "name": "RustWTM",
    "repo": "RustWTM/RustWTM",
    "desc": "Rust 写的任务管理器与资源调度器：诊断卡顿、查看进程细节，还能给程序设置 CPU 使用策略，默认 dry-run 更安全。",
    "category": "system",
    "tags": [
      "任务管理器",
      "资源限制",
      "Rust"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🦀",
    "homepage": "https://rustwtm.com",
    "stars": 687,
    "version": "v0.44.0",
    "versionSource": "release",
    "publishedAt": "2026-12-24T05:10:10Z",
    "updatedAt": "2026-12-24T04:44:03Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "roomy",
    "name": "Roomy",
    "repo": "krezio/roomy",
    "desc": "用大白话告诉你 C 盘空间被谁占了，一键清理安全项；界面友好，不想研究注册表也能上手。",
    "category": "system",
    "tags": [
      "C盘清理",
      "磁盘空间",
      "WPF"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🧺",
    "homepage": "https://roomy.krezio.xyz",
    "stars": 2263,
    "version": "v0.1.9",
    "versionSource": "release",
    "publishedAt": "2026-12-16T11:23:45Z",
    "updatedAt": "2026-12-16T11:30:12Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "freehand",
    "name": "FreeHand",
    "repo": "microsoft/FreeHand",
    "desc": "微软开源的编码 Agent 框架：只给模型一个 bash 工具和约 200 字提示，让模型自己管理上下文，在多项基准上更快更省；支持 macOS / Linux / WSL2。",
    "category": "ai",
    "tags": [
      "AI Agent",
      "编码助手",
      "Python"
    ],
    "license": "MIT",
    "platforms": [
      "mac",
      "linux"
    ],
    "icon": "🖐️",
    "homepage": "https://microsoft.github.io/FreeHand/",
    "stars": 14486,
    "version": "v0.1.6",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-24T07:23:03Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "crossdesk",
    "name": "CrossDesk",
    "repo": "kunkundi/crossdesk",
    "desc": "轻量跨平台远程桌面：电脑、浏览器、手机和终端都能连，支持自托管、P2P / TURN、文件传输与多设备 DeskHub。",
    "category": "net",
    "tags": [
      "远程桌面",
      "WebRTC",
      "自托管"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web",
      "ios",
      "android"
    ],
    "icon": "🖥️",
    "homepage": "https://www.crossdesk.cn",
    "stars": 14816,
    "version": "v1.7.13-4-20261221",
    "versionSource": "release",
    "publishedAt": "2026-12-20T21:41:59Z",
    "updatedAt": "2026-12-24T11:23:46Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "ego-lite",
    "name": "ego lite",
    "repo": "citrolabs/ego-lite",
    "desc": "为 AI Agent 打造的可共享浏览器：每个 Agent 在独立 Space 里跑自动化，不抢你的标签页，还能复用真实登录状态；支持 Windows / macOS。",
    "category": "ai",
    "tags": [
      "AI Agent",
      "浏览器",
      "自动化"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac"
    ],
    "icon": "🕶️",
    "homepage": "https://lite.ego.app",
    "stars": 29620,
    "version": "v2.3.0",
    "versionSource": "release",
    "publishedAt": "2026-12-08T05:02:07Z",
    "updatedAt": "2026-12-24T12:13:18Z",
    "language": "JavaScript",
    "archived": false
  },
  {
    "id": "powertoys",
    "name": "PowerToys",
    "repo": "microsoft/PowerToys",
    "desc": "微软官方出品的 Windows 增强工具集：窗口布局、始终置顶、颜色拾取、批量重命名、命令面板等 20+ 个小工具，装机必备。",
    "category": "system",
    "tags": [
      "微软官方",
      "窗口管理",
      "效率"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🧰",
    "homepage": "https://learn.microsoft.com/windows/powertoys/",
    "stars": 142875,
    "version": "v0.103.3551",
    "versionSource": "release",
    "publishedAt": "2026-12-22T08:01:18Z",
    "updatedAt": "2026-12-24T09:55:29Z",
    "language": "C",
    "archived": false
  },
  {
    "id": "unigetui",
    "name": "UniGetUI",
    "repo": "Devolutions/UniGetUI",
    "desc": "统一的图形化包管理器：在一个界面里安装、更新 winget、Scoop、Chocolatey、npm、pip 等来源的软件。",
    "category": "system",
    "tags": [
      "包管理",
      "winget",
      "更新"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "📦",
    "homepage": "https://devolutions.net/unigetui/",
    "stars": 27964,
    "version": "v2027.1.0",
    "versionSource": "release",
    "publishedAt": "2026-12-09T19:57:56Z",
    "updatedAt": "2026-12-22T11:46:26Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "win11debloat",
    "name": "Win11Debloat",
    "repo": "Raphire/Win11Debloat",
    "desc": "轻量 PowerShell 脚本，一键移除 Win10 / 11 预装应用、关闭遥测和推荐内容，把系统减回干净状态。",
    "category": "system",
    "tags": [
      "Win11",
      "去臃肿",
      "隐私"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🧼",
    "stars": 66585,
    "version": "2026.12.09",
    "versionSource": "release",
    "publishedAt": "2026-12-09T20:09:09Z",
    "updatedAt": "2026-12-24T02:42:08Z",
    "language": "PowerShell",
    "archived": false
  },
  {
    "id": "deskbox",
    "name": "DeskBox",
    "repo": "Tianyu199509/DeskBox",
    "desc": "原生 WinUI 3 的 Windows 桌面整理工具：分区收纳图标、桌面小组件，让桌面保持清爽。",
    "category": "system",
    "tags": [
      "桌面整理",
      "WinUI 3",
      "小组件"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "🗃️",
    "homepage": "https://deskbox.fun",
    "stars": 11873,
    "version": "v1.6.5",
    "versionSource": "release",
    "publishedAt": "2026-12-23T05:34:27Z",
    "updatedAt": "2026-12-23T05:34:27Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "qingjian",
    "name": "Qingjian 青简",
    "repo": "qingjian-team/qingjian",
    "desc": "开源跨平台智能输入法：拼音、双拼、五笔，整句纠错与学习都在本地完成，注重隐私。",
    "category": "system",
    "tags": [
      "输入法",
      "本地模型",
      "隐私"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win",
      "mac"
    ],
    "icon": "⌨️",
    "homepage": "https://qingjian.app",
    "stars": 8554,
    "version": "v0.4.1",
    "versionSource": "release",
    "publishedAt": "2026-12-12T07:03:00Z",
    "updatedAt": "2026-12-24T12:28:32Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "autohotkey",
    "name": "AutoHotkey",
    "repo": "AutoHotkey/AutoHotkey",
    "desc": "Windows 自动化脚本语言：改键、宏、窗口控制、GUI，一个脚本把重复操作全包了。",
    "category": "dev",
    "tags": [
      "自动化",
      "宏",
      "脚本"
    ],
    "license": "GPL-2.0",
    "platforms": [
      "win"
    ],
    "icon": "⚙️",
    "homepage": "https://autohotkey.com",
    "stars": 13695,
    "version": "v2.0.35",
    "versionSource": "release",
    "publishedAt": "2026-12-19T05:37:04Z",
    "updatedAt": "2026-12-24T06:48:53Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "notepadpp",
    "name": "Notepad++",
    "repo": "notepad-plus-plus/notepad-plus-plus",
    "desc": "经典 Windows 文本编辑器：语法高亮、多标签、宏、插件与超大文件支持，轻快稳定。",
    "category": "dev",
    "tags": [
      "文本编辑",
      "代码",
      "轻量"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "📝",
    "homepage": "https://notepad-plus-plus.org",
    "stars": 30239,
    "version": "v8.9.9.1",
    "versionSource": "release",
    "publishedAt": "2026-11-12T01:22:26Z",
    "updatedAt": "2026-12-23T17:18:05Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "rustdesk",
    "name": "RustDesk",
    "repo": "rustdesk/rustdesk",
    "desc": "开源自托管远程桌面，跨平台、低延迟，支持自建中继与 P2P，TeamViewer 的替代方案。",
    "category": "net",
    "tags": [
      "远程桌面",
      "自托管",
      "跨平台"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "android",
      "ios"
    ],
    "icon": "🖱️",
    "homepage": "https://rustdesk.com",
    "stars": 137363,
    "version": "1.5.5",
    "versionSource": "release",
    "publishedAt": "2026-12-08T11:40:02Z",
    "updatedAt": "2026-12-24T11:16:18Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "flyoobe",
    "name": "Flyoobe",
    "repo": "builtbybel/Flyoobe",
    "desc": "Windows 安装与初始设置控制面板：绕过硬件限制、精简预装应用、调整隐私选项，装完系统少折腾。",
    "category": "system",
    "tags": [
      "Windows 安装",
      "精简",
      "隐私"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🛫",
    "stars": 7394,
    "version": "3.03.100",
    "versionSource": "release",
    "publishedAt": "2026-09-28T11:14:16Z",
    "updatedAt": "2026-10-08T19:44:13Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "frpc-desktop",
    "name": "frpc-desktop",
    "repo": "luckjiawei/frpc-desktop",
    "desc": "FRP 内网穿透的图形客户端：可视化配置、一键启动，把本地服务安全地暴露到公网。",
    "category": "net",
    "tags": [
      "内网穿透",
      "FRP",
      "网络"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🔗",
    "homepage": "https://jwinks.com/p/frp/",
    "stars": 7021,
    "version": "v2.2.0",
    "versionSource": "release",
    "publishedAt": "2026-12-15T08:50:11Z",
    "updatedAt": "2026-12-18T08:42:28Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "llplayer",
    "name": "LLPlayer",
    "repo": "umlx5h/LLPlayer",
    "desc": "为语言学习打造的播放器：双语字幕、AI 生成字幕、实时翻译，配合 yt-dlp 看剧学外语。",
    "category": "media",
    "tags": [
      "播放器",
      "字幕",
      "语言学习"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "🎞️",
    "homepage": "https://llplayer.com",
    "stars": 4918,
    "version": "v0.3.0",
    "versionSource": "release",
    "publishedAt": "2026-04-19T06:15:20Z",
    "updatedAt": "2026-11-05T07:58:44Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "screenbox",
    "name": "Screenbox",
    "repo": "huynhsontung/Screenbox",
    "desc": "基于 LibVLC 的 UWP 视频播放器，界面现代、格式支持广，Windows 上的轻量播放方案。",
    "category": "media",
    "tags": [
      "播放器",
      "UWP",
      "LibVLC"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "📺",
    "stars": 4902,
    "version": "v0.25.1",
    "versionSource": "release",
    "publishedAt": "2026-12-04T05:52:30Z",
    "updatedAt": "2026-12-23T02:05:57Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "cicada",
    "name": "知了 Cicada",
    "repo": "wquguru/cicada",
    "desc": "会议与直播的实时字幕、同声传译和 AI 纪要，支持 Windows / macOS / Linux / Android。",
    "category": "media",
    "tags": [
      "实时字幕",
      "同传",
      "会议"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "android"
    ],
    "icon": "🗣️",
    "homepage": "https://cicada.indaloop.app",
    "stars": 4861,
    "version": "v1.11.0",
    "versionSource": "release",
    "publishedAt": "2026-11-29T11:40:08Z",
    "updatedAt": "2026-12-21T16:00:08Z",
    "language": "Swift",
    "archived": false
  },
  {
    "id": "apk-installer",
    "name": "APK Installer",
    "repo": "Paving-Base/APK-Installer",
    "desc": "在 Windows 上直接安装 Android APK，支持 WinUI 3 与 WSA，双击就能装安卓应用。",
    "category": "system",
    "tags": [
      "Android",
      "APK",
      "WSA"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "📲",
    "homepage": "https://paving-base.github.io/APK-Installer/",
    "stars": 2180,
    "version": "v0.1.28",
    "versionSource": "release",
    "publishedAt": "2025-08-11T08:12:28Z",
    "updatedAt": "2026-12-20T03:33:47Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "getstoreapp",
    "name": "GetStoreApp",
    "repo": "Gaoyifei1011/GetStoreApp",
    "desc": "离线下载 Microsoft Store 应用与安装包，支持 Win10 / 11，商店抽风时的备用方案。",
    "category": "system",
    "tags": [
      "Microsoft Store",
      "离线下载",
      "Win11"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🏪",
    "stars": 1501,
    "version": "v6.29.1212.0",
    "versionSource": "release",
    "publishedAt": "2026-12-11T17:29:48Z",
    "updatedAt": "2026-12-20T16:50:16Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "jamtools",
    "name": "JamTools",
    "repo": "fandesfyf/JamTools",
    "desc": "跨平台小工具集：截图录屏、OCR、翻译、格式转换、键鼠录制、局域网传文件，一个软件全包。",
    "category": "system",
    "tags": [
      "工具箱",
      "OCR",
      "录屏"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🧪",
    "stars": 734,
    "version": "0.14.5",
    "versionSource": "release",
    "publishedAt": "2025-09-26T07:53:22Z",
    "updatedAt": "2026-09-28T07:52:09Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "opencut",
    "name": "OpenCut",
    "repo": "OpenCut-app/OpenCut",
    "desc": "开源的剪映替代：浏览器里完成多轨剪辑、字幕与导出，也可以自托管。",
    "category": "media",
    "tags": [
      "视频剪辑",
      "Web",
      "开源"
    ],
    "license": "MIT",
    "platforms": [
      "web"
    ],
    "icon": "🎬",
    "homepage": "https://opencut.app",
    "stars": 100980,
    "version": "v0.3.0",
    "versionSource": "release",
    "publishedAt": "2026-04-15T02:04:44Z",
    "updatedAt": "2026-09-24T09:24:44Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "stirling-pdf",
    "name": "Stirling-PDF",
    "repo": "Stirling-Tools/Stirling-PDF",
    "desc": "自托管的 PDF 工具箱：合并、拆分、转换、OCR、签名与水印，浏览器里就能完成。",
    "category": "office",
    "tags": [
      "PDF",
      "自托管",
      "工具箱"
    ],
    "license": "MIT",
    "platforms": [
      "web"
    ],
    "icon": "📄",
    "homepage": "https://stirling.com",
    "stars": 99712,
    "version": "v3.6.2",
    "versionSource": "release",
    "publishedAt": "2026-12-18T00:43:35Z",
    "updatedAt": "2026-12-24T12:18:57Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "jellyfin",
    "name": "Jellyfin",
    "repo": "jellyfin/jellyfin",
    "desc": "自建媒体服务器：把电影、剧集和音乐整理成私人流媒体库，多端随时播放。",
    "category": "media",
    "tags": [
      "媒体服务器",
      "自托管",
      "流媒体"
    ],
    "license": "GPL-2.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "🍿",
    "homepage": "https://jellyfin.org",
    "stars": 60873,
    "version": "v12.4",
    "versionSource": "release",
    "publishedAt": "2026-10-26T21:30:17Z",
    "updatedAt": "2026-12-24T10:15:54Z",
    "language": "C#",
    "archived": false
  },
  {
    "id": "anki",
    "name": "Anki",
    "repo": "ankitects/anki",
    "desc": "老牌间隔重复记忆卡软件：自定义卡片、海量牌组、跨端同步，备考与长期记忆利器。",
    "category": "office",
    "tags": [
      "记忆卡",
      "学习",
      "跨平台"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "android",
      "ios"
    ],
    "icon": "🃏",
    "homepage": "https://apps.ankiweb.net",
    "stars": 33704,
    "version": "26.11",
    "versionSource": "release",
    "publishedAt": "2026-12-09T16:57:23Z",
    "updatedAt": "2026-12-23T18:55:39Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "super-productivity",
    "name": "Super Productivity",
    "repo": "super-productivity/super-productivity",
    "desc": "待办、时间追踪和每日计划三合一，离线优先、数据本地保存，适合需要专注的人。",
    "category": "office",
    "tags": [
      "待办",
      "时间管理",
      "离线"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web",
      "android",
      "ios"
    ],
    "icon": "✅",
    "homepage": "https://super-productivity.com",
    "stars": 24903,
    "version": "v20.4.0",
    "versionSource": "release",
    "publishedAt": "2026-12-18T18:39:45Z",
    "updatedAt": "2026-12-24T12:43:49Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "ab-download-manager",
    "name": "AB Download Manager",
    "repo": "amir1376/ab-download-manager",
    "desc": "多线程下载管理器：浏览器接管、队列、限速与断点续传，支持 Windows / Linux。",
    "category": "net",
    "tags": [
      "下载",
      "多线程",
      "浏览器接管"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "linux"
    ],
    "icon": "⬇️",
    "homepage": "https://abdownloadmanager.com",
    "stars": 20039,
    "version": "v1.12.0",
    "versionSource": "release",
    "publishedAt": "2026-12-11T10:10:45Z",
    "updatedAt": "2026-12-14T07:22:45Z",
    "language": "Kotlin",
    "archived": false
  },
  {
    "id": "watudisk",
    "name": "挖兔硬盘精灵",
    "repo": "fan138/WatuDisk",
    "desc": "Windows 硬盘健康守护：SATA / NVMe SMART 检测、六档颜色预警、开机静默体检、盘面坏道扫描与一键 HTML 报告，单文件绿色版，全程离线只读。",
    "category": "system",
    "tags": [
      "硬盘检测",
      "SMART",
      "绿色版"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "💽",
    "stars": 144,
    "version": "v1.2.3",
    "versionSource": "release",
    "publishedAt": "2026-11-10T19:49:16Z",
    "updatedAt": "2026-11-11T06:46:21Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "opusetta",
    "name": "Opusetta",
    "repo": "ShintoKosei/Opusetta",
    "desc": "面向 Android 的 LSPosed 设备地区与环境伪装模块：改写 SIM、语言时区、定位与机型等信号，带启动前断网熔断守卫，界面支持 Miuix 与 Material 3 Expressive。",
    "category": "mobile",
    "tags": [
      "LSPosed",
      "隐私",
      "地区伪装"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "android"
    ],
    "icon": "🎭",
    "stars": 1250,
    "version": "v2.3.7",
    "versionSource": "release",
    "publishedAt": "2026-12-23T16:34:46Z",
    "updatedAt": "2026-12-23T16:34:45Z",
    "language": "Kotlin",
    "archived": false
  },
  {
    "id": "fast-anything",
    "name": "Fast Anything",
    "repo": "EL4CTEO/fast-anything",
    "desc": "把慢命令交给它：剖析运行、在私有副本里试改，给出 diff、节省时间与内存代价，覆盖 15 种语言，并提供 CLI、MCP Server 与编码 Agent 插件。",
    "category": "dev",
    "tags": [
      "性能优化",
      "MCP",
      "Rust"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🚀",
    "homepage": "https://fastanything.com",
    "stars": 8218,
    "version": "v3.5.0",
    "versionSource": "release",
    "publishedAt": "2026-12-24T00:39:32Z",
    "updatedAt": "2026-12-24T12:33:42Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "hyperframes",
    "name": "HyperFrames",
    "repo": "heygen-com/hyperframes",
    "desc": "HeyGen 开源的 AI 视频编辑器：用 HTML + CSS 写画面并确定性渲染成 MP4，Claude Code、Codex 或 Studio 网页 / 桌面应用都能直接剪片。",
    "category": "media",
    "tags": [
      "AI 视频",
      "HTML",
      "视频剪辑"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "🎥",
    "homepage": "https://hyperframes.studio",
    "stars": 113224,
    "version": "v0.10.68",
    "versionSource": "release",
    "publishedAt": "2026-12-24T05:49:24Z",
    "updatedAt": "2026-12-24T12:45:50Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "sculta",
    "name": "Sculta",
    "repo": "wrong-nebula/sculta",
    "desc": "为 AI Agent 打造的纯 Rust 无头 3D 建模引擎：B-rep 建模、布尔与倒角，自带零 GPU 渲染和工程蓝图导出，提供 CLI、WASM 与 MCP Server，替代数百 MB 的无头 Blender。",
    "category": "ai",
    "tags": [
      "3D 建模",
      "MCP",
      "Rust"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "🧱",
    "stars": 37244,
    "version": "v0.5.0",
    "versionSource": "release",
    "publishedAt": "2026-12-24T04:35:02Z",
    "updatedAt": "2026-12-24T04:58:10Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "rscode",
    "name": "RSCode",
    "repo": "rokartur/rscode",
    "desc": "用 Rust + GPUI 原生重写的 VS Code：界面、快捷键、设置和扩展 API 与上游一致，扩展在 Bun 里原样运行；启动和退出更快，内存约为原来的六分之一。",
    "category": "dev",
    "tags": [
      "不推荐",
      "代码编辑器",
      "Rust",
      "VS Code"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🧑‍💻",
    "homepage": "https://rscode.app",
    "stars": 15729,
    "version": "v1.151.0.5",
    "versionSource": "release",
    "publishedAt": "2026-12-21T09:03:08Z",
    "updatedAt": "2026-12-24T12:18:18Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "cap",
    "name": "Cap",
    "repo": "CapSoftware/Cap",
    "desc": "开源的 Loom 替代：录制屏幕、摄像头与麦克风，支持即时分享链接、本地剪辑、字幕与转录、团队空间和自托管，录制可只存在本地或自己的 S3。",
    "category": "media",
    "tags": [
      "录屏",
      "Loom 替代",
      "自托管"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "📹",
    "homepage": "https://cap.so",
    "stars": 27065,
    "version": "cap-v0.7.1",
    "versionSource": "release",
    "publishedAt": "2026-12-13T16:36:44Z",
    "updatedAt": "2026-12-24T12:45:44Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "orbit",
    "name": "Orbit",
    "repo": "Yasine8710/orbit",
    "desc": "常驻鼠标光标的 Windows AI 助手：选中文字按 Ctrl+Alt+Space 呼出环形菜单，翻译、解释、改写、修复、总结就地完成；Rust 重写，安装包约 4.6 MB，可自带模型或离线运行。",
    "category": "ai",
    "tags": [
      "AI 助手",
      "划词翻译",
      "Rust"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🪐",
    "homepage": "https://orbit-sandy-two-36.vercel.app",
    "stars": 290,
    "version": "rs-v1.0.9",
    "versionSource": "release",
    "publishedAt": "2026-12-21T16:09:21Z",
    "updatedAt": "2026-12-23T09:54:46Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "tailremote",
    "name": "TailRemote",
    "repo": "LewisOrton/tailremote",
    "desc": "0.5 MB 的原生远程桌面主机：macOS / Windows / Linux 上采集硬件 HEVC，经 Tailscale 或局域网 P2P WebRTC 串流到任意浏览器，最高 120fps，无需云账号与中继。",
    "category": "net",
    "tags": [
      "远程桌面",
      "Tailscale",
      "自托管"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "🛰️",
    "homepage": "https://tailremote.com",
    "stars": 15806,
    "version": "v2.4.0",
    "versionSource": "release",
    "publishedAt": "2026-12-21T15:19:18Z",
    "updatedAt": "2026-12-21T16:55:03Z",
    "language": "C",
    "archived": false
  },
  {
    "id": "reims-go",
    "name": "Reims-Go",
    "repo": "Nwflower/Reims-Go",
    "desc": "在 x64 Windows 上运行带图形加速的 macOS 虚拟机：通过 Vulkan 把 Metal 图形接到 Windows 独显，运行时安装、系统下载和虚拟机管理都在一个窗口里完成。",
    "category": "system",
    "tags": [
      "虚拟机",
      "macOS",
      "GPU 加速"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win"
    ],
    "icon": "🍏",
    "homepage": "https://reims.dev",
    "stars": 5387,
    "version": "v0.3.1",
    "versionSource": "release",
    "publishedAt": "2026-12-22T16:14:40Z",
    "updatedAt": "2026-12-23T02:20:26Z",
    "language": "Go",
    "archived": false
  },
  {
    "id": "pixelperch",
    "name": "PixelPerch",
    "repo": "Rover1218/PixelPerch",
    "desc": "Windows 11 的灵动岛 + 毛玻璃 Dock：音乐、搜索、剪贴板历史、笔记、提醒和快捷设置一应俱全，还能替代任务栏；Rust 打造，安装包约 5 MB，内存占用 15–40 MB。",
    "category": "system",
    "tags": [
      "灵动岛",
      "Dock",
      "Rust"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🏝️",
    "homepage": "https://apps.microsoft.com/detail/9P2959VB9726",
    "stars": 2103,
    "version": "v1.4.0",
    "versionSource": "release",
    "publishedAt": "2026-12-21T20:45:30Z",
    "updatedAt": "2026-12-23T12:37:23Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "zen-browser",
    "name": "Zen Browser",
    "repo": "zen-browser/desktop",
    "desc": "基于 Firefox 的开源浏览器：主打专注与效率，原生垂直标签页、分屏视图、工作区、紧凑模式与 Zen Mods 主题，让日常上网更清爽。",
    "category": "net",
    "tags": [
      "实测",
      "一般",
      "浏览器",
      "Firefox",
      "专注"
    ],
    "license": "MPL-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🦊",
    "homepage": "https://zen-browser.app",
    "stars": 46562,
    "version": "1.28b",
    "versionSource": "release",
    "publishedAt": "2026-12-23T22:45:41Z",
    "updatedAt": "2026-12-24T12:25:08Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "freefall",
    "name": "Freefall",
    "repo": "walidboulanouar/freefall",
    "desc": "macOS 的语音 + 屏幕 Agent：说一句话它就直接在屏幕上点击操作，支持 OpenAI / Anthropic / Gemini / OpenRouter 或本地模型，边听边执行，Windows 与 Linux 提供预览版。",
    "category": "ai",
    "tags": [
      "语音助手",
      "屏幕操作",
      "macOS"
    ],
    "license": "MIT",
    "platforms": [
      "mac",
      "win",
      "linux"
    ],
    "icon": "🪂",
    "homepage": "https://freefall.run",
    "stars": 42278,
    "version": "v0.3.1",
    "versionSource": "release",
    "publishedAt": "2026-12-23T22:40:00Z",
    "updatedAt": "2026-12-23T22:29:55Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "pdfcraft",
    "name": "PdfCraft",
    "repo": "storytold/pdfcraft",
    "desc": "纯 Rust 从零编写的开源 PDF 阅读与编辑器：阅读、注释、整理页面、合并拆分、加密保护与表单填写，支持 macOS / Windows / Linux / FreeBSD / Web，无账号、无遥测。",
    "category": "office",
    "tags": [
      "PDF",
      "Rust",
      "阅读器"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "📕",
    "homepage": "https://getartcraft.com/apps/pdfcraft",
    "stars": 24362,
    "version": "v0.23.2",
    "versionSource": "release",
    "publishedAt": "2026-12-02T11:09:44Z",
    "updatedAt": "2026-12-24T11:11:53Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "obscura",
    "name": "Obscura",
    "repo": "h4ckf0r0day/obscura",
    "desc": "用 Rust 编写的开源无头浏览器引擎，面向 AI Agent 与网页抓取：V8 执行 JS，提供 Chrome DevTools Protocol 接口以兼容 Puppeteer / Playwright，无需 Chromium 进程即可截图、录屏与导出 PDF。",
    "category": "ai",
    "tags": [
      "无头浏览器",
      "网页抓取",
      "Rust"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🕵️",
    "homepage": "https://obscura.sh",
    "stars": 43108,
    "version": "v0.2.9",
    "versionSource": "release",
    "publishedAt": "2026-12-10T13:15:33Z",
    "updatedAt": "2026-12-23T18:29:48Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "mika",
    "name": "Mika",
    "repo": "wangzan101/Mika",
    "desc": "运行在 Android 手机上的端侧 AI Agent：一句话就能让它在后台屏幕操作 App、浏览网页、跑代码、生成图片视频甚至接打电话，无需 Root，数据只与你选择的模型交互。",
    "category": "mobile",
    "tags": [
      "AI Agent",
      "Android",
      "自动化"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "android"
    ],
    "icon": "🤖",
    "homepage": "https://mikaphone.com",
    "stars": 12092,
    "version": "v0.1.72",
    "versionSource": "release",
    "publishedAt": "2026-12-22T16:18:08Z",
    "updatedAt": "2026-12-23T17:15:47Z",
    "language": "Kotlin",
    "archived": false
  },
  {
    "id": "browser-use",
    "name": "Browser Use",
    "repo": "browser-use/browser-use",
    "desc": "给 AI Agent 用的隐身浏览器基础设施：把任务交给模型，它在真实浏览器里写 Python 完成操作，带持久 REPL 与 MCP，兼顾网页抓取和自动化。",
    "category": "ai",
    "tags": [
      "浏览器 Agent",
      "MCP",
      "Python"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🧭",
    "homepage": "https://browser-use.com",
    "stars": 124254,
    "version": "1.0.12",
    "versionSource": "release",
    "publishedAt": "2026-12-08T21:30:45Z",
    "updatedAt": "2026-12-21T11:25:57Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "agent-browser",
    "name": "agent-browser",
    "repo": "vercel-labs/agent-browser",
    "desc": "Vercel Labs 的浏览器自动化 CLI：把页面读成带 ref 的无障碍树，Agent 一条命令点击或输入一个元素，浏览器在命令之间保持打开，Rust 编写。",
    "category": "ai",
    "tags": [
      "浏览器自动化",
      "CLI",
      "Rust"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🕹️",
    "homepage": "https://agent-browser.dev",
    "stars": 56772,
    "version": "v0.45.1",
    "versionSource": "release",
    "publishedAt": "2026-12-15T02:25:39Z",
    "updatedAt": "2026-12-23T20:32:13Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "playwright-mcp",
    "name": "Playwright MCP",
    "repo": "microsoft/playwright-mcp",
    "desc": "微软官方的 Playwright MCP 服务器：用无障碍树让 LLM 操作网页，不依赖截图和视觉模型，支持 VS Code、Cursor、Claude Desktop 等任意 MCP 客户端。",
    "category": "ai",
    "tags": [
      "MCP",
      "Playwright",
      "浏览器自动化"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🪄",
    "homepage": "https://www.npmjs.com/package/@playwright/mcp",
    "stars": 41411,
    "version": "v0.0.88",
    "versionSource": "release",
    "publishedAt": "2026-12-17T23:28:40Z",
    "updatedAt": "2026-12-23T16:55:22Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "mobile-mcp",
    "name": "Mobile MCP",
    "repo": "mobile-next/mobile-mcp",
    "desc": "让 AI Agent 驱动 iOS / Android 应用的 MCP 服务器：统一接口操作模拟器、仿真器与真机，基于无障碍快照或截图坐标点击，兼容 Claude Code、Codex、Cursor。",
    "category": "ai",
    "tags": [
      "MCP",
      "iOS",
      "Android"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🤳",
    "homepage": "https://mobilenext.ai",
    "stars": 11556,
    "version": "1.0.23",
    "versionSource": "release",
    "publishedAt": "2026-12-17T21:30:18Z",
    "updatedAt": "2026-12-21T16:42:52Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "mobilerun",
    "name": "Mobilerun",
    "repo": "droidrun/mobilerun",
    "desc": "开源的 Android / iOS 手机自动化框架：用自然语言目标让 Agent 操作任意 App，也支持 Python、CLI 与 MCP，可跑本地设备、模拟器或云手机集群。",
    "category": "ai",
    "tags": [
      "手机 Agent",
      "Android",
      "iOS"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🦾",
    "homepage": "https://mobilerun.ai/framework",
    "stars": 10479,
    "version": "v1.0.0",
    "versionSource": "release",
    "publishedAt": "2026-12-11T19:21:06Z",
    "updatedAt": "2026-12-23T14:19:08Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "agent-desktop",
    "name": "agent-desktop",
    "repo": "vercel-labs/agent-desktop",
    "desc": "Vercel Labs 的桌面 computer use CLI：通过操作系统无障碍树读取桌面应用并返回带 ref 的 JSON，Agent 按 ref 点击输入，支持 macOS / Windows / Linux，无需截图匹配。",
    "category": "ai",
    "tags": [
      "桌面自动化",
      "CLI",
      "Rust"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🖲️",
    "homepage": "https://agent-browser.dev/desktop",
    "stars": 29509,
    "version": "v1.4.1",
    "versionSource": "release",
    "publishedAt": "2026-12-09T23:20:01Z",
    "updatedAt": "2026-12-23T05:49:53Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "cua",
    "name": "Cua",
    "repo": "trycua/cua",
    "desc": "开源的 computer-use 基础设施：Cua Driver 跨 macOS / Windows / Linux 操作应用，Lume 在本机跑 macOS / Linux 虚拟机，另有 CUA-S1 决策模型与 Cua Bench 评测。",
    "category": "ai",
    "tags": [
      "Computer Use",
      "虚拟机",
      "评测"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🧠",
    "homepage": "https://cua.ai",
    "stars": 36979,
    "version": "cua-spaces-v0.44.14",
    "versionSource": "release",
    "publishedAt": "2026-12-23T20:38:05Z",
    "updatedAt": "2026-12-24T12:44:56Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "agent-s",
    "name": "Agent-S",
    "repo": "simular-ai/Agent-S",
    "desc": "开源的 computer-use Agent：在 macOS / Windows / Linux 上直接操作图形界面，支持全本地私密模式（本机沙箱 + Ollama），Agent S3 在 OSWorld 上首次超过人类水平。",
    "category": "ai",
    "tags": [
      "Computer Use",
      "GUI Agent",
      "本地模型"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🎮",
    "homepage": "https://www.simular.ai",
    "stars": 13318,
    "version": "v0.3.21",
    "versionSource": "release",
    "publishedAt": "2026-12-18T05:58:20Z",
    "updatedAt": "2026-12-24T08:39:23Z",
    "language": "Swift",
    "archived": false
  },
  {
    "id": "codex-tools",
    "name": "Codex Tools",
    "repo": "170-carry/codex-tools",
    "desc": "Codex 多账号管理与用量工具：桌面 GUI + ctc CLI/TUI，支持账号导入切换、5h / 周额度查看与账号预热，还能把账号池反代成本地 OpenAI 兼容 /v1 接口供其他客户端调用。",
    "category": "dev",
    "tags": [
      "实测",
      "推荐",
      "Codex",
      "多账号",
      "API 反代"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac"
    ],
    "icon": "🔀",
    "stars": 1651,
    "version": "v3.3.4",
    "versionSource": "release",
    "publishedAt": "2026-12-22T05:00:47Z",
    "updatedAt": "2026-12-22T05:00:46Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "deepseek-harness",
    "name": "DeepSeek Harness",
    "repo": "deepseek-ai/deepseek-harness",
    "desc": "DeepSeek 开源的 Agent Harness（dsh）：采用「一切皆插件」架构，基于 Cordis 构建，自带 Web UI 与桌面端，npx 一行即可启动本地 Agent 工作台。",
    "category": "ai",
    "tags": [
      "实测",
      "推荐",
      "Agent Harness",
      "Cordis",
      "插件化"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "🧩",
    "homepage": "https://deepseek.com/harness",
    "stars": 299677,
    "version": "dsh-v0.4.0-alpha.1",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-23T13:48:56Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "blip",
    "name": "blip",
    "repo": "picogeeks/blip",
    "desc": "Rust 编写的轻量网速测试工具，提供 TUI 实时仪表盘与 CLI 两种模式：延迟 / 下载 / 上传波形、ISP 与节点信息、SQLite 本地历史与隐私模式，支持 JSON / CSV 输出。",
    "category": "net",
    "tags": [
      "测速",
      "TUI",
      "Rust"
    ],
    "license": "MIT",
    "platforms": [
      "mac",
      "linux"
    ],
    "icon": "📶",
    "homepage": "https://picogeeks.com/tools/blip/",
    "stars": 444,
    "version": "v0.10.1",
    "versionSource": "release",
    "publishedAt": "2026-12-24T12:31:07Z",
    "updatedAt": "2026-12-24T12:27:09Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "aitoearn",
    "name": "AiToEarn",
    "repo": "yikart/AiToEarn",
    "desc": "面向 OPC（一人公司）的 AI 内容营销智能体：覆盖 Monetize / Publish / Engage / Create 四大能力，一键分发图文与视频到 14+ 平台、浏览器插件自动互动，支持 MCP 接入与 Docker 私有化部署。",
    "category": "ai",
    "tags": [
      "AI 营销",
      "内容分发",
      "MCP",
      "Agent"
    ],
    "license": "MIT",
    "platforms": [
      "web"
    ],
    "icon": "💰",
    "homepage": "https://aitoearn.ai/",
    "stars": 31031,
    "version": "v2.5.0",
    "versionSource": "release",
    "publishedAt": "2026-06-24T05:13:17Z",
    "updatedAt": "2026-12-21T04:34:09Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "codexplusplus",
    "name": "Codex++",
    "repo": "BigPizzaV3/CodexPlusPlus",
    "desc": "AI 编程 Agent 的统一管理应用：支持「万物皆拓展」的界面 / 钩子 / 工具扩展，内置本地网关让 50+ Agent 共用供应商列表并自动切换上游，还提供会话管理、用量统计与界面增强。",
    "category": "dev",
    "tags": [
      "实测",
      "推荐",
      "Codex",
      "AI 编程",
      "Tauri",
      "供应商管理"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win",
      "mac"
    ],
    "icon": "✨",
    "homepage": "https://codexpp.cc/",
    "stars": 33917,
    "version": "v2.9.19",
    "versionSource": "release",
    "publishedAt": "2026-12-23T09:57:06Z",
    "updatedAt": "2026-12-24T08:21:38Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "linux-cachyos",
    "name": "CachyOS Kernels",
    "repo": "CachyOS/linux-cachyos",
    "desc": "CachyOS 增强版 Linux 内核：提供 BORE / EEVDF / BMQ 调度器及 hardened、LTS、RT、server、Deckify 等变体，支持 x86-64-v3/v4 与 znver4 优化、Clang Thin LTO、AutoFDO + Propeller 编译优化。",
    "category": "system",
    "tags": [
      "Linux 内核",
      "调度器",
      "Arch Linux",
      "CachyOS"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "linux"
    ],
    "icon": "🌽",
    "homepage": "https://cachyos.org",
    "stars": 5093,
    "version": "6.17.9",
    "versionSource": "release",
    "publishedAt": "2025-12-01T17:26:09Z",
    "updatedAt": "2026-12-22T06:09:21Z",
    "language": "Shell",
    "archived": false
  },
  {
    "id": "opencode",
    "name": "OpenCode",
    "repo": "anomalyco/opencode",
    "desc": "开源 AI 编程 Agent：以终端 TUI 为核心，同时提供桌面客户端（Beta）与 IDE 扩展，支持多模型接入，可通过 npm / brew / pacman / Nix 等方式安装。",
    "category": "dev",
    "tags": [
      "实测",
      "推荐",
      "AI 编程",
      "Coding Agent",
      "TUI",
      "Rust"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "💻",
    "homepage": "https://opencode.ai",
    "stars": 235843,
    "version": "v2.6.7",
    "versionSource": "release",
    "publishedAt": "2026-12-22T10:06:34Z",
    "updatedAt": "2026-12-24T12:30:24Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "flameshot",
    "name": "Flameshot",
    "repo": "flameshot-org/flameshot",
    "desc": "强大而易用的开源截图工具（C++ / Qt）：支持区域截图、箭头 / 文字 / 马赛克等标注编辑、内置分享与命令行 / 快捷键触发，跨 Windows / macOS / Linux。",
    "category": "system",
    "tags": [
      "截图",
      "标注",
      "Qt",
      "C++"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "📸",
    "homepage": "https://flameshot.org",
    "stars": 32003,
    "version": "v15.0.0",
    "versionSource": "release",
    "publishedAt": "2026-11-07T16:42:38Z",
    "updatedAt": "2026-12-24T07:51:31Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "omniroute",
    "name": "OmniRoute",
    "repo": "cheaper-inference/OmniRoute",
    "desc": "开源免费的 AI 网关：把 500+ 供应商（含大量免费额度）聚合为一个 OpenAI 兼容端点，支持智能路由、配额感知自动切换、缓存与 token 压缩，可接入 Claude Code、Codex、Cursor、Cline、Copilot 等。",
    "category": "ai",
    "tags": [
      "AI 网关",
      "路由",
      "免费额度",
      "OpenAI 兼容"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "🛣️",
    "homepage": "https://omniroute.online",
    "stars": 96040,
    "version": "v3.8.56",
    "versionSource": "release",
    "publishedAt": "2026-12-24T11:56:13Z",
    "updatedAt": "2026-12-24T12:40:51Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "winutil",
    "name": "WinUtil",
    "repo": "ChrisTitusTech/winutil",
    "desc": "Chris Titus Tech 的 Windows 全能工具：一条 PowerShell 命令即可安装常用软件、系统精简与优化、故障修复和更新策略配置，支持 Standard / Minimal / Advanced 预设自动化。",
    "category": "system",
    "tags": [
      "Windows 优化",
      "系统精简",
      "软件安装",
      "PowerShell"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "🛠️",
    "homepage": "https://winutil.christitus.com/",
    "stars": 68974,
    "version": "26.12.13",
    "versionSource": "release",
    "publishedAt": "2026-12-13T20:06:59Z",
    "updatedAt": "2026-12-23T05:04:00Z",
    "language": "PowerShell",
    "archived": false
  },
  {
    "id": "winc",
    "name": "Winc",
    "repo": "DEEIX-AI/Winc",
    "desc": "基于 Rust 与自研 CPUI 工具包的轻量桌面代码编辑器：冷启动约 95ms，打开 GB 级大文件依旧流畅，内置多光标、分栏、Vim 模式、LSP 补全与 Git 集成。",
    "category": "dev",
    "tags": [
      "代码编辑器",
      "Rust",
      "LSP",
      "轻量"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🪶",
    "homepage": "https://winc.si",
    "stars": 6359,
    "version": "v0.3.1030",
    "versionSource": "release",
    "publishedAt": "2026-12-21T09:26:11Z",
    "updatedAt": "2026-12-24T12:37:33Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "reinstall",
    "name": "reinstall",
    "repo": "bin456789/reinstall",
    "desc": "一键 VPS 系统重装脚本：支持 Linux / Windows 任意方向重装、20 种常见发行版与官方原版 Windows ISO，自动配置 IP 与 VirtIO 驱动，适配 BIOS / EFI / ARM 及低配小鸡。",
    "category": "system",
    "tags": [
      "VPS",
      "重装系统",
      "DD",
      "网络安装"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "linux",
      "win"
    ],
    "icon": "🔄",
    "stars": 14601,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-20T04:29:36Z",
    "language": "Shell",
    "archived": false
  },
  {
    "id": "rune",
    "name": "Rune",
    "repo": "anomalyco/rune",
    "desc": "原生 GPU 渲染的 Rust UI 框架：覆盖 macOS / Windows / Linux / iOS / Android / Web，自带渲染器、文本、布局与弹簧动效，支持无头运行供 Agent 渲染 PNG、导出元素树并脚本化操控。",
    "category": "dev",
    "tags": [
      "Rust",
      "UI 框架",
      "GPU 渲染",
      "跨平台"
    ],
    "license": "MIT",
    "platforms": [
      "all"
    ],
    "icon": "🔮",
    "stars": 14357,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-24T10:15:56Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "harness2",
    "name": "Harness²",
    "repo": "google-research/harness2",
    "desc": "Google Research 的递归 Agent Harness 框架：在固定模型权重下，通过任务级 Propose–Probe–Compose 与 Harness 级经验反思双层递归持续优化提示、工具、记忆与编排，支持 OpenCode / Codex 执行器与多个专业基准。",
    "category": "ai",
    "tags": [
      "Agent Harness",
      "递归优化",
      "Benchmark",
      "研究"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🧗",
    "homepage": "https://harness2.github.io",
    "stars": 33161,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-11-02T02:17:27Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "multi-agent-account-manager",
    "name": "叠号",
    "repo": "ldjx7/multi-agent-account-manager",
    "desc": "基于 Tauri 2 的跨平台 AI 助手多账号隔离与多智能体群聊编排工作台，支持账号额度管理、本地 / 远程电脑操控与 MCP。",
    "category": "ai",
    "tags": [
      "多账号",
      "多智能体",
      "Tauri",
      "Computer Use"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "android",
      "ios"
    ],
    "icon": "👥",
    "homepage": "https://diehao.ldjx7.qzz.io",
    "stars": 1933,
    "version": "v0.9.13",
    "versionSource": "release",
    "publishedAt": "2026-12-23T06:51:41Z",
    "updatedAt": "2026-12-24T10:00:05Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "rattle",
    "name": "Rattle",
    "repo": "anthropics/rattle",
    "desc": "Anthropic 的类 Rust 依赖类型语言研究预览：支持从源码到机器码的端到端验证、默认内存安全与快速编译，配套 AnTT 证明助手与 x86 形式化模型。",
    "category": "dev",
    "tags": [
      "形式化验证",
      "编程语言",
      "Rust",
      "研究"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🪇",
    "stars": 32733,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-17T18:59:46Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "camoucat",
    "name": "Camoucat",
    "repo": "daijro/camoucat",
    "desc": "基于 Firefox 的开源反检测浏览器，面向网页抓取与 AI Agent：在浏览器底层伪装指纹、通过机器人检测，并可作为 Playwright / Puppeteer 的替代运行。",
    "category": "net",
    "tags": [
      "反检测浏览器",
      "爬虫",
      "Firefox",
      "隐私"
    ],
    "license": "MPL-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🐱",
    "homepage": "https://camoubrowser.com",
    "stars": 15084,
    "version": "v159.0-beta.48",
    "versionSource": "release",
    "publishedAt": "2026-12-14T11:33:17Z",
    "updatedAt": "2026-12-24T12:42:49Z",
    "language": "C",
    "archived": false
  },
  {
    "id": "winscript",
    "name": "WinScript",
    "repo": "flick9000/winscript",
    "desc": "Windows 脚本生成器：在网页上勾选去臃肿、隐私、性能优化与软件批量安装等项目，一键生成可执行的 PowerShell 脚本。",
    "category": "system",
    "tags": [
      "Windows 优化",
      "系统精简",
      "脚本生成"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "📜",
    "homepage": "https://winscript.cc/",
    "stars": 3170,
    "version": "v3.2.0",
    "versionSource": "release",
    "publishedAt": "2026-12-20T13:51:04Z",
    "updatedAt": "2026-12-20T13:34:35Z",
    "language": "Astro",
    "archived": false
  },
  {
    "id": "mango",
    "name": "Mango",
    "repo": "therealshulgin/mango",
    "desc": "任天堂风格的整合式模拟器前端（Tauri + Rust）：统一管理 Switch / Switch 2 / N64 / SNES 等平台的静态重编译与模拟游戏，支持封面库、模组、备份与自动更新。",
    "category": "media",
    "tags": [
      "模拟器",
      "游戏库",
      "Switch",
      "Tauri"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "linux"
    ],
    "icon": "🥭",
    "stars": 204,
    "version": "v0.8.3",
    "versionSource": "release",
    "publishedAt": "2026-12-21T09:43:32Z",
    "updatedAt": "2026-12-21T09:54:08Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "cloakbrowser",
    "name": "CloakBrowser",
    "repo": "CloakHQ/CloakBrowser",
    "desc": "通过 C++ 源码级指纹补丁实现的反检测 Chromium，可作为 Playwright / Puppeteer 的即插即用替代，面向爬虫与自动化场景，支持 Python / JavaScript 与 Docker。",
    "category": "net",
    "tags": [
      "反检测",
      "无头浏览器",
      "Playwright",
      "爬虫"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🥷",
    "homepage": "https://cloakbrowser.dev/",
    "stars": 36343,
    "version": "chromium-v159.0.8154.58.4-pro",
    "versionSource": "release",
    "publishedAt": "2026-12-23T18:34:21Z",
    "updatedAt": "2026-12-23T18:31:57Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "oxc",
    "name": "Oxc",
    "repo": "oxc-project/oxc",
    "desc": "用 Rust 编写的高性能 JavaScript / TypeScript 工具链：包含 Oxlint 与 Oxfmt、解析器、Transformer、压缩器与模块解析，支撑 Rolldown / Vite 等下一代前端工具。",
    "category": "dev",
    "tags": [
      "JavaScript",
      "TypeScript",
      "Linter",
      "Rust"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "⚓",
    "homepage": "https://oxc.rs",
    "stars": 24014,
    "version": "oxlint_v1.99.0",
    "versionSource": "release",
    "publishedAt": "2026-12-21T19:10:31Z",
    "updatedAt": "2026-12-24T12:35:32Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "tsrs",
    "name": "tsrs",
    "repo": "oxc-project/tsrs",
    "desc": "TypeScript 7 类型检查器的 Rust 移植：可作为 tsc 与语言服务的直接替代，目标 100% 兼容，同时显著降低内存占用并提升检查速度，支持 --fast 模式与浏览器 Playground。",
    "category": "dev",
    "tags": [
      "TypeScript",
      "类型检查",
      "Rust",
      "编译器"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🔷",
    "homepage": "https://www.npmjs.com/package/tsrs",
    "stars": 3824,
    "version": "v7.1.0",
    "versionSource": "release",
    "publishedAt": "2026-12-18T18:41:58Z",
    "updatedAt": "2026-12-24T11:04:40Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "orca",
    "name": "Orca",
    "repo": "stablyai/orca",
    "desc": "开源 Agent IDE：用自己的 Claude Code / Codex 订阅驱动一支 Bot 编队，在并行 worktree 或云 VM 中协作开发，支持 Slack / Linear / GitHub 触发、桌面端与移动端随时接管。",
    "category": "dev",
    "tags": [
      "Agent IDE",
      "多智能体",
      "Claude Code",
      "编排"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux",
      "ios",
      "android"
    ],
    "icon": "🐋",
    "homepage": "https://orca.dev",
    "stars": 209786,
    "version": "v1.4.321",
    "versionSource": "release",
    "publishedAt": "2026-12-23T11:59:45Z",
    "updatedAt": "2026-12-24T12:46:10Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "bob",
    "name": "Bob",
    "repo": "Bndrwe/bob",
    "desc": "面向 AI Agent 的 3D 建模、灯光与路径追踪引擎：单文件约 1 MB 无依赖，向 Agent 返回紧凑校验结果，支持命令行与 MCP，可输出模型、图片或视频。",
    "category": "ai",
    "tags": [
      "3D 建模",
      "路径追踪",
      "MCP",
      "AI Agent"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🪩",
    "homepage": "https://github.com/bndrwe/bob/releases/latest",
    "stars": 3714,
    "version": "v1.2.1",
    "versionSource": "release",
    "publishedAt": "2026-12-23T21:48:18Z",
    "updatedAt": "2026-12-24T00:36:11Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "motty",
    "name": "Motty",
    "repo": "t8y2/motty",
    "desc": "基于 Go 原生桌面框架 Viva 的一体化远程终端：集 SSH、SFTP、端口转发、VNC/RDP 与 AI 助手 / MCP 于一个无 WebView 的原生窗口。",
    "category": "net",
    "tags": [
      "SSH",
      "SFTP",
      "远程桌面",
      "MCP"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🔐",
    "homepage": "https://motty.page",
    "stars": 5480,
    "version": "v0.5.5",
    "versionSource": "release",
    "publishedAt": "2026-12-24T08:26:09Z",
    "updatedAt": "2026-12-24T12:32:45Z",
    "language": "Go",
    "archived": false
  },
  {
    "id": "rustxng",
    "name": "RustXNG",
    "repo": "RustXNG/RustXNG",
    "desc": "Rust 编写的自托管元搜索与网页提取服务，基于 SearXNG 思路：同一二进制提供 HTTP JSON API、Web UI 与 MCP，可选返回页面正文，无需 API Key 或外部索引。",
    "category": "net",
    "tags": [
      "元搜索",
      "自托管",
      "MCP",
      "Rust"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🔎",
    "homepage": "https://xng.sahen.site/",
    "stars": 1674,
    "version": "v1.4.0",
    "versionSource": "release",
    "publishedAt": "2026-12-24T03:06:19Z",
    "updatedAt": "2026-12-24T12:23:19Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "awesome-free-ai",
    "name": "awesome-free-ai",
    "repo": "KhairallahA/awesome-free-ai",
    "desc": "人工核验的免费 AI 服务清单：收录 142 个免费服务（其中 94 个免费 LLM API）与 110 个 $0 模型端点，逐条标注免费额度、限制、是否需绑卡与证明链接。",
    "category": "ai",
    "tags": [
      "免费 AI",
      "资源列表",
      "LLM API",
      "Awesome"
    ],
    "license": "MIT",
    "platforms": [
      "web"
    ],
    "icon": "🆓",
    "stars": 558,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-16T14:01:40Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "humanoit",
    "name": "Humanoit",
    "repo": "azakhary/humanoit",
    "desc": "开源浏览器 3D 角色编辑器：支持身体与面部雕刻、基于发丝的毛发造型、2D 纸样服装设计与布料模拟、动画及 GLB / OBJ 导出，配套本地 Companion 运行求解器。",
    "category": "media",
    "tags": [
      "3D 角色",
      "建模",
      "毛发",
      "服装设计"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux",
      "web"
    ],
    "icon": "🧑‍🎨",
    "homepage": "https://humanoit.dev",
    "stars": 7422,
    "version": "v1.1",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-23T13:00:55Z",
    "language": "JavaScript",
    "archived": false
  },
  {
    "id": "rattle-anything",
    "name": "rattle-anything",
    "repo": "fatihuzuntas/rattle-anything",
    "desc": "将单个纯函数移植到 Rattle 并自动校验的 Rust CLI：录制原始函数输入输出、回放并挖掘候选 requires / ensures 契约，再交给 Rattle 完成形式化证明。",
    "category": "dev",
    "tags": [
      "Rattle",
      "代码移植",
      "形式化验证",
      "CLI"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🔁",
    "stars": 49,
    "version": "v0.1.0",
    "versionSource": "release",
    "publishedAt": "2026-12-20T22:23:10Z",
    "updatedAt": "2026-12-23T22:20:49Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "bongocat",
    "name": "BongoCat",
    "repo": "vladelaina/BongoCat",
    "desc": "用 C 与 SDL3 / OpenGL 构建的跨平台桌面宠物：跟随键鼠输入敲鼓互动，轻量原生窗口运行。",
    "category": "system",
    "tags": [
      "桌面宠物",
      "键盘互动",
      "SDL3",
      "开源"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🥁",
    "homepage": "https://bongocat.pet",
    "stars": 4353,
    "version": "v1.15.0",
    "versionSource": "release",
    "publishedAt": "2026-09-26T12:41:28Z",
    "updatedAt": "2026-11-21T09:35:41Z",
    "language": "C",
    "archived": false
  },
  {
    "id": "hypomux",
    "name": "HypoMux",
    "repo": "Hypostasis-Cat/HypoMux",
    "desc": "面向 Windows 的多网卡聚合与分流工具：把多连接并发任务分配到有线、Wi-Fi、手机热点等活跃网卡同时传输，提升 Steam、下载器与浏览器大文件下载吞吐。",
    "category": "net",
    "tags": [
      "多网卡聚合",
      "网络加速",
      "负载均衡",
      "Windows"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "🧶",
    "homepage": "https://hypomux.com",
    "stars": 4399,
    "version": "v2.8.2",
    "versionSource": "release",
    "publishedAt": "2026-10-24T15:26:09Z",
    "updatedAt": "2026-12-24T11:50:27Z",
    "language": "Go",
    "archived": false
  },
  {
    "id": "deskdive",
    "name": "DeskDive",
    "repo": "lymvista/DeskDive",
    "desc": "Rust 编写的跨平台桌面操控工具：约 10–14 MB 单二进制，低于 6ms 截屏并支持即时接管，可接入任意模型以及 DeepSeek / Gemini Live / Ollama 与 stdio MCP。",
    "category": "ai",
    "tags": [
      "桌面操控",
      "Computer Use",
      "MCP",
      "Rust"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🤿",
    "homepage": "https://lymvista.github.io/DeskDive/",
    "stars": 6022,
    "version": "v0.4.2",
    "versionSource": "release",
    "publishedAt": "2026-12-21T15:52:48Z",
    "updatedAt": "2026-12-24T09:08:51Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "nanazip",
    "name": "NanaZip",
    "repo": "M2Team/NanaZip",
    "desc": "为现代 Windows 体验打造的 7-Zip 衍生版：提供 Windows 11 右键菜单、紧凑界面、更多解压格式与高压缩率，并支持 Microsoft Store 分发。",
    "category": "files",
    "tags": [
      "压缩软件",
      "7-Zip",
      "Windows 11",
      "开源"
    ],
    "license": "未标注",
    "platforms": [
      "win"
    ],
    "icon": "🗜️",
    "homepage": "https://nanazip.org",
    "stars": 17088,
    "version": "7.0.1935.0",
    "versionSource": "release",
    "publishedAt": "2026-12-18T16:32:33Z",
    "updatedAt": "2026-12-19T12:13:46Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "copyq",
    "name": "CopyQ",
    "repo": "hluk/CopyQ",
    "desc": "高级剪贴板管理器：自动监控系统剪贴板并保存到自定义标签页，支持搜索、编辑、固定、脚本 API 与命令行控制，跨 Windows / macOS / Linux。",
    "category": "system",
    "tags": [
      "剪贴板",
      "效率工具",
      "脚本",
      "Qt"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "📋",
    "homepage": "https://hluk.github.io/CopyQ/",
    "stars": 12875,
    "version": "v17.0.0",
    "versionSource": "release",
    "publishedAt": "2026-10-06T16:46:23Z",
    "updatedAt": "2026-12-22T07:40:31Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "free-for-dev",
    "name": "free-for-dev",
    "repo": "ripienaar/free-for-dev",
    "desc": "面向 DevOps / 基础设施开发者的免费服务清单：汇总 SaaS、PaaS、IaaS 等提供长期免费额度的服务，按类别整理并注明限制，社区持续维护。",
    "category": "dev",
    "tags": [
      "免费资源",
      "DevOps",
      "SaaS",
      "开发工具"
    ],
    "license": "未标注",
    "platforms": [
      "web"
    ],
    "icon": "🎁",
    "homepage": "https://free-for.dev/",
    "stars": 146418,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-24T09:07:20Z",
    "language": "HTML",
    "archived": false
  },
  {
    "id": "noca",
    "name": "NOCA",
    "repo": "NVIDIA/NOCA",
    "desc": "NVIDIA 开源计算机使用 Agent（NOCA）：面向桌面应用、浏览器与终端工作流的 computer-use 代理与 CLI，可在隔离目标机上运行任务并变化模型 / 环境进行研究。",
    "category": "ai",
    "tags": [
      "Computer Use",
      "NVIDIA",
      "桌面代理",
      "CLI"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "linux"
    ],
    "icon": "🎛️",
    "homepage": "https://docs.nvidia.com/noca/docs/overview",
    "stars": 11741,
    "version": "v0.0.2",
    "versionSource": "release",
    "publishedAt": "2026-12-23T04:48:08Z",
    "updatedAt": "2026-12-23T04:48:08Z",
    "language": "Python",
    "archived": false
  },
  {
    "id": "tern",
    "name": "Tern",
    "repo": "stencil-hq/tern",
    "desc": "Rust 编写的原生多路复用终端工作区：内置终端块、命令面板与远程会话，窗口关闭后由守护进程恢复所有面板与回滚，支持桌面、手机与浏览器多端接入。",
    "category": "dev",
    "tags": [
      "终端",
      "Rust",
      "工作区",
      "远程会话"
    ],
    "license": "MIT",
    "platforms": [
      "all"
    ],
    "icon": "🐚",
    "homepage": "https://stencil.so/tern",
    "stars": 3131,
    "version": "v1.0.3",
    "versionSource": "release",
    "publishedAt": "2026-12-23T15:19:04Z",
    "updatedAt": "2026-12-24T11:46:54Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "jev-chat-jarvis",
    "name": "Jev",
    "repo": "jev-chat/jev-chat-jarvis",
    "desc": "聊天辅助决策 AI 助手：回复前先分析对话意图与风险并给出建议，一键生成可编辑的回复草稿，最终是否发送由你决定；支持 Android / Windows / macOS / iOS。",
    "category": "ai",
    "tags": [
      "聊天助手",
      "AI 决策",
      "隐私",
      "跨平台"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "android",
      "ios"
    ],
    "icon": "💬",
    "homepage": "https://chatjevs.com",
    "stars": 8726,
    "version": "v1.7",
    "versionSource": "release",
    "publishedAt": "2026-10-05T16:12:03Z",
    "updatedAt": "2026-11-05T17:34:41Z",
    "language": "Kotlin",
    "archived": false
  },
  {
    "id": "kuku-remote",
    "name": "KuKu Remote",
    "repo": "kukuvm/kuku-remote",
    "desc": "Rust 编写的开源端到端加密远程桌面：支持最高 144Hz 串流、免 Root 控制手机、无需 SSH 的持久远程终端，并提供面向 AI Agent 的 MCP 网关与纯 CPU Lite 版本。",
    "category": "net",
    "tags": [
      "远程桌面",
      "端到端加密",
      "Rust",
      "MCP"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "all"
    ],
    "icon": "📡",
    "homepage": "https://remote.kukuvm.com",
    "stars": 1757,
    "version": "v0.1.9.039",
    "versionSource": "release",
    "publishedAt": "2026-12-24T04:51:00Z",
    "updatedAt": "2026-12-24T11:41:20Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "oppo-pad-mini-macos",
    "name": "OPPO Pad Mini macOS",
    "repo": "GuangYiDing/OPPO-Pad-Mini-macOS-Release",
    "desc": "在 OPPO Pad Mini（骁龙 8 Gen 5）上裸金属运行原生 macOS 27.3 的移植发布：含启动镜像、触控 / 手写笔与自动旋屏适配、双系统切换与刷机指南。",
    "category": "system",
    "tags": [
      "OPPO Pad Mini",
      "macOS",
      "骁龙",
      "刷机"
    ],
    "license": "未标注",
    "platforms": [
      "android",
      "mac"
    ],
    "icon": "💿",
    "stars": 3610,
    "version": "v0.5.2",
    "versionSource": "release",
    "publishedAt": "2026-12-23T02:49:15Z",
    "updatedAt": "2026-12-24T10:04:02Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "mioclip",
    "name": "MioClip",
    "repo": "mioclip/mioclip",
    "desc": "Rust 编写的原生 Windows 划词工具条（PopClip 替代）：基于 Direct2D 无 WebView 实现，支持 QuickJS 扩展、声明式取词规则与极低空闲占用。",
    "category": "system",
    "tags": [
      "划词工具条",
      "剪贴板",
      "PopClip",
      "Rust"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "✂️",
    "homepage": "https://mioclip.github.io",
    "stars": 157,
    "version": "v0.5.1",
    "versionSource": "release",
    "publishedAt": "2026-12-24T11:57:36Z",
    "updatedAt": "2026-12-24T11:41:40Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "immich",
    "name": "Immich",
    "repo": "immich-app/immich",
    "desc": "高性能自托管照片与视频管理方案：提供 Web 端与 iOS / Android 客户端、自动备份、时间线浏览、人脸与物体识别、共享相册等 Google Photos 替代能力。",
    "category": "media",
    "tags": [
      "相册管理",
      "自托管",
      "照片备份",
      "Google Photos"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "all"
    ],
    "icon": "🏞️",
    "homepage": "https://immich.app",
    "stars": 123809,
    "version": "v4.0.1",
    "versionSource": "release",
    "publishedAt": "2026-12-21T18:21:58Z",
    "updatedAt": "2026-12-24T10:52:44Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "knolo-core",
    "name": "Knolo",
    "repo": "HiveForensics-AI/knolo-core",
    "desc": "AI Agent 之间共享知识的开放框架：将知识打包为可移植、可校验的 Knowledge Image，按摘要固定并通过 MCP 本地挂载与确定性检索，无需向量数据库。",
    "category": "ai",
    "tags": [
      "知识共享",
      "MCP",
      "本地优先",
      "RAG"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "📚",
    "homepage": "https://knolo.org",
    "stars": 1394,
    "version": "v5.5.1",
    "versionSource": "release",
    "publishedAt": "2026-10-10T07:46:16Z",
    "updatedAt": "2026-12-24T12:41:23Z",
    "language": "JavaScript",
    "archived": false
  },
  {
    "id": "jcode",
    "name": "jcode",
    "repo": "1jehuang/jcode",
    "desc": "Rust 编写的高性能编程 Agent 运行框架：多个 Agent 共享一个后台进程并行工作，面向重型多智能体开发工作流，提供终端 TUI 与 MCP 支持。",
    "category": "dev",
    "tags": [
      "编程代理",
      "Rust",
      "CLI",
      "多智能体"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🧵",
    "homepage": "https://jcode.sh",
    "stars": 23992,
    "version": "v1.11.7",
    "versionSource": "release",
    "publishedAt": "2026-12-19T13:26:11Z",
    "updatedAt": "2026-12-24T03:24:51Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "wsm",
    "name": "WSM",
    "repo": "mxhm11cr/WSM",
    "desc": "Windows Subsystem for macOS（类 WSL 思路）：自动配置 macOS 运行环境，让 Mac 应用以独立窗口运行在 Windows 桌面上，集成任务栏、开始菜单与共享剪贴板。",
    "category": "system",
    "tags": [
      "macOS",
      "兼容层",
      "Windows",
      "跨平台运行"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win"
    ],
    "icon": "🍎",
    "stars": 8405,
    "version": "v0.2.9",
    "versionSource": "release",
    "publishedAt": "2026-12-20T17:16:23Z",
    "updatedAt": "2026-12-20T17:05:09Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "html-canvas",
    "name": "html-canvas",
    "repo": "tt-a1i/html-canvas",
    "desc": "本地 HTML 原型对比画布：并排比较多个交互原型，在页面上钉选反馈并整理为可供编程 Agent 使用的评审意见，配套 Agent Skill 与离线 HTML 版本。",
    "category": "dev",
    "tags": [
      "HTML 原型",
      "代码评审",
      "Agent Skill",
      "本地工具"
    ],
    "license": "MIT",
    "platforms": [
      "web"
    ],
    "icon": "🎨",
    "stars": 296,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-19T10:41:20Z",
    "language": "JavaScript",
    "archived": false
  },
  {
    "id": "nvdriver-windows",
    "name": "nvdriver-windows",
    "repo": "nvdriver/nvdriver-windows",
    "desc": "纯 Rust 净室实现的开源 NVIDIA Windows 显卡驱动：面向 CUDA、桌面与游戏场景，基于 nvdriver 构建，当前面向 WDDM 与 RTX 50 系提供 Alpha 版本。",
    "category": "system",
    "tags": [
      "显卡驱动",
      "NVIDIA",
      "Rust",
      "开源驱动"
    ],
    "license": "未标注",
    "platforms": [
      "win"
    ],
    "icon": "🎯",
    "stars": 1994,
    "version": "v0.3.0",
    "versionSource": "release",
    "publishedAt": "2026-12-22T00:12:28Z",
    "updatedAt": "2026-12-24T11:49:17Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "jillclimb",
    "name": "jillclimb",
    "repo": "openai/jillclimb",
    "desc": "OpenAI 开源的实验性 JavaScript / WebAssembly 运行时：使用 100% 安全 Rust 且无外部依赖、支持 no_std 嵌入，可为宿主提供执行燃料与内存预算及版本化状态快照。",
    "category": "dev",
    "tags": [
      "JavaScript 引擎",
      "WebAssembly",
      "Rust",
      "沙箱"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🪜",
    "homepage": "https://jillclimb.openai.chatgpt.site/",
    "stars": 873,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-22T21:35:26Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "quickjs-oxide",
    "name": "quickjs-oxide",
    "repo": "pocket-nexus/quickjs-oxide",
    "desc": "完全以安全 Rust（零 unsafe）重写的独立 QuickJS 实现：以语义特性对齐 QuickJS 2026-06-04 为目标，提供寄存器字节码解释器、CLI 与 WebAssembly 绑定。",
    "category": "dev",
    "tags": [
      "JavaScript 引擎",
      "QuickJS",
      "Rust",
      "解释器"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🟨",
    "homepage": "https://quickjs-oxide.pocket.nexus/",
    "stars": 213,
    "version": "v0.5.0",
    "versionSource": "release",
    "publishedAt": "2026-11-18T05:19:29Z",
    "updatedAt": "2026-12-24T10:05:34Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "tools3000",
    "name": "Tools3000",
    "repo": "yuan278501381/Tools3000",
    "desc": "纯原生 C++20 / Rust 打造的 Windows 全能效率套件（GPUI / Slint，零 Electron / WebView2）：集成 NTFS 与全文搜索、剪贴板、离线 OCR 与翻译、截图录屏、QuickLook、待办、Lua 工作流与窗口管理等。",
    "category": "system",
    "tags": [
      "效率套件",
      "文件搜索",
      "OCR",
      "Windows"
    ],
    "license": "GPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "⚒️",
    "homepage": "https://tools3000.org/",
    "stars": 2139,
    "version": "v1.7.18",
    "versionSource": "release",
    "publishedAt": "2026-12-24T04:52:42Z",
    "updatedAt": "2026-12-24T09:54:16Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "poketide",
    "name": "PokéTide",
    "repo": "Mnilax/poketide",
    "desc": "纯原生 JavaScript 编写的开源浏览器自动战斗游戏：1000+ 生物、单局最长 30 分钟、Mega 进化与多人合作，支持本地运行或部署到 Cloudflare Pages，也可 Fork 制作自己的版本。",
    "category": "media",
    "tags": [
      "自走棋",
      "浏览器游戏",
      "肉鸽",
      "JavaScript"
    ],
    "license": "未标注",
    "platforms": [
      "web"
    ],
    "icon": "🌊",
    "homepage": "https://poketide.com",
    "stars": 139,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-20T22:41:55Z",
    "language": "JavaScript",
    "archived": false
  },
  {
    "id": "wacos",
    "name": "WacOS",
    "repo": "renzyxreal/WacOS",
    "desc": "在 Windows 11 之上以原生 Rust 实现 macOS 风格桌面体验：菜单栏、Dock、Finder、聚焦搜索、控制中心与 Liquid Glass 视觉效果一应俱全。",
    "category": "system",
    "tags": [
      "macOS 风格",
      "Windows 11",
      "Rust",
      "桌面环境"
    ],
    "license": "未标注",
    "platforms": [
      "win"
    ],
    "icon": "🫧",
    "stars": 1281,
    "version": "build-73",
    "versionSource": "release",
    "publishedAt": "2026-12-23T22:08:43Z",
    "updatedAt": "2026-12-23T22:07:51Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "uiui",
    "name": "UiUi",
    "repo": "ktiays/UiUi",
    "desc": "UIKit 风格的跨平台 C++20 UI 框架：提供视图 / 控制器、导航、手势仲裁、弹簧动画与毛玻璃材质，搭配 IPR 支持 Metal / Vulkan / WebGPU / WebGL 2 渲染，覆盖 iOS、macOS、Android 与 Web。",
    "category": "dev",
    "tags": [
      "UI 框架",
      "C++20",
      "UIKit",
      "跨平台"
    ],
    "license": "MIT",
    "platforms": [
      "ios",
      "mac",
      "android",
      "web"
    ],
    "icon": "📐",
    "homepage": "https://uikit.even.how",
    "stars": 466,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-23T13:00:34Z",
    "language": "C++",
    "archived": false
  },
  {
    "id": "lumen",
    "name": "Lumen",
    "repo": "lucid-softworks/lumen",
    "desc": "从零用 Rust 编写的 JavaScript 引擎与运行时：仅依赖标准库、零第三方依赖，支持 ES 模块与 CommonJS、三级执行架构（含 ARM64 / x86-64 原生 JIT），Test262 测试 100% 通过。",
    "category": "dev",
    "tags": [
      "JavaScript 引擎",
      "Rust",
      "JIT",
      "运行时"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "💡",
    "homepage": "https://lumenjs.org",
    "stars": 641,
    "version": "v0.1.13",
    "versionSource": "release",
    "publishedAt": "2026-12-23T23:51:34Z",
    "updatedAt": "2026-12-24T12:44:27Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "react-compiler",
    "name": "React Compiler (Oxc)",
    "repo": "react/compiler",
    "desc": "基于 Oxc AST 的 React Compiler Rust 移植：提供编译与 lint 能力，附带 oxc-transform-react npm 包，并作为 Oxlint React 规则的编译器后端。",
    "category": "dev",
    "tags": [
      "React",
      "编译器",
      "Rust",
      "Oxc"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "⚛️",
    "homepage": "https://oxc.rs",
    "stars": 261,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-23T09:34:25Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "sleepy-character-lab",
    "name": "SleepyZone Character Studio",
    "repo": "sleepy-zone/sleepy-character-lab",
    "desc": "面向 DeepSeek Harness 的本地优先角色设计工作台：在侧边栏中把角色创意生成参考图、角色卡、发型 / 服装 / 鞋履 / 姿势素材库与角色渲染图，数据以 JSON 与图片形式保存在本地。",
    "category": "media",
    "tags": [
      "角色设计",
      "DeepSeek Harness",
      "素材库",
      "本地优先"
    ],
    "license": "未标注",
    "platforms": [
      "mac"
    ],
    "icon": "🎎",
    "stars": 392,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-24T09:06:44Z",
    "language": "HTML",
    "archived": false
  },
  {
    "id": "a2ui",
    "name": "A2UI",
    "repo": "a2ui-project/a2ui",
    "desc": "开源生成式 UI 框架：Agent 以流式布局数据描述界面，应用用原生组件在 React、Angular、Lit、Flutter、SwiftUI 与 Jetpack Compose 中渲染，并提供多语言 Agent SDK 与协议规范。",
    "category": "ai",
    "tags": [
      "生成式 UI",
      "AI Agent",
      "协议",
      "跨平台"
    ],
    "license": "Apache-2.0",
    "platforms": [
      "all"
    ],
    "icon": "🖼️",
    "homepage": "https://a2ui.org/",
    "stars": 20327,
    "version": "cli-v0.8.0",
    "versionSource": "release",
    "publishedAt": "2026-12-22T03:21:41Z",
    "updatedAt": "2026-12-24T03:12:30Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "open-pose-costume",
    "name": "Open Pose & Costume",
    "repo": "hongye007/open-pose-costume",
    "desc": "面向角色设计、绘画练习与 AI 创作的中英双语参考工作台：整合姿势、服饰与人物三类参考，支持筛选、组合与 OpenWego / Atomflow 或自定义 OpenAI 兼容接口生图，收藏与历史保存于本地浏览器。",
    "category": "media",
    "tags": [
      "姿势参考",
      "服饰",
      "角色设计",
      "AI 绘画"
    ],
    "license": "未标注",
    "platforms": [
      "web"
    ],
    "icon": "🧍",
    "homepage": "https://omilic.com",
    "stars": 992,
    "version": "v2.3.0",
    "versionSource": "release",
    "publishedAt": "2026-12-20T10:39:33Z",
    "updatedAt": "2026-12-20T10:39:33Z",
    "language": "TypeScript",
    "archived": false
  },
  {
    "id": "crypto-notes",
    "name": "Crypto Notes",
    "repo": "anthropics/crypto-notes",
    "desc": "Anthropic 公开的密码学研究笔记与不成熟想法集合（含 Lean 形式化内容），以 MIT 或 CC0 1.0 双许可发布，用于推动密码学讨论；仓库不接受 PR 与 issue。",
    "category": "dev",
    "tags": [
      "密码学",
      "研究笔记",
      "Lean",
      "Anthropic"
    ],
    "license": "CC0-1.0",
    "platforms": [
      "web"
    ],
    "icon": "🔏",
    "stars": 2051,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-22T19:17:42Z",
    "language": "Lean",
    "archived": false
  },
  {
    "id": "rustyrar",
    "name": "RustyRAR",
    "repo": "Sujalx77/Rustyrar",
    "desc": "Rust + Tauri v2 打造的高速多线程压缩包管理器：内存安全，支持 7Z / RAR / ZIP 等格式浏览与压缩、Zip-Slip 防护、右键菜单集成、文件夹视图与中文界面。",
    "category": "files",
    "tags": [
      "压缩软件",
      "Rust",
      "RAR",
      "Tauri"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "🗄️",
    "homepage": "https://sujalx77.github.io/Rustyrar/",
    "stars": 709,
    "version": "v0.3.9",
    "versionSource": "release",
    "publishedAt": "2026-12-24T10:42:34Z",
    "updatedAt": "2026-12-24T11:49:34Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "fframes",
    "name": "fframes",
    "repo": "dmtrKovalenko/fframes",
    "desc": "Rust 编写的程序化视频渲染框架：用代码描述画面与动画并高速渲染成视频，面向“视频 Vibe Coding”与 Agent 工作流，静态链接 FFmpeg / Skia。",
    "category": "media",
    "tags": [
      "视频渲染",
      "代码生成视频",
      "Rust",
      "动效"
    ],
    "license": "MIT",
    "platforms": [
      "win",
      "mac",
      "linux"
    ],
    "icon": "📽️",
    "homepage": "https://fframes.studio/",
    "stars": 7675,
    "version": "v1.5.0",
    "versionSource": "release",
    "publishedAt": "2026-12-16T02:40:41Z",
    "updatedAt": "2026-12-23T23:54:50Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "macdock",
    "name": "MacDock",
    "repo": "Yuniuy/MacDock",
    "desc": "原生 Rust 实现的 Windows 11 macOS 风格 Liquid Glass 程序坞：图标随光标波浪放大、Genie 回弹动效、雨雪玻璃特效、Direct3D 11 渲染与桌面小组件，支持便携运行。",
    "category": "system",
    "tags": [
      "桌面美化",
      "Dock",
      "Liquid Glass",
      "Windows 11"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "💠",
    "stars": 59,
    "version": "v49.7.1",
    "versionSource": "release",
    "publishedAt": "2026-12-24T10:30:55Z",
    "updatedAt": "2026-12-24T10:30:55Z",
    "language": "Rust",
    "archived": false
  },
  {
    "id": "wasmdroid",
    "name": "wasmdroid",
    "repo": "Aditya1404Sal/wasmdroid",
    "desc": "在浏览器标签页中运行 Android 15 / 16 / 17（LineageOS 22.2 / 23.2 / 24）：基于编译为 WebAssembly 的真实 Linux 内核，无需安装或云手机，导入 APK 即可运行并支持 adb 调试。",
    "category": "media",
    "tags": [
      "Android 模拟器",
      "WebAssembly",
      "浏览器",
      "LineageOS"
    ],
    "license": "MIT",
    "platforms": [
      "web"
    ],
    "icon": "🟩",
    "homepage": "https://wasmdroid.dev",
    "stars": 2445,
    "version": "v0.0.1",
    "versionSource": "release",
    "publishedAt": "2026-12-11T07:41:43Z",
    "updatedAt": "2026-12-24T12:46:03Z",
    "language": "Go",
    "archived": false
  },
  {
    "id": "microsoft-ui-reactor",
    "name": "Microsoft.UI.Reactor",
    "repo": "microsoft/microsoft-ui-reactor",
    "desc": "微软实验性的 WinUI 声明式 UI 框架扩展：用纯 C# 描述界面（无 XAML、无数据绑定、无 ViewModel），API 尚在预览阶段并可能变化。",
    "category": "dev",
    "tags": [
      "WinUI",
      "C#",
      "声明式 UI",
      "Windows"
    ],
    "license": "MIT",
    "platforms": [
      "win"
    ],
    "icon": "⚗️",
    "stars": 1021,
    "version": "v0.1.0-preview.19",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-24T08:16:15Z",
    "language": "C#",
    "archived": false
  }
];
