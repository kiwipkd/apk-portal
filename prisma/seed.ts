// Dữ liệu mẫu để chạy thử. Chạy bằng: npm run db:seed
// Có thể chạy lại nhiều lần: app đã có sẽ được cập nhật, không bị nhân đôi.
//
// LƯU Ý: điểm đánh giá, lượt tải... dưới đây chỉ là số liệu minh hoạ (ước lượng),
// hãy kiểm tra lại trên Google Play trước khi đưa lên trang thật.
// Mô tả nên tự viết, không chép nguyên văn từ Google Play.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type CategoryType } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const categories: { slug: string; name: string; type: CategoryType }[] = [
  { slug: "communication", name: "Liên lạc", type: "APP" },
  { slug: "music-audio", name: "Âm nhạc & Âm thanh", type: "APP" },
  { slug: "education", name: "Giáo dục", type: "APP" },
  { slug: "travel-local", name: "Du lịch & Địa phương", type: "APP" },
  { slug: "art-design", name: "Nghệ thuật & Thiết kế", type: "APP" },
  { slug: "shopping", name: "Mua sắm", type: "APP" },
  { slug: "finance", name: "Tài chính", type: "APP" },
  { slug: "productivity", name: "Năng suất", type: "APP" },
  { slug: "arcade", name: "Arcade", type: "GAME" },
  { slug: "casual", name: "Giải trí nhẹ", type: "GAME" },
  { slug: "strategy", name: "Chiến thuật", type: "GAME" },
];

type SeedApp = {
  packageName: string;
  name: string;
  developer: { slug: string; name: string; website?: string };
  category: string;
  summary: string;
  description: string;
  rating?: number;
  ratingCount?: number;
  installs?: string;
  contentRating?: string;
  isEditorChoice?: boolean;
};

const apps: SeedApp[] = [
  {
    packageName: "com.zing.zalo",
    name: "Zalo",
    developer: { slug: "vng", name: "VNG Corporation", website: "https://zalo.me" },
    category: "communication",
    summary: "Ứng dụng nhắn tin và gọi điện miễn phí phổ biến nhất Việt Nam.",
    description:
      "Zalo cho phép nhắn tin, gọi thoại và gọi video miễn phí qua mạng.\n\nBạn có thể tạo nhóm chat, gửi file dung lượng lớn, đồng bộ tin nhắn giữa điện thoại và máy tính, và theo dõi nhật ký của bạn bè.",
    rating: 4.1,
    ratingCount: 2000000,
    installs: "100M+",
    contentRating: "Mọi lứa tuổi",
    isEditorChoice: true,
  },
  {
    packageName: "com.whatsapp",
    name: "WhatsApp Messenger",
    developer: { slug: "whatsapp", name: "WhatsApp LLC", website: "https://www.whatsapp.com" },
    category: "communication",
    summary: "Nhắn tin, gọi điện được mã hoá đầu cuối, dùng phổ biến trên toàn thế giới.",
    description:
      "WhatsApp là ứng dụng nhắn tin và gọi điện miễn phí với mã hoá đầu cuối.\n\nPhù hợp để liên lạc với bạn bè, gia đình ở nước ngoài, hỗ trợ nhóm lớn, cuộc gọi video và chia sẻ vị trí.",
    rating: 4.3,
    ratingCount: 190000000,
    installs: "10B+",
    contentRating: "Mọi lứa tuổi",
  },
  {
    packageName: "org.telegram.messenger",
    name: "Telegram",
    developer: { slug: "telegram", name: "Telegram FZ-LLC", website: "https://telegram.org" },
    category: "communication",
    summary: "Ứng dụng nhắn tin nhanh, đồng bộ trên nhiều thiết bị, hỗ trợ kênh và nhóm rất lớn.",
    description:
      "Telegram nổi bật với tốc độ, khả năng đồng bộ đám mây và các kênh, nhóm có thể chứa hàng trăm nghìn thành viên.\n\nHỗ trợ bot, gửi file lớn và chat bí mật.",
    rating: 4.2,
    ratingCount: 13000000,
    installs: "1B+",
    contentRating: "Mọi lứa tuổi",
  },
  {
    packageName: "com.spotify.music",
    name: "Spotify",
    developer: { slug: "spotify", name: "Spotify AB", website: "https://www.spotify.com" },
    category: "music-audio",
    summary: "Nghe nhạc và podcast với kho bài hát khổng lồ, có gói miễn phí.",
    description:
      "Spotify mang đến hàng chục triệu bài hát và podcast.\n\nTạo playlist riêng, khám phá nhạc mới qua gợi ý cá nhân hoá, nghe ngoại tuyến với gói Premium.",
    rating: 4.3,
    ratingCount: 30000000,
    installs: "1B+",
    contentRating: "12+",
    isEditorChoice: true,
  },
  {
    packageName: "com.duolingo",
    name: "Duolingo",
    developer: { slug: "duolingo", name: "Duolingo", website: "https://www.duolingo.com" },
    category: "education",
    summary: "Học ngoại ngữ miễn phí qua các bài học ngắn như trò chơi.",
    description:
      "Duolingo giúp học tiếng Anh và hơn 40 ngôn ngữ khác qua các bài học vài phút mỗi ngày.\n\nCó chuỗi ngày học, bảng xếp hạng và nhắc nhở để duy trì thói quen.",
    rating: 4.6,
    ratingCount: 18000000,
    installs: "500M+",
    contentRating: "Mọi lứa tuổi",
    isEditorChoice: true,
  },
  {
    packageName: "com.google.android.apps.maps",
    name: "Google Maps",
    developer: { slug: "google", name: "Google LLC", website: "https://www.google.com" },
    category: "travel-local",
    summary: "Bản đồ, chỉ đường và thông tin giao thông theo thời gian thực.",
    description:
      "Google Maps giúp tìm đường đi bộ, xe máy, ô tô và phương tiện công cộng.\n\nXem đánh giá quán ăn, cửa hàng gần bạn và tải bản đồ để dùng khi không có mạng.",
    rating: 4.1,
    ratingCount: 17000000,
    installs: "10B+",
    contentRating: "Mọi lứa tuổi",
  },
  {
    packageName: "com.grabtaxi.passenger",
    name: "Grab",
    developer: { slug: "grab", name: "Grab Holdings", website: "https://www.grab.com" },
    category: "travel-local",
    summary: "Đặt xe, giao đồ ăn và thanh toán trong một ứng dụng.",
    description:
      "Grab là siêu ứng dụng ở Đông Nam Á: đặt xe máy, ô tô, gọi đồ ăn, giao hàng và thanh toán.\n\nThường xuyên có mã giảm giá cho người dùng mới.",
    rating: 4.5,
    ratingCount: 7000000,
    installs: "500M+",
    contentRating: "Mọi lứa tuổi",
  },
  {
    packageName: "com.canva.editor",
    name: "Canva",
    developer: { slug: "canva", name: "Canva", website: "https://www.canva.com" },
    category: "art-design",
    summary: "Thiết kế ảnh, video, bài đăng mạng xã hội với hàng nghìn mẫu có sẵn.",
    description:
      "Canva giúp tạo poster, ảnh bìa, slide thuyết trình và video ngắn mà không cần biết thiết kế.\n\nKéo thả đơn giản, nhiều mẫu và phông chữ tiếng Việt.",
    rating: 4.8,
    ratingCount: 14000000,
    installs: "100M+",
    contentRating: "Mọi lứa tuổi",
    isEditorChoice: true,
  },
  {
    packageName: "com.shopee.vn",
    name: "Shopee",
    developer: { slug: "shopee", name: "Shopee", website: "https://shopee.vn" },
    category: "shopping",
    summary: "Mua sắm trực tuyến với nhiều ưu đãi và miễn phí vận chuyển.",
    description:
      "Shopee là sàn thương mại điện tử với hàng triệu sản phẩm.\n\nSăn sale theo khung giờ, nhận mã freeship và thanh toán khi nhận hàng.",
    rating: 4.6,
    ratingCount: 8000000,
    installs: "100M+",
    contentRating: "Mọi lứa tuổi",
  },
  {
    packageName: "com.mservice.momotransfer",
    name: "MoMo",
    developer: { slug: "momo", name: "MoMo", website: "https://momo.vn" },
    category: "finance",
    summary: "Ví điện tử để chuyển tiền, thanh toán hoá đơn và mua sắm.",
    description:
      "MoMo cho phép chuyển tiền miễn phí, thanh toán điện, nước, internet, nạp tiền điện thoại và quét mã QR khi mua hàng.",
    rating: 4.5,
    ratingCount: 1500000,
    installs: "10M+",
    contentRating: "Mọi lứa tuổi",
  },
  {
    packageName: "com.google.android.apps.docs",
    name: "Google Drive",
    developer: { slug: "google", name: "Google LLC", website: "https://www.google.com" },
    category: "productivity",
    summary: "Lưu trữ và chia sẻ tệp an toàn trên đám mây.",
    description:
      "Google Drive giúp lưu ảnh, tài liệu và mở chúng trên mọi thiết bị.\n\nChia sẻ thư mục với người khác và làm việc cùng nhau trên Google Tài liệu, Trang tính.",
    rating: 4.3,
    ratingCount: 9000000,
    installs: "10B+",
    contentRating: "Mọi lứa tuổi",
  },
  {
    packageName: "com.kiloo.subwaysurf",
    name: "Subway Surfers",
    developer: { slug: "sybo", name: "SYBO Games", website: "https://www.sybogames.com" },
    category: "arcade",
    summary: "Trò chơi chạy vô tận nhiều màu sắc, chơi nhanh mọi lúc.",
    description:
      "Vượt chướng ngại vật trên đường ray, thu thập xu và mở khoá nhân vật mới.\n\nĐiều khiển đơn giản bằng thao tác vuốt, phù hợp mọi lứa tuổi.",
    rating: 4.5,
    ratingCount: 40000000,
    installs: "1B+",
    contentRating: "Mọi lứa tuổi",
    isEditorChoice: true,
  },
  {
    packageName: "com.king.candycrushsaga",
    name: "Candy Crush Saga",
    developer: { slug: "king", name: "King", website: "https://www.king.com" },
    category: "casual",
    summary: "Xếp kẹo cùng màu qua hàng nghìn màn chơi.",
    description:
      "Trò chơi ghép ba kinh điển với hàng nghìn màn, nhiều loại kẹo đặc biệt và sự kiện theo mùa.",
    rating: 4.5,
    ratingCount: 35000000,
    installs: "1B+",
    contentRating: "Mọi lứa tuổi",
  },
  {
    packageName: "com.supercell.clashofclans",
    name: "Clash of Clans",
    developer: { slug: "supercell", name: "Supercell", website: "https://supercell.com" },
    category: "strategy",
    summary: "Xây làng, luyện quân và tham gia chiến tranh liên minh.",
    description:
      "Xây dựng ngôi làng, phòng thủ trước kẻ địch và tấn công người chơi khác.\n\nTham gia clan để chiến đấu cùng bạn bè trong các trận Clan War.",
    rating: 4.5,
    ratingCount: 60000000,
    installs: "500M+",
    contentRating: "12+",
    isEditorChoice: true,
  },
];

async function main() {
  for (const c of categories) {
    await prisma.category.upsert({ where: { slug: c.slug }, update: c, create: c });
  }

  for (const a of apps) {
    const developer = await prisma.developer.upsert({
      where: { slug: a.developer.slug },
      update: a.developer,
      create: a.developer,
    });
    const category = await prisma.category.findUniqueOrThrow({ where: { slug: a.category } });
    const data = {
      name: a.name,
      summary: a.summary,
      description: a.description,
      rating: a.rating,
      ratingCount: a.ratingCount,
      installs: a.installs,
      contentRating: a.contentRating,
      isEditorChoice: a.isEditorChoice ?? false,
      categoryId: category.id,
      developerId: developer.id,
    };
    await prisma.app.upsert({
      where: { packageName: a.packageName },
      update: data,
      create: { packageName: a.packageName, ...data },
    });
  }

  console.log(`Đã thêm ${categories.length} danh mục và ${apps.length} ứng dụng mẫu.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
