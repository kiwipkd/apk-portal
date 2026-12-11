import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getCategories } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Tất cả danh mục ứng dụng và trò chơi",
  description: "Duyệt ứng dụng và trò chơi Android theo danh mục.",
  alternates: { canonical: "/category" },
};

export default async function CategoriesPage() {
  const categories = await getCategories();
  const groups = [
    { title: "Ứng dụng", items: categories.filter((c) => c.type === "APP") },
    { title: "Trò chơi", items: categories.filter((c) => c.type === "GAME") },
  ];
  return (
    <>
      <Breadcrumbs items={[{ name: "Danh mục", href: "/category" }]} />
      <h1 className="mb-6 text-2xl font-bold">Danh mục</h1>
      {groups.map((g) => (
        <section key={g.title} className="mb-8">
          <h2 className="mb-3 text-lg font-semibold">{g.title}</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {g.items.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className="flex justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 hover:border-emerald-500"
                >
                  <span>{c.name}</span>
                  <span className="text-slate-400">{c._count.apps}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
