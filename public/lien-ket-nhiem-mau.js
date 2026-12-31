/* ============================================================================
   Dự Án Liên Kết Nhiệm Màu — Interactive Comparison, Instant Income & 2^N Model
   Team Phạm Đăng Khoa · Vinalink Group
   ============================================================================ */

(() => {
  "use strict";

  const F1_CRITERIA = [
    {
      num: 1,
      priority: "Ưu tiên #1",
      color: "#e11d48",
      title: "Trẻ, Khỏe, Đẹp (20 – 45 tuổi)",
      bullets: ["Có sức khỏe tốt", "Yêu vận động, năng lượng", "Ngoại hình chỉn chu", "Tích cực, vui vẻ"],
    },
    {
      num: 2,
      priority: "Ưu tiên #2",
      color: "#0284c7",
      title: "Khả Năng Tự Học Cao, Tư Duy Mở",
      bullets: ["Luôn tò mò, thích học hỏi", "Sẵn sàng cập nhật kiến thức mới", "Tư duy WHY → HOW", "Nhìn vấn đề tích cực, linh hoạt"],
    },
    {
      num: 3,
      priority: "Ưu tiên #3",
      color: "#ea580c",
      title: "Khát Khao Làm Giàu, Yêu Dòng Tiền → Yêu MLM",
      bullets: ["Có mục tiêu tài chính rõ ràng", "Muốn tạo thu nhập thụ động", "Thích mô hình kinh doanh MLM", "Sẵn sàng học và hành động"],
    },
    {
      num: 4,
      priority: "Ưu tiên #4",
      color: "#16a34a",
      title: "Chọn Người Tôn Trọng, Yêu Quý Mình",
      bullets: ["Biết trân trọng giá trị của nhau", "Sẵn sàng hợp tác lâu dài", "Tạo môi trường tích cực, hỗ trợ", "Cùng nhau phát triển"],
    },
    {
      num: 5,
      priority: "",
      color: "#7c3aed",
      title: "Năng Lực Hành Động Mạnh Mẽ",
      bullets: ["Nói ít – Làm nhiều", "Không ngại thử thách", "Kiên trì, bền bỉ", "Luôn tìm giải pháp"],
    },
    {
      num: 6,
      priority: "",
      color: "#db2777",
      title: "Có Khả Năng Làm Việc Độc Lập",
      bullets: ["Tự quản lý thời gian", "Chủ động trong công việc", "Tự tìm hiểu và giải quyết vấn đề", "Không phụ thuộc, luôn chủ động"],
    },
    {
      num: 7,
      priority: "",
      color: "#0891b2",
      title: "Có Tâm Cho Đi",
      bullets: ["Sẵn sàng chia sẻ kiến thức, kinh nghiệm", "Giúp đỡ gia đình, bạn bè, cộng đồng", "Tạo giá trị cho người khác", "Cho đi để cùng nhau lớn mạnh"],
    },
    {
      num: 8,
      priority: "",
      color: "#d97706",
      title: "Dám Thay Đổi Bản Thân",
      bullets: ["Bước ra khỏi vùng an toàn", "Sẵn sàng học cái mới", "Không ngừng cải thiện chính mình", "Hướng đến phiên bản tốt hơn mỗi ngày"],
    },
  ];

  const DEFAULT_MANTRA =
    "Khoa sẽ lên chức Manager vào tháng 3/2027; có mức lương thụ động 20 triệu/tháng, được đi chơi thoải mái vẫn có tiền, có người yêu thương mình đi với mình.";
  const BRAIN_SLOTS = [
    { key: "morning", icon: "🌅", title: "Vừa thức dậy buổi sáng", sub: "Đọc to + hình dung rõ ràng ngay khi mở mắt (06:00)" },
    { key: "noon", icon: "☀️", title: "Sau khi ăn buổi trưa", sub: "Nạp lại năng lượng tích cực & mục tiêu (12:30)" },
    { key: "night", icon: "🌙", title: "Trước khi nhắm mắt đi ngủ", sub: "Cài thẳng vào tiềm thức trước giấc ngủ sâu (22:00)" },
  ];

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadBrainState() {
    try {
      const raw = JSON.parse(localStorage.getItem("vnl_brain_mindset_v1") || "{}");
      const tk = todayKey();
      const checks = raw.date === tk && raw.checks ? raw.checks : { morning: false, noon: false, night: false };
      return {
        mantra: raw.mantra || DEFAULT_MANTRA,
        date: tk,
        checks,
        streak: Number(raw.streak) || 0,
        lastFullDate: raw.lastFullDate || "",
      };
    } catch (_) {
      return { mantra: DEFAULT_MANTRA, date: todayKey(), checks: { morning: false, noon: false, night: false }, streak: 0, lastFullDate: "" };
    }
  }

  function saveBrainState(b) {
    try {
      localStorage.setItem("vnl_brain_mindset_v1", JSON.stringify(b));
    } catch (_) {}
  }

  function downloadMindsetIcs(mantra) {
    const safeDesc = String(mantra || DEFAULT_MANTRA).replace(/\r?\n/g, " ").replace(/([,;\\])/g, "\\$1");
    const today = todayKey().replace(/-/g, "");
    const makeEvt = (uid, hhmm, summary) => [
      "BEGIN:VEVENT",
      `UID:${uid}@vinalink.khoachaybo.com`,
      `DTSTART;TZID=Asia/Ho_Chi_Minh:${today}T${hhmm}00`,
      `DTEND;TZID=Asia/Ho_Chi_Minh:${today}T${hhmm.slice(0, 2)}${String(parseInt(hhmm.slice(2), 10) + 5).padStart(2, "0")}00`,
      "RRULE:FREQ=DAILY",
      `SUMMARY:${summary}`,
      `DESCRIPTION:${safeDesc}`,
      "BEGIN:VALARM",
      "TRIGGER:PT0M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${safeDesc}`,
      "END:VALARM",
      "END:VEVENT",
    ].join("\r\n");

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Vinalink Team Khoa//Brain Mindset 3 Golden Times//VI",
      makeEvt("mindset-morning", "0600", "🌅 Cài đặt não bộ (Sáng vừa thức dậy)"),
      makeEvt("mindset-noon", "1230", "☀️ Cài đặt não bộ (Sau khi ăn trưa)"),
      makeEvt("mindset-night", "2200", "🌙 Cài đặt não bộ (Trước khi nhắm mắt đi ngủ)"),
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Cai_Dat_Nao_Bo_3_Thoi_Diem_Vang.ics";
    a.click();
    showToast("📅 Đã tải file lịch nhắc hằng ngày (Sáng · Trưa · Tối) — mở trên điện thoại để cài báo thức!");
  }

  function speakMantra(text) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt này chưa hỗ trợ đọc giọng nói.");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "vi-VN";
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
    showToast("🔊 Đang đọc khẩu lệnh cài đặt tiềm thức...");
  }

  const state = {
    multLevel: 4,      // 1..12 (Level 4 = 16 new / 30 total; Level 12 = 4096 new / 8190 total!)
    f1GoldCount: 2,    // Interactive "Tầng đáy có tiền liền" simulator: 2..8 F1 Vàng (chia đều 2 nhánh)
    checkedCriteria: { 1: true, 2: true, 3: true, 4: true },
    brain: loadBrainState(),
    editingMantra: false,
  };

  const fmt = (n) => (Number(n) || 0).toLocaleString("vi-VN");
  const fmtVnd = (n) => fmt(Math.round(Number(n) || 0)) + "đ";

  function showToast(msg) {
    const el = document.getElementById("lk-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function calcInstantBonus(f1GoldTotal) {
    // Split F1 Golds evenly left & right
    const leftG = Math.ceil(f1GoldTotal / 2);
    const rightG = Math.floor(f1GoldTotal / 2);
    const direct = f1GoldTotal * 2000000;
    const weakCv = Math.min(leftG, rightG) * 10000;
    const cycles = Math.floor(weakCv / 3000);
    const team = cycles * 300000;
    const qualify = weakCv >= 80000 ? 10000000 : 0;
    const carryWeak = weakCv - cycles * 3000;
    return {
      leftG,
      rightG,
      direct,
      weakCv,
      cycles,
      team,
      qualify,
      carryWeak,
      total: direct + team + qualify,
    };
  }

  function renderChapter1Hero() {
    return `
      <section id="uoc-mo" class="lk-section">
        <div class="hero-dream">
          <div class="hero-badge">✨ DỰ ÁN LIÊN KẾT NHIỆM MÀU · LÀM CHỦ THỜI GIAN & DÒNG TIỀN</div>
          <div class="hero-grid">
            <div>
              <h1 class="hero-title">
                Nếu có <span>100 tỷ</span> và được <span>làm chủ cuộc đời</span>, 1 ngày của bạn sẽ sống như thế nào?
              </h1>
              <p class="hero-lead">
                Cuộc đời mỗi người chỉ còn bấy nhiêu năm đẹp nhất. <strong>Khoa mời bạn tìm hiểu 1 phương pháp</strong> giúp mình tự quyết định thời gian, tự quyết định cuộc sống — <strong>không phải nhìn sắc mặt ai để sống</strong>. Chúng ta không biến bạn thành chuyên gia bán lẻ vất vả, mà xây dựng <strong>Hệ Thống & Phép Nhân</strong> để đổi tầng cuộc đời!
              </p>
              <div class="dream-pills">
                <span class="dream-pill">🏡 Mua nhà · Mua xe</span>
                <span class="dream-pill">✈️ Du lịch tự do</span>
                <span class="dream-pill">💪 Sức khỏe hoàn hảo</span>
                <span class="dream-pill">🔁 Dòng tiền lặp đi lặp lại</span>
                <span class="dream-pill">🕊️ Bình an & Vui vẻ</span>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap">
                <a class="lk-btn lk-btn-gold" href="#so-sanh">⚖️ Xem so sánh với HBL / Amway</a>
                <a class="lk-btn" style="background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.3);color:#fff" href="manager">📊 Xem bảng số liệu thật của Khoa →</a>
              </div>
            </div>

            <div class="wheel-card">
              <div style="font-weight:800;font-size:14px;color:#fde047;letter-spacing:0.03em">🎡 BÁNH XE CUỘC ĐỜI — 6 GIÁ TRỊ AN VUI</div>
              <div style="font-size:12px;color:rgba(255,255,255,0.82);margin-top:3px">Công ty & sản phẩm chỉ là công cụ kết nối · Mấu chốt là <strong>Con Người & Quy Trình Sao Chép</strong></div>
              <div class="wheel-grid">
                <div class="wheel-item"><strong>1. AN — Bình an pháp lý</strong>Công ty hợp pháp được cấp phép, không rủi ro, không ép doanh số.</div>
                <div class="wheel-item"><strong>2. VUI — Đồng đội hỗ trợ</strong>Hợp lực giúp nhau ra F1, vui vẻ đồng hành mỗi ngày.</div>
                <div class="wheel-item"><strong>3. KHỎE — Chủ động</strong>Bán cho chính mình trước: dùng đều đặn để khỏe từ gốc.</div>
                <div class="wheel-item"><strong>4. TRẺ ĐẸP — Năng lượng</strong>Thay đổi tư duy, môi trường tích cực & phát triển bản thân.</div>
                <div class="wheel-item"><strong>5. TỰ DO — Thời gian</strong>Hệ thống đủ lớn tự tái tiêu dùng đầu tháng là có tiền.</div>
                <div class="wheel-item"><strong>6. GIÀU — Đổi tầng</strong>Đi hết sơ đồ trả thưởng, không giới hạn số lượng Ambassador.</div>
              </div>
            </div>
          </div>
        </div>

        <div class="legal-strip">
          <div class="legal-card">
            <strong>🏛️ 1/14 Công ty Hợp Pháp</strong>
            <span>Từ hàng trăm công ty đa cấp trước đây, Nhà nước siết luật nay chỉ còn ~14 doanh nghiệp được cấp phép — Vinalink Group uy tín từ 2006.</span>
          </div>
          <div class="legal-card">
            <strong>⚖️ Chuẩn trần 40% Bộ Công Thương</strong>
            <span>Tiền trả đúng cho hệ thống xây dựng con người (thay vì dồn hết vào chênh lệch bán lẻ quá thấp hoặc áp lực ôm hàng).</span>
          </div>
          <div class="legal-card">
            <strong>🆓 Khởi đầu ID 0 Đồng</strong>
            <span>Ai vào cũng mở ID 0đ, cứ mua tiêu dùng tích lũy cộng dồn — không ép mua ngay, không áp lực ôm hàng!</span>
          </div>
          <div class="legal-card">
            <strong>🔄 Quy Trình Sao Chép Chuẩn</strong>
            <span>Từ người chưa biết gì → có quy trình + sự kiện đào tạo → từng bước trở thành Thủ lĩnh & đổi tầng thu nhập.</span>
          </div>
        </div>
      </section>
    `;
  }

  function renderChapter2Comparison() {
    return `
      <section id="so-sanh" class="lk-section">
        <div class="sec-kicker">Trọng tâm dễ hiểu nhất cho người mới & người từng làm MLM</div>
        <h2 class="sec-title">⚖️ So Sánh Cơ Chế: Hệ Mặt Trời (HBL / Amway) vs Liên Kết Nhiệm Màu (Vinalink)</h2>
        <p class="sec-desc">
          Mỗi công ty có một thế mạnh riêng: <strong>giỏi bán lẻ</strong> thì có thể chọn công ty thiên về bán sản phẩm; nhưng nếu bạn muốn <strong>xây dựng hệ thống thực sự, tầng đáy làm có tiền liền và tuyến trên – tuyến dưới hợp lực</strong>, hãy nhìn thẳng vào sự khác biệt cấu trúc giữa 2 sơ đồ dưới đây!
        </p>

        <div class="compare-grid">
          <!-- LEFT: SUN / UNILEVEL MODEL (HBL / Amway) -->
          <div class="model-card sun">
            <div class="model-head">
              <div>
                <div style="font-size:11.5px;font-weight:800;color:var(--sun-accent);text-transform:uppercase">Cơ chế phổ biến ở HBL, Amway...</div>
                <h3>☀️ Sơ Đồ Hệ Mặt Trời (Đa Nhánh Ngang)</h3>
              </div>
              <span style="padding:4px 10px;border-radius:999px;background:#fff;border:1px solid var(--sun-border);font-size:11.5px;font-weight:800;color:var(--sun-accent)">Thiên về Bán lẻ</span>
            </div>

            <div class="diagram-stage">
              <svg viewBox="0 0 460 215" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ hệ mặt trời đa nhánh ngang">
                <!-- Spokes -->
                <line x1="230" y1="44" x2="55" y2="118" stroke="#fb923c" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="230" y1="44" x2="125" y2="118" stroke="#fb923c" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="230" y1="44" x2="195" y2="118" stroke="#fb923c" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="230" y1="44" x2="265" y2="118" stroke="#fb923c" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="230" y1="44" x2="335" y2="118" stroke="#fb923c" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="230" y1="44" x2="405" y2="118" stroke="#fb923c" stroke-width="2" stroke-dasharray="4 3"/>
                <!-- Root -->
                <rect x="172" y="14" width="116" height="36" rx="18" fill="#ea580c"/>
                <text x="230" y="36" text-anchor="middle" fill="#fff" font-size="13" font-weight="800" font-family="Be Vietnam Pro">BẠN (Tự kéo)</text>
                <!-- 6 horizontal branches -->
                <g font-family="Be Vietnam Pro" font-size="11" font-weight="700" text-anchor="middle">
                  <circle cx="55" cy="126" r="20" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
                  <text x="55" y="130" fill="#9a3412">F1-1</text>
                  <circle cx="125" cy="126" r="20" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
                  <text x="125" y="130" fill="#9a3412">F1-2</text>
                  <circle cx="195" cy="126" r="20" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
                  <text x="195" y="130" fill="#9a3412">F1-3</text>
                  <circle cx="265" cy="126" r="20" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
                  <text x="265" y="130" fill="#9a3412">F1-4</text>
                  <circle cx="335" cy="126" r="20" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
                  <text x="335" y="130" fill="#9a3412">F1-5</text>
                  <circle cx="405" cy="126" r="24" fill="#fee2e2" stroke="#be123c" stroke-width="1.5"/>
                  <text x="405" y="124" fill="#be123c" font-size="9.5">Đồng</text>
                  <text x="405" y="135" fill="#be123c" font-size="9.5">cấp</text>
                </g>
                <!-- Warning note -->
                <rect x="26" y="164" width="408" height="40" rx="10" fill="#fff1f2" stroke="#fecdd3"/>
                <text x="230" y="181" text-anchor="middle" fill="#be123c" font-size="11.5" font-weight="700" font-family="Be Vietnam Pro">⚠️ Tự mở nhiều nhánh ngang · Khó đặt người giúp nhau xuống sâu</text>
                <text x="230" y="196" text-anchor="middle" fill="#9f1239" font-size="11" font-family="Be Vietnam Pro">F1 giỏi ngang cấp dễ bị đồng cấp / áp lực doanh số chạy nhóm hàng tháng</text>
              </svg>
            </div>

            <ul class="model-points">
              <li><span>🔸</span><div><strong>Áp lực doanh số tháng cao:</strong> Phải mở nhiều nhánh ngang và giữ năng động/doanh số nhóm cao mỗi tháng để không rớt cấp hoặc mất % chênh lệch.</div></li>
              <li><span>🔸</span><div><strong>Dễ bị Đồng cấp (Tách nhánh):</strong> Khi tuyến dưới giỏi ngang cấp mình, chênh lệch % bị thu hẹp hoặc tách nhánh, phải cày thêm nhánh mới để bù.</div></li>
              <li><span>🔸</span><div><strong>Tầng đáy khó có tiền ngay:</strong> Nếu có 2 F1 mua 25 triệu ở HBL, người mới chủ yếu hưởng chiết khấu lẻ nhỏ — rất lâu mới nhìn thấy dòng tiền hệ thống.</div></li>
              <li><span>🔸</span><div><strong>Thiên về bán hàng:</strong> Phù hợp người cực giỏi bán lẻ sản phẩm & chăm nhóm dinh dưỡng liên tục mỗi ngày.</div></li>
            </ul>
          </div>

          <!-- RIGHT: BINARY + SUN HYBRID (VINALINK) -->
          <div class="model-card vinalink">
            <div class="model-head">
              <div>
                <div style="font-size:11.5px;font-weight:800;color:#fde047;text-transform:uppercase">Vinalink Group · Liên Kết Nhiệm Màu</div>
                <h3>🌳 Nhị Phân Kết Hợp Mặt Trời (2 Nhánh Sâu)</h3>
              </div>
              <span style="padding:4px 10px;border-radius:999px;background:#fde047;font-size:11.5px;font-weight:800;color:#713f12">Tối ưu Xây Hệ Thống</span>
            </div>

            <div class="diagram-stage">
              <svg viewBox="0 0 460 215" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ nhị phân kết hợp mặt trời Vinalink">
                <!-- Tree lines -->
                <path d="M230 48 L125 84 M230 48 L335 84" stroke="#0a7d48" stroke-width="2.5"/>
                <path d="M125 112 L75 142 M125 112 L175 142" stroke="#0284c7" stroke-width="2"/>
                <path d="M335 112 L285 142 M335 112 L385 142" stroke="#7c3aed" stroke-width="2"/>
                <!-- Root -->
                <rect x="166" y="12" width="128" height="36" rx="18" fill="#0a7d48"/>
                <text x="230" y="34" text-anchor="middle" fill="#fde047" font-size="13" font-weight="800" font-family="Be Vietnam Pro">BẠN (NPP VÀNG)</text>
                <!-- Level 1 Left & Right -->
                <rect x="65" y="80" width="120" height="32" rx="10" fill="#fef9c3" stroke="#eab308" stroke-width="1.8"/>
                <text x="125" y="100" text-anchor="middle" fill="#713f12" font-size="11.5" font-weight="800" font-family="Be Vietnam Pro">🥇 F1 Trái (Vàng)</text>
                <rect x="275" y="80" width="120" height="32" rx="10" fill="#fef9c3" stroke="#eab308" stroke-width="1.8"/>
                <text x="335" y="100" text-anchor="middle" fill="#713f12" font-size="11.5" font-weight="800" font-family="Be Vietnam Pro">🥇 F1 Phải (Vàng)</text>
                <!-- Level 2 -->
                <g font-family="Be Vietnam Pro" font-size="10" font-weight="700" text-anchor="middle">
                  <rect x="24" y="138" width="96" height="24" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
                  <text x="72" y="154" fill="#0369a1">F2 · Hỗ trợ sâu</text>
                  <rect x="128" y="138" width="96" height="24" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
                  <text x="176" y="154" fill="#0369a1">F2 · Cộng dồn</text>
                  <rect x="236" y="138" width="96" height="24" rx="8" fill="#f3e8ff" stroke="#7c3aed"/>
                  <text x="284" y="154" fill="#6d28d9">F2 · Hợp lực</text>
                  <rect x="340" y="138" width="96" height="24" rx="8" fill="#f3e8ff" stroke="#7c3aed"/>
                  <text x="388" y="154" fill="#6d28d9">F2 · Vô hạn tầng</text>
                </g>
                <!-- Highlight note -->
                <rect x="16" y="172" width="428" height="34" rx="10" fill="#e8f7ef" stroke="#9be0bd"/>
                <text x="230" y="193" text-anchor="middle" fill="#065f37" font-size="10.8" font-weight="800" font-family="Be Vietnam Pro">✅ Chỉ xây 2 nhánh · Điểm cộng dồn · Tuyến trên đặt người hỗ trợ xuống sâu!</text>
              </svg>
            </div>

            <ul class="model-points">
              <li><span>✅</span><div><strong>Chỉ tập trung 2 nhánh (Trái – Phải):</strong> Tuyến trên & cả đội nhóm cùng hợp lực đặt người xuống sâu (đào sâu cộng hưởng điểm cho toàn bộ tuyến trên).</div></li>
              <li><span>✅</span><div><strong>Tầng đáy làm là CÓ TIỀN LIỀN:</strong> Chưa cần hệ thống lớn — chỉ cần 2 F1 lên Vàng (1 Trái, 1 Phải) nhận ngay <strong>4.900.000đ</strong> tiền mặt chuyển khoản ngày 10!</div></li>
              <li><span>✅</span><div><strong>Tích lũy cộng dồn — Không áp lực, Không đồng cấp:</strong> Vào ID 0đ, tích lũy dần lên Đồng → Bạc → Vàng (1–3 tháng). Điểm dư kết chuyển bảo lưu, danh hiệu cộng dồn không reset!</div></li>
              <li><span>✅</span><div><strong>Kết hợp Mặt Trời (Cộng hưởng 5 tầng):</strong> Tuyến dưới càng giỏi càng tốt — từ Director trở lên hưởng thêm <strong>10% F1–F2 + 5% F3–F5</strong> hoa hồng nhóm của trực hệ!</div></li>
            </ul>
          </div>
        </div>

        <!-- Detailed Criteria Comparison Table -->
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th style="width:22%">Tiêu chí so sánh</th>
                <th style="width:36%">☀️ Hệ Mặt Trời (như HBL, Amway)</th>
                <th class="col-vnl" style="width:42%">🌳 Vinalink (Nhị phân kết hợp Mặt trời)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Số nhánh phải xây</strong></td>
                <td>Nhiều nhánh ngang (5–10+ nhánh) tự gánh áp lực cân bằng.</td>
                <td class="col-vnl"><strong>Chỉ 2 nhánh Trái & Phải</strong> — cực dễ tập trung & dễ sao chép cho người mới.</td>
              </tr>
              <tr>
                <td><strong>Đầu vào & Tích lũy cấp bậc</strong></td>
                <td>Thường tính doanh số theo từng tháng, áp lực duy trì % chiết khấu.</td>
                <td class="col-vnl"><strong>ID 0 đồng</strong> · Mua tiêu dùng tích lũy cộng dồn lên <strong>Đồng (2k) → Bạc (4k) → Vàng (10k CV)</strong> trong 1–3 tháng, giữ cấp bậc trọn đời!</td>
              </tr>
              <tr>
                <td><strong>Thu nhập người mới (2 F1 × ~25tr)</strong></td>
                <td>Chủ yếu chênh lệch bán lẻ / tích điểm nhỏ, chưa rõ thu nhập hệ thống.</td>
                <td class="col-vnl"><strong>Nhận ngay 4.900.000đ</strong> (2tr + 2tr Bảo trợ + 900k cân nhánh) — <em>tầng đáy cũng có tiền liền!</em></td>
              </tr>
              <tr>
                <td><strong>Vấn đề Đồng cấp / Tách nhánh</strong></td>
                <td>F1 giỏi ngang cấp dễ bị đồng cấp, giảm % chênh lệch trực tiếp.</td>
                <td class="col-vnl"><strong>KHÔNG đồng cấp!</strong> F1 càng giỏi, điểm nhánh càng lớn + mở khóa thêm Hoa hồng Cộng hưởng 10% F1–F2, 5% F3–F5.</td>
              </tr>
              <tr>
                <td><strong>Sự hỗ trợ của đồng đội</strong></td>
                <td>Mạnh ai nấy chạy nhánh ngang của mình, khó thả người xuống hỗ trợ sâu.</td>
                <td class="col-vnl"><strong>Hợp lực cực mạnh:</strong> 7 người có thể cùng giúp 1 người gắn F1 xuống nhánh — <em>1 anh hùng phía dưới kéo cả nhánh phía trên tỉnh dậy!</em></td>
              </tr>
              <tr>
                <td><strong>Thế mạnh phù hợp ai?</strong></td>
                <td>Người thích chuyên sâu bán lẻ sản phẩm & mở điểm dinh dưỡng hàng ngày.</td>
                <td class="col-vnl"><strong>Người muốn xây hệ thống nhân bản thủ lĩnh</strong>, có dòng tiền lặp lại & tự do thời gian bền vững.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout-quote">
          <div style="font-size:24px">💡</div>
          <div>
            <strong>Câu hỏi thức tỉnh của Anh Khoa:</strong> <em>"Nếu chỉ cần lan tỏa sản phẩm tốt mà ai cũng thành công, thì rất nhiều người ngoài kia đã giàu rồi! Kinh doanh hệ thống thực thụ là <strong>đào tạo ra thủ lĩnh bằng quy trình sao chép</strong>, không phải biến bạn thành người đi bán lẻ suốt đời."</em>
          </div>
        </div>
      </section>
    `;
  }

  function renderChapter3InstantMoney() {
    const calc = calcInstantBonus(state.f1GoldCount);
    return `
      <section id="co-che" class="lk-section">
        <div class="sec-kicker">Minh chứng thực tế: Chưa có hệ thống lớn đã có tiền ngay!</div>
        <h2 class="sec-title">💰 Cơ Chế "Tầng Đáy Có Tiền Liền": Tuyển 2 Mã Vàng → Nhận Ngay 4.9 Triệu</h2>
        <p class="sec-desc">
          Nhiều người ngại làm hệ thống vì sợ phải chờ 1–2 năm mới thấy tiền. Ở Vinalink, chỉ cần bạn hoàn thành tích lũy <strong>NPP Vàng</strong> (trong 1–3 tháng) và đồng hành cùng <strong>2 F1 đầu tiên lên Vàng</strong> (1 Trái, 1 Phải), dòng tiền chạy về ngay lập tức:
        </p>

        <div class="instant-grid">
          <div class="card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <strong style="font-size:15.5px">🧮 Thử bấm số F1 lên Mã Vàng của bạn:</strong>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                ${[2, 4, 6, 8]
                  .map(
                    (n) => `
                    <button type="button" class="lk-btn ${state.f1GoldCount === n ? "lk-btn-primary" : ""}" style="padding:5px 11px;font-size:12.5px" data-f1-gold="${n}">
                      ${n} F1 Vàng (${n / 2} Trái · ${n / 2} Phải)
                    </button>
                  `
                  )
                  .join("")}
              </div>
            </div>

            <div class="formula-box">
              <div class="formula-row">
                <div>
                  <strong>1. Hoa hồng Bảo trợ trực tiếp (Direct Bonus)</strong>
                  <div style="font-size:12px;color:var(--text-muted)">Cứ 1.000 CV F1 → 250k · 10.000 CV (1 Vàng) → <strong>2.000.000đ/F1</strong> × ${state.f1GoldCount} F1</div>
                </div>
                <strong class="mono" style="color:var(--primary);font-size:16px">+${fmtVnd(calc.direct)}</strong>
              </div>

              <div class="formula-row">
                <div>
                  <strong>2. Hoa hồng Cân nhánh (Team Bonus)</strong>
                  <div style="font-size:12px;color:var(--text-muted)">
                    Trái ${fmt(calc.leftG * 10000)} CV · Phải ${fmt(calc.rightG * 10000)} CV → <strong>${calc.cycles} chu kỳ</strong> (mỗi 3.000 CV = 300k; dư ${fmt(calc.carryWeak)} CV bảo lưu!)
                  </div>
                </div>
                <strong class="mono" style="color:var(--blue);font-size:16px">+${fmtVnd(calc.team)}</strong>
              </div>

              ${
                calc.qualify > 0
                  ? `<div class="formula-row" style="background:var(--gold-soft);border-color:var(--gold-border)">
                      <div>
                        <strong>3. 🎁 Thưởng Duy Trì Doanh Số (Qualify mốc 80.000 CV)</strong>
                        <div style="font-size:12px;color:#713f12">Chạm mốc Manager 80.000 CV nhánh yếu!</div>
                      </div>
                      <strong class="mono" style="color:var(--gold);font-size:16px">+${fmtVnd(calc.qualify)}</strong>
                    </div>`
                  : ""
              }

              <div class="formula-row total">
                <span>💸 TỔNG TIỀN HỆ THỐNG BẠN NHẬN NGAY (${state.f1GoldCount} F1 VÀNG):</span>
                <span class="mono" style="font-size:20px">${fmtVnd(calc.total)}</span>
              </div>
            </div>

            <div style="margin-top:12px;font-size:12.5px;color:var(--text-sec)">
              📌 <strong>Quy tắc đào sâu siêu dễ nhớ:</strong> Cứ bên Trái + bên Phải xuất hiện thêm <strong>1 cặp Vàng (10.000 CV – 10.000 CV)</strong> từ bất kỳ tầng sâu nào (F2, F3, F10...) = <strong>~900k – 1.000.000đ</strong> cân nhánh! Nếu hệ thống ra đều <strong>1 cặp Vàng/ngày → ~1 triệu/ngày</strong>; <strong>3 cặp Vàng/ngày → 3 triệu/ngày</strong>!
            </div>
          </div>

          <!-- Secret of Keeping Points & 1 Hero Wakes Up the Upline -->
          <div class="card hero-secret-box">
            <div style="font-size:12px;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:0.05em">🔑 Bí Mật Giữ Điểm & Đánh Thức Hệ Thống</div>
            <h3 style="margin:6px 0 10px;font-size:17px">1 "Anh Hùng" Ở Dưới Kéo Cả Nhánh Ở Trên!</h3>
            <div style="display:flex;flex-direction:column;gap:10px;font-size:13.5px;color:var(--text-sec)">
              <div style="padding:11px 13px;border-radius:10px;background:#fff;border:1px solid var(--border)">
                <strong>1. Bí mật Gói Đồng giữ điểm:</strong> Khi ở dưới sắp có <strong>1 Mã Vàng</strong>, người ở trên chỉ cần tiêu dùng cá nhân tích lũy lên <strong>Gói Đồng (2.000 CV)</strong> là được bảo lưu toàn bộ điểm nhánh đổ lên!
              </div>
              <div style="padding:11px 13px;border-radius:10px;background:#fff;border:1px solid var(--border)">
                <strong>2. Đánh thức người ngủ quên:</strong> Dù phía trên có vài người đang chậm (chưa làm mạnh), chỉ cần phía dưới xuất hiện <strong>1 người làm quyết liệt ("1 Anh Hùng")</strong>, điểm 10.000 → 50.000 CV dồn ngược lên khiến những người ở trên thấy ngay tài sản thật và quay lại làm việc!
              </div>
              <div style="padding:11px 13px;border-radius:10px;background:#fff;border:1px solid var(--border)">
                <strong>3. Công bằng tuyệt đối theo cân nhánh:</strong> Người vào sau nếu cân 2 nhánh tốt hơn (như câu chuyện <em>Chị Phương thu nhập cao hơn Thảo Luy</em>) thì thu nhập vẫn vượt người vào trước — không bao giờ có chuyện "vào trước hưởng hết"!
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderChapter4Multiplication() {
    const lv = state.multLevel;
    const rows = [];
    let cumulative = 0;
    for (let i = 1; i <= 12; i++) {
      const count = Math.pow(2, i);
      cumulative += count;
      rows.push({ level: i, count, cumulative });
    }
    const cur = rows[lv - 1];
    const perBranch = Math.floor(cur.cumulative / 2);
    const cvPerBranch = perBranch * 10000;

    let rankReached = "Khởi động · Đang tích điểm";
    if (cvPerBranch >= 22000000) rankReached = "👑 AMBASSADOR (22.000.000+ CV/nhánh)!";
    else if (cvPerBranch >= 4400000) rankReached = "💎 DIAMOND (4.400.000+ CV/nhánh)";
    else if (cvPerBranch >= 550000) rankReached = "🌟 DIRECTOR (550.000+ CV/nhánh)";
    else if (cvPerBranch >= 240000) rankReached = "🥈 SENIOR MANAGER (240.000+ CV/nhánh)";
    else if (cvPerBranch >= 80000) rankReached = "🏆 MANAGER (80.000+ CV/nhánh)";

    return `
      <section id="phep-nhan" class="lk-section">
        <div class="sec-kicker">Tuyển người như hơi thở · Mỗi tháng 1 người × 12 tháng = Lên vị trí cao nhất!</div>
        <h2 class="sec-title">🚀 Phép Nhân 12 Tháng: Mỗi Tháng Tuyển 1 Người & Dạy Tuyến Dưới Làm Y Hệt</h2>
        <p class="sec-desc">
          <strong>Bí quyết cực đơn giản ai cũng làm được:</strong> Mỗi tháng bạn chỉ cần <strong>tuyển đúng 1 người làm việc nghiêm túc</strong>, rồi chỉ cho tuyến dưới <strong>tuyển đúng 1 người giống mình</strong>. Duy trì đều đặn như hơi thở — sau đúng <strong>12 tháng</strong>, cấp số nhân sẽ đưa bạn chạm tới <strong>vị trí cao nhất (👑 Ambassador)</strong>!
        </p>

        <div class="callout-quote" style="margin-top:12px;margin-bottom:4px">
          <div style="font-size:24px">🫁</div>
          <div>
            <strong>Khẩu quyết hành động Team Anh Khoa:</strong> <em>"<strong>Tuyển người như hơi thở</strong> — tập trung luyện sắc bén nhất 1 kỹ năng: <strong>MỜI NGƯỜI ĐẾN NGỒI NGHE</strong> (Zoom / cà phê / sự kiện). Mỗi tháng ra 1 người và sao chép y hệt xuống tuyến dưới → <strong>12 tháng lên vị trí cao nhất!</strong>"</em>
          </div>
        </div>

        <div class="mult-grid">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <strong>Kéo xem hành trình 12 tháng sao chép (Tháng 1 → Tháng 12):</strong>
              <span class="mono" style="font-size:18px;font-weight:800;color:var(--primary)">Tháng ${lv}</span>
            </div>
            <input type="range" class="mult-slider" id="mult-slider" min="1" max="12" step="1" value="${lv}" />
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:4px">
              <span>Tháng 1 (2 người)</span>
              <span>Tháng 4 (Manager)</span>
              <span>Tháng 7 (Director)</span>
              <span>Tháng 12 (Ambassador)</span>
            </div>

            <div class="mult-stats">
              <div class="mult-stat">
                <div class="mult-stat-label">NGƯỜI MỚI RIÊNG THÁNG ${lv}</div>
                <div class="mult-stat-val">${fmt(cur.count)} người</div>
              </div>
              <div class="mult-stat">
                <div class="mult-stat-label">TỔNG ĐỘI NHÓM SAU ${lv} THÁNG</div>
                <div class="mult-stat-val" style="color:var(--gold)">${fmt(cur.cumulative)} người</div>
              </div>
              <div class="mult-stat">
                <div class="mult-stat-label">MỖI NHÁNH (TRÁI / PHẢI)</div>
                <div class="mult-stat-val">${fmt(perBranch)} mã</div>
              </div>
              <div class="mult-stat">
                <div class="mult-stat-label">NẾU TẤT CẢ LÊN VÀNG (10k CV)</div>
                <div class="mult-stat-val" style="font-size:17px">${fmt(cvPerBranch)} CV</div>
              </div>
            </div>

            <div style="margin-top:14px;padding:12px 14px;border-radius:11px;background:var(--gold-soft);border:1px solid var(--gold-border);font-size:13px;color:#713f12">
              <strong>Danh hiệu tương ứng ở Tháng ${lv}:</strong> ${rankReached}
            </div>

            <div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap">
              <button class="lk-btn" style="padding:5px 10px;font-size:12px" data-mult-set="1">Tháng 1 (2 người)</button>
              <button class="lk-btn lk-btn-soft" style="padding:5px 10px;font-size:12px" data-mult-set="4">Tháng 4 (Manager)</button>
              <button class="lk-btn lk-btn-soft" style="padding:5px 10px;font-size:12px" data-mult-set="7">Tháng 7 (Director)</button>
              <button class="lk-btn lk-btn-gold" style="padding:5px 10px;font-size:12px" data-mult-set="12">👑 Tháng 12 (8.190 người · Ambassador)</button>
            </div>
          </div>

          <div class="card">
            <div style="font-weight:800;font-size:14.5px;margin-bottom:10px">📈 Biểu đồ 12 tháng: Mỗi tháng tuyển 1 người & dạy tuyến dưới làm giống mình</div>
            <div class="level-bars">
              ${rows
                .map((r) => {
                  const pct = Math.max(4, Math.round((Math.log2(r.cumulative + 1) / Math.log2(8191)) * 100));
                  const isActive = r.level === lv;
                  const isMilestone = r.level === 4 || r.level === 7 || r.level === 12;
                  return `
                    <div class="level-row" style="cursor:pointer;padding:3px 6px;border-radius:8px;background:${isActive ? "var(--primary-soft)" : "transparent"}" data-mult-set="${r.level}">
                      <strong style="color:${isActive ? "var(--primary-dark)" : "var(--text-sec)"}">Tháng ${r.level}</strong>
                      <div class="level-track">
                        <div class="level-fill ${isMilestone ? "gold" : ""}" style="width:${pct}%"></div>
                      </div>
                      <span class="mono" style="text-align:right;font-weight:${isActive ? "800" : "600"}">${fmt(r.cumulative)} người</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
            <div style="margin-top:10px;font-size:12px;color:var(--text-muted)">
              * Chỉ cần duy trì kỷ luật <strong>mỗi tháng 1 người + dạy tuyến dưới tuyển 1 người giống mình</strong>, sau 12 tháng toàn đội đạt tới <strong>8.190 người</strong> (4.095 mã/nhánh) — vượt xa chuẩn <strong>👑 Ambassador (22.000.000 CV/nhánh)</strong> và ở Vinalink <strong>KHÔNG GIỚI HẠN số lượng Ambassador</strong>!
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderChapter5CashflowLadder() {
    return `
      <section id="dong-tien" class="lk-section">
        <div class="sec-kicker">Dòng tiền lặp đi lặp lại · Đầu tháng hệ thống tự tái tiêu dùng là có tiền</div>
        <h2 class="sec-title">🪜 Lộ Trình 4 Nấc Thang Thu Nhập & Tự Do Dòng Tiền</h2>
        <p class="sec-desc">
          Khi hệ thống đủ lớn (có các thủ lĩnh thực sự làm việc như nhánh Jenny), cứ đầu tháng mọi người tự mua sản phẩm bảo vệ sức khỏe dùng cho gia đình (tái tiêu dùng) là dòng tiền tự động chảy về!
        </p>

        <div class="ladder-grid">
          <div class="ladder-card">
            <div class="ladder-rank">Mốc 1 · Khởi động</div>
            <div class="ladder-money">4.9 – 10 triệu</div>
            <div class="ladder-req">2 → 8 Vàng/nhánh</div>
            <div class="ladder-desc">
              Vào ID 0đ → mua tiêu dùng cho bản thân (~25tr trong 1–3 tháng lên <strong>Vàng</strong>: vừa khỏe vừa mở khóa quyền lợi). Tuyển 2 Vàng có ngay <strong>4.9tr</strong>; đều 8 Vàng/nhánh mỗi tháng thu về ~<strong>10tr/tháng</strong>.
            </div>
          </div>

          <div class="ladder-card highlight">
            <div class="ladder-rank">Mốc 2 · Manager (Mục tiêu T05/27)</div>
            <div class="ladder-money">~21.7 triệu+</div>
            <div class="ladder-req">8 Vàng nhánh yếu (80k CV)</div>
            <div class="ladder-desc">
              Tích lũy đủ 80.000 CV nhánh yếu (không reset). Nhận thưởng duy trì DS <strong>10 triệu</strong> + cân nhánh + bảo trợ. Duy trì hệ thống nhẹ nhàng bằng tiêu dùng cá nhân/KHTT mỗi tháng!
            </div>
          </div>

          <div class="ladder-card">
            <div class="ladder-rank">Mốc 3 · Senior Manager</div>
            <div class="ladder-money">~40 triệu/tháng</div>
            <div class="ladder-req">24 Vàng nhánh yếu (240k CV)</div>
            <div class="ladder-desc">
              Cộng dồn tiếp lên 240.000 CV nhánh yếu → nhận thêm thưởng duy trì DS <strong>22 triệu</strong> + hoa hồng chu kỳ cân nhánh tăng vọt khi tầng F2–F3 nhân bản.
            </div>
          </div>

          <div class="ladder-card highlight">
            <div class="ladder-rank">Mốc 4 · Director → Ambassador</div>
            <div class="ladder-money">70tr → 1 Tỷ/tháng</div>
            <div class="ladder-req">55 Vàng/nhánh (550k CV) → 22M CV</div>
            <div class="ladder-desc">
              Làm mạnh 1 năm cán mốc <strong>Director (55 Vàng/nhánh)</strong>: thưởng Qualify <strong>38 triệu</strong> + mở khóa <strong>10% Cộng hưởng F1–F2</strong>, thu nhập tới <strong>70 triệu/tháng</strong> (max 3 triệu/ngày) và hướng tới hệ thống tự vận hành!
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderChapter6StrategyAndQA() {
    return `
      <section id="chien-luoc" class="lk-section">
        <div class="sec-kicker">Công thức thực chiến dễ sao chép của Team Anh Khoa</div>
        <h2 class="sec-title">🧭 4 Việc Cần Làm & Chiến Lược "Đồng Đội Hợp Lực"</h2>
        <p class="sec-desc">
          Không cần nói hay, không cần làm một mình. Mấu chốt là <strong>bán cho chính mình trước</strong> (dùng sản phẩm đều như ăn cơm mỗi ngày: 2 gói đạm, 4 gói dinh dưỡng, 4 viên Genecel để khỏe thực sự), rồi làm đều 4 bước sau:
        </p>

        <div class="steps-4">
          <div class="step-card">
            <div class="step-num">1</div>
            <strong>Tuyển người như hơi thở</strong>
            <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">Kết nối người quen & người lạ đều đặn mỗi ngày tự nhiên như hít thở (Zalo, Facebook, nhóm khởi nghiệp, thể thao, cà phê).</p>
          </div>
          <div class="step-card">
            <div class="step-num">2</div>
            <strong>Lọc đúng Chân dung F1</strong>
            <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">Ưu tiên người trẻ khỏe 20–45, tự học tốt, tư duy mở (WHY→HOW), yêu dòng tiền & tôn trọng đồng hành lâu dài.</p>
          </div>
          <div class="step-card">
            <div class="step-num">3</div>
            <strong>Luyện kỹ năng Mời đến Ngồi nghe</strong>
            <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">Không cần tự nói dài dòng — luyện sắc bén nhất 1 kỹ năng: <strong>mời người đến ngồi nghe chia sẻ dự án</strong> (cà phê/Zoom/sự kiện) cùng anh Khoa!</p>
          </div>
          <div class="step-card">
            <div class="step-num">4</div>
            <strong>Sao chép 1 người/tháng × 12 tháng</strong>
            <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">Mỗi tháng tuyển 1 người & chỉ tuyến dưới tuyển 1 người giống mình (đồng đội hợp lực đầu tháng) → <strong>12 tháng lên vị trí cao nhất!</strong></p>
          </div>
        </div>

        <!-- Video & Tài Liệu Cần Học Dự Án Này -->
        <div id="viec-can-hoc" style="margin-top:34px;scroll-margin-top:76px">
          <div class="sec-kicker">Tài liệu nền tảng bắt buộc cho mọi thành viên mới &amp; F1</div>
          <h2 class="sec-title">🎓 Việc Cần Học Dự Án Này (Video Hệ Thống EMC)</h2>
          <p class="sec-desc">
            Trước khi đi chia sẻ hay tuyển F1, hãy dành thời gian học kỹ trọn bộ 3 trụ cột nền tảng dưới đây (video hệ thống <strong>EMC · SUNHA SYSTEM</strong>, giáo trình <strong>The Secret — Cài đặt lại não bộ</strong> và <strong>Case Study lên Manager</strong>).
          </p>

          <div class="learn-hub-grid">
            <article class="learn-video-card">
              <div class="yt-player-wrap" id="emc-yt-player" data-yt-id="T02R4puzUk4" title="Bấm để xem video Phòng họp cá nhân của EMC">
                <img src="https://i.ytimg.com/vi/T02R4puzUk4/hqdefault.jpg" alt="Phòng họp cá nhân của EMC — SUNHA SYSTEM" loading="lazy" />
                <span class="yt-badge-top">🔥 Video học trọng tâm · SUNHA SYSTEM</span>
                <button type="button" class="yt-play-btn" aria-label="Phát video YouTube">▶</button>
              </div>
              <div class="learn-video-body">
                <div>
                  <div style="font-size:12px;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:0.03em">Bài học #1 · Video Đào Tạo Hệ Thống EMC</div>
                  <h3 style="margin:3px 0 4px;font-size:17px;font-weight:800;color:var(--text)">Phòng họp cá nhân của EMC (SUNHA SYSTEM)</h3>
                  <p style="margin:0;font-size:13.5px;color:var(--text-sec)">
                    Xem trọn vẹn video để nắm chắc tư duy xây hệ thống, cách vận hành dự án Liên Kết Nhiệm Màu và ghi lại <strong>3 ý tâm đắc nhất</strong> gửi anh Khoa trước buổi hẹn tiếp theo.
                  </p>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto">
                  <a class="lk-btn lk-btn-primary" href="https://www.youtube.com/watch?v=T02R4puzUk4" target="_blank" rel="noopener noreferrer">▶️ Mở trên YouTube</a>
                  <button type="button" class="lk-btn lk-btn-soft" data-copy-combo="emcVideo">🔗 Copy link học gửi F1</button>
                </div>
              </div>
            </article>

            <div class="learn-side-stack">
              <div class="learn-pillar-card" style="border-color:var(--gold-border);background:#fffef5">
                <div style="font-size:12px;font-weight:800;color:var(--gold)">BÀI HỌC #2 · TIỀM THỨC &amp; TƯ DUY</div>
                <strong style="font-size:15px">🧠 The Secret — Cài Đặt Lại Não Bộ &amp; 3 Thời Điểm Vàng</strong>
                <p style="margin:0;font-size:13px;color:var(--text-sec)">Nắm 6 quy luật tiềm thức, thử Mini-Game bộ lọc RAS (6 chữ F) và cài lịch nhắc khẩu lệnh sáng – trưa – tối về điện thoại.</p>
                <div style="margin-top:4px"><a class="lk-btn lk-btn-soft" href="cai-dat-nao-bo">Mở trang Cài đặt não bộ →</a></div>
              </div>

              <div class="learn-pillar-card">
                <div style="font-size:12px;font-weight:800;color:var(--primary)">BÀI HỌC #3 · CHÍNH SÁCH &amp; CON SỐ THỰC TẾ</div>
                <strong style="font-size:15px">🏆 Case Study Lên Chức Manager &amp; 22 Sản Phẩm Thật</strong>
                <p style="margin:0;font-size:13px;color:var(--text-sec)">Xem chi tiết điểm CV từng sản phẩm Vinalink, sơ đồ F1–F4 thực tế và mô phỏng thu nhập khi đạt mốc Manager.</p>
                <div style="margin-top:4px"><a class="lk-btn lk-btn-soft" href="manager">Mở Case Study Manager →</a></div>
              </div>

              <div class="learn-pillar-card" style="background:var(--primary-soft);border-color:var(--primary-border)">
                <strong style="font-size:13.5px;color:var(--primary-dark)">✅ Quy trình học để ra kết quả ngay:</strong>
                <div style="font-size:12.5px;color:var(--text-sec)">
                  1. Xem hết 2 video: <em>Phòng họp EMC</em> &amp; <em>WHY VINALINK (7 Lý do)</em>.<br />
                  2. Ghi 3 ý đắt giá nhất gửi cho anh Khoa.<br />
                  3. Vào link To-Do riêng của bạn để <strong>tick hoàn thành</strong> &amp; bắt đầu mời người đến ngồi nghe!
                </div>
              </div>
            </div>
          </div>

          <!-- Kiến thức chuyên sâu từ Video WHY VINALINK (30/12/2026 - Nguyễn Hoàng Thái) -->
          <div class="why7-box" id="why-vinalink-7">
            <div class="why7-top">
              <div class="yt-player-wrap" style="border-radius:14px;overflow:hidden;border:1.5px solid var(--gold-border)" data-yt-id="B6Il2fkpZpE" title="Bấm để xem video WHY VINALINK — GĐ Đào tạo Nguyễn Hoàng Thái (30/12/2026)">
                <img src="https://i.ytimg.com/vi/B6Il2fkpZpE/hqdefault.jpg" alt="WHY VINALINK 30/12/2026 — GĐ Đào tạo Nguyễn Hoàng Thái (SUNHA SYSTEM)" loading="lazy" />
                <span class="yt-badge-top">🌟 WHY VINALINK · 30/12/2026</span>
                <button type="button" class="yt-play-btn" aria-label="Phát video WHY VINALINK">▶</button>
              </div>
              <div>
                <div class="sec-kicker" style="margin-bottom:6px">Kiến thức cốt lõi dự án · GĐ Đào Tạo Nguyễn Hoàng Thái (SUNHA SYSTEM)</div>
                <h3 style="margin:0 0 6px;font-size:19px;font-weight:800;color:var(--text)">🌟 WHY VINALINK: 7 Lý Do Trọn Vẹn Chọn Vinalink Group</h3>
                <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-sec)">
                  Đúc kết từ buổi đào tạo đặc biệt 101 phút cuối năm <strong>30/12/2026</strong>: <strong>6 chữ WHY (70% nền tảng lựa chọn) + 1 chữ HOW (30% quyết định thành bại)</strong> để xây niềm tin thật <em>sâu và dày</em> khi bước vào năm 2027!
                </p>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <a class="lk-btn lk-btn-primary" href="https://www.youtube.com/watch?v=B6Il2fkpZpE" target="_blank" rel="noopener noreferrer">▶️ Xem trọn video trên YouTube</a>
                  <button type="button" class="lk-btn lk-btn-gold" data-copy-combo="whyVinalink7">📋 Copy tóm tắt 7 Lý Do gửi F1</button>
                </div>
              </div>
            </div>

            <div class="why7-apple-quote">
              <strong>🍎 Bài học mở đầu — “Quả Táo Bổ Ngang &amp; Ngôi Sao Bên Trong”:</strong> Quen bổ dọc quả táo cả đời ta sẽ chẳng bao giờ thấy ngôi sao ẩn bên trong — chỉ cần đổi góc nhìn <strong>bổ ngang quả táo</strong>, ngôi sao tuyệt đẹp đã có sẵn từ lâu liền hiện ra! <em>“Nỗ lực giúp ta tiến về phía trước, nhưng <strong>LỰA CHỌN</strong> mới quyết định ta đi về đâu. Chọn sai thì càng chăm chỉ, cái sai càng lớn lên — luôn nhớ thứ tự: <strong>ĐÚNG → ĐỦ → ĐỀU</strong>!”</em>
            </div>

            <div class="why7-grid">
              <article class="why7-card">
                <div class="why7-head">
                  <span class="why7-num">1</span>
                  <div class="why7-title">Đối tác &amp; Thuyền trưởng: Chủ tịch Nguyễn Xuân Hoàng</div>
                </div>
                <p style="margin:0"><strong>“Làm gì không quan trọng bằng LÀM VỚI AI!”</strong> Dược sĩ, nguyên Phó TGĐ Dược Nam Hà; năm <strong>2002</strong> dự đại hội tại Mỹ đã nhìn trước 20 năm khi VN chưa có 1 hộp TPCN nào: <em>thuốc tây chỉ cứu bệnh không chữa tận gốc, chỉ thảo dược tự nhiên mới chăm sóc sức khỏe từ gốc</em>. Sáng lập hệ sinh thái <strong>IMC</strong> (Nga Phụ Khang, Cốt Thoái Vương, Tràng Phục Linh, Hoàng Thống Phong...), đồng sáng lập Hiệp hội &amp; Viện Nghiên cứu TPCN Việt Nam. Người ký hợp đồng trực tiếp với bạn chính là một tỷ phú giàu tình yêu dải đất hình chữ S!</p>
              </article>

              <article class="why7-card">
                <div class="why7-head">
                  <span class="why7-num">2</span>
                  <div class="why7-title">Pháp lý &amp; Mô hình: Công ty 100% Việt Nam DUY NHẤT có giấy phép</div>
                </div>
                <p style="margin:0">Giữ vững giấy phép Direct Selling / MLM suốt <strong>20 năm</strong>, đạt chỉ số tín nhiệm rất cao của Bộ Công Thương (<em>“ở Việt Nam, hợp pháp là một loại đẳng cấp!”</em>). Minh chứng sống từ chị <strong>Nguyễn Hoàng Thái</strong> (3 đời giảng viên đại học, “tờ giấy trắng kinh doanh”, lương 700k → 3tr sau 10 năm đi dạy; sang MLM 7 năm đạt thu nhập hàng tỷ). Bí mật <strong>“Kết bè tạo phúc → Chia sẻ lộc tài”</strong>: kết nối con người để cùng hưởng lộc kinh doanh của nhau!</p>
              </article>

              <article class="why7-card">
                <div class="why7-head">
                  <span class="why7-num">3</span>
                  <div class="why7-title">Giá trị thương hiệu &amp; Đạo lý: “Mua hàng Việt Nam là yêu nước!”</div>
                </div>
                <p style="margin:0">Bài học Nhật Bản vực dậy sau Thế chiến II nhờ tinh thần <em>“Tiêu dùng hàng Nhật là yêu nước Nhật”</em>. Hàng trăm chiếc cúp giải thưởng 20 năm của Vinalink chỉ là biểu hiện bên ngoài của <strong>chiếc cúp thật đặt trong trái tim người tiêu dùng</strong>. Thời đại mới thể hiện lòng yêu nước bằng việc ủng hộ doanh nghiệp Việt đưa tinh hoa thảo dược Việt ra thế giới!</p>
              </article>

              <article class="why7-card">
                <div class="why7-head">
                  <span class="why7-num">4</span>
                  <div class="why7-title">Hệ sinh thái khép kín → 5 đối tượng người Việt cùng hưởng lợi</div>
                </div>
                <p style="margin:0">Khép kín từ <strong>Vùng nguyên liệu Việt → Viện Nghiên cứu → Nhà máy → Hệ thống Vinalink</strong> (không đứt gãy ngay cả thời Covid, ổn định giá gần 20 năm). Mỗi hộp sản phẩm bán ra tạo thu nhập cho đủ <strong>5 đối tượng người Việt</strong> (khác hẳn bán hàng thuê cho công ty ngoại):</p>
                <div class="why7-pills">
                  <span class="why7-pill">1. Nông dân trồng thảo dược</span>
                  <span class="why7-pill">2. Nhà khoa học Viện NC</span>
                  <span class="why7-pill">3. Công nhân nhà máy</span>
                  <span class="why7-pill">4. ~200 nhân sự trụ sở</span>
                  <span class="why7-pill">5. NPP &amp; Người tiêu dùng</span>
                </div>
              </article>

              <article class="why7-card">
                <div class="why7-head">
                  <span class="why7-num">5</span>
                  <div class="why7-title">Hệ thống sản phẩm độc bản — 4 Trụ Cột Sức Khỏe</div>
                </div>
                <p style="margin:0"><em>“Sức khỏe là tài sản của cả gia đình, nhiều thế hệ &amp; quốc gia; ta chỉ chết khi hệ miễn dịch suy kiệt!”</em> Mọi sản phẩm Vinalink đều tích hợp <strong>Delta-Immune</strong> độc quyền (do <strong>TS. sinh học Hoàng Xuân Ba</strong> cống hiến kết hợp thảo dược Việt) hướng tới trọn bộ 4 trụ cột:</p>
                <div class="why7-pills">
                  <span class="why7-pill">🛡️ 1. Hệ Miễn Dịch (Delta-Immune · Genecel)</span>
                  <span class="why7-pill">💪 2. Giữ Cơ bằng Đạm sạch (TopaPro)</span>
                  <span class="why7-pill">🌿 3. Thải độc tuần hoàn (Green Quantum)</span>
                  <span class="why7-pill">⚡ 4. Năng lượng não (CapheLink)</span>
                </div>
              </article>

              <article class="why7-card">
                <div class="why7-head">
                  <span class="why7-num">6</span>
                  <div class="why7-title">Chính sách trả thưởng văn minh (“Văn minh = Phù hợp người Việt!”)</div>
                </div>
                <p style="margin:0"><em>“Sản phẩm tạo sức khỏe — <strong>Chính sách tạo hành vi</strong>, hành vi tạo thói quen, thói quen quyết định cuộc đời!”</em> Không tạo áp lực ép doanh số kiểu Mỹ khiến nhà đầy hàng không có tiền. Vinalink có <strong>mức năng động thấp nhất Việt Nam</strong>, tách 2 sơ đồ bán hàng &amp; hệ thống, <strong>cộng dồn tích lũy vĩnh viễn không reset</strong>, lên danh hiệu không bị tụt, nén đời nén tầng vô tận. <em>“Ở Vinalink mà còn không làm được hệ thống thì đừng sang nơi nào khác!”</em></p>
              </article>

              <article class="why7-card full">
                <div class="why7-head">
                  <span class="why7-num">7</span>
                  <div class="why7-title">Lý do #7 (Chữ HOW — 30% Quyết Định Thành Bại): Hệ Thống Giáo Dục, Đào Tạo &amp; Sự Kiện Đẳng Cấp</div>
                </div>
                <p style="margin:0">
                  6 lý do trên là <strong>WHY (70% — bối cảnh giống nhau cho tất cả mọi người)</strong>. Lý do #7 giải đáp câu hỏi <em>“Tôi có làm được không?”</em> nhờ dàn lãnh đạo tổng cộng <strong>gần 500 năm tuổi nghề</strong> (Chủ tịch Hoàng, GĐ Đào tạo Nguyễn Hoàng Thái, Blue Diamond Nguyễn Thị Bích Hằng, Vũ Quang Huân, Vũ Trọng Kiên, Jenny, hệ thống EMC / SUNHA...) cầm tay chỉ việc từ con số 0! Thu nhập 10–15 triệu, 100 triệu hay 1 tỷ/tháng đều khả thi — khác nhau nằm ở chữ <strong>HOW</strong> (vào Zoom đúng giờ, học thật, hành động thật).<br />
                  <span style="color:#fde047;font-weight:700">✨ 3 điều tâm đắc mang vào năm 2027:</span> Xây dựng tập thể giá trị · Tạo môi trường xứng đáng để người khác muốn tìm hiểu · Đóng góp mảnh ghép tỏa sáng của chính mình vào bức tranh Vinalink!
                </p>
              </article>
            </div>
          </div>
        </div>

        <!-- F1 Ideal Portrait & 8-Criteria Recruitment Filter -->
        <div id="chan-dung-f1" style="margin-top:34px;scroll-margin-top:76px">
          <div class="sec-kicker">Chiến lược lọc & tuyển đúng người · Đỡ mất thời gian cho cả hai bên!</div>
          <h2 class="sec-title">🎯 Chân Dung F1 Lý Tưởng — "Bạn Có Phải Là F1 Của Tôi?"</h2>
          <p class="sec-desc">
            Trong xây dựng hệ thống, <strong>chọn đúng người quan trọng hơn cố thuyết phục mọi người</strong>. Anh Khoa & đội ngũ ưu tiên tìm đồng đội khớp bộ <strong>8 tiêu chí Chân dung F1</strong> (đặc biệt là <strong>4 ưu tiên hàng đầu #1 → #4</strong>). Bấm tick bên dưới để tự chấm điểm hoặc sàng lọc ứng viên mới!
          </p>

          ${(() => {
            const totalChecked = F1_CRITERIA.filter((c) => state.checkedCriteria[c.num]).length;
            const top4Checked = [1, 2, 3, 4].filter((n) => state.checkedCriteria[n]).length;
            let verdict = "🌱 Chưa đủ độ khớp — cứ kết bạn làm ấm & gieo hạt trước!";
            if (totalChecked >= 6 && top4Checked >= 3) {
              verdict = "🔥 ĐÚNG CHÂN DUNG F1 ĐẠI BÀNG — Ưu tiên hẹn gặp 1–1 & đồng hành ngay!";
            } else if (totalChecked >= 4) {
              verdict = "✅ Ứng viên tiềm năng tốt — Mời trải nghiệm sản phẩm & tìm hiểu dự án!";
            }
            return `
              <div class="portrait-layout">
                <div class="portrait-poster-card">
                  <a href="assets/chan-dung-f1.jpg" target="_blank" rel="noopener noreferrer" title="Bấm xem ảnh kích thước lớn">
                    <img src="assets/chan-dung-f1.jpg" alt="Poster Chân dung F1 của tôi - 8 tiêu chí tuyển dụng Team Anh Khoa" loading="lazy" />
                  </a>
                  <div class="portrait-poster-foot">
                    <span style="font-size:12px;font-weight:700;color:var(--text-sec)">📌 Poster tuyển F1 Team Anh Khoa</span>
                    <div style="display:flex;gap:6px">
                      <a class="lk-btn lk-btn-soft" style="padding:5px 10px;font-size:12px" href="assets/chan-dung-f1.jpg" download="Chan_Dung_F1_Team_Khoa.jpg">⬇️ Tải ảnh</a>
                      <button type="button" class="lk-btn lk-btn-primary" style="padding:5px 10px;font-size:12px" data-copy-combo="recruit">📋 Copy bài tuyển F1</button>
                    </div>
                  </div>
                </div>

                <div>
                  <div class="score-banner">
                    <div>
                      <div style="font-size:11.5px;font-weight:800;color:var(--gold);text-transform:uppercase">CHẤM ĐIỂM ĐỘ KHỚP CHÂN DUNG F1</div>
                      <div style="font-size:14.5px;font-weight:800;color:#713f12;margin-top:2px">${verdict}</div>
                    </div>
                    <div style="text-align:right">
                      <div class="mono" style="font-size:22px;font-weight:800;color:var(--primary-dark)">${totalChecked}/8 tiêu chí</div>
                      <div style="font-size:11.5px;font-weight:700;color:var(--text-sec)">Top 4 ưu tiên: <strong>${top4Checked}/4</strong></div>
                    </div>
                  </div>

                  <div class="criteria-list">
                    ${F1_CRITERIA.map((c) => {
                      const isOn = Boolean(state.checkedCriteria[c.num]);
                      return `
                        <button type="button" class="criteria-card ${isOn ? "checked" : ""}" data-toggle-criteria="${c.num}">
                          <div class="criteria-head">
                            <div style="display:flex;align-items:center;gap:8px">
                              <span class="criteria-num" style="background:${c.color}">${c.num}</span>
                              <div>
                                <div style="font-weight:800;font-size:13px;color:var(--text);line-height:1.3">${c.title}</div>
                                ${c.priority ? `<span style="font-size:10.5px;font-weight:800;color:${c.color}">★ ${c.priority}</span>` : ""}
                              </div>
                            </div>
                            <span class="criteria-check">${isOn ? "✓" : ""}</span>
                          </div>
                          <ul class="criteria-bullets">
                            ${c.bullets.map((b) => `<li>${b}</li>`).join("")}
                          </ul>
                        </button>
                      `;
                    }).join("")}
                  </div>
                </div>
              </div>
            `;
          })()}
        </div>

        <!-- Brain Mindset Installer (Cài Đặt Não Bộ — 3 Thời Điểm Vàng) -->
        <div id="nao-bo" style="margin-top:34px;scroll-margin-top:76px">
          <div class="sec-kicker">Sức mạnh tiềm thức · Lặp lại đều đặn 3 thời điểm vàng mỗi ngày</div>
          <h2 class="sec-title">🧠 Cài Đặt Não Bộ & Khẩu Lệnh Mục Tiêu Hằng Ngày</h2>
          <p class="sec-desc">
            Tiềm thức tiếp nhận mạnh nhất ở <strong>3 thời điểm vàng</strong>: vừa thức dậy buổi sáng, sau bữa ăn trưa, và ngay trước khi nhắm mắt đi ngủ. Đọc to khẩu lệnh rõ ràng bằng cảm xúc hạnh phúc như đã đạt được — và bấm tick đủ 3/3 mỗi ngày!
          </p>

          ${(() => {
            const b = state.brain;
            const doneCount = BRAIN_SLOTS.filter((s) => b.checks[s.key]).length;
            return `
              <div class="brain-card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                  <div style="font-size:12px;font-weight:800;color:#fde047;letter-spacing:0.06em;text-transform:uppercase">
                    ✨ KHẨU LỆNH CÀI ĐẶT TIỀM THỨC HÔM NAY (${doneCount}/3 THỜI ĐIỂM VÀNG)
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                    ${b.streak > 0 ? `<span style="padding:3px 10px;border-radius:999px;background:rgba(253,224,71,0.2);border:1px solid #fde047;color:#fde047;font-size:12px;font-weight:800">🔥 Chuỗi ${b.streak} ngày</span>` : ""}
                    <button type="button" class="lk-btn" style="padding:5px 10px;font-size:12px;background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.3);color:#fff" data-brain-action="toggle-edit">
                      ${state.editingMantra ? "✕ Đóng sửa" : "✏️ Sửa khẩu lệnh riêng"}
                    </button>
                  </div>
                </div>

                ${
                  state.editingMantra
                    ? `
                      <form id="brain-mantra-form" style="margin:12px 0 16px;display:flex;flex-direction:column;gap:8px">
                        <textarea name="mantra" rows="3" style="width:100%;padding:12px;border-radius:11px;border:1px solid #fde047;background:#fff;color:#15221b;font-family:inherit;font-size:14.5px;font-weight:600">${b.mantra}</textarea>
                        <div style="display:flex;gap:8px;flex-wrap:wrap">
                          <button type="submit" class="lk-btn lk-btn-gold">💾 Lưu khẩu lệnh</button>
                          <button type="button" class="lk-btn" data-brain-action="reset-default">↩️ Khôi phục mẫu Anh Khoa</button>
                        </div>
                      </form>
                    `
                    : `<blockquote class="brain-mantra">“${b.mantra}”</blockquote>`
                }

                <div class="brain-slots">
                  ${BRAIN_SLOTS.map((s) => {
                    const isDone = Boolean(b.checks[s.key]);
                    return `
                      <button type="button" class="brain-slot ${isDone ? "done" : ""}" data-brain-slot="${s.key}">
                        <div>
                          <div style="font-weight:800;font-size:14px">${s.icon} ${s.title}</div>
                          <div style="font-size:11.5px;color:rgba(255,255,255,0.82);margin-top:2px">${s.sub}</div>
                        </div>
                        <span class="brain-slot-check">${isDone ? "✓" : ""}</span>
                      </button>
                    `;
                  }).join("")}
                </div>

                <div class="brain-actions">
                  <div style="font-size:12.5px;color:rgba(255,255,255,0.88)">
                    ${doneCount === 3 ? "🎉 Xuất sắc! Hôm nay đã cài đặt não bộ trọn vẹn cả 3 thời điểm vàng!" : "👉 Bấm tick sau mỗi lần đọc to khẩu lệnh (tự reset mỗi ngày mới)."}
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button type="button" class="lk-btn" style="padding:6px 12px;font-size:12.5px;background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.3);color:#fff" data-brain-action="speak">🔊 Nghe đọc khẩu lệnh</button>
                    <button type="button" class="lk-btn lk-btn-gold" style="padding:6px 12px;font-size:12.5px" data-brain-action="download-ics">📅 Cài lịch nhắc 3 giờ vàng (.ics)</button>
                  </div>
                </div>
              </div>
            `;
          })()}
        </div>

        <!-- Nutrition Advisor Section (TopaPro · VHealth · Genecel Max) -->
        <div id="dinh-duong" style="margin-top:34px;scroll-margin-top:76px">
          <div class="sec-kicker">Tư vấn gói dinh dưỡng thực tế · Không phải ăn cho ngon, mà ăn cho khỏe!</div>
          <h2 class="sec-title">🥗 Bộ Gói Dinh Dưỡng Nền Tảng (Rụng Tóc · Thức Khuya · Thiếu Đạm)</h2>
          <p class="sec-desc">
            <strong>Protein (Đạm) là thành phần không thể thiếu của mọi tế bào</strong> — đa số bữa ăn hằng ngày của chúng ta đều thiếu đạm và vi chất. Kết hợp đúng bộ <strong>TopaPro + VHealth + Genecel® Max</strong> dùng đều mỗi ngày (như ăn cơm) giúp cơ thể khỏe từ gốc, hỗ trợ giảm rụng tóc & phục hồi cho người hay thức khuya!
          </p>

          <div class="nutri-grid">
            <div class="nutri-prod-card featured">
              <div class="nutri-img-row">
                <img src="assets/products/topapro.jpg" alt="Thực phẩm bổ sung TopaPro" loading="lazy" />
              </div>
              <div class="nutri-body">
                <span class="nutri-tag">⭐ Đạm Tế Bào · Chống Rụng Tóc</span>
                <h4 class="nutri-title">Thực Phẩm Bổ Sung TOPAPRO</h4>
                <p style="margin:0;font-size:13px;color:var(--text-sec)">
                  Bổ sung nguồn <strong>Đạm (Protein) thiết yếu</strong> cho mọi tế bào trong cơ thể. Đặc biệt phù hợp người hay <strong>rụng tóc</strong> (tóc cấu tạo từ protein keratin), người ăn uống thiếu đạm, mệt mỏi, cần phục hồi thể lực.
                </p>
                <div class="nutri-price-row">
                  <div>
                    <div>Giá lẻ: <strong class="mono">682.364đ</strong></div>
                    <div style="color:var(--primary);font-weight:800">Thành viên: <span class="mono">603.818đ</span></div>
                  </div>
                  <strong class="mono" style="color:var(--gold);font-size:14px">220 CV</strong>
                </div>
              </div>
            </div>

            <div class="nutri-prod-card featured">
              <div class="nutri-img-row">
                <img src="assets/products/vhealth-socola.jpg" alt="VHealth Hương Socola" loading="lazy" />
                <img src="assets/products/vhealth-traxanh.jpg" alt="VHealth Hương Trà Xanh" loading="lazy" />
              </div>
              <div class="nutri-body">
                <span class="nutri-tag">🍫🍵 Bữa Ăn Dinh Dưỡng Cân Bằng</span>
                <h4 class="nutri-title">Thực Phẩm Bổ Sung VHEALTH (Socola / Trà Xanh)</h4>
                <p style="margin:0;font-size:13px;color:var(--text-sec)">
                  Bữa ăn dinh dưỡng lành mạnh giàu vitamin, khoáng chất và chất xơ. Hỗ trợ kiểm soát cơn <strong>thèm đồ ngọt/tinh bột ở người thức khuya</strong>, hỗ trợ tiêu hóa, chuyển hóa & đào thải độc tố nhẹ nhàng.
                </p>
                <div class="nutri-price-row">
                  <div>
                    <div>Giá lẻ: <strong class="mono">652.909đ</strong></div>
                    <div style="color:var(--primary);font-weight:800">Thành viên: <span class="mono">567.491đ</span></div>
                  </div>
                  <strong class="mono" style="color:var(--gold);font-size:14px">207 CV</strong>
                </div>
              </div>
            </div>

            <div class="nutri-prod-card">
              <div class="nutri-img-row">
                <img src="assets/products/genecel-max.jpg" alt="TPBVSK Genecel Max" loading="lazy" />
              </div>
              <div class="nutri-body">
                <span class="nutri-tag">🛡️ Đề Kháng · Phục Hồi Thức Khuya</span>
                <h4 class="nutri-title">TPBVSK GENECEL® MAX</h4>
                <p style="margin:0;font-size:13px;color:var(--text-sec)">
                  Chứa <strong>DeltaImmune®</strong> hỗ trợ tăng cường sức đề kháng, chống oxy hóa và hạn chế lão hóa — cực kỳ cần thiết cho người thường xuyên <strong>thức khuya, stress, dễ ốm vặt & da xuống sắc</strong>.
                </p>
                <div class="nutri-price-row">
                  <div>
                    <div>Giá lẻ: <strong class="mono">520.363đ</strong></div>
                    <div style="color:var(--primary);font-weight:800">Thành viên: <span class="mono">464.400đ</span></div>
                  </div>
                  <strong class="mono" style="color:var(--gold);font-size:14px">170 CV</strong>
                </div>
              </div>
            </div>
          </div>

          <div class="combo-strip">
            <div class="combo-card">
              <span class="nutri-tag" style="background:var(--primary-soft);color:var(--primary-dark);border-color:var(--primary-border)">GÓI 1 · NGƯỜI HAY RỤNG TÓC & THIẾU ĐẠM</span>
              <h4>💇‍♀️ Combo Đạm & Dinh Dưỡng (TopaPro + VHealth)</h4>
              <div style="font-size:13px;color:var(--text-sec)">
                • 1 hộp <strong>TopaPro</strong> (bổ sung Protein nuôi tế bào & chân tóc)<br/>
                • 1 hộp <strong>VHealth</strong> (Socola hoặc Trà xanh — bổ sung vi chất nền tảng)<br/>
                • Gợi ý: Trải nghiệm đều đặn tối thiểu <strong>7–30 ngày liên tục</strong>.
              </div>
              <div style="font-size:12.5px;margin-top:auto;padding-top:8px;border-top:1px dashed var(--border)">
                Giá lẻ: <strong class="mono">1.335.273đ</strong> · Thành viên: <strong class="mono" style="color:var(--primary)">1.171.309đ</strong> · <strong class="mono" style="color:var(--gold)">427 CV</strong>
              </div>
              <button type="button" class="lk-btn lk-btn-soft" style="width:100%;font-size:12.5px" data-copy-combo="hair">💬 Copy mẫu tư vấn Rụng tóc gửi Zalo</button>
            </div>

            <div class="combo-card">
              <span class="nutri-tag">GÓI 2 · NGƯỜI THỨC KHUYA, STRESS & MIỄN DỊCH YẾU</span>
              <h4>🌙 Combo Phục Hồi Toàn Diện (TopaPro + VHealth + Genecel)</h4>
              <div style="font-size:13px;color:var(--text-sec)">
                • 1 <strong>TopaPro</strong> + 1 <strong>VHealth</strong> (ổn định năng lượng, đỡ thèm ăn khuya)<br/>
                • 1 <strong>Genecel® Max</strong> (bảo vệ miễn dịch & chống lão hóa da do cortisol)<br/>
                • Kết hợp uống đủ nước & ngủ sớm hơn 30–60 phút mỗi tối.
              </div>
              <div style="font-size:12.5px;margin-top:auto;padding-top:8px;border-top:1px dashed var(--border)">
                Giá lẻ: <strong class="mono">1.855.636đ</strong> · Thành viên: <strong class="mono" style="color:var(--primary)">1.635.709đ</strong> · <strong class="mono" style="color:var(--gold)">597 CV</strong>
              </div>
              <button type="button" class="lk-btn lk-btn-gold" style="width:100%;font-size:12.5px" data-copy-combo="sleep">💬 Copy mẫu tư vấn Thức khuya gửi Zalo</button>
            </div>

            <div class="combo-card">
              <span class="nutri-tag" style="background:var(--blue-soft);color:var(--blue);border-color:var(--blue-border)">GÓI 3 · CÔNG THỨC KHỎE CHỦ ĐỘNG MỖI NGÀY</span>
              <h4>💪 Lịch Dùng Chuẩn Team Anh Khoa ("Dùng Đều Như Cơm")</h4>
              <div style="font-size:13px;color:var(--text-sec)">
                • Mỗi ngày dùng đều: <strong>2 gói Đạm TopaPro + 4 gói VHealth + 4 viên Genecel® Max</strong> → khỏe toàn diện, khỏi suy nghĩ!<br/>
                • Bán cho chính mình trước để có năng lượng thật, làn da thật và câu chuyện trải nghiệm thật!
              </div>
              <div style="font-size:12.5px;margin-top:auto;padding-top:8px;border-top:1px dashed var(--border)">
                Tích lũy nhanh lên <strong>Đồng / Bạc / Vàng</strong> ngay từ chính nhu cầu khỏe của gia đình!
              </div>
              <button type="button" class="lk-btn lk-btn-primary" style="width:100%;font-size:12.5px" data-copy-combo="daily">💬 Copy mẫu tư vấn 7 ngày trải nghiệm</button>
            </div>
          </div>

          <div style="margin-top:10px;font-size:11.5px;color:var(--text-muted)">
            * Lưu ý: Thực phẩm bảo vệ sức khỏe / Thực phẩm bổ sung không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh.
          </div>
        </div>

        <div id="faq" style="margin-top:34px;scroll-margin-top:76px">
          <div class="sec-kicker">Bộ FAQ giải đáp thắc mắc sức khỏe & Tâm thế văn minh (F1 dùng ngay khi đi chia sẻ)</div>
          <h3 style="margin:0;font-size:19px;font-weight:800">💬 11 Câu Hỏi & Câu Trả Lời Thực Chiến (Sức Khỏe · Kịch Bản Mở Lời · Mô Hình)</h3>
        </div>

        <div class="qa-grid">
          <div class="qa-card wide" style="border-color:var(--primary-border);background:linear-gradient(180deg,#f5fcf8 0%,#ffffff 100%)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
              <div class="qa-q" style="margin-bottom:0">🔥 FAQ Thực Chiến: Khách hỏi "Công ty gì? Sản phẩm gì?" — Trả lời sao để dẫn dắt tự nhiên?</div>
              <button type="button" class="lk-btn lk-btn-soft" style="padding:5px 11px;font-size:12px" data-copy-combo="open3">📋 Copy 3 câu trả lời mở</button>
            </div>
            <p class="qa-a"><strong>Nguyên tắc vàng:</strong> Đừng vội tuôn một tràng tên công ty & danh sách sản phẩm qua tin nhắn khiến khách vội phán xét! Hãy dùng <strong>3 câu trả lời mở</strong> để gợi tò mò và <strong>hỏi ngược lại</strong> nhằm nắm đúng nhu cầu của khách:</p>
            <div class="combo-strip" style="margin-top:12px">
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">🇻🇳 Câu mở 1 (Mẫu chuẩn Anh Khoa — Công ty Việt Nam)</strong>
                <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">
                  <em>"Mình đang làm cho một công ty chăm sóc sức khỏe của <strong>Việt Nam 🇻🇳</strong> (uy tín từ 2006, 1 trong 14 công ty hợp pháp). <strong>Trước giờ bạn đã từng làm hay tìm hiểu công ty Việt Nam nào chưa?</strong>"</em>
                </p>
              </div>
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">🎯 Câu mở 2 (Gợi nhu cầu: Khỏe hay Dòng tiền?)</strong>
                <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">
                  <em>"Bên mình kết hợp Đông y Việt Nam với công nghệ hiện đại (Bio-Quantum, Enzyme, DeltaImmune) cho sức khỏe chủ động và xây hệ thống dòng tiền. <strong>Hiện bạn đang ưu tiên tìm giải pháp sức khỏe hay muốn thêm nguồn thu nhập làm chủ thời gian?</strong>"</em>
                </p>
              </div>
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">☕ Câu mở 3 (Chốt hẹn 15 phút xem số liệu thật)</strong>
                <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">
                  <em>"Nhắn vài dòng khó thấy hết cái hay của cơ chế <strong>cộng dồn không reset, có thừa kế và tầng đáy có tiền liền</strong> lắm. <strong>Hôm nay hoặc mai bạn rảnh 15 phút cà phê/Zoom không, mình mở bảng số liệu thực tế cho xem rồi bạn tự chọn nhé!</strong>"</em>
                </p>
              </div>
            </div>
          </div>

          <div class="qa-card wide" style="border:1.5px solid var(--gold-border);background:linear-gradient(135deg,#fffef5 0%,#f0fdf4 100%)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
              <div class="qa-q" style="margin:0">🔥 0B. Khi dân HBL hay Amway mời ngược mình tham gia dự án của họ thay vì Vinalink thì trả lời thế nào?</div>
              <button type="button" class="lk-btn lk-btn-gold" data-copy-combo="hblInvite">💬 Copy mẫu tin phản hồi chuẩn Anh Khoa</button>
            </div>
            <p class="qa-a"><strong>Chiến thuật "Giữ tâm thế người làm lớn — không tranh cãi, mở sẵn cửa chờ ngày họ mệt mỏi":</strong> Không chê sản phẩm đối thủ, chỉ nói rõ sự khác biệt về <strong>cơ chế</strong> và <strong>giá trị sống</strong>:</p>
            <blockquote style="margin:10px 0 12px;padding:13px 16px;border-radius:12px;background:#fff;border-left:4px solid var(--primary);font-size:14px;font-weight:700;color:var(--text);line-height:1.6">
              “Anh thấy cơ chế <strong>đồng cấp, vượt cấp, chạy doanh số hàng tháng để chốt %</strong>, dù danh hiệu cao đến đâu cũng thế, là loại cơ chế <strong>không phù hợp với giá trị sống của anh</strong>. Tuy nhiên nếu <em>[Tên]</em> thấy hài lòng với cơ chế đó thì em cứ làm. Và anh tin em làm rất tốt. Tuy nhiên <strong>khi nào em cảm thấy mệt mỏi, thì quay lại trao đổi cùng anh. Anh sẵn sàng chia sẻ bí quyết làm online 100%, vẫn có dòng tiền bền vững, nhẹ nhàng bình an.</strong>”
            </blockquote>
            <div class="combo-strip">
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">1. Đánh trúng điểm đau cơ chế</strong>
                <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-sec)">Gọi đúng tên 3 áp lực lớn nhất của Hệ Mặt Trời (<em>đồng cấp · vượt cấp · chạy doanh số chốt % mỗi tháng</em>) nhưng nói dưới góc độ <em>"không hợp giá trị sống của mình"</em> → đối phương không thể phản bác.</p>
              </div>
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">2. Tôn trọng &amp; chúc phúc văn minh</strong>
                <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-sec)"><em>"Nếu em thấy hài lòng thì cứ làm, anh tin em làm rất tốt"</em> → giữ trọn thiện cảm, không tranh cãi hơn thua, tạo hình ảnh thủ lĩnh điềm đạm.</p>
              </div>
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">3. Gieo hạt chờ ngày họ quay lại</strong>
                <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-sec)">Câu chốt <em>"khi nào mệt mỏi cứ quay lại anh chia sẻ bí quyết làm online 100%, dòng tiền bền vững nhẹ nhàng bình an"</em> tự động ghim vào tiềm thức (RAS) của họ!</p>
              </div>
            </div>
          </div>

          <div class="qa-card wide" style="border:1.5px solid var(--primary-border);background:linear-gradient(135deg,#f0fdf4 0%,#ffffff 100%)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
              <div class="qa-q" style="margin:0">🎯 0C. Khi gặp khách đang dùng thực phẩm chức năng &amp; rất yêu công ty đó (HBL / Amway) thì đặt câu hỏi thế nào?</div>
              <button type="button" class="lk-btn lk-btn-primary" data-copy-combo="tpcnQuestions">💬 Copy bộ 8 câu hỏi gợi mở</button>
            </div>
            <p class="qa-a"><strong>Nguyên tắc vàng:</strong> Không bao giờ phủ nhận sản phẩm khách đang yêu thích! Hãy <strong>đồng thuận trước</strong> rồi dẫn dắt nhẹ nhàng qua <strong>bộ 8 câu hỏi gợi mở</strong> giúp khách tự nhận ra nhu cầu <em>"tạo thu nhập thêm để dùng sản phẩm miễn phí"</em>:</p>
            <div class="combo-strip" style="margin-top:12px">
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">Bước 1 · Đồng thuận &amp; Khai thác hiện trạng</strong>
                <ol style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--text-sec);line-height:1.6">
                  <li><em>“Em thấy sản phẩm HBL tốt không?”</em></li>
                  <li><em>“Em có cách nào dùng sản phẩm HBL nhiều hơn không?”</em></li>
                  <li><em>“Hiện tại anh/chị đang dùng những sản phẩm nào?”</em></li>
                </ol>
              </div>
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">Bước 2 · Chạm chi phí &amp; Thói quen lâu dài</strong>
                <ol start="4" style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--text-sec);line-height:1.6">
                  <li><em>“Chi bao nhiêu tiền hằng tháng cho các sản phẩm trên?”</em></li>
                  <li><em>“Trong tương lai anh/chị có dùng đều sản phẩm HBL / Amway không?”</em></li>
                </ol>
              </div>
              <div class="sleep-box" style="background:#fff;border-color:var(--gold-border)">
                <strong style="color:var(--gold)">Bước 3 · Mở cơ hội “Dùng sản phẩm miễn phí”</strong>
                <ol start="6" style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--text);font-weight:600;line-height:1.6">
                  <li><em>“Nếu như có 1 cơ hội tạo ra thu nhập thêm để anh/chị dùng sản phẩm miễn phí thì anh/chị thấy sao?”</em></li>
                  <li><em>“Ở HBL / Amway đã giúp anh/chị làm được điều này chưa?”</em></li>
                  <li><em>“Anh/chị có muốn điều này không?”</em></li>
                </ol>
              </div>
            </div>
          </div>

          <div class="qa-card wide">
            <div class="qa-q">1. "Thức khuya ảnh hưởng thế nào tới sức khỏe? Người hay thức khuya cần bổ sung dinh dưỡng gì?"</div>
            <p class="qa-a">Thức khuya (thường đi kèm thiếu ngủ hoặc lệch nhịp sinh học) tác động trực tiếp lên gần như toàn bộ cơ thể — từ não bộ, làn da đến hệ miễn dịch và chuyển hóa:</p>
            <div class="sleep-cols">
              <div class="sleep-box">
                <strong style="color:var(--sun-accent)">⚡ Ảnh hưởng ngắn hạn (ngay ngày hôm sau)</strong>
                <ul>
                  <li><strong>Giảm tập trung & trí nhớ:</strong> Não bộ thiếu giấc ngủ sâu để dọn độc tố và củng cố trí nhớ, làm chậm phản xạ.</li>
                  <li><strong>Tâm trạng thất thường:</strong> Vùng hạch hạnh nhân nhạy cảm hơn → dễ cáu gắt, lo âu, căng thẳng quá mức.</li>
                  <li><strong>Da xuống sắc:</strong> Tăng hormone <em>cortisol</em> (stress), phá vỡ collagen & giảm giữ ẩm → quầng thâm mắt, da xỉn màu, dễ nổi mụn.</li>
                  <li><strong>Thèm đồ ngọt & tinh bột:</strong> Rối loạn 2 hormone <em>ghrelin</em> (tăng) & <em>leptin</em> (giảm) → dễ thèm ăn khuya, tăng nạp năng lượng xấu.</li>
                </ul>
              </div>
              <div class="sleep-box">
                <strong style="color:var(--danger)">🩺 Ảnh hưởng dài hạn (nếu kéo dài thường xuyên)</strong>
                <ul>
                  <li><strong>Suy giảm hệ miễn dịch:</strong> Sản xuất ít tế bào miễn dịch & kháng thể → dễ cảm cúm, ốm vặt và lâu hồi phục.</li>
                  <li><strong>Rối loạn chuyển hóa & tăng cân:</strong> Giảm độ nhạy insulin → tăng nguy cơ kháng insulin, tiểu đường type 2 và béo phì.</li>
                  <li><strong>Tăng nguy cơ bệnh tim mạch:</strong> Nhịp sinh học đảo lộn khiến huyết áp & nhịp tim không được "nghỉ ngơi" đúng cách vào ban đêm.</li>
                  <li><strong>Ảnh hưởng tiêu hóa & gan:</strong> Làm gián đoạn quá trình phục hồi của gan và niêm mạc dạ dày, dễ gây trào ngược, đau dạ dày hoặc rối loạn tiêu hóa.</li>
                </ul>
              </div>
            </div>
            <div class="sleep-box" style="margin-top:10px;background:var(--primary-soft);border-color:var(--primary-border)">
              <strong style="color:var(--primary-dark)">🌿 Vài lưu ý nếu bạn thỉnh thoảng buộc phải thức khuya (kèm gợi ý dinh dưỡng)</strong>
              <ul>
                <li><strong>Ngủ bù hợp lý:</strong> Một giấc ngủ trưa ngắn từ <strong>20–30 phút</strong> vào hôm sau giúp cải thiện sự tỉnh táo mà không bị lờ đờ hay ảnh hưởng giấc ngủ tối hôm đó.</li>
                <li><strong>Uống đủ nước:</strong> Thiếu ngủ dễ gây mệt mỏi và đau đầu — uống đủ nước lọc (hoặc nước <strong>Hydrogen Quantum / Green Quantum</strong>) tốt hơn việc lạm dụng cà phê vào cuối ngày.</li>
                <li><strong>Cố định giờ thức dậy:</strong> Nếu chỉ thức khuya 1–2 buổi, cố gắng vẫn thức dậy gần với giờ bình thường để không làm lệch hẳn đồng hồ sinh học.</li>
                <li><strong>Bổ sung dinh dưỡng hỗ trợ:</strong> Kết hợp <strong>Đạm TopaPro + Bữa ăn VHealth (Socola/Trà xanh) + Genecel® Max</strong> để bù đạm tế bào, đỡ thèm đồ ngọt và hỗ trợ đề kháng.</li>
              </ul>
            </div>
          </div>

          <div class="qa-card">
            <div class="qa-q">2. "Uống gì để giảm rụng tóc & khỏe tế bào từ bên trong? (Câu hỏi thực tế của F1 Hồng)"</div>
            <p class="qa-a">Câu trả lời cốt lõi là <strong>Đạm (Protein)!</strong> <strong>Protein là thành phần không thể thiếu của mọi tế bào</strong> (sợi tóc cấu tạo chủ yếu từ keratin — một dạng protein), trong khi <strong>đa số chúng ta bị thiếu đạm</strong> trong bữa ăn hằng ngày. Giải pháp thực tế là bổ sung đều đặn <strong>Đạm TopaPro</strong> kết hợp <strong>VHealth (Socola / Trà xanh)</strong> giúp cơ thể đủ nguyên liệu nuôi tế bào và chân tóc chắc khỏe từ gốc.</p>
          </div>

          <div class="qa-card wide" style="border:1.5px solid var(--primary-border);background:linear-gradient(135deg,#f0fdf4 0%,#ffffff 100%)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
              <div class="qa-q" style="margin:0">🩺 2B. "Khách hàng (hoặc người nhà) bị tiêu chảy thì tư vấn dùng sản phẩm &amp; ăn uống thế nào?"</div>
              <button type="button" class="lk-btn lk-btn-primary" data-copy-combo="diarrheaCare">💬 Copy mẫu tư vấn tiêu chảy</button>
            </div>
            <p class="qa-a">Kinh nghiệm thực chiến từ đội ngũ (chị Thảo Luy · Vinalink): Khi gặp khách bị tiêu chảy, tư vấn trọn bộ <strong>3 bước: Phối hợp sản phẩm đúng liều · Điều chỉnh ăn uống · Hỏi khai thác nguyên nhân gốc</strong>:</p>
            <div class="combo-strip" style="margin-top:12px">
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">💊 1. Bộ sản phẩm hỗ trợ trong ngày</strong>
                <ul style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--text-sec);line-height:1.6">
                  <li><strong>Viên Đại Tràng (LacttoCol):</strong> Sản phẩm không thể thiếu trong nhà — dùng <strong>liều cao nhất theo hướng dẫn: 4 viên/ngày</strong> để ổn định đường tiêu hóa.</li>
                  <li><strong>Nước Hydrogen Quantum:</strong> Uống <strong>1 – 2 túi/ngày</strong> để bù nước &amp; điện giải nhanh.</li>
                  <li><strong>Dinh dưỡng (VHealth) + Đạm (TopaPro) + Genecel® Max:</strong> Giữ sức &amp; tăng miễn dịch đường ruột.</li>
                </ul>
              </div>
              <div class="sleep-box" style="background:#fff">
                <strong style="color:var(--primary-dark)">🥣 2. Chế độ ăn uống ngay trong ngày</strong>
                <ul style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--text-sec);line-height:1.6">
                  <li><strong>Ngưng ăn thức ăn thô</strong> để ruột được nghỉ ngơi và hồi phục nhanh.</li>
                  <li>Trong ngày ưu tiên dùng <strong>dinh dưỡng (VHealth) &amp; đạm (TopaPro)</strong>.</li>
                  <li>Nếu thèm ăn quá chỉ chọn món nhẹ, <strong>tuyệt đối không dầu mỡ, không chua</strong>.</li>
                </ul>
              </div>
              <div class="sleep-box" style="background:#fff;border-color:var(--gold-border)">
                <strong style="color:var(--gold)">🔍 3. 2 câu hỏi khai thác nguyên nhân gốc</strong>
                <ol style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--text);line-height:1.6">
                  <li><em>“Anh/chị tự đoán là do ăn trúng thức ăn nào đó (vì tiêu hóa chưa khỏe), hay cứ lâu lâu lại bị không rõ từ thức ăn nào?”</em></li>
                  <li><em>“Từ trước tới giờ, mật độ bị tiêu chảy của anh/chị thế nào vậy?”</em></li>
                </ol>
                <div style="margin-top:6px;font-size:11.5px;color:var(--text-muted)">*Lưu ý: Thực phẩm bảo vệ sức khỏe hỗ trợ tiêu hóa &amp; bù nước; nếu tiêu chảy kéo dài, sốt cao hoặc mất nước nặng cần thăm khám bác sĩ kịp thời.</div>
              </div>
            </div>
          </div>

          <div class="qa-card">
            <div class="qa-q">3. "Sản phẩm Vinalink có thực sự tốt không? So với sản phẩm Mỹ thì sao?"</div>
            <p class="qa-a">Không cần tranh cãi lời qua tiếng lại: <strong>muốn biết tốt hay không, bạn cứ trực tiếp trải nghiệm rồi tự cảm nhận!</strong> Khi chia sẻ bán lẻ, hãy nói nhẹ nhàng: <em>"Chị cứ trải nghiệm liên tục <strong>7 ngày</strong> nha, rồi chị tự cảm nhận sản phẩm này so với sản phẩm Mỹ chị đang dùng. Đây không phải <strong>ăn cho ngon</strong>, mà là <strong>ăn cho khỏe</strong> — đặc biệt tính năng <strong>đào thải độc tố</strong> rất tốt luôn!"</em></p>
          </div>

          <div class="qa-card">
            <div class="qa-q">4. "Tại sao nên giữ thái độ văn minh, tôn trọng đồng nghiệp HBL / Amway?"</div>
            <p class="qa-a">Ở mình nhiều người hay mở miệng là thích tranh cãi hơn thua — nhưng đội ngũ của chúng ta chọn cách <strong>văn minh hơn, lịch sự hơn</strong>. <strong>HBL với Vinalink là đồng nghiệp cùng ngành</strong> chăm sóc sức khỏe, cần tôn trọng và giúp nhau cùng lan tỏa giá trị tốt đẹp. Ai thấy cơ chế nào hợp thế mạnh của mình thì <strong>cứ lựa rồi chọn</strong> trong sự vui vẻ!</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">5. "Tầm nhìn cốt lõi của Vinalink & bản chất thật sự của MLM là gì?"</div>
            <p class="qa-a">Như tâm huyết của <strong>Chủ tịch Nguyễn Xuân Hoàng</strong>: đây là <strong>kinh doanh tri thức, thông tin và giá trị</strong>, với khát vọng giúp người Việt Nam thay đổi chất lượng cuộc sống từ gốc. Bản chất cao nhất của <strong>MLM chính là Giáo dục</strong> — nâng tầm tư duy, sức khỏe và năng lực lãnh đạo cho từng con người.</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">6. "Tâm thế bán lẻ thế nào để khách trân trọng giá trị sản phẩm?"</div>
            <p class="qa-a"><strong>Đừng mang tư duy bán hàng kiểu cho tặng hay hạ giá!</strong> Thứ cho không người ta thường ít trân trọng và uống bữa đực bữa cái nên không thấy kết quả. <strong>Muốn người ta biết sản phẩm mình tốt thế nào, hãy bán đúng giá trị cao cấp của nó</strong> và chăm sóc sát để khách dùng đủ <strong>7 ngày liên tục</strong> tự cảm nhận sự thay đổi của cơ thể.</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">7. "Đa cấp có đáng ngại không? Sao tin công ty Việt Nam?"</div>
            <p class="qa-a">Không hiểu bản chất mới ngại đa cấp! Tiếp thị mạng lưới là <strong>bán thông tin & chia sẻ trải nghiệm thật</strong>, cắt khâu trung gian để trả thưởng trực tiếp cho nhà phân phối. Ở xã hội nào phải theo luật nước đó: Việt Nam đã lọc từ hàng trăm công ty nay chỉ còn <strong>~14 doanh nghiệp được cấp phép hợp pháp</strong> — Vinalink Group tồn tại bền vững từ năm 2006 với nhà máy, viện nghiên cứu và hóa đơn đỏ minh bạch.</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">8. "Bạn tôi đang làm HBL / Amway thì đặt câu hỏi thế nào cho tinh tế?"</div>
            <p class="qa-a">Tuyệt đối không chê sản phẩm của họ! Chỉ đặt 1 câu hỏi chân thành: <em>"Khi anh chọn công ty đó, anh chọn <strong>xây dựng lối sống khỏe/bán lẻ</strong> hay chọn <strong>xây dựng hệ thống dòng tiền tự do</strong>?"</em> Nếu họ muốn xây hệ thống ít áp lực hơn, không bị đồng cấp và tầng đáy có tiền ngay (2 Vàng = 4.9tr), hãy gửi họ xem bảng so sánh ở trên!</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">9. "Vào gói Vàng ~25 triệu có phải đóng tiền rủi ro không?"</div>
            <p class="qa-a"><strong>Hoàn toàn KHÔNG!</strong> Bạn khởi đầu ID <strong>0 đồng</strong>, không cần bỏ 1 cục ngay. 25 triệu là <strong>bạn mua sản phẩm chăm sóc sức khỏe cho chính mình và gia đình</strong> (tích lũy cộng dồn 1–3 tháng): vừa có sức khỏe hoàn hảo, vừa sở hữu vĩnh viễn vị trí NPP Vàng hưởng trọn 7 khoản hoa hồng!</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">10. "Tôi không giỏi bán hàng, chưa biết gì có làm được không?"</div>
            <p class="qa-a">Càng không giỏi bán lẻ lại càng hợp <strong>kinh doanh hệ thống</strong>! Vì ở đây có sẵn <strong>quy trình sao chép + sự kiện đào tạo + đội nhóm hợp lực</strong> (đầu tháng phân công người hỗ trợ từng bạn) để biến người từ con số 0 từng bước trở thành Thủ lĩnh.</p>
          </div>
        </div>
      </section>
    `;
  }

  function renderFinalCTA() {
    return `
      <section class="lk-section" style="margin-bottom:0">
        <div class="cta-banner">
          <div style="max-width:740px">
            <div style="font-size:12px;font-weight:800;color:#fde047;text-transform:uppercase;letter-spacing:0.06em">Bước tiếp theo ngay bây giờ</div>
            <h2 style="margin:4px 0 6px;font-size:22px;font-weight:800">Xem Lộ Trình Số Liệu Thật Của Anh Khoa Lên Manager 05/2027!</h2>
            <p style="margin:0;font-size:13.5px;color:rgba(255,255,255,0.88)">
              Mở trang Case Study thực tế với tên thật từng F1–F4, bảng hoa hồng thật T10–T12/2026, mô phỏng tháng 05/2027 nhận 15.700.000đ và đủ 22 sản phẩm thật kèm giỏ tính nhanh CV.
            </p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="lk-btn lk-btn-gold" href="manager" style="padding:11px 18px;font-size:14px">🏆 Xem Case Study Manager 05/2027 →</a>
            <button type="button" class="lk-btn" id="btn-copy-lk-bottom" style="background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.32);color:#fff">🔗 Copy link trang này</button>
          </div>
        </div>
      </section>
    `;
  }

  function render() {
    const app = document.getElementById("lk-app");
    if (!app) return;
    app.innerHTML = [
      renderChapter1Hero(),
      renderChapter2Comparison(),
      renderChapter3InstantMoney(),
      renderChapter4Multiplication(),
      renderChapter5CashflowLadder(),
      renderChapter6StrategyAndQA(),
      renderFinalCTA(),
    ].join("");
    bindEvents();
  }

  async function copyShareUrl() {
    const url = `${window.location.origin}/lien-ket-nhiem-mau`;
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
    showToast(`🔗 Đã copy link ${url} để gửi F1 / khách hàng!`);
  }

  function bindEvents() {
    document.querySelectorAll("[data-f1-gold]").forEach((btn) => {
      btn.onclick = () => {
        state.f1GoldCount = parseInt(btn.dataset.f1Gold, 10) || 2;
        render();
      };
    });

    const slider = document.getElementById("mult-slider");
    if (slider) {
      slider.oninput = () => {
        state.multLevel = parseInt(slider.value, 10) || 4;
        render();
      };
    }

    document.querySelectorAll("[data-mult-set]").forEach((el) => {
      el.onclick = () => {
        state.multLevel = parseInt(el.dataset.multSet, 10) || 4;
        render();
      };
    });

    document.querySelectorAll("[data-toggle-criteria]").forEach((btn) => {
      btn.onclick = () => {
        const num = parseInt(btn.dataset.toggleCriteria, 10);
        state.checkedCriteria[num] = !state.checkedCriteria[num];
        render();
      };
    });

    document.querySelectorAll("[data-brain-slot]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.brainSlot;
        const b = state.brain;
        b.checks[key] = !b.checks[key];
        const allDone = BRAIN_SLOTS.every((s) => b.checks[s.key]);
        if (allDone && b.lastFullDate !== b.date) {
          b.streak = (b.streak || 0) + 1;
          b.lastFullDate = b.date;
          showToast(`🔥 Tuyệt vời! Đã hoàn thành đủ 3/3 thời điểm vàng (Chuỗi ${b.streak} ngày)!`);
        } else if (b.checks[key]) {
          showToast("✅ Đã ghi nhận lần cài đặt não bộ này!");
        }
        saveBrainState(b);
        render();
      };
    });

    document.querySelectorAll("[data-brain-action]").forEach((btn) => {
      btn.onclick = () => {
        const act = btn.dataset.brainAction;
        if (act === "toggle-edit") {
          state.editingMantra = !state.editingMantra;
          render();
        } else if (act === "reset-default") {
          state.brain.mantra = DEFAULT_MANTRA;
          state.editingMantra = false;
          saveBrainState(state.brain);
          render();
          showToast("↩️ Đã khôi phục khẩu lệnh chuẩn của Anh Khoa!");
        } else if (act === "speak") {
          speakMantra(state.brain.mantra);
        } else if (act === "download-ics") {
          downloadMindsetIcs(state.brain.mantra);
        }
      };
    });

    const mantraForm = document.getElementById("brain-mantra-form");
    if (mantraForm) {
      mantraForm.onsubmit = (e) => {
        e.preventDefault();
        const val = String(new FormData(mantraForm).get("mantra") || "").trim();
        if (val) {
          state.brain.mantra = val;
          state.editingMantra = false;
          saveBrainState(state.brain);
          render();
          showToast("💾 Đã lưu khẩu lệnh cài đặt não bộ!");
        }
      };
    }

    const bottomCopy = document.getElementById("btn-copy-lk-bottom");
    if (bottomCopy) bottomCopy.onclick = copyShareUrl;

    document.querySelectorAll("[data-copy-combo]").forEach((btn) => {
      btn.onclick = async () => {
        const key = btn.dataset.copyCombo;
        const templates = {
          hair:
            "Chào bạn 👋 Về vấn đề rụng tóc, mấu chốt rất nhiều người gặp là thiếu Đạm (Protein) vì Protein là thành phần không thể thiếu của mọi tế bào và sợi tóc.\n" +
            "Mình gợi ý bạn trải nghiệm bộ đôi nền tảng của Vinalink:\n" +
            "• 1 hộp Đạm TopaPro (682k lẻ / 603k thành viên · 220 CV)\n" +
            "• 1 hộp Bữa ăn dinh dưỡng VHealth Socola hoặc Trà xanh (652k lẻ / 567k thành viên · 207 CV)\n" +
            "Bạn cứ trải nghiệm đều liên tục 7 ngày để tự cảm nhận cơ thể nhẹ nhàng và khỏe hơn nhé!",
          sleep:
            "Chào bạn 👋 Thức khuya kéo dài ảnh hưởng trực tiếp tới trí nhớ, làn da (tăng cortisol phá collagen), dễ thèm đồ ngọt và làm suy giảm hệ miễn dịch.\n" +
            "Bên cạnh việc ngủ sớm hơn, mình gợi ý bộ 3 phục hồi cho người hay thức khuya:\n" +
            "• TopaPro (bổ sung đạm tế bào)\n" +
            "• VHealth Socola/Trà xanh (bữa ăn cân bằng, giảm thèm ăn khuya & hỗ trợ đào thải độc tố)\n" +
            "• Genecel® Max (tăng sức đề kháng & chống oxy hóa)\n" +
            "Không phải ăn cho ngon mà ăn cho khỏe — bạn cứ dùng đều 7 ngày liên tục để tự cảm nhận nha!",
          daily:
            "Chị cứ trải nghiệm liên tục 7 ngày bộ dinh dưỡng Vinalink (Đạm TopaPro + Bữa ăn VHealth Socola/Trà xanh + Genecel® Max) nha, rồi chị tự cảm nhận so với sản phẩm Mỹ chị đang dùng.\n" +
            "Đây không phải ăn cho ngon, mà là ăn cho khỏe — đặc biệt khả năng bổ sung đạm tế bào và hỗ trợ đào thải độc tố rất tốt luôn ạ!",
          open3:
            "3 CÂU TRẢ LỜI MỞ KHI KHÁCH HỎI 'CÔNG TY GÌ? SẢN PHẨM GÌ?':\n\n" +
            "1) Mẫu công ty Việt Nam:\n" +
            "\"Mình đang làm cho một công ty chăm sóc sức khỏe của Việt Nam 🇻🇳 (hoạt động hợp pháp từ 2006). Trước giờ bạn đã từng làm hay tìm hiểu công ty Việt Nam nào chưa?\"\n\n" +
            "2) Mẫu gợi đúng nhu cầu:\n" +
            "\"Bên mình kết hợp Đông y Việt Nam với công nghệ hiện đại (Bio-Quantum, Enzyme, DeltaImmune) cho sức khỏe chủ động và xây dòng tiền hệ thống. Hiện bạn đang ưu tiên sức khỏe hay muốn tìm thêm nguồn dòng tiền làm chủ thời gian?\"\n\n" +
            "3) Mẫu chốt hẹn 15 phút:\n" +
            "\"Nhắn vài dòng khó thấy hết điểm hay của cơ chế cộng dồn không giới hạn, có thừa kế và tầng đáy có tiền liền. Hôm nay hoặc mai bạn rảnh 15 phút cà phê/Zoom không, mình mở bảng số liệu thực tế cho bạn xem nhé!\"",
          recruit:
            "🎯 BẠN CÓ PHẢI LÀ F1 ĐỒNG HÀNH CÙNG KHOA?\n" +
            "Cùng nhau phát triển: Sức khỏe tốt · Thu nhập tốt · Mối quan hệ tốt · Cuộc sống ý nghĩa!\n\n" +
            "Khoa đang tìm đồng đội F1 trực tiếp (ưu tiên khớp 4 tiêu chí đầu):\n" +
            "1️⃣ Trẻ, khỏe, đẹp (20–45 tuổi), yêu vận động, tích cực\n" +
            "2️⃣ Khả năng tự học cao, tư duy mở (WHY → HOW)\n" +
            "3️⃣ Khát khao làm giàu, yêu dòng tiền thụ động & mô hình MLM\n" +
            "4️⃣ Tôn trọng, yêu quý nhau, muốn hợp tác lâu dài\n" +
            "5️⃣ Nói ít – làm nhiều, hành động mạnh mẽ\n" +
            "6️⃣ Làm việc độc lập, chủ động thời gian\n" +
            "7️⃣ Có tâm cho đi, lan tỏa giá trị thật\n" +
            "8️⃣ Dám bước ra khỏi vùng an toàn để thay đổi bản thân\n\n" +
            "👉 Tìm hiểu chi tiết dự án Liên Kết Nhiệm Màu & tự chấm điểm độ khớp tại đây:\n" +
            "https://vinalink.khoachaybo.com/lien-ket-nhiem-mau#chan-dung-f1",
          emcVideo:
            "🎓 VIDEO CẦN HỌC DỰ ÁN LIÊN KẾT NHIỆM MÀU (EMC · SUNHA SYSTEM):\n" +
            "📺 Phòng họp cá nhân của EMC:\n" +
            "https://www.youtube.com/watch?v=T02R4puzUk4\n\n" +
            "👉 Xem trọn vẹn video, ghi lại 3 ý tâm đắc nhất rồi gửi lại cho anh Khoa nhé!\n" +
            "📚 Xem thêm toàn bộ lộ trình học dự án tại:\n" +
            "https://vinalink.khoachaybo.com/lien-ket-nhiem-mau#viec-can-hoc",
          hblInvite:
            "Anh thấy cơ chế đồng cấp, vượt cấp, chạy doanh số hàng tháng để chốt %, dù danh hiệu cao đến đâu cũng thế, là loại cơ chế không phù hợp với giá trị sống của anh. Tuy nhiên nếu [Tên] thấy hài lòng với cơ chế đó thì em cứ làm. Và anh tin em làm rất tốt. Tuy nhiên khi nào em cảm thấy mệt mỏi, thì quay lại trao đổi cùng anh. Anh sẵn sàng chia sẻ bí quyết làm online 100%, vẫn có dòng tiền bền vững, nhẹ nhàng bình an.",
          tpcnQuestions:
            "🎯 BỘ 8 CÂU HỎI GỢI MỞ KHÁCH ĐANG DÙNG TPCN & YÊU HBL / AMWAY:\n\n" +
            "1. Em thấy sản phẩm HBL tốt không?\n" +
            "2. Em có cách nào dùng sản phẩm HBL nhiều hơn không?\n" +
            "3. Hiện tại anh/chị đang dùng sản phẩm nào?\n" +
            "4. Chi bao nhiêu tiền hàng tháng cho các sản phẩm trên?\n" +
            "5. Trong tương lai anh/chị có dùng đều sản phẩm HBL / Amway không?\n" +
            "6. Nếu như có 1 cơ hội tạo ra 1 thu nhập thêm để anh/chị dùng sản phẩm miễn phí thì anh/chị thấy sao?\n" +
            "7. Ở HBL / Amway có giúp anh/chị điều này chưa?\n" +
            "8. Anh/chị có muốn điều này không?",
          whyVinalink7:
            "🌟 WHY VINALINK — 7 LÝ DO TRỌN VẸN CHỌN VINALINK GROUP (GĐ Đào Tạo Nguyễn Hoàng Thái · 30/12/2026):\n\n" +
            "🍎 Quả táo bổ ngang: Lựa chọn quan trọng hơn nỗ lực (ĐÚNG → ĐỦ → ĐỀU)!\n" +
            "1️⃣ Đối tác: Chủ tịch Nguyễn Xuân Hoàng (Hệ sinh thái IMC, nhìn trước 20 năm về thảo dược Việt).\n" +
            "2️⃣ Pháp lý & Mô hình: Công ty 100% vốn Việt Nam DUY NHẤT có giấy phép MLM 20 năm (Kết bè tạo phúc → Chia sẻ lộc tài).\n" +
            "3️⃣ Đạo lý yêu nước: Mua sắm hàng Việt Nam là yêu nước!\n" +
            "4️⃣ Hệ sinh thái khép kín: 1 hộp sản phẩm bán ra tạo thu nhập cho 5 đối tượng người Việt (Nông dân · Nhà khoa học · Công nhân · Nhân sự · NPP).\n" +
            "5️⃣ Sản phẩm 4 trụ cột: Miễn dịch độc quyền Delta-Immune (Genecel) · Đạm sạch giữ cơ (TopaPro) · Thải độc tuần hoàn (Green Quantum) · Năng lượng não (CapheLink).\n" +
            "6️⃣ Chính sách trả thưởng văn minh: Năng động thấp nhất VN, cộng dồn vĩnh viễn không reset, lên danh hiệu không tụt.\n" +
            "7️⃣ Hệ thống đào tạo (Chữ HOW — 30%): Gần 500 năm tuổi nghề dẫn dắt từ con số 0!\n\n" +
            "📺 Xem video đầy đủ: https://www.youtube.com/watch?v=B6Il2fkpZpE\n" +
            "📚 Đọc bản tóm tắt chi tiết: https://vinalink.khoachaybo.com/lien-ket-nhiem-mau#why-vinalink-7",
          diarrheaCare:
            "🩺 HƯỚNG DẪN CHĂM SÓC KHI BỊ TIÊU CHẢY (BỘ HỖ TRỢ TIÊU HÓA VINALINK):\n\n" +
            "1️⃣ Sản phẩm hỗ trợ trong ngày:\n" +
            "• Viên Đại Tràng (LacttoCol): uống liều cao nhất theo hướng dẫn 4 viên/ngày để ổn định đường tiêu hóa.\n" +
            "• Nước Hydrogen Quantum: uống 1–2 túi/ngày để bù nước & điện giải.\n" +
            "• Bổ sung Dinh dưỡng (VHealth), Đạm (TopaPro) và Genecel® Max để giữ sức.\n\n" +
            "2️⃣ Chế độ ăn uống hôm nay:\n" +
            "• Ngưng ăn thức ăn thô; ưu tiên dùng dinh dưỡng & đạm.\n" +
            "• Nếu thèm ăn quá chỉ chọn món không dầu mỡ, không chua.\n\n" +
            "3️⃣ Hỏi thêm để chăm sóc tận gốc:\n" +
            "• Anh/chị tự đoán do ăn trúng thức ăn nào đó (tiêu hóa chưa khỏe), hay lâu lâu lại bị không rõ từ món nào?\n" +
            "• Từ trước tới giờ mật độ bị tiêu chảy của anh/chị thế nào vậy ạ?",
        };
        const text = templates[key] || "";
        try {
          await navigator.clipboard.writeText(text);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        showToast(
          key === "emcVideo" || key === "whyVinalink7"
            ? "🎓 Đã copy kiến thức & link video học dự án gửi F1!"
            : "💬 Đã copy mẫu tin gửi Zalo!"
        );
      };
    });

    document.querySelectorAll("[data-yt-id]").forEach((ytWrap) => {
      ytWrap.onclick = () => {
        const ytId = ytWrap.dataset.ytId || "T02R4puzUk4";
        ytWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0" title="Video đào tạo Vinalink EMC" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      };
    });
  }

  const topCopy = document.getElementById("btn-copy-lk-link");
  if (topCopy) topCopy.onclick = copyShareUrl;

  render();
})();
