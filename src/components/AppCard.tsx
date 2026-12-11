import Link from "next/link";
import type { AppCardData } from "@/lib/queries";
import { AppIcon } from "./AppIcon";
import { Rating } from "./Rating";

export function AppCard({ app }: { app: AppCardData }) {
  return (
    <Link
      href={`/app/${app.packageName}`}
      className="group flex gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-emerald-400 hover:shadow-sm"
    >
      <AppIcon name={app.name} src={app.iconUrl} size={56} />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-slate-900 group-hover:text-emerald-700">{app.name}</h3>
        <p className="truncate text-sm text-slate-500">{app.developer.name}</p>
        <p className="mt-1 flex gap-3 text-xs text-slate-600">
          <Rating value={app.rating} />
          {app.installs && <span>{app.installs} lượt tải</span>}
        </p>
      </div>
    </Link>
  );
}

export function AppGrid({ apps, empty = "Chưa có ứng dụng nào." }: { apps: AppCardData[]; empty?: string }) {
  if (apps.length === 0) return <p className="text-slate-500">{empty}</p>;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {apps.map((app) => (
        <AppCard key={app.packageName} app={app} />
      ))}
    </div>
  );
}

export function AppGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-[82px] animate-pulse rounded-xl bg-slate-100" />
      ))}
    </div>
  );
}
