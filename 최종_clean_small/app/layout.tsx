import type { Metadata } from "next";
import BackgroundMusic from '@/components/BackgroundMusic';
import "./globals.css";
import { Gowun_Dodum } from "next/font/google";
import ArchiveNoticeModal from "@/components/ArchiveNoticeModal";

const baseFont = Gowun_Dodum({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "고독한 김리원방(너의연애) 아카이브",
  description: "날짜별로 리원 채팅을 채팅방 테마로 보는 아카이빙 사이트",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body
        className={baseFont.className}
        style={{
          // CSS에서 var(--font-riwon)으로 사용
          // iOS 메모 감성: 시스템 폰트 우선
          ["--font-riwon" as any]:
            '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "SF Pro Text", "Helvetica Neue", "Noto Sans KR", sans-serif',
        }}
      >
        <ArchiveNoticeModal />
        <BackgroundMusic />
        {children}
      </body>
    </html>
  );
}
