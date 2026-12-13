/* 本地矢量图标。新增软件若未设置专用图形，沿用清单中的 icon。 */
const Icons = (() => {
  const symbol = (id) => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const line = (path) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;

  const categories = {
    all: symbol("grid"),
    system: line("M4 4h16q1 0 1 1v11H3V5q0-1 1-1M12 16v4m-5 0h10"),
    files: line("M3 6q0-2 2-2h5l2 3h8q1 0 1 1v10q0 2-2 2H5q-2 0-2-2ZM3 10h18"),
    net: line("M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18"),
    media: line("M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M10 8.5l5.5 3.5-5.5 3.5Z"),
    dev: symbol("code"),
    ai: line("M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6"),
    office: line("M4 7h16q1 0 1 1v11q0 1-1 1H4q-1 0-1-1V8q0-1 1-1M9 7V4h6v3M3 11q9 4 18 0M12 12v3"),
    mobile: line("M7 2.5h10q1 0 1 1v17q0 1-1 1H7q-1 0-1-1v-17q0-1 1-1m4 16h2"),
  };

  const files = {
    powertoys: "powertoys.png",
    rustdesk: "rustdesk.png",
    opencut: "opencut.svg",
    "stirling-pdf": "stirling-pdf.svg",
    jellyfin: "jellyfin.svg",
  };

  const art = {
    win11debloat: `<path fill="#138cff" d="M2 7l19-3v18H2zm22-3 21-3v21H24zM2 25h19v18L2 40zm22 0h21v21l-21-3z"/>
      <path d="M42 20v16M34 28h16M31 35v10M26 40h10" stroke="white" stroke-width="3"/>`,
    anki: `<rect x="5" y="3" width="38" height="42" rx="6" fill="#c5dbef"/>
      <path d="M24 6 29 18 42 19 32 28 35 41 24 34 13 41 16 28 6 19 19 18Z" fill="#177cf8"/>`,
  };

  const platforms = {
    win: '<path fill="currentColor" stroke="none" d="M2 3.7 11 2.5V11H2ZM13 2.3 22 1v10h-9ZM2 13h9v8.5L2 20.2ZM13 13h9v10l-9-1.3Z"/>',
    mac: '<path fill="currentColor" stroke="none" d="M17 1c.2 2.8-2 5.5-4.8 5.5C12 4 14.2 1.3 17 1Zm3.8 8a5 5 0 0 0 .7 8.6c-1 2.6-3 5.4-4.7 5.4s-2-1-4.4-1-2.9 1-4.4 1C4.5 23-.4 12 4.5 8.4c3.5-3 6-.7 8-.7 2.1 0 4.8-2.8 8.3 1.3Z"/>',
    web: categories.net,
    all: categories.net,
    android: categories.mobile,
    ios: categories.mobile,
  };

  function platform(id) {
    if (id === "win" || id === "mac") {
      return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${platforms[id]}</svg>`;
    }
    return platforms[id];
  }

  return { symbol, categories, files, art, platform };
})();
