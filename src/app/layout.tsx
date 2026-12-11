import type { Metadata } from "next";
import Link from "next/link";
import { Be_Vietnam_Pro } from "next/font/google";
import { SearchForm } from "@/components/SearchForm";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-vn",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} – Tải ứng dụng Android từ Google Play`, template: `%s – ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: { siteName: SITE_NAME, locale: "vi_VN", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${font.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-800">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center">
            <Link href="/" className="text-xl font-bold text-emerald-700">
              {SITE_NAME}
            </Link>
            <nav className="flex gap-4 text-sm text-slate-600">
              <Link href="/category" className="hover:text-emerald-700">
                Danh mục
              </Link>
            </nav>
            <div className="sm:ml-auto sm:w-80">
              <SearchForm />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:justify-between">
            <p>
              © {SITE_NAME}. Chúng tôi không phải nhà phát triển các ứng dụng được giới thiệu. Mọi lượt tải diễn ra
              trên Google Play.
            </p>
            <nav className="flex shrink-0 gap-4 whitespace-nowrap">
              <Link href="/about" className="hover:text-emerald-700">
                Giới thiệu
              </Link>
              <Link href="/disclaimer" className="hover:text-emerald-700">
                Miễn trừ & gỡ nội dung
              </Link>
              <Link href="/privacy" className="hover:text-emerald-700">
                Quyền riêng tư
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
