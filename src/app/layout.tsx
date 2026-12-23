import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { Providers } from "@/components/providers";
import "./globals.css";

// Inter에는 한글이 없어서 한글은 Pretendard로 나온다.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "TYPE:M 관리자", template: "%s | TYPE:M 관리자" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
