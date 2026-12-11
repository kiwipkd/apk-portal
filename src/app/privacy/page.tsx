import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chính sách quyền riêng tư",
  description: "Cách trang web thu thập và sử dụng dữ liệu.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <article className="max-w-2xl space-y-4 leading-relaxed text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">Chính sách quyền riêng tư</h1>
      <p>
        Chúng tôi không yêu cầu bạn tạo tài khoản. Khi bạn bấm nút tải, chúng tôi ghi lại tên ứng dụng, thời điểm và
        quốc gia (ước tính từ địa chỉ IP, không lưu IP) để thống kê ứng dụng được quan tâm.
      </p>
      <p>
        Nếu sau này trang dùng Google Analytics hoặc quảng cáo, các dịch vụ đó có thể dùng cookie. Chính sách này sẽ
        được cập nhật khi có thay đổi.
      </p>
    </article>
  );
}
