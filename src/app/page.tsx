import Link from "next/link";
import { categories } from "@/lib/data";

export default function Home() {
  const first = categories[0];

  return (
    <section className="min-h-[calc(100svh-64px)] flex items-center justify-center">
      <div className="w-full max-w-[860px] text-center">
        <p className="text-red-400 font-semibold tracking-wide text-xl sm:text-2xl">
          AWS
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-bold leading-tight text-red-500">
          クラウドプラクティショナー
        </h1>
        <p className="mt-2 text-2xl sm:text-4xl font-extrabold text-red-400">
          重要語句
        </p>
      </div>
    </section>
  );
}
