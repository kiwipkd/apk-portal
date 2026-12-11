# APK Portal

Trang web giới thiệu ứng dụng và trò chơi Android. Người dùng xem thông tin, đánh giá, rồi bấm **“Tải trên Google Play”** để cài đặt từ Google Play. Trang **không lưu file APK**.

![Trang chủ](docs/trang-chu.png)

## Có gì trong dự án

| Trang | Địa chỉ | Ghi chú |
| --- | --- | --- |
| Trang chủ | `/` | Thịnh hành, Lựa chọn biên tập viên, Danh mục, Mới thêm |
| Danh mục | `/category`, `/category/communication?page=2` | Có phân trang |
| Chi tiết app | `/app/com.spotify.music` | Định danh bằng tên gói Android; có JSON-LD `SoftwareApplication` và breadcrumb |
| Nhà phát triển | `/developer/google` | Mọi app của một nhà phát triển |
| Tìm kiếm | `/search?q=zalo` | Tìm theo tên, tên gói, nhà phát triển |
| Nút tải | `/go/com.spotify.music` | Ghi 1 lượt bấm vào database rồi chuyển sang Google Play |
| SEO | `/sitemap.xml`, `/robots.txt` | Tự sinh từ database |
| Trang tĩnh | `/about`, `/disclaimer`, `/privacy` | Nhớ thay email liên hệ trong `/disclaimer` |

Công nghệ: [Next.js](https://nextjs.org) 16 (App Router, TypeScript), [Tailwind CSS](https://tailwindcss.com) 4, [Prisma](https://www.prisma.io) 7 + PostgreSQL. Chạy tốt trên [Vercel](https://vercel.com) với database [Neon](https://neon.tech) hoặc [Supabase](https://supabase.com) (đều có gói miễn phí).

---

## Phần 1. Chạy thử trên máy của bạn

### Bước 1. Cài công cụ (chỉ làm một lần)

1. **Node.js** bản 20.9 trở lên (khuyên dùng bản LTS): tải ở <https://nodejs.org>. Cài xong, mở Terminal (macOS) hoặc PowerShell (Windows) và gõ `node -v` để kiểm tra.
2. **Git**: tải ở <https://git-scm.com/downloads>. Kiểm tra bằng `git -v`.
3. (Nên có) **Visual Studio Code** để sửa code: <https://code.visualstudio.com>.

### Bước 2. Tải code về máy

```bash
git clone https://github.com/kiwipkd/apk-portal.git
cd apk-portal
npm install
```

`npm install` tải các thư viện cần thiết (mất 1–2 phút).

### Bước 3. Tạo database miễn phí trên Neon

1. Vào <https://neon.tech>, đăng ký (có thể dùng tài khoản GitHub).
2. Tạo project mới, chọn vùng gần Việt Nam nhất (ví dụ **Singapore**).
3. Trên trang **Dashboard**, bấm **Connect**. Bạn sẽ thấy một chuỗi dạng
   `postgresql://...@ep-xxx-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require`.
   - Bật **Connection pooling** → chép chuỗi này, đây là `DATABASE_URL`.
   - Tắt **Connection pooling** → chép chuỗi còn lại (không có chữ `-pooler`), đây là `DIRECT_URL`.

> Dùng Supabase cũng được: vào **Project Settings → Database → Connection string**. Chuỗi “Transaction pooler” là `DATABASE_URL`, chuỗi “Direct connection” là `DIRECT_URL`.

### Bước 4. Tạo file `.env`

Sao chép file mẫu:

```bash
cp .env.example .env
```

(Trên Windows PowerShell: `copy .env.example .env`.)

Mở `.env` bằng VS Code và dán hai chuỗi ở Bước 3:

```env
DATABASE_URL="postgresql://...-pooler...neon.tech/neondb?sslmode=require"
DIRECT_URL="postgresql://...neon.tech/neondb?sslmode=require"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

File `.env` chứa mật khẩu nên **không bao giờ** được đưa lên GitHub (dự án đã chặn sẵn).

### Bước 5. Tạo bảng và thêm dữ liệu mẫu

```bash
npm run db:deploy   # tạo các bảng trong database
npm run db:seed     # thêm 11 danh mục và 14 app mẫu
```

### Bước 6. Chạy web

```bash
npm run dev
```

Mở trình duyệt vào <http://localhost:3000>. Sửa code và lưu, trang sẽ tự cập nhật. Nhấn `Ctrl + C` trong Terminal để dừng.

---

## Phần 2. Thêm và sửa ứng dụng

Cách dễ nhất là dùng **Prisma Studio**, một giao diện giống bảng tính:

```bash
npm run db:studio
```

Trình duyệt mở ra trang quản lý. Thứ tự thêm một app mới:

1. Bảng **Developer**: thêm nhà phát triển nếu chưa có (`slug` viết thường, không dấu, dùng gạch ngang, ví dụ `vng`).
2. Bảng **Category**: chọn danh mục có sẵn hoặc thêm mới.
3. Bảng **App**: thêm dòng mới.
   - `packageName`: tên gói Android, lấy từ link Google Play. Ví dụ link `https://play.google.com/store/apps/details?id=com.zing.zalo` thì tên gói là `com.zing.zalo`.
   - `summary`: một câu giới thiệu ngắn (hiện trên Google).
   - `description`: phần giới thiệu dài. **Hãy tự viết**, đừng chép nguyên văn từ Google Play.
   - `iconUrl`: link ảnh icon (để trống thì trang hiện chữ cái đầu).
   - `isEditorChoice`: bật để hiện ở mục “Lựa chọn của biên tập viên”.
   - `isPublished`: tắt để ẩn app khỏi trang.
4. Bảng **Screenshot** (không bắt buộc): thêm link ảnh chụp màn hình cho app.

Bấm **Save** để lưu. Trang web lưu tạm dữ liệu khoảng **1 giờ** cho nhanh, nên thay đổi có thể mất tới 1 giờ mới hiện trên trang đã deploy (khi chạy `npm run dev` thì hiện gần như ngay).

Muốn thêm nhiều app một lúc, sửa danh sách trong `prisma/seed.ts` rồi chạy lại `npm run db:seed` (chạy lại nhiều lần không sao, app đã có sẽ được cập nhật).

> Số liệu đánh giá, lượt tải trong dữ liệu mẫu chỉ là ước lượng để minh hoạ. Hãy kiểm tra lại trên Google Play trước khi dùng thật.

---

## Phần 3. Đưa web lên mạng với Vercel

### Bước 1. Đưa code lên GitHub

Code đã nằm ở <https://github.com/kiwipkd/apk-portal>. Khi bạn sửa code trên máy, gửi lên bằng:

```bash
git add .
git commit -m "Mô tả thay đổi"
git push
```

### Bước 2. Tạo project trên Vercel

1. Vào <https://vercel.com>, chọn **Sign Up** → **Continue with GitHub**.
2. Bấm **Add New… → Project**, chọn repo **apk-portal**, bấm **Import**.
3. Mở mục **Environment Variables** và thêm:

   | Name | Value |
   | --- | --- |
   | `DATABASE_URL` | Chuỗi có `-pooler` từ Neon |
   | `DIRECT_URL` | Chuỗi không có `-pooler` từ Neon |
   | `NEXT_PUBLIC_SITE_URL` | Địa chỉ web, ví dụ `https://apk-portal.vercel.app` (đổi lại khi có tên miền riêng) |

4. Bấm **Deploy** và chờ 1–2 phút.

Mỗi lần deploy, Vercel tự chạy `npm run vercel-build`, gồm cập nhật bảng database (`prisma migrate deploy`) rồi build web. Sau đó, mỗi lần bạn `git push` lên nhánh `main`, Vercel sẽ tự deploy lại.

> Nếu database trên Neon còn trống, chạy `npm run db:seed` trên máy bạn (với `.env` trỏ tới Neon) để có dữ liệu mẫu.

### Bước 3. Gắn tên miền riêng (không bắt buộc)

Trong Vercel: **Project → Settings → Domains → Add**, làm theo hướng dẫn trỏ DNS. Sau đó sửa `NEXT_PUBLIC_SITE_URL` thành tên miền mới và bấm **Redeploy**.

### Bước 4. Báo cho Google biết trang của bạn

1. Vào [Google Search Console](https://search.google.com/search-console), thêm trang web và xác minh quyền sở hữu.
2. Mục **Sitemaps**: nhập `sitemap.xml` rồi bấm **Submit**.
3. Dùng [Rich Results Test](https://search.google.com/test/rich-results) để kiểm tra dữ liệu có cấu trúc trên một trang app.

---

## Các lệnh hay dùng

| Lệnh | Tác dụng |
| --- | --- |
| `npm run dev` | Chạy web ở chế độ phát triển (http://localhost:3000) |
| `npm run build` rồi `npm start` | Build và chạy như bản thật |
| `npm run lint` | Kiểm tra lỗi code |
| `npm run db:studio` | Mở giao diện quản lý dữ liệu |
| `npm run db:seed` | Thêm hoặc cập nhật dữ liệu mẫu |
| `npm run db:deploy` | Áp dụng các thay đổi bảng đã có vào database |
| `npm run db:migrate` | Sau khi sửa `prisma/schema.prisma`: tạo thay đổi bảng mới |

## Cấu trúc thư mục

```
prisma/
  schema.prisma        Cấu trúc database (App, Category, Developer, Screenshot, OutboundClick)
  migrations/          Lịch sử thay đổi bảng (do Prisma tạo, đừng sửa tay)
  seed.ts              Dữ liệu mẫu
src/
  app/                 Mỗi thư mục là một trang (App Router của Next.js)
    page.tsx           Trang chủ
    app/[package]/     Trang chi tiết app
    category/          Danh sách danh mục và trang từng danh mục
    developer/[slug]/  Trang nhà phát triển
    search/            Trang tìm kiếm
    go/[package]/      Ghi lượt bấm rồi chuyển sang Google Play
    sitemap.ts, robots.ts
  components/          Các khối giao diện dùng lại (thẻ app, ô tìm kiếm, breadcrumb...)
  lib/
    queries.ts         Mọi truy vấn đọc dữ liệu (có lưu tạm 1 giờ)
    db.ts              Kết nối database
    site.ts            Tên trang, mô tả, địa chỉ web
```

Đổi tên trang web: sửa `SITE_NAME` trong `src/lib/site.ts`.

## Gặp lỗi thường gặp

- **`Can't reach database server`**: kiểm tra `DATABASE_URL` trong `.env` (hoặc trong Vercel) đã đúng chưa, có `?sslmode=require` ở cuối với Neon/Supabase.
- **`The table ... does not exist`**: chưa tạo bảng, chạy `npm run db:deploy`.
- **`Cannot find module '@/generated/prisma/client'`**: chạy `npx prisma generate`.
- **Sửa dữ liệu mà trang chưa đổi**: trang lưu tạm tối đa 1 giờ; chờ hoặc Redeploy trên Vercel.

## Việc nên làm tiếp

- Dùng huy hiệu Google Play chính thức thay cho nút chữ hiện tại, theo [hướng dẫn thương hiệu của Google](https://partnermarketinghub.withgoogle.com/brands/google-play/).
- Thêm Google Analytics và đo sự kiện bấm nút tải.
- Thêm trang quản trị có đăng nhập, thay cho Prisma Studio.
- Đa ngôn ngữ (`/vi/`, `/en/`) khi cần.

## Lưu ý pháp lý

Trang chỉ dẫn người dùng sang Google Play, không phân phối lại file APK. Không tự động thu thập (scrape) dữ liệu từ Google Play vì vi phạm điều khoản của Google; hãy nhập tay và tự viết phần giới thiệu. Tên, icon, ảnh chụp màn hình thuộc về nhà phát triển; hãy xử lý nhanh khi có yêu cầu gỡ nội dung. Đây là lưu ý chung, không phải tư vấn pháp lý.
