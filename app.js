/**
 * 法海津梁｜日常修持共修與漢傳佛教開示 — PWA 核心互動程式
 * 支援 iPhone、安卓平板與電腦，大字極簡、支援播客純聽模式與 Media Session 鎖屏控制
 */

(function () {
  "use strict";

  const STORAGE_KEY = "dharma_platform_state_v1";

  const DEFAULT_USER_STATE = {
    theme: "light",
    fontSize: "normal", // normal(18px) | large(21px) | xlarge(24px)
    favorites: [],
    progress: {},
    notes: {},
    customSeries: []
  };

  const appState = {
    view: "lectures",             // 預設開啟「法師講經」：'lectures' | 'home' | 'study' | 'player'
    previousBrowseView: "lectures",
    practiceSubFilter: "all",     // 'all' | 'nianfo' | 'shurangama-mantra' | 'puja' | 'ddm-meditation'
    lectureSubView: "sutras",     // 'sutras'(依主題／經典) | 'masters'(依法師) | 'podcasts'(🎧純音播客)
    topicFilter: "all",           // 主題快捷篩選
    sectFilter: "all",            // 'all' | 'chan' | 'pureland' | 'dual'
    ddmOnly: false,
    podcastOnly: false,
    searchQuery: "",
    activeSeriesId: null,
    activeEpisode: 1,
    activeRangeStart: 1,
    playbackRate: 1,
    podcastMode: false,
    liveVideoTitle: "",
    // 全域背景純音檔播客狀態（切頁、縮小、關螢幕皆不中斷）
    audioPlayingSeriesId: null,
    audioPlayingEpisode: 1,
    sleepTimerMinutes: 0,
    sleepTimerEndAt: 0,
    user: loadUserState()
  };

  let ytApiReady = false;
  let ytPlayer = null;
  let pendingPlayerLoad = null;
  let deferredInstallPrompt = null;
  let toastTimer = null;
  let sleepInterval = null;
  let lastSavedAudioSec = 0;

  window.onYouTubeIframeAPIReady = function () {
    ytApiReady = true;
    if (pendingPlayerLoad) {
      const { series, episode } = pendingPlayerLoad;
      pendingPlayerLoad = null;
      mountYouTubePlayer(series, episode);
    }
  };

  /* ========================================================================
     資料存取與工具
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
    } catch (e) {}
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
    const pods = Array.isArray(window.DHARMA_PODCASTS) ? window.DHARMA_PODCASTS : [];
    return [...pods, ...window.DHARMA_DATA.series, ...appState.user.customSeries];
  }

  function getPracticeSeries() {
    return getAllSeries().filter((s) => Boolean(s.practiceGroup));
  }

  function getLectureSeries() {
    return getAllSeries().filter((s) => !s.practiceGroup);
  }

  function getMasterById(id) {
    return (
      window.DHARMA_DATA.masters.find((m) => m.id === id) || {
        id: "custom-master",
        name: id || "自訂收錄",
        title: "漢傳佛教大德",
        sect: "dual",
        lineage: "",
        monastery: "",
        seal: (id || "佛法").slice(0, 2),
        bio: ""
      }
    );
  }

  function getSutraById(id) {
    return (
      window.DHARMA_DATA.sutras.find((s) => s.id === id) || {
        id: "treatises",
        title: "佛法開示",
        shortTitle: "佛法開示",
        sect: "dual"
      }
    );
  }

  function getSectBadgeHtml(sectId) {
    const map = {
      chan: { cls: "badge-chan", label: "禪宗" },
      pureland: { cls: "badge-pureland", label: "淨土宗" },
      dual: { cls: "badge-dual", label: "禪淨雙修" }
    };
    const item = map[sectId] || { cls: "badge-neutral", label: "漢傳" };
    return `<span class="badge ${item.cls}">${item.label}</span>`;
  }

  function getSeriesEpisodeCount(series) {
    if ((series.type === "collection" || series.type === "podcast") && Array.isArray(series.episodes) && series.episodes.length > 0) {
      return series.episodes.length;
    }
    const prog = appState.user.progress[series.id];
    if (prog && prog.syncedCount && prog.syncedCount > 0) {
      return prog.syncedCount;
    }
    return Math.max(1, Number(series.episodeCount) || 1);
  }

  function getCollectionEpisode(series, episode) {
    if ((series.type !== "collection" && series.type !== "podcast") || !Array.isArray(series.episodes) || series.episodes.length === 0) {
      return null;
    }
    const idx = Math.min(Math.max(0, (episode || 1) - 1), series.episodes.length - 1);
    return series.episodes[idx];
  }

  function formatAudioTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const total = Math.floor(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getSeriesProgress(series) {
    const prog = appState.user.progress[series.id] || {
      lastEpisode: 1,
      completedEpisodes: [],
      lastWatchedAt: 0
    };
    const total = getSeriesEpisodeCount(series);
    const doneCount = Array.isArray(prog.completedEpisodes) ? prog.completedEpisodes.length : 0;
    return { ...prog, total, doneCount };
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
      showToast("已加入「★ 我的收藏」");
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
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function formatDate(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${m}/${day} ${hh}:${mm}`;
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
    if (series.externalUrl) return series.externalUrl;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(series.youtubeSearchQuery || series.title)}`;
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
      } else {
        videoId = u.searchParams.get("v") || "";
      }
    } catch (e) {
      const listMatch = trimmed.match(/[?&]list=([A-Za-z0-9_-]+)/);
      const vMatch = trimmed.match(/(?:[?&]v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
      if (listMatch) playlistId = listMatch[1];
      if (vMatch) videoId = vMatch[1];
    }
    return { videoId, playlistId };
  }

  /* ========================================================================
     Media Session API（鎖屏顯示標題與上下一集控制）
     ======================================================================== */
  function updateMediaSession(series, episode, titleOverride) {
    if (!("mediaSession" in navigator)) return;
    const master = getMasterById(series.masterId);
    const epObj = getCollectionEpisode(series, episode);
    const epTitle = titleOverride || (epObj ? epObj.title : `${series.title}（第 ${episode} 集）`);
    const artist = epObj && epObj.channel ? epObj.channel : master.name;

    try {
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: epTitle,
        artist: artist,
        album: "法海津梁",
        artwork: [
          { src: "./icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "./icons/icon-512.png", sizes: "512x512", type: "image/png" }
        ]
      });

      navigator.mediaSession.setActionHandler("play", () => {
        if (ytPlayer && typeof ytPlayer.playVideo === "function") ytPlayer.playVideo();
      });
      navigator.mediaSession.setActionHandler("pause", () => {
        if (ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
      });
      navigator.mediaSession.setActionHandler("previoustrack", () => {
        if (appState.activeEpisode > 1) switchEpisode(appState.activeEpisode - 1);
      });
      navigator.mediaSession.setActionHandler("nexttrack", () => {
        const total = getSeriesEpisodeCount(series);
        if (appState.activeEpisode < total) switchEpisode(appState.activeEpisode + 1);
      });
    } catch (e) {}
  }

  /* ========================================================================
     精簡大字卡片渲染（專為年長者設計：一目了然、不擁擠）
     ======================================================================== */
  function renderSimpleCard(series) {
    const master = getMasterById(series.masterId);
    const prog = getSeriesProgress(series);
    const fav = isFavorite(series.id);
    const isPractice = Boolean(series.practiceGroup);
    const isPod = series.type === "podcast";

    const countLabel =
      isPod
        ? `純音 ${prog.total} 集`
        : series.type === "collection"
        ? `共 ${prog.total} 個版本`
        : series.type === "playlist"
        ? `共 ${prog.total} 集`
        : series.type === "video"
        ? "完整單集"
        : "官方頻道";

    const cta =
      series.type === "channel"
        ? "開啟頻道 →"
        : isPod
        ? prog.lastWatchedAt
          ? `🎧 續聽第 ${prog.lastEpisode} 集`
          : "🎧 立即聽播客"
        : isPractice
        ? "▶ 開始修持"
        : prog.lastWatchedAt
        ? `▶ 續聽第 ${prog.lastEpisode} 集`
        : "▶ 開始收聽";

    return `
      <article class="series-card" data-open-series="${escapeHtml(series.id)}" tabindex="0" role="button">
        <div class="card-top">
          <div class="card-badges">
            ${isPod ? `<span class="badge badge-podcast">🎧 純音播客・關螢幕可聽</span>` : ""}
            ${isPractice ? `<span class="badge badge-pureland">自我修持</span>` : getSectBadgeHtml(series.sect)}
            ${series.ddmHall ? `<span class="badge badge-ddm">法鼓山</span>` : ""}
          </div>
          <button type="button" class="fav-toggle ${fav ? "active" : ""}" data-fav-id="${escapeHtml(series.id)}" aria-label="${fav ? "取消收藏" : "加入收藏"}">
            ${fav ? "★" : "☆"}
          </button>
        </div>

        <h4 class="series-title">${escapeHtml(series.title)}</h4>

        <div class="series-meta">
          ${isPractice ? escapeHtml(series.year || "居家共修") : `${escapeHtml(master.name)}`} ・ ${escapeHtml(countLabel)}
        </div>

        <div class="card-action-row">
          <span style="font-size:0.8rem;color:var(--text-muted);">
            ${prog.doneCount > 0 ? `已完成 ${prog.doneCount}/${prog.total}` : escapeHtml(series.level || "")}
          </span>
          <span class="card-play-pill" ${isPod ? `style="background:var(--success);"` : ""}>${cta}</span>
        </div>
      </article>
    `;
  }

  function renderResumeStrip() {
    const all = getAllSeries();
    let latest = null;
    let latestTime = 0;
    for (const s of all) {
      const p = appState.user.progress[s.id];
      if (p && p.lastWatchedAt > latestTime) {
        latestTime = p.lastWatchedAt;
        latest = s;
      }
    }
    if (!latest) return "";
    const prog = getSeriesProgress(latest);
    return `
      <section class="resume-strip">
        <div>
          <div class="resume-label">⏱ 上次聽到這裡</div>
          <div class="resume-title">${escapeHtml(latest.title)}（第 ${prog.lastEpisode} ${latest.type === "collection" ? "首" : "集"}）</div>
        </div>
        <button type="button" class="btn-primary" data-open-series="${escapeHtml(latest.id)}" data-open-ep="${prog.lastEpisode}">
          ▶ 繼續播放
        </button>
      </section>
    `;
  }

  /* ========================================================================
     主視圖 1：首頁・《日常修持共修》獨立置頂（非講經開示）
     ======================================================================== */
  function renderHomeView() {
    const groups = window.DHARMA_DATA.practiceGroups || [];
    const practiceItems = getPracticeSeries();

    const tiles = [
      { id: "nianfo", cls: "tile-nianfo", icon: "📿", title: "念佛修持", sub: "四字阿彌陀佛・六字南無阿彌陀佛" },
      { id: "shurangama-mantra", cls: "tile-mantra", icon: "🔔", title: "楞嚴咒・大悲咒", sub: "法鼓山／佛光山雙版本" },
      { id: "morning-evening", cls: "tile-morning", icon: "🌅", title: "早課・晚課", sub: "法鼓山早晚課・佛光山早晚課" },
      { id: "puja", cls: "tile-puja", icon: "🕯️", title: "共修・八十八佛", sub: "八十八佛大懺悔文・彌陀・金剛・藥師" },
      { id: "ddm-meditation", cls: "tile-meditation", icon: "🧘", title: "法鼓山禪修", sub: "八式動禪・放鬆引導・靜坐步驟" },
      { id: "zen-music", cls: "tile-music", icon: "🎵", title: "頌缽・禪修音樂", sub: "西藏頌缽・靜心學習輕音樂" }
    ];

    const selectedGroups =
      appState.practiceSubFilter === "all"
        ? groups
        : groups.filter((g) => g.id === appState.practiceSubFilter);

    const groupsHtml = selectedGroups
      .map((g) => {
        const items = practiceItems.filter((s) => s.practiceGroup === g.id);
        return `
          <section class="group-block" id="practice-${escapeHtml(g.id)}">
            <div class="group-block-head">
              <h3>${g.icon} ${escapeHtml(g.title)}</h3>
            </div>
            <div class="cards-grid">
              ${items.map(renderSimpleCard).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    return `
      <!-- 最上方獨立置頂：《日常修持共修》（自我修持・非講經開示） -->
      <section class="practice-hero-box" aria-label="日常修持共修快捷區">
        <div class="practice-hero-head">
          <div>
            <h2>🙏 日常修持共修（早晚課・自我修持）</h2>
            <p class="practice-hero-sub">點下方大按鈕直接選擇念佛、持咒、早晚課、八十八佛共修、法鼓山禪修或靜心背景音樂</p>
          </div>
          ${
            appState.practiceSubFilter !== "all"
              ? `<button type="button" class="btn-secondary" id="showAllPracticeBtn">顯示全部 6 項</button>`
              : ""
          }
        </div>

        <div class="practice-tiles-grid">
          ${tiles
            .map(
              (t) => `
            <button type="button" class="practice-tile ${t.cls} ${appState.practiceSubFilter === t.id ? "active-tile" : ""}" data-practice-tile="${t.id}">
              <span class="tile-icon">${t.icon}</span>
              <span class="tile-text">
                <strong>${t.title}</strong>
                <span>${t.sub}</span>
              </span>
            </button>`
            )
            .join("")}
        </div>
      </section>

      ${renderResumeStrip()}

      ${groupsHtml}

      <div style="text-align:center;margin-top:26px;">
        <button type="button" class="btn-primary" id="goToLecturesBtn" style="padding:14px 28px;font-size:1rem;">
          📖 想聽法師講經開示？點此進入 →
        </button>
      </div>
    `;
  }

  /* ========================================================================
     主視圖 2：法師講經開示（僅呈現法師講經，完全不混入修持念佛影片）
     ======================================================================== */
  function getFilteredLectures() {
    const q = appState.searchQuery.trim().toLowerCase();
    return getLectureSeries().filter((series) => {
      if ((appState.lectureSubView === "podcasts" || appState.podcastOnly) && series.type !== "podcast") {
        return false;
      }
      if (appState.ddmOnly && !series.ddmHall) return false;
      if (appState.sectFilter !== "all" && series.sect !== appState.sectFilter) return false;
      if (appState.lectureSubView === "sutras" && appState.topicFilter !== "all" && series.sutraId !== appState.topicFilter) {
        return false;
      }
      if (q) {
        const master = getMasterById(series.masterId);
        const sutra = getSutraById(series.sutraId);
        const hay = [series.title, master.name, sutra.title, sutra.shortTitle, series.year]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderLecturesView() {
    const filtered = getFilteredLectures();

    const topControls = `
      <section class="top-practice-strip" aria-label="日常修持共修快捷列">
        <span class="top-practice-label">🙏 日常修持共修</span>
        <div class="top-practice-pills">
          <button type="button" class="quick-prac-btn" data-jump-practice="nianfo">📿 念佛</button>
          <button type="button" class="quick-prac-btn" data-jump-practice="shurangama-mantra">🔔 楞嚴咒・大悲咒</button>
          <button type="button" class="quick-prac-btn" data-jump-practice="morning-evening">🌅 早晚課</button>
          <button type="button" class="quick-prac-btn" data-jump-practice="puja">🕯️ 共修・八十八佛</button>
          <button type="button" class="quick-prac-btn" data-jump-practice="ddm-meditation">🧘 法鼓山禪修</button>
          <button type="button" class="quick-prac-btn" data-jump-practice="zen-music">🎵 頌缽禪樂</button>
        </div>
      </section>

      ${renderResumeStrip()}

      <div class="section-bar" style="margin-top:0;">
        <h3>📖 法師講經與佛法演講</h3>
        <div class="segment-switch" role="tablist">
          <button type="button" class="segment-btn ${appState.lectureSubView === "sutras" ? "active" : ""}" data-lecture-sub="sutras">依主題／經典</button>
          <button type="button" class="segment-btn ${appState.lectureSubView === "masters" ? "active" : ""}" data-lecture-sub="masters">依法師找</button>
          <button type="button" class="segment-btn ${appState.lectureSubView === "podcasts" ? "active" : ""}" data-lecture-sub="podcasts">🎧 純音播客</button>
        </div>
      </div>

      <div class="simple-search-row">
        <input
          type="search"
          id="lectureSearchInput"
          class="simple-search-input"
          value="${escapeHtml(appState.searchQuery)}"
          placeholder="🔍 搜尋法師、經名或播客（例：播客、果如、懺雲、慧開、覺培、聖嚴）"
          aria-label="搜尋主題、經名或法師"
        />
        ${appState.searchQuery ? `<button type="button" class="btn-secondary" id="clearLectureSearchBtn">清除</button>` : ""}
      </div>

      <div class="sect-pills">
        <button type="button" class="sect-pill ${appState.sectFilter === "all" && !appState.ddmOnly && !appState.podcastOnly ? "active" : ""}" data-sect="all">全部宗派</button>
        <button type="button" class="sect-pill sect-pill-podcast ${appState.podcastOnly || appState.lectureSubView === "podcasts" ? "active" : ""}" id="podcastOnlyToggle">🎧 純音播客（可關螢幕聽）</button>
        <button type="button" class="sect-pill ${appState.sectFilter === "chan" && !appState.ddmOnly ? "active" : ""}" data-sect="chan">禪宗</button>
        <button type="button" class="sect-pill sect-pill-ddm ${appState.ddmOnly ? "active" : ""}" id="ddmOnlyToggle">🏮 法鼓山・法鼓講堂</button>
        <button type="button" class="sect-pill ${appState.sectFilter === "pureland" && !appState.ddmOnly ? "active" : ""}" data-sect="pureland">淨土宗</button>
        <button type="button" class="sect-pill ${appState.sectFilter === "dual" && !appState.ddmOnly ? "active" : ""}" data-sect="dual">禪淨雙修</button>
      </div>

      ${
        appState.lectureSubView === "sutras"
          ? `
        <div class="topic-pills" aria-label="主題快速篩選">
          <button type="button" class="topic-pill ${appState.topicFilter === "all" ? "active" : ""}" data-topic-filter="all">全部主題</button>
          ${window.DHARMA_DATA.sutras
            .map(
              (s) => `
            <button type="button" class="topic-pill ${appState.topicFilter === s.id ? "active" : ""}" data-topic-filter="${escapeHtml(s.id)}">
              ${s.icon || "📖"} ${escapeHtml(s.shortTitle)}
            </button>`
            )
            .join("")}
        </div>`
          : ""
      }
    `;

    if (filtered.length === 0) {
      return `
        ${topControls}
        <div class="empty-state">
          <p>找不到符合條件的講經開示。</p>
          <button type="button" class="btn-secondary" id="resetLectureFiltersBtn">重設篩選</button>
        </div>
      `;
    }

    // 專屬「🎧 純音播客」視圖（優先呈現 繼程法師、聖嚴法師，接續法鼓山與見輝法師）
    if (appState.lectureSubView === "podcasts") {
      const priorityOrder = ["chi-chern", "shengyen", "ddm-sangha", "jian-hui"];
      const sectionsHtml = priorityOrder
        .map((mid) => {
          const items = filtered.filter((s) => s.masterId === mid);
          if (items.length === 0) return "";
          const m = getMasterById(mid);
          const totalPodEps = items.reduce((sum, s) => sum + getSeriesEpisodeCount(s), 0);
          return `
            <section class="group-block">
              <div class="group-block-head">
                <div>
                  <h3>🎧 ${escapeHtml(m.name)} — 純音檔播客 <span class="badge badge-podcast">${items.length} 部・共 ${totalPodEps} 集</span></h3>
                  <p class="practice-hero-sub" style="margin-top:4px;">${escapeHtml(m.title)}</p>
                </div>
              </div>
              <div class="cards-grid">
                ${items.map(renderSimpleCard).join("")}
              </div>
            </section>
          `;
        })
        .join("");

      return `
        ${topControls}
        <div class="podcast-banner-box">
          <strong>✓ 原生純音檔 Podcast（支援 iPhone／安卓關螢幕・通勤・運動收聽）</strong><br/>
          全數串流官方 MP3／M4A 音檔，<strong>不經過 YouTube</strong>：手機縮到最小、放口袋或關閉螢幕皆可持續播放並自動接播下一集，支援鎖屏與藍牙耳機控制，並自動記憶上次聽到的秒數！
        </div>
        ${sectionsHtml}
      `;
    }

    if (appState.lectureSubView === "masters") {
      const mastersHtml = window.DHARMA_DATA.masters
        .map((master) => {
          const items = filtered.filter((s) => s.masterId === master.id);
          if (items.length === 0) return "";
          return `
            <article class="master-card">
              <div class="master-head">
                <div class="master-seal">${escapeHtml(master.seal)}</div>
                <div>
                  <h3>${escapeHtml(master.name)}</h3>
                  <p class="master-sub">${escapeHtml(master.title)}</p>
                </div>
              </div>
              <div class="master-series-list">
                ${items
                  .map(
                    (s) => `
                  <button type="button" class="master-series-btn" data-open-series="${escapeHtml(s.id)}">
                    <strong>${s.type === "podcast" ? "🎧 " : ""}${escapeHtml(s.title)}</strong>
                    <span>${s.type === "channel" ? "開啟 →" : s.type === "podcast" ? `🎧 ${getSeriesEpisodeCount(s)} 集 ▶` : `${getSeriesEpisodeCount(s)} 集 ▶`}</span>
                  </button>`
                  )
                  .join("")}
              </div>
            </article>
          `;
        })
        .join("");

      return `${topControls}<div class="master-grid">${mastersHtml}</div>`;
    }

    // 依主題／經典分組
    const sutrasHtml = window.DHARMA_DATA.sutras
      .map((sutra) => {
        const items = filtered.filter((s) => s.sutraId === sutra.id);
        if (items.length === 0) return "";
        return `
          <section class="group-block">
            <div class="group-block-head">
              <div>
                <h3>
                  ${sutra.icon || "📖"} ${escapeHtml(sutra.title)}
                  <span class="badge badge-neutral">${items.length} 部</span>
                </h3>
                ${sutra.summary ? `<p class="practice-hero-sub" style="margin-top:4px;">${escapeHtml(sutra.summary)}</p>` : ""}
              </div>
            </div>
            <div class="cards-grid">
              ${items.map(renderSimpleCard).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    return `${topControls}${sutrasHtml}`;
  }

  /* ========================================================================
     主視圖 3：我的收藏・紀錄・自行新增與備份
     ======================================================================== */
  function renderStudyView() {
    const all = getAllSeries();
    const favs = all.filter((s) => isFavorite(s.id));
    const recents = all
      .filter((s) => appState.user.progress[s.id] && appState.user.progress[s.id].lastWatchedAt)
      .sort((a, b) => appState.user.progress[b.id].lastWatchedAt - appState.user.progress[a.id].lastWatchedAt)
      .slice(0, 8);

    return `
      <div class="section-bar" style="margin-top:0;">
        <h3>★ 我的收藏與收聽紀錄</h3>
        <button type="button" class="btn-primary" id="openCustomFromStudyBtn">＋ 新增 YouTube 連結</button>
      </div>

      <section class="group-block">
        <div class="group-block-head"><h3>⭐ 我收藏的修持與講座（${favs.length}）</h3></div>
        ${
          favs.length > 0
            ? `<div class="cards-grid">${favs.map(renderSimpleCard).join("")}</div>`
            : `<p style="margin:0;color:var(--text-muted);">點擊卡片右上角的「☆」即可把常聽的念佛或講經加到這裡，以後一點就開！</p>`
        }
      </section>

      <section class="group-block">
        <div class="group-block-head"><h3>⏱ 最近播放紀錄（${recents.length}）</h3></div>
        ${
          recents.length > 0
            ? `<div class="cards-grid">${recents.map(renderSimpleCard).join("")}</div>`
            : `<p style="margin:0;color:var(--text-muted);">尚未有播放紀錄。</p>`
        }
      </section>

      <section class="group-block">
        <div class="group-block-head"><h3>💾 備份與進階管理</h3></div>
        <div class="controls-row">
          <button type="button" class="btn-secondary" id="exportDataBtn">⬇ 匯出收藏備份</button>
          <label class="btn-secondary" style="cursor:pointer;">
            ⬆ 還原收藏備份
            <input type="file" id="importDataInput" accept=".json" style="display:none;" />
          </label>
          <button type="button" class="btn-secondary" id="openInstallFromStudyBtn">📲 裝成App／關螢幕聽教學</button>
        </div>
        ${
          appState.user.customSeries.length > 0
            ? `
          <div style="margin-top:14px;display:flex;flex-direction:column;gap:8px;">
            ${appState.user.customSeries
              .map(
                (s) => `
              <div class="master-series-btn">
                <strong data-open-series="${escapeHtml(s.id)}" style="cursor:pointer;">${escapeHtml(s.title)}</strong>
                <button type="button" class="btn-ghost" data-delete-custom="${escapeHtml(s.id)}" style="color:var(--seal-red);padding:4px 10px;min-height:36px;">移除</button>
              </div>`
              )
              .join("")}
          </div>`
            : ""
        }
      </section>
    `;
  }

  /* ========================================================================
     主視圖 4：播放室（大按鈕＋播客省電模式＋背景播放整合）
     ======================================================================== */
  function renderPodcastPlayerView(series, master, prog, currentEp, totalEps, fav, isEpDone, noteObj) {
    const epObj = getCollectionEpisode(series, currentEp);
    const audioEl = document.getElementById("globalPodcastAudio");
    const isThisLoaded = appState.audioPlayingSeriesId === series.id && appState.audioPlayingEpisode === currentEp;
    const isPlaying = Boolean(isThisLoaded && audioEl && !audioEl.paused);
    const curSec = isThisLoaded && audioEl ? audioEl.currentTime || 0 : (prog.positions && prog.positions[currentEp]) || 0;
    const durSec = isThisLoaded && audioEl && Number.isFinite(audioEl.duration) ? audioEl.duration : 0;

    // 超過 30 集自動分區
    const CHUNK = 30;
    const totalChunks = Math.ceil(totalEps / CHUNK);
    if (appState.activeRangeStart < 1 || appState.activeRangeStart > totalEps) {
      appState.activeRangeStart = Math.floor((currentEp - 1) / CHUNK) * CHUNK + 1;
    }
    const rangeTabsHtml =
      totalChunks > 1
        ? Array.from({ length: totalChunks }, (_, idx) => {
            const start = idx * CHUNK + 1;
            const end = Math.min(totalEps, (idx + 1) * CHUNK);
            return `<button type="button" class="range-tab ${appState.activeRangeStart === start ? "active" : ""}" data-range-start="${start}">${start}–${end}</button>`;
          }).join("")
        : "";

    const rangeEnd = Math.min(totalEps, appState.activeRangeStart + CHUNK - 1);
    const listHtml = (series.episodes || [])
      .slice(appState.activeRangeStart - 1, rangeEnd)
      .map((ep, idx) => {
        const num = appState.activeRangeStart + idx;
        const done = prog.completedEpisodes.includes(num);
        const active = num === currentEp;
        return `
          <button type="button" class="collection-ep-item ${active ? "active" : ""} ${done ? "completed" : ""}" data-select-ep="${num}">
            <span class="collection-ep-num">${done ? "✓" : num}</span>
            <div>
              <div class="collection-ep-title">${escapeHtml(ep.title)}</div>
              <div class="collection-ep-meta">${ep.duration ? `時長 ${escapeHtml(ep.duration)}` : "純音檔"}${active && isPlaying ? " ・ 正在播放" : ""}</div>
            </div>
          </button>`;
      })
      .join("");

    const sleepLabel = appState.sleepTimerMinutes > 0 ? `⏰ ${appState.sleepTimerMinutes}分後停` : "⏰ 定時關閉";

    return `
      <div class="player-top-bar">
        <button type="button" class="btn-secondary" id="backToBrowseBtn">← 返回</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-secondary" data-fav-id="${escapeHtml(series.id)}">${fav ? "★ 已收藏" : "☆ 收藏"}</button>
          ${series.rssUrl ? `<a href="${escapeHtml(series.rssUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">📡 官方 RSS</a>` : ""}
        </div>
      </div>

      <div class="player-grid">
        <div>
          <section class="player-card" id="playerCard">
            <div class="podcast-studio-stage">
              <div class="podcast-stage-top">
                <div class="podcast-cover-seal">${escapeHtml(master.seal)}</div>
                <div style="min-width:0;flex:1;">
                  <div class="podcast-live-badge">🎧 原生純音播客・縮小或關螢幕皆可續播</div>
                  <h2 class="podcast-ep-heading" id="podcastEpHeading">${escapeHtml(epObj ? epObj.title : series.title)}</h2>
                  <p class="podcast-ep-sub">${escapeHtml(master.name)} ・ 第 ${currentEp} / ${totalEps} 集</p>
                </div>
              </div>

              <div class="audio-progress-area">
                <input type="range" id="audioSeekSlider" class="audio-seek-slider" min="0" max="${durSec > 0 ? Math.floor(durSec) : 100}" value="${Math.floor(curSec)}" aria-label="音檔播放進度" />
                <div class="audio-time-row">
                  <span id="audioCurrentTime">${formatAudioTime(curSec)}</span>
                  <span id="audioDurationTime">${durSec > 0 ? formatAudioTime(durSec) : escapeHtml((epObj && epObj.duration) || "--:--")}</span>
                </div>
              </div>

              <div class="audio-main-transport">
                <button type="button" class="audio-skip-btn" id="audioBack15Btn">⏪ -15秒</button>
                <button type="button" class="audio-play-big-btn" id="audioPlayPauseBtn" aria-label="播放或暫停">${isPlaying ? "⏸" : "▶"}</button>
                <button type="button" class="audio-skip-btn" id="audioFwd30Btn">⏩ +30秒</button>
              </div>
            </div>

            <div class="player-controls">
              <div class="controls-row">
                <button type="button" class="btn-secondary" id="prevEpBtn" ${currentEp <= 1 ? "disabled" : ""}>⏮ 上一集</button>
                <strong style="font-size:0.96rem;">第 ${currentEp} / ${totalEps} 集</strong>
                <button type="button" class="btn-secondary" id="nextEpBtn" ${currentEp >= totalEps ? "disabled" : ""}>下一集 ⏭</button>
              </div>

              <div class="controls-row">
                <button type="button" class="${isEpDone ? "btn-primary" : "btn-secondary"}" id="toggleEpDoneBtn">
                  ${isEpDone ? "✓ 已聽完" : "○ 標記聽完"}
                </button>
                <button type="button" class="btn-secondary" id="sleepTimerBtn">${sleepLabel}</button>
                <div class="speed-pills" title="調整語速">
                  ${[0.75, 1, 1.25, 1.5]
                    .map((r) => `<button type="button" class="speed-btn ${appState.playbackRate === r ? "active" : ""}" data-speed="${r}">${r}x</button>`)
                    .join("")}
                </div>
              </div>
            </div>

            <div class="lecture-body">
              <h2>${escapeHtml(series.title)}</h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">${escapeHtml(series.description)}</p>
            </div>
          </section>

          <details class="notes-details">
            <summary>✍ 聞思筆記（點擊展開記錄心得）</summary>
            <textarea id="lectureNoteInput" class="notes-textarea" placeholder="記下喜歡的法語或修持心得（會自動存檔）……">${escapeHtml(noteObj.text)}</textarea>
            <div style="margin-top:8px;font-size:0.78rem;color:var(--text-muted);" id="noteSavedStatus">
              ${noteObj.updatedAt ? `上次儲存：${formatDate(noteObj.updatedAt)}` : "輸入後自動儲存"}
            </div>
          </details>
        </div>

        <aside class="episode-panel">
          <div class="episode-panel-head">
            <h3>🎧 集數音檔選單</h3>
            <span class="badge badge-done">已完成 ${prog.doneCount}/${totalEps}</span>
          </div>
          ${rangeTabsHtml ? `<div class="range-tabs">${rangeTabsHtml}</div>` : ""}
          <div class="collection-list">${listHtml}</div>
        </aside>
      </div>
    `;
  }

  function renderPlayerView() {
    const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
    if (!series) {
      appState.view = "lectures";
      return renderLecturesView();
    }

    const master = getMasterById(series.masterId);
    const prog = getSeriesProgress(series);
    const totalEps = prog.total;
    const currentEp = Math.min(Math.max(1, appState.activeEpisode), totalEps);
    appState.activeEpisode = currentEp;

    const fav = isFavorite(series.id);
    const isEpDone = prog.completedEpisodes.includes(currentEp);
    const noteObj = appState.user.notes[series.id] || { text: "", updatedAt: 0 };

    // 原生純音檔 Podcast 專屬播放介面
    if (series.type === "podcast") {
      return renderPodcastPlayerView(series, master, prog, currentEp, totalEps, fav, isEpDone, noteObj);
    }

    const watchUrl = buildYouTubeWatchUrl(series, currentEp);
    const epObj = getCollectionEpisode(series, currentEp);

    const nowTitle =
      series.type === "collection"
        ? `目前播放：${epObj ? epObj.title : ""}`
        : series.type === "channel"
        ? `${master.name} 官方頻道專區`
        : `目前播放：第 ${currentEp} 集${appState.liveVideoTitle ? ` — ${appState.liveVideoTitle}` : ""}`;

    // 分區頁籤（超過 40 集分區）
    const CHUNK = 40;
    const totalChunks = Math.ceil(totalEps / CHUNK);
    if (appState.activeRangeStart < 1 || appState.activeRangeStart > totalEps) {
      appState.activeRangeStart = Math.floor((currentEp - 1) / CHUNK) * CHUNK + 1;
    }

    const rangeTabsHtml =
      totalChunks > 1
        ? Array.from({ length: totalChunks }, (_, idx) => {
            const start = idx * CHUNK + 1;
            const end = Math.min(totalEps, (idx + 1) * CHUNK);
            return `<button type="button" class="range-tab ${appState.activeRangeStart === start ? "active" : ""}" data-range-start="${start}">${start}–${end}</button>`;
          }).join("")
        : "";

    const rangeEnd = Math.min(totalEps, appState.activeRangeStart + CHUNK - 1);
    const epButtonsHtml = Array.from(
      { length: Math.max(0, rangeEnd - appState.activeRangeStart + 1) },
      (_, i) => {
        const epNum = appState.activeRangeStart + i;
        const done = prog.completedEpisodes.includes(epNum);
        const active = epNum === currentEp;
        return `<button type="button" class="ep-btn ${active ? "active" : ""} ${done ? "completed" : ""}" data-select-ep="${epNum}">${done ? `✓${epNum}` : epNum}</button>`;
      }
    ).join("");

    const stageInner =
      series.type === "channel"
        ? `
          <div class="channel-placeholder">
            <h3 style="margin:0;font-family:var(--font-serif);">${escapeHtml(series.title)}</h3>
            <p style="margin:0;opacity:0.85;">請點下方按鈕前往 YouTube 官方頻道挑選播放</p>
            <a href="${escapeHtml(watchUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">▶ 開啟 YouTube 官方頻道 ↗</a>
          </div>`
        : `
          <div id="yt-player-mount"></div>
          <div class="podcast-dim-overlay">
            <div style="font-size:1.3rem;">🎧 播客純聽省電模式</div>
            <div style="font-size:0.86rem;opacity:0.85;">畫面已調暗防誤觸，聲音持續播放中</div>
            <button type="button" class="btn-secondary" id="exitPodcastModeBtn" style="color:#1d1915;background:#fdfbf7;min-height:40px;padding:6px 16px;">恢復顯示影片畫面</button>
          </div>`;

    return `
      <div class="player-top-bar">
        <button type="button" class="btn-secondary" id="backToBrowseBtn">← 返回</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-secondary" data-fav-id="${escapeHtml(series.id)}">${fav ? "★ 已收藏" : "☆ 收藏"}</button>
          <a id="openYoutubeLink" href="${escapeHtml(watchUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            📱 用 YouTube App 開啟
          </a>
        </div>
      </div>

      <div class="player-grid">
        <div>
          <section class="player-card ${appState.podcastMode ? "podcast-mode" : ""}" id="playerCard">
            <div class="video-wrapper">
              ${stageInner}
            </div>

            ${
              series.type !== "channel"
                ? `
              <div class="podcast-tip-bar">
                <span>🎧 想縮小或關螢幕當播客收聽？</span>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="tool-btn" id="togglePodcastModeBtn">
                    ${appState.podcastMode ? "📺 恢復影片" : "🎧 純聽省電"}
                  </button>
                  <button type="button" class="tool-btn tool-btn-accent" id="openPodcastGuideBtn">
                    關螢幕聽教學
                  </button>
                </div>
              </div>

              <div class="player-controls">
                <div class="controls-row">
                  <button type="button" class="btn-secondary" id="prevEpBtn" ${currentEp <= 1 ? "disabled" : ""}>⏮ 上一集</button>
                  <strong style="font-size:0.98rem;">第 ${currentEp} / ${totalEps} ${series.type === "collection" ? "首" : "集"}</strong>
                  <button type="button" class="btn-secondary" id="nextEpBtn" ${currentEp >= totalEps ? "disabled" : ""}>下一集 ⏭</button>
                </div>

                <div class="controls-row">
                  <button type="button" class="${isEpDone ? "btn-primary" : "btn-secondary"}" id="toggleEpDoneBtn">
                    ${isEpDone ? "✓ 已聽完" : "○ 標記聽完"}
                  </button>
                  <div class="speed-pills" title="調整語速">
                    ${[0.75, 1, 1.25, 1.5]
                      .map((r) => `<button type="button" class="speed-btn ${appState.playbackRate === r ? "active" : ""}" data-speed="${r}">${r}x</button>`)
                      .join("")}
                  </div>
                </div>
              </div>`
                : ""
            }

            <div class="lecture-body">
              <h2>${escapeHtml(series.title)}</h2>
              <div class="now-playing" id="nowPlayingLine">${escapeHtml(nowTitle)}</div>
              <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">${escapeHtml(series.description)}</p>
            </div>
          </section>

          <details class="notes-details">
            <summary>✍ 聞思筆記（點擊展開記錄心得）</summary>
            <textarea id="lectureNoteInput" class="notes-textarea" placeholder="記下喜歡的法語或修持心得（會自動存檔）……">${escapeHtml(noteObj.text)}</textarea>
            <div style="margin-top:8px;font-size:0.78rem;color:var(--text-muted);" id="noteSavedStatus">
              ${noteObj.updatedAt ? `上次儲存：${formatDate(noteObj.updatedAt)}` : "輸入後自動儲存"}
            </div>
          </details>
        </div>

        <aside class="episode-panel">
          <div class="episode-panel-head">
            <h3>${series.type === "collection" ? "點選版本切換播放" : "點選集數切換"}</h3>
            <span class="badge badge-done">已完成 ${prog.doneCount}/${totalEps}</span>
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
                      <div>
                        <div class="collection-ep-title">${escapeHtml(ep.title)}</div>
                        <div class="collection-ep-meta">${escapeHtml(ep.channel || "")}${ep.duration ? ` ・ ${escapeHtml(ep.duration)}` : ""}</div>
                      </div>
                    </button>`;
                })
                .join("")}
            </div>`
              : series.type === "playlist"
              ? `
            ${rangeTabsHtml ? `<div class="range-tabs">${rangeTabsHtml}</div>` : ""}
            <div class="episode-grid">${epButtonsHtml}</div>`
              : `<a href="${escapeHtml(watchUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-block">在 YouTube 觀看更多 ↗</a>`
          }
        </aside>
      </div>
    `;
  }

  /* ========================================================================
     原生 HTML5 純音檔 Podcast 引擎（關螢幕・縮小・通勤運動皆可持續播放）
     ======================================================================== */
  function getAudioEl() {
    return document.getElementById("globalPodcastAudio");
  }

  function updateMiniAudioBar() {
    const bar = document.getElementById("miniAudioBar");
    const audio = getAudioEl();
    if (!bar || !audio) return;

    const sid = appState.audioPlayingSeriesId;
    const series = sid ? getAllSeries().find((s) => s.id === sid) : null;
    const shouldShow = Boolean(
      series &&
      audio.src &&
      !(appState.view === "player" && appState.activeSeriesId === sid)
    );

    bar.style.display = shouldShow ? "flex" : "none";
    if (!series) return;

    const epObj = getCollectionEpisode(series, appState.audioPlayingEpisode);
    const titleEl = document.getElementById("miniAudioTitle");
    const ppBtn = document.getElementById("miniPlayPauseBtn");
    if (titleEl) titleEl.textContent = (epObj && epObj.title) || series.title;
    if (ppBtn) ppBtn.textContent = audio.paused ? "▶" : "⏸";
  }

  function updatePodcastMediaSession(series, episode) {
    if (!("mediaSession" in navigator)) return;
    const master = getMasterById(series.masterId);
    const epObj = getCollectionEpisode(series, episode);
    const audio = getAudioEl();

    try {
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: (epObj && epObj.title) || `${series.title} 第 ${episode} 集`,
        artist: master.name,
        album: "法海津梁・純音播客",
        artwork: [
          { src: "./icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "./icons/icon-512.png", sizes: "512x512", type: "image/png" }
        ]
      });

      navigator.mediaSession.setActionHandler("play", () => {
        if (audio) audio.play().catch(() => {});
      });
      navigator.mediaSession.setActionHandler("pause", () => {
        if (audio) audio.pause();
      });
      navigator.mediaSession.setActionHandler("seekbackward", (details) => {
        if (audio) audio.currentTime = Math.max(0, audio.currentTime - (details.seekOffset || 15));
      });
      navigator.mediaSession.setActionHandler("seekforward", (details) => {
        if (audio && Number.isFinite(audio.duration)) {
          audio.currentTime = Math.min(audio.duration, audio.currentTime + (details.seekOffset || 30));
        }
      });
      navigator.mediaSession.setActionHandler("seekto", (details) => {
        if (audio && typeof details.seekTime === "number") audio.currentTime = details.seekTime;
      });
      navigator.mediaSession.setActionHandler("previoustrack", () => {
        if (appState.audioPlayingEpisode > 1) {
          playPodcastTrack(series, appState.audioPlayingEpisode - 1, true);
        }
      });
      navigator.mediaSession.setActionHandler("nexttrack", () => {
        const total = getSeriesEpisodeCount(series);
        if (appState.audioPlayingEpisode < total) {
          playPodcastTrack(series, appState.audioPlayingEpisode + 1, true);
        }
      });
    } catch (e) {}
  }

  function syncAudioPositionState() {
    const audio = getAudioEl();
    if (!audio || !("mediaSession" in navigator) || typeof navigator.mediaSession.setPositionState !== "function") return;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      try {
        navigator.mediaSession.setPositionState({
          duration: audio.duration,
          playbackRate: audio.playbackRate || 1,
          position: Math.min(audio.currentTime || 0, audio.duration)
        });
      } catch (e) {}
    }
  }

  function playPodcastTrack(series, episode, autoPlay) {
    const audio = getAudioEl();
    if (!audio || !series || series.type !== "podcast") return;

    destroyYouTubePlayer();
    const epObj = getCollectionEpisode(series, episode);
    if (!epObj || !epObj.audioUrl) return;

    const isSameTrack =
      appState.audioPlayingSeriesId === series.id &&
      appState.audioPlayingEpisode === episode &&
      audio.src === epObj.audioUrl;

    appState.audioPlayingSeriesId = series.id;
    appState.audioPlayingEpisode = episode;
    recordWatchProgress(series.id, episode);

    if (appState.view === "player" && appState.activeSeriesId === series.id) {
      appState.activeEpisode = episode;
    }

    if (!isSameTrack) {
      audio.src = epObj.audioUrl;
      audio.playbackRate = appState.playbackRate || 1;
      const prog = ensureProgressObj(series.id);
      const savedSec = prog.positions && prog.positions[episode];
      if (savedSec && savedSec > 3) {
        const restoreOnce = () => {
          if (Number.isFinite(audio.duration) && savedSec < audio.duration - 5) {
            audio.currentTime = savedSec;
          }
          audio.removeEventListener("loadedmetadata", restoreOnce);
        };
        audio.addEventListener("loadedmetadata", restoreOnce);
      }
      lastSavedAudioSec = 0;
    }

    updatePodcastMediaSession(series, episode);

    if (autoPlay) {
      audio.play().then(() => {
        syncPodcastUI();
        updateMiniAudioBar();
      }).catch(() => {
        syncPodcastUI();
        updateMiniAudioBar();
      });
    } else {
      syncPodcastUI();
      updateMiniAudioBar();
    }
  }

  function syncPodcastUI() {
    const audio = getAudioEl();
    if (!audio) return;
    const isViewingActivePod =
      appState.view === "player" &&
      appState.activeSeriesId === appState.audioPlayingSeriesId &&
      appState.activeEpisode === appState.audioPlayingEpisode;

    if (isViewingActivePod) {
      const ppBtn = document.getElementById("audioPlayPauseBtn");
      const curEl = document.getElementById("audioCurrentTime");
      const durEl = document.getElementById("audioDurationTime");
      const slider = document.getElementById("audioSeekSlider");
      if (ppBtn) ppBtn.textContent = audio.paused ? "▶" : "⏸";
      if (curEl) curEl.textContent = formatAudioTime(audio.currentTime || 0);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        if (durEl) durEl.textContent = formatAudioTime(audio.duration);
        if (slider) {
          slider.max = String(Math.floor(audio.duration));
          slider.value = String(Math.floor(audio.currentTime || 0));
        }
      }
    }
    updateMiniAudioBar();
  }

  function initGlobalPodcastEngine() {
    const audio = getAudioEl();
    if (!audio) return;

    audio.addEventListener("play", () => {
      if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing";
      syncPodcastUI();
      syncAudioPositionState();
    });

    audio.addEventListener("pause", () => {
      if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused";
      syncPodcastUI();
    });

    audio.addEventListener("loadedmetadata", () => {
      syncPodcastUI();
      syncAudioPositionState();
    });

    audio.addEventListener("timeupdate", () => {
      syncPodcastUI();
      // 每 5 秒儲存一次精確斷點秒數，方便下次通勤續聽
      const nowSec = Math.floor(audio.currentTime || 0);
      if (appState.audioPlayingSeriesId && Math.abs(nowSec - lastSavedAudioSec) >= 5) {
        lastSavedAudioSec = nowSec;
        const p = ensureProgressObj(appState.audioPlayingSeriesId);
        if (!p.positions) p.positions = {};
        p.positions[appState.audioPlayingEpisode] = nowSec;
        saveUserState();
        syncAudioPositionState();
      }
    });

    audio.addEventListener("ended", () => {
      const sid = appState.audioPlayingSeriesId;
      const ep = appState.audioPlayingEpisode;
      if (!sid) return;
      const series = getAllSeries().find((s) => s.id === sid);
      if (!series) return;

      // 清除本集斷點並標記已完成，自動連播下一集（關螢幕時同樣自動續播！）
      const p = ensureProgressObj(sid);
      if (p.positions) delete p.positions[ep];
      markEpisodeCompleted(sid, ep, true);

      const total = getSeriesEpisodeCount(series);
      if (ep < total) {
        playPodcastTrack(series, ep + 1, true);
        if (appState.view === "player" && appState.activeSeriesId === sid) {
          appState.activeEpisode = ep + 1;
          renderCurrentView();
        }
      }
    });

    // 迷你背景播放條按鈕
    document.getElementById("miniOpenPlayerBtn").addEventListener("click", () => {
      if (appState.audioPlayingSeriesId) {
        openSeries(appState.audioPlayingSeriesId, appState.audioPlayingEpisode);
      }
    });

    document.getElementById("miniPlayPauseBtn").addEventListener("click", () => {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    });

    document.getElementById("miniNextBtn").addEventListener("click", () => {
      const sid = appState.audioPlayingSeriesId;
      const series = sid ? getAllSeries().find((s) => s.id === sid) : null;
      if (series && appState.audioPlayingEpisode < getSeriesEpisodeCount(series)) {
        playPodcastTrack(series, appState.audioPlayingEpisode + 1, true);
      }
    });

    document.getElementById("miniCloseBtn").addEventListener("click", () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      appState.audioPlayingSeriesId = null;
      updateMiniAudioBar();
    });
  }

  function cycleSleepTimer() {
    const steps = [0, 15, 30, 60];
    const next = steps[(steps.indexOf(appState.sleepTimerMinutes) + 1) % steps.length];
    appState.sleepTimerMinutes = next;
    clearInterval(sleepInterval);

    if (next === 0) {
      appState.sleepTimerEndAt = 0;
      showToast("已取消睡眠定時");
    } else {
      appState.sleepTimerEndAt = Date.now() + next * 60 * 1000;
      showToast(`已設定 ${next} 分鐘後自動暫停播放`);
      sleepInterval = setInterval(() => {
        if (Date.now() >= appState.sleepTimerEndAt) {
          const audio = getAudioEl();
          if (audio) audio.pause();
          appState.sleepTimerMinutes = 0;
          appState.sleepTimerEndAt = 0;
          clearInterval(sleepInterval);
          showToast("定時時間已到，已自動暫停播放");
          const btn = document.getElementById("sleepTimerBtn");
          if (btn) btn.textContent = "⏰ 定時關閉";
        }
      }, 5000);
    }

    const btn = document.getElementById("sleepTimerBtn");
    if (btn) btn.textContent = next > 0 ? `⏰ ${next}分後停` : "⏰ 定時關閉";
  }

  /* ========================================================================
     YouTube 播放器控制
     ======================================================================== */
  function destroyYouTubePlayer() {
    if (ytPlayer && typeof ytPlayer.destroy === "function") {
      try { ytPlayer.destroy(); } catch (e) {}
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
    if (!mountEl || series.type === "channel" || series.type === "podcast") return;

    // 播放 YouTube 時先暫停背景純音播客，避免雙聲道重疊
    const audio = getAudioEl();
    if (audio && !audio.paused) audio.pause();

    destroyYouTubePlayer();
    updateMediaSession(series, episode);

    const isFileProtocol = window.location.protocol === "file:";
    const epIndex0 = Math.max(0, (episode || 1) - 1);

    if (!isFileProtocol && ytApiReady && window.YT && window.YT.Player) {
      const playerVars = {
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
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
              syncFromPlayer(series, ev.target);
            } catch (e) {}
          },
          onStateChange: (ev) => {
            try {
              if (ev.data === window.YT.PlayerState.PLAYING || ev.data === window.YT.PlayerState.CUED) {
                syncFromPlayer(series, ev.target);
              }
              if (ev.data === window.YT.PlayerState.ENDED) {
                markEpisodeCompleted(series.id, appState.activeEpisode, true);
              }
            } catch (e) {}
          },
          onError: () => renderFallbackIframe(mountEl, series, episode)
        }
      };

      if (series.type === "collection") {
        const epObj = getCollectionEpisode(series, episode);
        if (epObj && epObj.videoId) config.videoId = epObj.videoId;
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

    if (!isFileProtocol && !ytApiReady) {
      pendingPlayerLoad = { series, episode };
      ensureYouTubeApiScript();
    }
    renderFallbackIframe(mountEl, series, episode);
  }

  function renderFallbackIframe(mountEl, series, episode) {
    let src = "";
    if (series.type === "collection") {
      const epObj = getCollectionEpisode(series, episode);
      if (epObj && epObj.videoId) {
        src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(epObj.videoId)}?playsinline=1&rel=0&hl=zh-TW`;
      }
    } else if (series.type === "playlist" && series.playlistId) {
      src = `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(series.playlistId)}&index=${Math.max(1, episode || 1)}&playsinline=1&rel=0&hl=zh-TW`;
    } else if (series.videoId) {
      src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(series.videoId)}?playsinline=1&rel=0&hl=zh-TW`;
    }
    if (!src) return;
    mountEl.innerHTML = `<iframe src="${src}" title="${escapeHtml(series.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  }

  function syncFromPlayer(series, player) {
    if (!player) return;
    if (series.type === "playlist" && typeof player.getPlaylist === "function") {
      const list = player.getPlaylist();
      if (Array.isArray(list) && list.length > 0) {
        ensureProgressObj(series.id);
        if (appState.user.progress[series.id].syncedCount !== list.length) {
          appState.user.progress[series.id].syncedCount = list.length;
          saveUserState();
        }
      }
      if (typeof player.getPlaylistIndex === "function") {
        const idx = player.getPlaylistIndex();
        if (typeof idx === "number" && idx >= 0 && idx + 1 !== appState.activeEpisode) {
          appState.activeEpisode = idx + 1;
          recordWatchProgress(series.id, appState.activeEpisode);
          highlightEpisodes(series);
        }
      }
    }

    if (series.type !== "collection" && typeof player.getVideoData === "function") {
      const data = player.getVideoData();
      if (data && data.title && data.title !== appState.liveVideoTitle) {
        appState.liveVideoTitle = data.title;
        const line = document.getElementById("nowPlayingLine");
        if (line) line.textContent = `目前播放：第 ${appState.activeEpisode} 集 — ${data.title}`;
        updateMediaSession(series, appState.activeEpisode, data.title);
      }
    }
  }

  function highlightEpisodes(series) {
    const prog = getSeriesProgress(series);
    document.querySelectorAll("[data-select-ep]").forEach((btn) => {
      const ep = Number(btn.getAttribute("data-select-ep"));
      btn.classList.toggle("active", ep === appState.activeEpisode);
      btn.classList.toggle("completed", prog.completedEpisodes.includes(ep));
    });
  }

  /* ========================================================================
     進度與集數切換
     ======================================================================== */
  function ensureProgressObj(seriesId) {
    if (!appState.user.progress[seriesId]) {
      appState.user.progress[seriesId] = { lastEpisode: 1, completedEpisodes: [], lastWatchedAt: Date.now() };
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
    if (!p.completedEpisodes.includes(episode)) {
      p.completedEpisodes.push(episode);
      p.completedEpisodes.sort((a, b) => a - b);
      saveUserState();
      if (!silent) showToast(`已完成第 ${episode} 集 ✓`);
    }
    if (appState.view === "player" && appState.activeSeriesId === seriesId) {
      renderCurrentView(true);
    }
  }

  function toggleEpisodeCompleted(seriesId, episode) {
    const p = ensureProgressObj(seriesId);
    const idx = p.completedEpisodes.indexOf(episode);
    if (idx >= 0) {
      p.completedEpisodes.splice(idx, 1);
      showToast("已取消完成標記");
    } else {
      p.completedEpisodes.push(episode);
      p.completedEpisodes.sort((a, b) => a - b);
      showToast("隨喜功德！已標記聽完 ✓");
    }
    saveUserState();
    renderCurrentView(true);
  }

  function openSeries(seriesId, epOpt) {
    const series = getAllSeries().find((s) => s.id === seriesId);
    if (!series) return;
    if (appState.view !== "player") appState.previousBrowseView = appState.view;

    const prog = getSeriesProgress(series);
    const chunkSize = series.type === "podcast" ? 30 : 40;
    appState.view = "player";
    appState.activeSeriesId = seriesId;
    appState.activeEpisode = Math.min(Math.max(1, epOpt || prog.lastEpisode || 1), prog.total);
    appState.activeRangeStart = Math.floor((appState.activeEpisode - 1) / chunkSize) * chunkSize + 1;
    appState.liveVideoTitle = "";

    recordWatchProgress(seriesId, appState.activeEpisode);
    renderCurrentView();
    if (series.type === "podcast") {
      playPodcastTrack(series, appState.activeEpisode, true);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchEpisode(epNum) {
    const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
    if (!series) return;
    const total = getSeriesEpisodeCount(series);
    const clamped = Math.min(Math.max(1, Number(epNum) || 1), total);
    const chunkSize = series.type === "podcast" ? 30 : 40;

    appState.activeEpisode = clamped;
    appState.activeRangeStart = Math.floor((clamped - 1) / chunkSize) * chunkSize + 1;
    appState.liveVideoTitle = "";
    recordWatchProgress(series.id, clamped);

    if (series.type === "podcast") {
      playPodcastTrack(series, clamped, true);
      renderCurrentView();
      return;
    }

    updateMediaSession(series, clamped);

    if (series.type === "collection" && ytPlayer && typeof ytPlayer.loadVideoById === "function") {
      const epObj = getCollectionEpisode(series, clamped);
      if (epObj && epObj.videoId) {
        try {
          ytPlayer.loadVideoById(epObj.videoId);
          renderCurrentView(true);
          return;
        } catch (e) {}
      }
    }

    if (series.type === "playlist" && ytPlayer && typeof ytPlayer.playVideoAt === "function") {
      try {
        ytPlayer.playVideoAt(clamped - 1);
        renderCurrentView(true);
        return;
      } catch (e) {}
    }

    renderCurrentView();
  }

  /* ========================================================================
     主渲染與事件綁定
     ======================================================================== */
  function updateNavHighlight() {
    const activeTab = appState.view === "player" ? appState.previousBrowseView : appState.view;
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === activeTab);
    });
  }

  function renderCurrentView(keepExistingPlayer) {
    const root = document.getElementById("appMain");
    if (!root) return;
    updateNavHighlight();

    if (keepExistingPlayer && appState.view === "player") {
      const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
      if (series) {
        const prog = getSeriesProgress(series);
        const currentEp = appState.activeEpisode;
        const isDone = prog.completedEpisodes.includes(currentEp);
        const epObj = getCollectionEpisode(series, currentEp);

        const prevBtn = document.getElementById("prevEpBtn");
        const nextBtn = document.getElementById("nextEpBtn");
        const toggleDoneBtn = document.getElementById("toggleEpDoneBtn");
        const nowLine = document.getElementById("nowPlayingLine");
        const ytLink = document.getElementById("openYoutubeLink");
        const favBtn = root.querySelector(`.player-top-bar [data-fav-id="${series.id}"]`);

        if (prevBtn) prevBtn.disabled = currentEp <= 1;
        if (nextBtn) nextBtn.disabled = currentEp >= prog.total;
        if (toggleDoneBtn) {
          toggleDoneBtn.textContent = isDone ? "✓ 已聽完" : "○ 標記聽完";
          toggleDoneBtn.className = isDone ? "btn-primary" : "btn-secondary";
        }
        if (nowLine) {
          nowLine.textContent =
            series.type === "collection"
              ? `目前播放：${epObj ? epObj.title : ""}`
              : `目前播放：第 ${currentEp} 集${appState.liveVideoTitle ? ` — ${appState.liveVideoTitle}` : ""}`;
        }
        if (ytLink) ytLink.href = buildYouTubeWatchUrl(series, currentEp);
        if (favBtn) favBtn.textContent = isFavorite(series.id) ? "★ 已收藏" : "☆ 收藏";

        const strongLabel = root.querySelector(".player-controls strong");
        if (strongLabel) {
          strongLabel.textContent = `第 ${currentEp} / ${prog.total} ${series.type === "collection" ? "首" : "集"}`;
        }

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

    if (appState.view !== "player") destroyYouTubePlayer();

    let html = "";
    if (appState.view === "lectures") html = renderLecturesView();
    else if (appState.view === "study") html = renderStudyView();
    else if (appState.view === "player") html = renderPlayerView();
    else html = renderHomeView();

    root.innerHTML = html;
    bindViewEvents();

    if (appState.view === "player") {
      const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
      if (series && series.type !== "channel" && series.type !== "podcast") {
        mountYouTubePlayer(series, appState.activeEpisode);
      } else if (series && series.type === "podcast") {
        syncPodcastUI();
      }
    }
    updateMiniAudioBar();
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

  function bindViewEvents() {
    const root = document.getElementById("appMain");
    if (!root) return;

    root.querySelectorAll("[data-open-series]").forEach((el) => {
      el.addEventListener("click", () => {
        const sid = el.getAttribute("data-open-series");
        const ep = el.getAttribute("data-open-ep");
        openSeries(sid, ep ? Number(ep) : undefined);
      });
    });

    root.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => toggleFavorite(btn.getAttribute("data-fav-id"), e));
    });

    // 講經頁最上方「日常修持共修」一鍵直達按鈕
    root.querySelectorAll("[data-jump-practice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.practiceSubFilter = btn.getAttribute("data-jump-practice") || "all";
        appState.view = "home";
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // 首頁日常修持 4 大按鈕
    root.querySelectorAll("[data-practice-tile]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const id = tile.getAttribute("data-practice-tile");
        appState.practiceSubFilter = appState.practiceSubFilter === id ? "all" : id;
        renderCurrentView();
        const target = document.getElementById("practice-" + id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const showAllPractice = document.getElementById("showAllPracticeBtn");
    if (showAllPractice) {
      showAllPractice.addEventListener("click", () => {
        appState.practiceSubFilter = "all";
        renderCurrentView();
      });
    }

    const goLectures = document.getElementById("goToLecturesBtn");
    if (goLectures) {
      goLectures.addEventListener("click", () => {
        appState.view = "lectures";
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // 法師講經切換與篩選
    root.querySelectorAll("[data-lecture-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.lectureSubView = btn.getAttribute("data-lecture-sub");
        if (appState.lectureSubView !== "podcasts") appState.podcastOnly = false;
        renderCurrentView();
      });
    });

    const podOnlyBtn = document.getElementById("podcastOnlyToggle");
    if (podOnlyBtn) {
      podOnlyBtn.addEventListener("click", () => {
        if (appState.lectureSubView === "podcasts") {
          appState.lectureSubView = "sutras";
          appState.podcastOnly = false;
        } else {
          appState.lectureSubView = "podcasts";
          appState.podcastOnly = false;
        }
        renderCurrentView();
      });
    }

    const lectureSearch = document.getElementById("lectureSearchInput");
    if (lectureSearch) {
      let t = null;
      lectureSearch.addEventListener("input", () => {
        clearTimeout(t);
        t = setTimeout(() => {
          appState.searchQuery = lectureSearch.value;
          renderCurrentView();
          const inp = document.getElementById("lectureSearchInput");
          if (inp) {
            inp.focus();
            inp.setSelectionRange(inp.value.length, inp.value.length);
          }
        }, 200);
      });
    }

    const clearSearch = document.getElementById("clearLectureSearchBtn");
    if (clearSearch) {
      clearSearch.addEventListener("click", () => {
        appState.searchQuery = "";
        renderCurrentView();
      });
    }

    root.querySelectorAll(".sect-pill[data-sect]").forEach((pill) => {
      pill.addEventListener("click", () => {
        appState.ddmOnly = false;
        appState.podcastOnly = false;
        if (appState.lectureSubView === "podcasts") appState.lectureSubView = "sutras";
        appState.sectFilter = pill.getAttribute("data-sect");
        renderCurrentView();
      });
    });

    const ddmBtn = document.getElementById("ddmOnlyToggle");
    if (ddmBtn) {
      ddmBtn.addEventListener("click", () => {
        appState.ddmOnly = !appState.ddmOnly;
        if (appState.ddmOnly) appState.sectFilter = "all";
        renderCurrentView();
      });
    }

    root.querySelectorAll("[data-topic-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-topic-filter");
        appState.topicFilter = appState.topicFilter === tid ? "all" : tid;
        renderCurrentView();
      });
    });

    const resetLecture = document.getElementById("resetLectureFiltersBtn");
    if (resetLecture) {
      resetLecture.addEventListener("click", () => {
        appState.sectFilter = "all";
        appState.ddmOnly = false;
        appState.podcastOnly = false;
        appState.topicFilter = "all";
        appState.searchQuery = "";
        renderCurrentView();
      });
    }

    // 播放室控制
    const backBtn = document.getElementById("backToBrowseBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        appState.view = appState.previousBrowseView || "home";
        renderCurrentView();
      });
    }

    const prevBtn = document.getElementById("prevEpBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => switchEpisode(appState.activeEpisode - 1));

    const nextBtn = document.getElementById("nextEpBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => switchEpisode(appState.activeEpisode + 1));

    const toggleDone = document.getElementById("toggleEpDoneBtn");
    if (toggleDone) {
      toggleDone.addEventListener("click", () => toggleEpisodeCompleted(appState.activeSeriesId, appState.activeEpisode));
    }

    // 原生純音檔 Podcast 播放控制（播放/暫停、-15s/+30s、拉條、睡眠定時）
    const audioPlayBtn = document.getElementById("audioPlayPauseBtn");
    if (audioPlayBtn) {
      audioPlayBtn.addEventListener("click", () => {
        const audio = getAudioEl();
        const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
        if (!audio || !series) return;
        const isLoaded = appState.audioPlayingSeriesId === series.id && appState.audioPlayingEpisode === appState.activeEpisode && audio.src;
        if (!isLoaded) {
          playPodcastTrack(series, appState.activeEpisode, true);
        } else if (audio.paused) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      });
    }

    const back15 = document.getElementById("audioBack15Btn");
    if (back15) {
      back15.addEventListener("click", () => {
        const audio = getAudioEl();
        if (audio) audio.currentTime = Math.max(0, (audio.currentTime || 0) - 15);
      });
    }

    const fwd30 = document.getElementById("audioFwd30Btn");
    if (fwd30) {
      fwd30.addEventListener("click", () => {
        const audio = getAudioEl();
        if (audio && Number.isFinite(audio.duration)) {
          audio.currentTime = Math.min(audio.duration, (audio.currentTime || 0) + 30);
        }
      });
    }

    const seekSlider = document.getElementById("audioSeekSlider");
    if (seekSlider) {
      seekSlider.addEventListener("input", () => {
        const audio = getAudioEl();
        if (audio) audio.currentTime = Number(seekSlider.value) || 0;
      });
    }

    const sleepBtn = document.getElementById("sleepTimerBtn");
    if (sleepBtn) {
      sleepBtn.addEventListener("click", cycleSleepTimer);
    }

    root.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = Number(btn.getAttribute("data-speed")) || 1;
        appState.playbackRate = rate;
        document.querySelectorAll(".speed-btn").forEach((b) => {
          b.classList.toggle("active", Number(b.getAttribute("data-speed")) === rate);
        });
        const audio = getAudioEl();
        if (audio) audio.playbackRate = rate;
        if (ytPlayer && typeof ytPlayer.setPlaybackRate === "function") {
          try { ytPlayer.setPlaybackRate(rate); } catch (e) {}
        }
        showToast(`播放速度已設為 ${rate}x`);
      });
    });

    const togglePodcast = document.getElementById("togglePodcastModeBtn");
    const exitPodcast = document.getElementById("exitPodcastModeBtn");
    const togglePodcastFn = () => {
      appState.podcastMode = !appState.podcastMode;
      const card = document.getElementById("playerCard");
      if (card) card.classList.toggle("podcast-mode", appState.podcastMode);
      if (togglePodcast) togglePodcast.textContent = appState.podcastMode ? "📺 恢復影片" : "🎧 純聽省電";
    };
    if (togglePodcast) togglePodcast.addEventListener("click", togglePodcastFn);
    if (exitPodcast) exitPodcast.addEventListener("click", togglePodcastFn);

    const podcastGuide = document.getElementById("openPodcastGuideBtn");
    if (podcastGuide) podcastGuide.addEventListener("click", openInstallModal);

    const aside = root.querySelector(".episode-panel");
    if (aside) bindEpisodePanelEvents(aside);

    // 筆記自動儲存
    const noteInput = document.getElementById("lectureNoteInput");
    if (noteInput) {
      let nt = null;
      noteInput.addEventListener("input", () => {
        clearTimeout(nt);
        nt = setTimeout(() => {
          const ts = Date.now();
          appState.user.notes[appState.activeSeriesId] = { text: noteInput.value, updatedAt: ts };
          saveUserState();
          const st = document.getElementById("noteSavedStatus");
          if (st) st.textContent = `已自動儲存：${formatDate(ts)}`;
        }, 350);
      });
    }

    // 我的收藏頁按鈕
    const openCustom = document.getElementById("openCustomFromStudyBtn");
    if (openCustom) openCustom.addEventListener("click", openCustomModal);

    const openInstall2 = document.getElementById("openInstallFromStudyBtn");
    if (openInstall2) openInstall2.addEventListener("click", openInstallModal);

    const exportBtn = document.getElementById("exportDataBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(appState.user, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `法海津梁_備份_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("已匯出備份檔");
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
            appState.user = { ...cloneObj(DEFAULT_USER_STATE), ...JSON.parse(String(reader.result)) };
            saveUserState();
            applyAppearance();
            renderCurrentView();
            showToast("備份還原成功！");
          } catch (err) {
            showToast("備份檔格式錯誤");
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
        showToast("已移除該自訂項目");
        renderCurrentView();
      });
    });
  }

  /* ========================================================================
     彈窗與外觀控制（PWA 安裝・字體大小・夜間模式）
     ======================================================================== */
  function openInstallModal() {
    const m = document.getElementById("installModal");
    if (m) m.classList.add("open");
  }

  function closeInstallModal() {
    const m = document.getElementById("installModal");
    if (m) m.classList.remove("open");
  }

  function openCustomModal() {
    const m = document.getElementById("customModal");
    if (m) m.classList.add("open");
  }

  function closeCustomModal() {
    const m = document.getElementById("customModal");
    if (m) m.classList.remove("open");
  }

  function applyAppearance() {
    document.documentElement.setAttribute("data-theme", appState.user.theme || "light");
    document.documentElement.setAttribute("data-font-size", appState.user.fontSize || "normal");

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.textContent = appState.user.theme === "dark" ? "☀ 日間" : "☾ 夜間";

    const fontMap = { normal: "字：標準", large: "字：大字", xlarge: "字：特大" };
    const fontBtn = document.getElementById("fontCycleBtn");
    if (fontBtn) fontBtn.textContent = fontMap[appState.user.fontSize || "normal"] || "字：標準";
  }

  function initModalsAndPwa() {
    // 註冊 Service Worker（支援 iPhone / 安卓平板安裝為 PWA App）
    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    // 攔截安卓 Chrome／Brave 原生安裝提示
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const wrap = document.getElementById("nativeInstallWrap");
      if (wrap) wrap.style.display = "block";
    });

    const nativeBtn = document.getElementById("nativeInstallBtn");
    if (nativeBtn) {
      nativeBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        document.getElementById("nativeInstallWrap").style.display = "none";
        closeInstallModal();
      });
    }

    document.getElementById("openInstallBtn").addEventListener("click", openInstallModal);
    document.getElementById("closeInstallModalBtn").addEventListener("click", closeInstallModal);
    document.getElementById("okInstallModalBtn").addEventListener("click", closeInstallModal);
    document.getElementById("installModal").addEventListener("click", (e) => {
      if (e.target.id === "installModal") closeInstallModal();
    });

    // 自訂收錄表單
    const masterSel = document.getElementById("customMasterSelect");
    const sutraSel = document.getElementById("customSutraSelect");
    if (masterSel) {
      masterSel.innerHTML =
        window.DHARMA_DATA.masters
          .map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)}</option>`)
          .join("") + `<option value="__other__">其他法師／道場</option>`;
      masterSel.addEventListener("change", () => {
        document.getElementById("customMasterOtherWrap").style.display =
          masterSel.value === "__other__" ? "block" : "none";
      });
    }
    if (sutraSel) {
      sutraSel.innerHTML =
        `<option value="__practice__">🙏 日常修持共修（念佛／持咒／法會／禪修）</option>` +
        window.DHARMA_DATA.sutras
          .map((s) => `<option value="${escapeHtml(s.id)}">《${escapeHtml(s.title)}》</option>`)
          .join("");
    }

    const urlInput = document.getElementById("customUrlInput");
    const preview = document.getElementById("urlParsePreview");
    urlInput.addEventListener("input", () => {
      const { videoId, playlistId } = parseYouTubeUrl(urlInput.value);
      if (playlistId) {
        preview.textContent = `✓ 已辨識播放清單 (${playlistId})`;
        preview.classList.add("visible");
      } else if (videoId) {
        preview.textContent = `✓ 已辨識單支影片 (${videoId})`;
        preview.classList.add("visible");
      } else {
        preview.classList.remove("visible");
      }
    });

    document.getElementById("closeCustomModalBtn").addEventListener("click", closeCustomModal);
    document.getElementById("cancelCustomModalBtn").addEventListener("click", closeCustomModal);
    document.getElementById("customModal").addEventListener("click", (e) => {
      if (e.target.id === "customModal") closeCustomModal();
    });

    document.getElementById("customSeriesForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const urlVal = urlInput.value.trim();
      const titleVal = document.getElementById("customTitleInput").value.trim();
      const masterVal = masterSel.value;
      const masterOther = document.getElementById("customMasterOtherInput").value.trim();
      const sutraVal = sutraSel.value;
      const sectVal = document.getElementById("customSectSelect").value;
      const epCount = Math.max(1, Number(document.getElementById("customEpCountInput").value) || 1);
      const descVal = document.getElementById("customDescInput").value.trim();

      const { videoId, playlistId } = parseYouTubeUrl(urlVal);
      if (!videoId && !playlistId) {
        showToast("無法辨識 YouTube 連結，請重新貼上");
        return;
      }

      const isPrac = sutraVal === "__practice__";
      const newSeries = {
        id: "custom-" + Date.now(),
        title: titleVal || "自訂收錄影音",
        masterId: masterVal === "__other__" ? masterOther || "自訂" : masterVal,
        sutraId: isPrac ? "treatises" : sutraVal,
        practiceGroup: isPrac ? "puja" : undefined,
        sect: sectVal,
        type: playlistId ? "playlist" : "video",
        playlistId: playlistId || "",
        videoId: videoId || "",
        episodeCount: playlistId ? epCount : 1,
        level: "自行新增",
        year: "個人收藏",
        isCustom: true,
        description: descVal || "自行收錄之 YouTube 影音。"
      };

      appState.user.customSeries.unshift(newSeries);
      saveUserState();
      closeCustomModal();
      e.target.reset();
      preview.classList.remove("visible");
      showToast("新增成功！");
      openSeries(newSeries.id, 1);
    });
  }

  function initGlobalEvents() {
    document.getElementById("brandHome").addEventListener("click", () => {
      appState.view = "lectures";
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.view = btn.getAttribute("data-nav");
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.getElementById("fontCycleBtn").addEventListener("click", () => {
      const order = ["normal", "large", "xlarge"];
      const next = order[(order.indexOf(appState.user.fontSize || "normal") + 1) % order.length];
      appState.user.fontSize = next;
      saveUserState();
      applyAppearance();
      showToast(next === "xlarge" ? "已切換為特大字體" : next === "large" ? "已切換為大字體" : "已切換為標準大字");
    });

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      appState.user.theme = appState.user.theme === "dark" ? "light" : "dark";
      saveUserState();
      applyAppearance();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeInstallModal();
        closeCustomModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyAppearance();
    initGlobalEvents();
    initGlobalPodcastEngine();
    initModalsAndPwa();
    if (window.location.protocol !== "file:") ensureYouTubeApiScript();
    renderCurrentView();
  });
})();
