import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">Không tìm thấy trang</h1>
      <p className="mt-2 text-slate-500">Ứng dụng hoặc trang bạn tìm không tồn tại hoặc đã bị gỡ.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700">
        Về trang chủ
      </Link>
    </div>
  );
}
