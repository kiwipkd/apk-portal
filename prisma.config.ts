// Cấu hình cho công cụ dòng lệnh Prisma (migrate, seed, studio...).
// DATABASE_URL được đọc từ file .env (máy bạn) hoặc biến môi trường (Vercel).
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Nếu có DIRECT_URL (kết nối trực tiếp, không qua pooler) thì dùng cho migrate;
    // nếu không thì dùng DATABASE_URL.
    url: process.env["DIRECT_URL"] || process.env["DATABASE_URL"],
  },
});
