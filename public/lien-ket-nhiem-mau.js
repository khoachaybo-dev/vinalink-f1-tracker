/* ============================================================================
   Dự Án Liên Kết Nhiệm Màu — Interactive Comparison, Instant Income & 2^N Model
   Team Phạm Đăng Khoa · Vinalink Group
   ============================================================================ */

(() => {
  "use strict";

  const state = {
    multLevel: 4,      // 1..12 (Level 4 = 16 new / 30 total; Level 12 = 4096 new / 8190 total!)
    f1GoldCount: 2,    // Interactive "Tầng đáy có tiền liền" simulator: 2..8 F1 Vàng (chia đều 2 nhánh)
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
        <div class="sec-kicker">Sức mạnh của cấp số nhân · Không cần tuyển hàng trăm người!</div>
        <h2 class="sec-title">🚀 Phép Nhân 2: Mỗi Người Giúp Đúng 2 Người → 12 Tầng = 8.190 Người</h2>
        <p class="sec-desc">
          Có doanh nghiệp truyền thống nào mà mỗi người chỉ cần tìm ra <strong>2 người đồng hành nghiêm túc</strong> rồi sao chép y hệt? Hãy kéo thanh trượt bên dưới để xem sức mạnh khi mỗi người chỉ nhân bản ra đúng 2 người làm việc!
        </p>

        <div class="mult-grid">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <strong>Kéo chọn số tầng sao chép (1 → 12 tầng):</strong>
              <span class="mono" style="font-size:18px;font-weight:800;color:var(--primary)">Tầng ${lv}</span>
            </div>
            <input type="range" class="mult-slider" id="mult-slider" min="1" max="12" step="1" value="${lv}" />
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:4px">
              <span>Tầng 1 (2 người)</span>
              <span>Tầng 4 (Manager)</span>
              <span>Tầng 7 (Director)</span>
              <span>Tầng 12 (8.190 người)</span>
            </div>

            <div class="mult-stats">
              <div class="mult-stat">
                <div class="mult-stat-label">SỐ NGƯỜI RIÊNG TẦNG ${lv}</div>
                <div class="mult-stat-val">${fmt(cur.count)} người</div>
              </div>
              <div class="mult-stat">
                <div class="mult-stat-label">TỔNG ĐỘI NHÓM CỘNG DỒN</div>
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
              <strong>Danh hiệu tương ứng ở Tầng ${lv}:</strong> ${rankReached}
            </div>

            <div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap">
              <button class="lk-btn" style="padding:5px 10px;font-size:12px" data-mult-set="1">Tầng 1 (2 người)</button>
              <button class="lk-btn lk-btn-soft" style="padding:5px 10px;font-size:12px" data-mult-set="4">Tầng 4 (Manager)</button>
              <button class="lk-btn lk-btn-soft" style="padding:5px 10px;font-size:12px" data-mult-set="7">Tầng 7 (Director)</button>
              <button class="lk-btn lk-btn-gold" style="padding:5px 10px;font-size:12px" data-mult-set="12">👑 Tầng 12 (8.190 người · Ambassador)</button>
            </div>
          </div>

          <div class="card">
            <div style="font-weight:800;font-size:14.5px;margin-bottom:10px">📈 Biểu đồ bùng nổ từ 2 người → 8.190 người (12 chu kỳ sao chép)</div>
            <div class="level-bars">
              ${rows
                .map((r) => {
                  const pct = Math.max(4, Math.round((Math.log2(r.cumulative + 1) / Math.log2(8191)) * 100));
                  const isActive = r.level === lv;
                  const isMilestone = r.level === 4 || r.level === 7 || r.level === 12;
                  return `
                    <div class="level-row" style="cursor:pointer;padding:3px 6px;border-radius:8px;background:${isActive ? "var(--primary-soft)" : "transparent"}" data-mult-set="${r.level}">
                      <strong style="color:${isActive ? "var(--primary-dark)" : "var(--text-sec)"}">Tầng ${r.level}</strong>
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
              * Trong hành trình này, nếu <strong>8.190 người</strong> cùng tiêu dùng tích lũy lên Gói Vàng trong 1 năm (4.095 Vàng/nhánh = 40.950.000 CV/nhánh), bạn vượt xa chuẩn <strong>Ambassador (22.000.000 CV/nhánh)</strong> — và khác với cơ quan nhà nước, ở Vinalink <strong>KHÔNG GIỚI HẠN số lượng Ambassador</strong>!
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
            <strong>Kết nối & Làm quen</strong>
            <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">Mở rộng danh sách người quen & người lạ mỗi ngày (Zalo, Facebook, nhóm khởi nghiệp, thể thao, cà phê).</p>
          </div>
          <div class="step-card">
            <div class="step-num">2</div>
            <strong>Tìm đúng đối tượng</strong>
            <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)">Hỏi về mong muốn làm chủ thời gian, sức khỏe & dòng tiền — tìm người thực sự khao khát đổi tầng.</p>
          </div>
          <div class="step-card">
            <div class="step-num">3</div>
            <strong>Mời tìm hiểu Dự án A–Z</strong>
            <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)"><strong>Bán Dự Án Liên Kết Nhiệm Màu</strong> (gửi ngay trang web này + trang Case Study 05/2027), kết nối 1–1 cùng anh Khoa.</p>
          </div>
          <div class="step-card">
            <div class="step-num">4</div>
            <strong>Hợp lực sao chép 2 F1</strong>
            <p style="margin:6px 0 0;font-size:13px;color:var(--text-sec)"><strong>Đầu tháng phân công ai giúp ai:</strong> 7 người cùng hợp sức giúp 1 đồng đội tìm đủ 2 F1 làm việc — không ai đi một mình!</p>
          </div>
        </div>

        <div id="faq" style="margin-top:26px;scroll-margin-top:76px">
          <div class="sec-kicker">Bộ FAQ giải đáp thắc mắc & Tâm thế văn minh (F1 dùng ngay khi đi chia sẻ)</div>
          <h3 style="margin:0;font-size:19px;font-weight:800">💬 8 Câu Hỏi & Câu Trả Lời Mở Khóa Tư Duy Khi Trò Chuyện Với Bạn Bè</h3>
        </div>

        <div class="qa-grid">
          <div class="qa-card">
            <div class="qa-q">1. "Sản phẩm Vinalink có thực sự tốt không? So với sản phẩm Mỹ thì sao?"</div>
            <p class="qa-a">Không cần tranh cãi lời qua tiếng lại: <strong>muốn biết tốt hay không, bạn cứ trực tiếp trải nghiệm rồi tự cảm nhận!</strong> Khi chia sẻ bán lẻ, hãy nói nhẹ nhàng: <em>"Chị cứ trải nghiệm liên tục <strong>7 ngày</strong> nha, rồi chị tự cảm nhận sản phẩm này so với sản phẩm Mỹ chị đang dùng. Đây không phải <strong>ăn cho ngon</strong>, mà là <strong>ăn cho khỏe</strong> — đặc biệt tính năng <strong>đào thải độc tố</strong> rất tốt luôn!"</em></p>
          </div>

          <div class="qa-card">
            <div class="qa-q">2. "Tại sao nên giữ thái độ văn minh, tôn trọng đồng nghiệp HBL / Amway?"</div>
            <p class="qa-a">Ở mình nhiều người hay mở miệng là thích tranh cãi hơn thua — nhưng đội ngũ của chúng ta chọn cách <strong>văn minh hơn, lịch sự hơn</strong>. <strong>HBL với Vinalink là đồng nghiệp cùng ngành</strong> chăm sóc sức khỏe, cần tôn trọng và giúp nhau cùng lan tỏa giá trị tốt đẹp. Ai thấy cơ chế nào hợp thế mạnh của mình thì <strong>cứ lựa rồi chọn</strong> trong sự vui vẻ!</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">3. "Tầm nhìn cốt lõi của Vinalink & bản chất thật sự của MLM là gì?"</div>
            <p class="qa-a">Như tâm huyết của <strong>Chủ tịch Nguyễn Xuân Hoàng</strong>: đây là <strong>kinh doanh tri thức, thông tin và giá trị</strong>, với khát vọng giúp người Việt Nam thay đổi chất lượng cuộc sống từ gốc. Bản chất cao nhất của <strong>MLM chính là Giáo dục</strong> — nâng tầm tư duy, sức khỏe và năng lực lãnh đạo cho từng con người.</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">4. "Tâm thế bán lẻ thế nào để khách trân trọng giá trị sản phẩm?"</div>
            <p class="qa-a"><strong>Đừng mang tư duy bán hàng kiểu cho tặng hay hạ giá!</strong> Thứ cho không người ta thường ít trân trọng và uống bữa đực bữa cái nên không thấy kết quả. <strong>Muốn người ta biết sản phẩm mình tốt thế nào, hãy bán đúng giá trị cao cấp của nó</strong> và chăm sóc sát để khách dùng đủ <strong>7 ngày liên tục</strong> tự cảm nhận sự thay đổi của cơ thể.</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">5. "Đa cấp có đáng ngại không? Sao tin công ty Việt Nam?"</div>
            <p class="qa-a">Không hiểu bản chất mới ngại đa cấp! Tiếp thị mạng lưới là <strong>bán thông tin & chia sẻ trải nghiệm thật</strong>, cắt khâu trung gian để trả thưởng trực tiếp cho nhà phân phối. Ở xã hội nào phải theo luật nước đó: Việt Nam đã lọc từ hàng trăm công ty nay chỉ còn <strong>~14 doanh nghiệp được cấp phép hợp pháp</strong> — Vinalink Group tồn tại bền vững từ năm 2006 với nhà máy, viện nghiên cứu và hóa đơn đỏ minh bạch.</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">6. "Bạn tôi đang làm HBL / Amway thì đặt câu hỏi thế nào cho tinh tế?"</div>
            <p class="qa-a">Tuyệt đối không chê sản phẩm của họ! Chỉ đặt 1 câu hỏi chân thành: <em>"Khi anh chọn công ty đó, anh chọn <strong>xây dựng lối sống khỏe/bán lẻ</strong> hay chọn <strong>xây dựng hệ thống dòng tiền tự do</strong>?"</em> Nếu họ muốn xây hệ thống ít áp lực hơn, không bị đồng cấp và tầng đáy có tiền ngay (2 Vàng = 4.9tr), hãy gửi họ xem bảng so sánh ở trên!</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">7. "Vào gói Vàng ~25 triệu có phải đóng tiền rủi ro không?"</div>
            <p class="qa-a"><strong>Hoàn toàn KHÔNG!</strong> Bạn khởi đầu ID <strong>0 đồng</strong>, không cần bỏ 1 cục ngay. 25 triệu là <strong>bạn mua sản phẩm chăm sóc sức khỏe cho chính mình và gia đình</strong> (tích lũy cộng dồn 1–3 tháng): vừa có sức khỏe hoàn hảo, vừa sở hữu vĩnh viễn vị trí NPP Vàng hưởng trọn 7 khoản hoa hồng!</p>
          </div>

          <div class="qa-card">
            <div class="qa-q">8. "Tôi không giỏi bán hàng, chưa biết gì có làm được không?"</div>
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

    const bottomCopy = document.getElementById("btn-copy-lk-bottom");
    if (bottomCopy) bottomCopy.onclick = copyShareUrl;
  }

  const topCopy = document.getElementById("btn-copy-lk-link");
  if (topCopy) topCopy.onclick = copyShareUrl;

  render();
})();
