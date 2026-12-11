import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppGrid, AppGridSkeleton } from "@/components/AppCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getDeveloper } from "@/lib/queries";

export async function generateMetadata({ params }: PageProps<"/developer/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const dev = await getDeveloper(slug);
  if (!dev) return { title: "Không tìm thấy nhà phát triển" };
  return {
    title: `Ứng dụng của ${dev.name}`,
    description: `Tất cả ${dev.apps.length} ứng dụng Android do ${dev.name} phát triển.`,
    alternates: { canonical: `/developer/${slug}` },
  };
}

async function DeveloperContent({ params }: PageProps<"/developer/[slug]">) {
  const { slug } = await params;
  const dev = await getDeveloper(slug);
  if (!dev) notFound();
  return (
    <>
      <Breadcrumbs items={[{ name: dev.name, href: `/developer/${dev.slug}` }]} />
      <h1 className="mb-1 text-2xl font-bold">Ứng dụng của {dev.name}</h1>
      {dev.website && (
        <p className="mb-6 text-sm">
          <a href={dev.website} rel="nofollow noopener" target="_blank" className="text-emerald-700 hover:underline">
            Trang web nhà phát triển
          </a>
        </p>
      )}
      <AppGrid apps={dev.apps} />
    </>
  );
}

export default function DeveloperPage(props: PageProps<"/developer/[slug]">) {
  return (
    <Suspense fallback={<AppGridSkeleton />}>
      <DeveloperContent {...props} />
    </Suspense>
  );
}
