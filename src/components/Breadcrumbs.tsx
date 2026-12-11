import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; href: string };

// Thanh điều hướng "Trang chủ › Danh mục › App" kèm JSON-LD BreadcrumbList.
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Trang chủ", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-1">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>›</span>}
            {i === all.length - 1 ? (
              <span className="text-slate-700">{c.name}</span>
            ) : (
              <Link href={c.href} className="hover:text-emerald-700">
                {c.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${SITE_URL}${c.href}`,
          })),
        }}
      />
    </nav>
  );
}
