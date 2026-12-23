/**
 * 法海津梁｜日常修持共修與漢傳佛教開示 — PWA 核心互動程式
 * 支援 iPhone、安卓平板與電腦，大字極簡、支援播客純聽模式與 Media Session 鎖屏控制
 */

(function () {
  "use strict";

  const STORAGE_KEY = "dharma_platform_state_v1";

  const DEFAULT_USER_STATE = {
    theme: "dark",      // 預設夜間風格（felix 2026-12-21 指定）；字體預設大字照顧年長者
    themeV2Migrated: true,
    lang: "zh-Hant",    // zh-Hant(繁體) | zh-Hans(简体) | en(English)
    fontSize: "large",  // 新使用者預設大字 20px；可再切特大 23px
    audioVolume: 100,   // 純音播客音量（0~100）
    favorites: [],
    progress: {},
    notes: {},
    customSeries: []
  };

  const appState = {
    view: "lectures",             // 預設開啟「法師講經」
    previousBrowseView: "lectures",
    practiceSubFilter: "all",
    liveTab: "upcoming", // upcoming | ended     // 'all' | 'nianfo' | 'shurangama-mantra' | 'morning-evening' | 'puja' | 'ddm-meditation' | 'zen-music'
    practiceFormat: "all",        // 'all' | 'podcast' | 'video'
    lectureSubView: "hot",        // 預設為「熱門影片」：'hot' | 'sutras' | 'masters' | 'podcasts'
    aiSubView: "ai",              // 'ai'(AI佛法釋疑) | 'apps'(精選佛法App)
    appPlatformFilter: "all",     // 'all' | 'ios' | 'android'
    masterGroupFilter: "all",     // 'all' | 'ddm' | 'fgs' | 'other'
    selectedMasterId: null,
    selectedTopicId: null,
    podcastScope: "lectures",     // 'lectures' | 'practice'
    searchQuery: "",
    libraryQuery: "",
    libraryCategory: "all",
    libraryDetailId: null,
    activeSeriesId: null,
    activeEpisode: 1,
    activeRangeStart: 1,
    playbackRate: 1,
    podcastMode: false,
    liveVideoTitle: "",
    // 全域背景純音檔播客狀態（切頁、縮小、關螢幕皆不中斷）
    audioPlayingSeriesId: null,
    audioPlayingEpisode: 1,
    audioLoopOne: false,
    sleepTimerMinutes: 0,
    sleepTimerEndAt: 0,
    // v2.0.0：108自在語 432 句不重複輪播・即時跑馬燈・直播資料
    quoteDeck: [],
    quoteIndex: 0,
    quotePaused: false,
    newsItems: [],
    newsIndex: 0,
    newsPaused: false,
    liveEvents: [],
    liveLoaded: false,
    marquees: {}, // v4.0.6 hot-page marquee state (survives re-renders)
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
      const validThemes = ["dark", "light", "nordic"];
      const validLangs = ["zh-Hant", "zh-Hans", "en"];
      const resolvedTheme = !parsed.themeV2Migrated
        ? "dark"
        : validThemes.includes(parsed.theme)
          ? parsed.theme
          : "dark";
      const resolvedLang = validLangs.includes(parsed.lang) ? parsed.lang : "zh-Hant";
      return {
        ...cloneObj(DEFAULT_USER_STATE),
        ...parsed,
        theme: resolvedTheme,
        lang: resolvedLang,
        themeV2Migrated: true,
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

  function safeHttpUrl(u) {
    const s = String(u || "").trim();
    return /^https?:\/\//i.test(s) ? s : "";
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

  // 英文介面：目錄標題／法師名／主題標語換成英文（en-data.js）
  function localizeSeries(s) {
    if (!isEn() || !window.DHARMA_EN) return s;
    const en = window.DHARMA_EN.series[s.id];
    return en ? { ...s, title: en, titleZh: s.title } : s;
  }
  function localizeMaster(m) {
    if (!isEn() || !window.DHARMA_EN || !m) return m;
    const en = window.DHARMA_EN.masters[m.id];
    return en ? { ...m, name: en.name, title: en.role, bio: "", lineage: "", monastery: "" } : m;
  }
  function localizeSutra(s) {
    if (!isEn() || !window.DHARMA_EN || !s) return s;
    const en = window.DHARMA_EN.sutras[s.id];
    return en ? { ...s, shortTitle: en.title, title: en.title, tagline: en.tagline, summary: "" } : s;
  }

  const LECTURE_DESCS = {
    "法鼓講堂特別講座：世界佛教系列": "法鼓講堂邀請各國佛教領袖與學者，分享世界佛教的多元面貌與慈悲實踐。",
    "111 心靈環保講座－跨領域探討": "法鼓山心靈環保講座，跨領域探討教育、關懷與生命議題，落實心靈環保於生活。",
    "2026「未來與希望」系列講座・佛光山惠中寺": "佛光山惠中寺年度名人講座，邀請各界專業人士分享人生智慧與未來展望。",
    "2025「未來與希望」系列講座【向前有路】・佛光山惠中寺": "佛光山惠中寺「向前有路」名人講座，各界講者分享光明在望的人生方向。",
    "人間佛教經典論壇・佛光山桃園講堂": "佛光山桃園講堂人間佛教經典論壇，以經典智慧回應現代生活的煩惱與抉擇。",
    "2024 年人間佛教系列講座・佛光山潮州講堂": "佛光山潮州講堂人間佛教系列講座，法師與居士分享佛法生活化。",
    "第 55 季法寶講座・佛光山法寶堂": "佛光山法寶堂法寶講座，法師主講人間佛教與修行生活。",
    "人間福報・看人間": "人間福報人物專訪與慧開法師生死學，名人佛緣與生死自在。",
    "永有法師《前世今生》・人間福報": "永有法師談前世今生與輪迴修行，一段未完的修行旅程。"
  };
  function lectureGroupName(g) {
    return isEn() && window.DHARMA_LECTURE_EN && window.DHARMA_LECTURE_EN.groups[g.title] ? window.DHARMA_LECTURE_EN.groups[g.title] : g.title;
  }
  function lectureTitleName(title) {
    return isEn() && window.DHARMA_LECTURE_EN && window.DHARMA_LECTURE_EN.titles[title] ? window.DHARMA_LECTURE_EN.titles[title] : title;
  }
  // 同一主題多場次整合為一個系列（如桃園論壇《圓覺經》第1-3場）
  function lectureTopics() {
    const groups = Array.isArray(window.DHARMA_LECTURES) ? window.DHARMA_LECTURES : [];
    const topics = [];
    groups.forEach((g, gi) => {
      const byBase = new Map();
      const CN = { "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9, "十": 10, "上": 1, "下": 2 };
      g.episodes.forEach((ep) => {
        let base = ep.title, session = 0, m;
        if ((m = ep.title.match(/^(.*?)（第(\d+)場）$/))) { base = m[1]; session = Number(m[2]); }
        else if ((m = ep.title.match(/^《(.+?)（([一二三四五六七八九十])）》$/))) { base = `《${m[1]}》`; session = CN[m[2]]; }
        else if ((m = ep.title.match(/^(.*?)\s*[(（]([一二三四五六七八九十上下])[)）]\s*(.*)$/)) && CN[m[2]]) { base = (m[1] + (m[3] ? ` ${m[3]}` : "")).trim(); session = CN[m[2]]; }
        if (!byBase.has(base)) byBase.set(base, []);
        byBase.get(base).push({ ...ep, session });
      });
      byBase.forEach((eps, base) => {
        eps.sort((a, b) => (a.session || 0) - (b.session || 0));
        topics.push({ group: g, groupIndex: gi, base, episodes: eps });
      });
    });
    topics.forEach((tp, i) => { tp.id = `lecture-topic-${i}`; });
    return topics;
  }
  function lectureSeriesList() {
    return lectureTopics().map((tp) => ({
      id: tp.id,
      title: (() => { const b = lectureTitleName(tp.episodes[0].title).replace(/\s*[(（](Session|Part) \d+[)）]$/, "").replace(/（第\d+場）$/, "").replace(/[(（][一二三四五六七八九十上下][)）]$/, "").trim(); return tp.episodes.length > 1 ? (isEn() ? `${b} (${tp.episodes.length} sessions)` : `${tp.base}（全${tp.episodes.length}場）`) : (isEn() ? b : tp.base); })(),
      masterId: tp.group.org === "ddm" ? "ddm-lectures" : "fgs-lectures",
      sutraId: "humanistic-lectures",
      type: "collection",
      lectureSeries: true,
      year: "系列講座",
      description: isEn() ? `${lectureGroupName(tp.group)}. Humanistic Buddhism lectures by monastics, lay practitioners and professionals.` : `${tp.group.title}。${LECTURE_DESCS[tp.group.title] || "人間佛教系列講座，法師、在家居士與各界專業人士主講。"}`,
      episodes: tp.episodes.map((ep) => ({ title: lectureTitleName(ep.title), videoId: ep.videoId, channel: lectureGroupName(tp.group) }))
    }));
  }
  function getAllSeries() {
    const pods = Array.isArray(window.DHARMA_PODCASTS) ? window.DHARMA_PODCASTS : [];
    return [...pods, ...window.DHARMA_DATA.series.filter((s) => s.sutraId !== "humanistic-lectures"), ...lectureSeriesList(), ...appState.user.customSeries].map(localizeSeries);
  }

  function getPracticeSeries() {
    return getAllSeries().filter((s) => Boolean(s.practiceGroup));
  }

  function getLectureSeries() {
    return getAllSeries().filter((s) => !s.practiceGroup);
  }

  function getMasterById(id) {
    return localizeMaster(
      window.DHARMA_DATA.masters.find((m) => m.id === id) || {
        id: "custom-master",
        name: id || L("自訂收錄", "Custom Collection"),
        title: L("漢傳佛教大德", "Chinese Buddhist Master"),
        sect: "dual",
        lineage: "",
        monastery: "",
        seal: (id || "佛法").slice(0, 2),
        bio: ""
      }
    );
  }

  function getSutraById(id) {
    return localizeSutra(
      window.DHARMA_DATA.sutras.find((s) => s.id === id) || {
        id: "treatises",
        title: L("佛法開示", "Dharma Talks"),
        shortTitle: L("佛法開示", "Dharma Talks"),
        sect: "dual"
      }
    );
  }

  function getSectBadgeHtml(sectId) {
    const map = {
      chan: { cls: "badge-chan", label: L("禪宗", "Chan") },
      pureland: { cls: "badge-pureland", label: L("淨土宗", "Pure Land") },
      dual: { cls: "badge-dual", label: L("禪淨雙修", "Chan & Pure Land") }
    };
    const item = map[sectId] || { cls: "badge-neutral", label: L("漢傳", "Chinese Buddhism") };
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
      showToast(L("已取消收藏", "Removed from favorites"));
    } else {
      appState.user.favorites.push(seriesId);
      showToast(L("已加入「★ 我的收藏」", "Added to ★ My Favorites"));
    }
    saveUserState();
    renderCurrentView(appState.view === "player");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = appState.user.lang === "zh-Hans" && window.DHARMA_I18N ? window.DHARMA_I18N.toSimplified(msg) : msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // 網站保護（遏止層級）：靜態站原始碼本就公開，此機制僅提高隨手複製整站的門檻，
  // 不影響文字選取／複製與輸入框、筆記的正常使用。
  let protectionToastAt = 0;
  function protectionToast() {
    const now = Date.now();
    if (now - protectionToastAt < 2000) return;
    protectionToastAt = now;
    showToast(L("本站內容僅供修學，歡迎複製文字分享", "For personal practice only — feel free to copy and share the text"));
  }
  function isEditableTarget(el) {
    return !!(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || "")));
  }
  function initSiteProtection() {
    // 防他人以 iframe 嵌入整站
    if (window.top !== window.self) {
      try { window.top.location.href = window.self.location.href; }
      catch (e) { document.documentElement.style.display = "none"; }
    }
    // 右鍵：有選取文字或在輸入框內時放行（保留複製），其餘攔截
    document.addEventListener("contextmenu", (e) => {
      const sel = window.getSelection ? String(window.getSelection()) : "";
      if (sel.trim() || isEditableTarget(e.target)) return;
      e.preventDefault();
      protectionToast();
    });
    // 快捷鍵：檢視原始碼／另存／開發者工具（複製、貼上、全選不受影響）
    document.addEventListener("keydown", (e) => {
      const k = (e.key || "").toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const blocked = k === "f12" || (mod && (k === "u" || k === "s")) || (mod && e.shiftKey && (k === "i" || k === "j" || k === "c"));
      if (!blocked) return;
      e.preventDefault();
      e.stopPropagation();
      protectionToast();
    }, true);
    // 禁止拖曳圖片與連結（文字拖選不受影響）
    document.addEventListener("dragstart", (e) => {
      const t = e.target;
      if (t && (t.tagName === "IMG" || (t.closest && t.closest("a")))) e.preventDefault();
    });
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

    const countLabel = isEn()
      ? series.type === "video" ? "Single video" : series.type === "channel" ? "Channel" : epCountLabel(prog.total)
      : isPod
        ? `${prog.total} 集`
        : series.type === "collection"
        ? `${prog.total} 首`
        : series.type === "playlist"
        ? `${prog.total} 集`
        : series.type === "video"
        ? "單集"
        : "頻道";

    const cta =
      series.type === "channel"
        ? L("前往頻道 →", "Visit Channel →")
        : isPod
        ? L("收聽純音 →", "Listen (Audio) →")
        : L("開始播放 →", "Watch Now →");

    const tag1 = isPod
      ? `<span class="badge badge-podcast">${L("純音・可關螢幕", "Audio · Screen-Off OK")}</span>`
      : series.level && series.level.includes("優美")
      ? `<span class="badge badge-pureland">${L("優美版本", "Melodic Version")}</span>`
      : isPractice
      ? `<span class="badge badge-neutral">${L("影音修持", "Practice Video")}</span>`
      : getSectBadgeHtml(series.sect);

    return `
      <article class="series-card ${isPod ? "is-podcast-card" : ""}" data-open-series="${escapeHtml(series.id)}" tabindex="0" role="button">
        <div class="card-top">
          <div class="card-badges">
            ${tag1}
            ${prog.doneCount > 0 ? `<span class="badge badge-done">${L("已聽", "Listened")} ${prog.doneCount}/${prog.total}</span>` : ""}
          </div>
          <button type="button" class="fav-toggle ${fav ? "active" : ""}" data-fav-id="${escapeHtml(series.id)}" aria-label="${fav ? L("取消收藏", "Remove from favorites") : L("加入收藏", "Add to favorites")}">
            ${fav ? "★" : "☆"}
          </button>
        </div>

        <h4 class="series-title">${escapeHtml(series.title)}</h4>

        <div class="card-action-row">
          <span class="series-meta">${isPractice ? escapeHtml(countLabel) : `${escapeHtml(master.name)} ・ ${escapeHtml(countLabel)}`}</span>
          <span class="card-play-pill ${isPod ? "pod-play" : ""}">${cta}</span>
        </div>
      </article>
    `;
  }

  function tr(key) {
    const lang = (appState && appState.user && appState.user.lang) || "zh-Hant";
    return window.DHARMA_I18N ? window.DHARMA_I18N.t(key, lang) : key;
  }

  // 介面雙語字串：英文介面用英文，其餘用中文（簡體由既有轉換處理主要區塊）
  function isEn() {
    return ((appState && appState.user && appState.user.lang) || "zh-Hant") === "en";
  }
  function L(zh, en) {
    if (isEn()) return en;
    const lang = (appState && appState.user && appState.user.lang) || "zh-Hant";
    if (lang === "zh-Hans" && window.DHARMA_I18N) return window.DHARMA_I18N.toSimplified(zh);
    return zh;
  }
  function epCountLabel(n) {
    return isEn() ? (n === 1 ? "1 episode" : `${n} episodes`) : `${n} 集`;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function ensureQuoteDeck() {
    const src = Array.isArray(window.SHENGYEN_108_QUOTES) ? window.SHENGYEN_108_QUOTES : [];
    if (!src.length) return null;
    if (!appState.quoteDeck.length || appState.quoteIndex >= appState.quoteDeck.length) {
      appState.quoteDeck = shuffleArray(src);
      appState.quoteIndex = 0;
    }
    return appState.quoteDeck[appState.quoteIndex];
  }

  function getCurrentEmblemSrc() {
    const theme = (appState && appState.user && appState.user.theme) || "dark";
    return theme === "dark" ? "./icons/emblem-dark.png?v=23" : "./icons/emblem-light.png?v=23";
  }

  function formatQuoteText(q) {
    if (!q) return isEn() ? { text: "With compassion, there are no enemies; with wisdom, no vexations arise.", meta: "Master Sheng Yen · 108 Adages of Wisdom" } : { text: "慈悲沒有敵人，智慧不起煩惱。", meta: "聖嚴法師《108自在語》" };
    const lang = (appState.user && appState.user.lang) || "zh-Hant";
    const volNames = ["", "第一集", "第二集", "第三集", "第四集"];
    let t = q.t;
    let m = `聖嚴法師《108自在語》${volNames[q.v] || ""}・第 ${q.n} 則（共 432 則不重複輪播）`;
    if (lang === "zh-Hans" && window.DHARMA_I18N) {
      t = window.DHARMA_I18N.toSimplified(t);
      m = window.DHARMA_I18N.toSimplified(m);
    } else if (lang === "en") {
      t = q.en || q.t;
      m = `Master Sheng Yen · 108 Adages of Wisdom (Vol. ${q.v}, #${q.n} of 432)`;
    }
    return { text: t, meta: m };
  }

  const LIVE_ORG_EN = {
    "佛光山台北道場": "Fo Guang Shan Taipei Vihara",
    "佛光山惠中寺": "Fo Guang Shan Hui Chung Temple",
    "佛光山普門寺": "Fo Guang Shan Pu Men Temple",
    "佛光山桃園講堂": "Fo Guang Shan Taoyuan Lecture Hall",
    "佛光山金光明寺": "Fo Guang Shan Jin Guang Ming Temple",
    "法鼓山台南分院": "Dharma Drum Mountain Tainan Branch",
    "法鼓山網路直播": "Dharma Drum Mountain Livestream",
    "法鼓山舊金山道場": "Dharma Drum Mountain San Francisco Center",
    "法鼓山花蓮分院": "Dharma Drum Mountain Hualien Branch",
    "法鼓山農禪寺": "Nung Chan Monastery (DDM)",
    "法鼓山齋明寺": "Chai Ming Monastery (DDM)",
    "佛光山西來寺": "Fo Guang Shan Hsi Lai Temple (Los Angeles)",
    "馬來西亞佛光文教中心": "Fo Guang Shan Malaysia (PJFGS)",
    "香港佛光道場": "Fo Guang Shan Hong Kong Vihara",
    "法鼓山安和分院": "An Ho Branch (DDM)",
    "法鼓山紫雲寺": "Tzu Yun Monastery (DDM)",
    "法鼓山寶雲寺": "Pao Yun Monastery (DDM)",
    "法鼓山新竹精舍": "Hsinchu Center (DDM)",
    "佛光山東禪寺": "Fo Guang Shan Dong Zen Temple (Malaysia)"
  };
  function liveOrgName(ev) {
    if (!isEn()) return ev.organizer || "";
    if (LIVE_ORG_EN[ev.organizer]) return LIVE_ORG_EN[ev.organizer];
    const stripped = String(ev.organizer || "").replace(/[\u3400-\u9fff]/g, "").replace(/\s+/g, " ").trim();
    return stripped || "Temple Livestream";
  }
  function cleanLiveTitle(ev) {
    let t = String((ev && ev.title) || "").trim();
    const org = String((ev && ev.organizer) || "").trim();
    if (org && t.startsWith(org)) t = t.slice(org.length).trim();
    t = t.replace(/^《(.+)》$/, "$1").trim();
    return t || String((ev && ev.title) || "");
  }
  function liveChannelLabel(ev) {
    // Hide channel when it duplicates the organizer (avoids 法鼓山・法鼓山)
    let ch = String((ev && ev.channel) || "").replace(/\s*\(@[^)]*\)\s*/g, "").trim();
    const org = String((ev && ev.organizer) || "").trim();
    if (!ch || ch === org || org.includes(ch) || ch.includes(org)) return "";
    return ch;
  }
  function liveTitleName(ev) {
    if (isEn() && ev.titleEn) return ev.titleEn;
    if (!isEn()) return ev.title || "";
    let s = String(ev.title || "");
    const terms = [
      ["彌陀佛七法會", "Amitabha Buddha Recitation Retreat"],
      ["彌陀佛七", "Amitabha Buddha Recitation Retreat"],
      ["大悲懺法會", "Great Compassion Repentance Ceremony"],
      ["慈悲三昧水懺法會", "Compassion Samadhi Water Repentance Ceremony"],
      ["水陸法會", "Water and Land Dharma Assembly"],
      ["八關齋戒佛學講座", "Eight Precepts Retreat Dharma Talk"],
      ["人間佛教經典論壇", "Humanistic Buddhism Classics Forum"],
      ["未來與希望", "Future and Hope"],
      ["和諧共生", "Harmonious Coexistence"],
      ["系列講座", "Lecture Series"],
      ["直播系列播放清單", "livestream playlist"],
      ["法會直播", "Ceremony Livestream"],
      ["法會", "Ceremony"],
      ["講座", "Lecture"],
      ["開示", "Dharma Talk"],
      ["上午香別", "Morning Session"],
      ["下午香別", "Afternoon Session"],
      ["晚課香", "Evening Session"],
      ["上午香", "Morning Session"],
      ["下午香", "Afternoon Session"],
      ["馬來西亞佛光文教中心", "Fo Guang Shan Malaysia (PJFGS)"],
      ["马来西亚佛光文教中心", "Fo Guang Shan Malaysia (PJFGS)"],
      ["禪淨共修", "Chan & Pure Land Group Practice"],
      ["三時繫念", "Three Periods of Amitabha Recitation"],
      ["線上共修", "Online Group Practice"],
      ["彌陀法會", "Amitabha Dharma Service"],
      ["金剛寶懺", "Diamond Repentance Ceremony"],
      ["念佛共修", "Buddha Recitation Group Practice"],
      ["地藏法會", "Ksitigarbha Dharma Service"],
      ["金剛經共修", "Diamond Sutra Group Practice"],
      ["華嚴經共修", "Avatamsaka Sutra Group Practice"],
      ["三昧水懺法會", "Samadhi Water Repentance Ceremony"],
      ["佛陀成道紀念日法會", "Buddha's Enlightenment Day Ceremony"],
      ["香港佛光道場", "Fo Guang Shan Hong Kong Vihara"],
      ["西來寺", "Hsi Lai Temple"],
      ["佛光山金光明寺", "Jin Guang Ming Temple"],
      ["佛光山桃園講堂", "Taoyuan Lecture Hall"],
      ["佛光山惠中寺", "Hui Chung Temple"],
      ["法鼓山台南分院", "DDM Tainan Branch"],
      ["法鼓山", "Dharma Drum Mountain"],
      ["佛光山", "Fo Guang Shan"],
      ["台北道場", "Taipei Vihara"],
      ["主講人：", "Speaker: "],
      ["主講", "by "],
      ["法師", "Ven. "],
      ["年", "/"], ["月", "/"], ["日", ""]
    ];
    terms.forEach(([zh, en]) => { s = s.split(zh).join(" " + en + " "); });
    const cleaned = s
      .replace(/[【】《》〈〉「」]/g, " ")
      .replace(/：/g, ": ").replace(/（/g, " (").replace(/）/g, ") ")
      .replace(/｜/g, " | ").replace(/・/g, " · ").replace(/～/g, " — ")
      .replace(/[\u3400-\u9fff]/g, " ")
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/\s+/g, " ").replace(/\s+([:,.|)])/g, "$1")
      .replace(/^[\s:,.|()\-—·]+|[\s:,.|()\-—·]+$/g, "").trim();
    return cleaned || "Livestream";
  }
  function liveTimeText(ev, includeEnd = true) {
    const fallback = formatLiveTime(ev.startTime) + (includeEnd && ev.endTime ? ` – ${formatLiveTime(ev.endTime).slice(-5)}` : "");
    if (!isEn()) return ev.timeLabel || fallback;
    if (ev.timeLabelEn) return ev.timeLabelEn;
    // 未來場次若只有中文 timeLabel，英文模式改用格式化時間，絕不回退中文備註。
    if (ev.timeLabel && !/[\u3400-\u9fff]/.test(ev.timeLabel)) return ev.timeLabel;
    return fallback;
  }

  // 當天直播公告：直播中或今天稍後開始的場次，置頂於佈告欄
  function getTodayLiveAnnouncements() {
    const now = new Date();
    const sameDay = (d) => d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
    return (appState.liveEvents || [])
      .filter((ev) => {
        const status = liveEventStatus(ev, now);
        if (status === "live") return true;
        return status === "upcoming" && sameDay(new Date(ev.startTime));
      })
      .sort((a, b) => {
        const rank = (ev) => (liveEventStatus(ev, now) === "live" ? 0 : 1);
        const isDdmAnn = (ev) => ((ev.organizer || "").includes("法鼓山") ? 1 : 0);
        return (rank(a) - rank(b)) || (new Date(a.startTime) - new Date(b.startTime)) || (isDdmAnn(b) - isDdmAnn(a));
      })
      .map((ev) => {
        const status = liveEventStatus(ev, now);
        const hhmm = formatLiveTime(ev.startTime).slice(-5);
        return {
          tag: status === "live" ? L("LIVE 直播中", "LIVE NOW") : L("今日直播", "Today's Live"),
          type: "live",
          text: status === "live"
            ? L(`🔴 正在直播：${ev.organizer || ""}《${cleanLiveTitle(ev)}》點此進入直播共修`, `🔴 Live now: ${liveOrgName(ev)} — ${liveTitleName(ev)} · Tap to join`)
            : L(`📺 今日 ${hhmm} 直播：${ev.organizer || ""}《${cleanLiveTitle(ev)}》點此查看`, `📺 Today ${hhmm} live: ${liveOrgName(ev)} — ${liveTitleName(ev)} · Tap to view`),
          targetView: "live",
          targetLiveId: ev.id
        };
      });
  }

  // 有場次正在直播時，導覽「直播共修」旁顯示動態 LIVE 標示
  function updateLiveNowBadges() {
    const now = new Date();
    const anyLive = (appState.liveEvents || []).some((ev) => liveEventStatus(ev, now) === "live");
    document.querySelectorAll("[data-live-now-badge]").forEach((el) => { el.hidden = !anyLive; });
  }

  function getVisibleNewsItems() {
    const items = appState.newsItems.length
      ? appState.newsItems.map((it) => {
          if (!isEn()) return it;
          const tagFallback = { notice: "Update", new: "New", live: "Live", ai: "App" }[it.type] || "News";
          return { ...it, tag: it.tagEn || tagFallback, text: it.textEn || "New announcement — tap to view" };
        })
      : [
          {
            tag: L("公告", "Notice"),
            type: "notice",
            text: L("「法海講經閣」新版上線！108 自在語輪播、熱門榜、直播共修大廳、AI 佛法釋疑與精選佛法 App", "Dharma Ocean Lecture Hall — 108 Adages, Top Lectures, Live Practice Hall, AI Dharma Q&A and curated Buddhist apps"),
            targetView: "lectures"
          },
          {
            tag: L("直播", "Live"),
            type: "live",
            text: L("法鼓山・佛光山官方線上共修與法會直播排程已上線，點進「直播共修」可設 🔔 小鈴鐺提醒", "Official live practice & ceremony streams from Dharma Drum Mountain and Fo Guang Shan — open Live Practice to set a 🔔 reminder"),
            targetView: "live"
          },
          {
            tag: "App",
            type: "ai",
            text: L("全新「精選佛法 App」專區上線：收錄法鼓全集、禪門日課、佛光山金剛經講話與星雲文集，一鍵直達商店下載", "Curated Buddhist apps: Master Sheng Yen Complete Works, Daily Chan Practice, Diamond Sutra and Master Hsing Yun Complete Works"),
            targetView: "ai",
            targetAiSub: "apps"
          }
        ];
    const lang = (appState.user && appState.user.lang) || "zh-Hant";
    const out = getTodayLiveAnnouncements().slice(0, 2); // 直播公告最多 2 則，其餘留給最新訊息
    const count = Math.min(3 - out.length, items.length);
    for (let i = 0; i < count; i++) {
      const raw = items[(appState.newsIndex + i) % items.length];
      if (lang === "zh-Hans" && window.DHARMA_I18N) {
        out.push({ ...raw, tag: window.DHARMA_I18N.toSimplified(raw.tag), text: window.DHARMA_I18N.toSimplified(raw.text) });
      } else {
        out.push(raw);
      }
    }
    return out;
  }

  function renderNewsBoardRows() {
    return getVisibleNewsItems()
      .map(
        (n, idx) => `
        <button type="button" class="news-row" data-news-idx="${idx}">
          <span class="news-ticker-badge type-${escapeHtml(n.type || "notice")}">${escapeHtml(n.tag || L("最新", "News"))}</span>
          <span class="news-row-text">${escapeHtml(n.text || "")}</span>
        </button>`
      )
      .join("");
  }

  function renderModernHero() {
    const all = getAllSeries();
    const isEn = (appState.user.lang || "zh-Hant") === "en";
    const curQ = formatQuoteText(ensureQuoteDeck());

    let latest = null;
    let latestTime = 0;
    for (const s of all) {
      const p = appState.user.progress[s.id];
      if (p && p.lastWatchedAt > latestTime) {
        latestTime = p.lastWatchedAt;
        latest = s;
      }
    }

    const r = 21;
    const circ = 2 * Math.PI * r;
    let resumeHtml = "";
    if (latest) {
      const prog = getSeriesProgress(latest);
      const pct = Math.max(4, Math.min(100, prog.percent || Math.round((prog.lastEpisode / Math.max(1, latest.episodeCount || 1)) * 100)));
      const offset = circ * (1 - pct / 100);
      const epMeta = isEn
        ? `Ep ${prog.lastEpisode} / ${latest.episodeCount || 1}`
        : `第 ${prog.lastEpisode} 集・共 ${latest.episodeCount || 1} 集`;
      resumeHtml = `
        <div class="hero-resume-card">
          <div class="hero-ring-wrap" aria-hidden="true">
            <svg class="hero-ring-svg" viewBox="0 0 52 52">
              <circle class="hero-ring-bg" cx="26" cy="26" r="${r}"></circle>
              <circle class="hero-ring-fg" cx="26" cy="26" r="${r}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
            </svg>
            <span class="hero-ring-pct">${pct}%</span>
          </div>
          <div class="hero-resume-meta">
            <div class="hero-resume-label">${escapeHtml(tr("resumeLabel"))}</div>
            <div class="hero-resume-title">${escapeHtml(latest.title)}</div>
            <div class="hero-resume-ep">${escapeHtml(epMeta)}</div>
          </div>
          <button type="button" class="btn-primary" style="min-height:42px;padding:8px 16px;flex-shrink:0;" data-open-series="${escapeHtml(latest.id)}" data-open-ep="${prog.lastEpisode}">
            ${escapeHtml(tr("btnContinue"))}
          </button>
        </div>
      `;
    } else {
      const featuredPod = all.find((s) => s.id === "pod-shengyen-diamond") || all[0];
      const podMeta = isEn
        ? `${tr("featuredPodSub")} · ${featuredPod ? featuredPod.episodeCount || 1 : 1} eps`
        : `${tr("featuredPodSub")}・共 ${featuredPod ? featuredPod.episodeCount || 1 : 1} 集`;
      resumeHtml = featuredPod
        ? `
        <div class="hero-resume-card">
          <div class="hero-ring-wrap" aria-hidden="true">
            <svg class="hero-ring-svg" viewBox="0 0 52 52">
              <circle class="hero-ring-bg" cx="26" cy="26" r="${r}"></circle>
              <circle class="hero-ring-fg" cx="26" cy="26" r="${r}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${(circ * 0.72).toFixed(1)}"></circle>
            </svg>
            <span class="hero-ring-pct">▶</span>
          </div>
          <div class="hero-resume-meta">
            <div class="hero-resume-label">${escapeHtml(tr("featuredPodLabel"))}</div>
            <div class="hero-resume-title">${escapeHtml(featuredPod.title)}</div>
            <div class="hero-resume-ep">${escapeHtml(podMeta)}</div>
          </div>
          <button type="button" class="btn-primary" style="min-height:42px;padding:8px 16px;flex-shrink:0;" data-open-series="${escapeHtml(featuredPod.id)}" data-open-ep="1">
            ${escapeHtml(tr("btnListenNow"))}
          </button>
        </div>
      `
        : "";
    }

    const lectureGuide = [
      { sub: "hot", badge: "熱", label: L("熱門影片", "Popular"), desc: L("精選開示與點閱榜", "Featured & most watched") },
      { sub: "series-lectures", badge: "講", label: L("系列講座", "Lecture Series"), desc: L("人間佛教生活講座", "Humanistic Buddhism talks") },
      { sub: "sutras", badge: "經", label: L("依主題", "By Topic"), desc: L("依經論主題找講經", "Browse by sutra topic") },
      { sub: "masters", badge: "師", label: L("依法師", "By Teacher"), desc: L("依法師名錄找系列", "Browse by teacher") },
      { sub: "podcasts", badge: "音", label: L("純音播客", "Audio Podcasts"), desc: L("關螢幕背景收聽", "Listen with screen off") },
      { sub: "sutras", topic: "featured-talks", badge: "選", label: L("精選開示", "Featured Talks"), desc: L("高點擊單篇開示", "Most-watched single talks") }
    ];

    return `
      <section class="modern-hero" aria-label="${L("法海講經閣導覽總覽", "Dharma Ocean Lecture Hall overview")}">
        <div class="hero-brand-row">
          <img src="${getCurrentEmblemSrc()}" alt="${L("法海講經閣專屬識別徽章", "Dharma Ocean Lecture Hall emblem")}" class="hero-brand-emblem" width="76" height="76" />
          <div class="hero-brand-copy">
            <span class="hero-eyebrow">${escapeHtml(tr("heroEyebrow"))}</span>
            <span class="hero-slogan">${L("法海無邊，一閣傳燈。聞法、閱藏、思惟、實修。", "Boundless Dharma Sea, one lantern pavilion — listen, read, reflect, practice.")}</span>
            <span class="quote-108-label">${L("聖嚴法師108自在語", "Master Sheng Yen's 108 Adages of Wisdom")}</span>
            <div id="quote108Stage" class="quote-108-stage" title="${L("每 20 秒自動不重複輪播，點擊換下一句，滑鼠移入暫停", "New adage every 20 seconds · Click for next · Hover to pause")}">
              <h2 id="quote108Text" class="quote-108-text">「${escapeHtml(curQ.text)}」</h2>
            </div>
          </div>
        </div>
        <div class="hero-main-col">
          <div id="newsBoard" class="news-board" aria-label="${L("最新動態公告", "Latest announcements")}">
            ${renderNewsBoardRows()}
          </div>

          ${resumeHtml}
        </div>
        <div class="hero-dial-panel">
          <div class="hero-dial-head">
            <span>${L("講經導覽", "Lecture Guide")}</span>
          </div>
          <div class="hero-quick-grid">
            ${lectureGuide
              .map(
                (q) => `
              <button type="button" class="hero-quick-pill" data-hero-lecture="${q.sub}" ${q.topic ? `data-hero-topic="${q.topic}"` : ""}>
                <span class="hero-quick-badge">${q.badge}</span>
                <span class="hero-quick-label">${escapeHtml(q.label)}</span>
                <span class="hero-quick-desc">${escapeHtml(q.desc)}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     主視圖 1：日常修持共修（宋版題印美學・支援純音關螢幕與優美影音）
     ======================================================================== */
  /* v4.0.6 共用跑馬燈：右進左出 0.9s、無縫循環、暫停（hover/觸碰/鍵盤焦點）、
     上一項/下一項大按鈕、進度條與計數。狀態存 appState，重渲染不遺失。 */
  function marqueeDwell(id, idx) {
    if (id === "featured") return idx === 0 ? 30000 : 10000;
    return 6000;
  }
  function marqueeState(id, count) {
    if (!appState.marquees[id]) {
      appState.marquees[id] = { idx: 0, count: count, deadline: Date.now() + marqueeDwell(id, 0), remaining: marqueeDwell(id, 0), reasons: {}, jumping: false };
    }
    const st = appState.marquees[id];
    st.count = count;
    if (st.idx >= count) st.idx = 0;
    return st;
  }
  function renderMarquee(id, slides, label, opts) {
    if (!slides.length) return "";
    const st = marqueeState(id, slides.length);
    const o = opts || {};
    st.countText = o.countText || null;
    const prevLabel = o.prevLabel || L("上一項", "Prev");
    const nextLabel = o.nextLabel || L("下一項", "Next");
    const countNow = st.countText ? st.countText(((st.idx % slides.length) + slides.length) % slides.length, slides.length) : `${st.idx + 1} / ${slides.length}`;
    const wrap = (html, clone) => `<div class="marquee-slide${clone ? " marquee-clone" : ""}"${clone ? ' aria-hidden="true"' : ""}>${html}</div>`;
    const track = wrap(slides[slides.length - 1], true) + slides.map((h) => wrap(h, false)).join("") + wrap(slides[0], true);
    return `
      <div class="marquee" data-marquee="${id}" role="region" aria-roledescription="carousel" aria-label="${escapeHtml(label)}" tabindex="0">
        <div class="marquee-viewport"><div class="marquee-track" style="transform:translateX(-${(st.idx + 1) * 100}%);">${track}</div></div>
        <div class="marquee-controls">
          <button type="button" class="marquee-btn" data-marquee-prev="${id}" aria-label="${escapeHtml(prevLabel)}">‹ ${escapeHtml(prevLabel)}</button>
          <span class="marquee-count" data-marquee-count="${id}">${escapeHtml(countNow)}</span>
          <div class="marquee-bar" aria-hidden="true"><i data-marquee-bar="${id}"></i></div>
          <button type="button" class="marquee-btn" data-marquee-next="${id}" aria-label="${escapeHtml(nextLabel)}">${escapeHtml(nextLabel)} ›</button>
        </div>
      </div>`;
  }
  function marqueeEl(id) { return document.querySelector(`[data-marquee="${id}"]`); }
  function marqueePaint(id, animate) {
    const root = marqueeEl(id);
    const st = appState.marquees[id];
    if (!root || !st) return;
    const track = root.querySelector(".marquee-track");
    if (track) {
      track.style.transition = animate ? "" : "none";
      track.style.transform = `translateX(-${(st.idx + 1) * 100}%)`;
      if (!animate) { void track.offsetWidth; track.style.transition = ""; }
    }
    const countEl = root.querySelector(`[data-marquee-count="${id}"]`);
    if (countEl) {
      const cur = ((st.idx % st.count) + st.count) % st.count;
      countEl.textContent = st.countText ? st.countText(cur, st.count) : `${cur + 1} / ${st.count}`;
    }
  }
  function marqueeGo(id, dir) {
    const st = appState.marquees[id];
    if (!st || st.count < 2 || st.jumping) return;
    st.idx += dir;
    marqueePaint(id, true);
    st.deadline = Date.now() + marqueeDwell(id, ((st.idx % st.count) + st.count) % st.count);
    st.remaining = marqueeDwell(id, ((st.idx % st.count) + st.count) % st.count);
    if (st.idx >= st.count || st.idx < 0) {
      st.jumping = true;
      setTimeout(() => {
        st.idx = ((st.idx % st.count) + st.count) % st.count;
        st.jumping = false;
        marqueePaint(id, false);
      }, 930);
    }
  }
  function marqueePause(id, reason, on) {
    const st = appState.marquees[id];
    if (!st) return;
    if (on) {
      if (!Object.keys(st.reasons).length) st.remaining = Math.max(0, st.deadline - Date.now());
      st.reasons[reason] = true;
    } else {
      delete st.reasons[reason];
      if (!Object.keys(st.reasons).length) st.deadline = Date.now() + st.remaining;
    }
  }
  function bindMarquees(root) {
    root.querySelectorAll("[data-marquee]").forEach((el) => {
      const id = el.getAttribute("data-marquee");
      el.addEventListener("mouseenter", () => marqueePause(id, "hover", true));
      el.addEventListener("mouseleave", () => marqueePause(id, "hover", false));
      el.addEventListener("focusin", () => marqueePause(id, "focus", true));
      el.addEventListener("focusout", () => marqueePause(id, "focus", false));
      el.addEventListener("pointerdown", () => marqueePause(id, "pointer", true));
      ["pointerup", "pointercancel", "pointerleave"].forEach((ev) =>
        el.addEventListener(ev, () => setTimeout(() => marqueePause(id, "pointer", false), 600)));
      el.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); marqueeGo(id, -1); }
        if (e.key === "ArrowRight") { e.preventDefault(); marqueeGo(id, 1); }
      });
    });
    root.querySelectorAll("[data-marquee-prev]").forEach((btn) =>
      btn.addEventListener("click", (e) => { e.stopPropagation(); marqueeGo(btn.getAttribute("data-marquee-prev"), -1); }));
    root.querySelectorAll("[data-marquee-next]").forEach((btn) =>
      btn.addEventListener("click", (e) => { e.stopPropagation(); marqueeGo(btn.getAttribute("data-marquee-next"), 1); }));
  }
  setInterval(() => {
    if (document.hidden) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-marquee]").forEach((el) => {
      const id = el.getAttribute("data-marquee");
      const st = appState.marquees[id];
      if (!st || st.count < 2) return;
      const dwell = marqueeDwell(id, ((st.idx % st.count) + st.count) % st.count);
      const bar = el.querySelector(`[data-marquee-bar="${id}"]`);
      if (Object.keys(st.reasons).length) {
        if (bar) bar.style.width = `${Math.min(100, Math.max(0, (1 - st.remaining / dwell) * 100))}%`;
        return;
      }
      const remain = st.deadline - Date.now();
      if (bar) bar.style.width = `${Math.min(100, Math.max(0, (1 - remain / dwell) * 100))}%`;
      if (!reduced && remain <= 0) marqueeGo(id, 1);
    });
  }, 250);

  function renderHomeView() {
    const groups = window.DHARMA_DATA.practiceGroups || [];
    const allPractice = getPracticeSeries().filter((s) => {
      if (appState.practiceFormat === "podcast") return s.type === "podcast";
      if (appState.practiceFormat === "video") return s.type !== "podcast";
      return true;
    });

    const tiles = [
      { id: "all", seal: "全", title: L("全部", "All") },
      { id: "nianfo", seal: "念", title: tr("tileNianfo") },
      { id: "morning-evening", seal: "課", title: tr("tileMorning") },
      { id: "shurangama-mantra", seal: "咒", title: tr("tileMantra") },
      { id: "puja", seal: "懺", title: tr("tilePuja") },
      { id: "ddm-meditation", seal: "禪", title: tr("tileMeditation") },
      { id: "zen-music", seal: "樂", title: tr("tileMusic") }
    ];

    const groupOrder = ["nianfo", "morning-evening", "shurangama-mantra", "puja", "ddm-meditation", "zen-music"];
    const orderedGroups = [...groups].sort((a, b) => groupOrder.indexOf(a.id) - groupOrder.indexOf(b.id));
    const selectedGroups =
      appState.practiceSubFilter === "all"
        ? orderedGroups
        : orderedGroups.filter((g) => g.id === appState.practiceSubFilter);

    const groupsHtml = selectedGroups
      .map((g) => {
        const orgRank = (s) => ({ ddm: 0, fgs: 1, other: 2 })[s.practiceOrg || (s.masterId === "ddm-sangha" ? "ddm" : s.masterId === "fgs-chant" ? "fgs" : "other")] ?? 2;
        const items = allPractice.filter((s) => s.practiceGroup === g.id)
          .sort((a, b) =>
            (["nianfo","morning-evening","shurangama-mantra","puja"].includes(g.id) ? orgRank(a) - orgRank(b) : 0) ||
            (a.practiceStyle === "melodic" ? 1 : 0) - (b.practiceStyle === "melodic" ? 1 : 0) ||
            (a.practiceOrder || 99) - (b.practiceOrder || 99));
        if (items.length === 0) return "";
        const meta = tiles.find((t) => t.id === g.id);
        return `
          <section class="group-block" id="practice-${escapeHtml(g.id)}">
            <div class="group-block-head">
              <h3>
                <span class="chapter-seal" style="width:32px;height:32px;font-size:0.88rem;">${meta ? meta.seal : "修"}</span>
                ${escapeHtml(meta ? meta.title : g.title)}
              </h3>
              <span class="series-meta">${isEn() ? `${items.length} series` : `共 ${items.length} 組`}</span>
            </div>
            ${g.subtitle && !isEn() ? `<p class="series-meta" style="margin:0 0 10px;">${escapeHtml(g.subtitle)}</p>` : ""}
            ${["nianfo", "morning-evening", "shurangama-mantra", "puja"].includes(g.id)
              ? [["ddm", L("法鼓山", "Dharma Drum Mountain")], ["fgs", L("佛光山", "Fo Guang Shan")], ["other", L("其他", "Others")]]
                  .map(([org, label]) => {
                    const sub = items.filter((s) => (s.practiceOrg || (s.masterId === "ddm-sangha" ? "ddm" : s.masterId === "fgs-chant" ? "fgs" : "other")) === org);
                    if (!sub.length) return "";
                    return `<div class="practice-org-head"><h4>${label}</h4><span class="series-meta">${sub.length} ${L("組", "series")}</span></div>
                    <div class="cards-grid">${sub.map(renderSimpleCard).join("")}</div>`;
                  }).join("")
              : `<div class="cards-grid">${items.map(renderSimpleCard).join("")}</div>`}
          </section>
        `;
      })
      .join("");

    return `
      <div class="section-bar">
        <h3>${escapeHtml(tr("practiceTitle"))}</h3>
        ${appState.practiceSubFilter !== "all" ? `<button type="button" class="btn-secondary" id="showAllPracticeBtn" style="min-height:38px;padding:6px 14px;">${escapeHtml(tr("btnShowAll"))}</button>` : ""}
      </div>

      <div class="mode-tabs-3" role="tablist" aria-label="${L("修持格式切換", "Practice format")}">
        <button type="button" class="mode-tab-btn ${appState.practiceFormat === "all" ? "active" : ""}" data-practice-format="all">${escapeHtml(tr("fmtAll"))}</button>
        <button type="button" class="mode-tab-btn mode-tab-pod ${appState.practiceFormat === "podcast" ? "active" : ""}" data-practice-format="podcast">${escapeHtml(tr("fmtPodcast"))}</button>
        <button type="button" class="mode-tab-btn ${appState.practiceFormat === "video" ? "active" : ""}" data-practice-format="video">${escapeHtml(tr("fmtVideo"))}</button>
      </div>

      <div class="practice-tiles-compact" aria-label="${L("日常修持六大分類", "Six daily practice categories")}">
        ${tiles
          .map(
            (t) => `
          <button type="button" class="practice-tile-simple ${appState.practiceSubFilter === t.id ? "active-tile" : ""}" data-practice-tile="${t.id}">
            <span class="chapter-seal">${t.seal}</span>
            <strong>${t.title}</strong>
          </button>`
          )
          .join("")}
      </div>

      ${groupsHtml || `<div class="empty-state"><p>${L("此分類尚無項目", "Nothing in this category yet")}</p></div>`}
    `;
  }

  /* ========================================================================
     主視圖 2：法師講經（預設「依主題」・兩層宋版書目導覽）
     ======================================================================== */
  function getMasterGroupKey(master) {
    if (master.group === "ddm") return "ddm";
    if (master.group === "fgs") return "fgs";
    return "other";
  }

  function renderLecturesView() {
    const allLectures = getLectureSeries();
    const videoLectures = allLectures.filter((s) => s.type !== "podcast");
    const q = appState.searchQuery.trim().toLowerCase();

    const topHeader = `
      ${renderModernHero()}

      <div class="mode-tabs-4" role="tablist" aria-label="${L("講經分類方式", "Lecture browsing")}">
        <button type="button" class="mode-tab-btn ${appState.lectureSubView === "hot" ? "active" : ""}" data-lecture-sub="hot">${escapeHtml(tr("tabHot"))}</button>
        <button type="button" class="mode-tab-btn ${appState.lectureSubView === "series-lectures" ? "active" : ""}" data-lecture-sub="series-lectures">${L("系列講座", "Lecture Series")}</button>
        <button type="button" class="mode-tab-btn ${appState.lectureSubView === "sutras" ? "active" : ""}" data-lecture-sub="sutras">${escapeHtml(tr("tabSutras"))}</button>
        <button type="button" class="mode-tab-btn ${appState.lectureSubView === "masters" ? "active" : ""}" data-lecture-sub="masters">${escapeHtml(tr("tabMasters"))}</button>
        <button type="button" class="mode-tab-btn mode-tab-pod ${appState.lectureSubView === "podcasts" ? "active" : ""}" data-lecture-sub="podcasts">${escapeHtml(tr("tabPodcasts"))}</button>
      </div>

      <div class="simple-search-row">
        <input
          type="search"
          id="lectureSearchInput"
          class="simple-search-input"
          value="${escapeHtml(appState.searchQuery)}"
          placeholder="${escapeHtml(tr("searchPlaceholder"))}"
          aria-label="${escapeHtml(tr("searchPlaceholder"))}"
        />
        ${appState.searchQuery ? `<button type="button" class="btn-secondary" id="clearLectureSearchBtn">${escapeHtml(tr("btnClear"))}</button>` : ""}
      </div>
    `;

    // 關鍵字即時檢索（依目前分頁嚴格區分影音與純音播客）
    if (q) {
      const searchPool =
        appState.lectureSubView === "podcasts"
          ? getAllSeries().filter((s) => s.type === "podcast")
          : getAllSeries().filter((s) => s.type !== "podcast");
      const matched = searchPool.filter((series) => {
        const master = getMasterById(series.masterId);
        const sutra = getSutraById(series.sutraId);
        const hay = [series.title, master.name, sutra.title, sutra.shortTitle, series.year].join(" ").toLowerCase();
        return hay.includes(q);
      });
      if (matched.length === 0) {
        return `${topHeader}<div class="empty-state"><p>${isEn() ? `No results for “${escapeHtml(appState.searchQuery)}”` : `找不到「${escapeHtml(appState.searchQuery)}」相關內容`}</p><button type="button" class="btn-secondary" id="clearLectureSearchBtn2">${L("清除搜尋", "Clear Search")}</button></div>`;
      }
      return `
        ${topHeader}
        <div class="drill-header">
          <h3>${isEn() ? `Search Results (${matched.length})` : `檢索結果（共 ${matched.length} 部）`}</h3>
        </div>
        <div class="cards-grid">${matched.map(renderSimpleCard).join("")}</div>
      `;
    }

    // 分頁：系列講座・人間佛教（同主題多場整合，法鼓山在前、佛光山在後）
    if (appState.lectureSubView === "series-lectures") {
      const groups = Array.isArray(window.DHARMA_LECTURES) ? window.DHARMA_LECTURES : [];
      const topics = lectureTopics();
      const renderGroup = (g) => {
        const list = topics.filter((tp) => tp.group === g);
        return `
        <section class="group-block">
          <div class="group-block-head"><h3>${escapeHtml(lectureGroupName(g))}</h3><span class="series-meta">${list.length} ${L("主題", "topics")}・${g.episodes.length} ${L("講", "talks")}</span></div>
          <div class="lecture-tiles">
            ${list.map((tp) => `
              <button type="button" class="lecture-tile" data-open-series="${tp.id}" data-open-ep="1">
                <span class="lecture-tile-title">${escapeHtml(isEn() ? lectureTitleName(tp.episodes[0].title).replace(/\s*[(（](Session|Part) \d+[)）]$/, "") : tp.base)}${tp.episodes.length > 1 ? (isEn() ? ` (${tp.episodes.length} sessions)` : `（全${tp.episodes.length}場）`) : ""}</span>
                <span class="lecture-tile-play">▶ ${tp.episodes.length > 1 ? L(`觀看・集數切換 ${tp.episodes.length} 場`, `Watch・${tp.episodes.length} sessions`) : L("觀看", "Watch")}</span>
              </button>`).join("")}
          </div>
        </section>`;
      };
      return `${topHeader}
        <div class="podcast-banner-box">${L("人間佛教生活講座：主講者含法師、在家居士與各界專業人士，不是生硬講經，輕鬆聽、生活用。同一主題多場次已整合，點進去可切換集數。", "Humanistic Buddhism lectures. Multi-session topics are grouped — tap to watch and switch sessions.")}</div>
        ${groups.filter((g) => g.org === "ddm").map(renderGroup).join("")}
        ${groups.filter((g) => g.org !== "ddm").map(renderGroup).join("")}`;
    }

    // 分頁 0：熱門影片（點閱榜分頁跑馬燈：一次 6 格，依名次 1–6、7–12…輪播）
    if (appState.lectureSubView === "hot") {
      const hotList = Array.isArray(window.DHARMA_HOT_TOP12) ? window.DHARMA_HOT_TOP12 : [];
      const hotCardList = hotList
        .map((entry, idx) => {
          const series = videoLectures.find((s) => s.id === entry.id);
          if (!series) return "";
          const master = getMasterById(series.masterId);
          const sutra = getSutraById(series.sutraId);
          const prog = getSeriesProgress(series);
          const fav = isFavorite(series.id);
          return `
            <article class="simple-card" data-open-series="${escapeHtml(series.id)}">
              <div class="simple-card-top">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="hot-rank-badge">TOP ${idx + 1}</span>
                </div>
                <button type="button" class="fav-heart-btn ${fav ? "is-fav" : ""}" data-fav-id="${escapeHtml(series.id)}" aria-label="${L(L("收藏", "Favorite"), "Favorite")}">
                  ${fav ? "★" : "☆"}
                </button>
              </div>
              <h4 class="series-title">${escapeHtml(series.title)}</h4>
              <div class="card-action-row">
                <span class="series-meta">${escapeHtml(master.name)} ・ ${escapeHtml(isEn() && window.DHARMA_I18N && window.DHARMA_I18N.TOPIC_EN[sutra.id] ? window.DHARMA_I18N.TOPIC_EN[sutra.id] : (sutra.tagline || sutra.shortTitle))} ・ ${epCountLabel(prog.total)}</span>
                <span class="card-play-pill">${L("立即觀看", "Watch Now")}</span>
              </div>
            </article>
          `;
        })
        .filter(Boolean);
      const hotTotal = hotCardList.length;
      const hotSlides = [];
      for (let i = 0; i < hotCardList.length; i += 6) {
        hotSlides.push(`<div class="cards-grid hot-marquee-grid">${hotCardList.slice(i, i + 6).join("")}</div>`);
      }

      const nowHot = new Date();
      const isDdmHot = (ev) => ((ev.organizer || "").includes("法鼓山") ? 1 : 0);
      const liveNowList = (appState.liveEvents || [])
        .filter((ev) => liveEventStatus(ev, nowHot) === "live")
        .sort((a, b) => (new Date(a.startTime) - new Date(b.startTime)) || (isDdmHot(b) - isDdmHot(a)));
      const endedRecent = (appState.liveEvents || [])
        .filter((ev) => liveEventStatus(ev, nowHot) === "ended")
        .sort((a, b) => (new Date(b.startTime) - new Date(a.startTime)) || (isDdmHot(b) - isDdmHot(a)))
        .slice(0, 10);
      const livePinCards = liveNowList
        .map((ev) => `
            <article class="simple-card hot-live-pin" data-open-live="${escapeHtml(ev.id)}" style="cursor:pointer;">
              <div class="simple-card-top">
                <span class="live-now-badge"><span class="live-now-dot"></span>${L("LIVE 直播中", "LIVE NOW")}</span>
              </div>
              <h4 class="series-title">${escapeHtml(liveTitleName(ev))}</h4>
              <div class="card-action-row">
                <span class="series-meta">${escapeHtml(liveOrgName(ev))} · ${escapeHtml(liveTimeText(ev, false))}</span>
                <span class="card-play-pill">${L("進入直播", "Join Live")}</span>
              </div>
            </article>`)
        .join("");
      // 精選開示跑馬燈（妙淨固定第一 30 秒，其後法鼓山→佛光山→其他每支 10 秒）
      const featuredSlides = (() => {
        const ddmMasters = ["shengyen","chi-chern","guo-yuan","guo-ru","guo-xing","guo-hui","guo-che","guo-jing","hui-min","chang-qi","chang-kuan","ddm-sangha","jian-hui","guo-kai","chang-hu"];
        const fgsMasters = ["hsing-yun","hui-dun","hui-zhao","yong-ben","hui-kai","jue-pei","miao-guang","hui-kuan","yong-dong","hui-jing","fgs-chant"];
        const orgRank = (s) => ddmMasters.includes(s.masterId) ? 0 : fgsMasters.includes(s.masterId) ? 1 : 2;
        return videoLectures.filter((s) => s.sutraId === "featured-talks")
          .sort((a, b) => (a.id === "featured-29" ? -1 : b.id === "featured-29" ? 1 : orgRank(a) - orgRank(b)))
          .map((pick) => `
          <article class="simple-card editor-pick-card" data-open-series="${escapeHtml(pick.id)}" style="cursor:pointer;">
            <div class="simple-card-top"><span class="hot-rank-badge">${L("精選開示", "Featured Talks")}</span></div>
            <h4 class="series-title">${escapeHtml(pick.title)}</h4>
            <div class="card-action-row">
              <span class="series-meta">${escapeHtml(getMasterById(pick.masterId).name)} · ${L("精選開示", "Featured Talks")}</span>
              <span class="card-play-pill">${L("立即觀看", "Watch Now")}</span>
            </div>
          </article>`);
      })();
      // 系列講座跑馬燈：2026「未來與希望」28 項 + 2025 同系列前 2 項 = 30 項
      const lectureSlides = (() => {
        const groups = Array.isArray(window.DHARMA_LECTURES) ? window.DHARMA_LECTURES : [];
        const g2026 = groups.find((g) => g.title.startsWith('2026「未來與希望」'));
        const g2025 = groups.find((g) => g.title.startsWith('2025「未來與希望」'));
        if (!g2026) return [];
        const topics = lectureTopics();
        const pool = topics.filter((tp) => tp.group === g2026)
          .concat(g2025 ? topics.filter((tp) => tp.group === g2025).slice(0, 2) : []);
        return pool.map((tp) => `
          <article class="simple-card lecture-marquee-card" data-open-series="${tp.id}" data-open-ep="1" style="cursor:pointer;">
            <div class="simple-card-top"><span class="hot-rank-badge">🎤 ${escapeHtml(lectureGroupName(tp.group))}</span></div>
            <h4 class="series-title">${escapeHtml(isEn() ? lectureTitleName(tp.episodes[0].title) : tp.base)}</h4>
            <div class="card-action-row">
              <span class="series-meta">${escapeHtml(lectureGroupName(tp.group))}</span>
              <span class="card-play-pill">▶ ${L("觀看", "Watch")}</span>
            </div>
          </article>`);
      })();
      const endedSlides = endedRecent.map((ev) => `
            <article class="simple-card" data-open-live="${escapeHtml(ev.id)}" style="cursor:pointer;">
              <div class="simple-card-top">
                <span class="hot-rank-badge">${L("回放", "Replay")}</span>
              </div>
              <h4 class="series-title">${escapeHtml(liveTitleName(ev))}</h4>
              <div class="card-action-row">
                <span class="series-meta">${escapeHtml(liveOrgName(ev))} · ${escapeHtml(liveTimeText(ev, false))}</span>
                <span class="card-play-pill">${L("觀看回放", "Watch Replay")}</span>
              </div>
            </article>`);

      return `
        ${topHeader}
        ${livePinCards ? `
        <section class="hot-section">
          <div class="section-bar"><h3>🔴 ${L("直播中", "Live Now")}</h3><span class="series-meta">${L("正在直播，點卡片進入共修", "Streaming now — tap a card to join")}</span></div>
          <div class="cards-grid">${livePinCards}</div>
        </section>` : ""}
        <section class="hot-section">
          <div class="section-bar"><h3>⭐ ${L("精選開示", "Featured Talks")}</h3><span class="series-meta">${L("精選開示輪播", "Featured talks, rotating")}</span></div>
          ${renderMarquee("featured", featuredSlides, L("精選開示", "Featured Talks"))}
        </section>
        <section class="hot-section">
          <div class="podcast-banner-box">
            ${isEn() ? "<strong>Most Viewed</strong>: Ranked by actual views of the lectures on this platform, six at a time, paging through the rankings." : L("<strong>全站熱門點閱榜</strong>：依本平台所收錄影音實際點閱人氣排序，一次呈現 6 部，依名次分頁輪播。", "")}
          </div>
          ${renderMarquee("hot", hotSlides, L("全站熱門點閱榜", "Most Viewed"), {
            prevLabel: L("上一頁", "Prev Page"),
            nextLabel: L("下一頁", "Next Page"),
            countText: (page) => isEn()
              ? `Ranks ${page * 6 + 1}–${Math.min((page + 1) * 6, hotTotal)}`
              : L(`第 ${page * 6 + 1}–${Math.min((page + 1) * 6, hotTotal)} 名`, "")
          })}
        </section>
        ${lectureSlides.length ? `
        <section class="hot-section">
          <div class="section-bar"><h3>🎤 ${L("系列講座", "Lecture Series")}</h3><span class="series-meta">${L("未來與希望系列講座輪播", "Future and Hope lectures, rotating")}</span></div>
          ${renderMarquee("lectures", lectureSlides, L("系列講座", "Lecture Series"))}
        </section>` : ""}
        ${endedSlides.length ? `
        <section class="hot-section">
          <div class="section-bar"><h3>📺 ${L("已直播結束", "Recent Livestream Replays")}</h3><span class="series-meta">${L("最近回放輪播，完整列表在共修頁", "Recent replays — full list in Live")}</span></div>
          ${renderMarquee("replays", endedSlides, L("已直播結束", "Recent Livestream Replays"))}
        </section>` : ""}
      `;

    }

    // 分頁 C：純音播客（講經播客＋修持純音）
    if (appState.lectureSubView === "podcasts") {
      const lecturePods = allLectures.filter((s) => s.type === "podcast");
      const practicePods = getPracticeSeries().filter((s) => s.type === "podcast");

      let bodyHtml = "";
      if (appState.podcastScope === "practice") {
        bodyHtml = `<div class="cards-grid">${practicePods.map(renderSimpleCard).join("")}</div>`;
      } else {
        const priorityOrder = [
          "chi-chern",
          "shengyen",
          "ddm-sangha",
          "jue-pei",
          "hui-zhao",
          "miao-guang",
          "hsing-yun",
          "jian-hui"
        ];
        lecturePods.forEach((s) => {
          if (!priorityOrder.includes(s.masterId)) priorityOrder.push(s.masterId);
        });
        bodyHtml = priorityOrder
          .map((mid) => {
            const items = lecturePods.filter((s) => s.masterId === mid);
            if (items.length === 0) return "";
            const m = getMasterById(mid);
            return `
              <section class="group-block">
                <div class="group-block-head">
                  <h3>${escapeHtml(m.name)}</h3>
                  <span class="badge badge-podcast">${items.length} ${L("部", "series")}</span>
                </div>
                <div class="cards-grid">${items.map(renderSimpleCard).join("")}</div>
              </section>
            `;
          })
          .join("");
      }

      return `
        ${topHeader}
        <div class="podcast-banner-box">
          ${tr("podBanner")}
        </div>
        <div class="mode-tabs-2">
          <button type="button" class="mode-tab-btn mode-tab-pod ${appState.podcastScope === "lectures" ? "active" : ""}" data-pod-scope="lectures">${escapeHtml(tr("podScopeLectures"))}（${lecturePods.length}）</button>
          <button type="button" class="mode-tab-btn mode-tab-pod ${appState.podcastScope === "practice" ? "active" : ""}" data-pod-scope="practice">${escapeHtml(tr("podScopePractice"))}（${practicePods.length}）</button>
        </div>
        ${bodyHtml}
      `;
    }

    // 分頁 A（預設）：依主題（僅顯示影音講經，純音播客統一收錄於「純音播客」分頁）
    if (appState.lectureSubView === "sutras") {
      if (appState.selectedTopicId) {
        const sutra = getSutraById(appState.selectedTopicId);
        const items = videoLectures.filter((s) => s.sutraId === appState.selectedTopicId);
        return `
          ${topHeader}
          <div class="drill-header">
            <button type="button" class="btn-secondary" id="backToTopicsBtn" style="min-height:40px;padding:6px 14px;">${L("← 返回書目", "← All Topics")}</button>
            <div class="drill-header-title">
              <span class="chapter-seal" style="width:34px;height:34px;font-size:0.9rem;">${escapeHtml(sutra.seal || "經")}</span>
              <h3>${escapeHtml(isEn() && window.DHARMA_I18N && window.DHARMA_I18N.TOPIC_EN[sutra.id] ? window.DHARMA_I18N.TOPIC_EN[sutra.id] : sutra.shortTitle)} (${items.length})</h3>
            </div>
          </div>
          <div class="cards-grid">${items.map(renderSimpleCard).join("")}</div>
        `;
      }

      const isEnLang = (appState.user.lang || "zh-Hant") === "en";
      const tilesHtml = window.DHARMA_DATA.sutras.filter((s) => s.id !== "humanistic-lectures").map(localizeSutra)
        .map((s) => {
          const cnt = videoLectures.filter((item) => item.sutraId === s.id).length;
          if (cnt === 0) return "";
          const enSub = isEnLang && window.DHARMA_I18N && window.DHARMA_I18N.TOPIC_EN[s.id];
          return `
            <button type="button" class="topic-tile-btn" data-select-topic="${escapeHtml(s.id)}">
              <span class="topic-tile-left">
                <span class="chapter-seal">${escapeHtml(s.seal || "經")}</span>
                <span class="topic-tile-body">
                  <span class="topic-tile-title">${escapeHtml(enSub || s.shortTitle)}</span>
                  <span class="topic-tile-tagline">${escapeHtml(s.tagline || s.category || "")}</span>
                </span>
              </span>
              <span class="topic-tile-count">${cnt} ${isEnLang ? "series" : "部"} →</span>
            </button>
          `;
        })
        .join("");

      return `${topHeader}<div class="topic-grid">${tilesHtml}</div>`;
    }

    // 分頁 B：依法師（道場篩選＋點入單一法師，僅顯示影音講經）
    if (appState.selectedMasterId) {
      const m = getMasterById(appState.selectedMasterId);
      const items = videoLectures.filter((s) => s.masterId === appState.selectedMasterId);
      return `
        ${topHeader}
        <div class="drill-header">
          <button type="button" class="btn-secondary" id="backToMastersBtn" style="min-height:40px;padding:6px 14px;">${L("← 返回名錄", "← All Masters")}</button>
          <div class="drill-header-title">
            <span class="master-seal" style="width:36px;height:36px;font-size:0.82rem;">${escapeHtml(m.seal)}</span>
            <h3>${escapeHtml(m.name)} (${items.length})</h3>
          </div>
        </div>
        <div class="cards-grid">${items.map(renderSimpleCard).join("")}</div>
      `;
    }

    const lineageBar = `
      <div class="lineage-pills" role="tablist" aria-label="${L("道場篩選", "Filter by monastery")}">
        <button type="button" class="lineage-pill ${appState.masterGroupFilter === "all" ? "active" : ""}" data-master-group="all">${escapeHtml(tr("allMasters"))}</button>
        <button type="button" class="lineage-pill ${appState.masterGroupFilter === "ddm" ? "active" : ""}" data-master-group="ddm">${escapeHtml(tr("groupDdm"))}</button>
        <button type="button" class="lineage-pill ${appState.masterGroupFilter === "fgs" ? "active" : ""}" data-master-group="fgs">${escapeHtml(tr("groupFgs"))}</button>
        <button type="button" class="lineage-pill ${appState.masterGroupFilter === "other" ? "active" : ""}" data-master-group="other">${escapeHtml(tr("groupOther"))}</button>
      </div>
    `;

    const mastersHtml = window.DHARMA_DATA.masters.map(localizeMaster)
      .filter((m) => appState.masterGroupFilter === "all" || getMasterGroupKey(m) === appState.masterGroupFilter)
      .map((m) => {
        const items = videoLectures.filter((s) => s.masterId === m.id);
        if (items.length === 0) return "";
        const shortRole = (m.title || "").split("・")[0].split("／")[0];
        return `
          <button type="button" class="master-dir-card" data-select-master="${escapeHtml(m.id)}">
            <div class="master-seal">${escapeHtml(m.seal)}</div>
            <div class="master-dir-info">
              <div class="master-dir-name">${escapeHtml(m.name)}</div>
              <div class="master-dir-role">${escapeHtml(shortRole)}</div>
            </div>
            <span class="master-dir-count">${items.length} ${L("部", "series")} →</span>
          </button>
        `;
      })
      .join("");

    return `${topHeader}${lineageBar}<div class="master-dir-grid">${mastersHtml}</div>`;
  }

  /* ========================================================================
     主視圖 4：直播共修大廳（YouTube・Facebook・Zoom／Meet 會議室＋🔔小鈴鐺）
     ======================================================================== */
  function formatLiveTime(isoStr) {
    if (!isoStr) return L("依道場公告時間", "Time as announced by the temple");
    try {
      const d = new Date(isoStr);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
      if (isEn()) {
        const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()];
        return `${y}/${m}/${day} (${wd}) ${hh}:${mm}`;
      }
      return `${y}/${m}/${day}（週${weekdays[d.getDay()]}）${hh}:${mm}`;
    } catch (e) {
      return isoStr;
    }
  }

  function buildGoogleCalUrl(ev) {
    const start = new Date(ev.startTime || Date.now());
    const end = new Date(start.getTime() + (ev.durationMinutes || 90) * 60000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const description = isEn() ? (ev.descriptionEn || "") : (ev.description || "");
    const details = `${description}\n${L("直播連結：", "Livestream: ")}${ev.url || ""}${ev.meetingId ? `\n${L("會議室 ID：", "Meeting ID: ")}${ev.meetingId}` : ""}${ev.passcode ? `\n${L("密碼：", "Passcode: ")}${ev.passcode}` : ""}`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(liveTitleName(ev))}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(ev.url || "")}`;
  }

  function downloadIcsReminder(ev) {
    const start = new Date(ev.startTime || Date.now());
    const end = new Date(start.getTime() + (ev.durationMinutes || 90) * 60000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      `PRODID:-//Dharma Ocean//Live Reminder//${isEn() ? "EN" : "ZH"}`,
      "BEGIN:VEVENT",
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${liveTitleName(ev)}`,
      `DESCRIPTION:${((isEn() ? ev.descriptionEn : ev.description) || "").replace(/\n/g, " ")} ${ev.url || ""}`,
      `URL:${ev.url || ""}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT15M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${L("法海講經閣直播共修將於 15 分鐘後開始", "Dharma Ocean livestream starts in 15 minutes")}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${ev.id || "dharma-live"}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast(L("已下載行事曆提醒檔（開播前 15 分鐘提醒）", "Calendar reminder downloaded (15 min before)"));
  }

  function openLiveMeetingModal(ev) {
    const modal = document.getElementById("liveMeetingModal");
    const titleEl = document.getElementById("liveMeetingTitle");
    const bodyEl = document.getElementById("liveMeetingBody");
    if (!modal || !bodyEl) return;
    titleEl.textContent = (ev.title ? liveTitleName(ev) : "") || L("線上共修會議室", "Online practice room");
    const safeUrl = safeHttpUrl(ev.url);
    bodyEl.innerHTML = `
      <div class="live-time-box">🕒 ${L("直播時間：", "Time: ")}${escapeHtml(liveTimeText(ev, false))}${(isEn() ? ev.recurrenceEn : ev.recurrence) ? `<br /><span style="font-size:12px;opacity:0.85;">${escapeHtml(isEn() ? ev.recurrenceEn : ev.recurrence)}</span>` : ""}</div>
      ${(isEn() ? ev.descriptionEn : ev.description) ? `<p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.65;">${escapeHtml(isEn() ? ev.descriptionEn : ev.description)}</p>` : ""}
      <div class="meeting-cred-box">
        <div class="meeting-cred-row">
          <span><strong>${L("會議室帳號／ID：", "Meeting ID: ")}</strong>${escapeHtml(ev.meetingId || L("無需輸入", "Not needed"))}</span>
          ${ev.meetingId ? `<button type="button" class="tool-btn" data-copy-text="${escapeHtml(ev.meetingId)}">${L("複製 ID", "Copy ID")}</button>` : ""}
        </div>
        <div class="meeting-cred-row">
          <span><strong>${L("會議室密碼：", "Passcode: ")}</strong>${escapeHtml(ev.passcode || L("無需密碼", "No passcode"))}</span>
          ${ev.passcode ? `<button type="button" class="tool-btn" data-copy-text="${escapeHtml(ev.passcode)}">${L("複製密碼", "Copy passcode")}</button>` : ""}
        </div>
      </div>
      <div class="modal-actions" style="display:flex;gap:10px;flex-wrap:wrap;">
        ${safeUrl ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="flex:1;text-align:center;">${L("前往線上會議室 ↗", "Join online room ↗")}</a>` : ""}
        <button type="button" class="btn-secondary" id="modalDownloadIcsBtn">🔔 ${L("加入行事曆提醒", "Add calendar reminder")}</button>
      </div>
    `;
    bodyEl.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const txt = btn.getAttribute("data-copy-text") || "";
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => showToast(L("已複製：", "Copied: ") + txt));
      });
    });
    const icsBtn = document.getElementById("modalDownloadIcsBtn");
    if (icsBtn) icsBtn.addEventListener("click", () => downloadIcsReminder(ev));
    modal.classList.add("open");
  }

  function liveEventEnd(ev) {
    if (ev.endTime) return new Date(ev.endTime);
    const start = new Date(ev.startTime || Date.now());
    // 時長只是估計窗：上限 7 小時，避免灌水的 durationMinutes 讓已結束直播還掛著直播中。
    const mins = Math.min(ev.durationMinutes || 120, 420);
    return new Date(start.getTime() + mins * 60000);
  }

  function liveEventStatus(ev, now) {
    const start = new Date(ev.startTime || 0);
    const end = liveEventEnd(ev);
    if (now < start) return "upcoming";
    if (now < end) return "live";
    return "ended";
  }

  /* ========================================================================
     電子藏經閣 Digital Buddhist Library (Phase 1+2)
     ======================================================================== */
  const LIB_KEY = "dharma_library_v1";
  function loadLibState() {
    try { const p = JSON.parse(localStorage.getItem(LIB_KEY) || "{}"); return { favs: Array.isArray(p.favs) ? p.favs : [], progress: p.progress || {}, lastRead: p.lastRead || null }; }
    catch (e) { return { favs: [], progress: {}, lastRead: null }; }
  }
  function saveLibState(s) { try { localStorage.setItem(LIB_KEY, JSON.stringify(s)); } catch (e) {} }
  const SIMP_MAP = { "经":"經","净":"淨","观":"觀","无":"無","门":"門","禅":"禪","严":"嚴","华":"華","莲":"蓮","宝":"寶","积":"積","识":"識","论":"論","义":"義","药":"藥","师":"師","愿":"願","广":"廣","圆":"圓","觉":"覺","乐":"樂","国":"國","万":"萬","与":"與","为":"為","说":"說","佛":"佛","菩萨":"菩薩","弥":"彌","陀":"陀","寿":"壽","坛":"壇","祖":"祖","刚":"剛","般":"般","若":"若","波":"波","罗":"羅","蜜":"蜜","多":"多","心":"心","地":"地","藏":"藏","普":"普","贤":"賢","行":"行","品":"品","势":"勢","至":"至","念":"念","圆通":"圓通","章":"章","往":"往","生":"生","遗":"遺","教":"教","四":"四","十":"十","二":"二","章经":"章經","善":"善","业":"業","道":"道","法":"法","句":"句","杂":"雜","阿":"阿","含":"含","选":"選","读":"讀","楞":"楞","伽":"伽","维":"維","摩":"摩","诘":"詰","来":"來","胜":"勝","鬘":"鬘","解":"解","深":"深","密":"密","百":"百","明":"明","规":"規","矩":"矩","颂":"頌","唯":"唯","成":"成","瑜":"瑜","师地":"師地","中":"中","智":"智","度":"度","起":"起","信":"信","优":"優","婆":"婆","塞":"塞","戒":"戒","梵":"梵","网":"網","分":"分","律":"律","小":"小","止":"止","六":"六","妙":"妙","门法":"門法","诃":"訶","印":"印","光":"光","文":"文","钞":"鈔","要":"要","疏":"疏","帖":"帖","注":"註","净土":"淨土","铭":"銘","永":"永","嘉":"嘉","证":"證","歌":"歌","传":"傳","临":"臨","济":"濟","录":"錄","碧":"碧","岩":"巖","关":"關","景":"景","德":"德","灯":"燈","策":"策","进":"進","应":"應","住":"住","应无所住":"應無所住" };
  function toTrad(s) { return String(s || "").split("").map((c) => SIMP_MAP[c] || c).join(""); }
  function libClassics() { return (window.DHARMA_LIBRARY && window.DHARMA_LIBRARY.classics) || []; }
  function libCats() { return (window.DHARMA_LIBRARY && window.DHARMA_LIBRARY.categories) || []; }
  function libCatName(id) { const c = libCats().find((x) => x.id === id); return c ? (isEn() ? c.enName : c.name) : id; }
  const LIB_SERIES_KEYS = {
    "heart-sutra": ["心經"], "diamond-sutra": ["金剛經"], "platform-sutra": ["六祖壇經", "壇經"],
    "shurangama-sutra": ["楞嚴經"], "perfect-enlightenment": ["圓覺經"], "lankavatara": ["楞伽經"],
    "vimalakirti": ["維摩詰"], "amitabha-sutra": ["阿彌陀經"], "infinite-life-sutra": ["無量壽經"],
    "contemplation-sutra": ["觀無量壽"], "ksitigarbha-sutra": ["地藏經", "地藏菩薩"], "medicine-buddha-sutra": ["藥師經", "藥師"],
    "lotus-sutra": ["法華經", "妙法蓮華"], "avatamsaka-sutra": ["華嚴經"], "mahaparinirvana-sutra": ["涅槃經"],
    "samdhinirmocana": ["解深密"], "hundred-dharmas": ["百法"], "thirty-verses": ["唯識三十"],
    "cheng-weishi-lun": ["成唯識"], "yogacarabhumi": ["瑜伽師地"], "mulamadhyamakakarika": ["中論"],
    "maha-prajna-sastra": ["大智度論"], "awakening-of-faith": ["起信論"], "brahma-net-sutra": ["梵網"],
    "small-calming-insight": ["小止觀", "止觀"], "six-dharma-gates": ["六妙法門"], "mohe-zhiguan": ["摩訶止觀"],
    "amitabha-essential-explanation": ["阿彌陀經要解"], "great-compassion-dharani": ["大悲咒", "大悲心"],
    "avalokitesvara-universal-gate": ["普門品"], "samantabhadra-vows": ["普賢行願"], "mahasthamaprapta-chapter": ["勢至圓通", "念佛圓通"],
    "rebirth-treatise": ["往生論"], "eight-great-awakenings": ["八大人覺"], "buddha-last-teaching": ["遺教經"],
    "forty-two-chapters": ["四十二章"], "dhammapada": ["法句經"], "samyukta-agama-selections": ["雜阿含", "阿含經"],
    "maha-prajnaparamita": ["大般若"], "srimala-sutra": ["勝鬘"], "tathagatagarbha-sutra": ["如來藏"],
    "manjushri-prajna": ["文殊"], "maharatnakuta": ["寶積"], "mahasamnipata": ["大集經"],
    "faith-mind-inscription": ["信心銘"], "yongjia-song": ["永嘉證道"], "gateless-gate": ["無門關"],
    "blue-cliff-record": ["碧巖錄"], "linji-record": ["臨濟"], "yinguang-writings": ["印光"],
    "amitabha-commentary-notes": ["疏鈔"], "contemplation-sutra-four-books": ["四帖疏"], "pure-land-ten-essentials": ["淨土十要"]
  };
  function libRelatedSeries(c) {
    const keys = LIB_SERIES_KEYS[c.id] || [c.shortTitle];
    return getAllSeries().filter((s) => s.type !== "channel" && keys.some((k) => (s.title || "").includes(k))).slice(0, 8);
  }
  function libSearch(q) {
    const query = toTrad(q.trim().toLowerCase());
    if (!query) return null;
    return libClassics().filter((c) => {
      const hay = toTrad([c.title, c.shortTitle, c.enTitle, c.translator, c.author, c.canonId, (c.aliases || []).join(" "), (c.keywords || []).join(" "), c.categories.map(libCatName).join(" "), c.description].join(" ").toLowerCase());
      return query.split(/\s+/).every((w) => hay.includes(w));
    });
  }
  function libEn(c) { return (window.DHARMA_LIBRARY_EN && window.DHARMA_LIBRARY_EN[c.id]) || {}; }
  function libCard(c, lib) {
    const rel = libRelatedSeries(c);
    const fav = lib.favs.includes(c.id);
    const prog = lib.progress[c.id];
    return `
      <article class="lib-card">
        <div class="lib-card-head">
          <span class="lib-seal">${escapeHtml((c.shortTitle || c.title).slice(0, 1))}</span>
          <div>
            <h4 class="lib-card-title" data-lib-detail="${escapeHtml(c.id)}">${escapeHtml(isEn() ? c.enTitle : c.title)}</h4>
            <div class="series-meta">${escapeHtml(c.categories.map(libCatName).join(" ・ "))}${c.canonId ? ` ・ ${escapeHtml(c.canonId)}` : ""}</div>
          </div>
          <button type="button" class="fav-toggle ${fav ? "active" : ""}" data-lib-fav="${escapeHtml(c.id)}" aria-label="${L("收藏經典", "Favorite classic")}">${fav ? "★" : "☆"}</button>
        </div>
        <p class="lib-card-desc">${escapeHtml(isEn() ? (libEn(c).enDescription || c.description || "") : (c.description || ""))}</p>
        <div class="series-meta">${escapeHtml(isEn() ? (libEn(c).enSource || "") : [c.dynasty, c.translator || c.author, c.difficulty].filter(Boolean).join(" ・ "))} ・ ${L(`約 ${c.minutes} 分鐘（預估）`, `~${c.minutes} min (est.)`)}${rel.length ? ` ・ 🎬 ${L(`${rel.length} 部講經影音`, `${rel.length} lecture series`)}` : ""}${prog ? ` ・ ${L(`已讀 ${prog}%`, `${prog}% read`)}` : ""}</div>
        <div class="lib-card-actions">
          ${c.sourceUrl ? `<a class="btn-primary lib-btn" href="${escapeHtml(c.sourceUrl)}" target="_blank" rel="noopener noreferrer">${L("閱讀經文 ↗", "Read Text ↗")}</a>` : ""}
          <button type="button" class="btn-secondary lib-btn" data-lib-detail="${escapeHtml(c.id)}">${L("經典介紹", "About")}</button>
          ${rel.length ? `<button type="button" class="btn-secondary lib-btn" data-open-series="${escapeHtml(rel[0].id)}">${L("聆聽講解", "Watch Lectures")}</button>` : ""}
        </div>
      </article>`;
  }
  function libSection(title, cardsHtml) {
    if (!cardsHtml) return "";
    return `<section class="group-block"><div class="group-block-head"><h3>${title}</h3></div><div class="lib-grid">${cardsHtml}</div></section>`;
  }
  function renderLibraryView() {
    const lib = loadLibState();
    if (appState.libraryDetailId) {
      const c = libClassics().find((x) => x.id === appState.libraryDetailId);
      if (c) return renderLibraryDetail(c, lib);
    }
    const q = appState.libraryQuery || "";
    const results = libSearch(q);
    const cat = appState.libraryCategory || "all";
    const beginner = libClassics().filter((c) => c.beginner);
    const featured = libClassics().filter((c) => c.featured);
    const favs = libClassics().filter((c) => lib.favs.includes(c.id));
    const last = lib.lastRead ? libClassics().find((c) => c.id === lib.lastRead) : null;
    const catList = cat === "all" ? [] : libClassics().filter((c) => c.categories.includes(cat));
    const resources = (window.DHARMA_LIBRARY && window.DHARMA_LIBRARY.resources) || [];
    return `
      <section class="lib-hero">
        <h2>${L("電子藏經閣", "Digital Buddhist Library")}</h2>
        <div class="lib-hero-en">DIGITAL BUDDHIST LIBRARY</div>
        <p class="lib-hero-slogan">${L("深入經藏，智慧如海。", "Delve into the sutras; wisdom is vast as the sea.")}</p>
        <p class="lib-hero-sub">${L("一卷經，一盞燈。從經文中認識佛法，於生活中實踐智慧。", "One sutra, one lamp — know the Dharma through the texts, practice wisdom in daily life.")}</p>
        <div class="lib-search">
          <input id="libSearchInput" type="search" value="${escapeHtml(q)}" placeholder="${L("搜尋經典、經文、譯者或佛學名詞……", "Search classics, translators, terms…")}" aria-label="${L("搜尋經典", "Search classics")}" />
          <button type="button" class="btn-primary lib-btn" id="libSearchBtn">${L("搜尋", "Search")}</button>
        </div>
      </section>
      ${results !== null ? libSection(L(`搜尋結果（${results.length}）`, `Results (${results.length})`), results.map((c) => libCard(c, lib)).join("") || `<p class="empty-state">${L("找不到符合的經典，請換個關鍵字。", "No classics found. Try another keyword.")}</p>`) : ""}
      ${last && results === null ? libSection(L("繼續閱讀", "Continue Reading"), libCard(last, lib)) : ""}
      ${results === null ? libSection(L("初學者推薦", "Recommended for Beginners"), beginner.map((c) => libCard(c, lib)).join("")) : ""}
      <section class="group-block">
        <div class="group-block-head"><h3>${L("經典分類", "Categories")}</h3></div>
        <div class="lib-cat-row">
          <button type="button" class="mode-tab-btn ${cat === "all" ? "active" : ""}" data-lib-cat="all">${L("全部", "All")}</button>
          ${libCats().map((ct) => `<button type="button" class="mode-tab-btn ${cat === ct.id ? "active" : ""}" data-lib-cat="${ct.id}">${escapeHtml(isEn() ? ct.enName : ct.name)}</button>`).join("")}
        </div>
        ${cat === "pureland" ? `<p class="series-meta" style="margin:8px 0;">${L("淨土五經一論專區：阿彌陀經、無量壽經、觀無量壽佛經、勢至圓通章、普賢行願品、往生論。", "Pure Land Five Sutras & One Treatise.")}</p>` : ""}
        ${cat !== "all" ? `<div class="lib-grid">${catList.map((c) => libCard(c, lib)).join("")}</div>` : ""}
      </section>
      ${results === null && cat === "all" ? libSection(L("精選經典", "Featured Classics"), featured.map((c) => libCard(c, lib)).join("")) : ""}
      ${favs.length ? libSection(L("我的收藏", "My Favorites"), favs.map((c) => libCard(c, lib)).join("")) : ""}
      <section class="group-block">
        <div class="group-block-head"><h3>${L("外部電子大藏經資源", "External Digital Canon Resources")}</h3></div>
        <div class="lib-grid">
          ${resources.map((r) => `
            <article class="lib-card">
              <h4 class="lib-card-title">${escapeHtml(isEn() ? r.enName : r.name)}</h4>
              <p class="lib-card-desc">${escapeHtml(isEn() ? r.enFeature : r.feature)}</p>
              <div class="series-meta">${escapeHtml(isEn() ? r.enAudience : r.audience)} ・ ${r.official ? L("官方來源", "Official") : L("第三方來源", "Third-party")}</div>
              <div class="lib-card-actions"><a class="btn-primary lib-btn" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${L("前往閱讀 ↗", "Visit ↗")}</a></div>
            </article>`).join("")}
        </div>
        <p class="series-meta" style="margin-top:10px;">${L("經文閱讀連結至 CBETA 等外部電子佛典，版權屬原單位；本站僅提供導覽與講經影音整合。", "Texts link to CBETA and other external digital canons; copyright belongs to the original providers.")}</p>
      </section>`;
  }
  function renderLibraryDetail(c, lib) {
    const rel = libRelatedSeries(c);
    const fav = lib.favs.includes(c.id);
    const related = (c.relatedIds || []).map((id) => libClassics().find((x) => x.id === id)).filter(Boolean);
    return `
      <button type="button" class="btn-secondary lib-btn" id="libBackBtn">${L("← 返回電子藏經閣", "← Back to Library")}</button>
      <section class="lib-detail">
        <h2>${escapeHtml(isEn() ? c.enTitle : c.title)}</h2>
        <div class="series-meta">${escapeHtml(isEn() ? (libEn(c).enSource || "") : `${c.shortTitle} ・ ${c.categories.map(libCatName).join(" ・ ")} ・ ${c.type || ""}`)}</div>
        <div class="lib-detail-meta">
          <div><strong>${L("譯者／作者", "Translator / Author")}</strong><span>${escapeHtml(isEn() ? (libEn(c).enSource || "To verify") : ([c.dynasty, c.translator, c.author].filter(Boolean).join(" ・ ") || L("待查證", "To verify")))}</span></div>
          <div><strong>${L("大藏經編號", "Canon ID")}</strong><span>${escapeHtml(c.canonId || L("待查證", "To verify"))}${c.volumes ? ` ・ ${c.volumes} ${L("卷", c.volumes === 1 ? "fascicle" : "fascicles")}` : ""}</span></div>
          <div><strong>${L("閱讀難度", "Difficulty")}</strong><span>${escapeHtml(isEn() ? ({ "入門": "Beginner", "進階": "Intermediate", "深入": "Advanced" }[c.difficulty] || c.difficulty || "") : (c.difficulty || ""))} ・ ${L(`約 ${c.minutes} 分鐘（預估）`, `~${c.minutes} min (est.)`)}</span></div>
        </div>
        <h3>${L("經典簡介", "Introduction")}</h3><p>${escapeHtml(isEn() ? (libEn(c).enDescription || "") : (c.description || ""))}</p>
        <h3>${L("核心思想", "Core Teaching")}</h3><p>${escapeHtml(isEn() ? (libEn(c).enCoreIdea || "") : (c.coreIdea || ""))}</p>
        <h3>${L("適合哪些人閱讀", "Who Should Read It")}</h3><p>${escapeHtml(isEn() ? (libEn(c).enAudience || "") : (c.audience || ""))}</p>
        ${c.excerpt ? `<h3>${L("重要經文摘錄", "Key Excerpt")}</h3><blockquote class="lib-excerpt">${isEn() ? `“${escapeHtml(libEn(c).enExcerpt || c.excerpt)}”` : `「${escapeHtml(c.excerpt)}」`}<footer>${escapeHtml(isEn() ? (c.enTitle || c.title) + " (guide rendering)" : (c.excerptSource || c.title))}</footer></blockquote>` : ""}
        <div class="lib-card-actions" style="margin:16px 0;">
          ${c.sourceUrl ? `<a class="btn-primary lib-btn" href="${escapeHtml(c.sourceUrl)}" target="_blank" rel="noopener noreferrer" data-lib-read="${escapeHtml(c.id)}">${L("閱讀經文（CBETA）↗", "Read Text (CBETA) ↗")}</a>` : ""}
          <button type="button" class="btn-secondary lib-btn" data-lib-fav="${escapeHtml(c.id)}">${fav ? L("★ 已收藏", "★ Favorited") : L("☆ 加入收藏", "☆ Add to Favorites")}</button>
        </div>
        ${rel.length ? `<h3>${L("對應法師講經影音", "Related Lecture Videos")}</h3><div class="cards-grid">${rel.map((s) => `
          <article class="simple-card" data-open-series="${escapeHtml(s.id)}" style="cursor:pointer;">
            <h4 class="series-title">${escapeHtml(s.title)}</h4>
            <div class="card-action-row"><span class="series-meta">${escapeHtml(getMasterById(s.masterId).name)}</span><span class="card-play-pill">${L("立即觀看", "Watch Now")}</span></div>
          </article>`).join("")}</div>` : `<p class="series-meta">${L("本站尚無對應講經影音。", "No related lecture videos yet.")}</p>`}
        ${related.length ? `<h3>${L("相關經典推薦", "Related Classics")}</h3><div class="lib-grid">${related.map((x) => libCard(x, lib)).join("")}</div>` : ""}
        <p class="series-meta" style="margin-top:14px;">${L("資料來源：經典編號與經文連結以 CBETA 電子佛典為準，版權屬中華電子佛典協會；介紹文字為本站原創導讀，非經文原文。", "Source: canon IDs and text links follow CBETA; introductions are original guides, not sutra text.")}</p>
      </section>`;
  }


  function renderLiveView() {
    const now = new Date();
    const platLabel = { youtube: L("YouTube 直播", "YouTube Live"), facebook: L("Facebook 直播", "Facebook Live"), zoom: L("Zoom / Meet 會議室", "Zoom / Meet Room") };
    const statusLabel = { upcoming: L("即將開始", "Upcoming"), live: L("🔴 直播中", "🔴 Live Now"), ended: L("已直播結束", "Ended · Replay") };

    // 每個道場單位最多列 3 筆：優先最近的即將開始／直播中，其餘名額給最近結束的回放
    const byUnit = new Map();
    (appState.liveEvents || []).forEach((ev) => {
      const unit = ev.organizer || "其他道場";
      if (!byUnit.has(unit)) byUnit.set(unit, []);
      byUnit.get(unit).push(ev);
    });
    const selected = [];
    byUnit.forEach((list) => {
      const upcoming = list
        .filter((ev) => liveEventStatus(ev, now) !== "ended")
        .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
      const ended = list
        .filter((ev) => liveEventStatus(ev, now) === "ended")
        .sort((a, b) => new Date(b.startTime) - new Date(a.startTime));
      selected.push(...upcoming.slice(0, 3), ...ended.slice(0, Math.max(0, 3 - Math.min(upcoming.length, 3))));
    });

    const isDdm = (ev) => ((ev.organizer || "").includes("法鼓山") ? 1 : 0);
    const upcomingList = selected
      .filter((ev) => liveEventStatus(ev, now) !== "ended")
      .sort((a, b) => (new Date(a.startTime) - new Date(b.startTime)) || (isDdm(b) - isDdm(a)));
    const endedList = selected
      .filter((ev) => liveEventStatus(ev, now) === "ended")
      .sort((a, b) => (new Date(b.startTime) - new Date(a.startTime)) || (isDdm(b) - isDdm(a)));

    const renderCard = (ev) => {
      const status = liveEventStatus(ev, now);
      const pKey = ev.platform === "facebook" ? "facebook" : ev.platform === "zoom" || ev.platform === "meet" ? "zoom" : "youtube";
      const safeUrl = safeHttpUrl(ev.url);
      const gcal = buildGoogleCalUrl(ev);
      const timeText = liveTimeText(ev);
      return `
        <article class="live-card live-card-${status}" data-live-card-id="${escapeHtml(ev.id)}">
          <div class="live-card-head">
            <span class="live-platform-tag plat-${pKey}">${escapeHtml(platLabel[pKey] || L("線上直播", "Livestream"))}</span>
            <span class="live-status-tag status-${status}">${escapeHtml(statusLabel[status])}</span>
          </div>
          <div class="live-unit">${escapeHtml(liveOrgName(ev))}${!isEn() && liveChannelLabel(ev) ? `<span class="live-channel">・${escapeHtml(liveChannelLabel(ev))}</span>` : ""}</div>
          <h4 class="live-title">${escapeHtml(liveTitleName(ev))}</h4>
          <div class="live-time-box">🕒 ${escapeHtml(timeText)}</div>
          ${isEn() && !ev.descriptionEn ? "" : `<p class="live-desc">${escapeHtml(isEn() ? ev.descriptionEn : (ev.description || ""))}</p>`}
          <div class="live-actions">
            ${
              pKey === "zoom" && status !== "ended"
                ? `<button type="button" class="btn-primary" style="min-height:38px;padding:7px 14px;" data-open-meeting="${escapeHtml(ev.id)}">${L("開啟會議室資訊", "View meeting details")}</button>`
                : safeUrl
                  ? `<button type="button" class="btn-primary" style="min-height:38px;padding:7px 14px;" data-open-live="${escapeHtml(ev.id)}">${status === "ended" ? L("觀看回放", "Watch Replay") : status === "live" ? L("進入直播", "Join Live") : L("前往直播頁", "Open Stream")}</button>`
                  : ""
            }
            ${
              status !== "ended"
                ? `<a href="${escapeHtml(gcal)}" target="_blank" rel="noopener noreferrer" class="bell-btn" title="${L("加入 Google 日曆提醒", "Add Google Calendar reminder")}">🔔 ${L("Google 提醒", "Google Reminder")}</a>
                   <button type="button" class="bell-btn" data-ics-id="${escapeHtml(ev.id)}" title="${L("下載手機行事曆提醒", "Download calendar reminder")}">📅 ${L(".ics 提醒", ".ics Reminder")}</button>`
                : ""
            }
          </div>
        </article>
      `;
    };

    const renderSection = (title, list, emptyText) => `
      <section class="live-section">
        <div class="group-block-head">
          <h3>${title}</h3>
          <span class="badge">${list.length} ${L("場", "streams")}</span>
        </div>
        ${list.length ? `<div class="live-grid">${list.map(renderCard).join("")}</div>` : `<div class="empty-state"><p>${emptyText}</p></div>`}
      </section>
    `;

    return `
      <div class="section-bar">
        <h3>🔴 ${L("直播共修大廳", "Live Practice Hall")}</h3>
        <span class="series-meta">${L("每日自動同步各道場官方頻道・結束自動轉至回放區", "Synced daily from official temple channels · Ended streams move to replays")}</span>
      </div>
      <div class="podcast-banner-box">
        ${isEn() ? "Real YouTube / Facebook live streams from <strong>Dharma Drum Mountain, Fo Guang Shan and their branch temples</strong>. Ended streams move to the replay section automatically. Tap <strong>🔔 Reminder</strong> to be notified before a stream starts." : "彙整<strong>法鼓山、佛光山及各分院分寺</strong>之 YouTube／Facebook 真實直播場次；直播結束後自動移至「已直播結束」回放區。點選 <strong>🔔 提醒</strong> 可於開播前準時通知。"}
      </div>
      <div class="live-tab-switch" role="tablist" aria-label="${L("直播狀態切換", "Stream status")}">
        <button type="button" class="live-tab-btn ${appState.liveTab !== "ended" ? "active" : ""}" data-live-tab="upcoming">🔴 ${L("即將開始（含直播中）", "Upcoming / Live")}(${upcomingList.length})</button>
        <button type="button" class="live-tab-btn ${appState.liveTab === "ended" ? "active" : ""}" data-live-tab="ended">▶ ${L("已直播結束（觀看回放）", "Ended · Replays")}(${endedList.length})</button>
      </div>
      ${appState.liveTab === "ended"
        ? renderSection(L("已直播結束（觀看回放）", "Ended · Replays"), endedList, L("目前尚無可回放的已結束直播。", "No ended streams available for replay yet."))
        : renderSection(L("即將開始（含直播中）", "Upcoming (including Live Now)"), upcomingList, L("目前沒有已驗證的即將開始直播；有新場次公布時會自動同步上來。", "No verified upcoming streams right now; new ones will appear here automatically."))}
    `;
  }

  /* ========================================================================
     主視圖 5：AI 佛法釋疑 ＆ 精選佛法 App（iOS / Android 一鍵直達商店）
     ======================================================================== */
  const RECOMMENDED_APPS = [
    {
      id: "app-ddm-quanji",
      org: "法鼓山",
      name: "法鼓全集 2020 紀念版",
      nameEn: "Master Sheng Yen Complete Works (2020 Memorial Edition)",
      descEn: "The complete Chinese writings of Master Sheng Yen, with full-text search, bookmarks and offline reading.",
      desc: "法鼓文理學院與法鼓文化官方推出，完整收錄聖嚴法師畢生中文定稿著作，支援全文檢索、書籤與離線閱讀，是研究漢傳禪學與淨土思想必備寶典。",
      iosUrl: "https://apps.apple.com/tw/app/id6470000259",
      androidUrl: "https://play.google.com/store/apps/details?id=tw.edu.dila.fgqj"
    },
    {
      id: "app-ddm-chanmen",
      org: "法鼓山",
      name: "禪門日課",
      nameEn: "Daily Chan Practice",
      descEn: "Dharma Drum Mountain daily practice app: guided meditation, eight-form moving meditation, morning/evening chanting, prostrations, mantra and Buddha-name counting.",
      desc: "法鼓山官方日常定課 App，內建禪修打坐（果元法師語音引導＋引磬提醒）、八式動禪、早晚課、拜佛、持咒與念佛計數六大修持模式，支援國／粵／英三語。",
      iosUrl: "https://apps.apple.com/tw/app/id6502377282",
      androidUrl: "https://play.google.com/store/apps/details?id=fc.com.fctime"
    },
    {
      id: "app-fgs-diamond",
      org: "佛光山",
      name: "佛光山金剛經講話",
      nameEn: "Diamond Sutra Lectures by Master Hsing Yun",
      descEn: "The Diamond Sutra with plain-language explanation and Chinese-English parallel reading, by Master Hsing Yun.",
      desc: "星雲大師著、佛光山官方發行，完整提供《金剛經》原文、白話解說及中英對照閱讀模式，內建書籤與線上佛經釋疑功能。",
      iosUrl: "https://apps.apple.com/tw/app/id838212317",
      androidUrl: "https://play.google.com/store/apps/details?id=tw.org.fgs.diamondsutra"
    },
    {
      id: "app-fgs-xingyun",
      org: "佛光山",
      name: "星雲大師全集",
      nameEn: "Master Hsing Yun Complete Works",
      descEn: "Master Hsing Yun\u2019s lifetime writings on Humanistic Buddhism, fully searchable for reading anywhere.",
      desc: "收錄星雲大師畢生十二大類人間佛教著述（經義、講演集、佛光山系列、文叢與書法等），提供完整檢索與隨身閱讀體驗。",
      iosUrl: "https://apps.apple.com/tw/app/id1441930680",
      androidUrl: "https://play.google.com/store/apps/details?id=org.fgs.introbookapp"
    }
  ];

  function renderAiView() {
    const isApps = appState.aiSubView === "apps";
    const pf = appState.appPlatformFilter || "all";

    const subTabsHtml = `
      <div class="mode-tabs-2" role="tablist" aria-label="${L("智慧工具分類", "AI tools")}">
        <button type="button" class="mode-tab-btn ${!isApps ? "active" : ""}" data-ai-sub="ai">✨ ${L("AI 佛法釋疑", "AI Dharma Q&A")}</button>
        <button type="button" class="mode-tab-btn mode-tab-pod ${isApps ? "active" : ""}" data-ai-sub="apps">📱 ${L("精選佛法 App", "Buddhist Apps")}</button>
      </div>
    `;

    if (isApps) {
      const renderGroup = (orgName) => {
        const list = RECOMMENDED_APPS.filter((a) => a.org === orgName);
        return `
          <section class="group-block">
            <div class="group-block-head">
              <h3>${escapeHtml(isEn() ? (orgName === "法鼓山" ? "Dharma Drum Mountain" : "Fo Guang Shan") : orgName)}${L("官方 App", " Official Apps")}</h3>
              <span class="badge">${list.length} ${L("款", "apps")}</span>
            </div>
            <div class="ai-tools-grid">
              ${list
                .map((a) => {
                  const showIos = pf === "all" || pf === "ios";
                  const showAnd = pf === "all" || pf === "android";
                  return `
                    <article class="ai-tool-card">
                      <span class="badge">${escapeHtml(isEn() ? (a.org === "法鼓山" ? "Dharma Drum Mountain" : "Fo Guang Shan") : a.org)}${L("官方發行", " Official")}</span>
                      <h4>${escapeHtml(isEn() && a.nameEn ? a.nameEn : a.name)}</h4>
                      <p>${escapeHtml(isEn() && a.descEn ? a.descEn : a.desc)}</p>
                      <div class="app-store-btns">
                        ${showIos && a.iosUrl ? `<a href="${escapeHtml(a.iosUrl)}" target="_blank" rel="noopener noreferrer" class="store-btn store-btn-ios"> ${L("App Store 下載", "Download on App Store")}</a>` : ""}
                        ${showIos && a.iosAltUrl ? `<a href="${escapeHtml(a.iosAltUrl)}" target="_blank" rel="noopener noreferrer" class="store-btn store-btn-ios">${escapeHtml(a.iosAltLabel || " App Store")}</a>` : ""}
                        ${showAnd && a.androidUrl ? `<a href="${escapeHtml(a.androidUrl)}" target="_blank" rel="noopener noreferrer" class="store-btn store-btn-android">▶ ${L("Google Play 下載", "Get it on Google Play")}</a>` : ""}
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>
          </section>
        `;
      };

      return `
        <div class="section-bar">
          <h3>📱 ${L("精選佛法 App 推薦", "Recommended Buddhist Apps")}</h3>
        </div>
        ${subTabsHtml}
        <div class="lineage-pills" role="tablist" aria-label="${L("手機系統篩選", "Phone system")}">
          <button type="button" class="lineage-pill ${pf === "all" ? "active" : ""}" data-app-plat="all">${L("全部平台（iOS・Android）", "All Platforms (iOS · Android)")}</button>
          <button type="button" class="lineage-pill ${pf === "ios" ? "active" : ""}" data-app-plat="ios"> iOS (App Store)</button>
          <button type="button" class="lineage-pill ${pf === "android" ? "active" : ""}" data-app-plat="android">▶ Android (Google Play)</button>
        </div>
        ${renderGroup("法鼓山")}
        ${renderGroup("佛光山")}
      `;
    }

    return `
      <div class="section-bar">
        <h3>✨ ${L("AI 佛法釋疑", "AI Dharma Q&A")}</h3>
        <a href="https://ask.shengyen.org/" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="min-height:38px;padding:6px 14px;">${L("另開「問問聖嚴師父」全螢幕 ↗", "Open Ask Master Sheng Yen ↗")}</a>
      </div>
      ${subTabsHtml}

      <section class="ai-hero-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="hero-eyebrow" style="margin-bottom:6px;">${L("法鼓山官方 AI 佛法問答", "Official Dharma Drum Mountain AI")}</span>
            <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:1.25rem;">${L("問問聖嚴師父", "Ask Master Sheng Yen")}</h3>
          </div>
          <a href="https://ask.shengyen.org/" target="_blank" rel="noopener noreferrer" class="btn-primary" style="min-height:40px;padding:8px 16px;">${L("前往問問聖嚴師父 ↗", "Ask Master Sheng Yen ↗")}</a>
        </div>
        <p style="margin:8px 0 0;font-size:0.88rem;color:var(--text-secondary);line-height:1.7;">
          ${isEn() ? "Ask Master Sheng Yen is Dharma Drum Mountain's AI Q&A system, usable right in your browser on phone or computer — no app needed. Visit " : "「問問聖嚴師父」是法鼓山推出的 AI 問答系統，可直接透過網頁在手機或電腦使用（免下載 App），前往"}
          <a href="https://ask.shengyen.org/" target="_blank" rel="noopener noreferrer" style="color:var(--seal-red);text-decoration:underline;">${L("問問聖嚴師父（ask.shengyen.org）", "ask.shengyen.org")}</a>
          ${L("就能開始提問。", " to start asking questions.")}
        </p>
        <div class="ai-embed-frame-wrap">
          <iframe class="ai-embed-frame" src="https://ask.shengyen.org/" title="${L("問問聖嚴師父 AI 問答系統", "Ask Master Sheng Yen AI")}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
      </section>

      <div class="section-bar" style="margin-top:20px;">
        <h3>${L("更多佛教專業 AI 弘法與譯經工具", "More Buddhist AI & Translation Tools")}</h3>
      </div>

      <div class="ai-tools-grid">
        <article class="ai-tool-card">
          <span class="badge">${L("佛光山・經典翻譯", "Fo Guang Shan · Sutra Translation")}</span>
          <h4>FoGuang AI 2.0</h4>
          <p>
            ${L("由佛光山人間佛教研究院與 MITRA 打造，專攻佛教經典、《星雲大師全集》與人間佛教文獻翻譯；支援 OCR 辨識、詞義解析、譯稿品質評分、PDF/Word/圖片上傳與雙語對照下載。", "Built by the Fo Guang Shan Institute of Humanistic Buddhism with MITRA for translating Buddhist scriptures and Master Hsing Yun\u2019s complete works, with OCR, term analysis and bilingual downloads.")}
          </p>
          <a href="https://buddhist.fgu.edu.tw/zh_tw/News/%F0%9F%9A%80-FoGuang-AI-2-0-%E6%AD%A3%E5%BC%8F%E4%B8%8A%E7%B7%9A-%E8%AE%93%E4%BD%9B%E6%B3%95%E8%B5%B0%E5%90%91%E4%B8%96%E7%95%8C-82380348" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-align:center;">
            ${L("查看佛光大學佛教學院公告與入口 ↗", "Fo Guang University Buddhist Studies ↗")}
          </a>
        </article>

        <article class="ai-tool-card">
          <span class="badge badge-podcast">${L("國際佛光會・多語同步轉譯", "BLIA · Multilingual Interpretation")}</span>
          <h4>${L("Vurbo.ai 佛教專業版（Buddhist 4.0）", "Vurbo.ai Buddhist Edition (Buddhist 4.0)")}</h4>
          <p>
            ${L("由國際佛光會世界總會、佛光山人間佛教研究院與愛比科技合作開發，整合佛教專有名詞詞彙庫，專為海外弘法與多語同步即時轉譯打造。", "Developed by BLIA World Headquarters and partners with a Buddhist terminology database for multilingual live interpretation worldwide.")}
          </p>
          <a href="https://vurbo.ai/" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-align:center;">
            ${L("前往 Vurbo.ai 官網 ↗", "Visit Vurbo.ai ↗")}
          </a>
        </article>
      </div>
    `;
  }

  /* ========================================================================
     主視圖 3：我的收藏・紀錄・自行新增與備份
     ======================================================================== */
  function renderMyView() {
    const all = getAllSeries();
    const notes = Object.entries(appState.user.notes || {}).filter(([, n]) => n && n.text);
    const noteCards = notes.map(([sid, n]) => {
      const s = all.find((x) => x.id === sid);
      return `<article class="simple-card" data-open-series="${escapeHtml(sid)}" style="cursor:pointer;">
        <h4 class="series-title">${escapeHtml(s ? s.title : sid)}</h4>
        <p class="series-meta">${escapeHtml(n.text.slice(0, 80))}${n.text.length > 80 ? "…" : ""}</p>
      </article>`;
    }).join("");
    return `
      <div class="section-bar"><h3>${L("我的修學", "My Practice")}</h3></div>
      <section class="group-block">
        <div class="group-block-head"><h3>${L("AI 工具與 App", "AI Tools & Apps")}</h3></div>
        <div class="controls-row">
          <button type="button" class="btn-primary" data-my-go="ai">${L("AI 佛法釋疑", "AI Dharma Q&A")}</button>
          <button type="button" class="btn-secondary" data-my-go="apps">${L("精選佛法 App", "Buddhist Apps")}</button>
        </div>
      </section>
      <section class="group-block">
        <div class="group-block-head"><h3>${L("設定", "Settings")}</h3></div>
        <div class="controls-row">
          <button type="button" class="btn-secondary" data-my-setting="lang">${L("語言：繁／简／EN", "Language: 繁 / 简 / EN")}</button>
          <button type="button" class="btn-secondary" data-my-setting="theme">${L("風格：夜間／日間／柔和", "Theme: Night / Day / Soft")}</button>
          <button type="button" class="btn-secondary" data-my-setting="font">${L("文字大小", "Text Size")}</button>
          <button type="button" class="btn-secondary" data-my-setting="install">${L("安裝 App", "Install App")}</button>
        </div>
      </section>
      ${notes.length ? `<section class="group-block"><div class="group-block-head"><h3>${L("我的筆記", "My Notes")} (${notes.length})</h3></div><div class="cards-grid">${noteCards}</div></section>` : ""}
      ${renderStudyView()}
    `;
  }

  function renderStudyView() {
    const all = getAllSeries();
    const favs = all.filter((s) => isFavorite(s.id));
    const recents = all
      .filter((s) => appState.user.progress[s.id] && appState.user.progress[s.id].lastWatchedAt)
      .sort((a, b) => appState.user.progress[b.id].lastWatchedAt - appState.user.progress[a.id].lastWatchedAt)
      .slice(0, 8);

    return `
      <div class="section-bar">
        <h3>${L("我的收藏與收聽紀錄", "My Favorites & Listening History")}</h3>
        <button type="button" class="btn-primary" id="openCustomFromStudyBtn">${L("新增 YouTube 連結", "Add a YouTube Link")}</button>
      </div>

      <section class="group-block">
        <div class="group-block-head"><h3>${L("已收藏", "Favorites")} (${favs.length})</h3></div>
        ${
          favs.length > 0
            ? `<div class="cards-grid">${favs.map(renderSimpleCard).join("")}</div>`
            : `<p style="margin:0;color:var(--text-muted);">${L("點選卡片右上角的「☆」即可把常聽的念佛或講經收入此處。", "Tap the ☆ at the top right of a card to save your regular Buddha-recitation or lecture series here.")}</p>`
        }
      </section>

      <section class="group-block">
        <div class="group-block-head"><h3>${L("最近播放", "Recently Played")} (${recents.length})</h3></div>
        ${
          recents.length > 0
            ? `<div class="cards-grid">${recents.map(renderSimpleCard).join("")}</div>`
            : `<p style="margin:0;color:var(--text-muted);">${L("尚未有播放紀錄。", "No listening history yet.")}</p>`
        }
      </section>

      <section class="group-block">
        <div class="group-block-head"><h3>${L("備份與安裝說明", "Backup & Install")}</h3></div>
        <div class="controls-row">
          <button type="button" class="btn-secondary" id="exportDataBtn">${L("匯出備份", "Export Backup")}</button>
          <label class="btn-secondary" style="cursor:pointer;">
            ${L("還原備份", "Restore Backup")}
            <input type="file" id="importDataInput" accept=".json" style="display:none;" />
          </label>
          <button type="button" class="btn-secondary" id="openInstallFromStudyBtn">${L("App 安裝與關螢幕說明", "Install & Screen-Off Guide")}</button>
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
                <button type="button" class="btn-ghost" data-delete-custom="${escapeHtml(s.id)}" style="color:var(--seal-red);padding:4px 10px;min-height:36px;">${L("移除", "Remove")}</button>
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

    const sleepLabel = appState.sleepTimerMinutes > 0 ? `${appState.sleepTimerMinutes}分後停` : L("定時關閉", "Sleep timer");

    return `
      <div class="player-top-bar">
        <button type="button" class="btn-secondary" id="backToBrowseBtn">${L("← 返回", "← Back")}</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-secondary" data-fav-id="${escapeHtml(series.id)}">${fav ? L("★ 已收藏", "★ Favorited") : L("☆ 收藏", "☆ Favorite")}</button>
          ${safeHttpUrl(series.rssUrl) ? `<a href="${escapeHtml(safeHttpUrl(series.rssUrl))}" target="_blank" rel="noopener noreferrer" class="btn-secondary">官方 RSS</a>` : ""}
        </div>
      </div>

      <div class="player-grid">
        <div>
          <section class="player-card" id="playerCard">
            <div class="podcast-studio-stage">
              <div class="podcast-stage-top">
                <div class="podcast-cover-seal">${escapeHtml(master.seal)}</div>
                <div style="min-width:0;flex:1;">
                  <div class="podcast-live-badge">${L("原生純音播客・關螢幕可續播", "Native audio podcast · screen-off playback")}</div>
                  <h2 class="podcast-ep-heading" id="podcastEpHeading">${escapeHtml(epObj ? epObj.title : series.title)}</h2>
                  <p class="podcast-ep-sub">${escapeHtml(master.name)} ・ ${isEn() ? `Episode ${currentEp} / ${totalEps}` : `第 ${currentEp} / ${totalEps} 集`}</p>
                </div>
              </div>

              <div class="audio-progress-area">
                <input type="range" id="audioSeekSlider" class="audio-seek-slider" min="0" max="${durSec > 0 ? Math.floor(durSec) : 100}" value="${Math.floor(curSec)}" aria-label="${L("音檔播放進度", "Audio progress")}" />
                <div class="audio-time-row">
                  <span id="audioCurrentTime">${formatAudioTime(curSec)}</span>
                  <span id="audioDurationTime">${durSec > 0 ? formatAudioTime(durSec) : escapeHtml((epObj && epObj.duration) || "--:--")}</span>
                </div>
              </div>

              <div class="audio-main-transport">
                <button type="button" class="audio-skip-btn" id="audioBack15Btn">-15s</button>
                <button type="button" class="audio-play-big-btn" id="audioPlayPauseBtn" aria-label="${L("播放或暫停", "Play or pause")}">${isPlaying ? "⏸" : "▶"}</button>
                <button type="button" class="audio-skip-btn" id="audioFwd30Btn">+30s</button>
              </div>

              <div class="audio-volume-row" aria-label="${L("純音音量調整", "Audio volume")}">
                <button type="button" class="audio-vol-btn" id="audioMuteBtn" aria-label="${L("靜音或恢復音量", "Mute or unmute")}">${(audioEl && audioEl.muted) || (appState.user.audioVolume ?? 100) === 0 ? "靜" : "音"}</button>
                <button type="button" class="audio-vol-btn" id="audioVolDownBtn" aria-label="${L("降低音量", "Volume down")}">－</button>
                <input type="range" id="audioVolumeSlider" class="audio-vol-slider" min="0" max="100" step="5" value="${audioEl && audioEl.muted ? 0 : (appState.user.audioVolume ?? 100)}" aria-label="${L("音量滑桿", "Volume slider")}" />
                <button type="button" class="audio-vol-btn" id="audioVolUpBtn" aria-label="${L("提高音量", "Volume up")}">＋</button>
                <span class="audio-vol-pct" id="audioVolPct">${audioEl && audioEl.muted ? "0%" : `${appState.user.audioVolume ?? 100}%`}</span>
              </div>
            </div>

            <div class="player-controls">
              <div class="controls-row">
                <button type="button" class="btn-secondary" id="prevEpBtn" ${currentEp <= 1 ? "disabled" : ""}>${L("上一集", "← Previous")}</button>
                <strong style="font-size:0.94rem;">${isEn() ? `Episode ${currentEp} / ${totalEps}` : `第 ${currentEp} / ${totalEps} 集`}</strong>
                <button type="button" class="btn-secondary" id="nextEpBtn" ${currentEp >= totalEps ? "disabled" : ""}>${L("下一集", "Next →")}</button>
              </div>

              <div class="controls-row">
                <button type="button" class="btn-secondary ${appState.audioLoopOne ? "btn-loop-active" : ""}" id="toggleLoopOneBtn">
                  ${appState.audioLoopOne ? L("單集循環中", "Looping this episode") : L("單集循環", "Loop episode")}
                </button>
                <button type="button" class="btn-secondary" id="sleepTimerBtn">${sleepLabel}</button>
                <button type="button" class="${isEpDone ? "btn-primary" : "btn-secondary"}" id="toggleEpDoneBtn">
                  ${isEpDone ? L("✓ 已聽完", "✓ Finished") : L("標記聽完", "Mark finished")}
                </button>
                <div class="speed-pills" title="${L("調整語速", "Playback speed")}">
                  ${[0.75, 1, 1.25, 1.5, 2]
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
            <summary>${L("聞思筆記（點擊展開記錄心得）", "Study Notes (tap to open)")}</summary>
            <textarea id="lectureNoteInput" class="notes-textarea" placeholder="${L("記下法語或修持心得（自動存檔）……", "Write down a teaching or practice note (auto-saved)…")}">${escapeHtml(noteObj.text)}</textarea>
            <div style="margin-top:8px;font-size:0.78rem;color:var(--text-muted);" id="noteSavedStatus">
              ${noteObj.updatedAt ? `上次儲存：${formatDate(noteObj.updatedAt)}` : L("輸入後自動儲存", "Auto-saves as you type")}
            </div>
          </details>
        </div>

        <aside class="episode-panel">
          <div class="episode-panel-head">
            <h3>${L("集數音檔目錄", "Episode List")}</h3>
            <span class="badge badge-done">${L("已完成", "Finished")} ${prog.doneCount}/${totalEps}</span>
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
        ? L(`目前播放：${epObj ? epObj.title : ""}`, `Now playing: ${epObj ? epObj.title : ""}`)
        : series.type === "channel"
        ? `${master.name} 官方頻道專區`
        : L(`目前播放：第 ${currentEp} 集${appState.liveVideoTitle ? ` — ${appState.liveVideoTitle}` : ""}`, `Now playing: Episode ${currentEp}${appState.liveVideoTitle ? ` — ${appState.liveVideoTitle}` : ""}`);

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
            <p style="margin:0;opacity:0.85;">${L("請點下方按鈕前往 YouTube 官方頻道挑選播放", "Tap below to choose a video on the official YouTube channel")}</p>
            <a href="${escapeHtml(safeHttpUrl(watchUrl) || "#")}" target="_blank" rel="noopener noreferrer" class="btn-primary">▶ ${L("開啟 YouTube 官方頻道 ↗", "Open Official YouTube Channel ↗")}</a>
          </div>`
        : `
          <div id="yt-player-mount"></div>
          <div id="aiSubOverlay" class="ai-sub-overlay" aria-live="off"></div>
          <div class="podcast-dim-overlay">
            <div style="font-family:var(--font-serif);font-size:1.25rem;">${L("純聽省電模式", "Audio-Only Mode")}</div>
            <div style="font-size:0.86rem;opacity:0.82;">${L("畫面已調暗防誤觸，聲音持續播放中", "Screen dimmed to prevent accidental taps; audio keeps playing")}</div>
            <button type="button" class="btn-secondary" id="exitPodcastModeBtn" style="color:#1d1915;background:#faf6ee;min-height:40px;padding:6px 16px;">${L("恢復顯示畫面", "Show Screen Again")}</button>
          </div>`;

    return `
      <div class="player-top-bar">
        <button type="button" class="btn-secondary" id="backToBrowseBtn">${L("← 返回", "← Back")}</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-secondary" data-fav-id="${escapeHtml(series.id)}">${fav ? L("★ 已收藏", "★ Favorited") : L("☆ 收藏", "☆ Favorite")}</button>
          <a id="openYoutubeLink" href="${escapeHtml(safeHttpUrl(watchUrl) || "#")}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            ${L("於 YouTube 開啟", "Open on YouTube")}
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
              <div class="video-seek-bar">
                <button type="button" class="seek-btn" id="ytSeekBackBtn">⏪ ${L("倒轉 15 秒", "Back 15s")}</button>
                <button type="button" class="seek-btn" id="ytSeekFwdBtn">${L("快轉 15 秒", "Forward 15s")} ⏩</button>
              </div>
              ${isEn() ? `<div class="podcast-tip-bar"><span>💬 English subtitles turn on automatically (auto-translated when only Chinese captions exist). If the CC icon is grey, this video has no caption track at all.</span></div>` : ""}
              <div class="podcast-tip-bar">
                <span>${L("需要純聽省電或關螢幕背景收聽？", "Want audio-only or screen-off listening?")}</span>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="tool-btn" id="togglePodcastModeBtn">
                    ${appState.podcastMode ? L("恢復影片", "Show Video") : L("純聽省電", "Audio Only")}
                  </button>
                  <button type="button" class="tool-btn tool-btn-accent" id="openPodcastGuideBtn">
                    ${L("關螢幕說明", "Screen-Off Guide")}
                  </button>
                </div>
              </div>

              <div class="player-controls">
                <div class="controls-row">
                  <button type="button" class="btn-secondary" id="prevEpBtn" ${currentEp <= 1 ? "disabled" : ""}>${L("上一集", "← Previous")}</button>
                  <strong style="font-size:0.95rem;">${isEn() ? `Episode ${currentEp} / ${totalEps}` : `第 ${currentEp} / ${totalEps} ${series.type === "collection" && !series.lectureSeries ? "首" : "集"}`}</strong>
                  <button type="button" class="btn-secondary" id="nextEpBtn" ${currentEp >= totalEps ? "disabled" : ""}>${L("下一集", "Next →")}</button>
                </div>

                <div class="controls-row">
                  <button type="button" class="${isEpDone ? "btn-primary" : "btn-secondary"}" id="toggleEpDoneBtn">
                    ${isEpDone ? L("✓ 已聽完", "✓ Finished") : L("標記聽完", "Mark finished")}
                  </button>
                  <div class="speed-pills" title="${L("調整語速", "Playback speed")}">
                    ${[0.75, 1, 1.25, 1.5, 2]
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
            <summary>${L("聞思筆記（點擊展開記錄心得）", "Study Notes (tap to open)")}</summary>
            <textarea id="lectureNoteInput" class="notes-textarea" placeholder="${L("記下喜歡的法語或修持心得（會自動存檔）……", "Write down a favorite teaching or practice note (auto-saved)…")}">${escapeHtml(noteObj.text)}</textarea>
            <div style="margin-top:8px;font-size:0.78rem;color:var(--text-muted);" id="noteSavedStatus">
              ${noteObj.updatedAt ? `上次儲存：${formatDate(noteObj.updatedAt)}` : L("輸入後自動儲存", "Auto-saves as you type")}
            </div>
          </details>
        </div>

        <aside class="episode-panel">
          <div class="episode-panel-head">
            <h3>${series.type === "collection" && !series.lectureSeries ? L("點選版本切換播放", "Tap a version to switch") : L("點選集數切換", "Tap an episode to switch")}</h3>
            <span class="badge badge-done">${L("已完成", "Finished")} ${prog.doneCount}/${totalEps}</span>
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
              : `<a href="${escapeHtml(safeHttpUrl(watchUrl) || "#")}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-block">${L("在 YouTube 觀看更多 ↗", "Watch More on YouTube ↗")}</a>`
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

  function applyAudioVolume(volPercent, fromUser) {
    const audio = getAudioEl();
    const clamped = Math.min(100, Math.max(0, Math.round(Number(volPercent) || 0)));
    appState.user.audioVolume = clamped;
    saveUserState();

    if (audio) {
      audio.muted = clamped === 0;
      const targetVol = clamped / 100;
      try {
        audio.volume = targetVol;
      } catch (e) {}
      // iPhone Safari 系統限制網頁直接修改 audio.volume，若偵測未生效給予友善提醒
      if (fromUser && clamped > 0 && clamped < 100 && Math.abs(audio.volume - targetVol) > 0.05) {
        showToast(L("iPhone 請同步按機身側邊音量鍵調整大小聲", "On iPhone, use the side volume buttons"));
      }
    }

    const slider = document.getElementById("audioVolumeSlider");
    const pct = document.getElementById("audioVolPct");
    const muteBtn = document.getElementById("audioMuteBtn");
    if (slider) slider.value = String(clamped);
    if (pct) pct.textContent = `${clamped}%`;
    if (muteBtn) muteBtn.textContent = clamped === 0 ? "靜" : "音";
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
    if (ppBtn) ppBtn.textContent = audio.paused ? L("播放", "Play") : L("暫停", "Pause");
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
      applyAudioVolume(appState.user.audioVolume ?? 100, false);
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
      if (ppBtn) ppBtn.textContent = audio.paused ? L("播放", "Play") : L("暫停", "Pause");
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

      // 若開啟單集循環（適合念佛／持咒／頌缽），關螢幕狀態下無縫重播本首
      if (appState.audioLoopOne) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
        return;
      }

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
      showToast(L("已取消睡眠定時", "Sleep timer off"));
    } else {
      appState.sleepTimerEndAt = Date.now() + next * 60 * 1000;
      showToast(L(`已設定 ${next} 分鐘後自動暫停播放`, `Sleep timer: pause in ${next} min`));
      sleepInterval = setInterval(() => {
        if (Date.now() >= appState.sleepTimerEndAt) {
          const audio = getAudioEl();
          if (audio) audio.pause();
          appState.sleepTimerMinutes = 0;
          appState.sleepTimerEndAt = 0;
          clearInterval(sleepInterval);
          showToast(L("定時時間已到，已自動暫停播放", "Sleep timer reached — playback paused"));
          const btn = document.getElementById("sleepTimerBtn");
          if (btn) btn.textContent = L("定時關閉", "Sleep timer");
        }
      }, 5000);
    }

    const btn = document.getElementById("sleepTimerBtn");
    if (btn) btn.textContent = next > 0 ? `${next}分後停` : L("定時關閉", "Sleep timer");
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
        hl: isEn() ? "en" : "zh-TW",
        cc_lang_pref: isEn() ? "en" : "zh-TW",
        cc_load_policy: isEn() ? 1 : 0,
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
              applyEnglishCaptions(ev.target);
              syncFromPlayer(series, ev.target);
              const prog = ensureProgressObj(series.id);
              const savedSec = prog.positions && prog.positions[episode];
              if (savedSec && savedSec > 10) {
                const dur = ev.target.getDuration ? ev.target.getDuration() : 0;
                if (!dur || savedSec < dur - 15) {
                  ev.target.seekTo(savedSec, true);
                  showToast(L(`已接續上次進度 ${Math.floor(savedSec / 60)}:${String(Math.floor(savedSec % 60)).padStart(2, "0")}`, `Resumed from ${Math.floor(savedSec / 60)}:${String(Math.floor(savedSec % 60)).padStart(2, "0")}`));
                }
              }
            } catch (e) {}
          },
          onStateChange: (ev) => {
            try {
              if (ev.data === window.YT.PlayerState.PLAYING || ev.data === window.YT.PlayerState.CUED) {
                syncFromPlayer(series, ev.target);
                applyEnglishCaptions(ev.target);
              }
              if (ev.data === window.YT.PlayerState.PAUSED) saveVideoPosition(series, ev.target);
              if (ev.data === window.YT.PlayerState.ENDED) {
                const prog = ensureProgressObj(series.id);
                if (prog.positions) delete prog.positions[appState.activeEpisode];
                saveUserState();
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


  function saveVideoPosition(series, player) {
    try {
      if (!player || typeof player.getCurrentTime !== "function") return;
      const sec = Math.floor(player.getCurrentTime() || 0);
      const dur = player.getDuration ? player.getDuration() : 0;
      if (sec < 10 || (dur && sec > dur - 15)) return;
      const prog = ensureProgressObj(series.id);
      if (!prog.positions) prog.positions = {};
      prog.positions[appState.activeEpisode] = sec;
      prog.lastWatchedAt = Date.now();
      saveUserState();
    } catch (e) {}
  }
  setInterval(() => {
    if (appState.view === "player" && ytPlayer && typeof ytPlayer.getPlayerState === "function") {
      try {
        if (ytPlayer.getPlayerState() === 1) {
          const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
          if (series) saveVideoPosition(series, ytPlayer);
        }
      } catch (e) {}
    }
  }, 5000);
  // AI 英文字幕疊加（英文模式 + 有字幕資料的影片）
  setInterval(() => {
    const el = document.getElementById("aiSubOverlay");
    if (!el) return;
    if (!isEn() || appState.view !== "player" || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function" || typeof ytPlayer.getVideoData !== "function") { el.textContent = ""; el.style.display = "none"; return; }
    let vid = "";
    try { vid = (ytPlayer.getVideoData() || {}).video_id || ""; } catch (e) {}
    const subs = window.DHARMA_AI_SUBS && window.DHARMA_AI_SUBS[vid];
    if (!subs || !subs.length) { el.textContent = ""; el.style.display = "none"; return; }
    const now = ytPlayer.getCurrentTime() || 0;
    const seg = subs.find((s) => now >= s.start && now <= s.end + 0.4);
    el.textContent = seg ? seg.en : "";
    el.style.display = seg && seg.en ? "block" : "none";
  }, 300);
  window.addEventListener("beforeunload", () => {
    if (ytPlayer && appState.activeSeriesId) {
      const series = getAllSeries().find((s) => s.id === appState.activeSeriesId);
      if (series) saveVideoPosition(series, ytPlayer);
    }
  });

  // 英文介面：自動開啟字幕並即時翻譯為英文（無英文字幕時用中文自動字幕翻譯）
  function applyEnglishCaptions(player) {
    if (!isEn() || !player || typeof player.loadModule !== "function") return;
    const trySet = () => {
      try {
        player.loadModule("captions");
        const tracks = player.getOption("captions", "tracklist") || [];
        if (!tracks.length) return false;
        const enTrack = tracks.find((x) => (x.languageCode || "").startsWith("en"));
        const zhTrack = tracks.find((x) => (x.languageCode || "").startsWith("zh")) || tracks[0];
        if (enTrack) {
          player.setOption("captions", "track", { languageCode: enTrack.languageCode });
        } else if (zhTrack) {
          player.setOption("captions", "track", { languageCode: zhTrack.languageCode, translationLanguage: { languageCode: "en", languageName: "English" } });
        }
        player.setOption("captions", "fontSize", 1);
        return true;
      } catch (e) { return false; }
    };
    if (trySet()) return;
    // 字幕模組載入較慢，定時重試並監聽 API 變化
    [600, 1500, 3000, 5000, 8000].forEach((ms) => setTimeout(trySet, ms));
    try {
      if (typeof player.addEventListener === "function" && !player.__ccHooked) {
        player.__ccHooked = true;
        player.addEventListener("onApiChange", () => setTimeout(trySet, 300));
      }
    } catch (e) {}
  }

  function renderFallbackIframe(mountEl, series, episode) {
    let src = "";
    if (series.type === "collection") {
      const epObj = getCollectionEpisode(series, episode);
      if (epObj && epObj.videoId) {
        src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(epObj.videoId)}?playsinline=1&rel=0&hl=${isEn() ? "en" : "zh-TW"}${isEn() ? "&cc_load_policy=1&cc_lang_pref=en" : ""}`;
      }
    } else if (series.type === "playlist" && series.playlistId) {
      src = `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(series.playlistId)}&index=${Math.max(1, episode || 1)}&playsinline=1&rel=0&hl=${isEn() ? "en" : "zh-TW"}${isEn() ? "&cc_load_policy=1&cc_lang_pref=en" : ""}`;
    } else if (series.videoId) {
      src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(series.videoId)}?playsinline=1&rel=0&hl=${isEn() ? "en" : "zh-TW"}${isEn() ? "&cc_load_policy=1&cc_lang_pref=en" : ""}`;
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
        if (line) line.textContent = L(`目前播放：第 ${appState.activeEpisode} 集 — ${data.title}`, `Now playing: Episode ${appState.activeEpisode} — ${data.title}`);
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
      if (!silent) showToast(L(`已完成第 ${episode} 集 ✓`, `Episode ${episode} finished ✓`));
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
      showToast(L("已取消完成標記", "Finished mark removed"));
    } else {
      p.completedEpisodes.push(episode);
      p.completedEpisodes.sort((a, b) => a - b);
      showToast(L("隨喜功德！已標記聽完 ✓", "Marked as finished ✓"));
    }
    saveUserState();
    renderCurrentView(true);
  }


  // 直播共修站內播放（嵌入影片，不跳出網站）
  function openLivePlayer(ev) {
    const url = safeHttpUrl(ev.url) || "";
    let embed = "";
    const vid = (url.match(/[?&]v=([\w-]{6,})/) || url.match(/youtu\.be\/([\w-]{6,})/) || url.match(/youtube\.com\/live\/([\w-]{6,})/) || [])[1];
    const list = (url.match(/[?&]list=([\w-]+)/) || [])[1];
    if (vid) embed = `https://www.youtube-nocookie.com/embed/${vid}?playsinline=1&rel=0&autoplay=1&hl=${isEn() ? "en" : "zh-TW"}${isEn() ? "&cc_load_policy=1&cc_lang_pref=en" : ""}`;
    else if (list) embed = `https://www.youtube-nocookie.com/embed/videoseries?list=${list}&playsinline=1&rel=0&autoplay=1`;
    else if (url.includes("facebook.com")) embed = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true`;
    if (!embed) { openLiveMeetingModal(ev); return; }
    closeLecturePlayer();
    const wrap = document.createElement("div");
    wrap.id = "lecturePlayerModal"; wrap.className = "modal-backdrop open"; wrap.setAttribute("role", "dialog");
    wrap.innerHTML = `
      <div class="modal-box" style="max-width:920px;width:94vw;">
        <div class="modal-head">
          <h3>${escapeHtml(liveTitleName(ev))}</h3>
          <button type="button" class="btn-ghost" id="closeLecturePlayerBtn">${L("關閉", "Close")}</button>
        </div>
        <p class="series-meta" style="margin:0 0 10px;">${escapeHtml(liveOrgName(ev))} ・ ${escapeHtml(liveTimeText(ev, false))}</p>
        <div style="position:relative;padding-top:56.25%;background:#000;border-radius:12px;overflow:hidden;">
          <iframe src="${embed}" title="${escapeHtml(liveTitleName(ev))}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click", (e) => { if (e.target === wrap) closeLecturePlayer(); });
    const btn = document.getElementById("closeLecturePlayerBtn");
    if (btn) btn.addEventListener("click", closeLecturePlayer);
  }

  // 系列講座站內播放（嵌入 YouTube，不跳出網站）
  function openLecturePlayer(videoId, title, group) {
    closeLecturePlayer();
    const wrap = document.createElement("div");
    wrap.id = "lecturePlayerModal";
    wrap.className = "modal-backdrop open";
    wrap.setAttribute("role", "dialog");
    wrap.innerHTML = `
      <div class="modal-box" style="max-width:920px;width:94vw;">
        <div class="modal-head">
          <h3>${escapeHtml(title || "")}</h3>
          <button type="button" class="btn-ghost" id="closeLecturePlayerBtn">${L("關閉", "Close")}</button>
        </div>
        <p class="series-meta" style="margin:0 0 10px;">${escapeHtml(group || "")}</p>
        <div style="position:relative;padding-top:56.25%;background:#000;border-radius:12px;overflow:hidden;">
          <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?playsinline=1&rel=0&autoplay=1&hl=${isEn() ? "en" : "zh-TW"}${isEn() ? "&cc_load_policy=1&cc_lang_pref=en" : ""}" title="${escapeHtml(title || "")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe>
        </div>
        <div class="modal-actions" style="margin-top:14px;">
          <a class="btn-secondary" href="https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">${L("於 YouTube 開啟 ↗", "Open on YouTube ↗")}</a>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click", (e) => { if (e.target === wrap) closeLecturePlayer(); });
    const btn = document.getElementById("closeLecturePlayerBtn");
    if (btn) btn.addEventListener("click", closeLecturePlayer);
  }
  function closeLecturePlayer() {
    const el = document.getElementById("lecturePlayerModal");
    if (el) el.remove();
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
    if (ytPlayer) saveVideoPosition(series, ytPlayer);
    const restorePos = () => {
      const prog = ensureProgressObj(series.id);
      const savedSec = prog.positions && prog.positions[clamped];
      if (savedSec && savedSec > 10 && ytPlayer && typeof ytPlayer.seekTo === "function") {
        setTimeout(() => { try { ytPlayer.seekTo(savedSec, true); } catch (e) {} }, 1200);
      }
    };

    if (series.type === "collection" && ytPlayer && typeof ytPlayer.loadVideoById === "function") {
      const epObj = getCollectionEpisode(series, clamped);
      if (epObj && epObj.videoId) {
        try {
          ytPlayer.loadVideoById(epObj.videoId);
          restorePos();
          renderCurrentView(true);
          return;
        } catch (e) {}
      }
    }

    if (series.type === "playlist" && ytPlayer && typeof ytPlayer.playVideoAt === "function") {
      try {
        ytPlayer.playVideoAt(clamped - 1);
        restorePos();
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
    let activeTab = appState.view === "player" ? appState.previousBrowseView : appState.view;
    if (activeTab === "ai" || activeTab === "study") activeTab = "my";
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
          toggleDoneBtn.textContent = isDone ? L("✓ 已聽完", "✓ Finished") : L("○ 標記聽完", "○ Mark finished");
          toggleDoneBtn.className = isDone ? "btn-primary" : "btn-secondary";
        }
        if (nowLine) {
          nowLine.textContent =
            series.type === "collection"
              ? L(`目前播放：${epObj ? epObj.title : ""}`, `Now playing: ${epObj ? epObj.title : ""}`)
              : L(`目前播放：第 ${currentEp} 集${appState.liveVideoTitle ? ` — ${appState.liveVideoTitle}` : ""}`, `Now playing: Episode ${currentEp}${appState.liveVideoTitle ? ` — ${appState.liveVideoTitle}` : ""}`);
        }
        if (ytLink) ytLink.href = buildYouTubeWatchUrl(series, currentEp);
        if (favBtn) favBtn.textContent = isFavorite(series.id) ? L("★ 已收藏", "★ Favorited") : L("☆ 收藏", "☆ Favorite");

        const strongLabel = root.querySelector(".player-controls strong");
        if (strongLabel) {
          strongLabel.textContent = isEn() ? `Episode ${currentEp} / ${prog.total}` : L(`第 ${currentEp} / ${prog.total} ${series.type === "collection" ? "首" : "集"}`, "");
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
    else if (appState.view === "library") html = renderLibraryView();
    else if (appState.view === "live") html = renderLiveView();
    else if (appState.view === "ai") html = renderAiView();
    else if (appState.view === "my" || appState.view === "study") html = renderMyView();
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
    if (appState.user.lang === "zh-Hans" && window.DHARMA_I18N) {
      window.DHARMA_I18N.convertDomToSimplified(root);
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
    bindMarquees(root);

    root.querySelectorAll("[data-lecture-video]").forEach((el) => {
      el.addEventListener("click", () => openLecturePlayer(el.getAttribute("data-lecture-video"), el.getAttribute("data-lecture-title"), el.getAttribute("data-lecture-group")));
    });

    root.querySelectorAll("[data-lib-detail]").forEach((el) => el.addEventListener("click", () => { appState.libraryDetailId = el.getAttribute("data-lib-detail"); renderCurrentView(); window.scrollTo({top:0}); }));
    root.querySelectorAll("[data-lib-cat]").forEach((el) => el.addEventListener("click", () => { appState.libraryCategory = el.getAttribute("data-lib-cat"); appState.libraryQuery = ""; renderCurrentView(); }));
    root.querySelectorAll("[data-lib-fav]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); const lib = loadLibState(); const id = el.getAttribute("data-lib-fav"); const i = lib.favs.indexOf(id); if (i >= 0) lib.favs.splice(i, 1); else lib.favs.push(id); saveLibState(lib); showToast(i >= 0 ? L("已取消收藏", "Removed from favorites") : L("已加入收藏", "Added to favorites")); renderCurrentView(); }));
    root.querySelectorAll("[data-lib-read]").forEach((el) => el.addEventListener("click", () => { const lib = loadLibState(); lib.lastRead = el.getAttribute("data-lib-read"); if (!lib.progress[lib.lastRead]) lib.progress[lib.lastRead] = 5; saveLibState(lib); }));
    const libBack = document.getElementById("libBackBtn");
    if (libBack) libBack.addEventListener("click", () => { appState.libraryDetailId = null; renderCurrentView(); });
    const libInput = document.getElementById("libSearchInput");
    const doLibSearch = () => { appState.libraryQuery = libInput ? libInput.value : ""; appState.libraryDetailId = null; renderCurrentView(); const i2 = document.getElementById("libSearchInput"); if (i2) { i2.focus(); i2.setSelectionRange(i2.value.length, i2.value.length); } };
    const libBtn = document.getElementById("libSearchBtn");
    if (libBtn) libBtn.addEventListener("click", doLibSearch);
    if (libInput) libInput.addEventListener("keydown", (e) => { if (e.key === "Enter") doLibSearch(); });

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

    // 108 自在語點擊換句＋移入暫停
    const qStage = document.getElementById("quote108Stage");
    if (qStage) {
      qStage.addEventListener("mouseenter", () => { appState.quotePaused = true; });
      qStage.addEventListener("mouseleave", () => { appState.quotePaused = false; });
      qStage.addEventListener("click", () => advanceQuote108(true));
    }

    // 三行最新動態公告欄移入暫停＋點擊前往對應分頁
    const newsBoard = document.getElementById("newsBoard");
    if (newsBoard) {
      newsBoard.addEventListener("mouseenter", () => { appState.newsPaused = true; });
      newsBoard.addEventListener("mouseleave", () => { appState.newsPaused = false; });
      newsBoard.addEventListener("click", (e) => {
        const row = e.target.closest("[data-news-idx]");
        if (!row) return;
        const idx = Number(row.getAttribute("data-news-idx")) || 0;
        const vis = getVisibleNewsItems();
        const cur = vis[idx];
        if (cur && cur.targetView) {
          appState.view = cur.targetView;
          if (cur.targetSub) appState.lectureSubView = cur.targetSub;
          if (cur.targetAiSub) appState.aiSubView = cur.targetAiSub;
          if (cur.targetLiveId) appState.liveTab = "upcoming";
          renderCurrentView();
          if (cur.targetLiveId) {
            const card = document.querySelector(`[data-live-card-id="${cur.targetLiveId}"]`);
            if (card) {
              card.scrollIntoView({ behavior: "smooth", block: "center" });
              card.classList.add("live-card-highlight");
              setTimeout(() => card.classList.remove("live-card-highlight"), 2600);
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
      });
    }

    // 我的頁：AI 入口與設定
    root.querySelectorAll("[data-my-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.aiSubView = btn.getAttribute("data-my-go");
        appState.view = "ai";
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    root.querySelectorAll("[data-my-setting]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-my-setting");
        const proxy = { lang: "langCycleBtn", theme: "themeToggleBtn", font: "fontCycleBtn", install: "openInstallBtn" }[k];
        const el = proxy && document.getElementById(proxy);
        if (el) el.click();
      });
    });

    // AI / 精選 App 子分頁與平台篩選
    root.querySelectorAll("[data-ai-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.aiSubView = btn.getAttribute("data-ai-sub");
        renderCurrentView();
      });
    });
    root.querySelectorAll("[data-app-plat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.appPlatformFilter = btn.getAttribute("data-app-plat");
        renderCurrentView();
      });
    });

    // 直播頁 Zoom/Meet 視窗與 .ics 提醒
    root.querySelectorAll("[data-open-meeting]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-meeting");
        const ev = (appState.liveEvents || []).find((x) => x.id === id);
        if (ev) openLiveMeetingModal(ev);
      });
    });
    root.querySelectorAll("[data-open-live]").forEach((el) => {
      el.addEventListener("click", () => {
        const ev = (appState.liveEvents || []).find((x) => x.id === el.getAttribute("data-open-live"));
        if (ev) openLivePlayer(ev);
      });
    });
    root.querySelectorAll("[data-ics-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-ics-id");
        const ev = (appState.liveEvents || []).find((x) => x.id === id);
        if (ev) downloadIcsReminder(ev);
      });
    });

    // 影片 ±15 秒快慢轉
    const ytBack = document.getElementById("ytSeekBackBtn");
    const ytFwd = document.getElementById("ytSeekFwdBtn");
    const seekYtBy = (delta) => {
      if (ytPlayer && typeof ytPlayer.getCurrentTime === "function" && typeof ytPlayer.seekTo === "function") {
        const cur = ytPlayer.getCurrentTime() || 0;
        ytPlayer.seekTo(Math.max(0, cur + delta), true);
        showToast(delta < 0 ? L("已倒轉 15 秒", "Back 15 seconds") : L("已快轉 15 秒", "Forward 15 seconds"));
      } else {
        showToast(L("請先按下影片播放後再使用快慢轉", "Press play first, then use seek"));
      }
    };
    if (ytBack) ytBack.addEventListener("click", () => seekYtBy(-15));
    if (ytFwd) ytFwd.addEventListener("click", () => seekYtBy(15));

    // 講經導覽一鍵進入講經分類
    root.querySelectorAll("[data-hero-lecture]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.view = "lectures";
        appState.lectureSubView = btn.getAttribute("data-hero-lecture");
        appState.selectedTopicId = btn.getAttribute("data-hero-topic") || null;
        appState.selectedMasterId = null;
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // 日常修持格式切換（全部 / 純音 / 影音）
    root.querySelectorAll("[data-practice-format]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.practiceFormat = btn.getAttribute("data-practice-format") || "all";
        renderCurrentView();
      });
    });

    // 直播大廳狀態切換
    root.querySelectorAll("[data-live-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.liveTab = btn.getAttribute("data-live-tab") || "upcoming";
        renderCurrentView();
      });
    });

    // 日常修持 6 大簡明按鈕
    root.querySelectorAll("[data-practice-tile]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const id = tile.getAttribute("data-practice-tile");
        appState.practiceSubFilter = appState.practiceSubFilter === id ? "all" : id;
        renderCurrentView();
      });
    });

    const showAllPractice = document.getElementById("showAllPracticeBtn");
    if (showAllPractice) {
      showAllPractice.addEventListener("click", () => {
        appState.practiceSubFilter = "all";
        renderCurrentView();
      });
    }

    // 法師講經 3 大頁籤切換（依法師 / 依主題 / 純音版）
    root.querySelectorAll("[data-lecture-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.lectureSubView = btn.getAttribute("data-lecture-sub");
        appState.selectedMasterId = null;
        appState.selectedTopicId = null;
        renderCurrentView();
      });
    });

    // 道場篩選（全部 / 法鼓山 / 佛光山 / 淨土其他）
    root.querySelectorAll("[data-master-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.masterGroupFilter = btn.getAttribute("data-master-group") || "all";
        appState.selectedMasterId = null;
        renderCurrentView();
      });
    });

    // 點入單一法師
    root.querySelectorAll("[data-select-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.selectedMasterId = btn.getAttribute("data-select-master");
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const backMasters = document.getElementById("backToMastersBtn");
    if (backMasters) {
      backMasters.addEventListener("click", () => {
        appState.selectedMasterId = null;
        renderCurrentView();
      });
    }

    // 點入單一主題
    root.querySelectorAll("[data-select-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.selectedTopicId = btn.getAttribute("data-select-topic");
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const backTopics = document.getElementById("backToTopicsBtn");
    if (backTopics) {
      backTopics.addEventListener("click", () => {
        appState.selectedTopicId = null;
        renderCurrentView();
      });
    }

    // 純音版內切換（講經播客 / 修持純音）
    root.querySelectorAll("[data-pod-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.podcastScope = btn.getAttribute("data-pod-scope") || "lectures";
        renderCurrentView();
      });
    });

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
    const clearSearch2 = document.getElementById("clearLectureSearchBtn2");
    if (clearSearch2) {
      clearSearch2.addEventListener("click", () => {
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

    // 純音檔音量控制（滑桿、－、＋、靜音）
    const volSlider = document.getElementById("audioVolumeSlider");
    if (volSlider) {
      volSlider.addEventListener("input", () => {
        applyAudioVolume(Number(volSlider.value), true);
      });
    }

    const volDown = document.getElementById("audioVolDownBtn");
    if (volDown) {
      volDown.addEventListener("click", () => {
        const cur = appState.user.audioVolume ?? 100;
        applyAudioVolume(cur - 10, true);
      });
    }

    const volUp = document.getElementById("audioVolUpBtn");
    if (volUp) {
      volUp.addEventListener("click", () => {
        const cur = appState.user.audioVolume ?? 100;
        applyAudioVolume(cur + 10, true);
      });
    }

    const muteBtn = document.getElementById("audioMuteBtn");
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        const audio = getAudioEl();
        const cur = appState.user.audioVolume ?? 100;
        if (cur === 0 || (audio && audio.muted)) {
          applyAudioVolume(cur > 0 ? cur : 80, false);
          showToast(L("已恢復聲音", "Sound on"));
        } else {
          if (audio) audio.muted = true;
          const slider = document.getElementById("audioVolumeSlider");
          const pct = document.getElementById("audioVolPct");
          if (slider) slider.value = "0";
          if (pct) pct.textContent = L("靜音", "Mute");
          muteBtn.textContent = "靜";
          showToast(L("已靜音", "Muted"));
        }
      });
    }

    const sleepBtn = document.getElementById("sleepTimerBtn");
    if (sleepBtn) {
      sleepBtn.addEventListener("click", cycleSleepTimer);
    }

    const loopBtn = document.getElementById("toggleLoopOneBtn");
    if (loopBtn) {
      loopBtn.addEventListener("click", () => {
        appState.audioLoopOne = !appState.audioLoopOne;
        loopBtn.classList.toggle("btn-loop-active", appState.audioLoopOne);
        loopBtn.textContent = appState.audioLoopOne ? L("單集循環中", "Looping this episode") : L("單集循環", "Loop episode");
        showToast(appState.audioLoopOne ? L("已開啟單集循環（念佛／持咒不斷播）", "Episode loop on (continuous chanting)") : L("已切換為自動播下一集", "Auto-play next episode on"));
      });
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
        showToast(L(`播放速度已設為 ${rate}x`, `Speed set to ${rate}x`));
      });
    });

    const togglePodcast = document.getElementById("togglePodcastModeBtn");
    const exitPodcast = document.getElementById("exitPodcastModeBtn");
    const togglePodcastFn = () => {
      appState.podcastMode = !appState.podcastMode;
      const card = document.getElementById("playerCard");
      if (card) card.classList.toggle("podcast-mode", appState.podcastMode);
      if (togglePodcast) togglePodcast.textContent = appState.podcastMode ? L("恢復影片", "Show Video") : L("純聽省電", "Audio Only");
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
        showToast(L("已匯出備份檔", "Backup exported"));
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
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid");
            const validThemes = ["dark", "light", "nordic"];
            const validLangs = ["zh-Hant", "zh-Hans", "en"];
            const validFonts = ["normal", "large", "xlarge"];
            appState.user = {
              ...cloneObj(DEFAULT_USER_STATE),
              theme: validThemes.includes(parsed.theme) ? parsed.theme : "dark",
              lang: validLangs.includes(parsed.lang) ? parsed.lang : "zh-Hant",
              fontSize: validFonts.includes(parsed.fontSize) ? parsed.fontSize : "normal",
              audioVolume: typeof parsed.audioVolume === "number" ? Math.max(0, Math.min(100, parsed.audioVolume)) : 100,
              favorites: Array.isArray(parsed.favorites) ? parsed.favorites.filter((x) => typeof x === "string") : [],
              progress: parsed.progress && typeof parsed.progress === "object" && !Array.isArray(parsed.progress) ? parsed.progress : {},
              notes: parsed.notes && typeof parsed.notes === "object" && !Array.isArray(parsed.notes) ? parsed.notes : {},
              customSeries: Array.isArray(parsed.customSeries)
                ? parsed.customSeries.filter((s) => s && typeof s === "object" && typeof s.id === "string" && typeof s.title === "string")
                : [],
              themeV2Migrated: true
            };
            saveUserState();
            applyAppearance();
            renderCurrentView();
            showToast(L("備份還原成功！", "Backup restored!"));
          } catch (err) {
            showToast(L("備份檔格式錯誤", "Invalid backup file"));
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
        showToast(L("已移除該自訂項目", "Custom item removed"));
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
    const theme = appState.user.theme || "dark";
    const lang = appState.user.lang || "zh-Hant";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-font-size", appState.user.fontSize || "normal");
    document.documentElement.setAttribute("lang", lang);
    document.title = tr("pageTitle");
    // 英文介面加入主畫面時顯示英文名稱
    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink) manifestLink.setAttribute("href", lang === "en" ? "./manifest-en.webmanifest" : "./manifest.webmanifest");
    const appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitle) appleTitle.setAttribute("content", lang === "en" ? "Dharma Ocean" : lang === "zh-Hans" ? "法海讲经阁" : "法海講經閣");
    const appName = document.querySelector('meta[name="application-name"]');
    if (appName) appName.setAttribute("content", lang === "en" ? "Dharma Ocean" : lang === "zh-Hans" ? "法海讲经阁" : "法海講經閣");

    const themeLabels = { dark: tr("themeDark"), light: tr("themeLight"), nordic: tr("themeNordic") };
    const themeColors = { dark: "#0B0F17", light: "#F5F3EC", nordic: "#FAF6EF" };
    const langLabels = { "zh-Hant": "繁", "zh-Hans": "简", "en": "EN" };

    const metaColor = document.getElementById("metaThemeColor");
    if (metaColor) metaColor.setAttribute("content", themeColors[theme] || "#0B0F17");

    // v4.0.6: 靜態區（頁首/頁尾/彈窗/底部導覽/迷你播放條）簡體轉換，原文快取可還原
    document.querySelectorAll("header.site-header, footer.site-footer, .modal-backdrop, .mobile-bottom-nav, #miniAudioBar").forEach((area) => {
      const walker = document.createTreeWalker(area, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentNode && (node.parentNode.tagName === "SCRIPT" || node.parentNode.tagName === "STYLE")) continue;
        if (node.__zhOrig === undefined) node.__zhOrig = node.nodeValue;
        node.nodeValue = lang === "zh-Hans" && window.DHARMA_I18N ? window.DHARMA_I18N.toSimplified(node.__zhOrig) : node.__zhOrig;
      }
      area.querySelectorAll("[title], [aria-label], [alt]").forEach((el) => {
        ["title", "aria-label", "alt"].forEach((attr) => {
          const v = el.getAttribute(attr);
          if (!v) return;
          const key = "__zh_" + attr.replace("-", "_");
          if (el[key] === undefined) el[key] = v;
          el.setAttribute(attr, lang === "zh-Hans" && window.DHARMA_I18N ? window.DHARMA_I18N.toSimplified(el[key]) : el[key]);
        });
      });
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = tr(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = tr(el.getAttribute("data-i18n-html"));
    });
    // 靜態彈窗／安裝說明等元素：英文介面換英文，回到中文還原原文
    document.querySelectorAll("[data-en]").forEach((el) => {
      if (el.id === "visitorCountVal") return; // count is live data, not a label
      if (!el.dataset.zhText) el.dataset.zhText = el.textContent;
      el.textContent = lang === "en" ? el.getAttribute("data-en") : lang === "zh-Hans" && window.DHARMA_I18N ? window.DHARMA_I18N.toSimplified(el.dataset.zhText) : el.dataset.zhText;
    });
    document.querySelectorAll("[data-en-html]").forEach((el) => {
      if (!el.dataset.zhHtml) el.dataset.zhHtml = el.innerHTML;
      el.innerHTML = lang === "en" ? el.getAttribute("data-en-html") : lang === "zh-Hans" && window.DHARMA_I18N ? window.DHARMA_I18N.toSimplified(el.dataset.zhHtml) : el.dataset.zhHtml;
    });
    document.querySelectorAll("[data-en-placeholder]").forEach((el) => {
      if (!el.dataset.zhPlaceholder) el.dataset.zhPlaceholder = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", lang === "en" ? el.getAttribute("data-en-placeholder") : lang === "zh-Hans" && window.DHARMA_I18N ? window.DHARMA_I18N.toSimplified(el.dataset.zhPlaceholder) : el.dataset.zhPlaceholder);
    });

    document.querySelectorAll(".lang-chip[data-set-lang]").forEach((chip) => {
      chip.classList.toggle("active", chip.getAttribute("data-set-lang") === lang);
    });
    const langMobileBtn = document.getElementById("langCycleBtn");
    if (langMobileBtn) langMobileBtn.textContent = langLabels[lang] || "繁";

    document.querySelectorAll(".theme-chip[data-set-theme]").forEach((chip) => {
      chip.classList.toggle("active", chip.getAttribute("data-set-theme") === theme);
    });

    const emblemSrc = getCurrentEmblemSrc();
    const hdrLogo = document.getElementById("headerBrandLogo");
    if (hdrLogo) hdrLogo.src = emblemSrc;
    const ftrLogo = document.getElementById("footerBrandLogo");
    if (ftrLogo) ftrLogo.src = emblemSrc;
    document.querySelectorAll(".hero-brand-emblem").forEach((img) => { img.src = emblemSrc; });

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.textContent = themeLabels[theme] || tr("themeDark");

    const fontMap = { normal: tr("fontNormal"), large: tr("fontLarge"), xlarge: tr("fontXlarge") };
    const fontBtn = document.getElementById("fontCycleBtn");
    if (fontBtn) fontBtn.textContent = fontMap[appState.user.fontSize || "normal"] || tr("fontNormal");

    const miniAria = {
      miniPlayPauseBtn: L("播放或暫停", "Play or pause"),
      miniNextBtn: L("下一集", "Next episode"),
      miniCloseBtn: L("停止並關閉", "Stop and close")
    };
    Object.keys(miniAria).forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute("aria-label", miniAria[id]);
    });
    const couplet = document.querySelector(".poetic-couplet");
    if (couplet) couplet.setAttribute("aria-label", L("寬心聞妙法・證果登彼岸", "With a broad heart, hear the wondrous Dharma; realize the fruit, reach the other shore"));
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

    const installBtn = document.getElementById("openInstallBtn");
    const isInstalledApp = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true || document.referrer.startsWith("android-app://");
    if (isInstalledApp && installBtn) installBtn.style.display = "none";
    if (installBtn) installBtn.addEventListener("click", openInstallModal);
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
        showToast(L("無法辨識 YouTube 連結，請重新貼上", "Could not recognize that YouTube link — please paste again"));
        return;
      }

      const isPrac = sutraVal === "__practice__";
      const newSeries = {
        id: "custom-" + Date.now(),
        title: titleVal || L("自訂收錄影音", "Add your own video"),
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
      showToast(L("新增成功！", "Added successfully!"));
      openSeries(newSeries.id, 1);
    });
  }

  function initGlobalEvents() {
    document.getElementById("brandHome").addEventListener("click", () => {
      appState.view = "lectures";
      appState.selectedMasterId = null;
      appState.selectedTopicId = null;
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-nav");
        if (target === "lectures") {
          appState.selectedMasterId = null;
          appState.selectedTopicId = null;
        }
        appState.view = target;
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
      showToast(next === "xlarge" ? L("已切換為特大字體", "Extra-large text on") : next === "large" ? L("已切換為大字體", "Large text on") : L("已切換為標準大字", "Standard text size"));
    });

    function switchLang(nextLang) {
      appState.user.lang = nextLang;
      saveUserState();
      applyAppearance();
      renderCurrentView();
      const board = document.getElementById("newsBoard");
      if (board) board.innerHTML = renderNewsBoardRows();
      showToast(tr("toastLang"));
    }

    document.querySelectorAll(".lang-chip[data-set-lang]").forEach((chip) => {
      chip.addEventListener("click", () => switchLang(chip.getAttribute("data-set-lang")));
    });

    const langCycleBtn = document.getElementById("langCycleBtn");
    if (langCycleBtn) {
      langCycleBtn.addEventListener("click", () => {
        const order = ["zh-Hant", "zh-Hans", "en"];
        const cur = appState.user.lang || "zh-Hant";
        switchLang(order[(order.indexOf(cur) + 1) % order.length]);
      });
    }

    const themeToasts = () => ({
      dark: L("已切換為「深夜流光」夜間風格", "Night style on"),
      light: L("已切換為「新中式水墨」日間風格", "Day style on"),
      nordic: L("已切換為「北歐療癒」柔和風格", "Calm style on")
    });

    document.querySelectorAll(".theme-chip[data-set-theme]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const next = chip.getAttribute("data-set-theme");
        appState.user.theme = next;
        appState.user.themeV2Migrated = true;
        saveUserState();
        applyAppearance();
        showToast(themeToasts()[next] || L("已切換介面風格", "Style switched"));
      });
    });

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const order = ["dark", "light", "nordic"];
      const cur = appState.user.theme || "dark";
      const next = order[(order.indexOf(cur) + 1) % order.length];
      appState.user.theme = next;
      appState.user.themeV2Migrated = true;
      saveUserState();
      applyAppearance();
      showToast(themeToasts()[next] || L("已切換介面風格", "Style switched"));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeInstallModal();
        closeCustomModal();
        const infoM = document.getElementById("infoModal");
        if (infoM) infoM.classList.remove("open");
        const liveM = document.getElementById("liveMeetingModal");
        if (liveM) liveM.classList.remove("open");
      }
    });
  }

  /* ========================================================================
     v2.0.0：108自在語 5 秒輪播・即時跑馬燈・直播同步・資訊彈窗・全球統計
     ======================================================================== */
  function advanceQuote108(force) {
    if (appState.quotePaused && !force) return;
    const stage = document.getElementById("quote108Stage");
    const textEl = document.getElementById("quote108Text");
    if (!stage || !textEl) return;
    appState.quoteIndex += 1;
    const nextQ = formatQuoteText(ensureQuoteDeck());
    stage.classList.add("is-fading");
    setTimeout(() => {
      textEl.textContent = `「${nextQ.text}」`;
      stage.classList.remove("is-fading");
    }, 320);
  }

  function advanceNewsTicker() {
    if (appState.newsPaused || appState.newsItems.length <= 3) return;
    const board = document.getElementById("newsBoard");
    if (!board) return;
    appState.newsIndex = (appState.newsIndex + 1) % appState.newsItems.length;
    board.classList.add("is-fading");
    setTimeout(() => {
      board.innerHTML = renderNewsBoardRows();
      board.classList.remove("is-fading");
    }, 260);
  }

  function loadDynamicFeeds() {
    const ts = Date.now();
    fetch(`./news.json?t=${ts}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.items) && data.items.length) {
          appState.newsItems = data.items;
          appState.newsIndex = 0;
          const board = document.getElementById("newsBoard");
          if (board) board.innerHTML = renderNewsBoardRows();
        }
      })
      .catch(() => {});

    fetch(`./live-data.json?t=${ts}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.events)) {
          appState.liveEvents = data.events;
          appState.liveLoaded = true;
          updateLiveNowBadges();
          const board = document.getElementById("newsBoard");
          if (board) board.innerHTML = renderNewsBoardRows();
          if (appState.view === "live" || (appState.view === "lectures" && appState.lectureSubView === "hot")) renderCurrentView();
        }
      })
      .catch(() => {});
  }

  function initFooterModals() {
    const infoModal = document.getElementById("infoModal");
    const infoTitle = document.getElementById("infoModalTitle");
    const infoBody = document.getElementById("infoModalBody");
    const closeInfo = () => infoModal && infoModal.classList.remove("open");
    const closeLive = () => {
      const m = document.getElementById("liveMeetingModal");
      if (m) m.classList.remove("open");
    };

    const c1 = document.getElementById("closeInfoModalBtn");
    const c2 = document.getElementById("okInfoModalBtn");
    const c3 = document.getElementById("closeLiveMeetingBtn");
    if (c1) c1.addEventListener("click", closeInfo);
    if (c2) c2.addEventListener("click", closeInfo);
    if (c3) c3.addEventListener("click", closeLive);
    if (infoModal) infoModal.addEventListener("click", (e) => { if (e.target === infoModal) closeInfo(); });
    const liveModal = document.getElementById("liveMeetingModal");
    if (liveModal) liveModal.addEventListener("click", (e) => { if (e.target === liveModal) closeLive(); });

    const INFO_CONTENT = {
      origin: {
        titleZh: "關於「法海講經閣」命名與大寶廣博樓閣意象", titleEn: "About the Name: Dharma Ocean Lecture Hall",
        html: `
          <p><strong>「法海講經閣｜DHARMA OCEAN」</strong>以佛典《大寶廣博樓閣》為建築與標誌原型，融合東方極簡美學，呈現<strong>「法海之上，一閣傳燈」</strong>的清淨意境：</p>
          <p>• <strong>雙層飛簷</strong>：取法大寶廣博樓閣莊嚴飛簷，象徵攝受十方聞法大眾。<br />
             • <strong>金色寶珠與閣內微光</strong>：象徵佛法智慧光明與代代傳燈不斷。<br />
             • <strong>兩道法海波紋</strong>：象徵深廣法海，同時呼應本平台<strong>「禪淨雙修法門」</strong>——禪宗明心見性、當下覺察與淨土宗信願持名、安住彌陀圓融並進。</p>
          <p>願此清淨樓閣成為大眾隨時聞法、隨處修心之處。<strong>寬心聞妙法・證果登彼岸</strong> —— 寬證合十敬輯。</p>
        `,
        htmlEn: `
          <p><strong>Dharma Ocean Lecture Hall</strong> takes its emblem from the <em>Great Precious and Expansive Pavilion</em> of the sutras — a lantern of Dharma raised above the boundless ocean of wisdom.</p>
          <p>• <strong>Double eaves</strong>: welcoming listeners from all directions.<br />
             • <strong>Golden jewel and inner light</strong>: the light of wisdom, passed from generation to generation.<br />
             • <strong>Two waves</strong>: the deep Dharma ocean, and this site's path of <strong>Chan &amp; Pure Land dual practice</strong> — awakening to one's true nature while abiding in Amitabha mindfulness.</p>
          <p>May this pavilion be a place where anyone can hear the Dharma anytime and cultivate peace anywhere. — Kuan-Zheng (Felix), palms joined.</p>
        `
      },
      copyright: {
        titleZh: "影音來源與版權聲明", titleEn: "Sources & Copyright",
        html: `
          <p>本站所有 YouTube 講經影音、線上直播與原生純音播客，皆直接連結或內嵌自法鼓山、佛光山、文殊講堂、淨土教觀學苑、大悲菩提寺等各正信弘法道場之公開官方頻道，<strong>版權均歸原道場與主講法師所有</strong>。</p>
          <p>本平台純屬公益發心整理，不販售課程、不置入任何站方商業廣告。如各道場或版權方對收錄內容有任何異議，歡迎來信 <strong>yusiang.felix@gmail.com</strong>，我們將立即配合調整或下架。</p>
        `,
        htmlEn: `
          <p>All lecture videos, livestreams and audio podcasts here link to or embed the public official channels of Dharma Drum Mountain, Fo Guang Shan and other orthodox monasteries. <strong>Copyright belongs to the original monasteries and speakers.</strong></p>
          <p>This is a non-commercial, public-benefit project with no courses for sale and no advertising. Rights holders may write to <strong>yusiang.felix@gmail.com</strong> and we will adjust or remove content promptly.</p>
        `
      },
      privacy: {
        titleZh: "隱私權說明", titleEn: "Privacy",
        html: `
          <p>「法海講經閣」為純靜態前端公益網站，<strong>不設會員登入、不使用商業追蹤 Cookie、不蒐集任何個人識別資料</strong>。</p>
          <p>您的「我的收藏」、觀看集數進度、主題偏好與語言設定，皆僅儲存於您自己手機或電腦瀏覽器的本機空間（localStorage）內，並可隨時透過「我的收藏 → 匯出備份」自行備份或清除。</p>
        `,
        htmlEn: `
          <p>Dharma Ocean Lecture Hall is a static public-benefit website: <strong>no accounts, no commercial tracking cookies, and no personal data collected</strong>.</p>
          <p>Your favorites, listening progress, theme and language settings are stored only in your own browser (localStorage), and can be backed up or cleared anytime via My Favorites → Export Backup.</p>
        `
      }
    };

    document.querySelectorAll("[data-open-info]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-open-info");
        const data = INFO_CONTENT[key];
        if (!data || !infoModal) return;
        infoTitle.textContent = isEn() && data.titleEn ? data.titleEn : data.titleZh;
        infoBody.innerHTML = isEn() && data.htmlEn ? data.htmlEn : data.html;
        if (appState.user.lang === "zh-Hans" && window.DHARMA_I18N) {
          window.DHARMA_I18N.convertDomToSimplified(infoModal);
        }
        infoModal.classList.add("open");
      });
    });
  }

  function initVisitorStats() {
    const countEl = document.getElementById("visitorCountVal");
    if (!countEl) return;
    const localKey = "dharma_ocean_local_visits";
    let localCount = parseInt(localStorage.getItem(localKey) || "1280", 10) + 1;
    localStorage.setItem(localKey, String(localCount));

    countEl.textContent = localCount.toLocaleString();
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 3000) : null;
    fetch("https://api.counterapi.dev/v1/dharma-ocean-pavilion/visits/up", ctrl ? { signal: ctrl.signal } : undefined)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.count === "number") countEl.textContent = Number(d.count).toLocaleString();
      })
      .catch(() => {})
      .finally(() => { if (timer) clearTimeout(timer); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyAppearance();
    initSiteProtection();
    initGlobalEvents();
    initGlobalPodcastEngine();
    initModalsAndPwa();
    initFooterModals();
    loadDynamicFeeds();
    initVisitorStats();
    if (window.location.protocol !== "file:") ensureYouTubeApiScript();
    renderCurrentView();
    // 每 20 秒不重複輪播聖嚴法師《108自在語》（年長者閱讀速度）
    setInterval(() => advanceQuote108(false), 20000);
    // 每 30 秒輪播三行最新動態公告
    setInterval(() => advanceNewsTicker(), 30000);
    // 每分鐘檢查直播狀態：結束的場次自動從「即將開始」移至「已直播結束」
    setInterval(() => {
      updateLiveNowBadges();
      const board = document.getElementById("newsBoard");
      if (board) board.innerHTML = renderNewsBoardRows();
      if (appState.view === "live" || (appState.view === "lectures" && appState.lectureSubView === "hot")) renderCurrentView();
    }, 60000);
  });
})();
