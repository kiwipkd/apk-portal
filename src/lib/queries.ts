// Tất cả truy vấn đọc dữ liệu nằm ở đây.
// "use cache" + cacheLife("hours"): kết quả được lưu lại tối đa vài giờ,
// nên trang tải rất nhanh và database không bị gọi liên tục.
// Sau khi sửa dữ liệu, trang sẽ tự cập nhật trong vòng khoảng 1 giờ.
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/db";
import { PAGE_SIZE } from "@/lib/site";

const appCardSelect = {
  packageName: true,
  name: true,
  summary: true,
  iconUrl: true,
  rating: true,
  installs: true,
  developer: { select: { name: true, slug: true } },
  category: { select: { name: true, slug: true } },
} as const;

const published = { isPublished: true } as const;

export async function getCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return prisma.category.findMany({
    orderBy: [{ type: "asc" }, { name: "asc" }],
    include: { _count: { select: { apps: { where: published } } } },
  });
}

export async function getEditorChoiceApps(limit = 12) {
  "use cache";
  cacheLife("hours");
  cacheTag("apps");
  return prisma.app.findMany({
    where: { ...published, isEditorChoice: true },
    orderBy: { updatedAt: "desc" },
    take: limit,
    select: appCardSelect,
  });
}

export async function getLatestApps(limit = 12) {
  "use cache";
  cacheLife("hours");
  cacheTag("apps");
  return prisma.app.findMany({
    where: published,
    orderBy: { createdAt: "desc" },
    take: limit,
    select: appCardSelect,
  });
}

// "Thịnh hành": app được bấm sang Google Play nhiều nhất 7 ngày qua.
// Khi chưa đủ lượt bấm, bổ sung bằng app có nhiều đánh giá nhất.
export async function getTrendingApps(limit = 12) {
  "use cache";
  cacheLife("hours");
  cacheTag("apps");
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const top = await prisma.outboundClick.groupBy({
    by: ["appId"],
    where: { createdAt: { gte: since } },
    _count: { appId: true },
    orderBy: { _count: { appId: "desc" } },
    take: limit,
  });
  const ids = top.map((t) => t.appId);
  const clicked = ids.length
    ? await prisma.app.findMany({
        where: { ...published, id: { in: ids } },
        select: { id: true, ...appCardSelect },
      })
    : [];
  clicked.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));

  const fill =
    clicked.length < limit
      ? await prisma.app.findMany({
          where: { ...published, id: { notIn: ids } },
          orderBy: [{ ratingCount: { sort: "desc", nulls: "last" } }],
          take: limit - clicked.length,
          select: { id: true, ...appCardSelect },
        })
      : [];
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  return [...clicked, ...fill].map(({ id, ...app }) => app);
}

export async function getCategoryPage(slug: string, page: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("apps", "categories");
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) return null;
  const where = { ...published, categoryId: category.id };
  const [apps, total] = await Promise.all([
    prisma.app.findMany({
      where,
      orderBy: [{ ratingCount: { sort: "desc", nulls: "last" } }, { name: "asc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: appCardSelect,
    }),
    prisma.app.count({ where }),
  ]);
  return { category, apps, total, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getDeveloper(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("apps");
  return prisma.developer.findUnique({
    where: { slug },
    include: {
      apps: { where: published, orderBy: { name: "asc" }, select: appCardSelect },
    },
  });
}

export async function getApp(packageName: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("apps", `app:${packageName}`);
  return prisma.app.findFirst({
    where: { ...published, packageName },
    include: {
      category: true,
      developer: true,
      screenshots: { orderBy: { order: "asc" } },
    },
  });
}

// App liên quan: cùng nhà phát triển trước, rồi cùng danh mục.
export async function getRelatedApps(packageName: string, categoryId: number, developerId: number, limit = 12) {
  "use cache";
  cacheLife("hours");
  cacheTag("apps");
  const sameDev = await prisma.app.findMany({
    where: { ...published, developerId, packageName: { not: packageName } },
    take: limit,
    select: appCardSelect,
  });
  const sameCat = await prisma.app.findMany({
    where: {
      ...published,
      categoryId,
      packageName: { notIn: [packageName, ...sameDev.map((a) => a.packageName)] },
    },
    orderBy: [{ ratingCount: { sort: "desc", nulls: "last" } }],
    take: Math.max(0, limit - sameDev.length),
    select: appCardSelect,
  });
  const taken = [packageName, ...sameDev, ...sameCat].map((a) => (typeof a === "string" ? a : a.packageName));
  // Nếu danh mục còn ít app, bổ sung bằng app phổ biến khác cho trang đỡ trống.
  const others =
    sameDev.length + sameCat.length < limit
      ? await prisma.app.findMany({
          where: { ...published, packageName: { notIn: taken } },
          orderBy: [{ ratingCount: { sort: "desc", nulls: "last" } }],
          take: limit - sameDev.length - sameCat.length,
          select: appCardSelect,
        })
      : [];
  return [...sameDev, ...sameCat, ...others];
}

// Tìm kiếm đơn giản theo tên app, tên gói, nhà phát triển, mô tả ngắn.
// Khi có vài nghìn app trở lên, có thể chuyển sang Postgres full-text hoặc Meilisearch.
export async function searchApps(query: string, limit = 48) {
  "use cache";
  cacheLife("minutes");
  cacheTag("apps");
  const q = query.trim();
  if (!q) return [];
  return prisma.app.findMany({
    where: {
      ...published,
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { packageName: { contains: q, mode: "insensitive" } },
        { summary: { contains: q, mode: "insensitive" } },
        { developer: { name: { contains: q, mode: "insensitive" } } },
      ],
    },
    orderBy: [{ ratingCount: { sort: "desc", nulls: "last" } }],
    take: limit,
    select: appCardSelect,
  });
}

export async function getSitemapData() {
  "use cache";
  cacheLife("hours");
  cacheTag("apps", "categories");
  const [apps, categories, developers] = await Promise.all([
    prisma.app.findMany({ where: published, select: { packageName: true, updatedAt: true } }),
    prisma.category.findMany({ select: { slug: true } }),
    prisma.developer.findMany({ select: { slug: true } }),
  ]);
  return { apps, categories, developers };
}

export type AppCardData = Awaited<ReturnType<typeof getLatestApps>>[number];
