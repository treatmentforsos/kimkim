import DateList from "@/components/DateList";
import index from "@/data/index.json";

export default function Home() {
  return (
    <main className="wrap">
      <header className="homeTop">
        <div className="homeTitle">고독한 김리원방(너의연애)</div>
        <div className="homeRange">25. 06.14 ~ 26. 01.27</div>
      </header>

      <section className="homeHero">
        <div className="homeHeroImg" aria-label="메인 이미지">
          <img src="/main.jpg" alt="메인 이미지" />
        </div>
        <div className="homeHeroText">
          <div className="homeHeroBadge">ARCHIVE</div>
          <div className="homeHeroHeadline">리깅이와 리깅단의 소중했던 순간들💜</div>
          <div className="homeHeroSub">팬 아카이브 · 기록용</div>
        </div>
      </section>

      <DateList dates={index.dates} />

      <footer className="footer">
        <small>ⓘ 복사, 캡쳐 공유, 외부 재배포를 허용합니다. 기록의 일부 또는 전체는
운영자의 판단에 따라 수정되거나 삭제될 수 있습니다. 삭제 요청: 트위터 @treatment__r</small>
      </footer>
    </main>
  );
}
