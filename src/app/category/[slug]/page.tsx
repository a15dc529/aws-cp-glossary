import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, getTerms } from "@/lib/data";

type Params = { params: { slug: string } };

export default function CategoryListPage({ params }: Params) {
  const { slug } = params;
  const category = getCategory(slug);
  if (!category) notFound();
  const terms = getTerms(slug);

  return (
    <section className="min-h-[calc(100svh-64px)] flex justify-center">
      <div className="w-full max-w-[860px]">
        <div className="my-5 text-sm text-red-400">目次 / {category.title}</div>
        <h2 className="text-xl sm:text-2xl font-bold text-red-500 text-center">
          用語一覧（{terms.length}件）
        </h2>

        {/* 数字付きの縦並び（スクショ風） */}
        <div className="mt-4 text-red-300">
          <ol className="list-decimal pl-6 space-y-2">
            {terms.map((t, i) => (
              <li key={i}>
                <Link
                  href={`/category/${slug}/${i}`}
                  className="hover:text-red-400 underline-offset-4 hover:underline"
                >
                  {t.term}
                </Link>
              </li>
            ))}
          </ol>

          {terms.length === 0 && (
            <div className="mt-4 rounded-xl border border-red-700/50 bg-black p-4 text-center">
              まだ用語がありません。
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
