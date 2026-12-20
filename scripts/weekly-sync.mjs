/**
 * 法海講經閣｜每週日凌晨 00:00 (UTC+8) 自動同步腳本
 * 掃描法鼓山、佛光山及所屬分院官方 YouTube 頻道的最新直播與契合主題播放清單，
 * 自動更新 live-data.json 與 news.json 跑馬燈。
 */
import fs from "node:fs";

const CHANNELS = [
  { handle: "@ddmfilm", org: "法鼓山 DDM 官方頻道", masterId: "ddm-sangha", ddmHall: true },
  { handle: "@DDMMMP", org: "DDMTV 法鼓山網路電視台", masterId: "ddm-sangha", ddmHall: true },
  { handle: "@DDMMalaysia", org: "法鼓山馬來西亞道場", masterId: "ddm-sangha", ddmHall: true },
  { handle: "@FGSiBuddha", org: "佛光山人間佛學", masterId: "hsing-yun", ddmHall: false }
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

function extractStreams(html, ch) {
  const m = html.match(/var ytInitialData\s*=\s*(\{.*?\});<\/script>/s);
  if (!m) return [];
  const found = [];
  try {
    const data = JSON.parse(m[1]);
    const walk = (obj) => {
      if (!obj || typeof obj !== "object") return;
      if (obj.videoRenderer && obj.videoRenderer.videoId) {
        const v = obj.videoRenderer;
        const title = (v.title?.runs || []).map((x) => x.text).join("").trim();
        const upcoming = v.upcomingEventData?.startTime;
        const isLive = JSON.stringify(v.badges || []).includes("LIVE") || Boolean(upcoming);
        if (title && isLive) {
          const startIso = upcoming
            ? new Date(Number(upcoming) * 1000).toISOString()
            : new Date().toISOString();
          found.push({
            id: `yt-live-${v.videoId}`,
            title,
            organizer: ch.org,
            platform: "youtube",
            startTime: startIso,
            durationMinutes: 90,
            recurrence: upcoming ? "即將開播（YouTube 官方排程）" : "線上直播中",
            url: `https://www.youtube.com/watch?v=${v.videoId}`,
            description: `${ch.org} 官方 YouTube 直播場次（每週日自動同步）。`
          });
        }
      }
      for (const val of Object.values(obj)) walk(val);
    };
    walk(data);
  } catch {}
  return found.slice(0, 3);
}

async function main() {
  const liveFile = "live-data.json";
  const newsFile = "news.json";
  const liveJson = JSON.parse(fs.readFileSync(liveFile, "utf8"));
  const newsJson = JSON.parse(fs.readFileSync(newsFile, "utf8"));

  const existingIds = new Set((liveJson.events || []).map((e) => e.id));
  const newlyFound = [];

  for (const ch of CHANNELS) {
    const html = await fetchHtml(`https://www.youtube.com/${ch.handle}/streams`);
    const streams = extractStreams(html, ch);
    for (const s of streams) {
      if (!existingIds.has(s.id)) {
        existingIds.add(s.id);
        newlyFound.push(s);
      }
    }
  }

  if (newlyFound.length > 0) {
    liveJson.updatedAt = new Date().toISOString();
    liveJson.events = [...newlyFound, ...(liveJson.events || [])].slice(0, 20);
    fs.writeFileSync(liveFile, JSON.stringify(liveJson, null, 2) + "\n", "utf8");

    const newsAnnouncements = newlyFound.map((s) => ({
      tag: "直播",
      type: "live",
      text: `【最新直播】${s.organizer}：${s.title}（${s.startTime.slice(0, 16).replace("T", " ")}）`,
      targetView: "live"
    }));
    newsJson.updatedAt = new Date().toISOString();
    newsJson.items = [...newsAnnouncements, ...(newsJson.items || [])].slice(0, 12);
    fs.writeFileSync(newsFile, JSON.stringify(newsJson, null, 2) + "\n", "utf8");
    console.log("Synced", newlyFound.length, "new live streams.");
  } else {
    console.log("Checked all channels; no new upcoming live streams.");
  }
}

main();
