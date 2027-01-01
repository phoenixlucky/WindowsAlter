(() => {
  "use strict";

  /* ============================================================
     站点配置
     - 部署到 GitHub Pages 后会自动识别仓库地址
     - 如需固定，把 repo 改成你的仓库地址即可
     ============================================================ */
  const SITE = {
    repo: "",
  };

  const STORAGE = {
    theme: "wa-theme",
    favorites: "wa-favorites",
  };

  const PLATFORM_LABELS = {
    win: "Windows",
    mac: "macOS",
    linux: "Linux",
    web: "Web",
    ios: "iOS",
    android: "Android",
    all: "全平台",
  };

  const STAR_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 16.88l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L12 3.6z"/></svg>';

  const categoryById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  const state = {
    query: "",
    category: "all",
    tag: "",
    sort: "stars",
    favOnly: false,
  };

  const favorites = new Set(loadFavorites());
  let tagsExpanded = false;
  let currentApp = null;
  let lastFocused = null;
  let toastTimer = 0;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const els = {
    header: $("#siteHeader"),
    themeToggle: $("#themeToggle"),
    searchWrap: $("#searchWrap"),
    searchInput: $("#searchInput"),
    searchClear: $("#searchClear"),
    chips: $("#chips"),
    tagToggle: $("#tagToggle"),
    tagFilters: $("#tagFilters"),
    tagMore: $("#tagMore"),
    favorites: $("#favorites"),
    libraryTitle: $("#libraryTitle"),
    grid: $("#grid"),
    empty: $("#empty"),
    emptyTitle: $("#emptyTitle"),
    emptyDesc: $("#emptyDesc"),
    emptyReset: $("#emptyReset"),
    resultCount: $("#resultCount"),
    sortSelect: $("#sortSelect"),
    randomBtn: $("#randomBtn"),
    toTop: $("#toTop"),
    modal: $("#modal"),
    modalClose: $(".modal-close"),
    modalIcon: $("#modalIcon"),
    modalTitle: $("#modalTitle"),
    modalRepo: $("#modalRepo"),
    modalDesc: $("#modalDesc"),
    modalTags: $("#modalTags"),
    modalCat: $("#modalCat"),
    modalLicense: $("#modalLicense"),
    modalVersion: $("#modalVersion"),
    modalUpdated: $("#modalUpdated"),
    modalStars: $("#modalStars"),
    modalPlatforms: $("#modalPlatforms"),
    modalLink: $("#modalLink"),
    modalHome: $("#modalHome"),
    modalCopy: $("#modalCopy"),
    modalFav: $("#modalFav"),
    toast: $("#toast"),
    statApps: $("#statApps"),
    statCats: $("#statCats"),
    syncTime: $("#syncTime"),
  };

  /* ---------- 工具函数 ---------- */

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[char];
    });
  }

  function formatStars(value) {
    const number = Number(value) || 0;
    if (number >= 100000) return `${(number / 1000).toFixed(0)}k`;
    if (number >= 1000) return `${(number / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    return String(number);
  }

  function exactStars(value) {
    return Number(value || 0).toLocaleString("en-US");
  }

  function formatDate(value) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    return `${year}.${month}.${day}`;
  }

  function platformLabel(platform) {
    return PLATFORM_LABELS[platform] || platform;
  }

  const SPECIAL_TAGS = {
    "实测": "verified",
    "推荐": "recommend",
    "一般": "average",
    "不推荐": "danger",
  };
  const SPECIAL_TAG_ORDER = Object.keys(SPECIAL_TAGS);
  const BADGE_PATHS = {
    verified: "M2 6l3 3 5-6",
    recommend: "M6 1l1.5 3.3L11 5 8.4 7.4 9 11 6 9.2 3 11l.6-3.6L1 5l3.5-.7Z",
    average: "M2 6h8",
    danger: "M3 3l6 6m0-6-6 6",
  };

  function tagHTML(tag) {
    const tone = SPECIAL_TAGS[tag];
    if (!tone) return `<span class="tag tag-normal">${escapeHTML(tag)}</span>`;
    return `<span class="badge" data-tone="${tone}"><svg class="icon" viewBox="0 0 12 12" aria-hidden="true"><path d="${BADGE_PATHS[tone]}"/></svg>${escapeHTML(tag)}</span>`;
  }

  function orderedTags(app, normalLimit = Infinity) {
    const tags = (app.tags || []).filter((tag, index, list) => list.indexOf(tag) === index);
    const special = tags
      .filter((tag) => SPECIAL_TAGS[tag])
      .sort((a, b) => SPECIAL_TAG_ORDER.indexOf(a) - SPECIAL_TAG_ORDER.indexOf(b));
    const normal = tags.filter((tag) => !SPECIAL_TAGS[tag]).slice(0, normalLimit);
    return [...normal, ...special];
  }

  function cardTags(app) {
    return orderedTags(app, 3);
  }

  function platformsFull(app) {
    return (app.platforms || []).map(platformLabel).join(" · ") || "—";
  }

  function platformHTML(app) {
    const list = app.platforms || [];
    const icons = list.slice(0, 2).map((id) => Icons.platform(id) || escapeHTML(platformLabel(id)));
    if (list.length > 2) icons.push(`+${list.length - 2}`);
    return icons.join(" ");
  }

  function appIcon(app) {
    if (Object.hasOwn(Icons.files, app.id)) {
      return `<img src="assets/img/apps/${Icons.files[app.id]}" alt="" width="48" height="48">`;
    }
    if (Object.hasOwn(Icons.art, app.id)) {
      return `<svg viewBox="0 0 48 48">${Icons.art[app.id]}</svg>`;
    }
    return escapeHTML(app.icon || "📦");
  }

  function versionMeta(app) {
    const isBranch = app.versionSource === "branch" || !app.version;
    return {
      label: app.version || "main",
      isBranch,
      title: isBranch
        ? "未发布正式版本，跟随主分支更新"
        : app.publishedAt
          ? `版本发布于 ${formatDate(app.publishedAt)}`
          : "最新版本",
    };
  }

  function repoUrl(app) {
    return `https://github.com/${app.repo}`;
  }

  function loadFavorites() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE.favorites) || "[]");
      return Array.isArray(stored) ? stored.filter((id) => typeof id === "string") : [];
    } catch (error) {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE.favorites, JSON.stringify([...favorites]));
    } catch (error) {
      /* 隐私模式下忽略 */
    }
  }

  function isTypingTarget(target) {
    if (!(target instanceof HTMLElement)) return false;
    const tag = target.tagName;
    return (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      target.isContentEditable
    );
  }

  /* ---------- 筛选与排序 ---------- */

  function getFilteredApps() {
    const query = state.query.trim().toLowerCase();

    let list = APPS.filter((app) => {
      if (state.category !== "all" && app.category !== state.category) return false;
      if (state.tag && !(app.tags || []).includes(state.tag)) return false;
      if (state.favOnly && !favorites.has(app.id)) return false;
      if (!query) return true;

      const category = categoryById[app.category];
      const haystack = [
        app.name,
        app.repo,
        app.desc,
        app.license,
        app.version,
        ...(app.tags || []),
        ...(app.platforms || []).map(platformLabel),
        category ? category.name : "",
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (state.sort === "stars") {
      list = list.slice().sort((a, b) => (b.stars || 0) - (a.stars || 0));
    } else if (state.sort === "name") {
      list = list.slice().sort((a, b) => a.name.localeCompare(b.name, "en"));
    } else if (state.sort === "updated") {
      list = list.slice().sort((a, b) => {
        const aTime = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const bTime = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return bTime - aTime;
      });
    }

    return list;
  }

  /* ---------- 渲染 ---------- */

  function buildChips() {
    const counts = new Map();
    APPS.forEach((app) => {
      counts.set(app.category, (counts.get(app.category) || 0) + 1);
    });

    const categories = [{ id: "all", name: "全部" }, ...CATEGORIES.filter((c) => counts.has(c.id))];
    els.chips.innerHTML = categories.map(({ id, name }) => {
      const count = id === "all" ? APPS.length : counts.get(id);
      return `<button class="chip" type="button" data-cat="${escapeHTML(id)}" title="${escapeHTML(name)} · ${count} 款">
        ${Icons.categories[id] || Icons.symbol("grid")}${escapeHTML(name)}
      </button>`;
    }).join("");
  }

  function updateChips() {
    $$(".chip", els.chips).forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.cat === state.category));
    });
    if (els.tagFilters) {
      els.tagToggle.querySelector("span").textContent = state.tag ? `标签：${state.tag}` : "标签筛选";
      $$("[data-tag]", els.tagFilters).forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.tag === state.tag));
      });
    }
    els.favorites.setAttribute("aria-pressed", String(state.favOnly));
    $("#favCount").textContent = String(favorites.size);
  }

  function tagEntries() {
    const counts = new Map();
    const primaryTags = new Set();
    APPS.forEach((app) => {
      const tags = orderedTags(app);
      // 卡片上排在首位的普通标签是主标签。
      if (tags.length && !SPECIAL_TAGS[tags[0]]) primaryTags.add(tags[0]);
      tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    const rank = (tag) => SPECIAL_TAGS[tag] ? 0 : primaryTags.has(tag) ? 1 : 2;
    return [...counts.entries()].sort((a, b) => {
      return rank(a[0]) - rank(b[0])
        || SPECIAL_TAG_ORDER.indexOf(a[0]) - SPECIAL_TAG_ORDER.indexOf(b[0]) || b[1] - a[1]
        || a[0].localeCompare(b[0], "zh-CN");
    });
  }

  function renderTagFilters() {
    if (!els.tagFilters) return;
    const entries = tagEntries();
    const frequent = entries.filter(([tag, count]) => SPECIAL_TAGS[tag] || count > 1);
    const visible = tagsExpanded ? entries : frequent;

    els.tagFilters.innerHTML = visible.map(([tag, count]) => {
      const tone = SPECIAL_TAGS[tag];
      return `<button class="filter-tag" type="button" data-tag="${escapeHTML(tag)}"${tone ? ` data-tone="${tone}"` : ""} aria-pressed="false">
        <span class="filter-tag-name">${escapeHTML(tag)}</span><span class="filter-count">${count}</span>
      </button>`;
    }).join("");

    if (els.tagMore) {
      els.tagMore.hidden = entries.length === frequent.length;
      els.tagMore.setAttribute("aria-expanded", String(tagsExpanded));
      els.tagMore.textContent = tagsExpanded ? "收起标签" : `显示全部标签 (${entries.length})`;
    }
  }

  function cardHTML(app) {
    const version = versionMeta(app);
    const age = Date.now() - Date.parse(app.updatedAt);
    const isRecent = age >= 0 && age < 3 * 24 * 60 * 60 * 1000;
    const isFav = favorites.has(app.id);
    const labels = cardTags(app);
    const tags = labels.filter((tag) => !SPECIAL_TAGS[tag]).map(tagHTML).join("");
    const badges = labels.filter((tag) => SPECIAL_TAGS[tag]).map(tagHTML);
    if (isRecent) badges.push('<span class="badge new-badge" title="仓库最近 3 天内有更新">NEW</span>');

    return `
      <article class="card" data-id="${escapeHTML(app.id)}">
        ${badges.length ? `<div class="card-badges">${badges.join("")}</div>` : ""}
        <div class="card-top">
          <div class="app-icon" aria-hidden="true">${appIcon(app)}</div>
          <div class="app-titles">
            <h3 class="app-name">
              <button class="app-open" type="button" data-open="${escapeHTML(app.id)}" title="查看 ${escapeHTML(app.name)} 详情">${escapeHTML(app.name)}</button>
            </h3>
            <span class="app-repo" title="${escapeHTML(app.repo)}">${escapeHTML(app.repo)}</span>
          </div>
          <button class="fav" type="button" data-fav="${escapeHTML(app.id)}"
            aria-pressed="${isFav}" aria-label="${isFav ? "取消收藏 " : "收藏 "}${escapeHTML(app.name)}" title="${isFav ? "取消收藏" : "收藏"}">
            ${Icons.symbol("bookmark")}
          </button>
        </div>

        <p class="app-desc">${escapeHTML(app.desc)}</p>
        <div class="tags">
          ${tags}
          <span class="license" title="许可证">${escapeHTML(app.license || "未标注")}</span>
        </div>

        <div class="card-foot">
          <span class="stars" title="GitHub 星标：${exactStars(app.stars)}" aria-label="GitHub 星标 ${exactStars(app.stars)}">${STAR_ICON}${formatStars(app.stars)}</span>
          <span class="version" title="${escapeHTML(version.label)} · ${escapeHTML(version.title)}">${Icons.symbol("tag")}<span>${escapeHTML(version.label)}</span></span>
          <span class="updated" title="仓库最近一次更新">${Icons.symbol("clock")}${formatDate(app.updatedAt)}</span>
          <span class="platforms" title="${escapeHTML(platformsFull(app))}" aria-label="${escapeHTML(platformsFull(app))}">${platformHTML(app)}</span>
        </div>
      </article>
    `;
  }

  function render() {
    const list = getFilteredApps();
    const category = categoryById[state.category]?.name;
    if (state.favOnly) {
      els.libraryTitle.textContent = "我的收藏";
    } else if (state.query) {
      els.libraryTitle.textContent = "搜索结果";
    } else if (state.tag) {
      els.libraryTitle.textContent = category ? `${category} · ${state.tag}` : `标签：${state.tag}`;
    } else {
      els.libraryTitle.textContent = category || "全部软件";
    }
    els.grid.innerHTML = list.map(cardHTML).join("");
    els.grid.hidden = list.length === 0;
    els.empty.hidden = list.length > 0;

    if (!list.length) {
      if (state.favOnly && !favorites.size) {
        els.emptyTitle.textContent = "收藏夹还是空的";
        els.emptyDesc.textContent = "点击软件卡片右上角的书签，把常用工具收进来。";
      } else if (state.query) {
        els.emptyTitle.textContent = `没有找到「${state.query}」`;
        els.emptyDesc.textContent = "换一个关键词，或者清空搜索看看全部软件。";
      } else {
        els.emptyTitle.textContent = "当前筛选下没有匹配的软件";
        els.emptyDesc.textContent = "换个分类或标签看看，或者推荐一个项目给我们。";
      }
    }

    els.resultCount.innerHTML = `<span class="sr-only">共 </span>${list.length}<span class="sr-only"> 款软件</span>`;
    updateChips();
  }

  /* ---------- 收藏 ---------- */

  function syncFavoriteButtons(id) {
    const app = APPS.find((item) => item.id === id);
    if (!app) return;
    const isFav = favorites.has(id);

    $$(`.fav[data-fav="${id}"]`).forEach((button) => {
      button.setAttribute("aria-pressed", String(isFav));
      button.setAttribute("aria-label", `${isFav ? "取消收藏 " : "收藏 "}${app.name}`);
      button.title = isFav ? "取消收藏" : "收藏";
    });
  }

  function syncModalFavorite() {
    if (!currentApp) return;
    const isFav = favorites.has(currentApp.id);
    els.modalFav.setAttribute("aria-pressed", String(isFav));
    els.modalFav.setAttribute("aria-label", isFav ? "取消收藏" : "收藏");
    const label = els.modalFav.querySelector("span");
    if (label) label.textContent = isFav ? "已收藏" : "收藏";
  }

  function toggleFavorite(id) {
    const app = APPS.find((item) => item.id === id);
    if (!app) return null;

    const added = !favorites.has(id);
    if (added) favorites.add(id);
    else favorites.delete(id);
    saveFavorites();

    syncFavoriteButtons(id);
    syncModalFavorite();
    updateChips();

    if (state.favOnly && !added) render();

    toast(added ? `已收藏「${app.name}」` : `已取消收藏「${app.name}」`);
    return added;
  }

  /* ---------- 弹窗 ---------- */

  function openModal(id) {
    const app = APPS.find((item) => item.id === id);
    if (!app) return;

    const category = categoryById[app.category] || {};
    const version = versionMeta(app);
    currentApp = app;
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    els.modalIcon.innerHTML = appIcon(app);
    els.modalTitle.textContent = app.name;
    els.modalRepo.textContent = app.repo;
    els.modalRepo.href = repoUrl(app);
    els.modalDesc.textContent = app.desc;
    els.modalTags.innerHTML = orderedTags(app)
      .map((tag) => tagHTML(tag))
      .join("");
    els.modalCat.textContent = category.name || "—";

    els.modalLicense.textContent = app.license || "未标注";
    els.modalLicense.title = `许可证：${app.license || "未标注"}`;

    els.modalVersion.textContent = version.label;
    els.modalVersion.title = version.title;
    els.modalUpdated.textContent = formatDate(app.updatedAt);

    els.modalStars.textContent = `★ ${exactStars(app.stars)}`;
    els.modalStars.title = `GitHub 星标：${exactStars(app.stars)}`;

    els.modalPlatforms.textContent = platformsFull(app);
    els.modalLink.href = repoUrl(app);

    if (app.homepage) {
      els.modalHome.hidden = false;
      els.modalHome.href = app.homepage;
    } else {
      els.modalHome.hidden = true;
      els.modalHome.removeAttribute("href");
    }

    els.modalFav.dataset.fav = app.id;
    syncModalFavorite();

    els.modal.hidden = false;
    document.body.classList.add("no-scroll");
    els.modalClose.focus({ preventScroll: true });
  }

  function closeModal() {
    if (els.modal.hidden) return;
    els.modal.hidden = true;
    currentApp = null;
    document.body.classList.remove("no-scroll");
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
    lastFocused = null;
  }

  /* ---------- 提示 ---------- */

  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        return ok;
      } catch (fallbackError) {
        return false;
      }
    }
  }

  /* ---------- 主题 ---------- */

  function applyTheme(theme, persist = true) {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f6f8fc" : "#101623");

    if (els.themeToggle) {
      const label = theme === "light" ? "切换到深色主题" : "切换到浅色主题";
      els.themeToggle.setAttribute("aria-label", label);
      els.themeToggle.title = label;
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE.theme, theme);
      } catch (error) {
        /* 忽略 */
      }
    }
  }

  /* ---------- 仓库链接 ---------- */

  function detectRepoUrl() {
    const configured = SITE.repo.trim().replace(/\/$/, "");
    if (configured) return configured;

    const host = window.location.hostname;
    if (host.endsWith(".github.io")) {
      const owner = host.slice(0, -".github.io".length);
      const segment = window.location.pathname.split("/").filter(Boolean)[0];
      if (segment && !segment.includes(".")) return `https://github.com/${owner}/${segment}`;
      return `https://github.com/${owner}`;
    }

    return "https://github.com/phoenixlucky/WindowsAlter";
  }

  function initRepoLinks() {
    const repository = detectRepoUrl();
    $$("[data-repo-link]").forEach((link) => {
      link.href = repository;
    });
    $$("[data-issues-link]").forEach((link) => {
      link.href = `${repository}/issues/new`;
    });
  }

  /* ---------- 初始化 ---------- */

  function initStats() {
    const usedCategories = CATEGORIES.filter((category) => {
      return APPS.some((app) => app.category === category.id);
    });
    if (els.statApps) els.statApps.textContent = String(APPS.length);
    if (els.statCats) els.statCats.textContent = String(usedCategories.length);
  }

  function initSyncTime() {
    if (typeof META === "undefined" || !META || !META.syncedAt) return;
    if (els.syncTime) els.syncTime.textContent = formatDate(META.syncedAt);
  }

  function clearFilters() {
    state.query = "";
    state.category = "all";
    state.tag = "";
    state.favOnly = false;
    els.searchInput.value = "";
    els.searchWrap.classList.remove("has-value");
    render();
    $(".chip", els.chips).focus();
    $("#library").scrollIntoView({ block: "start" });
  }

  function applyQuery(value, shouldScroll = false) {
    state.query = value;
    els.searchInput.value = value;
    els.searchWrap.classList.toggle("has-value", Boolean(value));
    render();

    if (shouldScroll) {
      $("#library").scrollIntoView({ block: "start" });
    }
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (event) => {
      const value = event.target.value;
      state.query = value;
      els.searchWrap.classList.toggle("has-value", Boolean(value));
      render();
    });

    els.searchClear.addEventListener("click", () => {
      applyQuery("");
      els.searchInput.focus();
    });

    $$("[data-quick]").forEach((button) => {
      button.addEventListener("click", () => {
        state.category = "all";
        state.tag = "";
        state.favOnly = false;
        applyQuery(button.dataset.quick, true);
      });
    });

    const about = $("#about");
    const navLinks = $$(".nav a");
    const observer = new IntersectionObserver(([entry]) => {
      navLinks.forEach((link) => {
        if (link.hash === (entry.isIntersecting ? "#about" : "#library")) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
    observer.observe(about);

    const siteLinks = $("#siteLinks");
    siteLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) siteLinks.hidePopover();
    });

    els.chips.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) return;

      state.category = chip.dataset.cat;
      render();
    });

    els.tagToggle.addEventListener("click", (event) => {
      const toggle = event.currentTarget;
      toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
    });

    els.tagFilters?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-tag]");
      if (!button) return;
      state.tag = state.tag === button.dataset.tag ? "" : button.dataset.tag;
      render();
      if (els.tagToggle.offsetWidth) {
        els.tagToggle.setAttribute("aria-expanded", "false");
        els.tagToggle.focus({ preventScroll: true });
        $("#library").scrollIntoView({ block: "start" });
      }
    });

    els.tagMore?.addEventListener("click", () => {
      tagsExpanded = !tagsExpanded;
      renderTagFilters();
      render();
    });

    $$('a[href="#library"]').forEach((link) => link.addEventListener("click", clearFilters));

    els.favorites.addEventListener("click", () => {
      state.favOnly = !state.favOnly;
      state.category = "all";
      state.tag = "";
      applyQuery("", true);
    });

    $$("[data-view]").forEach((button) => {
      button.addEventListener("click", () => {
        els.grid.classList.toggle("list", button.dataset.view === "list");
        $$("[data-view]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      });
    });

    els.sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      render();
    });

    els.randomBtn.addEventListener("click", () => {
      const pool = getFilteredApps();
      if (!pool.length) {
        toast("当前筛选下没有可推荐的软件");
        return;
      }
      const app = pool[Math.floor(Math.random() * pool.length)];
      openModal(app.id);
    });

    els.grid.addEventListener("click", (event) => {
      const favButton = event.target.closest(".fav");
      if (favButton) {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(favButton.dataset.fav);
        return;
      }

      const card = event.target.closest(".card");
      if (card) openModal(card.dataset.id);
    });

    els.emptyReset.addEventListener("click", clearFilters);

    els.modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close]")) closeModal();
    });

    els.modalFav.addEventListener("click", () => {
      if (!currentApp) return;
      toggleFavorite(currentApp.id);
    });

    els.modalCopy.addEventListener("click", async () => {
      if (!currentApp) return;
      const ok = await copyText(repoUrl(currentApp));
      toast(ok ? "链接已复制" : "复制失败，请手动复制");
    });

    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    els.toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0 });
    });

    window.addEventListener(
      "scroll",
      () => {
        const scrolled = window.scrollY > 8;
        els.header.classList.toggle("scrolled", scrolled);
        els.toTop.classList.toggle("show", window.scrollY > 520);
      },
      { passive: true }
    );

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!els.modal.hidden) {
          closeModal();
          return;
        }
        if (document.activeElement === els.searchInput) {
          if (els.searchInput.value) applyQuery("");
          else els.searchInput.blur();
        }
        return;
      }

      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        els.modal.hidden &&
        !isTypingTarget(document.activeElement)
      ) {
        event.preventDefault();
        els.searchInput.focus();
        return;
      }

      if (event.key === "Tab" && !els.modal.hidden) {
        const focusables = $$(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          els.modal
        ).filter((element) => element.getClientRects().length > 0);

        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  function init() {
    const initialTheme = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(initialTheme, false);

    $("#year").textContent = String(new Date().getFullYear());

    buildChips();
    renderTagFilters();
    bindEvents();
    render();
    initStats();
    initSyncTime();
    initRepoLinks();
  }

  init();
})();
