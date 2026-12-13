# WindowsAlter

一份为 Windows 而做的开源软件清单。收录真正好用、持续维护的项目，展示分类、简介、最新版本号、更新时间和 GitHub Stars，并部署在 GitHub Pages 上。

## 功能

- 网格与列表视图 / 分类 / 搜索 / 排序 / 收藏（收藏保存在浏览器本地）
- 深色 / 浅色主题，跟随系统并可手动切换
- 卡片展示最新版本、更新时间、Star 数、许可证与支持平台
- 详情弹窗：版本发布日期、官网、仓库链接、一键复制
- 纯静态 HTML + CSS + 原生 JS，无构建依赖
- GitHub Actions 每周自动同步版本号、更新时间和星标数

## 本地预览

```bash
# Node 18+
npm run serve
# 打开 http://localhost:8000

# 或者
python -m http.server 8000
```

## 收录 / 修改软件

所有内容都在 `data/apps.json`，这是唯一数据源。

```json
{
  "id": "rustyfiles",
  "name": "RustyFiles",
  "repo": "gelenmedya/rustyfiles",
  "desc": "用 Rust 重写的 Windows / macOS 文件管理器……",
  "category": "files",
  "tags": ["文件管理", "双栏", "Rust"],
  "license": "MIT",
  "platforms": ["win", "mac"],
  "icon": "🗂️",
  "homepage": "https://rustyfiles.com"
}
```

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 唯一标识，用于收藏和弹窗，建议用英文短横线 |
| `name` | 是 | 展示名称 |
| `repo` | 是 | GitHub 仓库，格式 `owner/repo` |
| `desc` | 是 | 一两句话介绍，卡片上显示两行 |
| `category` | 是 | 分类 id，见 `categories` |
| `tags` | 是 | 标签数组，卡片最多显示 3 个 |
| `license` | 是 | 许可证，如 `MIT`、`AGPL-3.0`、`未标注` |
| `platforms` | 是 | 平台：`win` / `mac` / `linux` / `web` / `ios` / `android` / `all` |
| `icon` | 否 | 本地图标优先，未配置时使用该 emoji，默认 📦 |
| `homepage` | 否 | 官网地址，有值时弹窗显示「官网」按钮 |

分类在同一个文件的 `categories` 数组中：

```json
{
  "id": "files",
  "name": "文件管理",
  "c1": "#fbbf24",
  "c2": "#fb923c"
}
```

`c1` / `c2` 会用于该分类卡片的图标底色、版本徽章和悬浮描边。

添加完成后运行：

```bash
npm run sync
```

脚本会读取每个仓库的 GitHub API 信息，自动写入：

- `stars`
- `version`：优先最新 Release，其次最新 Tag，没有则记为 `main`
- `versionSource`：`release` / `tag` / `branch`
- `publishedAt`：Release 发布时间
- `updatedAt`：仓库最近一次 push 时间
- `language`、`archived`

然后重新生成 `assets/js/apps.js`。**不要直接编辑这个生成文件。**

> 未登录 GitHub API 时每小时只有 60 次请求。收录较多时建议设置 Token：
>
> ```powershell
> $env:GITHUB_TOKEN = (gh auth token); npm run sync
> ```
>
> ```bash
> GITHUB_TOKEN=ghp_xxx npm run sync
> ```

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库（例如 `WindowsAlter`），把本项目推送到 `main` 分支。
2. 打开仓库 **Settings → Pages → Build and deployment**，把 Source 设为 **GitHub Actions**。
3. 推送后 `Deploy to GitHub Pages` 工作流会自动运行，完成后访问：
   `https://<你的用户名>.github.io/<仓库名>/`
4. 之后每次 push 都会自动部署；工作流还会在每周一自动执行一次 `sync.mjs`，刷新版本号和更新时间。

仓库地址默认根据 GitHub Pages 域名自动识别。如果使用自定义域名，请修改 `assets/js/main.js` 顶部的：

```js
const SITE = {
  repo: "https://github.com/your-name/your-repo",
};
```

> 注意：`deploy.yml` 在构建时会运行同步脚本，但不会把结果提交回仓库。仓库里的 `apps.js` 保留上一次本地同步的结果；如果希望仓库内数据也保持最新，可以本地运行一次 `npm run sync` 再提交。

## 目录结构

```text
.
├── index.html
├── data/
│   └── apps.json              # 软件与分类数据（唯一数据源）
├── assets/
│   ├── css/style.css
│   ├── img/                   # 站点图标、首屏插画与软件图标
│   └── js/
│       ├── apps.js            # 由 sync.mjs 生成，请勿手改
│       ├── icons.js           # 分类、平台和软件图标
│       └── main.js            # 搜索、筛选、收藏、弹窗、主题
├── scripts/
│   └── sync.mjs               # GitHub 元数据同步脚本
├── .github/workflows/
│   └── deploy.yml             # 自动同步 + 部署 Pages
├── package.json
└── .nojekyll
```

## 图标来源

软件图标仅用于标识对应项目，原始文件见 [PowerToys](https://github.com/microsoft/PowerToys/blob/main/doc/images/icons/PowerToys%20icon/PNG/PowerToysAppList.targetsize-256.png)、[RustDesk](https://github.com/rustdesk/rustdesk/blob/master/res/128x128.png)、[OpenCut](https://github.com/OpenCut-app/OpenCut/blob/main/brand/marks/icon.svg)、[Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF/blob/main/docs/stirling.svg) 与 [Jellyfin](https://github.com/jellyfin/jellyfin-ux/blob/master/branding/SVG/icon-transparent.svg)（Jellyfin contributors，[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，未修改）。

## 说明

- 本站不托管任何软件，所有下载和官网链接均指向对应项目。
- 许可证按仓库实际情况标注：例如 LightC 使用 Source Available License，LX Music 音源仓库未标注许可证。
- 版本与更新时间来自 GitHub API，可能有少量延迟。
