import Link from "next/link";

export function Section({
  title,
  moreHref,
  children,
}: {
  title: string;
  moreHref?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        {moreHref && (
          <Link href={moreHref} className="text-sm text-emerald-700 hover:underline">
            Xem thêm
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
