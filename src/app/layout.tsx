import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css"; // ★ 相対パスに修正
import HamburgerMenu from "./components/HamburgerMenu";
import { categories } from "@/lib/data";

export const metadata: Metadata = {
  title: "AWS クラウドプラクティショナー 基本用語ミニアプリ",
  description: "学習用軽量サンプルアプリ",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const first = categories[0];
  return (
    <html lang="ja">
      {/* 背景=黒 / 文字=赤 を全体に適用 */}
      <body className="bg-black text-red-400">
        <header className="sticky top-0 z-10 border-b border-red-600/40 bg-black/80 backdrop-blur-md">
          <nav className="mx-auto flex max-w-[960px] items-center justify-between gap-3 px-4 sm:px-6 py-3">
            <div className="flex items-center gap-2 font-bold text-red-500">
              <span>AWS-CP 用語集</span>
            </div>
            <div className="flex items-center gap-2">
              {/* 小画面では隠してハンバーガーに集約 */}
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-red-600/50 bg-black px-3 py-2 hover:bg-red-900/20"
              >
                ホーム
              </Link>
              <Link
                href="/toc"
                className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-red-600/50 bg-black px-3 py-2 hover:bg-red-900/20"
              >
                目次
              </Link>
              <div className="sm:hidden">
                <HamburgerMenu />
              </div>
            </div>
          </nav>
        </header>

        {/* 横幅だけ中央。縦中央は各ページ側で制御 */}
        <main className="mx-auto w-full max-w-[960px] px-4 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-dashed border-red-700/40 px-4 sm:px-6 py-6 text-center text-red-500">
          © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
