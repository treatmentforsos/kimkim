import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// 항상 "프로젝트 루트"를 기준으로 동작하도록 고정합니다.
// (PowerShell/VS Code/배포 환경에서 cwd가 달라도 안전)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

// 입력 txt 파일명은 기본값을 두되, 이름이 살짝 다를 때도 자동으로 찾아줍니다.
const PREFERRED_INPUT = path.join(ROOT, "리원 모음집.txt");
const FALLBACK_INPUT = fs
  .readdirSync(ROOT)
  .find((f) => f.toLowerCase().endsWith(".txt"));

const INPUT = fs.existsSync(PREFERRED_INPUT)
  ? PREFERRED_INPUT
  : FALLBACK_INPUT
    ? path.join(ROOT, FALLBACK_INPUT)
    : PREFERRED_INPUT;

const OUT_DIR = path.join(ROOT, "data");

const lineRe =
  /^(\d{4})년 (\d{1,2})월 (\d{1,2})일 (오전|오후) (\d{1,2}):(\d{2}),\s*([^:]+)\s*:\s*(.*)$/;

function pad2(n) {
  return String(n).padStart(2, "0");
}

function to24h(ampm, h) {
  if (ampm === "오전") return h === 12 ? 0 : h;
  return h === 12 ? 12 : h + 12;
}

function build() {
  if (!fs.existsSync(INPUT)) {
    console.log("❌ 채팅 txt 파일을 찾지 못했어요.");
    console.log("- 프로젝트 루트에 '리원 모음집.txt' (또는 .txt 파일) 을 넣어주세요.");
    console.log("- 현재 찾으려는 경로:", INPUT);
    // predev/prebuild 단계에서 조용히 성공 처리되면 화면이 비어 보이므로 실패로 종료합니다.
    process.exit(1);
  }

  const raw = fs.readFileSync(INPUT, "utf-8");
  const lines = raw.split(/\r?\n/);

  const chatsByDate = {};
  let last = null;

  for (const line of lines) {
    const s = line.trim();
    if (!s) continue;

    const m = s.match(lineRe);
    if (m) {
      const [, yy, mo, dd, ampm, hh, mm, speaker, text] = m;
      const date = `${yy}-${pad2(mo)}-${pad2(dd)}`;
      const h24 = to24h(ampm, Number(hh));
      const ts = `${date}T${pad2(h24)}:${mm}:00`;

      const item = {
        ts,
        date,
        timeLabel: `${ampm} ${Number(hh)}:${mm}`,
        speaker: speaker.trim(),
        text: text.trim(),
      };

      if (!chatsByDate[date]) chatsByDate[date] = [];
      chatsByDate[date].push(item);
      last = item;
    } else {
      // 타임스탬프 없는 줄은 직전 메시지에 이어붙이기
      if (last) last.text = `${last.text}\n${s}`.trim();
    }
  }

  const dates = Object.keys(chatsByDate).sort();

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, "chats.json"), JSON.stringify(chatsByDate, null, 2), "utf-8");
  fs.writeFileSync(path.join(OUT_DIR, "index.json"), JSON.stringify({ dates }, null, 2), "utf-8");

  console.log(`✅ Built ${dates.length} day(s) into /data`);
}

build();
