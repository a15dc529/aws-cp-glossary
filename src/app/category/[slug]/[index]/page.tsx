import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, getTerms } from "@/lib/data";

type Params = { params: { slug: string; index: string } };

export function generateStaticParams() {
  const slugs = [
    "basics",
    "architecture-availability",
    "network",
    "global-infra",
    "security-compliance",
    "operations-monitoring",
    "storage-data",
    "migration-optimization",
    "business-cost",
    "emerging-tech",
  ];
  return slugs.map((slug) => ({ slug, index: "0" }));
}

export default function CategoryTermPage({ params }: Params) {
  const { slug } = params;
  const index = Number(params.index);
  if (Number.isNaN(index)) notFound();

  const category = getCategory(slug);
  const terms = getTerms(slug);
  if (!category) notFound();

  const term = terms[index];
  const prevIndex = Math.max(0, index - 1);
  const nextIndex = Math.min(terms.length - 1, index + 1);

  return (
    // 👇 スマホは“縦中央にしない”。sm以上で中央寄せ。
    <section className="min-h-[calc(100svh-64px)] sm:flex sm:items-center sm:justify-center">
      {/* 上下余白と縦リズムをスマホで均等化 */}
      <div className="w-full max-w-[760px] px-4 sm:px-6 py-4 sm:py-8 space-y-4 sm:space-y-6">
        {/* パンくず：上に固定の余白だけで開始 */}
        <div className="text-sm text-red-400 flex justify-between">
          <p className="p-3">目次 / {category.title}</p>
          <div className="flex ">
            <Link
              href={`/category/${slug}`}
              className="rounded-lg border border-red-600/50 bg-black px-5 py-3  hover:bg-red-900/30"
            >
              用語一覧
            </Link>
          </div>
        </div>
        {/* 本文カード */}
        <article className="rounded-xl border border-red-700/50 bg-black p-5 sm:p-6">
          <h2 className="text-lg sm:text-2xl font-bold text-red-500">
            {term.term}
            {term.en ? ` / ${term.en}` : ""}
          </h2>
          <hr className="my-3 border-red-800" />
          <p className="leading-8 text-red-300">{term.desc}</p>
        </article>

        {/* ページャー：スマホは均等に並ぶよう wrap + gap 調整 */}
        <div className="mt-10">
          <nav className="flex-col " aria-label="用語ページャー">
            <div className="flex space-x-15 justify-center">
              <Link
                href={`/category/${slug}/${prevIndex}`}
                className="rounded-lg border border-red-600/50 bg-black px-5 py-3 hover:bg-red-900/30"
              >
                ← 前へ
              </Link>
              <Link
                href={`/category/${slug}/${nextIndex}`}
                className="rounded-lg border border-red-600/50 bg-black px-5 py-3 hover:bg-red-900/30"
              >
                次へ →
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
