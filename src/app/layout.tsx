import type { Metadata } from "next";
import "./globals.css";

// 브랜드명은 미정(후보). 폰트·토큰·상단바는 1단계에서 확정 후보로 적용한다.
export const metadata: Metadata = {
  title: "Botanical Scent Laboratory",
  description: "미래 식물 연구소 생성형 향수 — 개발 중",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
