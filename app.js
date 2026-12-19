/**
 * 法海津梁｜漢傳佛教影音藏經閣 — 核心互動引擎
 * 專為微軟 Windows 10 Chrome 最佳化（無需框架、零外部相依、支援本機與離線筆記）
 */

(function () {
  "use strict";

  const STORAGE_KEY = "dharma_platform_state_v1";

  const DEFAULT_USER_STATE = {
    theme: "light",
    fontSize: "normal",
    favorites: [],
    progress: {}, // { [seriesId]: { lastEpisode: 1, completedEpisodes: [], lastWatchedAt: 0, syncedCount: null } }
    notes: {},    // { [seriesId]: { text: "", updatedAt: 0 } }
    customSeries: []
  };

  // 全域應用狀態
  const appState = {
    view: "sutras",          // 'sutras' | 'masters' | 'all' | 'study' | 'player'
    previousBrowseView: "sutras",
    sectFilter: "all",       // 'all' | 'chan' | 'pureland' | 'dual'
    ddmOnly: false,          // 僅顯示法鼓山／法鼓講堂專區
    masterFilter: "all",
    sutraFilter: "all",
    sortBy: "featured",      // 'featured' | 'episodes_desc' | 'episodes_asc' | 'recent'
    searchQuery: "",
    activeSeriesId: null,
    activeEpisode: 1,
    activeRangeStart: 1,
    playbackRate: 1,
    liveVideoTitle: "",
    user: loadUserState()
  };

  // YouTube IFrame API 狀態
  let ytApiReady = false;
  let ytPlayer = null;
  let pendingPlayerLoad = null;
  let toastTimer = null;

  // 供 YouTube IFrame API 全域回呼
  window.onYouTubeIframeAPIReady = function () {
    ytApiReady = true;
    if (pendingPlayerLoad) {
      const { series, episode } = pendingPlayerLoad;
      pendingPlayerLoad = null;
      mountYouTubePlayer(series, episode);
    }
  };

  /* ========================================================================
     資料存取與工具函式
     ======================================================================== */
  function loadUserState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneObj(DEFAULT_USER_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...cloneObj(DEFAULT_USER_STATE),
        ...parsed,
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
        notes: parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {},
        customSeries: Array.isArray(parsed.customSeries) ? parsed.customSeries : []
      };
    } catch (e) {
      return cloneObj(DEFAULT_USER_STATE);
    }
  }

  function saveUserState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.user));
    } catch (e) {
      showToast("本機儲存空間受限，建議定期匯出備份檔");
    }
  }

  function cloneObj(o) {
    return JSON.parse(JSON.stringify(o));
  }

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getAllSeries() {
    return [...window.DHARMA_DATA.series, ...appState.user.customSeries];
  }

  function getMasterById(id) {
    return (
      window.DHARMA_DATA.masters.find((m) => m.id === id) || {
        id: "custom-master",
        name: id || "自訂收錄大德",
        title: "漢傳佛教大德",
        era: "",
        sect: "dual",
        lineage: "使用者自訂收錄",
        monastery: "",
        seal: (id || "佛法").slice(0, 2),
        bio: "由使用者自行收錄之 YouTube 弘法開示系列。"
      }
    );
  }

  function getSutraById(id) {
    return (
      window.DHARMA_DATA.sutras.find((s) => s.id === id) || {
        id: "treatises",
        title: id || "佛法專題開示",
        shortTitle: id || "佛法開示",
        category: "自訂收錄",
        sect: "dual",
        summary: ""
      }
    );
  }

  function getSectMeta(sectId) {
    return (
      window.DHARMA_DATA.sects.find((s) => s.id === sectId) ||
      window.DHARMA_DATA.sects[0]
    );
  }

  function getSectBadgeHtml(sectId) {
    const map = {
      chan: { cls: "badge-chan", label: "禪宗" },
      pureland: { cls: "badge-pureland", label: "淨土宗" },
      dual: { cls: "badge-dual", label: "禪淨雙修" }
    };
    const item = map[sectId] || { cls: "badge-neutral", label: "漢傳佛教" };
    return `<span class="badge ${item.cls}">${item.label}</span>`;
  }

  function getSeriesEpisodeCount(series) {
    if (series.type === "collection" && Array.isArray(series.episodes) && series.episodes.length > 0) {
      return series.episodes.length;
    }
    const prog = appState.user.progress[series.id];
    if (prog && prog.syncedCount && prog.syncedCount > 0) {
      return prog.syncedCount;
    }
    return Math.max(1, Number(series.episodeCount) || 1);
  }

  function getCollectionEpisode(series, episode) {
    if (series.type !== "collection" || !Array.isArray(series.episodes) || series.episodes.length === 0) {
      return null;
    }
    const idx = Math.min(Math.max(0, (episode || 1) - 1), series.episodes.length - 1);
    return series.episodes[idx];
  }

  function getSeriesProgress(series) {
    const prog = appState.user.progress[series.id] || {
      lastEpisode: 1,
      completedEpisodes: [],
      lastWatchedAt: 0
    };
    const total = getSeriesEpisodeCount(series);
    const doneCount = Array.isArray(prog.completedEpisodes) ? prog.completedEpisodes.length : 0;
    const pct = total > 0 ? Math.min(100, Math.round((doneCount / total) * 100)) : 0;
    return {
      ...prog,
      total,
      doneCount,
      pct
    };
  }

  function isFavorite(seriesId) {
    return appState.user.favorites.includes(seriesId);
  }

  function toggleFavorite(seriesId, event) {
    if (event) event.stopPropagation();
    const idx = appState.user.favorites.indexOf(seriesId);
    if (idx >= 0) {
      appState.user.favorites.splice(idx, 1);
      showToast("已取消收藏");
    } else {
      appState.user.favorites.push(seriesId);
      showToast("已加入「我的功課與收藏」");
    }
    saveUserState();
    renderCurrentView(appState.view === "player");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2800);
  }

  function formatDate(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${y}/${m}/${day} ${hh}:${mm}`;
  }

  function buildYouTubeWatchUrl(series, episode) {
    if (series.type === "collection") {
      const epObj = getCollectionEpisode(series, episode);
      if (epObj && epObj.videoId) {
        return `https://www.youtube.com/watch?v=${encodeURIComponent(epObj.videoId)}`;
      }
    }
    if (series.type === "playlist" && series.playlistId) {
      const idx = Math.max(1, episode || 1);
      if (idx === 1 && series.videoId) {
        return `https://www.youtube.com/watch?v=${encodeURIComponent(series.videoId)}&list=${encodeURIComponent(series.playlistId)}&index=1`;
      }
      return `https://www.youtube.com/playlist?list=${encodeURIComponent(series.playlistId)}`;
    }
    if (series.type === "video" && series.videoId) {
      return `https://www.youtube.com/watch?v=${encodeURIComponent(series.videoId)}`;
    }
    if (series.externalUrl) {
      return series.externalUrl;
    }
    const q = series.youtubeSearchQuery || series.title;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
  }

  function buildYouTubeSearchUrl(query) {
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }

  function parseYouTubeUrl(url) {
    const trimmed = (url || "").trim();
    if (!trimmed) return { videoId: "", playlistId: "" };

    let videoId = "";
    let playlistId = "";

    try {
      const u = new URL(trimmed.startsWith("http") ? trimmed : "https://" + trimmed);
      playlistId = u.searchParams.get("list") || "";
      if (u.hostname.includes("youtu.be")) {
        videoId = u.pathname.replace(/^\//, "").split("/")[0] || "";
      } else if (u.pathname.startsWith("/shorts/")) {
        videoId = u.pathname.split("/")[2] || "";
      } else if (u.pathname.startsWith("/embed/")) {
        const seg = u.pathname.split("/")[2] || "";
        if (seg && seg !== "videoseries") videoId = seg;
      } else {
        videoId = u.searchParams.get("v") || "";
      }
    } catch (e) {
      // 嘗試以正則擷取
      const listMatch = trimmed.match(/[?&]list=([A-Za-z0-9_-]+)/);
      const vMatch = trimmed.match(/(?:[?&]v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
      if (listMatch) playlistId = listMatch[1];
      if (vMatch) videoId = vMatch[1];
    }

    return { videoId, playlistId };
  }

  /* ========================================================================
     篩選與排序
     ======================================================================== */
  function getFilteredSeries() {
    const q = appState.searchQuery.trim().toLowerCase();
    let list = getAllSeries().filter((series) => {
      if (appState.sectFilter !== "all" && series.sect !== appState.sectFilter) {
        return false;
      }
      if (appState.ddmOnly && !series.ddmHall) {
        return false;
      }
      if (appState.masterFilter !== "all" && series.masterId !== appState.masterFilter) {
        return false;
      }
      if (appState.sutraFilter !== "all" && series.sutraId !== appState.sutraFilter) {
        return false;
      }
      if (q) {
        const master = getMasterById(series.masterId);
        const sutra = getSutraById(series.sutraId);
        const haystack = [
          series.title,
          series.description,
          series.year,
          series.level,
          master.name,
          master.monastery,
          master.lineage,
          sutra.title,
          sutra.shortTitle,
          ...(sutra.keywords || []),
          ...(series.highlights || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    // 排序
    list.sort((a, b) => {
      if (appState.sortBy === "episodes_desc") {
        return getSeriesEpisodeCount(b) - getSeriesEpisodeCount(a);
      }
      if (appState.sortBy === "episodes_asc") {
        return getSeriesEpisodeCount(a) - getSeriesEpisodeCount(b);
      }
      if (appState.sortBy === "recent") {
        const ta = (appState.user.progress[a.id] && appState.user.progress[a.id].lastWatchedAt) || 0;
        const tb = (appState.user.progress[b.id] && appState.user.progress[b.id].lastWatchedAt) || 0;
        return tb - ta;
      }
      // featured
      const fa = a.featured ? 1 : 0;
      const fb = b.featured ? 1 : 0;
      if (fb !== fa) return fb - fa;
      const ta = a.type === "playlist" ? 2 : a.type === "video" ? 1 : 0;
      const tb = b.type === "playlist" ? 2 : b.type === "video" ? 1 : 0;
      return tb - ta;
    });

    return list;
  }

  /* ========================================================================
     共用卡片渲染
     ======================================================================== */
  function renderSeriesCard(series) {
    const master = getMasterById(series.masterId);
    const sutra = getSutraById(series.sutraId);
    const prog = getSeriesProgress(series);
    const fav = isFavorite(series.id);
    const typeLabel =
      series.type === "collection"
        ? `精選 ${prog.total} 版本`
        : series.type === "playlist"
        ? `共 ${prog.total} 集清單`
        : series.type === "video"
        ? prog.total > 1
          ? `精選 ${prog.total} 集`
          : "完整全集影片"
        : "官方頻道／清單入口";

    const ctaText =
      series.type === "channel"
        ? "開啟專區 →"
        : series.practiceGroup
        ? prog.lastWatchedAt
          ? `繼續共修（第 ${prog.lastEpisode} 首）▶`
          : "開始共修 ▶"
        : prog.lastWatchedAt
        ? `續聽第 ${prog.lastEpisode} 集 ▶`
        : "進入講堂 ▶";

    return `
      <article class="series-card" data-open-series="${escapeHtml(series.id)}" tabindex="0" role="button" aria-label="開啟 ${escapeHtml(series.title)}">
        <div class="series-card-top">
          <div class="series-badges">
            ${getSectBadgeHtml(series.sect)}
            <span class="badge badge-neutral">${escapeHtml(sutra.shortTitle)}</span>
            ${series.ddmHall ? `<span class="badge badge-ddm">法鼓講堂</span>` : ""}
            ${series.isCustom ? `<span class="badge badge-custom">自訂收錄</span>` : ""}
          </div>
          <button type="button" class="fav-toggle ${fav ? "active" : ""}" data-fav-id="${escapeHtml(series.id)}" title="${fav ? "取消收藏" : "加入收藏"}" aria-label="${fav ? "取消收藏" : "加入收藏"}">
            ${fav ? "★" : "☆"}
          </button>
        </div>

        <h4 class="series-title">${escapeHtml(series.title)}</h4>

        <div class="series-meta-row">
          <span class="master-chip">
            <span class="mini-seal">${escapeHtml(master.seal)}</span>
            ${escapeHtml(master.name)}
          </span>
          <span>• ${escapeHtml(typeLabel)}</span>
          ${series.level ? `<span>• ${escapeHtml(series.level)}</span>` : ""}
        </div>

        <p class="series-desc">${escapeHtml(series.description)}</p>

        ${
          prog.doneCount > 0 || prog.lastWatchedAt
            ? `
          <div class="series-progress-wrap">
            <div class="progress-track">
              <div class="progress-fill" style="width: ${prog.pct}%"></div>
            </div>
            <div class="progress-text">
              <span>已聞法 ${prog.doneCount} / ${prog.total} 集 (${prog.pct}%)</span>
              <span>上次至第 ${prog.lastEpisode} 集</span>
            </div>
          </div>`
            : ""
        }

        <div class="series-footer">
          <span>${escapeHtml(series.year || master.monastery || "漢傳佛教法寶")}</span>
          <span class="play-cta">${ctaText}</span>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     首頁橫幅與篩選列
     ======================================================================== */
  function renderHeroAndResume() {
    const allSeries = getAllSeries();
    const totalEpisodes = allSeries.reduce((acc, s) => acc + getSeriesEpisodeCount(s), 0);
    const totalCompleted = Object.values(appState.user.progress).reduce(
      (acc, p) => acc + (Array.isArray(p.completedEpisodes) ? p.completedEpisodes.length : 0),
      0
    );

    // 找出最近觀看的講座
    let latestSeries = null;
    let latestTime = 0;
    for (const s of allSeries) {
      const p = appState.user.progress[s.id];
      if (p && p.lastWatchedAt > latestTime) {
        latestTime = p.lastWatchedAt;
        latestSeries = s;
      }
    }

    const resumeHtml = latestSeries
      ? (() => {
          const master = getMasterById(latestSeries.masterId);
          const prog = getSeriesProgress(latestSeries);
          return `
            <div class="resume-strip">
              <div class="resume-info">
                <span class="resume-badge">最近聞法進度</span>
                <div>
                  <div class="resume-title">${escapeHtml(latestSeries.title)}</div>
                  <div class="resume-sub">${escapeHtml(master.name)} ・ 目前停留於第 ${prog.lastEpisode} 集（已完成 ${prog.doneCount}/${prog.total} 集）</div>
                </div>
              </div>
              <button type="button" class="btn-primary" data-open-series="${escapeHtml(latestSeries.id)}" data-open-ep="${prog.lastEpisode}">
                ▶ 繼續收聽第 ${prog.lastEpisode} 集
              </button>
            </div>
          `;
        })()
      : "";

    return `
      <section class="hero-banner">
        <div class="hero-copy">
          <div class="hero-kicker">漢傳佛教影音藏經閣 ・ 專為 Win10 Chrome 打造</div>
          <h2>禪宗與淨土宗領袖級大德開示・日常修持共修</h2>
          <p>完整收錄法鼓山聖嚴法師與法鼓講堂諸位法師、見輝法師、宣化上人、慧律法師、淨界法師、大安法師、惟覺老和尚、星雲大師、慧淨法師、夢參老和尚講經清單，並內建「🙏 修持共修」專區（四字／六字念佛、佛光山／法鼓山楞嚴咒、共修法會與法鼓山帶領禪修）。</p>
        </div>
        <div class="hero-stats">
          <div class="stat-pill">
            <span class="stat-num">${window.DHARMA_DATA.masters.length} 位</span>
            <span class="stat-label">領袖級大德</span>
          </div>
          <div class="stat-pill">
            <span class="stat-num">${allSeries.length} 部</span>
            <span class="stat-label">系統講座集結</span>
          </div>
          <div class="stat-pill">
            <span class="stat-num">${totalEpisodes.toLocaleString()}+</span>
            <span class="stat-label">收錄集數規模</span>
          </div>
          <div class="stat-pill">
            <span class="stat-num">${totalCompleted} 集</span>
            <span class="stat-label">您的已聞法進度</span>
          </div>
        </div>
      </section>
      ${resumeHtml}
    `;
  }

  function renderFilterBar() {
    const masterOptions = window.DHARMA_DATA.masters
      .map(
        (m) =>
          `<option value="${escapeHtml(m.id)}" ${appState.masterFilter === m.id ? "selected" : ""}>${escapeHtml(m.name)}（${getSectMeta(m.sect).shortName}）</option>`
      )
      .join("");

    const sutraOptions = window.DHARMA_DATA.sutras
      .map(
        (s) =>
          `<option value="${escapeHtml(s.id)}" ${appState.sutraFilter === s.id ? "selected" : ""}>${escapeHtml(s.shortTitle)} — ${escapeHtml(s.category)}</option>`
      )
      .join("");

    return `
      <section class="filter-bar" aria-label="講座篩選列">
        <div class="sect-pills">
          ${window.DHARMA_DATA.sects
            .map(
              (sect) => `
            <button type="button" class="sect-pill ${appState.sectFilter === sect.id ? "active" : ""}" data-sect="${escapeHtml(sect.id)}">
              ${escapeHtml(sect.name)}
            </button>`
            )
            .join("")}
          <button type="button" id="ddmOnlyToggle" class="sect-pill sect-pill-ddm ${appState.ddmOnly ? "active" : ""}" title="一鍵篩選法鼓山聖嚴法師與法鼓講堂諸位法師開示">
            🏮 法鼓山・法鼓講堂
          </button>
        </div>
        <div class="filter-selects">
          <select id="sutraSelect" class="filter-select" aria-label="依經典篩選">
            <option value="all">全部經典</option>
            ${sutraOptions}
          </select>
          <select id="masterSelect" class="filter-select" aria-label="依法師篩選">
            <option value="all">全部法師</option>
            ${masterOptions}
          </select>
          <select id="sortSelect" class="filter-select" aria-label="排序方式">
            <option value="featured" ${appState.sortBy === "featured" ? "selected" : ""}>精選推薦排序</option>
            <option value="episodes_desc" ${appState.sortBy === "episodes_desc" ? "selected" : ""}>集數由多至少</option>
            <option value="episodes_asc" ${appState.sortBy === "episodes_asc" ? "selected" : ""}>集數由少至多（精要入門）</option>
            <option value="recent" ${appState.sortBy === "recent" ? "selected" : ""}>最近收聽優先</option>
          </select>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     四大主視圖渲染
     ======================================================================== */
  function renderSutrasView() {
    const filtered = getFilteredSeries();
    if (filtered.length === 0) {
      return `
        ${renderHeroAndResume()}
        ${renderFilterBar()}
        <div class="empty-state">
          <p>目前篩選條件下尚無符合的講座。</p>
          <button type="button" class="btn-secondary" id="resetFiltersBtn">重設所有篩選條件</button>
        </div>
      `;
    }

    const groupsHtml = window.DHARMA_DATA.sutras
      .map((sutra) => {
        const items = filtered.filter((s) => s.sutraId === sutra.id);
        if (items.length === 0) return "";
        return `
          <section class="sutra-group-card">
            <div class="sutra-group-head">
              <div>
                <h3>
                  《${escapeHtml(sutra.title)}》
                  ${getSectBadgeHtml(sutra.sect)}
                  <span class="badge badge-neutral">${escapeHtml(sutra.category)} ・ ${items.length} 部講座</span>
                </h3>
                <p class="sutra-summary">${escapeHtml(sutra.summary)}</p>
                <div class="sutra-keywords">
                  ${(sutra.keywords || []).map((k) => `<span class="keyword-tag"># ${escapeHtml(k)}</span>`).join("")}
                </div>
              </div>
            </div>
            <div class="cards-grid">
              ${items.map(renderSeriesCard).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    // 若有自訂經典不在預設九大經典中
    const knownSutraIds = new Set(window.DHARMA_DATA.sutras.map((s) => s.id));
    const otherItems = filtered.filter((s) => !knownSutraIds.has(s.sutraId));
    const otherHtml = otherItems.length
      ? `
        <section class="sutra-group-card">
          <div class="sutra-group-head">
            <div>
              <h3>自訂收錄經典專區 <span class="badge badge-custom">${otherItems.length} 部</span></h3>
            </div>
          </div>
          <div class="cards-grid">
            ${otherItems.map(renderSeriesCard).join("")}
          </div>
        </section>`
      : "";

    return `
      ${renderHeroAndResume()}
      ${renderFilterBar()}
      ${groupsHtml}
      ${otherHtml}
    `;
  }

  function renderMastersView() {
    const filteredSeries = getFilteredSeries();
    const mastersToShow = window.DHARMA_DATA.masters.filter((m) => {
      if (appState.ddmOnly && m.group !== "ddm") return false;
      if (appState.sectFilter !== "all" && m.sect !== appState.sectFilter) {
        // 若該法師仍有符合篩選條件之講座，也保留顯示
        const hasMatching = filteredSeries.some((s) => s.masterId === m.id);
        if (!hasMatching) return false;
      }
      if (appState.masterFilter !== "all" && m.id !== appState.masterFilter) return false;
      if (appState.sutraFilter !== "all" || appState.searchQuery.trim()) {
        return filteredSeries.some((s) => s.masterId === m.id);
      }
      return true;
    });

    if (mastersToShow.length === 0) {
      return `
        ${renderHeroAndResume()}
        ${renderFilterBar()}
        <div class="empty-state">
          <p>找不到符合條件的法師或講座。</p>
          <button type="button" class="btn-secondary" id="resetFiltersBtn">重設篩選</button>
        </div>
      `;
    }

    const cardsHtml = mastersToShow
      .map((master) => {
        const list = filteredSeries.filter((s) => s.masterId === master.id);
        return `
          <article class="master-card">
            <div class="master-card-head">
              <div class="master-seal-lg">${escapeHtml(master.seal)}</div>
              <div class="master-head-info">
                <h3>
                  ${escapeHtml(master.name)}
                  ${getSectBadgeHtml(master.sect)}
                  <span class="master-era">${escapeHtml(master.era)}</span>
                </h3>
                <p class="master-lineage">${escapeHtml(master.title)} ｜ ${escapeHtml(master.lineage)}</p>
              </div>
            </div>
            <p class="master-bio">${escapeHtml(master.bio)}</p>
            <div class="master-series-list">
              ${
                list.length > 0
                  ? list
                      .map((s) => {
                        const cnt = getSeriesEpisodeCount(s);
                        return `
                          <button type="button" class="master-series-item" data-open-series="${escapeHtml(s.id)}">
                            <strong>${escapeHtml(s.title)}</strong>
                            <span>${s.type === "channel" ? "官方專區 →" : `${cnt} 集 ▶`}</span>
                          </button>
                        `;
                      })
                      .join("")
                  : `<div class="episode-tip">此篩選條件下無講座，請切換宗派檢視全部。</div>`
              }
            </div>
            <div class="series-footer">
              <span>道場：${escapeHtml(master.monastery)}</span>
              <a href="${escapeHtml(master.officialChannelUrl)}" target="_blank" rel="noopener noreferrer" class="play-cta">
                YouTube 頻道檢索 ↗
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      ${renderHeroAndResume()}
      ${renderFilterBar()}
      <div class="section-header">
        <h3>當代禪宗與淨土宗領袖級法師名錄</h3>
        <p class="section-sub">共顯示 ${mastersToShow.length} 位大德，點擊任一講座即可進入講堂依集數收看</p>
      </div>
      <div class="master-grid">
        ${cardsHtml}
      </div>
    `;
  }

  function renderPracticeView() {
    const allSeries = getAllSeries();
    const groups = window.DHARMA_DATA.practiceGroups || [];

    const quickNavHtml = `
      <div class="practice-quick-nav">
        ${groups
          .map(
            (g) => `<a href="#practice-${escapeHtml(g.id)}" class="practice-pill">${g.icon} ${escapeHtml(g.title.split("（")[0])}</a>`
          )
          .join("")}
      </div>
    `;

    const sectionsHtml = groups
      .map((g) => {
        const items = allSeries.filter((s) => s.practiceGroup === g.id);
        return `
          <section class="sutra-group-card" id="practice-${escapeHtml(g.id)}">
            <div class="sutra-group-head">
              <div>
                <h3>
                  ${g.icon} ${escapeHtml(g.title)}
                  <span class="badge badge-neutral">${items.length} 組修持合集</span>
                </h3>
                <p class="sutra-summary">${escapeHtml(g.subtitle)}</p>
              </div>
            </div>
            <div class="cards-grid">
              ${items.map(renderSeriesCard).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    return `
      <section class="hero-banner">
        <div class="hero-copy">
          <div class="hero-kicker">🙏 日常修持共修堂 ・ 早晚課與禪修實踐</div>
          <h2>念佛・楞嚴咒・共修法會・法鼓山帶領禪修</h2>
          <p>專為日常定課與居家修持整理，點開即播、免找影片。包含四字／六字阿彌陀佛念佛、佛光山與法鼓山《楞嚴咒》、阿彌陀經／金剛經／藥師經／大悲懺／普門品／地藏經線上共修，以及法鼓山八式動禪與靜坐引導。</p>
        </div>
        <div class="hero-stats">
          <div class="stat-pill">
            <span class="stat-num">四字／六字</span>
            <span class="stat-label">阿彌陀佛念佛</span>
          </div>
          <div class="stat-pill">
            <span class="stat-num">佛光／法鼓</span>
            <span class="stat-label">楞嚴神咒雙版本</span>
          </div>
          <div class="stat-pill">
            <span class="stat-num">6 大法會</span>
            <span class="stat-label">居家線上共修</span>
          </div>
          <div class="stat-pill">
            <span class="stat-num">動禪／靜坐</span>
            <span class="stat-label">法鼓山禪修帶領</span>
          </div>
        </div>
      </section>
      ${quickNavHtml}
      ${sectionsHtml}
    `;
  }

  function renderAllSeriesView() {
    const filtered = getFilteredSeries();
    return `
      ${renderHeroAndResume()}
      ${renderFilterBar()}
      <div class="section-header">
        <h3>全部經典講座一覽</h3>
        <p class="section-sub">共檢索到 ${filtered.length} 部講座</p>
      </div>
      ${
        filtered.length > 0
          ? `<div class="cards-grid">${filtered.map(renderSeriesCard).join("")}</div>`
          : `<div class="empty-state">
              <p>找不到符合條件的講座。</p>
              <button type="button" class="btn-secondary" id="resetFiltersBtn">重設篩選</button>
            </div>`
      }
    `;
  }

  function renderStudyView() {
    const allSeries = getAllSeries();
    const favSeries = allSeries.filter((s) => isFavorite(s.id));
    const recentSeries = allSeries
      .filter((s) => appState.user.progress[s.id] && appState.user.progress[s.id].lastWatchedAt)
      .sort((a, b) => appState.user.progress[b.id].lastWatchedAt - appState.user.progress[a.id].lastWatchedAt);

    const totalDoneEps = Object.values(appState.user.progress).reduce(
      (sum, p) => sum + (Array.isArray(p.completedEpisodes) ? p.completedEpisodes.length : 0),
      0
    );

    const notesEntries = Object.entries(appState.user.notes)
      .filter(([, n]) => n && n.text && n.text.trim())
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));

    return `
      <div class="section-header" style="margin-top:0">
        <h3>我的聞思修功課與收藏</h3>
        <p class="section-sub">所有收聽進度、收藏與筆記皆儲存於本機 Chrome 瀏覽器，可隨時匯出備份</p>
      </div>

      <div class="dashboard-grid">
        <div class="dash-card">
          <div class="dash-val">${totalDoneEps} 集</div>
          <div class="dash-lbl">累計已聞法集數</div>
        </div>
        <div class="dash-card">
          <div class="dash-val">${favSeries.length} 部</div>
          <div class="dash-lbl">收藏經典講座</div>
        </div>
        <div class="dash-card">
          <div class="dash-val">${notesEntries.length} 篇</div>
          <div class="dash-lbl">已撰寫聞思筆記</div>
        </div>
        <div class="dash-card">
          <div class="dash-val">${appState.user.customSeries.length} 部</div>
          <div class="dash-lbl">自行收錄 YouTube 講座</div>
        </div>
      </div>

      <div class="backup-bar">
        <div>
          <strong>本機資料備份與還原（JSON）</strong>
          <div class="resume-sub">更換電腦或重灌 Windows 10 前，可一鍵匯出所有收藏、集數進度、聞思筆記與自訂清單。</div>
        </div>
        <div class="control-group">
          <button type="button" class="btn-secondary" id="exportDataBtn">⬇ 匯出備份檔</button>
          <label class="btn-secondary" style="cursor:pointer;">
            ⬆ 匯入備份檔
            <input type="file" id="importDataInput" accept=".json" style="display:none;" />
          </label>
          <button type="button" class="btn-primary" id="openCustomModalFromStudy">＋ 收錄 YouTube 講座</button>
        </div>
      </div>

      <div class="section-header">
        <h3>最近收聽紀錄</h3>
        <p class="section-sub">${recentSeries.length} 部講座有收聽紀錄</p>
      </div>
      ${
        recentSeries.length > 0
          ? `<div class="cards-grid">${recentSeries.map(renderSeriesCard).join("")}</div>`
          : `<div class="empty-state">尚無收聽紀錄，請前往「依經典」或「依法師」挑選一部講座開始聞法。</div>`
      }

      <div class="section-header">
        <h3>我的收藏清單（★）</h3>
        <p class="section-sub">${favSeries.length} 部收藏講座</p>
      </div>
      ${
        favSeries.length > 0
          ? `<div class="cards-grid">${favSeries.map(renderSeriesCard).join("")}</div>`
          : `<div class="empty-state">尚未收藏講座，點擊任一卡片右上角的「☆」即可收藏。</div>`
      }

      <div class="section-header">
        <h3>我的聞思筆記彙整</h3>
        <p class="section-sub">共 ${notesEntries.length} 篇筆記</p>
      </div>
      ${
        notesEntries.length > 0
          ? notesEntries
              .map(([sid, note]) => {
                const s = allSeries.find((item) => item.id === sid);
                const title = s ? s.title : sid;
                return `
                  <div class="note-summary-item">
                    <div class="series-card-top">
                      <strong>${escapeHtml(title)}</strong>
                      <div class="control-group">
                        <span class="resume-sub">更新於 ${formatDate(note.updatedAt)}</span>
                        ${
                          s
                            ? `<button type="button" class="btn-secondary" data-open-series="${escapeHtml(sid)}">前往講堂</button>`
                            : ""
                        }
                      </div>
                    </div>
                    <pre>${escapeHtml(note.text)}</pre>
                  </div>
                `;
              })
              .join("")
          : `<div class="empty-state">尚無聞思筆記。進入任一講堂播放室後，即可於下方即時記錄聞法心得。</div>`
      }

      ${
        appState.user.customSeries.length > 0
          ? `
        <div class="section-header">
          <h3>已自行收錄的 YouTube 講座管理</h3>
          <p class="section-sub">共 ${appState.user.customSeries.length} 部</p>
        </div>
        <div class="master-series-list">
          ${appState.user.customSeries
            .map(
              (s) => `
            <div class="note-summary-item" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <strong>${escapeHtml(s.title)}</strong>
                <div class="resume-sub">${escapeHtml(getMasterById(s.masterId).name)} ・ ${escapeHtml(getSutraById(s.sutraId).shortTitle)} ・ 共 ${getSeriesEpisodeCount(s)} 集</div>
              </div>
              <div class="control-group">
                <button type="button" class="btn-secondary" data-open-series="${escapeHtml(s.id)}">進入播放</button>
                <button type="button" class="btn-ghost" data-delete-custom="${escapeHtml(s.id)}" style="color:var(--seal-red);">移除</button>
              </div>
            </div>`
            )
            .join("")}
        </div>`
          : ""
      }
    `;
  }

  /* ========================================================================
     講堂播放室（Theater / Episode Study View）
     ======================================================================== */
  function renderPlayerView() {
    const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
    if (!series) {
      appState.view = appState.previousBrowseView || "sutras";
      return renderCurrentViewHtml();
    }

    const master = getMasterById(series.masterId);
    const sutra = getSutraById(series.sutraId);
    const prog = getSeriesProgress(series);
    const totalEps = prog.total;
    const currentEp = Math.min(Math.max(1, appState.activeEpisode), totalEps);
    appState.activeEpisode = currentEp;

    const isEpDone = prog.completedEpisodes.includes(currentEp);
    const fav = isFavorite(series.id);
    const noteObj = appState.user.notes[series.id] || { text: "", updatedAt: 0 };

    // 分區頁籤（每 50 集一區）
    const CHUNK = 50;
    const totalChunks = Math.ceil(totalEps / CHUNK);
    const currentChunkIdx = Math.floor((currentEp - 1) / CHUNK);
    if (
      appState.activeRangeStart < 1 ||
      appState.activeRangeStart > totalEps
    ) {
      appState.activeRangeStart = currentChunkIdx * CHUNK + 1;
    }

    const rangeTabsHtml =
      totalChunks > 1
        ? Array.from({ length: totalChunks }, (_, idx) => {
            const start = idx * CHUNK + 1;
            const end = Math.min(totalEps, (idx + 1) * CHUNK);
            const active = appState.activeRangeStart === start;
            return `<button type="button" class="range-tab ${active ? "active" : ""}" data-range-start="${start}">${start}–${end}</button>`;
          }).join("")
        : "";

    const rangeEnd = Math.min(totalEps, appState.activeRangeStart + CHUNK - 1);
    const epButtonsHtml = Array.from(
      { length: Math.max(0, rangeEnd - appState.activeRangeStart + 1) },
      (_, i) => {
        const epNum = appState.activeRangeStart + i;
        const done = prog.completedEpisodes.includes(epNum);
        const active = epNum === currentEp;
        return `
          <button type="button" class="ep-btn ${active ? "active" : ""} ${done ? "completed" : ""}" data-select-ep="${epNum}" title="第 ${epNum} 集${done ? "（已聽完）" : ""}">
            ${epNum}
            ${done ? `<span class="ep-check">✓</span>` : ""}
          </button>
        `;
      }
    ).join("");

    const watchUrl = buildYouTubeWatchUrl(series, currentEp);
    const searchUrl = buildYouTubeSearchUrl(series.youtubeSearchQuery || `${master.name} ${sutra.shortTitle}`);

    const stageInnerHtml =
      series.type === "channel"
        ? `
          <div class="channel-placeholder">
            <div class="master-seal-lg" style="width:64px;height:64px;font-size:1.3rem;">${escapeHtml(master.seal)}</div>
            <h3>${escapeHtml(series.title)}</h3>
            <p>${escapeHtml(series.description)}</p>
            <div class="channel-actions">
              <a href="${escapeHtml(watchUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                ▶ 前往 YouTube 官方頻道／清單 ↗
              </a>
              <button type="button" class="btn-secondary" id="openCustomModalFromPlayer" style="color:#241f1a;background:#fdfbf7;">
                ＋ 貼上清單網址直接內嵌播放
              </button>
            </div>
          </div>
        `
        : `<div id="yt-player-mount"></div>`;

    return `
      <div class="player-view">
        <div class="player-breadcrumb">
          <button type="button" class="btn-secondary" id="backToBrowseBtn">← 返回講座目錄</button>
          <div class="control-group">
            <button type="button" class="btn-secondary" data-fav-id="${escapeHtml(series.id)}">
              ${fav ? "★ 已收藏本講座" : "☆ 收藏本講座"}
            </button>
            <a id="openYoutubeLink" href="${escapeHtml(watchUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
              在 YouTube 開啟 ↗
            </a>
            <a href="${escapeHtml(searchUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ghost">
              搜尋更多講次 ↗
            </a>
          </div>
        </div>

        <div class="player-grid">
          <div>
            <section class="player-stage-card">
              <div class="video-wrapper">
                ${stageInnerHtml}
              </div>

              ${
                series.type !== "channel"
                  ? `
                <div class="player-controls">
                  <div class="control-group">
                    <button type="button" class="btn-secondary" id="prevEpBtn" ${currentEp <= 1 ? "disabled" : ""}>⏮ 上一集</button>
                    <form class="ep-jump-form" id="epJumpForm">
                      <span>第</span>
                      <input type="number" id="epJumpInput" min="1" max="${totalEps}" value="${currentEp}" aria-label="輸入集數跳轉" />
                      <span>/ ${totalEps} 集</span>
                      <button type="submit" class="btn-ghost" style="padding:2px 8px;">跳轉</button>
                    </form>
                    <button type="button" class="btn-secondary" id="nextEpBtn" ${currentEp >= totalEps ? "disabled" : ""}>下一集 ⏭</button>
                  </div>

                  <div class="control-group">
                    <button type="button" class="${isEpDone ? "btn-primary" : "btn-secondary"}" id="toggleEpDoneBtn">
                      ${isEpDone ? "✓ 本集已聽完" : "○ 標記本集已聽完"}
                    </button>
                    <div class="speed-pills" title="調整播放語速">
                      ${[0.75, 1, 1.25, 1.5, 2]
                        .map(
                          (rate) => `
                        <button type="button" class="speed-btn ${appState.playbackRate === rate ? "active" : ""}" data-speed="${rate}">
                          ${rate}x
                        </button>`
                        )
                        .join("")}
                    </div>
                  </div>
                </div>`
                  : ""
              }

              <div class="lecture-details">
                <div class="series-badges">
                  ${getSectBadgeHtml(series.sect)}
                  <span class="badge badge-neutral">《${escapeHtml(sutra.title)}》</span>
                  <span class="badge badge-neutral">${escapeHtml(series.year || "")}</span>
                  ${series.level ? `<span class="badge badge-neutral">${escapeHtml(series.level)}</span>` : ""}
                </div>
                <h2>${escapeHtml(series.title)}</h2>
                <div class="now-playing-line" id="nowPlayingLine">
                  ${
                    series.type === "channel"
                      ? `法師：${escapeHtml(master.name)}（${escapeHtml(master.title)}）`
                      : series.type === "collection"
                      ? (() => {
                          const epObj = getCollectionEpisode(series, currentEp);
                          return `正在修持：第 ${currentEp} 項 — ${escapeHtml(epObj ? epObj.title : "")}${epObj && epObj.duration ? `（${escapeHtml(epObj.duration)}）` : ""}`;
                        })()
                      : `正在收聽：第 ${currentEp} 集${appState.liveVideoTitle ? ` — ${escapeHtml(appState.liveVideoTitle)}` : ""} ｜ 主講：${escapeHtml(master.name)}`
                  }
                </div>
                <p style="margin:0;color:var(--text-secondary);font-size:0.93rem;">${escapeHtml(series.description)}</p>

                ${
                  series.highlights && series.highlights.length > 0
                    ? `
                  <div class="highlights-box">
                    <h4>本講座修學重點</h4>
                    <ul>
                      ${series.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                    </ul>
                  </div>`
                    : ""
                }

                <div class="highlights-box" style="margin-top:12px;">
                  <h4>主講大德簡介：${escapeHtml(master.name)}（${escapeHtml(master.title)}）</h4>
                  <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">
                    <strong>法脈傳承：</strong>${escapeHtml(master.lineage)}<br/>
                    ${escapeHtml(master.bio)}
                  </p>
                </div>
              </div>
            </section>

            <section class="notes-card">
              <div class="notes-header">
                <h3>聞思筆記本（自動儲存於本機）</h3>
                <div class="control-group">
                  <button type="button" class="btn-secondary" id="insertEpStampBtn">＋ 插入目前集數標記</button>
                  <button type="button" class="btn-secondary" id="exportSingleNoteBtn">⬇ 匯出筆記 (.txt)</button>
                </div>
              </div>
              <textarea id="lectureNoteInput" class="notes-textarea" placeholder="隨手記下法師開示的重點法語、修學體悟或疑問……（例如：【第 ${currentEp} 集】應無所住而生其心……）">${escapeHtml(noteObj.text)}</textarea>
              <div class="notes-footer">
                <span id="noteSavedStatus">${noteObj.updatedAt ? `上次儲存：${formatDate(noteObj.updatedAt)}` : "輸入後將自動儲存於本機 Chrome"}</span>
                <span>快捷鍵：[ 上一集 ｜ ] 下一集</span>
              </div>
            </section>
          </div>

          <aside class="episode-panel">
            <div class="episode-panel-head">
              <h3>${series.type === "collection" ? "版本／曲目選單" : "集數選單"}</h3>
              <span class="badge badge-done">已完成 ${prog.doneCount} / ${totalEps}</span>
            </div>

            <div class="progress-track">
              <div class="progress-fill" style="width:${prog.pct}%"></div>
            </div>

            ${
              series.type === "collection"
                ? `
              <div class="collection-list">
                ${(series.episodes || [])
                  .map((ep, idx) => {
                    const num = idx + 1;
                    const done = prog.completedEpisodes.includes(num);
                    const active = num === currentEp;
                    return `
                      <button type="button" class="collection-ep-item ${active ? "active" : ""} ${done ? "completed" : ""}" data-select-ep="${num}">
                        <span class="collection-ep-num">${done ? "✓" : num}</span>
                        <div class="collection-ep-body">
                          <div class="collection-ep-title">${escapeHtml(ep.title)}</div>
                          <div class="collection-ep-meta">${escapeHtml(ep.channel || "")}${ep.duration ? ` ・ ${escapeHtml(ep.duration)}` : ""}</div>
                        </div>
                      </button>
                    `;
                  })
                  .join("")}
              </div>
              <div class="episode-tip">
                🙏 <strong>修持提示：</strong>點選上方任一版本即可立即切換播放，亦可使用上方 <code>0.75x–2x</code> 調整持誦或帶領節奏。
              </div>`
                : series.type === "playlist"
                ? `
              ${rangeTabsHtml ? `<div class="range-tabs">${rangeTabsHtml}</div>` : ""}
              <div class="episode-grid">
                ${epButtonsHtml}
              </div>
              <div class="episode-tip">
                💡 <strong>小提示：</strong>點擊任意集數編號即可切換播放。播放完畢將自動打勾 ✓ 紀錄進度。若內嵌播放器因網路或清單權限無法顯示，請點擊上方「在 YouTube 開啟 ↗」或使用隨附之 <code>啟動佛教影音平台.bat</code> 開啟。
              </div>`
                : series.type === "video"
                ? `
              <div class="episode-tip">
                本項目為單支完整合集或第 1 集精選入口。如需觀看更多分集清單，可點擊下方按鈕直接於 YouTube 搜尋完整播放清單，或將找到的清單網址透過右上角「＋收錄影片」加入本平台。
              </div>
              <a href="${escapeHtml(searchUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="justify-content:center;">
                在 YouTube 查看完整系列清單 ↗
              </a>`
                : `
              <div class="episode-tip">
                此大德之官方頻道持續更新多部經典播放清單，建議點擊左側前往官方頻道挑選欲修學的播放清單，再將清單網址貼入右上角「＋收錄影片」，即可納入本平台集數選單中內嵌收看並追蹤進度！
              </div>`
            }
          </aside>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     YouTube 播放器掛載與控制
     ======================================================================== */
  function destroyYouTubePlayer() {
    if (ytPlayer && typeof ytPlayer.destroy === "function") {
      try {
        ytPlayer.destroy();
      } catch (e) {}
    }
    ytPlayer = null;
  }

  function ensureYouTubeApiScript() {
    if (window.YT && window.YT.Player) {
      ytApiReady = true;
      return;
    }
    if (document.getElementById("yt-iframe-api-script")) return;
    const tag = document.createElement("script");
    tag.id = "yt-iframe-api-script";
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  function mountYouTubePlayer(series, episode) {
    const mountEl = document.getElementById("yt-player-mount");
    if (!mountEl || series.type === "channel") return;

    destroyYouTubePlayer();

    const isFileProtocol = window.location.protocol === "file:";
    const epIndex0 = Math.max(0, (episode || 1) - 1);

    // 若是 HTTP/HTTPS 且 YouTube IFrame API 可用，啟用完整互動 API（支援即時跳集、倍速、自動讀標題）
    if (!isFileProtocol && ytApiReady && window.YT && window.YT.Player) {
      const playerVars = {
        rel: 0,
        modestbranding: 1,
        hl: "zh-TW",
        cc_lang_pref: "zh-TW",
        origin: window.location.origin
      };

      const config = {
        width: "100%",
        height: "100%",
        playerVars,
        events: {
          onReady: (ev) => {
            try {
              ev.target.setPlaybackRate(appState.playbackRate);
              syncPlaylistInfoFromPlayer(series, ev.target);
            } catch (e) {}
          },
          onStateChange: (ev) => {
            try {
              if (ev.data === window.YT.PlayerState.PLAYING || ev.data === window.YT.PlayerState.CUED) {
                syncPlaylistInfoFromPlayer(series, ev.target);
              }
              if (ev.data === window.YT.PlayerState.ENDED) {
                markEpisodeCompleted(series.id, appState.activeEpisode, true);
              }
            } catch (e) {}
          },
          onError: () => {
            // 若 API 載入錯誤，切換至標準 iframe 備援
            renderFallbackIframe(mountEl, series, episode);
          }
        }
      };

      if (series.type === "collection") {
        const epObj = getCollectionEpisode(series, episode);
        if (epObj && epObj.videoId) {
          config.videoId = epObj.videoId;
        }
      } else if (series.type === "playlist" && series.playlistId) {
        config.playerVars.listType = "playlist";
        config.playerVars.list = series.playlistId;
        config.playerVars.index = epIndex0;
      } else if (series.videoId) {
        config.videoId = series.videoId;
      }

      ytPlayer = new window.YT.Player("yt-player-mount", config);
      return;
    }

    // 若尚未就緒且為 HTTP，排程等待 API，同時先渲染標準 iframe 避免空白
    if (!isFileProtocol && !ytApiReady) {
      pendingPlayerLoad = { series, episode };
      ensureYouTubeApiScript();
    }

    renderFallbackIframe(mountEl, series, episode);
  }

  function renderFallbackIframe(mountEl, series, episode) {
    const epIndex1 = Math.max(1, episode || 1);
    let src = "";
    if (series.type === "collection") {
      const epObj = getCollectionEpisode(series, episode);
      if (epObj && epObj.videoId) {
        src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(epObj.videoId)}?rel=0&hl=zh-TW`;
      }
    } else if (series.type === "playlist" && series.playlistId) {
      src = `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(series.playlistId)}&index=${epIndex1}&rel=0&hl=zh-TW`;
    } else if (series.videoId) {
      src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(series.videoId)}?rel=0&hl=zh-TW`;
    }
    if (!src) return;
    mountEl.innerHTML = `<iframe src="${src}" title="${escapeHtml(series.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  }

  function syncPlaylistInfoFromPlayer(series, player) {
    if (!player) return;
    let changed = false;

    if (series.type === "playlist" && typeof player.getPlaylist === "function") {
      const list = player.getPlaylist();
      if (Array.isArray(list) && list.length > 0) {
        ensureProgressObj(series.id);
        if (appState.user.progress[series.id].syncedCount !== list.length) {
          appState.user.progress[series.id].syncedCount = list.length;
          saveUserState();
          changed = true;
        }
      }
      if (typeof player.getPlaylistIndex === "function") {
        const idx = player.getPlaylistIndex();
        if (typeof idx === "number" && idx >= 0 && idx + 1 !== appState.activeEpisode) {
          appState.activeEpisode = idx + 1;
          recordWatchProgress(series.id, appState.activeEpisode);
          changed = true;
        }
      }
    }

    if (series.type !== "collection" && typeof player.getVideoData === "function") {
      const data = player.getVideoData();
      if (data && data.title && data.title !== appState.liveVideoTitle) {
        appState.liveVideoTitle = data.title;
        const line = document.getElementById("nowPlayingLine");
        if (line) {
          const master = getMasterById(series.masterId);
          line.textContent = `正在收聽：第 ${appState.activeEpisode} 集 — ${data.title} ｜ 主講：${master.name}`;
        }
      }
    }

    if (changed) {
      updateEpisodeGridHighlightOnly(series);
    }
  }

  function updateEpisodeGridHighlightOnly(series) {
    const prog = getSeriesProgress(series);
    document.querySelectorAll("[data-select-ep]").forEach((btn) => {
      const ep = Number(btn.getAttribute("data-select-ep"));
      btn.classList.toggle("active", ep === appState.activeEpisode);
      btn.classList.toggle("completed", prog.completedEpisodes.includes(ep));
    });
    const jumpInput = document.getElementById("epJumpInput");
    if (jumpInput) jumpInput.value = String(appState.activeEpisode);
  }

  /* ========================================================================
     進度與集數切換
     ======================================================================== */
  function ensureProgressObj(seriesId) {
    if (!appState.user.progress[seriesId]) {
      appState.user.progress[seriesId] = {
        lastEpisode: 1,
        completedEpisodes: [],
        lastWatchedAt: Date.now(),
        syncedCount: null
      };
    }
    return appState.user.progress[seriesId];
  }

  function recordWatchProgress(seriesId, episode) {
    const p = ensureProgressObj(seriesId);
    p.lastEpisode = Math.max(1, episode);
    p.lastWatchedAt = Date.now();
    saveUserState();
  }

  function markEpisodeCompleted(seriesId, episode, silent) {
    const p = ensureProgressObj(seriesId);
    const idx = p.completedEpisodes.indexOf(episode);
    if (idx === -1) {
      p.completedEpisodes.push(episode);
      p.completedEpisodes.sort((a, b) => a - b);
      saveUserState();
      if (!silent) showToast(`已標記第 ${episode} 集聽完 ✓`);
    }
    if (appState.view === "player" && appState.activeSeriesId === seriesId) {
      const series = getAllSeries().find((s) => s.id === seriesId);
      if (series) updateEpisodeGridHighlightOnly(series);
      const toggleBtn = document.getElementById("toggleEpDoneBtn");
      if (toggleBtn) {
        toggleBtn.textContent = "✓ 本集已聽完";
        toggleBtn.className = "btn-primary";
      }
    }
  }

  function toggleEpisodeCompleted(seriesId, episode) {
    const p = ensureProgressObj(seriesId);
    const idx = p.completedEpisodes.indexOf(episode);
    if (idx >= 0) {
      p.completedEpisodes.splice(idx, 1);
      showToast(`已取消第 ${episode} 集完成標記`);
    } else {
      p.completedEpisodes.push(episode);
      p.completedEpisodes.sort((a, b) => a - b);
      showToast(`隨喜功德！已標記第 ${episode} 集聽完 ✓`);
    }
    saveUserState();
    renderCurrentView(true);
  }

  function openSeries(seriesId, episodeOpt) {
    const series = getAllSeries().find((s) => s.id === seriesId);
    if (!series) return;

    if (appState.view !== "player") {
      appState.previousBrowseView = appState.view;
    }

    const prog = getSeriesProgress(series);
    const ep = episodeOpt || prog.lastEpisode || 1;
    appState.view = "player";
    appState.activeSeriesId = seriesId;
    appState.activeEpisode = Math.min(Math.max(1, ep), prog.total);
    appState.activeRangeStart = Math.floor((appState.activeEpisode - 1) / 50) * 50 + 1;
    appState.liveVideoTitle = "";

    recordWatchProgress(seriesId, appState.activeEpisode);
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchEpisode(epNum) {
    const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
    if (!series) return;
    const total = getSeriesEpisodeCount(series);
    const clamped = Math.min(Math.max(1, Number(epNum) || 1), total);

    appState.activeEpisode = clamped;
    appState.activeRangeStart = Math.floor((clamped - 1) / 50) * 50 + 1;
    appState.liveVideoTitle = "";
    recordWatchProgress(series.id, clamped);

    // 若 YouTube API 播放器已就緒，直接無縫切換集數／版本（不重整整個視圖）
    if (
      series.type === "collection" &&
      ytPlayer &&
      typeof ytPlayer.loadVideoById === "function" &&
      window.location.protocol !== "file:"
    ) {
      const epObj = getCollectionEpisode(series, clamped);
      if (epObj && epObj.videoId) {
        try {
          ytPlayer.loadVideoById(epObj.videoId);
          renderCurrentView(true);
          return;
        } catch (e) {}
      }
    }

    if (
      series.type === "playlist" &&
      ytPlayer &&
      typeof ytPlayer.playVideoAt === "function" &&
      window.location.protocol !== "file:"
    ) {
      try {
        ytPlayer.playVideoAt(clamped - 1);
        renderCurrentView(true); // 保留現有播放器，僅更新 UI 控制與集數高亮
        return;
      } catch (e) {}
    }

    renderCurrentView();
  }

  /* ========================================================================
     主渲染管線與事件綁定
     ======================================================================== */
  function renderCurrentViewHtml() {
    switch (appState.view) {
      case "masters":
        return renderMastersView();
      case "practice":
        return renderPracticeView();
      case "all":
        return renderAllSeriesView();
      case "study":
        return renderStudyView();
      case "player":
        return renderPlayerView();
      case "sutras":
      default:
        return renderSutrasView();
    }
  }

  function updateNavActiveState() {
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const target = tab.getAttribute("data-nav");
      const active =
        appState.view === target ||
        (appState.view === "player" && appState.previousBrowseView === target);
      tab.classList.toggle("active", active);
    });
  }

  function renderCurrentView(keepExistingPlayer) {
    const root = document.getElementById("appMain");
    if (!root) return;

    updateNavActiveState();

    // 若要在講堂中保留正在播放的 YT 播放器，只局部更新選單與按鈕狀態
    if (keepExistingPlayer && appState.view === "player") {
      const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
      if (series) {
        const prog = getSeriesProgress(series);
        const currentEp = appState.activeEpisode;
        const isDone = prog.completedEpisodes.includes(currentEp);

        const prevBtn = document.getElementById("prevEpBtn");
        const nextBtn = document.getElementById("nextEpBtn");
        const jumpInput = document.getElementById("epJumpInput");
        const toggleDoneBtn = document.getElementById("toggleEpDoneBtn");
        const nowLine = document.getElementById("nowPlayingLine");

        if (prevBtn) prevBtn.disabled = currentEp <= 1;
        if (nextBtn) nextBtn.disabled = currentEp >= prog.total;
        if (jumpInput) jumpInput.value = String(currentEp);
        if (toggleDoneBtn) {
          toggleDoneBtn.textContent = isDone ? "✓ 本集已聽完" : "○ 標記本集已聽完";
          toggleDoneBtn.className = isDone ? "btn-primary" : "btn-secondary";
        }
        if (nowLine) {
          if (series.type === "collection") {
            const epObj = getCollectionEpisode(series, currentEp);
            nowLine.textContent = `正在修持：第 ${currentEp} 項 — ${epObj ? epObj.title : ""}${epObj && epObj.duration ? `（${epObj.duration}）` : ""}`;
          } else {
            const master = getMasterById(series.masterId);
            nowLine.textContent = `正在收聽：第 ${currentEp} 集${appState.liveVideoTitle ? ` — ${appState.liveVideoTitle}` : ""} ｜ 主講：${master.name}`;
          }
        }

        const ytLink = document.getElementById("openYoutubeLink");
        if (ytLink) {
          ytLink.href = buildYouTubeWatchUrl(series, currentEp);
        }

        const favBtn = root.querySelector(`.player-breadcrumb [data-fav-id="${series.id}"]`);
        if (favBtn) {
          favBtn.textContent = isFavorite(series.id) ? "★ 已收藏本講座" : "☆ 收藏本講座";
        }

        // 重繪右側集數面板（僅重新綁定面板內事件，避免重複綁定主播放區控制項）
        const aside = document.querySelector(".episode-panel");
        if (aside) {
          const temp = document.createElement("div");
          temp.innerHTML = renderPlayerView();
          const freshAside = temp.querySelector(".episode-panel");
          if (freshAside) {
            aside.innerHTML = freshAside.innerHTML;
            bindEpisodePanelEvents(aside);
          }
        }
        return;
      }
    }

    if (appState.view !== "player") {
      destroyYouTubePlayer();
    }

    root.innerHTML = renderCurrentViewHtml();
    bindViewEvents();

    if (appState.view === "player") {
      const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
      if (series && series.type !== "channel") {
        mountYouTubePlayer(series, appState.activeEpisode);
      }
    }
  }

  function bindViewEvents() {
    const root = document.getElementById("appMain");
    if (!root) return;

    // 打開講座卡片 / 按鈕
    root.querySelectorAll("[data-open-series]").forEach((el) => {
      el.addEventListener("click", () => {
        const sid = el.getAttribute("data-open-series");
        const epAttr = el.getAttribute("data-open-ep");
        openSeries(sid, epAttr ? Number(epAttr) : undefined);
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const sid = el.getAttribute("data-open-series");
          openSeries(sid);
        }
      });
    });

    // 收藏切換
    root.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        toggleFavorite(btn.getAttribute("data-fav-id"), e);
      });
    });

    // 宗派篩選
    root.querySelectorAll(".sect-pill[data-sect]").forEach((pill) => {
      pill.addEventListener("click", () => {
        appState.sectFilter = pill.getAttribute("data-sect");
        renderCurrentView();
      });
    });

    const ddmToggle = document.getElementById("ddmOnlyToggle");
    if (ddmToggle) {
      ddmToggle.addEventListener("click", () => {
        appState.ddmOnly = !appState.ddmOnly;
        renderCurrentView();
      });
    }

    // 下拉選單篩選
    const sutraSel = document.getElementById("sutraSelect");
    if (sutraSel) {
      sutraSel.addEventListener("change", () => {
        appState.sutraFilter = sutraSel.value;
        renderCurrentView();
      });
    }

    const masterSel = document.getElementById("masterSelect");
    if (masterSel) {
      masterSel.addEventListener("change", () => {
        appState.masterFilter = masterSel.value;
        renderCurrentView();
      });
    }

    const sortSel = document.getElementById("sortSelect");
    if (sortSel) {
      sortSel.addEventListener("change", () => {
        appState.sortBy = sortSel.value;
        renderCurrentView();
      });
    }

    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        appState.sectFilter = "all";
        appState.ddmOnly = false;
        appState.masterFilter = "all";
        appState.sutraFilter = "all";
        appState.searchQuery = "";
        const searchInput = document.getElementById("globalSearch");
        if (searchInput) searchInput.value = "";
        updateSearchClearBtn();
        renderCurrentView();
      });
    }

    // 講堂播放室事件
    const backBtn = document.getElementById("backToBrowseBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        appState.view = appState.previousBrowseView || "sutras";
        renderCurrentView();
      });
    }

    const prevBtn = document.getElementById("prevEpBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => switchEpisode(appState.activeEpisode - 1));
    }

    const nextBtn = document.getElementById("nextEpBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => switchEpisode(appState.activeEpisode + 1));
    }

    const epJumpForm = document.getElementById("epJumpForm");
    if (epJumpForm) {
      epJumpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = Number(document.getElementById("epJumpInput").value);
        if (val >= 1) switchEpisode(val);
      });
    }

    const toggleEpDoneBtn = document.getElementById("toggleEpDoneBtn");
    if (toggleEpDoneBtn) {
      toggleEpDoneBtn.addEventListener("click", () => {
        toggleEpisodeCompleted(appState.activeSeriesId, appState.activeEpisode);
      });
    }

    root.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = Number(btn.getAttribute("data-speed")) || 1;
        appState.playbackRate = rate;
        document.querySelectorAll(".speed-btn").forEach((b) => {
          b.classList.toggle("active", Number(b.getAttribute("data-speed")) === rate);
        });
        if (ytPlayer && typeof ytPlayer.setPlaybackRate === "function") {
          try {
            ytPlayer.setPlaybackRate(rate);
            showToast(`已切換播放速度為 ${rate}x`);
          } catch (e) {}
        } else {
          showToast(`已設定預設語速 ${rate}x（可於 YouTube 播放器齒輪同步調整）`);
        }
      });
    });

    const asidePanel = root.querySelector(".episode-panel");
    if (asidePanel) {
      bindEpisodePanelEvents(asidePanel);
    }

    // 聞思筆記
    const noteInput = document.getElementById("lectureNoteInput");
    if (noteInput) {
      let noteDebounce = null;
      noteInput.addEventListener("input", () => {
        clearTimeout(noteDebounce);
        noteDebounce = setTimeout(() => {
          const ts = Date.now();
          appState.user.notes[appState.activeSeriesId] = {
            text: noteInput.value,
            updatedAt: ts
          };
          saveUserState();
          const status = document.getElementById("noteSavedStatus");
          if (status) status.textContent = `已自動儲存：${formatDate(ts)}`;
        }, 350);
      });
    }

    const insertStampBtn = document.getElementById("insertEpStampBtn");
    if (insertStampBtn && noteInput) {
      insertStampBtn.addEventListener("click", () => {
        const stamp = `\n【第 ${appState.activeEpisode} 集・${formatDate(Date.now())}】\n`;
        noteInput.value = (noteInput.value ? noteInput.value + "\n" : "") + stamp.trimStart();
        noteInput.focus();
        noteInput.dispatchEvent(new Event("input"));
      });
    }

    const exportSingleNoteBtn = document.getElementById("exportSingleNoteBtn");
    if (exportSingleNoteBtn) {
      exportSingleNoteBtn.addEventListener("click", () => {
        const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
        const note = appState.user.notes[appState.activeSeriesId];
        if (!note || !note.text.trim()) {
          showToast("目前尚未撰寫筆記內容");
          return;
        }
        const header = `${series ? series.title : "聞思筆記"}\n匯出時間：${formatDate(Date.now())}\n==============================\n\n`;
        downloadTextFile(`${(series ? series.title : "dharma-note").replace(/[\\/:*?"<>|]/g, "")}_筆記.txt`, header + note.text);
        showToast("已匯出筆記文字檔 (.txt)");
      });
    }

    // 我的功課：備份、還原、刪除自訂
    const exportBtn = document.getElementById("exportDataBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const filename = `法海津梁_學習備份_${new Date().toISOString().slice(0, 10)}.json`;
        downloadTextFile(filename, JSON.stringify(appState.user, null, 2), "application/json");
        showToast("已下載完整學習備份檔");
      });
    }

    const importInput = document.getElementById("importDataInput");
    if (importInput) {
      importInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            appState.user = {
              ...cloneObj(DEFAULT_USER_STATE),
              ...parsed
            };
            saveUserState();
            applyAppearanceSettings();
            renderCurrentView();
            showToast("備份還原成功！");
          } catch (err) {
            showToast("備份檔格式錯誤，請確認是否為本平台匯出之 JSON 檔");
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }

    root.querySelectorAll("[data-delete-custom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-custom");
        appState.user.customSeries = appState.user.customSeries.filter((s) => s.id !== id);
        appState.user.favorites = appState.user.favorites.filter((fid) => fid !== id);
        saveUserState();
        showToast("已移除該自訂講座");
        renderCurrentView();
      });
    });

    const openCustom1 = document.getElementById("openCustomModalFromStudy");
    const openCustom2 = document.getElementById("openCustomModalFromPlayer");
    if (openCustom1) openCustom1.addEventListener("click", openCustomModal);
    if (openCustom2) openCustom2.addEventListener("click", openCustomModal);
  }

  function bindEpisodePanelEvents(container) {
    if (!container) return;
    container.querySelectorAll("[data-range-start]").forEach((tab) => {
      tab.addEventListener("click", () => {
        appState.activeRangeStart = Number(tab.getAttribute("data-range-start")) || 1;
        renderCurrentView(true);
      });
    });
    container.querySelectorAll("[data-select-ep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchEpisode(Number(btn.getAttribute("data-select-ep")));
      });
    });
  }

  function downloadTextFile(filename, content, mime = "text/plain;charset=utf-8") {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ========================================================================
     自訂 YouTube 講座收錄彈窗
     ======================================================================== */
  function openCustomModal() {
    const modal = document.getElementById("customModal");
    if (!modal) return;
    modal.classList.add("open");
    document.getElementById("customUrlInput").focus();
  }

  function closeCustomModal() {
    const modal = document.getElementById("customModal");
    if (!modal) return;
    modal.classList.remove("open");
  }

  function initCustomModal() {
    const masterSel = document.getElementById("customMasterSelect");
    const sutraSel = document.getElementById("customSutraSelect");

    if (masterSel) {
      masterSel.innerHTML =
        window.DHARMA_DATA.masters
          .map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)}（${escapeHtml(m.title)}）</option>`)
          .join("") + `<option value="__other__">其他法師（自行輸入法號）</option>`;

      masterSel.addEventListener("change", () => {
        const otherWrap = document.getElementById("customMasterOtherWrap");
        if (otherWrap) otherWrap.style.display = masterSel.value === "__other__" ? "block" : "none";
      });
    }

    if (sutraSel) {
      sutraSel.innerHTML = window.DHARMA_DATA.sutras
        .map((s) => `<option value="${escapeHtml(s.id)}">《${escapeHtml(s.title)}》</option>`)
        .join("");
    }

    const urlInput = document.getElementById("customUrlInput");
    const preview = document.getElementById("urlParsePreview");
    if (urlInput && preview) {
      urlInput.addEventListener("input", () => {
        const { videoId, playlistId } = parseYouTubeUrl(urlInput.value);
        if (playlistId) {
          preview.textContent = `✓ 已自動辨識為 YouTube 播放清單（List ID: ${playlistId}）`;
          preview.classList.add("visible");
        } else if (videoId) {
          preview.textContent = `✓ 已自動辨識為 YouTube 單支影片（Video ID: ${videoId}）`;
          preview.classList.add("visible");
        } else {
          preview.classList.remove("visible");
        }
      });
    }

    document.getElementById("openCustomBtn").addEventListener("click", openCustomModal);
    document.getElementById("closeCustomModalBtn").addEventListener("click", closeCustomModal);
    document.getElementById("cancelCustomModalBtn").addEventListener("click", closeCustomModal);
    document.getElementById("customModal").addEventListener("click", (e) => {
      if (e.target.id === "customModal") closeCustomModal();
    });

    document.getElementById("customSeriesForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const urlVal = document.getElementById("customUrlInput").value.trim();
      const titleVal = document.getElementById("customTitleInput").value.trim();
      const masterVal = document.getElementById("customMasterSelect").value;
      const masterOther = document.getElementById("customMasterOtherInput").value.trim();
      const sutraVal = document.getElementById("customSutraSelect").value;
      const sectVal = document.getElementById("customSectSelect").value;
      const epCount = Math.max(1, Number(document.getElementById("customEpCountInput").value) || 1);
      const descVal = document.getElementById("customDescInput").value.trim();

      const { videoId, playlistId } = parseYouTubeUrl(urlVal);
      if (!videoId && !playlistId) {
        showToast("無法辨識 YouTube 網址，請確認貼入的是 watch?v= 或 playlist?list= 連結");
        return;
      }

      const newSeries = {
        id: "custom-" + Date.now(),
        title: titleVal || "自訂收錄佛法講座",
        masterId: masterVal === "__other__" ? masterOther || "其他大德" : masterVal,
        sutraId: sutraVal,
        sect: sectVal,
        type: playlistId ? "playlist" : "video",
        playlistId: playlistId || "",
        videoId: videoId || "",
        episodeCount: playlistId ? epCount : 1,
        level: "自訂收錄",
        year: "個人藏經閣",
        featured: false,
        isCustom: true,
        description: descVal || "由使用者自行收錄至本機藏經閣的 YouTube 佛法開示講座。",
        highlights: ["支援本機進度紀錄、集數選播與聞思筆記"],
        youtubeSearchQuery: titleVal
      };

      appState.user.customSeries.unshift(newSeries);
      saveUserState();
      closeCustomModal();
      e.target.reset();
      preview.classList.remove("visible");
      showToast("已成功收錄至平台！正為您開啟講堂");
      openSeries(newSeries.id, 1);
    });
  }

  /* ========================================================================
     外觀設定（深色護眼模式・字體大小・全域事件）
     ======================================================================== */
  function applyAppearanceSettings() {
    document.documentElement.setAttribute("data-theme", appState.user.theme || "light");
    document.documentElement.setAttribute("data-font-size", appState.user.fontSize || "normal");

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.textContent = appState.user.theme === "dark" ? "☀ 日光模式" : "☾ 晚課深色";
    }

    document.querySelectorAll(".font-size-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-size") === (appState.user.fontSize || "normal"));
    });
  }

  function updateSearchClearBtn() {
    const input = document.getElementById("globalSearch");
    const clearBtn = document.getElementById("searchClearBtn");
    if (!input || !clearBtn) return;
    clearBtn.classList.toggle("visible", input.value.length > 0);
  }

  function initGlobalShell() {
    // 偵測是否透過 file:// 直接打開，顯示 Windows 10 最佳體驗提示
    if (window.location.protocol === "file:") {
      const banner = document.getElementById("protocolBanner");
      if (banner) banner.style.display = "flex";
    }

    const dismissBanner = document.getElementById("dismissBannerBtn");
    if (dismissBanner) {
      dismissBanner.addEventListener("click", () => {
        const banner = document.getElementById("protocolBanner");
        if (banner) banner.style.display = "none";
      });
    }

    // 品牌 Logo 回首頁
    document.getElementById("brandHome").addEventListener("click", () => {
      appState.view = "sutras";
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 頂部導覽分頁
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        appState.view = tab.getAttribute("data-nav");
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // 全域搜尋
    const searchInput = document.getElementById("globalSearch");
    const searchClear = document.getElementById("searchClearBtn");
    let searchTimer = null;
    searchInput.addEventListener("input", () => {
      updateSearchClearBtn();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        appState.searchQuery = searchInput.value;
        if (appState.view === "player" || appState.view === "study") {
          appState.view = "all";
        }
        renderCurrentView();
      }, 160);
    });

    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      appState.searchQuery = "";
      updateSearchClearBtn();
      renderCurrentView();
      searchInput.focus();
    });

    // 主題切換
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      appState.user.theme = appState.user.theme === "dark" ? "light" : "dark";
      saveUserState();
      applyAppearanceSettings();
    });

    // 字體大小切換
    document.querySelectorAll(".font-size-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.user.fontSize = btn.getAttribute("data-size");
        saveUserState();
        applyAppearanceSettings();
      });
    });

    // 鍵盤快捷鍵（講堂快速切集、Esc 關閉彈窗）
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCustomModal();
        return;
      }
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (appState.view === "player") {
        if (e.key === "[") switchEpisode(appState.activeEpisode - 1);
        if (e.key === "]") switchEpisode(appState.activeEpisode + 1);
      }
    });
  }

  /* ========================================================================
     啟動入口
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    applyAppearanceSettings();
    initGlobalShell();
    initCustomModal();
    if (window.location.protocol !== "file:") {
      ensureYouTubeApiScript();
    }
    renderCurrentView();
  });
})();
