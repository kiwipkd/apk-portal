import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Giới thiệu về trang.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <article className="max-w-2xl space-y-4 leading-relaxed text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">Giới thiệu</h1>
      <p>
        {SITE_NAME} giúp bạn khám phá ứng dụng và trò chơi Android: đọc giới thiệu, xem đánh giá và so sánh với các
        ứng dụng tương tự.
      </p>
      <p>
        Chúng tôi không lưu trữ hay phân phối file APK. Khi bạn bấm “Tải trên Google Play”, bạn sẽ được chuyển sang
        trang chính thức của ứng dụng trên Google Play để cài đặt an toàn.
      </p>
    </article>
  );
}
