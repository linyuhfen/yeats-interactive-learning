import type { Metadata } from "next";
import { Noto_Serif_TC, Noto_Sans_TC, EB_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const notoSerifTC = Noto_Serif_TC({
  variable: "--font-noto-serif-tc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "葉慈詩選互動學習 — W.B. Yeats Poetry Study",
  description: "一個互動式的葉慈詩選學習網頁，包含原文、中譯、解析、結構分析、深入探討與朗讀功能。",
  keywords: ["葉慈", "Yeats", "詩選", "愛爾蘭文學", "現代詩", "詩歌解析"],
  authors: [{ name: "Yeats Study" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" suppressHydrationWarning>
      <body
        className={`${notoSerifTC.variable} ${notoSansTC.variable} ${ebGaramond.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
