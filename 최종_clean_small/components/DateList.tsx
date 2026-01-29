"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import chats from "@/data/chats.json";

type Props = {
  dates: string[];
};

function formatIOS(d: string) {
  // YYYY-MM-DD -> YYYY. MM. DD
  const [y, m, day] = d.split("-");
  return `${y}. ${m}. ${day}`;
}

export default function DateList({ dates }: Props) {
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    const qq = q.trim();
    const filtered = qq
      ? dates.filter((d) => d.includes(qq) || formatIOS(d).includes(qq))
      : dates;

    return filtered.map((date) => {
      const count = Array.isArray((chats as any)[date]) ? (chats as any)[date].length : 0;
      return { date, count };
    });
  }, [dates, q]);

  return (
    <section className="settings">
      <div className="settingsSearch">
        <span className="settingsSearchIcon" aria-hidden>
          ⌕
        </span>
        <input
          className="settingsSearchInput"
          placeholder="날짜 검색"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="settingsSection">
        <div className="settingsHeader">날짜 선택</div>
        <div className="settingsList">
          {rows.map(({ date, count }) => (
            <Link key={date} href={`/d/${date}`} className="settingsRow">
              <div className="settingsRowLeft">
                <div className="settingsDate">{formatIOS(date)}</div>
                <div className="settingsSub">리원 메시지 {count.toLocaleString()}개</div>
              </div>
              <div className="settingsRowRight">
                <span className="chev" aria-hidden>
                  ›
                </span>
              </div>
            </Link>
          ))}

          {rows.length === 0 && (
            <div className="settingsEmpty">검색 결과가 없어요.</div>
          )}
        </div>
      </div>
    </section>
  );
}
