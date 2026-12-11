import Link from "next/link";
import { AppGrid } from "@/components/AppCard";
import { JsonLd } from "@/components/JsonLd";
import { SearchForm } from "@/components/SearchForm";
import { Section } from "@/components/Section";
import { getCategories, getEditorChoiceApps, getLatestApps, getTrendingApps } from "@/lib/queries";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export default async function HomePage() {
  const [trending, editorChoice, latest, categories] = await Promise.all([
    getTrendingApps(9),
    getEditorChoiceApps(9),
    getLatestApps(9),
    getCategories(),
  ]);

  return (
    <>
      {/* Cho phép Google hiện ô tìm kiếm của trang ngay trong kết quả tìm kiếm */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          potentialAction: {
            "@type": "SearchAction",
            target: `${SITE_URL}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />

      <div className="mb-10 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 px-6 py-10 text-white">
        <h1 className="text-2xl font-bold sm:text-3xl">Khám phá ứng dụng Android hay</h1>
        <p className="mt-2 max-w-xl text-emerald-50">
          Đọc giới thiệu, xem đánh giá rồi tải an toàn trực tiếp từ Google Play.
        </p>
        <div className="mt-5 max-w-xl">
          <SearchForm large />
        </div>
      </div>

      <Section title="Đang thịnh hành">
        <AppGrid apps={trending} />
      </Section>

      <Section title="Lựa chọn của biên tập viên">
        <AppGrid apps={editorChoice} />
      </Section>

      <Section title="Danh mục" moreHref="/category">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm hover:border-emerald-500 hover:text-emerald-700"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Mới thêm">
        <AppGrid apps={latest} />
      </Section>
    </>
  );
}
