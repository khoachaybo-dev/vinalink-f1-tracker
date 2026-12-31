/* ============================================================================
   Mục Tiêu 2027, Cây Sơ Đồ Lên AMBASSADOR & Lộ Trình Tuyển Dụng Từng Tháng
   Phạm Đăng Khoa (ID 370076) · Real T12/2026 Tree + Official Vinalink KHTT
   ============================================================================ */

(() => {
  "use strict";

  const CHECK_STORAGE_KEY = "vnl_goal_2027_checks_v1";

  // --------------------------------------------------------------------------
  // 1. REAL TREE OF PHẠM ĐĂNG KHOA (11 REAL PEOPLE AS OF 31/12/2026) + OPEN SLOTS
  // --------------------------------------------------------------------------
  const REAL_TREE = {
    left: {
      title: "⬅️ NHÁNH TRÁI (5 thành viên thật · 14.916 CV tích lũy)",
      nodes: [
        {
          id: "378243",
          name: "Dương Thị Ánh Loan",
          tier: "F1",
          status: "🥇 ĐÃ LÀ NPP VÀNG (10/12/2026)",
          isGold: true,
          isReal: true,
          role: "Trụ cột Trái #1 · Mục tiêu lên Manager Q2/2027 → Director Q4/2027",
          children: [
            { open: true, tier: "F2", name: "➕ Vị trí trống F2-Trái #1 (Giúp Loan tuyển T01–T02/2027)", role: "Ưu tiên chốt Vàng giúp Loan nhận ngay 2tr bảo trợ" },
            { open: true, tier: "F2", name: "➕ Vị trí trống F2-Trái #2 (Giúp Loan tuyển T02–T03/2027)", role: "Đủ 2 F1 Vàng → Loan nhận ngay 4,9 triệu đầu tiên!" },
          ],
        },
        {
          id: "378054",
          name: "Huỳnh Đắc Nhân",
          tier: "F1",
          status: "🔥 Khởi nghiệp · Đẩy lên Vàng T01/2027",
          isGold: false,
          isReal: true,
          role: "Trụ cột Trái #2 · Kênh Video Review Cà phê & Nước Quantum",
          children: [
            { open: true, tier: "F2", name: "➕ Vị trí trống F2 dưới Đắc Nhân (Từ phễu video review)", role: "Tuyển khách trải nghiệm cà phê lên gói Bạc/Vàng Q1/2027" },
          ],
        },
        {
          id: "372058",
          name: "Đinh Đức Phúc",
          tier: "F1",
          status: "⚡ Khởi nghiệp · Mục tiêu Vàng T02/2027",
          isGold: false,
          isReal: true,
          role: "Trụ cột Trái #3 · Đã có sẵn F2 thật trên cây",
          children: [
            {
              id: "377098",
              name: "Nguyễn Anh Khoa",
              tier: "F2",
              status: "🌱 F2 thật · Tích lũy lên Vàng Q1–Q2/2027",
              isGold: false,
              isReal: true,
              role: "Tuyến F2 thật dưới Đức Phúc",
              children: [
                { open: true, tier: "F3", name: "➕ Vị trí trống F3 dưới Nguyễn Anh Khoa (Mở sâu tầng 3)", role: "Nhân bản sang tầng F3–F4 nhánh Trái" },
              ],
            },
            { open: true, tier: "F2", name: "➕ Vị trí trống F2 cân nhánh cho Đức Phúc", role: "Cân 2 nhánh cho Đức Phúc có dòng tiền cân nhánh ngay" },
          ],
        },
        {
          id: "378945",
          name: "Nguyễn Văn Điền",
          tier: "Tuyến trên đặt",
          status: "🤝 Hỗ trợ điểm Nhánh Trái",
          isGold: false,
          isReal: true,
          role: "Thành viên hệ thống tuyến trên (354706) đặt xuống cộng điểm Nhánh Trái",
          children: [],
        },
        {
          open: true,
          tier: "F1 Mới",
          name: "➕ Vị trí F1 Đại Bàng Mới Nhánh Trái (Anh Khoa trực tiếp tuyển T01–T12/2027)",
          role: "Cắm luân phiên xuống sâu nhánh yếu để cộng hưởng cho cả Loan, Đắc Nhân, Đức Phúc!",
        },
      ],
    },
    right: {
      title: "➡️ NHÁNH PHẢI (6 thành viên thật · 13.944 CV tích lũy)",
      nodes: [
        {
          id: "372220",
          name: "Lê Trần Bảo Sương",
          tier: "F1",
          status: "🥇 ĐÃ LÀ NPP VÀNG (21/11/2026)",
          isGold: true,
          isReal: true,
          role: "Trụ cột Phải #1 · F1 Vàng đầu tiên của Khoa · Xây Profile Zalo",
          children: [
            { open: true, tier: "F2", name: "➕ Vị trí trống F2-Phải #1 (Giúp Sương tuyển T01–T02/2027)", role: "Mời khách từ Zalo vào Zoom EMC / Nền tảng số 4.1" },
            { open: true, tier: "F2", name: "➕ Vị trí trống F2-Phải #2 (Giúp Sương tuyển T02–T03/2027)", role: "Đủ 2 F1 Vàng → Sương nhận ngay 4,9 triệu & mở nhánh Manager!" },
          ],
        },
        {
          id: "372059",
          name: "Phạm Thị Bích Phượng",
          tier: "F1",
          status: "🔥 Khởi nghiệp · Đã có nhánh sâu tới F3 thật!",
          isGold: false,
          isReal: true,
          role: "Trụ cột Phải #2 · Bảo trợ Ánh Hằng",
          children: [
            {
              id: "376947",
              name: "Nguyễn Thị Ánh Hằng",
              tier: "F2",
              status: "🔥 F2 thật · Đẩy lên Vàng T01/2027",
              isGold: false,
              isReal: true,
              role: "Chủ Landing Page & Khóa học Massage Giãn cơ · Bảo trợ Ngọc Hiền",
              children: [
                {
                  id: "376983",
                  name: "Đoàn Thị Ngọc Hiền",
                  tier: "F3",
                  status: "⚡ F3 thật · Mục tiêu Vàng T02–T03/2027",
                  isGold: false,
                  isReal: true,
                  role: "Tuyến sâu F3 thật đang hoạt động bên Phải",
                  children: [
                    { open: true, tier: "F4", name: "➕ Vị trí trống F4 dưới Ngọc Hiền (Khai mở tầng F4!)", role: "Tạo hiệu ứng đào sâu liên hoàn F4 → F12 lên Ambassador" },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "379866",
          name: "Nguyễn Thu Hồng",
          tier: "F1",
          status: "⚡ Khởi nghiệp · Mục tiêu Vàng T02/2027",
          isGold: false,
          isReal: true,
          role: "Trụ cột Phải #3 · Kênh Khởi nghiệp & kết nối đối tác mới",
          children: [
            { open: true, tier: "F2", name: "➕ Vị trí trống F2 dưới Thu Hồng (Từ kênh Khởi nghiệp)", role: "Lọc ứng viên đại bàng theo 8 tiêu chí Chân dung F1" },
          ],
        },
        {
          id: "378142",
          name: "Huỳnh Anh Phú Hào",
          tier: "F1",
          status: "🌱 Khởi nghiệp · F1 trẻ năng lượng",
          isGold: false,
          isReal: true,
          role: "Trụ cột Phải #4 · Trải nghiệm sản phẩm & phễu Gen Z 4.1",
          children: [
            { open: true, tier: "F2", name: "➕ Vị trí trống F2 Gen Z dưới Phú Hào", role: "Mời bạn bè Gen Z học Zoom xây kênh / Affiliate" },
          ],
        },
        {
          open: true,
          tier: "F1 Mới",
          name: "➕ Vị trí F1 Đại Bàng Mới Nhánh Phải (Anh Khoa trực tiếp tuyển T01–T12/2027)",
          role: "Gắn hỗ trợ nhánh yếu Phải (13.944 CV) để cân nhanh mốc 8 Vàng Manager T03/2027!",
        },
      ],
    },
  };

  // --------------------------------------------------------------------------
  // 2. THREE SELECTABLE 2027 TARGET SCENARIOS
  //    Each month tracks:
  //      - khoaRecruit: F1 trực tiếp anh Khoa tuyển trong tháng
  //      - downlineRecruit: số người anh Khoa giúp tuyến dưới (F2..Fn) tuyển trong tháng
  // --------------------------------------------------------------------------
  const SCENARIOS = {
    director: {
      id: "director",
      targetRank: "👑 DIRECTOR (T12/2027)",
      title: "Mục Tiêu 2027: Manager T03 · Senior Manager T08 · Director T12",
      milestones: [
        {
          time: "Cột mốc #1 · Tháng 3/2027",
          rank: "🏆 MANAGER",
          money: "~21,7 triệu/tháng",
          meta: "22 người · 16 Mã Vàng (8 Trái / 8 Phải) · ≥80.000 CV nhánh yếu (+10tr thưởng đạt chuẩn)",
          featured: true,
        },
        {
          time: "Cột mốc #2 · Tháng 8/2027",
          rank: "💎 SENIOR MANAGER",
          money: "~40,5 triệu/tháng",
          meta: "62 người · 49 Mã Vàng (25 Trái / 24 Phải) · ≥240.000 CV nhánh yếu (+22tr đạt chuẩn)",
          featured: false,
        },
        {
          time: "Cột mốc #3 · Tháng 12/2027",
          rank: "👑 DIRECTOR",
          money: "~70 triệu+/tháng",
          meta: "135 người · 112 Mã Vàng (57 Trái / 55 Phải) · ≥550.000 CV nhánh yếu (+38tr & mở 10% Cộng hưởng!)",
          featured: false,
        },
      ],
      months: [
        { m: 1, label: "T01/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 2, totalPeople: 14, goldL: 3, goldR: 3, weakCv: 34500, income: "7,2 triệu", incomeNum: 7.2, rank: "Tăng tốc Quý 1", rankType: "base", focus: "Khoa tuyển 1 F1 mới + giúp Loan & Sương mỗi người tuyển 1 F2; hỗ trợ Đắc Nhân (Trái) & Ánh Hằng (Phải) chốt Vàng." },
        { m: 2, label: "T02/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 3, totalPeople: 18, goldL: 6, goldR: 5, weakCv: 56800, income: "11,5 triệu", incomeNum: 11.5, rank: "Áp sát Manager", rankType: "base", focus: "Khoa tuyển 1 F1 + giúp Đức Phúc, Thu Hồng, Ánh Hằng mở 3 F2/F3 mới; đẩy Phúc, Hồng & Ngọc Hiền lên Vàng." },
        { m: 3, label: "T03/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 3, totalPeople: 22, goldL: 8, goldR: 8, weakCv: 82400, income: "21,7 triệu", incomeNum: 21.7, rank: "🏆 MANAGER", rankType: "manager", isMilestone: true, focus: "VỀ ĐÍCH MANAGER ĐÚNG KHẨU LỆNH! Cán mốc ≥80.000 CV nhánh yếu (8 Trái / 8 Phải) → nhận +10tr đạt chuẩn + ~11,7tr hoa hồng!" },
        { m: 4, label: "T04/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 5, totalPeople: 28, goldL: 11, goldR: 11, weakCv: 112000, income: "20,4 triệu", incomeNum: 20.4, rank: "Khóa 20tr+/tháng", rankType: "manager", focus: "Khoa tuyển 1 F1 + giúp 5 nhánh Loan, Sương, Hằng, Nhân, Hồng mỗi nhánh ra 1 người mới; ổn định dòng tiền thụ động ≥20tr/tháng." },
        { m: 5, label: "T05/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 6, totalPeople: 35, goldL: 14, goldR: 14, weakCv: 143000, income: "24,0 triệu", incomeNum: 24.0, rank: "Đào sâu tầng F3", rankType: "manager", focus: "Khoa tuyển 1 F1 + hỗ trợ Zoom chốt 6 thành viên F2/F3; đầu tháng họp đồng đội hợp lực đẩy 2 người mới lên Vàng." },
        { m: 6, label: "T06/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 7, totalPeople: 43, goldL: 18, goldR: 17, weakCv: 174500, income: "28,5 triệu", incomeNum: 28.5, rank: "72% Senior", rankType: "manager", focus: "Loan (Trái) & Sương (Phải) tiến sát 6–7 Vàng nhánh yếu; nhân bản web app quản lý cho 2 F1 chủ lực tự dẫn nhóm." },
        { m: 7, label: "T07/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 8, totalPeople: 52, goldL: 21, goldR: 21, weakCv: 211000, income: "33,5 triệu", incomeNum: 33.5, rank: "Chạm cửa Senior", rankType: "manager", focus: "Mỗi nhánh đã có ~25 người → hỗ trợ 4 thủ lĩnh nòng cốt tự đứng lớp Zoom chốt 8 thành viên mới toàn đội." },
        { m: 8, label: "T08/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 9, totalPeople: 62, goldL: 25, goldR: 24, weakCv: 246000, income: "40,5 triệu", incomeNum: 40.5, rank: "💎 SENIOR MANAGER", rankType: "senior", isMilestone: true, focus: "CHÍNH THỨC LÊN SENIOR MANAGER! Vượt 240.000 CV nhánh yếu (+22tr thưởng Qualify), giúp Loan & Sương chính thức lên Manager!" },
        { m: 9, label: "T09/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 13, totalPeople: 76, goldL: 32, goldR: 31, weakCv: 315000, income: "46,0 triệu", incomeNum: 46.0, rank: "Bùng nổ F3–F4", rankType: "senior", focus: "4 nhánh lớn (Loan, Nhân, Sương, Hằng/Hồng) mỗi tuần tổ chức 1 Zoom tuyển → giúp tuyến dưới ra 13 người mới." },
        { m: 10, label: "T10/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 16, totalPeople: 93, goldL: 40, goldR: 38, weakCv: 388000, income: "54,0 triệu", incomeNum: 54.0, rank: "Tăng tốc Quý 4", rankType: "senior", focus: "Khoa giữ nhịp 1 F1/tháng làm gương + đồng hành cùng 4 nhánh chốt 16 thành viên mới; cân nhánh ~1,5–2tr/ngày." },
        { m: 11, label: "T11/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 19, totalPeople: 113, goldL: 48, goldR: 46, weakCv: 468000, income: "62,0 triệu", incomeNum: 62.0, rank: "Nước rút Director", rankType: "senior", focus: "Giúp thêm 2 F1 (Hằng & Hồng/Đắc Nhân) cán mốc Manager → kéo mạnh nhánh yếu vượt 468.000 CV!" },
        { m: 12, label: "T12/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 21, totalPeople: 135, goldL: 57, goldR: 55, weakCv: 558000, income: "70,0 triệu+", incomeNum: 70.0, rank: "👑 DIRECTOR", rankType: "director", isMilestone: true, focus: "VỀ ĐÍCH DIRECTOR CUỐI 2027! Vượt 550.000 CV nhánh yếu (+38tr Qualify + mở khóa 10% Hoa hồng Cộng hưởng F1–F2)!" },
      ],
    },

    ambassador: {
      id: "ambassador",
      targetRank: "👑 AMBASSADOR (T12/2027)",
      title: "Chế Độ Đột Phá Tối Đa: Phép Nhân 12 Tháng × 1 Người/Tháng → 👑 AMBASSADOR",
      milestones: [
        {
          time: "Tháng 04 → Tháng 07/2027",
          rank: "🏆 MANAGER → 🌟 DIRECTOR",
          money: "20tr → 70tr/tháng",
          meta: "T04 qua Manager (30 người) · T05 qua Senior (62 người) · T07 qua Director (254 người · 127 mã/nhánh)",
          featured: false,
        },
        {
          time: "Tháng 10/2027",
          rank: "💎 DIAMOND",
          money: "250tr – 400tr/tháng",
          meta: "2.046 người (1.023 mã/nhánh) · Vượt mốc 4.400.000 CV nhánh yếu · Cộng hưởng 5 tầng bùng nổ!",
          featured: false,
        },
        {
          time: "Tháng 12/2027",
          rank: "👑 AMBASSADOR",
          money: "Hướng tới 1 tỷ/tháng",
          meta: "8.190 người (4.095 mã/nhánh · 40,95M CV/nhánh) — Vượt xa chuẩn Ambassador 22.000.000 CV/nhánh!",
          featured: true,
        },
      ],
      months: [
        { m: 1, label: "T01/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 1, totalPeople: 13, goldL: 3, goldR: 3, weakCv: 30000, income: "6,5 triệu", incomeNum: 6.5, rank: "Kích hoạt phép nhân", rankType: "base", focus: "Kỷ luật 1×1 tháng đầu: Khoa tuyển 1 đại bàng Vàng + giúp 1 F1 đầu tiên (Loan/Sương) tuyển 1 người y hệt." },
        { m: 2, label: "T02/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 3, totalPeople: 17, goldL: 5, goldR: 5, weakCv: 50000, income: "10,5 triệu", incomeNum: 10.5, rank: "Nhịp nhân đôi #2", rankType: "base", focus: "Khoa tuyển 1 + giúp 3 đồng đội mỗi người tuyển 1 → tổng 4 người mới (đều chuẩn hóa lên Vàng trong 1–3 tháng)." },
        { m: 3, label: "T03/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 7, totalPeople: 25, goldL: 9, goldR: 8, weakCv: 85000, income: "21,7 triệu", incomeNum: 21.7, rank: "🏆 MANAGER", rankType: "manager", isMilestone: true, focus: "Khoa tuyển 1 + giúp tuyến dưới tuyển 7 → CÁN MỐC MANAGER T03/2027 sớm đúng khẩu lệnh (≥80.000 CV nhánh yếu)!" },
        { m: 4, label: "T04/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 15, totalPeople: 41, goldL: 17, goldR: 16, weakCv: 165000, income: "30,0 triệu", incomeNum: 30.0, rank: "Tăng tốc x2 #4", rankType: "manager", focus: "Khoa tuyển 1 + giúp toàn đội tuyển 15 người (mỗi người 1 người/tháng) → tổng hệ thống vượt 41 người!" },
        { m: 5, label: "T05/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 31, totalPeople: 73, goldL: 33, goldR: 32, weakCv: 325000, income: "45,0 triệu", incomeNum: 45.0, rank: "💎 SENIOR MANAGER", rankType: "senior", isMilestone: true, focus: "Khoa tuyển 1 + giúp tuyến dưới nhân bản 31 người mới → VƯỢT MỐC SENIOR MANAGER (≥240.000 CV nhánh yếu)!" },
        { m: 6, label: "T06/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 63, totalPeople: 137, goldL: 65, goldR: 64, weakCv: 645000, income: "72,0 triệu", incomeNum: 72.0, rank: "🌟 DIRECTOR", rankType: "director", isMilestone: true, focus: "Khoa tuyển 1 + tuyến dưới nhân bản 63 người → CHẠM DIRECTOR ngay giữa năm (≥550.000 CV nhánh yếu · mở 10% Cộng hưởng)!" },
        { m: 7, label: "T07/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 127, totalPeople: 265, goldL: 129, goldR: 128, weakCv: 1285000, income: "110 triệu", incomeNum: 110, rank: "Hệ thống tự chạy", rankType: "director", focus: "Hàng chục F1–F3 tự vận hành Zoom mời người mỗi tối; Khoa tập trung huấn luyện nhóm Manager tuyến dưới." },
        { m: 8, label: "T08/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 255, totalPeople: 521, goldL: 257, goldR: 256, weakCv: 2565000, income: "175 triệu", incomeNum: 175, rank: "Tiền Diamond", rankType: "director", focus: "Đào tạo ít nhất 4 nhánh F1 (Loan, Sương, Hằng, Đắc Nhân/Hồng) chạm Director để kích hoạt cộng hưởng 5 tầng!" },
        { m: 9, label: "T09/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 511, totalPeople: 1033, goldL: 513, goldR: 512, weakCv: 5125000, income: "280 triệu", incomeNum: 280, rank: "💎 DIAMOND", rankType: "senior", isMilestone: true, focus: "VƯỢT MỐC DIAMOND (≥4.400.000 CV nhánh yếu)! Quy mô vượt 1.000 người toàn quốc nhờ sao chép 1 người/tháng." },
        { m: 10, label: "T10/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 1023, totalPeople: 2057, goldL: 1025, goldR: 1024, weakCv: 10245000, income: "450 triệu", incomeNum: 450, rank: "Blue Diamond", rankType: "senior", focus: "Hệ thống vượt 2.000 người; Khoa chỉ cần giữ vững văn hóa đào tạo & 1 F1 mẫu mực/tháng." },
        { m: 11, label: "T11/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 2047, totalPeople: 4105, goldL: 2049, goldR: 2048, weakCv: 20485000, income: "720 triệu", incomeNum: 720, rank: "Sát đỉnh Ambassador", rankType: "director", focus: "Tiến sát 22.000.000 CV nhánh yếu (chỉ còn 1 bước nhân đôi cuối cùng trong tháng 12)!" },
        { m: 12, label: "T12/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 4095, totalPeople: 8201, goldL: 4097, goldR: 4096, weakCv: 40965000, income: "1 Tỷ/tháng", incomeNum: 1000, rank: "👑 AMBASSADOR", rankType: "director", isMilestone: true, focus: "CÁN ĐÍCH 👑 AMBASSADOR (vượt xa chuẩn 22.000.000 CV/nhánh)! Khoa chỉ tự tuyển ĐÚNG 12 F1 suốt cả năm — sức mạnh đến từ việc dạy tuyến dưới sao chép!" },
      ],
    },

    steady: {
      id: "steady",
      targetRank: "💎 SENIOR MANAGER (T10/2027)",
      title: "Chế Độ Vừa Sức An Toàn: Manager T05 · Senior Manager T10 · Tiền Director T12",
      milestones: [
        {
          time: "Cột mốc #1 · Tháng 5/2027",
          rank: "🏆 MANAGER",
          money: "~15,7 – 20tr/tháng",
          meta: "20 người · 16 Mã Vàng (8 Trái / 8 Phải) · ≥80.000 CV nhánh yếu (khớp 100% trang /manager)",
          featured: true,
        },
        {
          time: "Cột mốc #2 · Tháng 10/2027",
          rank: "💎 SENIOR MANAGER",
          money: "~40 triệu/tháng",
          meta: "60 người · 49 Mã Vàng (25 Trái / 24 Phải) · ≥240.000 CV nhánh yếu (+22tr thưởng đạt chuẩn)",
          featured: false,
        },
        {
          time: "Cột mốc #3 · Tháng 12/2027",
          rank: "🚀 TIỀN DIRECTOR",
          money: "~52 triệu/tháng",
          meta: "88 người · 72 Mã Vàng (37 Trái / 35 Phải) · ~360.000 CV nhánh yếu (chốt Director Quý 1/2028)",
          featured: false,
        },
      ],
      months: [
        { m: 1, label: "T01/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 1, totalPeople: 13, goldL: 2, goldR: 2, weakCv: 24800, income: "5,2 triệu", incomeNum: 5.2, rank: "Khởi động đều", rankType: "base", focus: "Khoa tuyển 1 F1 + giúp 1 F1 tuyển người; Đắc Nhân & Ánh Hằng tích lũy Đồng → Bạc." },
        { m: 2, label: "T02/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 1, totalPeople: 15, goldL: 4, goldR: 3, weakCv: 36500, income: "7,4 triệu", incomeNum: 7.4, rank: "Củng cố F1", rankType: "base", focus: "Khoa tuyển 1 + giúp tuyến dưới tuyển 1; Đức Phúc & Thu Hồng chốt Vàng." },
        { m: 3, label: "T03/2027", q: "q1", khoaRecruit: 1, downlineRecruit: 1, totalPeople: 17, goldL: 5, goldR: 5, weakCv: 52000, income: "9,8 triệu", incomeNum: 9.8, rank: "65% Manager", rankType: "base", focus: "F2 dưới Loan & F3 Ngọc Hiền chốt Vàng; hai nhánh giữ cân đều 5–5." },
        { m: 4, label: "T04/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 1, totalPeople: 19, goldL: 6, goldR: 6, weakCv: 66200, income: "11,2 triệu", incomeNum: 11.2, rank: "Sát nút Manager", rankType: "base", focus: "Nguyễn Anh Khoa & F2 dưới Sương chốt Vàng; chỉ còn cách Manager ~14.000 CV." },
        { m: 5, label: "T05/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 0, totalPeople: 20, goldL: 8, goldR: 8, weakCv: 83000, income: "15,7–20tr", incomeNum: 18.0, rank: "🏆 MANAGER", rankType: "manager", isMilestone: true, focus: "CHÍNH THỨC LÊN MANAGER (khớp 100% Case Study chi tiết tại trang /manager)! Nhận thưởng đạt chuẩn +10tr." },
        { m: 6, label: "T06/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 5, totalPeople: 26, goldL: 11, goldR: 10, weakCv: 108000, income: "20,0 triệu", incomeNum: 20.0, rank: "Ổn định 20tr/tháng", rankType: "manager", focus: "Khoa tuyển 1 + giúp 5 F1 mỗi bạn tuyển 1 người mới; khóa dòng tiền thụ động ≥20 triệu/tháng." },
        { m: 7, label: "T07/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 6, totalPeople: 33, goldL: 14, goldR: 13, weakCv: 138000, income: "24,0 triệu", incomeNum: 24.0, rank: "Mở rộng tầng sâu", rankType: "manager", focus: "Nhân bản công thức 1 người/tháng cho nhóm F1–F2 đã có thu nhập thực tế." },
        { m: 8, label: "T08/2027", q: "q23", khoaRecruit: 1, downlineRecruit: 7, totalPeople: 41, goldL: 17, goldR: 17, weakCv: 172000, income: "29,0 triệu", incomeNum: 29.0, rank: "72% Senior", rankType: "manager", focus: "Loan & Sương tiến sát danh hiệu Manager; hệ thống vượt 40 thành viên." },
        { m: 9, label: "T09/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 8, totalPeople: 50, goldL: 21, goldR: 20, weakCv: 207000, income: "34,0 triệu", incomeNum: 34.0, rank: "Cận Senior", rankType: "manager", focus: "Tổ chức 4 buổi Zoom chia sẻ/tháng; cộng hưởng tái tiêu dùng đầu tháng." },
        { m: 10, label: "T10/2027", q: "q4", khoaRecruit: 1, downlineRecruit: 9, totalPeople: 60, goldL: 25, goldR: 24, weakCv: 245000, income: "40,0 triệu", incomeNum: 40.0, rank: "💎 SENIOR MANAGER", rankType: "senior", isMilestone: true, focus: "CHÍNH THỨC LÊN SENIOR MANAGER! Vượt 240.000 CV nhánh yếu (24 Vàng), thu nhập chạm 40 triệu/tháng." },
        { m: 11, label: "T11/2027", q: "q4", khoaRecruit: 0, downlineRecruit: 13, totalPeople: 73, goldL: 31, goldR: 29, weakCv: 298000, income: "46,0 triệu", incomeNum: 46.0, rank: "Xây đà Director", rankType: "senior", focus: "Tập trung 100% kèm cặp tuyến dưới chốt 13 người mới & đẩy nhánh yếu lên 30+ Vàng." },
        { m: 12, label: "T12/2027", q: "q4", khoaRecruit: 0, downlineRecruit: 15, totalPeople: 88, goldL: 37, goldR: 35, weakCv: 360000, income: "52,0 triệu", incomeNum: 52.0, rank: "🚀 TIỀN DIRECTOR", rankType: "director", isMilestone: true, focus: "Khép lại 2027 với 88 thành viên, 72 Mã Vàng & thu nhập 52 triệu/tháng — sẵn sàng chốt Director Quý 1/2028!" },
      ],
    },
  };

  const DAILY_ACTIONS = [
    { id: "d1", text: "Cài đặt não bộ 3 thời điểm vàng + bắn Flash 2 giây (Sáng vừa dậy · Sau ăn trưa · Trước khi ngủ) bằng cảm xúc thật sự." },
    { id: "d2", text: "Dùng sản phẩm đều như ăn cơm (2 gói đạm TopaPro, VHealth, 4 viên Genecel) → bán cho chính mình & giữ năng lượng 18–20 tuổi." },
    { id: "d3", text: "Kết nối & làm ấm tối thiểu 5 người/ngày (Zalo, Facebook, chạy bộ, pickleball, Gen Z, nhóm khởi nghiệp)." },
    { id: "d4", text: "Đăng 1 nội dung giá trị thật (sức khỏe, định hướng việc làm, câu chuyện đội ngũ, trải nghiệm sản phẩm) để thu hút tự nhiên." },
  ];

  const WEEKLY_ACTIONS = [
    { id: "w1", text: "Luyện sắc bén kỹ năng 'Mời người đến ngồi nghe': mời tối thiểu 2–3 ứng viên vào Zoom (EMC / Nền tảng số 4.1) hoặc cà phê 1–1." },
    { id: "w2", text: "Chăm sóc & review tiến độ To-Do / điểm CV / tính cách & giờ rảnh của 5 F1 nòng cốt trên web vinalink.khoachaybo.com." },
    { id: "w3", text: "Lọc ứng viên mới bằng bảng 8 tiêu chí Chân dung F1 (ưu tiên #1–#4) để tập trung đúng đại bàng." },
    { id: "w4", text: "Kiểm tra cân nhánh Trái – Phải hằng tuần để không bỏ phí chu kỳ cân nhánh 3.000 CV." },
  ];

  const MONTHLY_ACTIONS = [
    { id: "m1", text: "Đầu tháng họp 5 F1 phân công chiến lược 'Đồng đội hợp lực': chọn rõ tháng này giúp ai tuyển F2 & đẩy ai lên Vàng ở nhánh yếu!" },
    { id: "m2", text: "Đạt kỷ luật vàng: bản thân tuyển tối thiểu 1 F1 chất lượng/tháng & dạy tuyến dưới tuyển 1 người giống mình (12 tháng → Ambassador)." },
    { id: "m3", text: "Hỗ trợ F1 mới hoàn thành 2 F1 Vàng đầu tiên → nhận ngay 4,9 triệu để tầng đáy có niềm tin và tiền thật ngay lập tức." },
    { id: "m4", text: "Cuối tháng đối soát bảng mục tiêu 2027: cập nhật số người, số Vàng Trái/Phải, CV nhánh yếu & rút kinh nghiệm cho tháng sau." },
  ];

  const state = {
    scenario: "director",
    quarter: "all",
    checks: loadChecks(),
  };

  function loadChecks() {
    try {
      return JSON.parse(localStorage.getItem(CHECK_STORAGE_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function saveChecks() {
    try {
      localStorage.setItem(CHECK_STORAGE_KEY, JSON.stringify(state.checks));
    } catch (_) {}
  }

  function showToast(msg) {
    const el = document.getElementById("mt-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function fmtNum(n) {
    return Number(n || 0).toLocaleString("vi-VN");
  }

  function renderTreeNode(node) {
    if (node.open) {
      return `
        <div class="tree-node open-slot">
          <div class="tree-node-top">
            <strong style="color:var(--text-sec)">${node.name}</strong>
            <span class="rank-badge base">${node.tier}</span>
          </div>
          <div style="font-size:11.8px">${node.role}</div>
        </div>
      `;
    }
    const childrenHtml =
      node.children && node.children.length
        ? `<div class="tree-children">${node.children.map(renderTreeNode).join("")}</div>`
        : "";
    return `
      <div>
        <div class="tree-node ${node.isGold ? "gold" : "real"}">
          <div class="tree-node-top">
            <div>
              <strong>${node.name}</strong>
              <span class="mono" style="font-size:11px;color:var(--text-muted);margin-left:5px">#${node.id}</span>
            </div>
            <span class="rank-badge ${node.isGold ? "manager" : "base"}">${node.tier}</span>
          </div>
          <div style="font-size:12px;font-weight:700;color:${node.isGold ? "var(--gold)" : "var(--primary-dark)"}">${node.status}</div>
          <div style="font-size:12px;color:var(--text-sec)">${node.role}</div>
        </div>
        ${childrenHtml}
      </div>
    `;
  }

  function renderGrowthSvg(months) {
    const w = 920;
    const h = 290;
    const padL = 58;
    const padR = 54;
    const padT = 36;
    const padB = 46;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const maxPeople = Math.max(...months.map((x) => x.totalPeople), 100);
    const maxIncome = Math.max(...months.map((x) => x.incomeNum), 60);
    const barW = Math.floor(plotW / months.length) - 14;

    const xAt = (i) => padL + (i + 0.5) * (plotW / months.length);
    const yPeople = (v) => padT + plotH - (v / maxPeople) * plotH;
    const yIncome = (v) => padT + plotH - (v / maxIncome) * plotH;

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((r) => {
        const y = padT + plotH * (1 - r);
        const valP = Math.round(maxPeople * r);
        const valI = Math.round(maxIncome * r);
        return `
          <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e5ece8" stroke-dasharray="4 4" />
          <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtNum(valP)}</text>
          <text x="${w - padR + 8}" y="${y + 4}" text-anchor="start" font-size="11" fill="#a16207">${valI >= 1000 ? "1tỷ" : `${valI}tr`}</text>
        `;
      })
      .join("");

    const bars = months
      .map((item, i) => {
        const cx = xAt(i);
        const bx = cx - barW / 2;
        const by = yPeople(item.totalPeople);
        const bh = Math.max(4, padT + plotH - by);
        const fill = item.isMilestone ? "#0a7d48" : "#86efac";
        return `
          <rect x="${bx}" y="${by}" width="${barW}" height="${bh}" rx="6" fill="${fill}" opacity="${item.isMilestone ? "0.95" : "0.85"}" />
          <text x="${cx}" y="${Math.max(24, by - 8)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f37">${fmtNum(item.totalPeople)}</text>
          <text x="${cx}" y="${h - 24}" text-anchor="middle" font-size="11.5" font-weight="${item.isMilestone ? "800" : "600"}" fill="${item.isMilestone ? "#065f37" : "#475569"}">${item.label.replace("/2027", "")}</text>
          ${
            item.isMilestone
              ? `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#a16207">${item.rank.replace(/[^A-Za-zÀ-ỹ\s]/g, "").trim().split(" ")[0]}</text>`
              : ""
          }
        `;
      })
      .join("");

    const pts = months.map((item, i) => `${xAt(i)},${yIncome(item.incomeNum)}`).join(" ");
    const dots = months
      .map((item, i) => {
        const cx = xAt(i);
        const cy = yIncome(item.incomeNum);
        return `<circle cx="${cx}" cy="${cy}" r="${item.isMilestone ? 6.5 : 4.5}" fill="${item.isMilestone ? "#eab308" : "#d97706"}" stroke="#fff" stroke-width="2" />`;
      })
      .join("");

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:960px;height:auto;display:block;margin:0 auto" role="img" aria-label="Biểu đồ tăng trưởng số người hệ thống và thu nhập từng tháng 2027">
        ${gridLines}
        ${bars}
        <polyline fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
        ${dots}
        <text x="${padL}" y="15" font-size="11" font-weight="800" fill="#065f37">Số người hệ thống (cột xanh)</text>
        <text x="${w - padR}" y="15" text-anchor="end" font-size="11" font-weight="800" fill="#a16207">Thu nhập/tháng (đường vàng)</text>
      </svg>
    `;
  }

  function renderChecklist(title, subtitle, items) {
    const done = items.filter((it) => state.checks[it.id]).length;
    return `
      <div class="action-col">
        <div>
          <h3>${title} <span class="mono" style="font-size:12px;color:var(--text-muted)">(${done}/${items.length})</span></h3>
          <div style="font-size:12px;color:var(--text-muted)">${subtitle}</div>
        </div>
        ${items
          .map((it) => {
            const isDone = Boolean(state.checks[it.id]);
            return `
              <button type="button" class="check-item ${isDone ? "done" : ""}" data-check-id="${it.id}">
                <span class="check-box">${isDone ? "✓" : ""}</span>
                <span>${it.text}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function render() {
    const app = document.getElementById("mt-app");
    if (!app) return;

    const sc = SCENARIOS[state.scenario];
    const filteredMonths =
      state.quarter === "all" ? sc.months : sc.months.filter((x) => x.q === state.quarter);

    const sumKhoaRecruit = sc.months.reduce((acc, r) => acc + r.khoaRecruit, 0);
    const sumDownlineRecruit = sc.months.reduce((acc, r) => acc + r.downlineRecruit, 0);
    const finalRow = sc.months[sc.months.length - 1];

    app.innerHTML = `
      <!-- 1. HERO: CHỌN ĐÍCH DANH HIỆU CUỐI NĂM 2027 -->
      <section class="mt-hero" id="sec-overview">
        <div class="hero-badge-row">
          <span class="hero-pill">🚀 Bản Đồ Sự Nghiệp 2027 · Phạm Đăng Khoa (ID 370076)</span>
          <span class="hero-pill">Xuất phát: 11 người thật · 2 F1 Vàng (Loan &amp; Sương)</span>
        </div>
        <h1 class="hero-title">${sc.title}</h1>
        <p class="hero-mantra">
          <strong>Khẩu lệnh 3 giờ vàng:</strong> “Khoa sẽ lên chức <strong>Manager vào tháng 3/2027</strong>; có mức lương thụ động <strong>20 triệu/tháng</strong>, được đi chơi thoải mái vẫn có tiền, có người yêu thương mình đi với mình.”
        </p>

        <div class="mode-switch" role="tablist" aria-label="Chọn đích danh hiệu 2027">
          <button type="button" class="mode-btn ${state.scenario === "ambassador" ? "active" : ""}" data-mode="ambassador">
            👑 Đích 2027: AMBASSADOR (Phép nhân 1×1 · 8.190 người)
          </button>
          <button type="button" class="mode-btn ${state.scenario === "director" ? "active" : ""}" data-mode="director">
            🔥 Đích 2027: DIRECTOR (Manager T03 · Senior T08 · Director T12)
          </button>
          <button type="button" class="mode-btn ${state.scenario === "steady" ? "active" : ""}" data-mode="steady">
            🌿 Đích 2027: SENIOR MANAGER (Vừa sức: Manager T05 · Senior T10)
          </button>
        </div>

        <div class="milestones-3">
          ${sc.milestones
            .map(
              (ms) => `
                <article class="milestone-card ${ms.featured ? "featured" : ""}">
                  <div class="ms-time">${ms.time}</div>
                  <div class="ms-rank">${ms.rank}</div>
                  <div class="ms-money mono">${ms.money}</div>
                  <div class="ms-meta">${ms.meta}</div>
                </article>
              `
            )
            .join("")}
        </div>
      </section>

      <!-- 2. CÂY SƠ ĐỒ THỰC TẾ LÊN AMBASSADOR (TÊN THẬT + Ô TRỐNG CẦN LẤP) -->
      <section class="mt-card" id="sec-ambassador-tree">
        <span class="sec-kicker gold">Sơ đồ nhị phân thực tế của Anh Khoa → Đỉnh cao Ambassador</span>
        <h2 class="sec-title">🌳 Cây Sơ Đồ Thực Tế Lên 👑 AMBASSADOR (Đã Điền Tên 11 Người Thật + Vị Trí Trống)</h2>
        <p class="sec-sub">
          Màu <strong>vàng</strong> là F1 đã chốt NPP Vàng thật (<strong>Loan</strong> &amp; <strong>Sương</strong>), viền <strong>xanh lá</strong> là thành viên thật đang có mã số trên cây, ô <strong>nét đứt</strong> là các vị trí trống cần anh Khoa tuyển mới hoặc hỗ trợ tuyến dưới lấp đầy để nhân bản xuống 12 tầng lên <strong>👑 Ambassador</strong>!
        </p>

        <div class="tree-root-wrap">
          <div class="tree-root-node">
            <div style="font-size:11.5px;font-weight:800;color:#fde047;letter-spacing:0.05em">ĐỈNH CÂY HỆ THỐNG · NPP VÀNG (10.120 CV)</div>
            <div style="font-size:18px;font-weight:800;margin-top:2px">👑 PHẠM ĐĂNG KHOA <span class="mono" style="font-size:13px;opacity:0.88">#370076</span></div>
            <div style="font-size:12px;opacity:0.9;margin-top:2px">Trái: 14.916 CV (5 người thật) &nbsp;|&nbsp; Phải: 13.944 CV (6 người thật)</div>
          </div>
          <div class="tree-connector-v"></div>
        </div>

        <div class="tree-branches">
          <div class="tree-branch-col left">
            <div class="tree-branch-head">
              <strong style="color:#0369a1;font-size:14px">${REAL_TREE.left.title}</strong>
              <span class="rank-badge manager">1 Vàng thật: Loan</span>
            </div>
            ${REAL_TREE.left.nodes.map(renderTreeNode).join("")}
          </div>

          <div class="tree-branch-col right">
            <div class="tree-branch-head">
              <strong style="color:#6d28d9;font-size:14px">${REAL_TREE.right.title}</strong>
              <span class="rank-badge manager">1 Vàng thật: Sương</span>
            </div>
            ${REAL_TREE.right.nodes.map(renderTreeNode).join("")}
          </div>
        </div>

        <div style="margin-top:18px">
          <div style="font-weight:800;font-size:13.5px;color:var(--text)">🪜 5 Nấc Thang Từ Cây Hiện Tại Lên Đỉnh 👑 AMBASSADOR (Tính theo điểm CV tích lũy nhánh yếu — KHÔNG RESET!)</div>
          <div class="amb-ladder-strip">
            <div class="amb-step">
              <div style="font-weight:800;color:var(--gold)">🏆 Manager</div>
              <div class="mono" style="font-weight:800;margin:3px 0">80.000 CV</div>
              <div style="color:var(--text-muted)">8 Vàng/nhánh<br/>~21,7tr/tháng</div>
            </div>
            <div class="amb-step">
              <div style="font-weight:800;color:var(--indigo)">💎 Senior Mgr</div>
              <div class="mono" style="font-weight:800;margin:3px 0">240.000 CV</div>
              <div style="color:var(--text-muted)">24 Vàng/nhánh<br/>~40tr/tháng</div>
            </div>
            <div class="amb-step">
              <div style="font-weight:800;color:var(--primary-dark)">🌟 Director</div>
              <div class="mono" style="font-weight:800;margin:3px 0">550.000 CV</div>
              <div style="color:var(--text-muted)">55 Vàng/nhánh<br/>~70tr/tháng</div>
            </div>
            <div class="amb-step">
              <div style="font-weight:800;color:#0284c7">💠 Diamond</div>
              <div class="mono" style="font-weight:800;margin:3px 0">4.400.000 CV</div>
              <div style="color:var(--text-muted)">440 Vàng/nhánh<br/>250–400tr/tháng</div>
            </div>
            <div class="amb-step crown">
              <div style="font-weight:800;color:#854d0e">👑 AMBASSADOR</div>
              <div class="mono" style="font-weight:800;margin:3px 0;color:var(--primary-dark)">22.000.000 CV</div>
              <div style="color:#713f12;font-weight:700">2.200 Vàng/nhánh<br/>Hướng tới 1 tỷ/tháng!</div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. 5 CƠ SỞ THỰC TẾ -->
      <section class="mt-card" id="sec-basis">
        <span class="sec-kicker">Cơ sở khoa học &amp; Số liệu thật 100%</span>
        <h2 class="sec-title">📊 5 Cơ Sở Thực Tế Để Anh Khoa Chinh Phục Mục Tiêu 2027</h2>
        <p class="sec-sub">Không phải bắt đầu từ số 0 — mọi mục tiêu đều được tính ngược từ nền móng thực tế 31/12/2026 &amp; quy luật phép nhân của Vinalink:</p>

        <div class="baseline-grid">
          <div class="base-stat">
            <div class="base-val mono">10.120 CV</div>
            <div class="base-lbl">Anh Khoa đã chốt <strong>NPP Vàng</strong> từ T11/2026</div>
          </div>
          <div class="base-stat">
            <div class="base-val mono">11 thành viên</div>
            <div class="base-lbl">Đã có sẵn trên 2 nhánh (gồm <strong>2 F1 Vàng</strong>: Loan &amp; Sương)</div>
          </div>
          <div class="base-stat">
            <div class="base-val mono">14.916 / 13.944</div>
            <div class="base-lbl">Tích lũy CV Trái / Phải cực cân (<strong>bảo lưu vĩnh viễn!</strong>)</div>
          </div>
          <div class="base-stat">
            <div class="base-val mono">5.450.000đ</div>
            <div class="base-lbl">Thu nhập thật T11 + T12 chứng minh cơ chế ra tiền ngay</div>
          </div>
        </div>

        <div class="basis-grid">
          <div class="basis-item">
            <strong class="b-head">1️⃣ Không cần một mình tuyển hàng nghìn người!</strong>
            Ngay cả ở kịch bản đỉnh cao <strong>👑 Ambassador (8.190 người)</strong>, suốt cả năm 2027 anh Khoa chỉ cần tự tuyển đúng <strong>12 F1 chất lượng (1 người/tháng)</strong> — 99,8% sức mạnh còn lại đến từ việc <strong>giúp tuyến dưới sao chép y hệt</strong>!
          </div>
          <div class="basis-item">
            <strong class="b-head">2️⃣ Đích Manager T03/2027 chỉ cách 6,6 Vàng mỗi nhánh</strong>
            Hiện nhánh yếu Phải đã có <strong>13.944 CV</strong> → chỉ thiếu <strong>66.056 CV</strong> chia 3 tháng = <strong>~2,2 Vàng/nhánh/tháng</strong> từ 9 thành viên thật đang sẵn trên cây (Đắc Nhân, Đức Phúc, Anh Khoa, Phượng, Hằng, Ngọc Hiền, Hồng, Phú Hào)!
          </div>
          <div class="basis-item">
            <strong class="b-head">3️⃣ Cơ chế Vinalink cộng dồn không reset &amp; không đồng cấp</strong>
            Vào ID 0 đồng, điểm tích lũy vĩnh viễn, tầng đáy tuyển <strong>2 Vàng nhận ngay 4,9 triệu</strong> giúp F1 có niềm tin thật ngay tháng đầu; lên Director mở khóa thêm <strong>10% Cộng hưởng F1–F2 &amp; 5% F3–F5</strong>!
          </div>
          <div class="basis-item">
            <strong class="b-head">4️⃣ Đủ 100% vũ khí số, giáo trình EMC &amp; Cài Đặt Não Bộ</strong>
            Có sẵn web app <strong>vinalink.khoachaybo.com</strong>, bộ câu hỏi HBL/Amway, video <strong>WHY VINALINK (7 Lý do)</strong>, phễu <strong>Zoom Gen Z 4.1</strong>, và nghi thức <strong>Cài Đặt Não Bộ 3 Giờ Vàng + Flash 2 Giây</strong>!
          </div>
        </div>
      </section>

      <!-- 4. BIỂU ĐỒ TĂNG TRƯỞNG 12 THÁNG -->
      <section class="mt-card" id="sec-chart">
        <span class="sec-kicker indigo">Trực quan hóa 12 tháng 2027 · ${sc.targetRank}</span>
        <h2 class="sec-title">📈 Biểu Đồ Tăng Trưởng Quy Mô Hệ Thống &amp; Thu Nhập (T01 → T12/2027)</h2>
        <p class="sec-sub">Từ <strong>11 thành viên</strong> cuối 2026 lên <strong>${fmtNum(finalRow.totalPeople)} thành viên</strong> cuối 2027 (${sc.targetRank})!</p>
        <div class="chart-legend">
          <span><span class="leg-dot" style="background:#86efac"></span>Quy mô hệ thống (người)</span>
          <span><span class="leg-dot" style="background:#0a7d48"></span>Tháng đạt cột mốc danh hiệu</span>
          <span><span class="leg-dot" style="background:#d97706"></span>Thu nhập ước tính/tháng</span>
        </div>
        <div class="chart-wrap">${renderGrowthSvg(sc.months)}</div>
      </section>

      <!-- 5. LỘ TRÌNH TUYỂN DỤNG CHI TIẾT TỪNG THÁNG 1 (T01 -> T12/2027) -->
      <section class="mt-card" id="sec-monthly">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div>
            <span class="sec-kicker gold">Chi tiết từng tháng một · ${sc.targetRank}</span>
            <h2 class="sec-title">🗓️ Cần Tuyển Bao Nhiêu &amp; Giúp Tuyến Dưới Tuyển Bao Nhiêu (T01 → T12/2027)</h2>
            <p class="sec-sub">Tách bạch rõ <strong>Khoa tự tuyển F1</strong> vs <strong>Giúp tuyến dưới tuyển (F2–Fn)</strong> mỗi tháng để anh Khoa biết chính xác KPI từng tháng!</p>
          </div>
          <button type="button" class="mt-btn mt-btn-gold" id="btn-copy-summary">📋 Copy kế hoạch 2027 gửi Zalo</button>
        </div>

        <div class="recruit-kpi-strip">
          <div class="recruit-kpi">
            <div style="font-size:11.5px;font-weight:700;color:var(--primary-dark)">👤 KHOA TRỰC TIẾP TUYỂN (CẢ NĂM)</div>
            <div class="mono" style="font-size:21px;font-weight:800;color:var(--primary-dark)">+${fmtNum(sumKhoaRecruit)} F1</div>
          </div>
          <div class="recruit-kpi">
            <div style="font-size:11.5px;font-weight:700;color:var(--primary-dark)">🤝 GIÚP TUYẾN DƯỚI TUYỂN (CẢ NĂM)</div>
            <div class="mono" style="font-size:21px;font-weight:800;color:var(--primary-dark)">+${fmtNum(sumDownlineRecruit)} người</div>
          </div>
          <div class="recruit-kpi gold">
            <div style="font-size:11.5px;font-weight:700;color:var(--gold)">🌳 TỔNG HỆ THỐNG CUỐI T12/2027</div>
            <div class="mono" style="font-size:21px;font-weight:800;color:var(--gold)">${fmtNum(finalRow.totalPeople)} người</div>
          </div>
          <div class="recruit-kpi gold">
            <div style="font-size:11.5px;font-weight:700;color:var(--gold)">🏆 DANH HIỆU ĐÍCH CUỐI 2027</div>
            <div style="font-size:16px;font-weight:800;color:var(--text);margin-top:3px">${sc.targetRank}</div>
          </div>
        </div>

        <div class="q-tabs">
          <button type="button" class="q-tab ${state.quarter === "all" ? "active" : ""}" data-q="all">Tất cả 12 tháng</button>
          <button type="button" class="q-tab ${state.quarter === "q1" ? "active" : ""}" data-q="q1">Quý 1 (T01–T03)</button>
          <button type="button" class="q-tab ${state.quarter === "q23" ? "active" : ""}" data-q="q23">Quý 2–3 (T04–T08)</button>
          <button type="button" class="q-tab ${state.quarter === "q4" ? "active" : ""}" data-q="q4">Quý 4 (T09–T12)</button>
        </div>

        <div class="table-scroll">
          <table class="mt-table">
            <thead>
              <tr>
                <th>Tháng</th>
                <th>Khoa tuyển F1</th>
                <th>Giúp tuyến dưới tuyển</th>
                <th>Tổng hệ thống</th>
                <th>Vàng (T / P)</th>
                <th>CV Nhánh Yếu</th>
                <th>Thu nhập</th>
                <th>Cột mốc</th>
                <th>Trọng tâm hành động</th>
              </tr>
            </thead>
            <tbody>
              ${filteredMonths
                .map(
                  (row) => `
                    <tr class="${row.isMilestone ? "milestone-row" : ""}">
                      <td class="mono" style="font-weight:800;white-space:nowrap">${row.label}</td>
                      <td class="mono" style="font-weight:800;color:var(--primary);white-space:nowrap">+${fmtNum(row.khoaRecruit)} F1</td>
                      <td class="mono" style="font-weight:800;color:#0284c7;white-space:nowrap">+${fmtNum(row.downlineRecruit)} người</td>
                      <td class="mono" style="font-weight:800;white-space:nowrap">${fmtNum(row.totalPeople)} người</td>
                      <td class="mono" style="white-space:nowrap">
                        <strong>${fmtNum(row.goldL + row.goldR)}</strong>
                        <div style="font-size:11px;color:var(--text-muted)">T:${fmtNum(row.goldL)} · P:${fmtNum(row.goldR)}</div>
                      </td>
                      <td class="mono" style="font-weight:700;color:var(--primary-dark);white-space:nowrap">${fmtNum(row.weakCv)} CV</td>
                      <td class="mono" style="font-weight:800;color:var(--gold);white-space:nowrap">${row.income}</td>
                      <td><span class="rank-badge ${row.rankType}">${row.rank}</span></td>
                      <td style="font-size:12.5px;color:var(--text-sec)">${row.focus}</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 6. CẦN LÀM GÌ MỖI NGÀY / TUẦN / THÁNG -->
      <section class="mt-card" id="sec-actions">
        <span class="sec-kicker">Kế hoạch hành động cụ thể — Bấm tick theo dõi kỷ luật mỗi ngày!</span>
        <h2 class="sec-title">⚡ Cần Làm Gì Để Về Đích Đúng Hẹn 2027?</h2>
        <p class="sec-sub">Dù chọn đích <strong>Senior Manager</strong>, <strong>Director</strong> hay <strong>👑 Ambassador</strong>, mọi thành tựu đều đến từ 3 nhịp kỷ luật không đứt quãng sau:</p>

        <div class="action-3">
          ${renderChecklist("☀️ Kỷ luật Hằng Ngày", "Làm đều mỗi ngày như hơi thở", DAILY_ACTIONS)}
          ${renderChecklist("📅 Kỷ luật Hằng Tuần", "Giữ nhịp tuyển & chăm đội ngũ", WEEKLY_ACTIONS)}
          ${renderChecklist("🏆 Kỷ luật Hằng Tháng", "Hợp lực cân nhánh & nhân bản", MONTHLY_ACTIONS)}
        </div>
      </section>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.onclick = () => {
        state.scenario = btn.dataset.mode;
        render();
      };
    });

    document.querySelectorAll("[data-q]").forEach((btn) => {
      btn.onclick = () => {
        state.quarter = btn.dataset.q;
        render();
      };
    });

    document.querySelectorAll("[data-check-id]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.checkId;
        state.checks[id] = !state.checks[id];
        saveChecks();
        render();
      };
    });

    const copySummaryBtn = document.getElementById("btn-copy-summary");
    if (copySummaryBtn) {
      copySummaryBtn.onclick = async () => {
        const sc = SCENARIOS[state.scenario];
        const sumK = sc.months.reduce((a, r) => a + r.khoaRecruit, 0);
        const sumD = sc.months.reduce((a, r) => a + r.downlineRecruit, 0);
        const last = sc.months[sc.months.length - 1];
        const lines = [
          `🎯 KẾ HOẠCH 2027 — PHẠM ĐĂNG KHOA (ID 370076 · VINALINK GROUP)`,
          `🏆 Đích cuối 2027: ${sc.targetRank} (${fmtNum(last.totalPeople)} người)`,
          `👤 Khoa trực tiếp tuyển: +${fmtNum(sumK)} F1 | 🤝 Giúp tuyến dưới tuyển: +${fmtNum(sumD)} người`,
          ``,
          ...sc.milestones.map((m) => `• ${m.time}: ${m.rank} — ${m.money} (${m.meta})`),
          ``,
          `👉 Xem cây sơ đồ thực tế (11 người thật) & bảng tuyển từng tháng tại:`,
          `${window.location.origin}/muc-tieu-2027`,
        ].join("\n");
        try {
          await navigator.clipboard.writeText(lines);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = lines;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        showToast("📋 Đã copy kế hoạch 2027 & cây Ambassador để gửi Zalo!");
      };
    }
  }

  const topCopy = document.getElementById("btn-copy-mt");
  if (topCopy) {
    topCopy.onclick = async () => {
      const url = `${window.location.origin}/muc-tieu-2027`;
      try {
        await navigator.clipboard.writeText(url);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = url;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(`🔗 Đã copy link ${url}!`);
    };
  }

  render();
})();
