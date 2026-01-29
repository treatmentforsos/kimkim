export default function ChatBubble({ m }: { m: any }) {
  const speaker = String(m.speaker ?? "");
  const isRiwon = speaker.includes("리원");

  const text = String(m.text ?? "");
  const isPhoto = text === "사진" || text.startsWith("사진 ");
  const bubbleText = isPhoto ? `📷 ${text} (텍스트 기록)` : text;

  return (
    <div className={`row ${isRiwon ? "left" : "right"}`}>
      {isRiwon && (
        <div className="avatar" aria-label="리원 프로필">
          {/* 두 번째 사진을 프로필처럼 표시 */}
          <img src="/riwon-avatar.png" alt="리원 프로필" />
        </div>
      )}

      <div className={`bubble ${isRiwon ? "riwon" : "user"}`}>
        <div className="meta">
          <span className="name">{speaker || "Unknown"}</span>
          <span className="time">{m.timeLabel ?? ""}</span>
        </div>
        <pre className={`msg ${isRiwon ? "riwon-msg" : ""} ${isPhoto ? "photo-text" : ""}`.trim()}>
          {bubbleText}
        </pre>
      </div>
    </div>
  );
}
