import Link from "next/link";
import ChatBubble from "./ChatBubble";

export default function ChatRoom({
  date,
  items,
  prev,
  next,
}: {
  date: string;
  items: any[];
  prev: string | null;
  next: string | null;
}) {
  return (
    <main className="chatWrap">
      <div className="topBar">
        <Link className="btn" href="/">← 날짜</Link>

        <div className="title">
          <div className="roomName">고독한 김리원방(너의연애)</div>
          <div className="roomDate">{date}</div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {prev ? (
            <Link className="btn" href={`/d/${prev}`}>
              이전
            </Link>
          ) : (
            <span className="btn disabled">이전</span>
          )}
          {next ? (
            <Link className="btn" href={`/d/${next}`}>
              다음
            </Link>
          ) : (
            <span className="btn disabled">다음</span>
          )}
        </div>
      </div>

      <div className="chatBg">
        <div className="chat">
          <div className="dayChip">{date}</div>

          {items.length === 0 ? (
            <div className="empty">이 날짜에는 기록이 없어요.</div>
          ) : (
            items.map((m, idx) => <ChatBubble key={idx} m={m} />)
          )}
        </div>
      </div>

      <div className="inputBar" aria-hidden>
        <div className="inputPlus">+</div>
        <div className="inputFake">애기들아 언니왔다</div>
        <div className="inputMic">💜</div>
      </div>
    </main>
  );
}
