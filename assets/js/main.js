(() => {
  "use strict";

  /* ============================================================
     站点配置
     - 部署到 GitHub Pages 后会自动识别仓库地址
     - 如需固定，把 repo 改成你的仓库地址即可
     ============================================================ */
  const SITE = {
    repo: "https://github.com/your-username/windowsalter",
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

  const ARROW_ICON =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5h6.5V10M12.5 3.5 4 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* 标签配色：按文本哈希取色，保证同一标签颜色稳定 */
  const TAG_HUES = [212, 262, 330, 350, 38, 158, 190, 172, 22, 88];

  const categoryById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  const state = {
    query: "",
    category: "all",
    sort: "stars",
    favOnly: false,
  };

  const favorites = new Set(loadFavorites());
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
    modalPanel: $("#modalPanel"),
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

  function licenseClass(license) {
    const text = String(license || "").toUpperCase();
    if (text.includes("AGPL")) return "agpl";
    if (text.includes("LGPL")) return "lgpl";
    if (text.includes("GPL")) return "gpl";
    if (text.includes("MIT")) return "mit";
    if (text.includes("APACHE")) return "apache";
    if (text.includes("MPL")) return "mpl";
    if (text.includes("SOURCE AVAILABLE")) return "source";
    return "none";
  }

  function platformLabel(platform) {
    return PLATFORM_LABELS[platform] || platform;
  }

  function tagHue(tag) {
    let hash = 0;
    const text = String(tag);
    for (let index = 0; index < text.length; index += 1) {
      hash = (hash * 31 + text.charCodeAt(index)) >>> 0;
    }
    return TAG_HUES[hash % TAG_HUES.length];
  }

  function tagHTML(tag) {
    return `<span class="tag" style="--tag-h:${tagHue(tag)}">${escapeHTML(tag)}</span>`;
  }

  function platformsFull(app) {
    return (app.platforms || []).map(platformLabel).join(" · ") || "—";
  }

  function platformsShort(app) {
    const list = app.platforms || [];
    const shown = list.slice(0, 3).map(platformLabel);
    if (list.length > 3) shown.push(`+${list.length - 3}`);
    return shown.join(" · ");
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

    const parts = [
      `<button class="chip" type="button" data-cat="all" aria-pressed="true">全部<span class="chip-count">${APPS.length}</span></button>`,
    ];

    CATEGORIES.forEach((category) => {
      const count = counts.get(category.id) || 0;
      if (!count) return;
      parts.push(
        `<button class="chip" type="button" data-cat="${escapeHTML(category.id)}" aria-pressed="false">` +
          `<span class="chip-dot" style="background:${escapeHTML(category.c1)}"></span>` +
          `${escapeHTML(category.name)}<span class="chip-count">${count}</span>` +
          `</button>`
      );
    });

    parts.push(
      '<button class="chip chip-fav" type="button" data-fav-only="true" aria-pressed="false" title="只看收藏">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 16.88l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L12 3.6z"/></svg>' +
        `收藏<span class="chip-count" id="favCount">${favorites.size}</span>` +
        "</button>"
    );

    els.chips.innerHTML = parts.join("");
  }

  function updateChips() {
    $$(".chip", els.chips).forEach((chip) => {
      if (chip.dataset.favOnly) {
        chip.setAttribute("aria-pressed", String(state.favOnly));
      } else {
        chip.setAttribute(
          "aria-pressed",
          String(!state.favOnly && chip.dataset.cat === state.category)
        );
      }
    });

    const favCount = $("#favCount");
    if (favCount) favCount.textContent = String(favorites.size);
  }

  function cardHTML(app, index, animate) {
    const category = categoryById[app.category] || {};
    const c1 = category.c1 || "#60a5fa";
    const c2 = category.c2 || "#8b5cf6";
    const version = versionMeta(app);
    const isFav = favorites.has(app.id);
    const tags = (app.tags || [])
      .slice(0, 3)
      .map((tag) => tagHTML(tag))
      .join("");

    return `
      <article class="card${animate ? " anim" : ""}" data-id="${escapeHTML(app.id)}"
        style="--c1:${escapeHTML(c1)};--c2:${escapeHTML(c2)};--i:${Math.min(index, 12)}">
        <div class="card-top">
          <div class="app-icon" aria-hidden="true">${escapeHTML(app.icon || "📦")}</div>
          <div class="app-titles">
            <h3 class="app-name">
              <button class="app-open" type="button" data-open="${escapeHTML(app.id)}" title="查看 ${escapeHTML(app.name)} 详情">${escapeHTML(app.name)}</button>
            </h3>
            <span class="app-repo" title="${escapeHTML(app.repo)}">${escapeHTML(app.repo)}</span>
          </div>
          <button class="fav" type="button" data-fav="${escapeHTML(app.id)}"
            aria-pressed="${isFav}" aria-label="${isFav ? "取消收藏 " : "收藏 "}${escapeHTML(app.name)}" title="${isFav ? "取消收藏" : "收藏"}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 16.88l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L12 3.6z"/></svg>
          </button>
        </div>

        <div class="card-release">
          <span class="version${version.isBranch ? " branch" : ""}" title="${escapeHTML(version.title)}">${escapeHTML(version.label)}</span>
          <span class="updated" title="仓库最近一次更新">更新于 ${formatDate(app.updatedAt)}</span>
          <span class="stars" title="GitHub 星标：${exactStars(app.stars)}" aria-label="GitHub 星标 ${exactStars(app.stars)}">${STAR_ICON}${formatStars(app.stars)}</span>
        </div>

        <p class="app-desc">${escapeHTML(app.desc)}</p>

        <div class="card-meta">
          <div class="tags">${tags || tagHTML("开源")}</div>
        </div>

        <div class="card-foot">
          <span class="platforms" title="${escapeHTML(platformsFull(app))}">${escapeHTML(platformsShort(app))}</span>
          <span class="license ${licenseClass(app.license)}" title="许可证：${escapeHTML(app.license || "未标注")}">${escapeHTML(app.license || "未标注")}</span>
          <span class="visit">详情${ARROW_ICON}</span>
        </div>
      </article>
    `;
  }

  function render(animate = true) {
    const list = getFilteredApps();
    const filtered = Boolean(state.query) || state.favOnly || state.category !== "all";

    els.grid.innerHTML = list.map((app, index) => cardHTML(app, index, animate)).join("");
    els.grid.hidden = list.length === 0;
    els.empty.hidden = list.length > 0;

    if (!list.length) {
      if (state.favOnly) {
        els.emptyTitle.textContent = "收藏夹还是空的";
        els.emptyDesc.textContent = "点击软件卡片右上角的星标，把常用工具收进来。";
      } else if (state.query) {
        els.emptyTitle.textContent = `没有找到「${state.query}」`;
        els.emptyDesc.textContent = "换一个关键词，或者清空搜索看看全部软件。";
      } else {
        els.emptyTitle.textContent = "这个分类还没有内容";
        els.emptyDesc.textContent = "换个分类看看，或者推荐一个项目给我们。";
      }
    }

    els.resultCount.textContent = filtered
      ? `筛选出 ${list.length} / ${APPS.length} 款`
      : `共 ${list.length} 款`;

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

    if (state.favOnly && !added) render(false);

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

    els.modalPanel.style.setProperty("--c1", category.c1 || "#6aa6ff");
    els.modalPanel.style.setProperty("--c2", category.c2 || "#a78bfa");

    els.modalIcon.textContent = app.icon || "📦";
    els.modalTitle.textContent = app.name;
    els.modalRepo.textContent = app.repo;
    els.modalRepo.href = repoUrl(app);
    els.modalDesc.textContent = app.desc;
    els.modalTags.innerHTML = (app.tags || [])
      .map((tag) => tagHTML(tag))
      .join("");
    els.modalCat.textContent = category.name || "—";

    els.modalLicense.textContent = app.license || "未标注";
    els.modalLicense.className = `license ${licenseClass(app.license)}`;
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
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5f7fb" : "#060911");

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
    if (!configured.includes("your-username")) return configured;

    const host = window.location.hostname;
    if (host.endsWith(".github.io")) {
      const owner = host.slice(0, -".github.io".length);
      const segment = window.location.pathname.split("/").filter(Boolean)[0];
      if (segment && !segment.includes(".")) return `https://github.com/${owner}/${segment}`;
      return `https://github.com/${owner}`;
    }

    return configured;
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
    state.favOnly = false;
    els.searchInput.value = "";
    els.searchWrap.classList.remove("has-value");
    render(false);
    els.searchInput.focus({ preventScroll: true });
  }

  function applyQuery(value, shouldScroll = false) {
    state.query = value;
    els.searchInput.value = value;
    els.searchWrap.classList.toggle("has-value", Boolean(value));
    render(false);

    if (shouldScroll) {
      $("#library").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (event) => {
      const value = event.target.value;
      state.query = value;
      els.searchWrap.classList.toggle("has-value", Boolean(value));
      render(false);
    });

    els.searchClear.addEventListener("click", () => {
      applyQuery("");
      els.searchInput.focus();
    });

    $$("[data-quick]").forEach((button) => {
      button.addEventListener("click", () => {
        applyQuery(button.dataset.quick, true);
      });
    });

    els.chips.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) return;

      if (chip.dataset.favOnly) {
        state.favOnly = !state.favOnly;
      } else {
        state.category = chip.dataset.cat;
        state.favOnly = false;
      }

      render(true);
    });

    els.sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      render(true);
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

    els.emptyReset.addEventListener("click", () => {
      if (state.favOnly) {
        state.favOnly = false;
        render(false);
      } else if (state.query) {
        applyQuery("");
      } else {
        clearFilters();
      }
    });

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
      window.scrollTo({ top: 0, behavior: "smooth" });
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
    bindEvents();
    render(true);
    initStats();
    initSyncTime();
    initRepoLinks();
  }

  init();
})();
