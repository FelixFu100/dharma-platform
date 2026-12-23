/**
 * 法海講經閣｜直播共修大廳自動同步
 * 每日兩次掃描已驗證的各道場官方 YouTube 頻道「直播」頁，
 * 只新增有明確排程（upcomingEventData）或正在直播（LIVE 徽章）的真實場次，
 * 不產生泛用頻道頁、不編造時間。已結束場次由前端依結束時間自動轉至回放區，
 * 本腳本同時維護「每個單位最多 3 筆」上限。
 */
import fs from "node:fs";

// 僅收錄已逐一驗證 handle／channel ID 的官方頻道；新單位驗證後再加入。
const CHANNELS = [
  { unit: "佛光山台北道場", streamsUrl: "https://www.youtube.com/@fgutaipei/streams" },
  { unit: "佛光山金光明寺", streamsUrl: "https://www.youtube.com/channel/UCfxWftXYypPktwGTtoHVyQw/streams" },
  { unit: "法鼓山網路直播", streamsUrl: "https://www.youtube.com/@%E6%B3%95%E9%BC%93%E5%B1%B1%E7%B6%B2%E8%B7%AF%E7%9B%B4%E6%92%AD-d3w/streams" },
  { unit: "法鼓山花蓮分院", streamsUrl: "https://www.youtube.com/@%E6%B3%95%E9%BC%93%E5%B1%B1%E8%8A%B1%E8%93%AE%E5%88%86%E9%99%A2/streams" },
  { unit: "佛光山西來寺", streamsUrl: "https://www.youtube.com/@hsilaitemple/streams" },
  { unit: "馬來西亞佛光文教中心", streamsUrl: "https://www.youtube.com/@pjfgs/streams" },
  // 2026-12-23 逐一驗證（現有影片反查 author_url／官方頁面＋頻道標題核對）新增：
  { unit: "佛光山惠中寺", streamsUrl: "https://www.youtube.com/@HuichungTemple/streams" },
  { unit: "佛光山桃園講堂", streamsUrl: "https://www.youtube.com/@%E4%BD%9B%E5%85%89%E5%B1%B1%E6%A1%83%E5%9C%92%E8%AC%9B%E5%A0%82/streams" },
  { unit: "佛光山普門寺", streamsUrl: "https://www.youtube.com/@%E4%BD%9B%E5%85%89%E5%B1%B1%E6%99%AE%E9%96%80%E5%AF%BA-i8k/streams" },
  { unit: "法鼓山舊金山道場", streamsUrl: "https://www.youtube.com/@ddmbasf/streams" },
  { unit: "法鼓山農禪寺", streamsUrl: "https://www.youtube.com/@ddmf100/streams" },
  { unit: "法鼓山齋明寺", streamsUrl: "https://www.youtube.com/@%E6%B3%95%E9%BC%93%E5%B1%B1%E9%BD%8B%E6%98%8E%E5%AF%BA-j9t/streams" },
  { unit: "法鼓山安和分院", streamsUrl: "https://www.youtube.com/@%E5%AE%89%E5%92%8C%E7%9B%B4%E6%92%AD/streams" },
  { unit: "法鼓山紫雲寺", streamsUrl: "https://www.youtube.com/@%E6%B3%95%E9%BC%93%E5%B1%B1%E7%B4%AB%E9%9B%B2%E5%AF%BA-d5f/streams" },
  { unit: "法鼓山寶雲寺", streamsUrl: "https://www.youtube.com/@ddmtaiching_gongxiu/streams" },
  // 2026-12-23 felix 指出漏網後驗證新增：香港佛光道場官方頻道（官網 fgshk.org.hk 自述 YouTube @hkfgv，
  // 影片 oEmbed author_url 反查一致）；彌陀佛七整串因不在掃描清單而全漏。
  { unit: "香港佛光道場", streamsUrl: "https://www.youtube.com/@hkfgv/streams" },
  // 2026-12-23 稽核新增：法鼓山新竹精舍官方頻道（12/6 大悲懺直播回放驗證頻道存在，
  // 目前無排程，先納入掃描等未來場次）。台南分院 12/19 大悲懺回放 oEmbed 403 禁止嵌入，未加。
  { unit: "法鼓山新竹精舍", streamsUrl: "https://www.youtube.com/@hcDDM/streams" }
];

// v4.0.6: normalize known Simplified terms in synced titles to Traditional,
// so e.g. 马来西亚佛光文教中心 never re-enters the Traditional interface.
const S2T_TERMS = [["金 刚 宝 忏","金剛寶懺"],["金刚宝忏","金剛寶懺"],["缐上共修","線上共修"],["缐上","線上"],["马来西亚","馬來西亞"],["佛光文教中心","佛光文教中心"],["禅净共修","禪淨共修"],["弥陀","彌陀"],["法会","法會"],["讲座","講座"],["开示","開示"],["师父","師父"],["法师","法師"],["继程","繼程"],["编辑","編輯"],["录影","錄影"],["诵经","誦經"],["净土","淨土"],["决疑","決疑"],["论","論"],["复","復"],["从","從"],["撷录","擷錄"],["个","個"],["确","確"],["禅","禪"],["师","師"],["辑","輯"],["录","錄"],["诵","誦"],["编","編"],["净","淨"],["决","決"],["刚","剛"],["宝","寶"],["忏","懺"]];
function toTraditionalTitle(t) { let out = String(t || ""); for (const [a,b] of S2T_TERMS) out = out.split(a).join(b); return out; }

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

async function fetchHtml(url) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "zh-TW,zh;q=0.9" } });
    if (!res.ok) return "";
    return await res.text();
  } catch {
    return "";
  }
}

function extractScheduledStreams(html, unit) {
  const m = html.match(/var ytInitialData\s*=\s*(\{.*?\});<\/script>/s);
  if (!m) return [];
  const found = [];
  try {
    const data = JSON.parse(m[1]);
    const walk = (obj) => {
      if (!obj || typeof obj !== "object") return;
      const v = obj.videoRenderer;
      if (v && v.videoId) {
        const title = toTraditionalTitle((v.title?.runs || []).map((x) => x.text).join("").trim());
        const upcoming = v.upcomingEventData?.startTime;
        const isLiveNow = JSON.stringify(v.badges || []).includes('"LIVE"');
        if (title && (upcoming || isLiveNow)) {
          found.push({
            id: `yt-live-${v.videoId}`,
            title,
            organizer: unit,
            platform: "youtube",
            startTime: upcoming ? new Date(Number(upcoming) * 1000).toISOString() : new Date().toISOString(),
            durationMinutes: 120,
            url: `https://www.youtube.com/watch?v=${v.videoId}`,
            channel: "",
            description: `${unit}官方 YouTube 直播場次（自動同步）。`,
            autoSynced: true
          });
        }
      }
      // 新版頻道頁改用 lockupViewModel：metadata 含「預定發布時間」或 LIVE 徽章者為排程/直播，
      // 精確開始時間稍後以影片頁 startTimestamp 驗證（見 resolveStartTime）。
      const lv = obj.lockupViewModel;
      if (lv && lv.contentId) {
        const md = lv.metadata?.lockupMetadataViewModel;
        const title = toTraditionalTitle((md?.title?.content || "").trim());
        const mdText = JSON.stringify(md || {});
        const isLiveNow = JSON.stringify(lv).includes('"LIVE"');
        // 首播（premiere）也是排程共修（如寶雲寺每日法華一刻鐘），一併視為排程候選；
        // 但只收 14 天內者（見 main），避免頻道頁只露出遠期首播時誤導「下一場」。
        const isPremiere = mdText.includes("首播");
        // 已結束回放：metadata 含「直播時間：x 前」。頻道頁在排程之後依最近結束排序，
        // 用來回補同步時機錯過的場次（漏了不再永遠漏）。
        const isEnded = !isLiveNow && mdText.includes("直播時間");
        if (title && (mdText.includes("預定") || isLiveNow || isPremiere || isEnded)) {
          found.push({
            id: `yt-live-${lv.contentId}`,
            title,
            organizer: unit,
            platform: "youtube",
            startTime: null,
            isLiveNow,
            isPremiere: isPremiere && !isLiveNow,
            isEnded,
            durationMinutes: 120,
            url: `https://www.youtube.com/watch?v=${lv.contentId}`,
            channel: "",
            description: `${unit}官方 YouTube 直播場次（自動同步）。`,
            autoSynced: true
          });
        }
      }
      for (const val of Object.values(obj)) walk(val);
    };
    walk(data);
  } catch {}
  // 同一影片去重
  return [...new Map(found.map((s) => [s.url, s])).values()];
}

// 以影片頁 liveBroadcastDetails.startTimestamp 驗證排程開始時間；查不到則不收錄，避免編造時間。
async function resolveStartTime(ev) {
  if (ev.startTime) return ev;
  const html = await fetchHtml(ev.url);
  const m = html.match(/"startTimestamp":"([^"]+)"/);
  if (m) {
    ev.startTime = new Date(m[1]).toISOString();
  } else if (ev.isLiveNow) {
    ev.startTime = new Date().toISOString();
  }
  const em = html.match(/"endTimestamp":"([^"]+)"/);
  if (em) ev.endTime = new Date(em[1]).toISOString();
  delete ev.isLiveNow;
  return ev.startTime ? ev : null;
}

// 站內必須能嵌入播放：oEmbed 對禁止嵌入／私人影片回 401/403，查到即不收錄。
// 網路錯誤時不誤殺（回 true，交由回放公開檢查與人工稽核）。
async function isEmbeddable(ev) {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(ev.url)}&format=json`,
      { headers: { "User-Agent": UA } }
    );
    return res.ok;
  } catch {
    return true;
  }
}

function eventEnd(ev) {
  if (ev.endTime) return new Date(ev.endTime);
  return new Date(new Date(ev.startTime).getTime() + Math.min(ev.durationMinutes || 120, 420) * 60000);
}

// 每個單位最多 3 筆：優先最近的即將開始／直播中，其餘給最近結束的回放。
// 人工驗證的場次（無 autoSynced）優先保留，自動同步場次先被淘汰。
function capPerUnit(events, now) {
  const byUnit = new Map();
  for (const ev of events) {
    const unit = ev.organizer || "其他道場";
    if (!byUnit.has(unit)) byUnit.set(unit, []);
    byUnit.get(unit).push(ev);
  }
  const kept = [];
  for (const list of byUnit.values()) {
    const upcoming = list
      .filter((ev) => eventEnd(ev) > now)
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
    const ended = list
      .filter((ev) => eventEnd(ev) <= now)
      .sort((a, b) => new Date(b.startTime) - new Date(a.startTime));
    kept.push(...upcoming.slice(0, 3), ...ended.slice(0, Math.max(0, 3 - Math.min(upcoming.length, 3))));
  }
  return kept.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
}

async function main() {
  const liveFile = "live-data.json";
  const liveJson = JSON.parse(fs.readFileSync(liveFile, "utf8"));
  const existing = liveJson.events || [];
  const videoIdOf = (url) => (String(url || "").match(/[?&]v=([\w-]{6,})/) || [])[1];
  const knownIds = new Set(existing.map((e) => videoIdOf(e.url)).filter(Boolean));
  const newlyFound = [];

  const nowMs = Date.now();
  for (const ch of CHANNELS) {
    const html = await fetchHtml(ch.streamsUrl);
    const all = extractScheduledStreams(html, ch.unit)
      .filter((s) => !knownIds.has(videoIdOf(s.url)));
    // 關鍵修正（2026-12-23 台北道場佛七漏網根因）：頻道「直播」頁排序是
    // 最遠的排程在最前面、最近的在最後面。舊邏輯只驗證頁面順序前 8 筆，
    // 排程多的頻道（如台北道場同時排到 1 月底）最近場次永遠排不進前 8。
    // 改為：全部候選先驗證開始時間，依開始時間由近到遠取最近 6 場。
    const upcoming = all.filter((s) => !s.isEnded);
    const resolvedUpcoming = [];
    for (const s of upcoming) {
      const resolved = await resolveStartTime(s);
      if (!resolved) continue;
      // 首播只收 14 天內，避免只露出遠期首播的頻道誤導下一場時間。
      if (resolved.isPremiere && new Date(resolved.startTime).getTime() > nowMs + 14 * 86400000) continue;
      delete resolved.isPremiere;
      delete resolved.isEnded;
      resolvedUpcoming.push(resolved);
    }
    resolvedUpcoming.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
    for (const s of resolvedUpcoming.slice(0, 6)) {
      if (!(await isEmbeddable(s))) continue;
      knownIds.add(videoIdOf(s.url));
      newlyFound.push(s);
    }
    // 回補最近結束的回放（頁面順序即最近結束在前，取前 3 場驗證）：
    // 同步時機（每日兩次）錯過的直播，結束後仍能進回放區，不再永遠漏。
    // 只收 14 天內結束、回放公開（下方 playable 檢查）且可嵌入者。
    for (const s of all.filter((x) => x.isEnded).slice(0, 3)) {
      const resolved = await resolveStartTime(s);
      if (!resolved) continue;
      delete resolved.isPremiere;
      delete resolved.isEnded;
      if (new Date(resolved.startTime).getTime() < nowMs - 14 * 86400000) continue;
      if (!(await isEmbeddable(resolved))) continue;
      knownIds.add(videoIdOf(resolved.url));
      newlyFound.push(resolved);
    }
  }

  const now = new Date();
  // 已結束場次逐一確認回放仍可公開觀看；私人/已刪除影片直接移除，不留死連結。
  const playable = [];
  for (const ev of [...existing, ...newlyFound]) {
    if (new Date(ev.startTime) <= now && /youtube\.com\/watch/.test(ev.url || "")) {
      const html = await fetchHtml(ev.url);
      // 已開始場次抓 YouTube 實際結束時間，結束後前端立刻撤下直播中，不靠估計時長。
      const em = html.match(/"endTimestamp":"([^"]+)"/);
      if (em && !ev.endTime) ev.endTime = new Date(em[1]).toISOString();
      if (eventEnd(ev) <= now && (html.includes('"reason":"Private video"') || html.includes("這是私人影片"))) {
        console.log(`Removed unavailable replay: ${ev.title}`);
        continue;
      }
    }
    playable.push(ev);
  }
  // 自動同步場次結束超過 14 天後移除，避免回放區被舊場次佔滿；人工驗證場次保留。
  const merged = playable.filter(
    (ev) => !(ev.autoSynced && eventEnd(ev) < new Date(now.getTime() - 14 * 86400000))
  );
  const capped = capPerUnit(merged, now);

  if (newlyFound.length > 0 || capped.length !== existing.length || playable.length !== existing.length + newlyFound.length) {
    liveJson.updatedAt = now.toISOString();
    liveJson.events = capped;
    fs.writeFileSync(liveFile, JSON.stringify(liveJson, null, 2) + "\n", "utf8");
    console.log(`Synced ${newlyFound.length} new stream(s); ${capped.length} event(s) kept.`);
  } else {
    console.log("Checked verified channels; no new scheduled/live streams.");
  }
}

main();
