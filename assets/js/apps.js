/* 由 scripts/sync.mjs 自动生成，请勿直接编辑。
 * 修改软件信息请编辑 data/apps.json，然后运行 npm run sync。
 * 同步时间：2026-12-12T06:50:45.452Z
 */

const META = {
  "syncedAt": "2026-12-12T06:50:45.452Z",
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
    "stars": 6371,
    "version": "v1.2.0",
    "versionSource": "release",
    "publishedAt": "2026-12-10T17:32:58Z",
    "updatedAt": "2026-12-12T06:40:50Z",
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
    "stars": 14938,
    "version": "v0.8.0",
    "versionSource": "release",
    "publishedAt": "2026-12-07T14:16:39Z",
    "updatedAt": "2026-12-11T23:16:22Z",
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
    "stars": 20074,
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
    "stars": 25121,
    "version": "v1.1.31",
    "versionSource": "release",
    "publishedAt": "2026-12-07T18:33:50Z",
    "updatedAt": "2026-12-12T06:31:11Z",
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
    "stars": 6230,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-12T03:32:36Z",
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
      "文件管理器",
      "GPUI",
      "Rust"
    ],
    "license": "AGPL-3.0",
    "platforms": [
      "win"
    ],
    "icon": "📂",
    "stars": 10306,
    "version": "v0.12.3",
    "versionSource": "release",
    "publishedAt": "2026-12-10T08:11:50Z",
    "updatedAt": "2026-12-12T00:14:53Z",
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
    "stars": 4312,
    "version": "v0.8.1",
    "versionSource": "release",
    "publishedAt": "2026-12-08T08:11:19Z",
    "updatedAt": "2026-12-08T09:49:03Z",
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
    "stars": 8664,
    "version": "v0.5",
    "versionSource": "release",
    "publishedAt": "2026-12-11T14:35:39Z",
    "updatedAt": "2026-12-12T06:28:33Z",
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
    "stars": 4779,
    "version": "v2.19.4",
    "versionSource": "release",
    "publishedAt": "2026-12-08T08:16:13Z",
    "updatedAt": "2026-12-08T08:07:26Z",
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
    "stars": 12963,
    "version": "main",
    "versionSource": "branch",
    "publishedAt": null,
    "updatedAt": "2026-12-12T01:27:48Z",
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
    "stars": 2007,
    "version": "v1.4.3",
    "versionSource": "release",
    "publishedAt": "2026-12-10T22:29:53Z",
    "updatedAt": "2026-12-10T22:21:22Z",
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
    "stars": 582,
    "version": "v0.41.6",
    "versionSource": "release",
    "publishedAt": "2026-12-09T21:49:01Z",
    "updatedAt": "2026-12-10T16:18:25Z",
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
    "stars": 1469,
    "version": "v0.1.8",
    "versionSource": "release",
    "publishedAt": "2026-12-04T13:31:38Z",
    "updatedAt": "2026-12-11T14:12:28Z",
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
    "stars": 10592,
    "version": "v0.1.5",
    "versionSource": "tag",
    "publishedAt": null,
    "updatedAt": "2026-12-12T02:03:42Z",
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
    "stars": 13497,
    "version": "v1.7.10-20261211",
    "versionSource": "release",
    "publishedAt": "2026-12-10T21:46:11Z",
    "updatedAt": "2026-12-11T18:56:20Z",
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
    "stars": 27509,
    "version": "v2.3.0",
    "versionSource": "release",
    "publishedAt": "2026-12-08T05:02:07Z",
    "updatedAt": "2026-12-12T04:28:30Z",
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
    "stars": 142124,
    "version": "v0.102.3290",
    "versionSource": "release",
    "publishedAt": "2026-12-01T04:59:17Z",
    "updatedAt": "2026-12-12T02:31:27Z",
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
    "stars": 27699,
    "version": "v2027.1.0",
    "versionSource": "release",
    "publishedAt": "2026-12-09T19:57:56Z",
    "updatedAt": "2026-12-12T06:42:41Z",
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
    "stars": 65316,
    "version": "2026.12.09",
    "versionSource": "release",
    "publishedAt": "2026-12-09T20:09:09Z",
    "updatedAt": "2026-12-09T20:27:54Z",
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
    "stars": 10773,
    "version": "v1.6.2",
    "versionSource": "release",
    "publishedAt": "2026-11-25T08:18:29Z",
    "updatedAt": "2026-12-10T12:24:52Z",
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
    "stars": 8336,
    "version": "v0.4.0",
    "versionSource": "release",
    "publishedAt": "2026-12-02T12:44:34Z",
    "updatedAt": "2026-12-10T07:10:12Z",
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
    "stars": 13627,
    "version": "v2.0.34",
    "versionSource": "release",
    "publishedAt": "2026-12-11T05:22:31Z",
    "updatedAt": "2026-12-12T04:33:54Z",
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
    "stars": 30126,
    "version": "v8.9.9.1",
    "versionSource": "release",
    "publishedAt": "2026-11-12T01:22:26Z",
    "updatedAt": "2026-12-12T03:28:14Z",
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
    "stars": 134739,
    "version": "1.5.5",
    "versionSource": "release",
    "publishedAt": "2026-12-08T11:40:02Z",
    "updatedAt": "2026-12-12T06:44:27Z",
    "language": "Rust",
    "archived": false
  }
];
