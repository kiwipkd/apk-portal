import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppGrid, AppGridSkeleton } from "@/components/AppCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Pagination } from "@/components/Pagination";
import { getCategoryPage } from "@/lib/queries";

function parsePage(value: string | string[] | undefined) {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(n) && n > 1 ? n : 1;
}

export async function generateMetadata({ params, searchParams }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = parsePage((await searchParams).page);
  const data = await getCategoryPage(slug, 1);
  if (!data) return { title: "Không tìm thấy danh mục" };
  const suffix = page > 1 ? ` – Trang ${page}` : "";
  return {
    title: `Ứng dụng ${data.category.name} cho Android${suffix}`,
    description: `Danh sách ${data.total} ứng dụng ${data.category.name} hay nhất cho Android, tải an toàn từ Google Play.`,
    alternates: { canonical: page > 1 ? `/category/${slug}?page=${page}` : `/category/${slug}` },
  };
}

async function CategoryContent({ params, searchParams }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const page = parsePage((await searchParams).page);
  const data = await getCategoryPage(slug, page);
  if (!data) notFound();
  const { category, apps, total, totalPages } = data;
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Danh mục", href: "/category" },
          { name: category.name, href: `/category/${category.slug}` },
        ]}
      />
      <h1 className="mb-1 text-2xl font-bold">{category.name}</h1>
      <p className="mb-6 text-slate-500">{total} ứng dụng</p>
      <AppGrid apps={apps} />
      <Pagination basePath={`/category/${category.slug}`} page={page} totalPages={totalPages} />
    </>
  );
}

export default function CategoryPage(props: PageProps<"/category/[slug]">) {
  return (
    <Suspense fallback={<AppGridSkeleton count={9} />}>
      <CategoryContent {...props} />
    </Suspense>
  );
}
