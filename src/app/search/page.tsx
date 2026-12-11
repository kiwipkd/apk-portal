import type { Metadata } from "next";
import { Suspense } from "react";
import { AppGrid, AppGridSkeleton } from "@/components/AppCard";
import { SearchForm } from "@/components/SearchForm";
import { searchApps } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Tìm kiếm ứng dụng",
  // Trang kết quả tìm kiếm không nên được Google lập chỉ mục
  robots: { index: false, follow: true },
};

async function Results({ searchParams }: PageProps<"/search">) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw ?? "").slice(0, 100);
  const apps = q.trim() ? await searchApps(q) : [];
  return (
    <>
      <div className="mb-6 max-w-xl">
        <SearchForm defaultValue={q} large />
      </div>
      {q.trim() ? (
        <>
          <h1 className="mb-4 text-xl font-bold">
            {apps.length} kết quả cho “{q}”
          </h1>
          <AppGrid apps={apps} empty="Không tìm thấy ứng dụng phù hợp. Hãy thử từ khoá khác." />
        </>
      ) : (
        <h1 className="text-xl font-bold">Nhập tên ứng dụng để tìm kiếm</h1>
      )}
    </>
  );
}

export default function SearchPage(props: PageProps<"/search">) {
  return (
    <Suspense fallback={<AppGridSkeleton />}>
      <Results {...props} />
    </Suspense>
  );
}
