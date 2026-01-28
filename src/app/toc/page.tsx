import Link from "next/link";
import { categories } from "@/lib/data";

export const metadata = { title: "目次 – AWS-CP 用語" };

export default function TocPage() {
  return (
    <section className="min-h-[calc(100svh-64px)] flex items-center justify-center">
      <div className="w-full max-w-[860px] text-center">
        <h1 className="text-2xl sm:text-4xl font-bold text-red-500 mt-5">
          目次
        </h1>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-left">
          {categories.map((c, idx) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="rounded-xl border border-red-700/40 bg-black px-4 py-3 hover:bg-red-900/30 focus:outline-none focus:ring-2 focus:ring-red-600/60"
            >
              <div className="text-sm text-red-400">{idx + 1}.</div>
              <div className="mt-1 font-semibold text-red-300">{c.title}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
