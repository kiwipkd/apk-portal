import Link from "next/link";

export function Pagination({ basePath, page, totalPages }: { basePath: string; page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  const href = (p: number) => (p === 1 ? basePath : `${basePath}?page=${p}`);
  return (
    <nav aria-label="Phân trang" className="mt-6 flex items-center justify-center gap-4 text-sm">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className="rounded-lg border px-3 py-1.5 hover:border-emerald-500">
          ‹ Trang trước
        </Link>
      ) : (
        <span />
      )}
      <span className="text-slate-500">
        Trang {page} / {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={href(page + 1)} rel="next" className="rounded-lg border px-3 py-1.5 hover:border-emerald-500">
          Trang sau ›
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
