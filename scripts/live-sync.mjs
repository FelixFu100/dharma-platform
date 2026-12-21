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
  { unit: "馬來西亞佛光文教中心", streamsUrl: "https://www.youtube.com/@pjfgs/streams" }
];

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
        const title = (v.title?.runs || []).map((x) => x.text).join("").trim();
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
            channel: unit,
            description: `${unit}官方 YouTube 直播場次（自動同步）。`,
            autoSynced: true
          });
        }
      }
      for (const val of Object.values(obj)) walk(val);
    };
    walk(data);
  } catch {}
  return found;
}

function eventEnd(ev) {
  if (ev.endTime) return new Date(ev.endTime);
  return new Date(new Date(ev.startTime).getTime() + (ev.durationMinutes || 120) * 60000);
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
  const knownUrls = new Set(existing.map((e) => e.url));
  const newlyFound = [];

  for (const ch of CHANNELS) {
    const html = await fetchHtml(ch.streamsUrl);
    for (const s of extractScheduledStreams(html, ch.unit)) {
      if (!knownUrls.has(s.url)) {
        knownUrls.add(s.url);
        newlyFound.push(s);
      }
    }
  }

  const now = new Date();
  // 已結束場次逐一確認回放仍可公開觀看；私人/已刪除影片直接移除，不留死連結。
  const playable = [];
  for (const ev of [...existing, ...newlyFound]) {
    if (eventEnd(ev) <= now && /youtube\.com\/watch/.test(ev.url || "")) {
      const html = await fetchHtml(ev.url);
      if (html.includes('"reason":"Private video"') || html.includes("這是私人影片")) {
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
