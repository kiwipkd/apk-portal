import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Miễn trừ trách nhiệm và yêu cầu gỡ nội dung",
  description: "Tuyên bố miễn trừ trách nhiệm và cách yêu cầu gỡ nội dung.",
  alternates: { canonical: "/disclaimer" },
};

export default function Page() {
  return (
    <article className="max-w-2xl space-y-4 leading-relaxed text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">Miễn trừ trách nhiệm và yêu cầu gỡ nội dung</h1>
      <p>
        {SITE_NAME} không phải nhà phát triển và không liên kết với các nhà phát triển ứng dụng được giới thiệu,
        cũng không liên kết với Google. Google Play là nhãn hiệu của Google LLC.
      </p>
      <p>
        Tên, biểu tượng và ảnh chụp màn hình thuộc quyền sở hữu của nhà phát triển tương ứng và chỉ được dùng để nhận
        diện ứng dụng. Phần giới thiệu do chúng tôi tự viết.
      </p>
      <p>
        Nếu bạn là chủ sở hữu và muốn chỉnh sửa hoặc gỡ nội dung, vui lòng liên hệ qua email{" "}
        <strong>contact@example.com</strong> (hãy thay bằng email thật). Chúng tôi xử lý yêu cầu trong vòng 48 giờ.
      </p>
    </article>
  );
}
