/* ============================================================================
   Vinalink Group — Interactive Manager 05/2027 Case Study & Real Data Showcase
   Based on Phạm Đăng Khoa (ID 370076) real T10–T12/2026 stats + KHTT 12/06/2026
   ============================================================================ */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. REAL + PROJECTED TEAM MEMBERS (T12/2026 Real -> T05/2027 Manager Target)
  // --------------------------------------------------------------------------
  const MEMBERS = [
    // === NHÁNH TRÁI ===
    {
      id: "372058",
      name: "Đinh Đức Phúc",
      branch: "left",
      tier: 1,
      tierLabel: "F1",
      sponsor: "Phạm Đăng Khoa",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Vàng",
      goldMonth: "02/2027",
      cvNow: 0,
      cvMay: 10300,
      role: "Xây dựng nhánh Trái tầng 1 · Dẫn dắt Nguyễn Anh Khoa",
      incomeMay: 1500000, // HH nhóm & bán lẻ KHTT tháng 5 (đã nhận 2tr bảo trợ Anh Khoa ở T4)
      incomeNote: "Nhận 2.000.000đ bảo trợ Anh Khoa (T4) + 1.500.000đ HH nhóm & KHTT T5",
      color: "#0284c7",
    },
    {
      id: "377098",
      name: "Nguyễn Anh Khoa",
      branch: "left",
      tier: 2,
      tierLabel: "F2",
      sponsor: "Đinh Đức Phúc",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Vàng",
      goldMonth: "04/2027",
      cvNow: 0,
      cvMay: 10300,
      role: "Phát triển khách hàng trẻ & năng động đều hàng tháng",
      incomeMay: 900000,
      incomeNote: "Chốt Vàng T4 + 900.000đ lãi lẻ & HH nhóm T5",
      color: "#0369a1",
    },
    {
      id: "378243",
      name: "Dương Thị Ánh Loan",
      branch: "left",
      tier: 1,
      tierLabel: "F1",
      sponsor: "Phạm Đăng Khoa",
      isReal: true,
      rankNow: "Vàng",
      rankMay: "Vàng",
      goldMonth: "12/2026 (Thật)",
      cvNow: 10000,
      cvMay: 10600,
      role: "F1 trụ cột Nhánh Trái · Chia sẻ Genecel Max & dẫn dắt nhánh F2/F3",
      incomeMay: 2900000, // HH nhóm + bảo trợ/bán lẻ
      incomeNote: "Đã nhận 2.000.000đ bảo trợ Minh Tuấn (T3) + 2.900.000đ HH nhóm & KHTT T5",
      color: "#0f766e",
    },
    {
      id: "381104",
      name: "Trần Minh Tuấn",
      branch: "left",
      tier: 2,
      tierLabel: "F2",
      sponsor: "Dương Thị Ánh Loan",
      isReal: false,
      rankNow: null,
      rankMay: "Vàng",
      goldMonth: "03/2027",
      cvNow: 0,
      cvMay: 10500,
      role: "F2 nòng cốt dưới Loan · Phát triển trực tiếp Mai Anh lên Vàng T5",
      incomeMay: 2600000, // 2tr bảo trợ Mai Anh T5 + 600k HH nhóm
      incomeNote: "2.000.000đ bảo trợ Mai Anh lên Vàng T5 + 600.000đ HH nhóm",
      color: "#0d9488",
    },
    {
      id: "382419",
      name: "Lê Thị Mai Anh",
      branch: "left",
      tier: 3,
      tierLabel: "F3",
      sponsor: "Trần Minh Tuấn",
      isReal: false,
      rankNow: null,
      rankMay: "Vàng",
      goldMonth: "05/2027",
      cvNow: 0,
      cvMay: 10000,
      role: "Mã Vàng F3 chốt mốc T5/2027 · Mở nhánh F4 đầu tiên bên Trái",
      incomeMay: 1200000,
      incomeNote: "Chốt Vàng T5 + bán lẻ bộ Orico & VHealth (~1.200.000đ lãi lẻ)",
      color: "#14b8a6",
    },
    {
      id: "383012",
      name: "Bùi Thảo Vy",
      branch: "left",
      tier: 4,
      tierLabel: "F4",
      sponsor: "Lê Thị Mai Anh",
      isReal: false,
      rankNow: null,
      rankMay: "Khởi nghiệp",
      goldMonth: "Dự kiến T6/27",
      cvNow: 0,
      cvMay: 900,
      role: "Thành viên F4 mới trải nghiệm CapheLink & Orico tạo đà T6/2027",
      incomeMay: 450000,
      incomeNote: "Thu nhập bán lẻ trải nghiệm ban đầu (~450.000đ)",
      color: "#64748b",
    },
    {
      id: "378054",
      name: "Huỳnh Đắc Nhân",
      branch: "left",
      tier: 1,
      tierLabel: "F1",
      sponsor: "Phạm Đăng Khoa",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Vàng",
      goldMonth: "01/2027",
      cvNow: 0,
      cvMay: 10450,
      role: "Quay video Review CapheLink & Quantum · Tuyển Minh Khôi lên Bạc",
      incomeMay: 1900000, // 1tr bảo trợ Minh Khôi lên Bạc + 900k HH nhóm & lẻ
      incomeNote: "1.000.000đ bảo trợ Minh Khôi lên Bạc T5 + 900.000đ HH nhóm/lẻ",
      color: "#b45309",
    },
    {
      id: "382550",
      name: "Nguyễn Minh Khôi",
      branch: "left",
      tier: 2,
      tierLabel: "F2",
      sponsor: "Huỳnh Đắc Nhân",
      isReal: false,
      rankNow: null,
      rankMay: "Bạc",
      goldMonth: "Dự kiến T6/27",
      cvNow: 0,
      cvMay: 4000,
      role: "Biết đến qua video review cà phê của Đắc Nhân · Chốt Gói Bạc T5",
      incomeMay: 850000,
      incomeNote: "Chốt Gói Bạc 4.000 CV + bán lẻ CapheLink (~850.000đ)",
      color: "#64748b",
    },
    {
      id: "382601",
      name: "Trần Quốc Bảo",
      branch: "left",
      tier: 1,
      tierLabel: "F1",
      sponsor: "Phạm Đăng Khoa",
      isReal: false,
      rankNow: null,
      rankMay: "Vàng",
      goldMonth: "05/2027",
      cvNow: 0,
      cvMay: 10000,
      role: "F1 mới của Anh Khoa chốt thẳng Gói Vàng trong tháng về đích T5",
      incomeMay: 1500000,
      incomeNote: "Khởi động NPP Vàng + lãi bán lẻ combo cà phê/Quantum (~1.5tr)",
      color: "#0284c7",
    },
    {
      id: "378945",
      name: "Nguyễn Văn Điền",
      branch: "left",
      tier: 0,
      tierLabel: "Tuyến trên đặt",
      sponsor: "Tuyến trên (354706)",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Khởi nghiệp",
      goldMonth: "—",
      cvNow: 0,
      cvMay: 350,
      role: "Thành viên hệ thống chỉ định (không trực hệ) đặt xuống Nhánh Trái",
      incomeMay: 0,
      incomeNote: "Năng động 350 CV (cộng điểm vào doanh số Nhánh Trái của Khoa)",
      color: "#94a3b8",
    },

    // === NHÁNH PHẢI ===
    {
      id: "372059",
      name: "Phạm Thị Bích Phượng",
      branch: "right",
      tier: 1,
      tierLabel: "F1",
      sponsor: "Phạm Đăng Khoa",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Vàng",
      goldMonth: "05/2027",
      cvNow: 0,
      cvMay: 10000,
      role: "Tích lũy Đồng (T3) → Bạc (T4) → Vàng (T5) · Bảo trợ Ánh Hằng",
      incomeMay: 2100000,
      incomeNote: "Nâng Vàng T5 + 2.100.000đ HH nhóm từ nhánh Hằng/Hiền",
      color: "#7c3aed",
    },
    {
      id: "376947",
      name: "Nguyễn Thị Ánh Hằng",
      branch: "right",
      tier: 2,
      tierLabel: "F2",
      sponsor: "Phạm Thị Bích Phượng",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Vàng",
      goldMonth: "01/2027",
      cvNow: 0,
      cvMay: 10900,
      role: "Chủ phễu Landing Page & Khóa học Massage Giãn cơ · Dẫn dắt Ngọc Hiền",
      incomeMay: 3200000,
      incomeNote: "Đã nhận 2tr bảo trợ Ngọc Hiền (T3) + 3.200.000đ HH nhóm & bán lẻ T5",
      color: "#6d28d9",
    },
    {
      id: "376983",
      name: "Đoàn Thị Ngọc Hiền",
      branch: "right",
      tier: 3,
      tierLabel: "F3",
      sponsor: "Nguyễn Thị Ánh Hằng",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Vàng",
      goldMonth: "03/2027",
      cvNow: 0,
      cvMay: 10600,
      role: "F3 thật đang hoạt động · Chốt Vàng T3, mở nhánh F4 Bảo Trâm T5",
      incomeMay: 1850000,
      incomeNote: "250.000đ bảo trợ Bảo Trâm (1.100 CV) + 1.600.000đ HH nhóm/lẻ T5",
      color: "#9333ea",
    },
    {
      id: "383108",
      name: "Trần Ngọc Bảo Trâm",
      branch: "right",
      tier: 4,
      tierLabel: "F4",
      sponsor: "Đoàn Thị Ngọc Hiền",
      isReal: false,
      rankNow: null,
      rankMay: "Khởi nghiệp",
      goldMonth: "Dự kiến T6/27",
      cvNow: 0,
      cvMay: 1100,
      role: "F4 mới dưới Ngọc Hiền · Trải nghiệm dòng chăm sóc sức khỏe & Orico",
      incomeMay: 550000,
      incomeNote: "Tích lũy 1.100 CV + lãi bán lẻ ban đầu (~550.000đ)",
      color: "#64748b",
    },
    {
      id: "372220",
      name: "Lê Trần Bảo Sương",
      branch: "right",
      tier: 1,
      tierLabel: "F1",
      sponsor: "Phạm Đăng Khoa",
      isReal: true,
      rankNow: "Vàng",
      rankMay: "Vàng",
      goldMonth: "11/2026 (Thật)",
      cvNow: 10000,
      cvMay: 10800,
      role: "F1 Vàng đầu tiên của Anh Khoa · Xây Profile Zalo & dẫn dắt Hoàng Nam",
      incomeMay: 3100000,
      incomeNote: "Đã nhận 2tr bảo trợ Hoàng Nam (T4) + 3.100.000đ HH nhóm & KHTT T5",
      color: "#2563eb",
    },
    {
      id: "381792",
      name: "Võ Hoàng Nam",
      branch: "right",
      tier: 2,
      tierLabel: "F2",
      sponsor: "Lê Trần Bảo Sương",
      isReal: false,
      rankNow: null,
      rankMay: "Vàng",
      goldMonth: "04/2027",
      cvNow: 0,
      cvMay: 10400,
      role: "F2 dưới Sương · Kết nối từ Zalo, bảo trợ Đặng Gia Hân lên Vàng T5",
      incomeMay: 2900000, // 2tr bảo trợ Gia Hân + 900k HH nhóm
      incomeNote: "2.000.000đ bảo trợ Gia Hân lên Vàng T5 + 900.000đ HH nhóm",
      color: "#4f46e5",
    },
    {
      id: "382884",
      name: "Đặng Gia Hân",
      branch: "right",
      tier: 3,
      tierLabel: "F3",
      sponsor: "Võ Hoàng Nam",
      isReal: false,
      rankNow: null,
      rankMay: "Vàng",
      goldMonth: "05/2027",
      cvNow: 0,
      cvMay: 10000,
      role: "Mã Vàng F3 Nhánh Phải giúp hoàn tất mốc Manager T05/2027",
      incomeMay: 1400000,
      incomeNote: "Chốt Vàng T5 + chia sẻ khách hàng đầu tiên (~1.400.000đ lãi lẻ)",
      color: "#7c3aed",
    },
    {
      id: "379866",
      name: "Nguyễn Thu Hồng",
      branch: "right",
      tier: 1,
      tierLabel: "F1",
      sponsor: "Phạm Đăng Khoa",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Vàng",
      goldMonth: "02/2027",
      cvNow: 0,
      cvMay: 10350,
      role: "Phát triển các kênh Khởi nghiệp · Dẫn dắt Lý Thanh Tùng lên Vàng T5",
      incomeMay: 2600000, // 2tr bảo trợ Thanh Tùng + 600k HH nhóm
      incomeNote: "2.000.000đ bảo trợ Thanh Tùng lên Vàng T5 + 600.000đ HH nhóm",
      color: "#d97706",
    },
    {
      id: "382715",
      name: "Lý Thanh Tùng",
      branch: "right",
      tier: 2,
      tierLabel: "F2",
      sponsor: "Nguyễn Thu Hồng",
      isReal: false,
      rankNow: null,
      rankMay: "Vàng",
      goldMonth: "05/2027",
      cvNow: 0,
      cvMay: 10000,
      role: "Ứng viên khởi nghiệp từ kênh của Hồng · Chốt Vàng ngay T5/2027",
      incomeMay: 1300000,
      incomeNote: "Khởi động NPP Vàng + lãi bán lẻ (~1.300.000đ)",
      color: "#ea580c",
    },
    {
      id: "378142",
      name: "Huỳnh Anh Phú Hào",
      branch: "right",
      tier: 1,
      tierLabel: "F1",
      sponsor: "Phạm Đăng Khoa",
      isReal: true,
      rankNow: "Khởi nghiệp",
      rankMay: "Khởi nghiệp",
      goldMonth: "Dự kiến T6/27",
      cvNow: 0,
      cvMay: 600,
      role: "F1 trẻ trải nghiệm sản phẩm & học quy trình đồng hành cùng nhóm",
      incomeMay: 300000,
      incomeNote: "Tích lũy 600 CV + lãi lẻ cơ bản",
      color: "#64748b",
    },
  ];

  // --------------------------------------------------------------------------
  // 2. MONTHLY PERFORMANCE LEDGER (T10-T12/2026 REAL -> T01-T05/2027 TARGET)
  // Exact KHTT 12/06/2026 arithmetic:
  //   - Team Bonus: floor(min(carryL+newL, carryR+newR) / 3000) * 300,000đ
  //   - Next carry: (carry + new) - cycles * 3000
  //   - Qualify Bonus at 80,000 CV weak leg (Gold NPP): 10,000,000đ
  // --------------------------------------------------------------------------
  const MONTHS = [
    {
      key: "10-2026",
      label: "T10/2026",
      isReal: true,
      tag: "Số liệu thật",
      personalCv: 9783,
      personalMonthCv: 1477,
      carryL: 0,
      carryR: 609,
      qualPrevL: 0,
      qualPrevR: 609,
      newGroupL: 0,
      newKhttL: 0,
      newGroupR: 727,
      newKhttR: 0,
      directBonus: 0,
      teamBonus: 0,
      qualifyBonus: 0,
      cycles: 0,
      highlights: [
        "Giai đoạn đặt nền móng: Anh Khoa tích lũy cá nhân lên 9.783 CV (sát mốc Vàng).",
        "Nhánh Phải phát sinh 727 CV mới → tích lũy 1.336 CV.",
      ],
    },
    {
      key: "11-2026",
      label: "T11/2026",
      isReal: true,
      tag: "Số liệu thật",
      personalCv: 10120,
      personalMonthCv: 337,
      carryL: 0,
      carryR: 1336,
      qualPrevL: 0,
      qualPrevR: 1336,
      newGroupL: 5733,
      newKhttL: 1307,
      newGroupR: 10414,
      newKhttR: 0,
      directBonus: 3250000,
      teamBonus: 600000,
      qualifyBonus: 0,
      cycles: 2,
      highlights: [
        "Phạm Đăng Khoa chính thức cán mốc NPP Vàng (10.120 CV)!",
        "F1 Lê Trần Bảo Sương (Nhánh Phải) chốt NPP Vàng ngày 21/11/2026.",
        "Nhận 3.250.000đ HH Bảo trợ + 600.000đ HH Nhóm (2 chu kỳ) = 3.850.000đ.",
      ],
    },
    {
      key: "12-2026",
      label: "T12/2026",
      isReal: true,
      tag: "Thực tế hiện tại",
      personalCv: 10120,
      personalMonthCv: 0,
      carryL: 1040,
      carryR: 5750,
      qualPrevL: 7040,
      qualPrevR: 11750,
      newGroupL: 6010,
      newKhttL: 1866,
      newGroupR: 1302,
      newKhttR: 892,
      directBonus: 1000000,
      teamBonus: 600000,
      qualifyBonus: 0,
      cycles: 2,
      highlights: [
        "F1 Dương Thị Ánh Loan (Nhánh Trái) chính thức lên NPP Vàng ngày 10/12/2026!",
        "Tích lũy danh hiệu đạt Trái 14.916 CV · Phải 13.944 CV (2 nhánh cực kỳ cân nhau!).",
        "Thực nhận tháng 12: 1.000.000đ Bảo trợ + 600.000đ Nhóm (2 chu kỳ) = 1.600.000đ.",
      ],
    },
    {
      key: "01-2027",
      label: "T01/2027",
      isReal: false,
      tag: "Dự kiến",
      personalCv: 10120,
      personalMonthCv: 350,
      carryL: 2916,
      carryR: 1944,
      qualPrevL: 14916,
      qualPrevR: 13944,
      newGroupL: 10600,
      newKhttL: 900,
      newGroupR: 10700,
      newKhttR: 900,
      directBonus: 2000000, // Đắc Nhân (F1) lên Vàng
      teamBonus: 1200000,   // min(14416, 13544) = 13544 -> 4 chu kỳ = 1.2tr
      qualifyBonus: 0,
      cycles: 4,
      highlights: [
        "Nhánh Trái (+11.500 CV): F1 Huỳnh Đắc Nhân lên Vàng (10.000 CV) nhờ chuỗi video review cà phê → Khoa nhận 2.000.000đ Bảo trợ.",
        "Nhánh Phải (+11.600 CV): F2 Nguyễn Thị Ánh Hằng lên Vàng (10.000 CV) nhờ Landing Page & khóa học Massage giãn cơ.",
        "Đạt 4 chu kỳ nhánh yếu = 1.200.000đ HH Nhóm → Tổng HH T01/2027: 3.200.000đ.",
      ],
    },
    {
      key: "02-2027",
      label: "T02/2027",
      isReal: false,
      tag: "Dự kiến",
      personalCv: 10120,
      personalMonthCv: 350,
      carryL: 2416,
      carryR: 1544,
      qualPrevL: 26416,
      qualPrevR: 25544,
      newGroupL: 11200,
      newKhttL: 1000,
      newGroupR: 11500,
      newKhttR: 1000,
      directBonus: 4000000, // Đinh Đức Phúc (F1) + Nguyễn Thu Hồng (F1) lên Vàng
      teamBonus: 1200000,   // min(14616, 14044) = 14044 -> 4 chu kỳ = 1.2tr
      qualifyBonus: 0,
      cycles: 4,
      highlights: [
        "Nhánh Trái (+12.200 CV): F1 Đinh Đức Phúc lên Vàng (10.000 CV) → Khoa nhận 2.000.000đ Bảo trợ.",
        "Nhánh Phải (+12.500 CV): F1 Nguyễn Thu Hồng lên Vàng (10.000 CV) từ kênh Khởi nghiệp → Khoa nhận 2.000.000đ Bảo trợ.",
        "Tổng HH T02/2027: 4.000.000đ Bảo trợ + 1.200.000đ Nhóm (4 chu kỳ) = 5.200.000đ.",
      ],
    },
    {
      key: "03-2027",
      label: "T03/2027",
      isReal: false,
      tag: "Dự kiến",
      personalCv: 10120,
      personalMonthCv: 350,
      carryL: 2616,
      carryR: 2044,
      qualPrevL: 38616,
      qualPrevR: 38044,
      newGroupL: 11800,
      newKhttL: 1200,
      newGroupR: 12300,
      newKhttR: 1200,
      directBonus: 500000,  // Phạm Thị Bích Phượng (F1) đạt Đồng 2.000 CV
      teamBonus: 1500000,   // min(15616, 15544) = 15544 -> 5 chu kỳ = 1.5tr
      qualifyBonus: 0,
      cycles: 5,
      highlights: [
        "Bắt đầu nhân bản chiều sâu F2/F3 (thu nhập thụ động khi tuyến dưới tự phát triển)!",
        "Nhánh Trái (+13.000 CV): F2 Trần Minh Tuấn (dưới Loan) lên Vàng 10.000 CV (Loan nhận 2tr Bảo trợ).",
        "Nhánh Phải (+13.500 CV): F3 Đoàn Thị Ngọc Hiền (dưới Hằng) lên Vàng 10.000 CV (Hằng nhận 2tr) + F1 Bích Phượng cán mốc Đồng 2.000 CV.",
      ],
    },
    {
      key: "04-2027",
      label: "T04/2027",
      isReal: false,
      tag: "Dự kiến",
      personalCv: 10120,
      personalMonthCv: 350,
      carryL: 616,
      carryR: 544,
      qualPrevL: 51616,
      qualPrevR: 51544,
      newGroupL: 12600,
      newKhttL: 1600,
      newGroupR: 13000,
      newKhttR: 1600,
      directBonus: 500000,  // Bích Phượng nâng từ Đồng -> Bạc (+2.000 CV -> +500k)
      teamBonus: 1200000,   // min(14816, 15144) = 14816 -> 4 chu kỳ = 1.2tr
      qualifyBonus: 0,
      cycles: 4,
      highlights: [
        "Nhánh Trái (+14.200 CV): F2 Nguyễn Anh Khoa (dưới Phúc) lên Vàng 10.000 CV (Phúc nhận 2tr Bảo trợ).",
        "Nhánh Phải (+14.600 CV): F2 Võ Hoàng Nam (dưới Sương) lên Vàng 10.000 CV (Sương nhận 2tr) + F1 Bích Phượng lên Bạc 4.000 CV.",
        "Chạy đà hoàn hảo: Trái 65.816 CV · Phải 66.144 CV — chỉ còn thiếu ~14.000 CV nữa là chạm mốc MANAGER!",
      ],
    },
    {
      key: "05-2027",
      label: "🏆 T05/2027",
      isReal: false,
      isTarget: true,
      tag: "VỀ ĐÍCH MANAGER",
      personalCv: 10120,
      personalMonthCv: 500,
      carryL: 2816,
      carryR: 3144,
      qualPrevL: 65816,
      qualPrevR: 66144,
      newGroupL: 24000,
      newKhttL: 1800,
      newGroupR: 26000,
      newKhttR: 2400,
      directBonus: 3000000,  // Trần Quốc Bảo (F1 mới Vàng +2tr) + Bích Phượng (Bạc -> Vàng +1tr)
      teamBonus: 2700000,    // min(28616, 31544) = 28616 -> 9 chu kỳ = 2.7tr
      qualifyBonus: 10000000, // MỐC 80.000 CV QUALIFY CHO NPP VÀNG -> THƯỞNG 10.000 CV = 10.000.000đ!
      cycles: 9,
      highlights: [
        "🏆 CHÍNH THỨC ĐẠT DANH HIỆU MANAGER (QUẢN LÝ BÁN HÀNG) — Nhánh yếu tích lũy 91.616 CV (vượt chuẩn 80.000 CV)!",
        "Nhánh Trái (+25.800 CV): F1 Trần Quốc Bảo (Vàng 10k), F3 Lê Thị Mai Anh (Vàng 10k), F2 Nguyễn Minh Khôi (Bạc 4k), F4 Bùi Thảo Vy & năng động (+1.8k).",
        "Nhánh Phải (+28.400 CV): F1 Bích Phượng nâng Vàng (+6k), F2 Lý Thanh Tùng (Vàng 10k), F3 Đặng Gia Hân (Vàng 10k), F4 Bảo Trâm & năng động (+2.4k).",
        "💰 TỔNG THU NHẬP HỆ THỐNG THÁNG 05/2027: 3.000.000đ Bảo trợ + 2.700.000đ Nhóm (9 chu kỳ) + 10.000.000đ Thưởng Duy Trì DS mốc 80.000 CV = 15.700.000đ!",
      ],
    },
  ];

  // --------------------------------------------------------------------------
  // 3. REAL VINALINK PRODUCTS (Extracted from Capture.PNG - Capture13.PNG)
  // --------------------------------------------------------------------------
  const PRODUCTS = [
    { id: "caphelink", name: "CapheLink New (Cà phê Vinalink)", img: "assets/products/caphelink.jpg", cat: "best", retail: 407455, member: 353455, cv: 130, unit: "Hộp" },
    { id: "green-quantum", name: "Green Quantum Nước Uống Cô Đặc", img: "assets/products/green-quantum.jpg", cat: "best", retail: 220909, member: 176727, cv: 65, unit: "Chai" },
    { id: "hydrogen-quantum", name: "Nước Uống Hydrogen Quantum (Thùng 10 túi)", img: "assets/products/hydrogen-quantum.jpg", cat: "best", retail: 780545, member: 579273, cv: 205, unit: "Thùng" },
    { id: "genecel-max", name: "TPBVSK Genecel® Max", img: "assets/products/genecel-max.jpg", cat: "best", retail: 520363, member: 464400, cv: 170, unit: "Lọ" },
    { id: "vhealth-socola", name: "VHealth (Hương Socola)", img: "assets/products/vhealth-socola.jpg", cat: "best", retail: 652909, member: 567491, cv: 207, unit: "Hộp" },
    { id: "vhealth-traxanh", name: "VHealth (Hương Trà Xanh)", img: "assets/products/vhealth-traxanh.jpg", cat: "best", retail: 652909, member: 567491, cv: 207, unit: "Hộp" },
    { id: "topapro", name: "Thực phẩm bổ sung TopaPro", img: "assets/products/topapro.jpg", cat: "max", retail: 682364, member: 603818, cv: 220, unit: "Hộp" },
    { id: "vsmile", name: "Kem Đánh Răng VSmile (150g)", img: "assets/products/vsmile.jpg", cat: "best", retail: 176727, member: 153164, cv: 62, unit: "Hộp" },
    { id: "lacttocol", name: "TPBVSK Lacttocol® Max (Đại tràng)", img: "assets/products/lacttocol.jpg", cat: "max", retail: 441818, member: 382909, cv: 130, unit: "Lọ" },
    { id: "orico-cleanser", name: "Sữa Rửa Mặt Orico Cleanser", img: "assets/products/orico-cleanser.jpg", cat: "orico", retail: 378000, member: 314182, cv: 115, unit: "Tuýp" },
    { id: "orico-toner", name: "Nước Hoa Hồng Orico Toner", img: "assets/products/orico-toner.jpg", cat: "orico", retail: 540000, member: 451636, cv: 170, unit: "Chai" },
    { id: "orico-micellar", name: "Nước Tẩy Trang Orico Micellar Water", img: "assets/products/orico-micellar.jpg", cat: "orico", retail: 587127, member: 489927, cv: 185, unit: "Chai" },
    { id: "orico-sunscreen", name: "Kem Chống Nắng Orico Sun Screen", img: "assets/products/orico-sunscreen.jpg", cat: "orico", retail: 711818, member: 561600, cv: 210, unit: "Tuýp" },
    { id: "orico-cream", name: "Kem Dưỡng Da Orico Cream", img: "assets/products/orico-cream.jpg", cat: "orico", retail: 1030909, member: 805091, cv: 300, unit: "Tuýp" },
    { id: "man-link", name: "TPBVSK Man-Link® Max", img: "assets/products/man-link.jpg", cat: "max", retail: 765818, member: 650000, cv: 235, unit: "Lọ", estMember: true },
    { id: "detoxmune", name: "TPBVSK Detoxmune® Max (Gan)", img: "assets/products/detoxmune.jpg", cat: "max", retail: 584182, member: 500000, cv: 180, unit: "Lọ", estMember: true },
    { id: "jointlink", name: "TPBVSK JointLink® Max (Xương khớp)", img: "assets/products/jointlink.jpg", cat: "max", retail: 530182, member: 455000, cv: 165, unit: "Lọ", estMember: true },
    { id: "cardiopro", name: "TPBVSK CardioPro® Max (Tim mạch)", img: "assets/products/cardiopro.jpg", cat: "max", retail: 519382, member: 445000, cv: 160, unit: "Lọ", estMember: true },
    { id: "kidsmune", name: "TPBVSK Kidsmune® Max (Trẻ em)", img: "assets/products/kidsmune.jpg", cat: "max", retail: 505636, member: 435000, cv: 155, unit: "Hộp", estMember: true },
    { id: "mindenergy", name: "TPBVSK MindEnergy® Max (Trí não)", img: "assets/products/mindenergy.jpg", cat: "max", retail: 495818, member: 425000, cv: 150, unit: "Lọ", estMember: true },
    { id: "vsportgel", name: "TPBVSK VSportGel (VIP Thể thao)", img: "assets/products/vsportgel.jpg", cat: "vip", retail: 1914545, member: 1620000, cv: 580, unit: "Hộp", estMember: true },
    { id: "vtopcan", name: "TPBVSK VTopCan (VIP Cao cấp)", img: "assets/products/vtopcan.jpg", cat: "vip", retail: 8826545, member: 7450000, cv: 2700, unit: "Hộp", estMember: true },
  ];

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  const state = {
    heroMode: "may2027",    // dec2026 | may2027
    treeMode: "may2027",    // dec2026 | may2027
    tableFilter: "all",     // all | gold | f1 | f2 | f3 | f4 | left | right
    selectedMonth: "05-2027",
    prodCat: "all",
    cart: {
      caphelink: 1,
      "genecel-max": 1,
    },
    sim: {
      goldLeftPerMonth: 1.4,
      goldRightPerMonth: 1.4,
      f1GoldPerMonth: 1.0,
      retailCvPerBranch: 2000,
    },
  };

  // Helpers
  const fmt = (n) => (Number(n) || 0).toLocaleString("vi-VN");
  const fmtVnd = (n) => fmt(Math.round(Number(n) || 0)) + "đ";
  const initials = (name) => {
    const p = String(name || "?").trim().split(/\s+/);
    return (p[0][0] + p[p.length - 1][0]).toUpperCase();
  };

  function showToast(msg) {
    const el = document.getElementById("m-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  function calcMonthDerived(m) {
    const newL = m.newGroupL + m.newKhttL;
    const newR = m.newGroupR + m.newKhttR;
    const hhL = m.carryL + newL;
    const hhR = m.carryR + newR;
    const accL = m.qualPrevL + newL;
    const accR = m.qualPrevR + newR;
    const totalCommission = m.directBonus + m.teamBonus + m.qualifyBonus;
    const afterTax = Math.round(totalCommission * 0.95);
    return { newL, newR, hhL, hhR, accL, accR, totalCommission, afterTax };
  }

  function runSimulator() {
    let accL = 14916;
    let accR = 13944;
    let carryL = 2916;
    let carryR = 1944;
    const addL = Math.round(state.sim.goldLeftPerMonth * 10000 + state.sim.retailCvPerBranch);
    const addR = Math.round(state.sim.goldRightPerMonth * 10000 + state.sim.retailCvPerBranch);
    const f1DirectPerMonth = Math.round(state.sim.f1GoldPerMonth * 2000000);

    const rows = [];
    let reachedMonth = null;
    let totalIncome = 0;

    for (let i = 1; i <= 12; i++) {
      const monthLabel = `T${String(i).padStart(2, "0")}/2027`;
      accL += addL;
      accR += addR;
      const hhL = carryL + addL;
      const hhR = carryR + addR;
      const weak = Math.min(hhL, hhR);
      const cycles = Math.floor(weak / 3000);
      const teamBonus = cycles * 300000;
      carryL = hhL - cycles * 3000;
      carryR = hhR - cycles * 3000;

      const reachedNow = !reachedMonth && Math.min(accL, accR) >= 80000;
      const qualifyBonus = reachedNow ? 10000000 : 0;
      const monthTotal = f1DirectPerMonth + teamBonus + qualifyBonus;
      totalIncome += monthTotal;

      rows.push({
        monthLabel,
        accL,
        accR,
        cycles,
        teamBonus,
        directBonus: f1DirectPerMonth,
        qualifyBonus,
        monthTotal,
        reachedNow,
      });

      if (reachedNow) {
        reachedMonth = rows[rows.length - 1];
        break;
      }
    }
    return { rows, reachedMonth, totalIncome, addL, addR };
  }

  // --------------------------------------------------------------------------
  // Render Sections
  // --------------------------------------------------------------------------
  function renderHeroAndPortal() {
    const isMay = state.heroMode === "may2027";
    const mDec = MONTHS.find((x) => x.key === "12-2026");
    const mMay = MONTHS.find((x) => x.key === "05-2027");
    const m = isMay ? mMay : mDec;
    const d = calcMonthDerived(m);
    const weakAcc = Math.min(d.accL, d.accR);
    const mgrPct = Math.min(100, Math.round((weakAcc / 80000) * 100));

    const total5MonthIncome = MONTHS.slice(3).reduce((s, x) => s + calcMonthDerived(x).totalCommission, 0);

    return `
      <section id="tong-quan" class="m-section">
        <div class="hero-portal">
          <div class="hero-top-row">
            <div>
              <div style="font-size:12px;font-weight:700;color:#fde047;letter-spacing:0.06em;text-transform:uppercase">
                Case Study Thực Tế · Phạm Đăng Khoa (Mã số 370076)
              </div>
              <h1 class="hero-headline">
                ${isMay ? "🏆 Về Đích MANAGER Tháng 05/2027 — Con Số Thực Tế Từng Người" : "📊 Xuất Phát Điểm Thực Tế Tháng 12/2026 (100% Từ Hệ Thống)"}
              </h1>
              <p class="hero-subline">
                Thay vì đọc chính sách khô khan, trang này mô phỏng chi tiết từng thành viên F1–F4, số điểm CV từng nhánh, từng đồng hoa hồng theo chuẩn <strong>KHTT 12/06/2026</strong> và bảng giá sản phẩm thật của Vinalink Group.
              </p>
            </div>

            <div class="seg-switch" role="tablist">
              <button class="seg-btn ${!isMay ? "active" : ""}" data-hero-mode="dec2026">📌 Hiện tại 12/2026 (Thật)</button>
              <button class="seg-btn gold-active ${isMay ? "active" : ""}" data-hero-mode="may2027">🏆 Đích Manager 05/2027</button>
            </div>
          </div>

          <div class="hero-kpi-strip">
            <div class="hero-kpi">
              <div class="hero-kpi-label">Đội ngũ & Số Mã Vàng</div>
              <div class="hero-kpi-val gold">${isMay ? "15 Mã Vàng / 20 NPP" : "2 Mã Vàng / 11 NPP"}</div>
              <div class="hero-kpi-note">${isMay ? "7 F1 · 5 F2 · 3 F3 Vàng (+1 Bạc, 2 F4)" : "Loan (Trái) & Sương (Phải) đã lên Vàng"}</div>
            </div>

            <div class="hero-kpi">
              <div class="hero-kpi-label">Doanh số phát sinh trong tháng</div>
              <div class="hero-kpi-val mono">${fmt(d.newL + d.newR)} CV</div>
              <div class="hero-kpi-note">Trái +${fmt(d.newL)} · Phải +${fmt(d.newR)} (~${isMay ? "148tr giá NPP" : "28tr giá NPP"})</div>
            </div>

            <div class="hero-kpi">
              <div class="hero-kpi-label">Hoa hồng & Thưởng tháng ${isMay ? "05/2027" : "12/2026"}</div>
              <div class="hero-kpi-val gold mono">${fmtVnd(d.totalCommission)}</div>
              <div class="hero-kpi-note">Sau thuế TNCN 5%: <strong>${fmtVnd(d.afterTax)}</strong>${isMay ? " (gồm 10tr thưởng mốc 80k!)" : ""}</div>
            </div>

            <div class="hero-kpi">
              <div class="hero-kpi-label">Lũy kế Hoa hồng 5 tháng (T1–T5/27)</div>
              <div class="hero-kpi-val mono">${fmtVnd(total5MonthIncome)}</div>
              <div class="hero-kpi-note">+ 5.450.000đ thực tế T11–T12/26 = <strong>33.250.000đ</strong></div>
            </div>
          </div>
        </div>

        <!-- Authentic Vinalink 4-Card Dashboard (Modeled after Capture5.PNG) -->
        <div class="vnl-portal-grid">
          <div class="vnl-card">
            <div class="vnl-card-body">
              <div class="ring-wrap">
                <div style="text-align:center">
                  <div class="donut green">100%</div>
                  <div style="font-size:11.5px;font-weight:800;color:var(--vnl-green);margin-top:4px">Đã năng động</div>
                </div>
                <div class="stat-kv-list">
                  <div class="stat-kv"><span>CÁ NHÂN</span><strong class="mono">${isMay ? "150" : "0"} CV</strong></div>
                  <div class="stat-kv"><span>KHTT (Khách thân thiết)</span><strong class="mono">${isMay ? "350" : "350"} CV</strong></div>
                  <div class="stat-kv"><span>CHỈ TIÊU THÁNG</span><strong class="mono">${isMay ? "500" : "300"} CV</strong></div>
                </div>
              </div>
            </div>
            <div class="vnl-card-footer">
              <span>📈 TÍCH LŨY NĂNG ĐỘNG (CV)</span>
              <span>${isMay ? "Mức Manager: 500 CV/tháng" : "Chưa danh hiệu: 300 CV/tháng"}</span>
            </div>
          </div>

          <div class="vnl-card">
            <div class="vnl-card-body">
              <div class="commission-highlight">
                <div>
                  <div style="font-size:12px;font-weight:700;color:var(--text-muted)">HOA HỒNG & THƯỞNG TRONG KỲ (${m.label})</div>
                  <div class="commission-big">${fmtVnd(d.totalCommission)}</div>
                  <div style="font-size:12.5px;color:var(--text-sec);margin-top:4px">
                    Bảo trợ: <strong>${fmtVnd(m.directBonus)}</strong> · Nhóm (${m.cycles} chu kỳ): <strong>${fmtVnd(m.teamBonus)}</strong>
                    ${m.qualifyBonus > 0 ? `<br/><span style="color:var(--gold);font-weight:800">🎁 Thưởng duy trì DS mốc 80.000 CV: +${fmtVnd(m.qualifyBonus)}</span>` : ""}
                  </div>
                </div>
                <div class="donut ${isMay ? "gold" : "green"}" style="font-size:26px">${isMay ? "🏆" : "$"}</div>
              </div>
            </div>
            <div class="vnl-card-footer">
              <span>💵 HOA HỒNG TRONG KỲ</span>
              <span>Chi trả TK Ngân hàng ngày 10 (5% thuế TNCN)</span>
            </div>
          </div>

          <div class="vnl-card">
            <div class="vnl-card-body">
              <div style="display:flex;justify-content:space-around;align-items:center;gap:12px;flex-wrap:wrap">
                <div style="text-align:center">
                  <div class="donut donut-sm bronze">100%</div>
                  <div style="font-size:12px;font-weight:700;margin-top:5px">Đồng (2.000)</div>
                </div>
                <div style="text-align:center">
                  <div class="donut donut-sm silver">100%</div>
                  <div style="font-size:12px;font-weight:700;margin-top:5px">Bạc (4.000)</div>
                </div>
                <div style="text-align:center">
                  <div class="donut donut-sm gold">100%</div>
                  <div style="font-size:12px;font-weight:700;margin-top:5px">Vàng (10.000)</div>
                </div>
              </div>
            </div>
            <div class="vnl-card-footer">
              <span>🏅 TÍCH LŨY CẤP BẬC CÁ NHÂN (PHẠM ĐĂNG KHOA)</span>
              <span class="mono">10.120 CV · NPP VÀNG</span>
            </div>
          </div>

          <div class="vnl-card">
            <div class="vnl-card-body">
              <div class="rank-banner ${isMay ? "manager" : "none"}">
                ${isMay ? "🏆 ĐẠT DANH HIỆU: MANAGER (QUẢN LÝ BÁN HÀNG)" : "CHƯA CÓ DANH HIỆU (MỤC TIÊU MANAGER: 80.000 CV)"}
              </div>
              <div class="branch-split-2">
                <div class="branch-box">
                  <div class="branch-box-label">NHÓM TRÁI TÍCH LŨY</div>
                  <div class="branch-box-val left">${fmt(d.accL)} CV</div>
                </div>
                <div class="branch-box">
                  <div class="branch-box-label">NHÓM PHẢI TÍCH LŨY</div>
                  <div class="branch-box-val right">${fmt(d.accR)} CV</div>
                </div>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${isMay ? "gold" : ""}" style="width:${mgrPct}%"></div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-muted);margin-top:4px">
                <span>Tiến độ nhánh yếu (${fmt(weakAcc)} / 80.000 CV)</span>
                <strong>${isMay ? "114.5% — ĐÃ VƯỢT MỐC!" : `${mgrPct}% (còn thiếu ${fmt(80000 - weakAcc)} CV)`}</strong>
              </div>
            </div>
            <div class="vnl-card-footer">
              <span>🏆 TÍCH LŨY DANH HIỆU (CỘNG DỒN KHÔNG RESET)</span>
              <span>${isMay ? "20 NPP (Trái 10 · Phải 10)" : "11 NPP (Trái 5 · Phải 6)"}</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderTeamTreeAndTable() {
    const isMay = state.treeMode === "may2027";
    const activeMembers = isMay ? MEMBERS : MEMBERS.filter((m) => m.isReal);
    const leftList = activeMembers.filter((m) => m.branch === "left");
    const rightList = activeMembers.filter((m) => m.branch === "right");

    const leftGold = leftList.filter((m) => (isMay ? m.rankMay : m.rankNow) === "Vàng").length;
    const rightGold = rightList.filter((m) => (isMay ? m.rankMay : m.rankNow) === "Vàng").length;

    const filteredTable = MEMBERS.filter((m) => {
      if (state.tableFilter === "gold") return m.rankMay === "Vàng";
      if (state.tableFilter === "f1") return m.tier === 1;
      if (state.tableFilter === "f2") return m.tier === 2;
      if (state.tableFilter === "f3") return m.tier === 3;
      if (state.tableFilter === "f4") return m.tier === 4;
      if (state.tableFilter === "left") return m.branch === "left";
      if (state.tableFilter === "right") return m.branch === "right";
      return true;
    });

    const renderTreeCard = (m) => {
      const rank = isMay ? m.rankMay : m.rankNow;
      const cv = isMay ? m.cvMay : m.cvNow;
      const cls = rank === "Vàng" ? "is-gold" : rank === "Bạc" ? "is-silver" : "is-starter";
      const idCls = rank === "Vàng" ? "gold" : rank === "Bạc" ? "silver" : "starter";
      const indent = m.tier >= 1 && m.tier <= 4 ? `tree-indent-${m.tier}` : "tree-indent-1";

      return `
        <div class="tree-member-card ${cls} ${indent}">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1">
            <div class="avatar-circle" style="background:${m.color}">${initials(m.name)}</div>
            <div style="min-width:0">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="tree-node-id ${idCls}" style="border-radius:6px">ID ${m.id}</span>
                <strong style="font-size:13.5px">${m.name}</strong>
                <span class="badge ${m.tier === 1 ? "badge-green" : "badge-silver"}">${m.tierLabel}</span>
                ${m.isReal ? `<span class="badge badge-real">Thật</span>` : `<span class="badge badge-sim">Dự kiến</span>`}
              </div>
              <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px">
                Bảo trợ: <strong>${m.sponsor}</strong> · ${m.role}
              </div>
            </div>
          </div>
          <div style="text-align:right;white-space:nowrap">
            <div>
              <span class="badge ${rank === "Vàng" ? "badge-gold" : rank === "Bạc" ? "badge-silver" : "badge-green"}">
                ${rank === "Vàng" ? "🥇 Vàng" : rank === "Bạc" ? "🥈 Bạc" : "Khởi nghiệp"}
              </span>
              <span class="mono" style="font-size:12px;font-weight:800;margin-left:4px">${fmt(cv)} CV</span>
            </div>
            ${
              isMay && m.incomeMay > 0
                ? `<div style="font-size:11.5px;font-weight:700;color:var(--vnl-green);margin-top:3px">Thu nhập T5: ~${fmtVnd(m.incomeMay)}</div>`
                : ""
            }
          </div>
        </div>
      `;
    };

    const countByTier = (t) => MEMBERS.filter((m) => m.tier === t);
    const goldByTier = (t) => MEMBERS.filter((m) => m.tier === t && m.rankMay === "Vàng").length;

    return `
      <section id="so-do" class="m-section">
        <div class="m-section-head">
          <div>
            <div class="m-section-kicker">Cấu trúc hệ thống 2 nhánh Trái – Phải (Tên thật & Mã số thật)</div>
            <h2 class="m-section-title">🌳 Sơ Đồ Đội Nhóm F1 · F2 · F3 · F4 & Thu Nhập Từng Người</h2>
            <p class="m-section-desc">
              Tại mốc <strong>Manager Tháng 05/2027</strong>: có <strong>${countByTier(1).length} F1</strong> (${goldByTier(1)} Vàng) · <strong>${countByTier(2).length} F2</strong> (${goldByTier(2)} Vàng, 1 Bạc) · <strong>${countByTier(3).length} F3</strong> (${goldByTier(3)} Vàng) · <strong>${countByTier(4).length} F4</strong> = <strong>15 Mã Vàng toàn hệ thống</strong>!
            </p>
          </div>
          <div class="seg-switch">
            <button class="seg-btn ${!isMay ? "active" : ""}" data-tree-mode="dec2026">📸 Hiện tại 12/2026 (11 NPP)</button>
            <button class="seg-btn gold-active ${isMay ? "active" : ""}" data-tree-mode="may2027">🚀 Mục tiêu 05/2027 (20 NPP · 15 Vàng)</button>
          </div>
        </div>

        <!-- Visual 2-Branch Tree -->
        <div class="tree-canvas">
          <div class="tree-root-wrap">
            <div class="tree-node root-node">
              <div class="tree-node-id gold">MÃ SỐ 370076 · ${isMay ? "🏆 MANAGER · NPP VÀNG" : "NPP VÀNG · 10.120 CV"}</div>
              <div class="tree-node-name-bar">PHẠM ĐĂNG KHOA</div>
              <div style="font-size:12px;color:var(--text-sec);margin-top:6px">
                Trái: <strong class="mono" style="color:var(--left-branch)">${isMay ? "91.616 CV" : "14.916 CV"}</strong> ·
                Phải: <strong class="mono" style="color:var(--right-branch)">${isMay ? "94.544 CV" : "13.944 CV"}</strong>
              </div>
            </div>
          </div>

          <div class="tree-branches">
            <div class="tree-col left-col">
              <div class="tree-col-head">
                <div>
                  <span class="badge badge-left">⬅️ NHÁNH TRÁI</span>
                  <strong style="margin-left:6px">${leftList.length} thành viên · ${leftGold} Mã Vàng</strong>
                </div>
                <span class="mono" style="font-weight:800;color:var(--left-branch)">${isMay ? "91.616 CV" : "14.916 CV"}</span>
              </div>
              <div class="tree-col-list">${leftList.map(renderTreeCard).join("")}</div>
            </div>

            <div class="tree-col right-col">
              <div class="tree-col-head">
                <div>
                  <span class="badge badge-right">➡️ NHÁNH PHẢI</span>
                  <strong style="margin-left:6px">${rightList.length} thành viên · ${rightGold} Mã Vàng</strong>
                </div>
                <span class="mono" style="font-weight:800;color:var(--right-branch)">${isMay ? "94.544 CV" : "13.944 CV"}</span>
              </div>
              <div class="tree-col-list">${rightList.map(renderTreeCard).join("")}</div>
            </div>
          </div>
        </div>

        <!-- Detailed Roster Table (Modeled after Capture10.PNG) -->
        <div class="pill-row">
          <button class="pill ${state.tableFilter === "all" ? "active" : ""}" data-tbl-filter="all">Tất cả (${MEMBERS.length})</button>
          <button class="pill ${state.tableFilter === "gold" ? "active" : ""}" data-tbl-filter="gold">🥇 Chỉ Mã Vàng (${MEMBERS.filter((m) => m.rankMay === "Vàng").length})</button>
          <button class="pill ${state.tableFilter === "f1" ? "active" : ""}" data-tbl-filter="f1">F1 (${countByTier(1).length})</button>
          <button class="pill ${state.tableFilter === "f2" ? "active" : ""}" data-tbl-filter="f2">F2 (${countByTier(2).length})</button>
          <button class="pill ${state.tableFilter === "f3" ? "active" : ""}" data-tbl-filter="f3">F3 (${countByTier(3).length})</button>
          <button class="pill ${state.tableFilter === "f4" ? "active" : ""}" data-tbl-filter="f4">F4 (${countByTier(4).length})</button>
          <button class="pill ${state.tableFilter === "left" ? "active" : ""}" data-tbl-filter="left">⬅️ Nhánh Trái</button>
          <button class="pill ${state.tableFilter === "right" ? "active" : ""}" data-tbl-filter="right">➡️ Nhánh Phải</button>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Mã số</th>
                <th>Họ và tên</th>
                <th>Nhánh</th>
                <th>Đời</th>
                <th>Người bảo trợ</th>
                <th>Cấp bậc 05/27</th>
                <th>Mốc lên Vàng</th>
                <th style="text-align:right">Điểm CV cá nhân</th>
                <th style="text-align:right">Thu nhập dự kiến T05/27</th>
              </tr>
            </thead>
            <tbody>
              ${filteredTable
                .map(
                  (m, idx) => `
                  <tr>
                    <td class="mono" style="color:var(--text-muted)">${idx + 1}</td>
                    <td class="mono" style="font-weight:700">${m.id}</td>
                    <td>
                      <strong>${m.name}</strong>
                      ${m.isReal ? `<span class="badge badge-real" style="margin-left:4px">Thật</span>` : `<span class="badge badge-sim" style="margin-left:4px">Mô phỏng</span>`}
                      <div style="font-size:11.5px;color:var(--text-muted)">${m.incomeNote}</div>
                    </td>
                    <td><span class="badge ${m.branch === "left" ? "badge-left" : "badge-right"}">${m.branch === "left" ? "Nhóm trái" : "Nhóm phải"}</span></td>
                    <td><strong>${m.tierLabel}</strong></td>
                    <td>${m.sponsor}</td>
                    <td>
                      <span class="badge ${m.rankMay === "Vàng" ? "badge-gold" : m.rankMay === "Bạc" ? "badge-silver" : "badge-green"}">
                        ${m.rankMay === "Vàng" ? "🥇 Vàng" : m.rankMay === "Bạc" ? "🥈 Bạc" : "Khởi nghiệp"}
                      </span>
                    </td>
                    <td class="mono" style="font-size:12px">${m.goldMonth}</td>
                    <td class="mono" style="text-align:right;font-weight:700">${fmt(m.cvMay)} CV</td>
                    <td class="mono" style="text-align:right;font-weight:800;color:var(--vnl-green)">${m.incomeMay > 0 ? fmtVnd(m.incomeMay) : "—"}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="8" style="text-align:right">TỔNG NHÓM ĐANG LỌC (${filteredTable.length} thành viên · ${filteredTable.filter((m) => m.rankMay === "Vàng").length} Mã Vàng):</td>
                <td class="mono" style="text-align:right">${fmt(filteredTable.reduce((s, m) => s + m.cvMay, 0))} CV</td>
                <td class="mono" style="text-align:right;color:var(--vnl-green-dark)">${fmtVnd(filteredTable.reduce((s, m) => s + m.incomeMay, 0))}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    `;
  }

  function renderMonthlyReports() {
    const m = MONTHS.find((x) => x.key === state.selectedMonth) || MONTHS[MONTHS.length - 1];
    const d = calcMonthDerived(m);
    const maxAcc = 100000;

    return `
      <section id="tung-thang" class="m-section">
        <div class="m-section-head">
          <div>
            <div class="m-section-kicker">Báo cáo doanh số & 7 khoản hoa hồng chuẩn màn hình Vinalink</div>
            <h2 class="m-section-title">📅 Chi Tiết Từng Tháng: T10/2026 (Thật) → 🏆 T05/2027 (Manager)</h2>
            <p class="m-section-desc">Bấm vào từng tháng bên dưới để xem bảng <strong>Doanh số hệ thống (CV)</strong> và <strong>Hoa hồng phát sinh trong tháng</strong> y như tài khoản thực tế của anh Khoa.</p>
          </div>
        </div>

        <div class="month-tabs">
          ${MONTHS.map(
            (item) => `
              <button class="month-tab ${item.isTarget ? "is-target" : ""} ${item.key === state.selectedMonth ? "active" : ""}" data-select-month="${item.key}">
                ${item.label}
                <span style="font-size:10.5px;opacity:0.85">(${item.isReal ? "Thật" : item.isTarget ? "Manager" : "Kế hoạch"})</span>
              </button>
            `
          ).join("")}
        </div>

        <div class="report-2col">
          <!-- Left: Official Vinalink System Volume Sheet (Capture16-18 style) -->
          <div class="vnl-sheet">
            <div class="vnl-sheet-title">DOANH SỐ HỆ THỐNG - CV · KỲ ${m.label} (${m.tag.toUpperCase()})</div>
            <table class="vnl-sheet-table">
              <thead>
                <tr style="background:var(--surface-alt);font-size:12px;color:var(--text-muted)">
                  <th>CÁC LOẠI DOANH SỐ</th>
                  <th style="text-align:right">NHÓM TRÁI</th>
                  <th style="text-align:right">NHÓM PHẢI</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1. DS Kết chuyển từ tháng trước</td><td class="mono" style="text-align:right">${fmt(m.carryL)}</td><td class="mono" style="text-align:right">${fmt(m.carryR)}</td></tr>
                <tr><td>2. DS Qualify tích lũy từ tháng trước</td><td class="mono" style="text-align:right">${fmt(m.qualPrevL)}</td><td class="mono" style="text-align:right">${fmt(m.qualPrevR)}</td></tr>
                <tr><td>3. DS BH đội nhóm phát sinh trong tháng</td><td class="mono" style="text-align:right;font-weight:700">+${fmt(m.newGroupL)}</td><td class="mono" style="text-align:right;font-weight:700">+${fmt(m.newGroupR)}</td></tr>
                <tr><td>4. DS KHTT (tuyến dưới & bản thân)</td><td class="mono" style="text-align:right">+${fmt(m.newKhttL)}</td><td class="mono" style="text-align:right">+${fmt(m.newKhttR)}</td></tr>
                <tr class="total-row">
                  <td>DS HH DOANH SỐ NHÓM = (1) + (3) + (4)</td>
                  <td class="mono" style="text-align:right">${fmt(d.hhL)}</td>
                  <td class="mono" style="text-align:right">${fmt(d.hhR)}</td>
                </tr>
                <tr class="${m.isTarget ? "gold-row" : "total-row"}">
                  <td>ĐIỂM CV TÍCH LŨY / DS QUALIFY = (2) + (3) + (4)</td>
                  <td class="mono" style="text-align:right">${fmt(d.accL)} CV</td>
                  <td class="mono" style="text-align:right">${fmt(d.accR)} CV</td>
                </tr>
              </tbody>
            </table>
            <div style="padding:12px 16px;background:var(--surface-alt);font-size:12.5px;color:var(--text-sec)">
              <strong>Điểm nhấn tháng ${m.label}:</strong>
              <ul style="margin:6px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:4px">
                ${m.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>
            </div>
          </div>

          <!-- Right: Official Vinalink Commission Sheet (Capture14-15 style) -->
          <div class="vnl-sheet">
            <div class="vnl-sheet-title">HOA HỒNG PHÁT SINH TRONG THÁNG (${m.label})</div>
            <table class="vnl-sheet-table">
              <thead>
                <tr style="background:var(--surface-alt);font-size:12px;color:var(--text-muted)">
                  <th>STT · TÊN KHOẢN HOA HỒNG</th>
                  <th style="text-align:right">GIÁ TRỊ (VNĐ)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>1.</strong> BẢO TRỢ (Direct Bonus — F1 lên gói)</td><td class="mono" style="text-align:right;font-weight:700">${fmt(m.directBonus)}</td></tr>
                <tr><td><strong>2.</strong> DOANH SỐ NHÓM (${m.cycles} chu kỳ × 300k)</td><td class="mono" style="text-align:right;font-weight:700">${fmt(m.teamBonus)}</td></tr>
                <tr><td><strong>3.</strong> CỘNG HƯỞNG <span style="font-size:11px;color:var(--text-muted)">(mở từ Director)</span></td><td class="mono" style="text-align:right;color:var(--text-muted)">0</td></tr>
                <tr class="${m.qualifyBonus > 0 ? "gold-row" : ""}">
                  <td><strong>4.</strong> THƯỞNG DUY TRÌ DS ${m.qualifyBonus > 0 ? "🎁 (Cán mốc 80.000 CV!)" : ""}</td>
                  <td class="mono" style="text-align:right;font-weight:800">${fmt(m.qualifyBonus)}</td>
                </tr>
                <tr><td><strong>5.</strong> LÃNH ĐẠO <span style="font-size:11px;color:var(--text-muted)">(mở từ Ruby)</span></td><td class="mono" style="text-align:right;color:var(--text-muted)">0</td></tr>
                <tr><td><strong>6.</strong> THƯỞNG CROWN DIAMOND</td><td class="mono" style="text-align:right;color:var(--text-muted)">0</td></tr>
                <tr><td><strong>7.</strong> THƯỞNG AMBASSADOR</td><td class="mono" style="text-align:right;color:var(--text-muted)">0</td></tr>
                <tr class="${m.isTarget ? "gold-row" : "total-row"}">
                  <td style="font-size:14px">TỔNG HOA HỒNG TRONG THÁNG</td>
                  <td class="mono" style="text-align:right;font-size:17px">${fmtVnd(d.totalCommission)}</td>
                </tr>
                <tr>
                  <td style="font-size:12.5px;color:var(--text-sec)">Thực nhận chuyển khoản ngày 10 (trừ 5% thuế TNCN)</td>
                  <td class="mono" style="text-align:right;font-weight:700;color:var(--vnl-green)">${fmtVnd(d.afterTax)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 8-Month Visual Climb Chart -->
        <div class="timeline-bars">
          ${MONTHS.map((item) => {
            const x = calcMonthDerived(item);
            const hL = Math.max(4, Math.min(100, Math.round((x.accL / maxAcc) * 100)));
            const hR = Math.max(4, Math.min(100, Math.round((x.accR / maxAcc) * 100)));
            return `
              <div class="tbar-col ${item.key === state.selectedMonth ? "active" : ""}" data-select-month="${item.key}" title="${item.label}: Trái ${fmt(x.accL)} CV · Phải ${fmt(x.accR)} CV">
                <div class="tbar-track">
                  <div class="tbar-manager-line" title="Mốc Manager: 80.000 CV"></div>
                  <div class="tbar left" style="height:${hL}%"></div>
                  <div class="tbar right" style="height:${hR}%"></div>
                </div>
                <div style="font-size:11.5px;font-weight:800">${item.label.replace("🏆 ", "")}</div>
                <div class="mono" style="font-size:10.5px;color:var(--vnl-green)">${fmtVnd(x.totalCommission)}</div>
              </div>
            `;
          }).join("")}
        </div>
        <div style="display:flex;justify-content:center;gap:18px;font-size:12px;color:var(--text-muted);margin-top:8px;flex-wrap:wrap">
          <span>🟦 Cột xanh dương: Tích lũy Nhánh Trái</span>
          <span>🟪 Cột tím: Tích lũy Nhánh Phải</span>
          <span>🟨 Đường nét đứt vàng: Mốc Manager 80.000 CV</span>
        </div>
      </section>
    `;
  }

  function renderSimulator() {
    const sim = runSimulator();
    return `
      <section id="mo-phong" class="m-section">
        <div class="m-section-head">
          <div>
            <div class="m-section-kicker">Máy tính mô phỏng thực tế từ số liệu 12/2026 (Trái 14.916 · Phải 13.944 CV)</div>
            <h2 class="m-section-title">🎛️ Tự Kéo Thanh Trượt: "Bao Lâu Lên Manager & Nhận Bao Nhiêu Tiền?"</h2>
            <p class="m-section-desc">Kéo các thông số tốc độ tuyển Mã Vàng & doanh số bán lẻ mỗi tháng để xem hệ thống tự động tính chính xác tháng lên chức Manager theo KHTT 12/06/2026.</p>
          </div>
        </div>

        <div class="sim-grid">
          <div class="sim-panel">
            <div class="slider-group">
              <div class="slider-label">
                <span>⬅️ Số Mã Vàng mới mỗi tháng (Nhánh Trái)</span>
                <span class="mono" style="color:var(--left-branch)">${state.sim.goldLeftPerMonth} mã/tháng</span>
              </div>
              <input type="range" class="slider-input" data-sim="goldLeftPerMonth" min="0.5" max="4" step="0.1" value="${state.sim.goldLeftPerMonth}" />
            </div>

            <div class="slider-group">
              <div class="slider-label">
                <span>➡️ Số Mã Vàng mới mỗi tháng (Nhánh Phải)</span>
                <span class="mono" style="color:var(--right-branch)">${state.sim.goldRightPerMonth} mã/tháng</span>
              </div>
              <input type="range" class="slider-input" data-sim="goldRightPerMonth" min="0.5" max="4" step="0.1" value="${state.sim.goldRightPerMonth}" />
            </div>

            <div class="slider-group">
              <div class="slider-label">
                <span>🤝 Trong đó F1 trực tiếp của bạn lên Vàng/tháng</span>
                <span class="mono" style="color:var(--vnl-green)">${state.sim.f1GoldPerMonth} F1/tháng (+${fmtVnd(state.sim.f1GoldPerMonth * 2000000)})</span>
              </div>
              <input type="range" class="slider-input" data-sim="f1GoldPerMonth" min="0" max="3" step="0.5" value="${state.sim.f1GoldPerMonth}" />
            </div>

            <div class="slider-group" style="margin-bottom:0">
              <div class="slider-label">
                <span>🛍️ Doanh số năng động & bán lẻ thêm mỗi nhánh/tháng</span>
                <span class="mono">${fmt(state.sim.retailCvPerBranch)} CV/nhánh</span>
              </div>
              <input type="range" class="slider-input" data-sim="retailCvPerBranch" min="500" max="6000" step="500" value="${state.sim.retailCvPerBranch}" />
            </div>

            <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
              <button class="m-btn m-btn-sm m-btn-soft" data-sim-preset="may">🎯 Kịch bản chuẩn T05/2027</button>
              <button class="m-btn m-btn-sm m-btn-gold" data-sim-preset="fast">🚀 Tăng tốc T03/2027</button>
              <button class="m-btn m-btn-sm" data-sim-preset="steady">🐢 Chậm mà chắc T07/2027</button>
            </div>
          </div>

          <div class="sim-panel" style="background:linear-gradient(135deg,#f8fdf9 0%,#fffef6 100%);border-color:var(--gold-border)">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted)">THÁNG DỰ KIẾN CÁN MỐC MANAGER (80.000 CV)</div>
                <div style="font-size:26px;font-weight:800;color:var(--vnl-green-dark)">
                  ${sim.reachedMonth ? `🏆 ${sim.reachedMonth.monthLabel}` : "Trên 12 tháng (cần tăng tốc)"}
                </div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;font-weight:700;color:var(--text-muted)">TỔNG THU NHẬP LŨY KẾ ĐẾN MỐC MANAGER</div>
                <div class="mono" style="font-size:24px;font-weight:800;color:var(--gold)">${fmtVnd(sim.totalIncome)}</div>
              </div>
            </div>

            ${
              sim.reachedMonth
                ? `<div style="padding:11px 14px;border-radius:10px;background:var(--gold-soft);border:1px solid var(--gold-border);font-size:13px;margin-bottom:12px">
                    Riêng tháng về đích <strong>${sim.reachedMonth.monthLabel}</strong>: Nhận <strong>${fmtVnd(sim.reachedMonth.monthTotal)}</strong>
                    (Bảo trợ ${fmtVnd(sim.reachedMonth.directBonus)} + Nhóm ${fmtVnd(sim.reachedMonth.teamBonus)} + <strong>Thưởng Qualify 10.000.000đ</strong>).
                  </div>`
                : ""
            }

            <div style="max-height:200px;overflow:auto;border:1px solid var(--border);border-radius:10px;background:#fff">
              <table class="vnl-sheet-table" style="font-size:12px">
                <thead>
                  <tr style="background:var(--surface-alt)">
                    <th>Tháng</th>
                    <th style="text-align:right">Tích lũy Trái</th>
                    <th style="text-align:right">Tích lũy Phải</th>
                    <th style="text-align:right">HH Tháng</th>
                  </tr>
                </thead>
                <tbody>
                  ${sim.rows
                    .map(
                      (r) => `
                      <tr class="${r.reachedNow ? "gold-row" : ""}">
                        <td><strong>${r.reachedNow ? "🏆 " : ""}${r.monthLabel}</strong></td>
                        <td class="mono" style="text-align:right">${fmt(r.accL)} CV</td>
                        <td class="mono" style="text-align:right">${fmt(r.accR)} CV</td>
                        <td class="mono" style="text-align:right;font-weight:800">${fmtVnd(r.monthTotal)}</td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderProductsAndCart() {
    const filtered = PRODUCTS.filter((p) => state.prodCat === "all" || p.cat === state.prodCat);
    const cartItems = Object.entries(state.cart)
      .filter(([, q]) => q > 0)
      .map(([id, qty]) => ({ prod: PRODUCTS.find((p) => p.id === id), qty }))
      .filter((x) => x.prod);

    const sumMember = cartItems.reduce((s, x) => s + x.prod.member * x.qty, 0);
    const sumRetail = cartItems.reduce((s, x) => s + x.prod.retail * x.qty, 0);
    const sumCv = cartItems.reduce((s, x) => s + x.prod.cv * x.qty, 0);
    const retailProfit = sumRetail - sumMember;

    let pkgLabel = "Chưa đạt Đồng (cần thêm " + fmt(Math.max(0, 2000 - sumCv)) + " CV)";
    if (sumCv >= 10000) pkgLabel = "🥇 ĐỦ ĐIỀU KIỆN NPP VÀNG (≥ 10.000 CV)!";
    else if (sumCv >= 4000) pkgLabel = "🥈 ĐỦ GÓI BẠC (còn " + fmt(10000 - sumCv) + " CV lên Vàng)";
    else if (sumCv >= 2000) pkgLabel = "🥉 ĐỦ GÓI ĐỒNG (còn " + fmt(4000 - sumCv) + " CV lên Bạc)";
    else if (sumCv >= 300) pkgLabel = "✅ ĐỦ NĂNG ĐỘNG THÁNG (≥ 300 CV)";

    return `
      <section id="san-pham" class="m-section">
        <div class="m-section-head">
          <div>
            <div class="m-section-kicker">Danh mục sản phẩm thật Vinalink Group · Ảnh chụp thực tế & Điểm CV</div>
            <h2 class="m-section-title">🛍️ Sản Phẩm Thật, Giá Bán Lẻ, Giá Thành Viên & Giỏ Tính CV</h2>
            <p class="m-section-desc">Bấm <strong>+ Thêm</strong> vào bất kỳ sản phẩm nào (hoặc chọn Combo mẫu) để xem ngay tổng tiền thành viên, lãi bán lẻ và tổng điểm CV tích lũy!</p>
          </div>
        </div>

        <div class="pill-row">
          <button class="pill ${state.prodCat === "all" ? "active" : ""}" data-prod-cat="all">Tất cả (${PRODUCTS.length} SP)</button>
          <button class="pill ${state.prodCat === "best" ? "active" : ""}" data-prod-cat="best">🔥 Chủ lực bán chạy</button>
          <button class="pill ${state.prodCat === "max" ? "active" : ""}" data-prod-cat="max">💊 TPBVSK Dòng Max</button>
          <button class="pill ${state.prodCat === "orico" ? "active" : ""}" data-prod-cat="orico">✨ Mỹ phẩm Orico</button>
          <button class="pill ${state.prodCat === "vip" ? "active" : ""}" data-prod-cat="vip">👑 Dòng VIP</button>
        </div>

        <div class="products-layout">
          <div class="products-grid">
            ${filtered
              .map((p) => {
                const profit = p.retail - p.member;
                const qty = state.cart[p.id] || 0;
                return `
                  <div class="prod-card">
                    <div class="prod-img-wrap">
                      <img src="${p.img}" alt="${p.name}" loading="lazy" />
                    </div>
                    <div class="prod-body">
                      <div class="prod-name">${p.name}</div>
                      <div class="prod-prices">
                        <span class="prod-price-retail">Giá lẻ: <strong class="mono">${fmtVnd(p.retail)}</strong></span>
                        <span class="prod-price-member">Giá thành viên: <strong class="mono">${fmtVnd(p.member)}</strong>${p.estMember ? "*" : ""}</span>
                        <span style="font-size:11px;color:var(--text-muted)">Chênh lệch lẻ: +${fmtVnd(profit)}/${p.unit}</span>
                      </div>
                      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:6px;border-top:1px dashed var(--border)">
                        <span class="prod-cv">${p.cv} CV</span>
                        <button class="m-btn m-btn-sm ${qty > 0 ? "m-btn-primary" : "m-btn-soft"}" data-add-cart="${p.id}">
                          ${qty > 0 ? `+ Thêm (${qty})` : "+ Thêm giỏ"}
                        </button>
                      </div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>

          <aside class="cart-box">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
              <strong style="font-size:15px">🧮 Giỏ Tính Nhanh CV Lên Gói</strong>
              <button class="m-btn m-btn-sm" data-cart-clear>Xóa giỏ</button>
            </div>

            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">
              <button class="m-btn m-btn-sm m-btn-soft" data-cart-preset="active300">Năng động 300 CV</button>
              <button class="m-btn m-btn-sm" data-cart-preset="bronze">🥉 Gói Đồng 2k</button>
              <button class="m-btn m-btn-sm m-btn-gold" data-cart-preset="gold">🥇 Gói Vàng 10k</button>
            </div>

            ${
              cartItems.length
                ? `
                  <div style="max-height:220px;overflow:auto;margin-bottom:10px">
                    ${cartItems
                      .map(
                        ({ prod, qty }) => `
                        <div class="cart-row">
                          <div style="min-width:0;flex:1">
                            <div style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${prod.name}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted)">${fmtVnd(prod.member)} · ${prod.cv} CV</div>
                          </div>
                          <div style="display:flex;align-items:center;gap:4px">
                            <button class="m-btn m-btn-sm" style="padding:2px 7px" data-cart-delta="${prod.id}" data-delta="-1">−</button>
                            <span class="mono" style="min-width:22px;text-align:center;font-weight:800">${qty}</span>
                            <button class="m-btn m-btn-sm" style="padding:2px 7px" data-cart-delta="${prod.id}" data-delta="1">+</button>
                          </div>
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                `
                : `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px">Chưa chọn sản phẩm nào. Bấm "+ Thêm giỏ" hoặc chọn Combo mẫu ở trên!</div>`
            }

            <div style="padding:12px;border-radius:10px;background:var(--surface-alt);border:1px solid var(--border);display:flex;flex-direction:column;gap:5px;font-size:13px">
              <div style="display:flex;justify-content:space-between"><span>Tổng điểm CV:</span><strong class="mono" style="color:var(--gold);font-size:16px">${fmt(sumCv)} CV</strong></div>
              <div style="display:flex;justify-content:space-between"><span>Tổng tiền giá thành viên:</span><strong class="mono" style="color:var(--vnl-green)">${fmtVnd(sumMember)}</strong></div>
              <div style="display:flex;justify-content:space-between"><span>Tổng giá bán lẻ:</span><span class="mono">${fmtVnd(sumRetail)}</span></div>
              <div style="display:flex;justify-content:space-between"><span>Lãi bán lẻ ước tính:</span><strong class="mono" style="color:#0284c7">+${fmtVnd(retailProfit)}</strong></div>
              <div style="margin-top:6px;padding:7px 9px;border-radius:8px;background:${sumCv >= 10000 ? "var(--gold-soft)" : "var(--vnl-green-soft)"};font-size:12px;font-weight:800;text-align:center">
                ${pkgLabel}
              </div>
            </div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:8px">
              * Giá NPP chính thức lấy từ màn hình đặt hàng hệ thống Vinalink (1 số dòng Max/VIP đánh dấu * là giá NPP ước tính ~85% giá lẻ).
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  function renderPolicySummary() {
    return `
      <section id="chinh-sach" class="m-section">
        <div class="m-section-head">
          <div>
            <div class="m-section-kicker">Tóm tắt siêu dễ hiểu · Kế Hoạch Trả Thưởng Vinalink 12/06/2026</div>
            <h2 class="m-section-title">📖 3 Nguyên Tắc Cốt Lõi Ai Cũng Hiểu Trong 60 Giây</h2>
          </div>
        </div>

        <div class="policy-grid">
          <div class="policy-card">
            <h3>1. Cấp Bậc Cá Nhân (Tích Lũy Cộng Dồn)</h3>
            <ul>
              <li><strong>Quy đổi chuẩn:</strong> <code>1 CV = 1.000 VNĐ</code> tiền thưởng.</li>
              <li>🥉 <strong>NPP Đồng:</strong> tích lũy đủ <strong>2.000 CV</strong> (~5,4 triệu).</li>
              <li>🥈 <strong>NPP Bạc:</strong> tích lũy đủ <strong>4.000 CV</strong> (~10,8 triệu).</li>
              <li>🥇 <strong>NPP Vàng:</strong> tích lũy đủ <strong>10.000 CV</strong> (~24,5 – 27 triệu) — đầu tư 1 lần duy nhất hưởng quyền lợi tối đa!</li>
              <li><strong>Năng động tháng (01–15 hàng tháng):</strong> 300 CV (chưa danh hiệu), 500 CV (Manager – Director) — tính gộp cả mua cá nhân + KHTT.</li>
            </ul>
          </div>

          <div class="policy-card">
            <h3>2. 3 Khoản Thu Nhập Ngay Đến Mốc Manager</h3>
            <ul>
              <li><strong>Hoa hồng Bảo trợ (Direct):</strong> NPP Vàng bảo trợ F1 lên Vàng nhận tối đa <strong>2.000 CV = 2.000.000đ/F1</strong> (Đồng/Bạc tối đa 1 triệu).</li>
              <li><strong>Hoa hồng Doanh số Nhóm (Team):</strong> Cứ mỗi <strong>3.000 CV nhánh yếu</strong> tạo 1 chu kỳ = <strong>300 CV = 300.000đ</strong>. Điểm dư kết chuyển bảo lưu sang tháng sau!</li>
              <li><strong>🎁 Thưởng Duy Trì Doanh Số (Qualify):</strong> Khi nhánh yếu cộng dồn đạt <strong>80.000 CV</strong> → NPP Vàng thưởng ngay <strong>10.000.000đ</strong>; đạt 240.000 CV thưởng <strong>22.000.000đ</strong>; đạt 550.000 CV thưởng <strong>38.000.000đ</strong> (Tổng <strong>70 triệu</strong>, xong reset quay vòng lại!).</li>
            </ul>
          </div>

          <div class="policy-card">
            <h3>3. Lộ Trình Danh Hiệu Sau Manager</h3>
            <ul>
              <li><strong>1. Manager:</strong> Nhánh yếu tích lũy <strong>80.000 CV</strong> (Mục tiêu T05/2027).</li>
              <li><strong>2. Senior Manager:</strong> <strong>240.000 CV</strong> (+22tr thưởng Qualify).</li>
              <li><strong>3. Director:</strong> <strong>550.000 CV</strong> (+38tr thưởng Qualify & mở khóa <strong>10% Hoa hồng Cộng hưởng F1–F2</strong>!).</li>
              <li><strong>4. Ruby (1.1M CV) → Emerald (2.2M CV):</strong> Mở khóa thêm <strong>Hoa hồng Lãnh đạo 1%–4% doanh số toàn công ty</strong>.</li>
              <li><strong>5. Diamond (4.4M CV) → Ambassador (22M CV):</strong> Tự do tài chính & thưởng ô tô Crown/King Award.</li>
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  function render() {
    const app = document.getElementById("manager-app");
    if (!app) return;
    app.innerHTML = [
      renderHeroAndPortal(),
      renderTeamTreeAndTable(),
      renderMonthlyReports(),
      renderSimulator(),
      renderProductsAndCart(),
      renderPolicySummary(),
    ].join("");
    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll("[data-hero-mode]").forEach((btn) => {
      btn.onclick = () => {
        state.heroMode = btn.dataset.heroMode;
        state.treeMode = state.heroMode;
        state.selectedMonth = state.heroMode === "may2027" ? "05-2027" : "12-2026";
        render();
      };
    });

    document.querySelectorAll("[data-tree-mode]").forEach((btn) => {
      btn.onclick = () => {
        state.treeMode = btn.dataset.treeMode;
        render();
      };
    });

    document.querySelectorAll("[data-tbl-filter]").forEach((btn) => {
      btn.onclick = () => {
        state.tableFilter = btn.dataset.tblFilter;
        render();
      };
    });

    document.querySelectorAll("[data-select-month]").forEach((el) => {
      el.onclick = () => {
        state.selectedMonth = el.dataset.selectMonth;
        render();
      };
    });

    document.querySelectorAll("[data-sim]").forEach((inp) => {
      inp.oninput = () => {
        state.sim[inp.dataset.sim] = parseFloat(inp.value);
        render();
      };
    });

    document.querySelectorAll("[data-sim-preset]").forEach((btn) => {
      btn.onclick = () => {
        const p = btn.dataset.simPreset;
        if (p === "may") state.sim = { goldLeftPerMonth: 1.4, goldRightPerMonth: 1.4, f1GoldPerMonth: 1.0, retailCvPerBranch: 2000 };
        if (p === "fast") state.sim = { goldLeftPerMonth: 2.2, goldRightPerMonth: 2.2, f1GoldPerMonth: 1.5, retailCvPerBranch: 2500 };
        if (p === "steady") state.sim = { goldLeftPerMonth: 0.9, goldRightPerMonth: 0.9, f1GoldPerMonth: 0.5, retailCvPerBranch: 1500 };
        render();
      };
    });

    document.querySelectorAll("[data-prod-cat]").forEach((btn) => {
      btn.onclick = () => {
        state.prodCat = btn.dataset.prodCat;
        render();
      };
    });

    document.querySelectorAll("[data-add-cart]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.addCart;
        state.cart[id] = (state.cart[id] || 0) + 1;
        render();
      };
    });

    document.querySelectorAll("[data-cart-delta]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.cartDelta;
        const delta = parseInt(btn.dataset.delta, 10) || 0;
        const next = (state.cart[id] || 0) + delta;
        if (next <= 0) delete state.cart[id];
        else state.cart[id] = next;
        render();
      };
    });

    const clearBtn = document.querySelector("[data-cart-clear]");
    if (clearBtn) {
      clearBtn.onclick = () => {
        state.cart = {};
        render();
      };
    }

    document.querySelectorAll("[data-cart-preset]").forEach((btn) => {
      btn.onclick = () => {
        const p = btn.dataset.cartPreset;
        if (p === "active300") state.cart = { caphelink: 1, "genecel-max": 1 }; // 300 CV exact!
        if (p === "bronze") state.cart = { caphelink: 6, "genecel-max": 4, "hydrogen-quantum": 2, "green-quantum": 2 }; // 2,000 CV
        if (p === "gold") state.cart = { caphelink: 20, "genecel-max": 16, "vhealth-socola": 10, "hydrogen-quantum": 10, "orico-cream": 2 }; // ~10,040 CV
        render();
      };
    });
  }

  const copyBtn = document.getElementById("btn-copy-page-link");
  if (copyBtn) {
    copyBtn.onclick = async () => {
      const url = `${window.location.origin}/manager`;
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
      showToast(`🔗 Đã copy link ${url} để gửi Zalo/Facebook!`);
    };
  }

  render();
})();
