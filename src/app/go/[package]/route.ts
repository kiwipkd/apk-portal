// /go/{package}: ghi lại một lượt bấm rồi chuyển hướng (302) sang Google Play.
// Trang này không được Google lập chỉ mục (xem robots.ts và header X-Robots-Tag).
import { after, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { isValidPackageName, playStoreUrl } from "@/lib/site";

export async function GET(request: NextRequest, ctx: RouteContext<"/go/[package]">) {
  const { package: pkg } = await ctx.params;
  if (!isValidPackageName(pkg)) {
    return new Response("Tên gói không hợp lệ", { status: 400 });
  }

  const app = await prisma.app.findFirst({
    where: { packageName: pkg, isPublished: true },
    select: { id: true },
  });
  if (!app) {
    return new Response("Không tìm thấy ứng dụng", { status: 404 });
  }

  // Vercel tự gắn mã quốc gia của người dùng vào header này.
  const country = request.headers.get("x-vercel-ip-country");

  // Ghi lượt bấm sau khi đã trả phản hồi, để người dùng không phải chờ.
  after(async () => {
    try {
      await prisma.outboundClick.create({ data: { appId: app.id, country } });
    } catch (err) {
      console.error("Không ghi được lượt bấm", err);
    }
  });

  return new Response(null, {
    status: 302,
    headers: {
      Location: playStoreUrl(pkg),
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
