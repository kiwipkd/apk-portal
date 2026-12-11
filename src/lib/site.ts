// Thông tin chung của trang. Đổi tên trang ở đây.
export const SITE_NAME = "APK Portal";
export const SITE_DESCRIPTION =
  "Khám phá, đọc đánh giá và tải ứng dụng, trò chơi Android an toàn trực tiếp từ Google Play.";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const PAGE_SIZE = 24;

export function playStoreUrl(packageName: string) {
  return `https://play.google.com/store/apps/details?id=${encodeURIComponent(packageName)}`;
}

// Tên gói Android hợp lệ: chữ, số, gạch dưới, các phần cách nhau bằng dấu chấm.
export function isValidPackageName(value: string) {
  return /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)+$/.test(value);
}
