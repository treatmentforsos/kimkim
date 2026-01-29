"use client";

import { useEffect, useState } from "react";

export default function ArchiveNoticeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // 매번 접속할 때마다 뜨도록: 로컬스토리지 없이 항상 오픈
    setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <div
      className="noticeOverlay"
      role="dialog"
      aria-modal="true"
      aria-label="아카이브 안내"
      onClick={() => setOpen(false)}
    >
      <div className="noticeModal" onClick={(e) => e.stopPropagation()}>
        <div className="noticeTitle">고독한 김리원방(너의연애) 아카이브 안내</div>
        <div className="noticeBody">
          <p>
            이 공간은 <b>리원언니와 함께한 고독방의 기록을 모아둔 아카이브</b>입니다.
          </p>
          <ul>
            <li>고독방에서의 소중했던 순간들을 기록으로 남겨두고 싶었습니다.</li>
            <li>이 아카이브는 팬 개인이 비공식적으로 보관하는 공간입니다.</li>
            <li>기록된 내용은 언제든 수정되거나 삭제될 수 있습니다.</li>
            <li>자유로운 공유가 가능하며 삭제 요청을 할 수 있습니다. 트위터 @treatment__r</li>
          </ul>
          <p className="noticeHint">(화면을 탭하면 닫혀요)</p>
        </div>

        <button className="noticeBtn" type="button" onClick={() => setOpen(false)}>
          확인
        </button>
      </div>
    </div>
  );
}
