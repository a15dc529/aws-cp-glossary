"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/data";

export default function HamburgerMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 640px)"); // sm基準
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, []);
  return (
    <>
      <button
        aria-label="メニューを開く"
        aria-expanded={open}
        aria-controls="hamburger-panel"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-lg border border-red-600/50 bg-black px-3 py-2
                   hover:bg-red-900/20"
      >
        <span
          aria-hidden
          className="relative block h-[14px] w-5 text-red-400"
          style={{
            backgroundImage: `linear-gradient(currentColor 0 0),
                              linear-gradient(currentColor 0 0),
                              linear-gradient(currentColor 0 0)`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "100% 2px,100% 2px,100% 2px",
            backgroundPosition: "0 0,0 6px,0 12px",
          }}
        />
        <span className="text-sm">メニュー</span>
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setOpen(false)}
          />
          <div
            id="hamburger-panel"
            role="dialog"
            aria-modal="true"
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
            className="fixed right-0 top-0 h-dvh w-[min(320px,86vw)]
                       border-l border-red-700/50 bg-black text-red-300
                       shadow-[-20px_0_40px_rgba(0,0,0,0.6)] animate-[slide-in-rt_.18s_ease-out_both]
                       flex flex-col gap-2 p-4"
          >
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-red-500">
                <span>AWS-CP 用語</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="閉じる"
                className="rounded-lg border border-red-600/60 bg-black px-3 py-1 text-sm
                           hover:bg-red-900/30"
              >
                ✕
              </button>
            </div>

            <nav aria-label="モバイルメニュー" className="flex flex-col gap-2">
              <Link
                href="/"
                className="rounded-lg border border-red-700/50 bg-black px-3 py-2 hover:bg-red-900/30"
              >
                ホーム
              </Link>
              <Link
                href="/toc"
                className="rounded-lg border border-red-700/50 bg-black px-3 py-2 hover:bg-red-900/30"
              >
                目次
              </Link>
              <div className="my-1 border-t border-dashed border-red-700/50" />
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="rounded-lg border border-red-700/40 bg-black px-3 py-2 text-sm hover:bg-red-900/30"
                >
                  {c.title}
                </Link>
              ))}
            </nav>

            <div className="mt-auto text-right text-xs text-red-500">
              © {new Date().getFullYear()}
            </div>
          </div>
        </>
      )}
    </>
  );
}
