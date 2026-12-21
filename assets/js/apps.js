/* 由 scripts/sync.mjs 自动生成，请勿直接编辑。
 * 修改软件信息请编辑 data/apps.json，然后运行 npm run sync。
 * 同步时间：2026-12-21T07:13:44.456Z
 */

const META = {
  "syncedAt": "2026-12-21T07:13:44.456Z",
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
    "stars": 17100,
    "version": "v1.3.2",
    "versionSource": "release",
    "publishedAt": "2026-12-20T18:26:03Z",
    "updatedAt": "2026-12-21T06:42:37Z",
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
      "推荐使用",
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
    "stars": 29878,
    "version": "v0.9.1",
    "versionSource": "release",
    "publishedAt": "2026-12-17T20:01:33Z",
    "updatedAt": "2026-12-21T06:54:35Z",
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
    "stars": 20312,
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
    "stars": 25319,
    "version": "v1.1.33",
    "versionSource": "release",
    "publishedAt": "2026-12-21T06:01:38Z",
    "updatedAt": "2026-12-21T07:05:45Z",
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
    "stars": 7480,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-15T21:39:32Z",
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
      "推荐使用",
      "文件管理器",
      "GPUI",
      "Rust"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "📂",
    "stars": 21848,
    "version": "v0.14.1",
    "versionSource": "release",
    "publishedAt": "2026-12-20T09:38:19Z",
    "updatedAt": "2026-12-21T07:00:09Z",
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
    "stars": 7354,
    "version": "v0.8.7",
    "versionSource": "release",
    "publishedAt": "2026-12-19T10:16:22Z",
    "updatedAt": "2026-12-20T22:35:31Z",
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
    "stars": 17856,
    "version": "v0.11.0",
    "versionSource": "release",
    "publishedAt": "2026-12-19T11:10:20Z",
    "updatedAt": "2026-12-21T06:32:37Z",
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
    "stars": 5172,
    "version": "v2.20.0",
    "versionSource": "release",
    "publishedAt": "2026-12-18T09:36:49Z",
    "updatedAt": "2026-12-18T09:30:23Z",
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
    "stars": 13544,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-21T01:25:30Z",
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
    "stars": 2744,
    "version": "v1.6.0",
    "versionSource": "release",
    "publishedAt": "2026-12-19T00:20:32Z",
    "updatedAt": "2026-12-19T00:10:59Z",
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
    "stars": 666,
    "version": "v0.42.5",
    "versionSource": "release",
    "publishedAt": "2026-12-20T20:34:17Z",
    "updatedAt": "2026-12-20T20:15:02Z",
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
    "stars": 2048,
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
    "stars": 13914,
    "version": "v0.1.6",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-21T06:49:36Z",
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
    "stars": 14551,
    "version": "v1.7.13-4-20261221",
    "versionSource": "release",
    "publishedAt": "2026-12-20T21:41:59Z",
    "updatedAt": "2026-12-21T06:07:35Z",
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
    "stars": 28983,
    "version": "v2.3.0",
    "versionSource": "release",
    "publishedAt": "2026-12-08T05:02:07Z",
    "updatedAt": "2026-12-21T07:10:22Z",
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
    "stars": 142629,
    "version": "v0.102.3290",
    "versionSource": "release",
    "publishedAt": "2026-12-01T04:59:17Z",
    "updatedAt": "2026-12-21T07:10:58Z",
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
    "stars": 27904,
    "version": "v2027.1.0",
    "versionSource": "release",
    "publishedAt": "2026-12-09T19:57:56Z",
    "updatedAt": "2026-12-18T15:31:31Z",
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
    "stars": 66370,
    "version": "2026.12.09",
    "versionSource": "release",
    "publishedAt": "2026-12-09T20:09:09Z",
    "updatedAt": "2026-12-20T21:24:50Z",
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
    "stars": 11613,
    "version": "v1.6.3",
    "versionSource": "release",
    "publishedAt": "2026-12-17T14:13:19Z",
    "updatedAt": "2026-12-21T02:38:40Z",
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
    "stars": 8489,
    "version": "v0.4.1",
    "versionSource": "release",
    "publishedAt": "2026-12-12T07:03:00Z",
    "updatedAt": "2026-12-21T06:07:07Z",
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
    "stars": 13671,
    "version": "v2.0.35",
    "versionSource": "release",
    "publishedAt": "2026-12-19T05:37:04Z",
    "updatedAt": "2026-12-21T07:10:07Z",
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
    "stars": 30212,
    "version": "v8.9.9.1",
    "versionSource": "release",
    "publishedAt": "2026-11-12T01:22:26Z",
    "updatedAt": "2026-12-19T00:42:49Z",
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
    "stars": 136646,
    "version": "1.5.5",
    "versionSource": "release",
    "publishedAt": "2026-12-08T11:40:02Z",
    "updatedAt": "2026-12-21T07:13:07Z",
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
    "stars": 7390,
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
    "stars": 7019,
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
    "stars": 4908,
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
    "stars": 4869,
    "version": "v0.25.1",
    "versionSource": "release",
    "publishedAt": "2026-12-04T05:52:30Z",
    "updatedAt": "2026-12-21T00:50:51Z",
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
    "stars": 4797,
    "version": "v1.11.0",
    "versionSource": "release",
    "publishedAt": "2026-11-29T11:40:08Z",
    "updatedAt": "2026-12-12T15:53:49Z",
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
    "stars": 2169,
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
    "stars": 1499,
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
    "stars": 100788,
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
    "stars": 99354,
    "version": "v3.6.2",
    "versionSource": "release",
    "publishedAt": "2026-12-18T00:43:35Z",
    "updatedAt": "2026-12-21T06:05:11Z",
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
    "stars": 60749,
    "version": "v12.4",
    "versionSource": "release",
    "publishedAt": "2026-10-26T21:30:17Z",
    "updatedAt": "2026-12-20T20:21:39Z",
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
    "stars": 33629,
    "version": "26.11",
    "versionSource": "release",
    "publishedAt": "2026-12-09T16:57:23Z",
    "updatedAt": "2026-12-18T17:10:53Z",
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
    "stars": 24818,
    "version": "v20.4.0",
    "versionSource": "release",
    "publishedAt": "2026-12-18T18:39:45Z",
    "updatedAt": "2026-12-20T19:35:36Z",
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
    "stars": 19981,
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
    "stars": 137,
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
    "stars": 1136,
    "version": "v2.3.5",
    "versionSource": "release",
    "publishedAt": "2026-12-20T16:45:27Z",
    "updatedAt": "2026-12-20T16:43:10Z",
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
    "stars": 8096,
    "version": "v3.2.0",
    "versionSource": "release",
    "publishedAt": "2026-12-21T00:45:20Z",
    "updatedAt": "2026-12-21T00:30:13Z",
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
    "stars": 111211,
    "version": "v0.10.58",
    "versionSource": "release",
    "publishedAt": "2026-12-20T21:18:18Z",
    "updatedAt": "2026-12-21T06:53:27Z",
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
    "stars": 34466,
    "version": "v0.4.7",
    "versionSource": "release",
    "publishedAt": "2026-12-14T08:53:40Z",
    "updatedAt": "2026-12-21T06:19:46Z",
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
      "半成品",
      "BUG较多",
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
    "stars": 14271,
    "version": "v1.151.0.4",
    "versionSource": "release",
    "publishedAt": "2026-12-18T08:44:59Z",
    "updatedAt": "2026-12-20T22:00:50Z",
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
    "stars": 26905,
    "version": "cap-v0.7.1",
    "versionSource": "release",
    "publishedAt": "2026-12-13T16:36:44Z",
    "updatedAt": "2026-12-20T15:07:47Z",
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
    "stars": 281,
    "version": "rs-v1.0.7",
    "versionSource": "release",
    "publishedAt": "2026-12-19T17:39:46Z",
    "updatedAt": "2026-12-20T09:24:33Z",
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
    "stars": 12576,
    "version": "v2.3.2",
    "versionSource": "release",
    "publishedAt": "2026-12-19T14:05:46Z",
    "updatedAt": "2026-12-19T14:05:45Z",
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
    "stars": 5028,
    "version": "v0.3.0",
    "versionSource": "release",
    "publishedAt": "2026-12-12T04:10:57Z",
    "updatedAt": "2026-12-20T19:49:53Z",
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
    "stars": 1767,
    "version": "v1.3.0",
    "versionSource": "release",
    "publishedAt": "2026-12-15T21:10:39Z",
    "updatedAt": "2026-12-19T15:23:28Z",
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
    "stars": 46479,
    "version": "1.27.1b",
    "versionSource": "release",
    "publishedAt": "2026-12-19T12:27:28Z",
    "updatedAt": "2026-12-21T02:51:21Z",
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
    "stars": 36915,
    "version": "v0.3.0",
    "versionSource": "release",
    "publishedAt": "2026-12-17T06:43:31Z",
    "updatedAt": "2026-12-21T03:58:22Z",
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
    "stars": 24108,
    "version": "v0.23.2",
    "versionSource": "release",
    "publishedAt": "2026-12-02T11:09:44Z",
    "updatedAt": "2026-12-21T05:52:19Z",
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
    "stars": 42296,
    "version": "v0.2.9",
    "versionSource": "release",
    "publishedAt": "2026-12-10T13:15:33Z",
    "updatedAt": "2026-12-21T02:12:43Z",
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
    "stars": 11886,
    "version": "v0.1.69",
    "versionSource": "release",
    "publishedAt": "2026-12-20T18:27:36Z",
    "updatedAt": "2026-12-20T18:25:16Z",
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
    "stars": 124008,
    "version": "1.0.12",
    "versionSource": "release",
    "publishedAt": "2026-12-08T21:30:45Z",
    "updatedAt": "2026-12-16T19:51:26Z",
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
    "stars": 56617,
    "version": "v0.45.1",
    "versionSource": "release",
    "publishedAt": "2026-12-15T02:25:39Z",
    "updatedAt": "2026-12-21T03:31:32Z",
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
    "stars": 41286,
    "version": "v0.0.88",
    "versionSource": "release",
    "publishedAt": "2026-12-17T23:28:40Z",
    "updatedAt": "2026-12-17T23:28:40Z",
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
    "stars": 11489,
    "version": "1.0.23",
    "versionSource": "release",
    "publishedAt": "2026-12-17T21:30:18Z",
    "updatedAt": "2026-12-17T21:22:52Z",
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
    "stars": 10425,
    "version": "v1.0.0",
    "versionSource": "release",
    "publishedAt": "2026-12-11T19:21:06Z",
    "updatedAt": "2026-12-20T14:34:42Z",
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
    "stars": 29364,
    "version": "v1.4.1",
    "versionSource": "release",
    "publishedAt": "2026-12-09T23:20:01Z",
    "updatedAt": "2026-12-20T20:23:52Z",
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
    "stars": 36619,
    "version": "cua-spaces-v0.43.0",
    "versionSource": "release",
    "publishedAt": "2026-12-21T03:44:07Z",
    "updatedAt": "2026-12-21T06:57:22Z",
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
    "stars": 13262,
    "version": "v0.3.21",
    "versionSource": "release",
    "publishedAt": "2026-12-18T05:58:20Z",
    "updatedAt": "2026-12-21T04:42:48Z",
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
    "stars": 1607,
    "version": "v3.3.3",
    "versionSource": "release",
    "publishedAt": "2026-12-17T05:42:52Z",
    "updatedAt": "2026-12-17T05:42:51Z",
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
    "stars": 298077,
    "version": "dsh-v0.3.0-rc.4",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-17T11:51:47Z",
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
    "stars": 349,
    "version": "v0.8.1",
    "versionSource": "release",
    "publishedAt": "2026-12-20T18:58:40Z",
    "updatedAt": "2026-12-21T01:10:52Z",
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
    "stars": 30702,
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
    "stars": 33854,
    "version": "v2.9.13",
    "versionSource": "release",
    "publishedAt": "2026-12-16T13:10:47Z",
    "updatedAt": "2026-12-21T04:58:49Z",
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
    "stars": 5072,
    "version": "6.17.9",
    "versionSource": "release",
    "publishedAt": "2025-12-01T17:26:09Z",
    "updatedAt": "2026-12-20T08:52:10Z",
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
    "stars": 234882,
    "version": "v2.6.6",
    "versionSource": "release",
    "publishedAt": "2026-12-20T07:28:46Z",
    "updatedAt": "2026-12-21T07:08:23Z",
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
    "stars": 31957,
    "version": "v15.0.0",
    "versionSource": "release",
    "publishedAt": "2026-11-07T16:42:38Z",
    "updatedAt": "2026-12-19T20:45:48Z",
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
    "stars": 95318,
    "version": "v3.8.55",
    "versionSource": "release",
    "publishedAt": "2026-12-06T14:42:39Z",
    "updatedAt": "2026-12-21T06:43:09Z",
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
    "stars": 68411,
    "version": "26.12.13",
    "versionSource": "release",
    "publishedAt": "2026-12-13T20:06:59Z",
    "updatedAt": "2026-12-18T20:16:15Z",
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
    "stars": 5388,
    "version": "v0.3.978",
    "versionSource": "release",
    "publishedAt": "2026-12-20T17:07:54Z",
    "updatedAt": "2026-12-21T07:12:02Z",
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
    "stars": 14568,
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
    "stars": 13450,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-21T06:23:54Z",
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
    "stars": 31236,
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
    "stars": 1595,
    "version": "v0.9.7",
    "versionSource": "release",
    "publishedAt": "2026-12-21T00:06:27Z",
    "updatedAt": "2026-12-20T23:52:48Z",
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
    "stars": 27026,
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
    "stars": 14977,
    "version": "v159.0-beta.48",
    "versionSource": "release",
    "publishedAt": "2026-12-14T11:33:17Z",
    "updatedAt": "2026-12-20T14:16:23Z",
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
    "stars": 3143,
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
    "stars": 158,
    "version": "v0.8.2",
    "versionSource": "release",
    "publishedAt": "2026-12-19T15:46:42Z",
    "updatedAt": "2026-12-19T15:55:57Z",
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
    "stars": 36252,
    "version": "chromium-v159.0.8154.58.1-pro",
    "versionSource": "release",
    "publishedAt": "2026-12-15T18:14:01Z",
    "updatedAt": "2026-12-20T20:12:32Z",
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
    "stars": 23946,
    "version": "oxlint_v1.98.0",
    "versionSource": "release",
    "publishedAt": "2026-12-14T12:25:36Z",
    "updatedAt": "2026-12-21T07:00:01Z",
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
    "stars": 3781,
    "version": "v7.1.0",
    "versionSource": "release",
    "publishedAt": "2026-12-18T18:41:58Z",
    "updatedAt": "2026-12-21T07:11:42Z",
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
    "stars": 200130,
    "version": "v1.4.316",
    "versionSource": "release",
    "publishedAt": "2026-12-20T09:54:07Z",
    "updatedAt": "2026-12-21T07:11:50Z",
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
    "stars": 2542,
    "version": "v1.0.1",
    "versionSource": "release",
    "publishedAt": "2026-12-20T23:45:18Z",
    "updatedAt": "2026-12-21T06:23:02Z",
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
    "stars": 5013,
    "version": "v0.4.98",
    "versionSource": "release",
    "publishedAt": "2026-12-21T05:01:53Z",
    "updatedAt": "2026-12-21T07:11:05Z",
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
    "stars": 1497,
    "version": "v1.2.0",
    "versionSource": "release",
    "publishedAt": "2026-12-20T17:19:25Z",
    "updatedAt": "2026-12-20T22:12:07Z",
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
    "stars": 516,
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
    "stars": 5677,
    "version": "v1.1",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-21T00:18:46Z",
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
    "stars": 42,
    "version": "v0.1.0",
    "versionSource": "release",
    "publishedAt": "2026-12-20T22:23:10Z",
    "updatedAt": "2026-12-20T22:33:33Z",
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
    "stars": 4328,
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
    "stars": 4386,
    "version": "v2.8.2",
    "versionSource": "release",
    "publishedAt": "2026-10-24T15:26:09Z",
    "updatedAt": "2026-12-21T05:43:03Z",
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
    "stars": 4649,
    "version": "v0.4.1",
    "versionSource": "release",
    "publishedAt": "2026-12-20T00:50:36Z",
    "updatedAt": "2026-12-21T05:00:18Z",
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
    "stars": 17012,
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
    "stars": 12853,
    "version": "v17.0.0",
    "versionSource": "release",
    "publishedAt": "2026-10-06T16:46:23Z",
    "updatedAt": "2026-12-19T16:52:20Z",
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
    "stars": 146190,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-21T05:32:02Z",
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
    "stars": 3821,
    "version": "v0.0.1",
    "versionSource": "release",
    "publishedAt": "2026-12-16T19:56:04Z",
    "updatedAt": "2026-12-21T05:42:04Z",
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
    "stars": 1995,
    "version": "v1.0.1",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-21T05:25:08Z",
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
    "stars": 8709,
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
    "stars": 1372,
    "version": "v0.1.9.026",
    "versionSource": "release",
    "publishedAt": "2026-12-20T20:21:51Z",
    "updatedAt": "2026-12-20T21:29:27Z",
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
    "stars": 1425,
    "version": "v0.4.0",
    "versionSource": "release",
    "publishedAt": "2026-12-20T19:22:21Z",
    "updatedAt": "2026-12-21T04:03:37Z",
    "language": "C++",
    "archived": false
  }
];
