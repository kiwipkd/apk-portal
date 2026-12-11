import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppGrid, AppGridSkeleton } from "@/components/AppCard";
import { AppIcon } from "@/components/AppIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Rating } from "@/components/Rating";
import { Section } from "@/components/Section";
import { getApp, getRelatedApps } from "@/lib/queries";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/app/[package]">): Promise<Metadata> {
  const { package: pkg } = await params;
  const app = await getApp(pkg);
  if (!app) return { title: "Không tìm thấy ứng dụng" };
  const version = app.currentVersion ? ` ${app.currentVersion}` : "";
  return {
    title: `Tải ${app.name}${version} cho Android`,
    description: app.summary,
    alternates: { canonical: `/app/${app.packageName}` },
    openGraph: {
      title: app.name,
      description: app.summary,
      url: `/app/${app.packageName}`,
      images: app.iconUrl ? [{ url: app.iconUrl }] : undefined,
    },
  };
}

async function AppDetail({ params }: PageProps<"/app/[package]">) {
  const { package: pkg } = await params;
  const app = await getApp(pkg);
  if (!app) notFound();

  const isFree = app.price === 0;
  const facts: [string, React.ReactNode][] = [
    ["Nhà phát triển", <Link key="d" href={`/developer/${app.developer.slug}`} className="text-emerald-700 hover:underline">{app.developer.name}</Link>],
    ["Danh mục", <Link key="c" href={`/category/${app.category.slug}`} className="text-emerald-700 hover:underline">{app.category.name}</Link>],
    ["Phiên bản", app.currentVersion ?? "Thay đổi theo thiết bị"],
    ["Lượt tải", app.installs ?? "—"],
    ["Độ tuổi", app.contentRating ?? "—"],
    ["Giá", isFree ? "Miễn phí" : `${app.price.toLocaleString("vi-VN")} ₫`],
    ["Tên gói", <code key="p" className="text-xs">{app.packageName}</code>],
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": app.category.type === "GAME" ? "VideoGame" : "SoftwareApplication",
          name: app.name,
          description: app.summary,
          url: `${SITE_URL}/app/${app.packageName}`,
          image: app.iconUrl ?? undefined,
          operatingSystem: "ANDROID",
          applicationCategory: app.category.type === "GAME" ? "GameApplication" : "UtilitiesApplication",
          applicationSubCategory: app.category.name,
          softwareVersion: app.currentVersion ?? undefined,
          contentRating: app.contentRating ?? undefined,
          author: { "@type": "Organization", name: app.developer.name, url: app.developer.website ?? undefined },
          offers: { "@type": "Offer", price: app.price, priceCurrency: "VND" },
          ...(app.rating != null && app.ratingCount
            ? {
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: app.rating,
                  ratingCount: app.ratingCount,
                  bestRating: 5,
                  worstRating: 1,
                },
              }
            : {}),
        }}
      />

      <Breadcrumbs
        items={[
          { name: app.category.name, href: `/category/${app.category.slug}` },
          { name: app.name, href: `/app/${app.packageName}` },
        ]}
      />

      <article>
        <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row">
          <AppIcon name={app.name} src={app.iconUrl} size={112} />
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{app.name}</h1>
            <p className="mt-1">
              <Link href={`/developer/${app.developer.slug}`} className="text-emerald-700 hover:underline">
                {app.developer.name}
              </Link>
            </p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
              <Rating value={app.rating} />
              {app.ratingCount != null && <span>{app.ratingCount.toLocaleString("vi-VN")} đánh giá</span>}
              {app.installs && <span>{app.installs} lượt tải</span>}
              {app.contentRating && <span>{app.contentRating}</span>}
            </p>
            <p className="mt-3 text-slate-700">{app.summary}</p>
            {/* Nút tải đi qua /go/... để đếm lượt bấm rồi chuyển sang Google Play */}
            <a
              href={`/go/${app.packageName}`}
              rel="nofollow"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700"
            >
              <span aria-hidden>▶</span> Tải trên Google Play
            </a>
          </div>
        </div>

        {app.screenshots.length > 0 && (
          <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
            {app.screenshots.map((s, i) => (
              <img
                key={s.id}
                src={s.url}
                alt={`Ảnh chụp màn hình ${app.name} ${i + 1}`}
                loading="lazy"
                className="h-80 w-auto rounded-xl border border-slate-200"
              />
            ))}
          </div>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
            <h2 className="mb-3 text-lg font-bold">Giới thiệu {app.name}</h2>
            <div className="whitespace-pre-line leading-relaxed text-slate-700">{app.description}</div>
          </section>
          <aside className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="mb-3 text-lg font-bold">Thông tin</h2>
            <dl className="space-y-2 text-sm">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-slate-500">{label}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-slate-400">
              Thông tin chỉ mang tính tham khảo. Phiên bản và dung lượng chính xác hiển thị trên Google Play.
            </p>
          </aside>
        </div>
      </article>

      <div className="mt-10">
        <Section title="Ứng dụng tương tự">
          <Suspense fallback={<AppGridSkeleton />}>
            <Related packageName={app.packageName} categoryId={app.categoryId} developerId={app.developerId} />
          </Suspense>
        </Section>
      </div>
    </>
  );
}

async function Related(props: { packageName: string; categoryId: number; developerId: number }) {
  const apps = await getRelatedApps(props.packageName, props.categoryId, props.developerId, 9);
  return <AppGrid apps={apps} />;
}

export default function AppPage(props: PageProps<"/app/[package]">) {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-100" />}>
      <AppDetail {...props} />
    </Suspense>
  );
}
