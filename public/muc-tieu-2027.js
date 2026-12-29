/* ============================================================================
   Mục Tiêu 2027 & Lộ Trình Từng Tháng — Phạm Đăng Khoa (ID 370076)
   Grounded in Real T12/2026 Stats + Official Vinalink KHTT 12/06/2026 Rules
   ============================================================================ */

(() => {
  "use strict";

  const CHECK_STORAGE_KEY = "vnl_goal_2027_checks_v1";

  // --------------------------------------------------------------------------
  // TWO SCENARIOS:
  //   1. "sprint" (Default — Đúng khẩu lệnh cài đặt não bộ của Anh Khoa):
  //        Manager T03/2027 -> Senior Manager T08/2027 -> Director T12/2027
  //   2. "steady" (An toàn vừa sức — khớp Case Study /manager T05/2027):
  //        Manager T05/2027 -> Senior Manager T10/2027 -> Tiền Director T12/2027
  // --------------------------------------------------------------------------
  const SCENARIOS = {
    sprint: {
      id: "sprint",
      label: "🔥 Chế độ Bứt Phá (Đúng Khẩu Lệnh: Manager 03/2027)",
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
          money: "~40 triệu/tháng",
          meta: "62 người · 49 Mã Vàng (25 Trái / 24 Phải) · ≥240.000 CV nhánh yếu",
          featured: false,
        },
        {
          time: "Cột mốc #3 · Tháng 12/2027",
          rank: "👑 DIRECTOR",
          money: "~70 triệu/tháng",
          meta: "135 người · 112 Mã Vàng (57 Trái / 55 Phải) · ≥550.000 CV nhánh yếu (tự do dòng tiền!)",
          featured: false,
        },
      ],
      months: [
        {
          m: 1, label: "T01/2027", q: "q1",
          totalPeople: 14, newPeople: 3,
          goldL: 3, goldR: 3, weakCv: 34500,
          income: "7,2 triệu", incomeNum: 7.2,
          rank: "Tăng tốc Quý 1", rankType: "base",
          focus: "Hỗ trợ Đắc Nhân (Trái) & Ánh Hằng (Phải) chốt Mã Vàng từ nền tảng có sẵn; tuyển 1 F1 mới từ phễu Zoom Gen Z / Zalo; duy trì tái tiêu dùng đều.",
        },
        {
          m: 2, label: "T02/2027", q: "q1",
          totalPeople: 18, newPeople: 4,
          goldL: 6, goldR: 5, weakCv: 56800,
          income: "11,5 triệu", incomeNum: 11.5,
          rank: "Áp sát Manager", rankType: "base",
          focus: "Đức Phúc & 2 F2 dưới Loan (Trái) lên Vàng; Thu Hồng & Ngọc Hiền (Phải) lên Vàng. Hoàn tất 70% chặng đường Manager!",
        },
        {
          m: 3, label: "T03/2027", q: "q1",
          totalPeople: 22, newPeople: 4,
          goldL: 8, goldR: 8, weakCv: 82400,
          income: "21,7 triệu", incomeNum: 21.7,
          rank: "🏆 MANAGER", rankType: "manager", isMilestone: true,
          focus: "VỀ ĐÍCH MANAGER ĐÚNG KHẨU LỆNH! Cán mốc ≥80.000 CV nhánh yếu (8 Vàng Trái · 8 Vàng Phải) → nhận thưởng +10tr đạt chuẩn + HH bảo trợ & cân nhánh ~11,7tr!",
        },
        {
          m: 4, label: "T04/2027", q: "q23",
          totalPeople: 28, newPeople: 6,
          goldL: 11, goldR: 11, weakCv: 112000,
          income: "20,4 triệu", incomeNum: 20.4,
          rank: "Giữ vững 20tr+/tháng", rankType: "manager",
          focus: "Khóa chặt dòng tiền thụ động ≥20 triệu/tháng nhờ tái tiêu dùng đầu tháng + nhân bản 2 F1 chủ lực (Loan & Sương) bắt đầu chạy mục tiêu Manager.",
        },
        {
          m: 5, label: "T05/2027", q: "q23",
          totalPeople: 35, newPeople: 7,
          goldL: 14, goldR: 14, weakCv: 143000,
          income: "24,0 triệu", incomeNum: 24.0,
          rank: "Mở rộng tầng F3", rankType: "manager",
          focus: "Phát triển sâu tầng F3 ở cả hai nhánh; áp dụng chiến lược đầu tháng phân công đồng đội hợp lực giúp 2 người mới lên Vàng.",
        },
        {
          m: 6, label: "T06/2027", q: "q23",
          totalPeople: 43, newPeople: 8,
          goldL: 18, goldR: 17, weakCv: 174500,
          income: "28,5 triệu", incomeNum: 28.5,
          rank: "Tăng tốc nửa năm", rankType: "manager",
          focus: "Đạt 72% tiến độ Senior Manager; Loan (Trái) & Sương (Phải) tiến sát mốc 6–7 Vàng nhánh yếu. Tổng kết 6 tháng & nhân bản công cụ web cho F1.",
        },
        {
          m: 7, label: "T07/2027", q: "q23",
          totalPeople: 52, newPeople: 9,
          goldL: 21, goldR: 21, weakCv: 211000,
          income: "33,5 triệu", incomeNum: 33.5,
          rank: "Chạm cửa Senior", rankType: "manager",
          focus: "Mỗi nhánh chỉ cần 3–4 Vàng mới trong tháng (từ 25 người mỗi bên đang hoạt động). Đào tạo 4 thủ lĩnh nòng cốt tự chia sẻ dự án A–Z.",
        },
        {
          m: 8, label: "T08/2027", q: "q23",
          totalPeople: 62, newPeople: 10,
          goldL: 25, goldR: 24, weakCv: 246000,
          income: "40,5 triệu", incomeNum: 40.5,
          rank: "💎 SENIOR MANAGER", rankType: "senior", isMilestone: true,
          focus: "CHÍNH THỨC LÊN SENIOR MANAGER! Vượt mốc 240.000 CV nhánh yếu (24 Vàng nhánh yếu); có ít nhất 2 F1 trực tiếp lên Manager (Loan & Sương).",
        },
        {
          m: 9, label: "T09/2027", q: "q4",
          totalPeople: 76, newPeople: 14,
          goldL: 32, goldR: 31, weakCv: 315000,
          income: "46,0 triệu", incomeNum: 46.0,
          rank: "Cộng hưởng F1–F4", rankType: "senior",
          focus: "Hiệu ứng tự động hóa bắt đầu bùng nổ: 4 nhánh lớn (Loan, Đắc Nhân, Sương, Hằng/Hồng) đều có lịch Zoom mời người hằng tuần.",
        },
        {
          m: 10, label: "T10/2027", q: "q4",
          totalPeople: 93, newPeople: 17,
          goldL: 40, goldR: 38, weakCv: 388000,
          income: "54,0 triệu", incomeNum: 54.0,
          rank: "Tăng tốc Quý 4", rankType: "senior",
          focus: "Mỗi nhánh có 40+ người vận hành → ra đều 7–8 Vàng/nhánh/tháng; hoa hồng cân nhánh đạt 1,5–2 triệu/ngày đều đặn.",
        },
        {
          m: 11, label: "T11/2027", q: "q4",
          totalPeople: 113, newPeople: 20,
          goldL: 48, goldR: 46, weakCv: 468000,
          income: "62,0 triệu", incomeNum: 62.0,
          rank: "Nước rút Director", rankType: "senior",
          focus: "Giúp thêm 2 F1 nữa (Hằng & Hồng/Đắc Nhân) cán mốc Manager → kéo mạnh điểm nhánh yếu vượt 468.000 CV!",
        },
        {
          m: 12, label: "T12/2027", q: "q4",
          totalPeople: 135, newPeople: 22,
          goldL: 57, goldR: 55, weakCv: 558000,
          income: "70,0 triệu+", incomeNum: 70.0,
          rank: "👑 DIRECTOR", rankType: "director", isMilestone: true,
          focus: "VỀ ĐÍCH DIRECTOR CUỐI NĂM 2027! Vượt 550.000 CV nhánh yếu (55 Vàng), hệ thống 135 người tự tái tiêu dùng đầu tháng, thu nhập ~70 triệu/tháng & tự do thời gian!",
        },
      ],
    },
    steady: {
      id: "steady",
      label: "🌿 Chế độ Vừa Sức (Khớp Case Study /manager: Manager 05/2027)",
      milestones: [
        {
          time: "Cột mốc #1 · Tháng 5/2027",
          rank: "🏆 MANAGER",
          money: "~15,7 – 20tr/tháng",
          meta: "20 người · 15–16 Mã Vàng (8 Trái / 8 Phải) · ≥80.000 CV nhánh yếu (+10tr đạt chuẩn)",
          featured: true,
        },
        {
          time: "Cột mốc #2 · Tháng 10/2027",
          rank: "💎 SENIOR MANAGER",
          money: "~40 triệu/tháng",
          meta: "60 người · 48 Mã Vàng (24 Trái / 24 Phải) · ≥240.000 CV nhánh yếu",
          featured: false,
        },
        {
          time: "Cột mốc #3 · Tháng 12/2027",
          rank: "🚀 TIỀN DIRECTOR",
          money: "~52 triệu/tháng",
          meta: "88 người · 72 Mã Vàng (37 Trái / 35 Phải) · ~360.000 CV nhánh yếu (bước đệm Q1/2028 lên Director)",
          featured: false,
        },
      ],
      months: [
        { m: 1, label: "T01/2027", q: "q1", totalPeople: 13, newPeople: 2, goldL: 2, goldR: 2, weakCv: 24800, income: "5,2 triệu", incomeNum: 5.2, rank: "Khởi động đều", rankType: "base", focus: "Đắc Nhân & Ánh Hằng bắt đầu tích lũy Đồng → Bạc; hoàn thiện Landing Page & video review sản phẩm." },
        { m: 2, label: "T02/2027", q: "q1", totalPeople: 15, newPeople: 2, goldL: 4, goldR: 3, weakCv: 36500, income: "7,4 triệu", incomeNum: 7.4, rank: "Củng cố F1", rankType: "base", focus: "Đức Phúc & Thu Hồng lên Vàng; giữ nhịp mỗi tuần 2 buổi mời người nghe dự án." },
        { m: 3, label: "T03/2027", q: "q1", totalPeople: 17, newPeople: 2, goldL: 5, goldR: 5, weakCv: 52000, income: "9,8 triệu", incomeNum: 9.8, rank: "65% Manager", rankType: "base", focus: "F2 Minh Tuấn & F3 Ngọc Hiền lên Vàng; hai nhánh giữ cân đều 5–5." },
        { m: 4, label: "T04/2027", q: "q23", totalPeople: 19, newPeople: 2, goldL: 6, goldR: 6, weakCv: 66200, income: "11,2 triệu", incomeNum: 11.2, rank: "Sát nút Manager", rankType: "base", focus: "Nguyễn Anh Khoa & Võ Hoàng Nam lên Vàng; chỉ còn cách Manager ~14.000 CV." },
        { m: 5, label: "T05/2027", q: "q23", totalPeople: 20, newPeople: 1, goldL: 8, goldR: 8, weakCv: 83000, income: "15,7–20tr", incomeNum: 18.0, rank: "🏆 MANAGER", rankType: "manager", isMilestone: true, focus: "CHÍNH THỨC LÊN MANAGER (khớp 100% Case Study chi tiết tại trang /manager)! Nhận thưởng đạt chuẩn +10tr." },
        { m: 6, label: "T06/2027", q: "q23", totalPeople: 26, newPeople: 6, goldL: 11, goldR: 10, weakCv: 108000, income: "20,0 triệu", incomeNum: 20.0, rank: "Ổn định 20tr/tháng", rankType: "manager", focus: "Các F4 Thảo Vy, Bảo Trâm & Phú Hào lên gói; dòng tiền ổn định ≥20 triệu/tháng." },
        { m: 7, label: "T07/2027", q: "q23", totalPeople: 33, newPeople: 7, goldL: 14, goldR: 13, weakCv: 138000, income: "24,0 triệu", incomeNum: 24.0, rank: "Mở rộng tầng sâu", rankType: "manager", focus: "Nhân bản công thức 1 người/tháng cho nhóm F1–F2 đã có thu nhập thực tế." },
        { m: 8, label: "T08/2027", q: "q23", totalPeople: 41, newPeople: 8, goldL: 17, goldR: 17, weakCv: 172000, income: "29,0 triệu", incomeNum: 29.0, rank: "72% Senior", rankType: "manager", focus: "Loan & Sương tiến sát danh hiệu Manager; hệ thống đạt hơn 40 thành viên." },
        { m: 9, label: "T09/2027", q: "q4", totalPeople: 50, newPeople: 9, goldL: 21, goldR: 20, weakCv: 207000, income: "34,0 triệu", incomeNum: 34.0, rank: "Cận Senior", rankType: "manager", focus: "Tổ chức 4 buổi Zoom chia sẻ cơ hội/tháng; cộng hưởng doanh số tái tiêu dùng đầu tháng." },
        { m: 10, label: "T10/2027", q: "q4", totalPeople: 60, newPeople: 10, goldL: 25, goldR: 24, weakCv: 245000, income: "40,0 triệu", incomeNum: 40.0, rank: "💎 SENIOR MANAGER", rankType: "senior", isMilestone: true, focus: "CHÍNH THỨC LÊN SENIOR MANAGER! Vượt 240.000 CV nhánh yếu (24 Vàng), thu nhập chạm mốc 40 triệu/tháng." },
        { m: 11, label: "T11/2027", q: "q4", totalPeople: 73, newPeople: 13, goldL: 31, goldR: 29, weakCv: 298000, income: "46,0 triệu", incomeNum: 46.0, rank: "Xây đà Director", rankType: "senior", focus: "Mỗi nhánh 35+ người tự vận hành đều đặn; tập trung đẩy nhánh yếu lên 30+ Vàng." },
        { m: 12, label: "T12/2027", q: "q4", totalPeople: 88, newPeople: 15, goldL: 37, goldR: 35, weakCv: 360000, income: "52,0 triệu", incomeNum: 52.0, rank: "🚀 TIỀN DIRECTOR", rankType: "director", isMilestone: true, focus: "Khép lại 2027 với 88 thành viên, 72 Mã Vàng & thu nhập 52 triệu/tháng — sẵn sàng chốt Director ngay Quý 1/2028!" },
      ],
    },
  };

  const DAILY_ACTIONS = [
    { id: "d1", text: "Cài đặt não bộ 3 thời điểm vàng (Sáng vừa dậy · Sau ăn trưa · Trước khi ngủ) bằng cảm xúc thật sự." },
    { id: "d2", text: "Dùng sản phẩm đều như ăn cơm (2 gói đạm TopaPro, VHealth, 4 viên Genecel) → bán cho chính mình & giữ năng lượng 18–20 tuổi." },
    { id: "d3", text: "Kết nối & làm ấm tối thiểu 5 người/ngày (Zalo, Facebook, chạy bộ, pickleball, Gen Z, nhóm khởi nghiệp)." },
    { id: "d4", text: "Đăng 1 nội dung giá trị thật (sức khỏe, định hướng việc làm, câu chuyện đội ngũ, trải nghiệm sản phẩm) để thu hút tự nhiên." },
  ];

  const WEEKLY_ACTIONS = [
    { id: "w1", text: "Luyện sắc bén kỹ năng 'Mời người đến ngồi nghe': mời tối thiểu 2–3 ứng viên vào Zoom (EMC / Nền tảng số 4.1) hoặc cà phê 1–1." },
    { id: "w2", text: "Chăm sóc & review tiến độ To-Do / điểm CV của 5 F1 nòng cốt (Loan, Sương, Hồng, Hằng, Đắc Nhân) trên web vinalink.khoachaybo.com." },
    { id: "w3", text: "Lọc ứng viên mới bằng bảng 8 tiêu chí Chân dung F1 (ưu tiên #1–#4) để tập trung đúng đại bàng." },
    { id: "w4", text: "Kiểm tra cân nhánh Trái – Phải hằng tuần để không bỏ phí chu kỳ cân nhánh 3.000 CV." },
  ];

  const MONTHLY_ACTIONS = [
    { id: "m1", text: "Đầu tháng họp 5 F1 phân công chiến lược 'Đồng đội hợp lực': chọn rõ tháng này đẩy ai lên Vàng ở nhánh yếu!" },
    { id: "m2", text: "Đạt kỷ luật vàng: bản thân tuyển tối thiểu 1 F1 chất lượng/tháng & dạy tuyến dưới sao chép y hệt (12 tháng → 8.190 người)." },
    { id: "m3", text: "Hỗ trợ F1 mới hoàn thành 2 F1 Vàng đầu tiên → nhận ngay 4,9 triệu để tầng đáy có niềm tin và tiền thật ngay lập tức." },
    { id: "m4", text: "Cuối tháng đối soát bảng mục tiêu 2027: cập nhật số người, số Vàng Trái/Phải, CV nhánh yếu & rút kinh nghiệm cho tháng sau." },
  ];

  const state = {
    scenario: "sprint",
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

  function renderGrowthSvg(months) {
    const w = 920;
    const h = 285;
    const padL = 52;
    const padR = 46;
    const padT = 32;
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
          <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${valP}</text>
          <text x="${w - padR + 8}" y="${y + 4}" text-anchor="start" font-size="11" fill="#a16207">${valI}tr</text>
        `;
      })
      .join("");

    const bars = months
      .map((item, i) => {
        const cx = xAt(i);
        const bx = cx - barW / 2;
        const by = yPeople(item.totalPeople);
        const bh = padT + plotH - by;
        const fill = item.isMilestone ? "#0a7d48" : "#86efac";
        return `
          <rect x="${bx}" y="${by}" width="${barW}" height="${bh}" rx="6" fill="${fill}" opacity="${item.isMilestone ? "0.95" : "0.85"}" />
          <text x="${cx}" y="${by - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="#065f37">${item.totalPeople}</text>
          <text x="${cx}" y="${h - 24}" text-anchor="middle" font-size="11.5" font-weight="${item.isMilestone ? "800" : "600"}" fill="${item.isMilestone ? "#065f37" : "#475569"}">${item.label.replace("/2027", "")}</text>
          ${
            item.isMilestone
              ? `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="10" font-weight="800" fill="#a16207">${item.rank.replace(/[^A-Za-zÀ-ỹ\s]/g, "").trim().split(" ")[0]}</text>`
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
        return `
          <circle cx="${cx}" cy="${cy}" r="${item.isMilestone ? 6.5 : 4.5}" fill="${item.isMilestone ? "#eab308" : "#d97706"}" stroke="#fff" stroke-width="2" />
        `;
      })
      .join("");

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:960px;height:auto;display:block;margin:0 auto" role="img" aria-label="Biểu đồ tăng trưởng số người hệ thống và thu nhập từng tháng 2027">
        ${gridLines}
        ${bars}
        <polyline fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
        ${dots}
        <text x="${padL}" y="16" font-size="11" font-weight="800" fill="#065f37">Số người hệ thống (cột xanh)</text>
        <text x="${w - padR}" y="16" text-anchor="end" font-size="11" font-weight="800" fill="#a16207">Thu nhập/tháng (đường vàng)</text>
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

    app.innerHTML = `
      <!-- 1. HERO: 3 CỘT MỐC LỚN NĂM 2027 -->
      <section class="mt-hero" id="sec-overview">
        <div class="hero-badge-row">
          <span class="hero-pill">🚀 Tầm nhìn &amp; Cam kết 2027 · Phạm Đăng Khoa (ID 370076)</span>
          <span class="hero-pill">Xuất phát: 11 người · 2 Vàng thật (T12/2026)</span>
        </div>
        <h1 class="hero-title">Mục Tiêu 2027: Lên Manager T03 · Senior Manager T08 · Director T12</h1>
        <p class="hero-mantra">
          <strong>Khẩu lệnh 3 giờ vàng:</strong> “Khoa sẽ lên chức <strong>Manager vào tháng 3/2027</strong>; có mức lương thụ động <strong>20 triệu/tháng</strong>, được đi chơi thoải mái vẫn có tiền, có người yêu thương mình đi với mình.”
        </p>

        <div class="mode-switch" role="tablist" aria-label="Chọn tốc độ lộ trình 2027">
          <button type="button" class="mode-btn ${state.scenario === "sprint" ? "active" : ""}" data-mode="sprint">
            🔥 Lộ trình Bứt Phá (Manager T03 · Senior T08 · Director T12)
          </button>
          <button type="button" class="mode-btn ${state.scenario === "steady" ? "active" : ""}" data-mode="steady">
            🌿 Lộ trình Vừa Sức (Manager T05 · Senior T10)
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

      <!-- 2. 5 CƠ SỞ THỰC TẾ ĐỂ ĐẠT MỤC TIÊU (KHÔNG NÓI SUÔNG) -->
      <section class="mt-card" id="sec-basis">
        <span class="sec-kicker">Cơ sở khoa học &amp; Số liệu thật 100%</span>
        <h2 class="sec-title">📊 Có Cơ Sở Gì Để Mục Tiêu 2027 Hoàn Toàn Khả Thi?</h2>
        <p class="sec-sub">Mục tiêu này <strong>không phải vẽ ra từ con số 0</strong> — mà được tính ngược bằng toán học chuẩn KHTT 12/06/2026 ngay từ nền móng thật cuối tháng 12/2026 của anh Khoa:</p>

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
            <div class="base-lbl">Tích lũy CV Trái / Phải cực cân (<strong>bảo lưu không mất!</strong>)</div>
          </div>
          <div class="base-stat">
            <div class="base-val mono">5.450.000đ</div>
            <div class="base-lbl">Thu nhập thật T11 + T12 chứng minh hệ thống đã ra tiền</div>
          </div>
        </div>

        <div class="basis-grid">
          <div class="basis-item">
            <strong class="b-head">1️⃣ Toán học về đích Manager T03/2027 cực kỳ nhẹ</strong>
            Để lên Manager cần <strong>80.000 CV nhánh yếu</strong>. Hiện nhánh yếu đã có sẵn <strong>13.944 CV</strong> → chỉ còn thiếu <strong>66.056 CV (~6,6 Vàng mỗi bên)</strong> chia cho 3 tháng (T01–T03/2027) = chỉ cần <strong>~2,2 Vàng mới/nhánh/tháng</strong>! Trong khi 2 nhánh đã có sẵn 9 thành viên thật (Đắc Nhân, Đức Phúc, Anh Khoa, Bích Phượng, Ánh Hằng, Ngọc Hiền, Thu Hồng, Phú Hào) đang tích lũy lên Vàng.
          </div>

          <div class="basis-item">
            <strong class="b-head">2️⃣ Lên Senior Manager T08/2027 nhờ sức mạnh cộng hưởng</strong>
            Từ T04 → T08/2027 cần thêm <strong>16 Vàng nhánh yếu</strong> (5 tháng = ~3,2 Vàng/nhánh/tháng). Lúc này mỗi nhánh đã có <strong>10–25 người</strong> nên chỉ cần 15–20% đội ngũ chốt Vàng mỗi tháng + tái tiêu dùng đều là vượt mốc 240.000 CV nhánh yếu!
          </div>

          <div class="basis-item">
            <strong class="b-head">3️⃣ Cơ chế Vinalink “dễ sao chép &amp; tầng đáy có tiền liền”</strong>
            ID vào 0 đồng, điểm tích lũy cộng dồn <strong>không bị reset cuối tháng</strong>, không ép doanh số, không đồng cấp. Người mới tuyển <strong>2 Mã Vàng nhận ngay 4,9 triệu</strong> → giữ chân tuyến dưới cực tốt!
          </div>

          <div class="basis-item">
            <strong class="b-head">4️⃣ Hệ sinh thái công cụ số &amp; phễu tuyển đã dựng sẵn 100%</strong>
            Đã có sẵn web <strong>vinalink.khoachaybo.com</strong> quản lý F1, trang <strong>/lien-ket-nhiem-mau</strong> chốt tầm nhìn, phễu <strong>Zoom Gen Z nền tảng số 4.1</strong>, Landing Page mẫu cho F1 (massage giãn cơ, video cà phê) &amp; giáo trình <strong>EMC · SUNHA SYSTEM</strong>.
          </div>

          <div class="basis-item full-span">
            <strong class="b-head">5️⃣ Vũ khí tối thượng: Kỷ luật Cài Đặt Não Bộ (3 Giờ Vàng) + Phép Nhân 1 Người/Tháng</strong>
            95% kết quả đến từ Tiềm thức &amp; Bộ lọc RAS. Khi kết hợp <strong>đọc khẩu lệnh Manager 03/2027 mỗi ngày 3 lần</strong> (<a href="cai-dat-nao-bo" style="color:var(--primary-dark);font-weight:800">mở /cai-dat-nao-bo</a>) với hành động thực tế <strong>“Tuyển người như hơi thở · Luyện kỹ năng mời người đến ngồi nghe”</strong>, con tàu não bộ (5% Ý thức + 95% Tiềm thức + RAS) chạy cùng một hướng về đích!
          </div>
        </div>
      </section>

      <!-- 3. BIỂU ĐỒ TĂNG TRƯỞNG 12 THÁNG -->
      <section class="mt-card" id="sec-chart">
        <span class="sec-kicker indigo">Trực quan hóa 12 tháng 2027</span>
        <h2 class="sec-title">📈 Biểu Đồ Tăng Trưởng Quy Mô Hệ Thống &amp; Dòng Tiền 2027</h2>
        <p class="sec-sub">Từ <strong>11 thành viên</strong> cuối 2026 lên <strong>${sc.months[11].totalPeople} thành viên</strong> cuối 2027 — đường thu nhập tăng tốc mạnh nhất sau khi qua mốc Manager nhờ tái tiêu dùng &amp; tầng sâu F2–F5!</p>
        <div class="chart-legend">
          <span><span class="leg-dot" style="background:#86efac"></span>Quy mô hệ thống (người)</span>
          <span><span class="leg-dot" style="background:#0a7d48"></span>Tháng đạt cột mốc danh hiệu</span>
          <span><span class="leg-dot" style="background:#d97706"></span>Thu nhập ước tính (triệu VNĐ/tháng)</span>
        </div>
        <div class="chart-wrap">${renderGrowthSvg(sc.months)}</div>
      </section>

      <!-- 4. LỘ TRÌNH CHI TIẾT TỪNG THÁNG 1 (T01 -> T12/2027) -->
      <section class="mt-card" id="sec-monthly">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div>
            <span class="sec-kicker gold">Chi tiết từng tháng một (T01 → T12/2027)</span>
            <h2 class="sec-title">🗓️ Lộ Trình Thành Công Từng Tháng &amp; Số Lượng Người Hệ Thống</h2>
            <p class="sec-sub">Mỗi tháng đều ghi rõ tổng số người, số Mã Vàng Trái/Phải, điểm CV nhánh yếu tích lũy, thu nhập và trọng tâm cần làm.</p>
          </div>
          <button type="button" class="mt-btn mt-btn-gold" id="btn-copy-summary">📋 Copy tóm tắt 2027 gửi Zalo</button>
        </div>

        <div class="q-tabs">
          <button type="button" class="q-tab ${state.quarter === "all" ? "active" : ""}" data-q="all">Tất cả 12 tháng</button>
          <button type="button" class="q-tab ${state.quarter === "q1" ? "active" : ""}" data-q="q1">Quý 1 (T01–T03 · Manager)</button>
          <button type="button" class="q-tab ${state.quarter === "q23" ? "active" : ""}" data-q="q23">Quý 2–3 (T04–T08 · Senior)</button>
          <button type="button" class="q-tab ${state.quarter === "q4" ? "active" : ""}" data-q="q4">Quý 4 (T09–T12 · Director)</button>
        </div>

        <div class="table-scroll">
          <table class="mt-table">
            <thead>
              <tr>
                <th>Tháng</th>
                <th>Hệ thống</th>
                <th>Vàng (Trái / Phải)</th>
                <th>CV Nhánh Yếu</th>
                <th>Thu nhập</th>
                <th>Cột mốc</th>
                <th>Trọng tâm hành động tháng đó</th>
              </tr>
            </thead>
            <tbody>
              ${filteredMonths
                .map(
                  (row) => `
                    <tr class="${row.isMilestone ? "milestone-row" : ""}">
                      <td class="mono" style="font-weight:800;white-space:nowrap">${row.label}</td>
                      <td class="mono" style="white-space:nowrap">
                        <strong>${row.totalPeople} người</strong>
                        <div style="font-size:11px;color:var(--primary)">+${row.newPeople} mới</div>
                      </td>
                      <td class="mono" style="white-space:nowrap">
                        <strong>${row.goldL + row.goldR} Vàng</strong>
                        <div style="font-size:11px;color:var(--text-muted)">T: ${row.goldL} · P: ${row.goldR}</div>
                      </td>
                      <td class="mono" style="font-weight:700;color:var(--primary-dark);white-space:nowrap">${fmtNum(row.weakCv)} CV</td>
                      <td class="mono" style="font-weight:800;color:var(--gold);white-space:nowrap">${row.income}</td>
                      <td><span class="rank-badge ${row.rankType}">${row.rank}</span></td>
                      <td style="font-size:12.8px;color:var(--text-sec)">${row.focus}</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 5. CẦN LÀM GÌ MỖI NGÀY / TUẦN / THÁNG (CHECKLIST THỰC CHIẾN) -->
      <section class="mt-card" id="sec-actions">
        <span class="sec-kicker">Kế hoạch hành động cụ thể — Bấm tick để theo dõi kỷ luật!</span>
        <h2 class="sec-title">⚡ Cần Làm Gì Để Về Đích Đúng Hẹn 2027?</h2>
        <p class="sec-sub">Thành công lớn năm 2027 là tổng cộng của những việc nhỏ lặp đi lặp lại không bỏ sót mỗi ngày, mỗi tuần và mỗi tháng:</p>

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
        const lines = [
          "🎯 MỤC TIÊU 2027 — PHẠM ĐĂNG KHOA (VINALINK GROUP)",
          "Xuất phát T12/2026: 11 người · 2 Vàng (Loan & Sương) · 14.916 CV Trái / 13.944 CV Phải",
          "",
          ...sc.milestones.map((m) => `• ${m.time}: ${m.rank} — ${m.money} (${m.meta})`),
          "",
          "👉 Xem trọn bộ lộ trình chi tiết 12 tháng & biểu đồ tại:",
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
        showToast("📋 Đã copy tóm tắt Mục Tiêu 2027 để gửi Zalo/đội ngũ!");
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
