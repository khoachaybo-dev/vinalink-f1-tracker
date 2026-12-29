/* ============================================================================
   The Secret — Cài Đặt Lại Não Bộ & 3 Thời Điểm Vàng Mỗi Ngày
   Shared localStorage key 'vnl_brain_mindset_v1' with Leader Home & LKNM
   ============================================================================ */

(() => {
  "use strict";

  const STORAGE_KEY = "vnl_brain_mindset_v1";

  const PRESET_MANTRAS = [
    {
      id: "manager",
      label: "🎯 Khẩu lệnh Manager 03/2027 (Anh Khoa)",
      text: "Khoa sẽ lên chức Manager vào tháng 3/2027; có mức lương thụ động 20 triệu/tháng, được đi chơi thoải mái vẫn có tiền, có người yêu thương mình đi với mình.",
    },
    {
      id: "wealth",
      label: "💰 Tuyên bố Giàu Có (The Secret)",
      text: "Tôi chưa bao giờ nghi ngờ việc tôi là người vô cùng giàu có 1 giây 1 phút nào hết! Mọi nguồn lực tài chính, mọi cơ hội và những F1 xuất sắc đang ở xung quanh tôi!",
    },
    {
      id: "youth",
      label: "⚡ Tuổi Tâm Trí 18–20 & Khỏe Mạnh",
      text: "Tôi đang ở độ tuổi tâm trí rực rỡ nhất 18–20 tuổi; tôi khỏe mạnh, tràn đầy năng lượng, tự tin, thu hút những con người tuyệt vời và không một ai cướp đi giấc mơ của tôi!",
    },
  ];

  const DEFAULT_MANTRA = PRESET_MANTRAS[0].text;

  const SLOTS = [
    {
      key: "morning",
      icon: "🌅",
      title: "Thời điểm vàng 1: Vừa thức dậy buổi sáng",
      desc: "Ngay khi vừa mở mắt, não bộ còn ở sóng Alpha — đọc to khẩu lệnh 3 lần bằng cảm xúc hân hoan trước khi cầm điện thoại lướt tin!",
      defaultTime: "06:00",
    },
    {
      key: "noon",
      icon: "☀️",
      title: "Thời điểm vàng 2: Sau khi ăn buổi trưa",
      desc: "Nạp lại tần số năng lượng tích cực, hình dung rõ mục tiêu Manager 03/2027, dòng tiền 20 triệu/tháng và kích hoạt bộ lọc RAS tìm cơ hội.",
      defaultTime: "12:30",
    },
    {
      key: "night",
      icon: "🌙",
      title: "Thời điểm vàng 3: Trước khi nhắm mắt đi ngủ",
      desc: "Khi ngủ ý thức tắt nhưng tiềm thức chạy mạnh nhất 24/7 — mỉm cười biết ơn và đọc khẩu lệnh để tiềm thức vận hành suốt 7–8 tiếng giấc ngủ sâu.",
      defaultTime: "22:00",
    },
  ];

  const SIX_LAWS = [
    {
      num: 1,
      title: "Tính phi thời gian & không gian",
      desc: "Tiềm thức chỉ tồn tại ở khoảnh khắc NGAY BÂY GIỜ (Let's enjoy the moment!). Nó không phân biệt quá khứ hay tương lai.",
      example: "Nghĩ lại nỗi đau năm 3 tuổi thì tim nhói đau ngay lúc này. Ngược lại, hình dung mục tiêu Manager 03/2027 hay 10 năm tới thành công → cảm xúc vui sướng, hân hoan xuất hiện NGAY BÂY GIỜ!",
    },
    {
      num: 2,
      title: "Mù lòa trước từ phủ định (“Không”, “Đừng”, “Chưa”)",
      desc: "Tiềm thức chuyển ngôn từ thành hình ảnh trực quan và luôn “đồng ý & cho thêm” đúng từ khóa chính — bỏ qua hoàn toàn chữ KHÔNG.",
      example: "Nói “Tôi KHÔNG muốn nghèo” → tiềm thức bỏ chữ “không”, hiện lên hình ảnh nhà tranh, thiếu ăn, nợ nần và tiếp tục thu hút chữ “nghèo”! Hãy đổi sang ngôn từ khẳng định 100%.",
    },
    {
      num: 3,
      title: "Cơ chế tự động hóa tuyệt đối",
      desc: "Một khi suy nghĩ, hành động hay niềm tin đã lọt vào tiềm thức, nó lập tức biến thành phản xạ tự động chạy ngầm không cần xin phép ý thức.",
      example: "Biết rõ thức khuya lướt TikTok hay uống quá nhiều cà phê là không tốt, nhưng tiềm thức vẫn tự động điều khiển ta làm theo thói quen cũ.",
    },
    {
      num: 4,
      title: "Vận hành liên tục 24/7 — không bao giờ nghỉ",
      desc: "Khi bạn đang ngủ, ý thức tạm thời tắt nhưng tiềm thức hoạt động mạnh nhất để sắp xếp thông tin, sửa chữa tế bào và phát ra từ trường thu hút hoàn cảnh tương ứng.",
      example: "Khi thất tình lại thích nghe nhạc buồn (“Trái tim bên lề”, “Tình lỡ cách xa”) → nạp thêm dữ liệu buồn vào kho lưu trữ. Hãy chọn lọc thông tin tích cực mỗi ngày!",
    },
    {
      num: 5,
      title: "In dấu bằng sự lặp đi lặp lại (Tần số = Chân lý)",
      desc: "Tiềm thức giống một “em bé ngoan”: không tranh luận, không phân tích đúng/sai. Bất kỳ điều gì lặp đi lặp lại đủ nhiều sẽ trở thành CHÂN LÝ và mật mã cuộc đời.",
      example: "Ứng dụng dạy con & đội ngũ: khen lặp lại “Mẹ tự hào về con” thì con càng học giỏi; ngược lại chê bai lặp lại sẽ lập trình sự tự ti. Mỗi sáng/đêm hãy lặp lại khẩu lệnh & vẽ chân dung F1!",
    },
    {
      num: 6,
      title: "Xu hướng tự điền kịch bản nỗi sợ",
      desc: "Vì chức năng nguyên thủy là bảo vệ sinh mạng, trước điều chưa rõ ràng tiềm thức sẽ lục tìm tổn thương cũ để vẽ kịch bản xấu nhất nhằm ngăn bạn hành động.",
      example: "“Link này có lùa gà không?”, “Họ làm được chắc gì mình làm được?”, “Người yêu chưa nhắn tin chắc đang đi với ai?” — tất cả vì từ nhỏ từ ta nghe nhiều nhất là chữ KHÔNG và sự đe dọa.",
    },
  ];

  const REFRAME_PAIRS = [
    {
      bad: "❌ Tôi không muốn nghèo / không muốn nợ nần",
      good: "✅ Tôi vô cùng giàu có, dư dả tài chính; dòng tiền 20 triệu/tháng chảy về đều đặn!",
    },
    {
      bad: "❌ Tôi không muốn bệnh tật / không muốn già yếu",
      good: "✅ Tôi khỏe mạnh từng tế bào, tràn đầy năng lượng ở tuổi tâm trí rực rỡ 18–20 tuổi!",
    },
    {
      bad: "❌ Tôi sợ không tuyển được F1 / sợ bị từ chối",
      good: "✅ Tôi tuyển người nhẹ nhàng như hơi thở; mỗi tháng thu hút F1 khao khát & đồng hành cùng mình!",
    },
  ];

  const RAS_RAW_TEXT =
    "FINISHED FILES ARE THE RESULT OF YEARS OF SCIENTIFIC STUDY COMBINED WITH THE EXPERIENCE OF YEARS.";

  const FLASH_SCENES = [
    {
      id: "manager",
      emoji: "🏆",
      shortTitle: "Manager T03/2027",
      headline: "MANAGER THÁNG 03/2027 — ĐÃ HOÀN THÀNH!",
      sub: "Hình dung trong tích tắc: Bước lên sân khấu nhận danh hiệu Manager, nụ cười rạng rỡ & cả đội ngũ vỗ tay chúc mừng!",
    },
    {
      id: "income",
      emoji: "💰",
      shortTitle: "+20 Triệu Thụ Động",
      headline: "TING TING: +20.000.000đ THU NHẬP THỤ ĐỘNG!",
      sub: "Hình dung trong tích tắc: Tin nhắn ngân hàng báo +20 triệu/tháng đều đặn từ hệ thống Vinalink tự vận hành!",
    },
    {
      id: "freedom",
      emoji: "✈️",
      shortTitle: "Đi Chơi & Yêu Thương",
      headline: "TỰ DO ĐI CHƠI — CÓ NGƯỜI YÊU THƯƠNG BÊN CẠNH!",
      sub: "Hình dung trong tích tắc: Chuyến du lịch bình an, vui vẻ, thoải mái thời gian cùng người yêu thương mà dòng tiền vẫn chảy về!",
    },
  ];

  function dateKey(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadStore() {
    const tk = dateKey();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const history = raw.history && typeof raw.history === "object" ? raw.history : {};
      const checks =
        raw.date === tk && raw.checks
          ? raw.checks
          : history[tk] || { morning: false, noon: false, night: false };
      history[tk] = checks;
      return {
        mantra: raw.mantra || DEFAULT_MANTRA,
        date: tk,
        checks,
        history,
        streak: Number(raw.streak) || 0,
        lastFullDate: raw.lastFullDate || "",
        times: raw.times || { morning: "06:00", noon: "12:30", night: "22:00" },
      };
    } catch (_) {
      const checks = { morning: false, noon: false, night: false };
      return {
        mantra: DEFAULT_MANTRA,
        date: tk,
        checks,
        history: { [tk]: checks },
        streak: 0,
        lastFullDate: "",
        times: { morning: "06:00", noon: "12:30", night: "22:00" },
      };
    }
  }

  function saveStore(s) {
    s.history[s.date] = s.checks;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch (_) {}
  }

  function getActiveSlotKey() {
    const h = new Date().getHours();
    if (h >= 4 && h < 11) return "morning";
    if (h >= 11 && h < 17) return "noon";
    return "night";
  }

  function getGreetingLabel() {
    const k = getActiveSlotKey();
    if (k === "morning") return "🌅 Chào buổi sáng — Đúng giờ vàng #1: Vừa thức dậy!";
    if (k === "noon") return "☀️ Buổi trưa năng lượng — Giờ vàng #2: Sau khi ăn trưa!";
    return "🌙 Buổi tối bình an — Giờ vàng #3: Trước khi nhắm mắt đi ngủ!";
  }

  const state = {
    store: loadStore(),
    editing: false,
    ritualStep: 0,
    rasGuess: null, // null | number
    flashSceneId: "manager",
    flashActive: false,
    flashCountToday: 0,
  };

  function showToast(msg) {
    const el = document.getElementById("nb-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function speakText(text, times = 1) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt này chưa hỗ trợ đọc giọng nói.");
      return;
    }
    window.speechSynthesis.cancel();
    for (let i = 0; i < times; i++) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "vi-VN";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  }

  function downloadIcs() {
    const s = state.store;
    const safeDesc = String(s.mantra || DEFAULT_MANTRA).replace(/\r?\n/g, " ").replace(/([,;\\])/g, "\\$1");
    const today = dateKey().replace(/-/g, "");
    const makeEvt = (uid, hhmmStr, summary) => {
      const [hh, mm] = (hhmmStr || "06:00").split(":").map((x) => parseInt(x, 10) || 0);
      const endMin = hh * 60 + mm + 5;
      const eh = String(Math.floor(endMin / 60) % 24).padStart(2, "0");
      const em = String(endMin % 60).padStart(2, "0");
      const sh = String(hh).padStart(2, "0");
      const sm = String(mm).padStart(2, "0");
      return [
        "BEGIN:VEVENT",
        `UID:${uid}@vinalink.khoachaybo.com`,
        `DTSTART;TZID=Asia/Ho_Chi_Minh:${today}T${sh}${sm}00`,
        `DTEND;TZID=Asia/Ho_Chi_Minh:${today}T${eh}${em}00`,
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
    };

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Vinalink Team Khoa//Cai Dat Nao Bo//VI",
      makeEvt("nb-morning", s.times.morning, "🌅 Cài đặt não bộ (Vừa thức dậy sáng)"),
      makeEvt("nb-noon", s.times.noon, "☀️ Cài đặt não bộ (Sau khi ăn trưa)"),
      makeEvt("nb-night", s.times.night, "🌙 Cài đặt não bộ (Trước khi nhắm mắt đi ngủ)"),
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Cai_Dat_Nao_Bo_3_Thoi_Diem_Vang.ics";
    a.click();
    showToast("📅 Đã tải lịch nhắc 3 thời điểm vàng (.ics) — mở trên điện thoại để thêm vào Lịch!");
  }

  function renderLast14Days() {
    const cells = [];
    const todayStr = dateKey();
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = dateKey(d);
      const rec = state.store.history[k] || {};
      const cnt = SLOTS.filter((s) => rec[s.key]).length;
      const cls = cnt === 3 ? "full" : cnt > 0 ? "partial" : "";
      const label = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
      cells.push(`
        <div class="day-cell ${cls} ${k === todayStr ? "is-today" : ""}">
          <div>${label}</div>
          <div class="mono" style="margin-top:2px;font-size:12px">${cnt === 3 ? "⭐ 3/3" : `${cnt}/3`}</div>
        </div>
      `);
    }
    return cells.join("");
  }

  function renderRasSentence() {
    if (state.rasGuess === null) {
      return esc(RAS_RAW_TEXT);
    }
    return esc(RAS_RAW_TEXT).replace(/F/g, '<span class="ras-f-hit">F</span>');
  }

  function render() {
    const app = document.getElementById("nb-app");
    if (!app) return;
    const s = state.store;
    const activeKey = getActiveSlotKey();
    const doneCount = SLOTS.filter((x) => s.checks[x.key]).length;

    const ritualTexts = {
      1: { title: "Lần 1/3 · Đọc to & rõ từng chữ (Ý thức ra lệnh)", hint: "Đặt tay lên ngực trái (trái tim phát lực hút gấp 8.000 lần não bộ!), đọc vang khẩu lệnh tự tin, dứt khoát." },
      2: { title: "Lần 2/3 · Hình dung sống động bằng cảm xúc (Mở khóa tiềm thức)", hint: "Nhắm nhẹ mắt thấy rõ ngày nhận danh hiệu Manager T03/2027, dòng tiền thụ động +20 triệu/tháng và chuyến đi chơi cùng người yêu thương!" },
      3: { title: "Lần 3/3 · Mỉm cười biết ơn & tin tuyệt đối 100% (Kích hoạt RAS)", hint: "Cảm nhận như điều đó đã thành sự thật ngay bây giờ — bấm hoàn thành để khóa tần số vào tiềm thức!" },
    };

    app.innerHTML = `
      <!-- ================================================================
           PHẦN A: THỰC HÀNH HÀNG NGÀY — KHẨU LỆNH & 3 THỜI ĐIỂM VÀNG
           ================================================================ -->
      <section class="nb-hero" id="sec-practice">
        <div class="nb-greeting-row">
          <span class="nb-time-pill">${getGreetingLabel()}</span>
          <span class="nb-streak-pill">🔥 Chuỗi ${s.streak} ngày · Hôm nay ${doneCount}/3</span>
        </div>

        ${
          state.editing
            ? `
              <form id="nb-edit-form" style="margin-bottom:14px;display:flex;flex-direction:column;gap:10px">
                <textarea class="nb-textarea" name="mantra">${esc(s.mantra)}</textarea>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <button type="submit" class="nb-btn nb-btn-gold">💾 Lưu khẩu lệnh</button>
                  <button type="button" class="nb-btn nb-btn-glass" data-act="reset-mantra">↩️ Khẩu lệnh chuẩn Anh Khoa</button>
                  <button type="button" class="nb-btn nb-btn-glass" data-act="cancel-edit">Hủy</button>
                </div>
              </form>
            `
            : `<blockquote class="nb-mantra-box">“${esc(s.mantra)}”</blockquote>`
        }

        <div class="nb-preset-bar">
          ${PRESET_MANTRAS.map(
            (p) => `
              <button type="button" class="nb-preset-chip ${s.mantra === p.text ? "active" : ""}" data-preset="${p.id}">
                ${p.label}
              </button>
            `
          ).join("")}
        </div>

        <div class="nb-hero-controls">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="nb-btn nb-btn-gold" data-act="start-ritual">
              ${state.ritualStep > 0 ? "🔄 Đang thực hành 3 lần..." : "▶️ Bắt đầu nghi thức đọc 3 lần"}
            </button>
            <button type="button" class="nb-btn nb-btn-glass" data-act="speak">🔊 Nghe đọc to</button>
            <button type="button" class="nb-btn nb-btn-glass" data-act="fire-flash">⚡ Flash 2 giây</button>
          </div>
          <button type="button" class="nb-btn nb-btn-glass" data-act="toggle-edit">✏️ Sửa khẩu lệnh</button>
        </div>

        ${
          state.ritualStep > 0
            ? `
              <div class="ritual-banner">
                <div class="ritual-step-title">${ritualTexts[state.ritualStep].title}</div>
                <div class="ritual-step-hint">${ritualTexts[state.ritualStep].hint}</div>
                <div style="margin-top:12px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
                  ${
                    state.ritualStep < 3
                      ? `<button type="button" class="nb-btn nb-btn-gold" data-act="next-ritual">Tiếp sang Lần ${state.ritualStep + 1}/3 →</button>`
                      : `<button type="button" class="nb-btn nb-btn-gold" data-act="finish-ritual">✅ Hoàn thành & Tick giờ vàng hiện tại!</button>`
                  }
                  <button type="button" class="nb-btn nb-btn-glass" data-act="stop-ritual">Đóng</button>
                </div>
              </div>
            `
            : ""
        }
      </section>

      <!-- Check-in 3 Thời Điểm Vàng -->
      <section class="nb-card">
        <h2 class="nb-card-title">⏰ Check-in 3 Thời Điểm Vàng Hôm Nay (${doneCount}/3)</h2>
        <p class="nb-card-sub">Hoàn thành đủ cả 3 khung giờ sáng – trưa – tối mỗi ngày để lập trình thói quen tiềm thức không đứt quãng.</p>

        <div class="slots-stack">
          ${SLOTS.map((slot) => {
            const isDone = Boolean(s.checks[slot.key]);
            const isNow = slot.key === activeKey;
            return `
              <button type="button" class="slot-btn ${isDone ? "done" : isNow ? "active-now" : ""}" data-toggle-slot="${slot.key}">
                <div style="display:flex;align-items:center;gap:13px;min-width:0;flex:1">
                  <div class="slot-icon">${slot.icon}</div>
                  <div>
                    <div style="font-weight:800;font-size:15px">
                      ${slot.title}
                      ${isNow && !isDone ? `<span style="margin-left:6px;padding:2px 8px;border-radius:999px;background:var(--gold-soft);color:var(--gold);font-size:11px">● Đang đến giờ vàng</span>` : ""}
                    </div>
                    <div style="font-size:12.5px;color:var(--text-sec);margin-top:2px">${slot.desc}</div>
                  </div>
                </div>
                <span class="slot-check">${isDone ? "✓" : ""}</span>
              </button>
            `;
          }).join("")}
        </div>
      </section>

      <!-- 14-Day Streak + Alarm (.ics) -->
      <section class="nb-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <h2 class="nb-card-title" style="margin-bottom:2px">🔥 Chuỗi 14 Ngày &amp; Lịch Nhắc Điện Thoại (.ics)</h2>
            <p class="nb-card-sub" style="margin:0">Mỗi ngày đạt <strong>⭐ 3/3</strong> sẽ sáng màu vàng và nối dài chuỗi kỷ luật của bạn.</p>
          </div>
          <span class="mono" style="font-size:16px;font-weight:800;color:var(--primary)">Chuỗi: ${s.streak} ngày</span>
        </div>
        <div class="history-grid" style="margin-bottom:18px">${renderLast14Days()}</div>

        <div style="padding-top:16px;border-top:1px solid var(--border)">
          <div style="font-weight:800;font-size:14.5px;margin-bottom:8px">🔔 Cài nhắc nhở 3 khung giờ lặp hằng ngày lên iPhone / Android / Google Calendar</div>
          <div class="alarm-grid">
            <label class="alarm-field">
              🌅 Giờ sáng (vừa thức dậy)
              <input class="nb-input mono" type="time" data-time-key="morning" value="${esc(s.times.morning)}" />
            </label>
            <label class="alarm-field">
              ☀️ Giờ trưa (sau khi ăn)
              <input class="nb-input mono" type="time" data-time-key="noon" value="${esc(s.times.noon)}" />
            </label>
            <label class="alarm-field">
              🌙 Giờ tối (trước khi ngủ)
              <input class="nb-input mono" type="time" data-time-key="night" value="${esc(s.times.night)}" />
            </label>
          </div>
          <button type="button" class="nb-btn nb-btn-primary" style="width:100%;padding:11px" data-act="download-ics">
            📅 Tải lịch nhắc 3 thời điểm vàng (.ics) về điện thoại
          </button>
        </div>
      </section>

      <!-- ================================================================
           PHẦN B: GIÁO TRÌNH THE SECRET — CÀI ĐẶT LẠI NÃO BỘ (ĐẦY ĐỦ 6 BUỔI)
           ================================================================ -->
      <div class="nb-divider-banner">
        <div>
          <h2>📚 The Secret — Cài Đặt Lại Não Bộ (Bản Chuyên Sâu)</h2>
          <p>Tổng hợp đầy đủ kiến thức thực chiến từ chuỗi đào tạo <strong>EMC LAVA · The Secret</strong>: vì sao đọc khẩu lệnh bằng cảm xúc lại mở khóa tiềm thức 95% và kích hoạt bộ lọc RAS thu hút đúng người, đúng tiền, đúng cơ hội!</p>
        </div>
        <a href="#sec-ras" class="nb-btn nb-btn-gold">🎮 Thử game bộ lọc RAS ↓</a>
      </div>

      <!-- 1. Não Bộ Phát Điện & Trái Tim Hút Gấp 8.000 Lần -->
      <section class="nb-card" id="sec-heart-brain">
        <span class="nb-sec-kicker">Phần 1 · Khoa học năng lượng</span>
        <h2 class="nb-card-title">⚡ Não Bộ Phát Điện Từ Trường — Trái Tim Hút Mạnh Gấp 8.000 Lần!</h2>
        <p class="nb-card-sub"><strong>95% cuộc đời</strong> của chúng ta đang vận hành theo niềm tin cũ trong quá khứ. Tiềm thức không phân biệt thật hay giả — nó tin hoàn toàn vào những gì bạn nạp vào tâm trí mỗi ngày.</p>

        <div class="two-col">
          <article class="visual-card">
            <img src="assets/nao-bo/heart-magnet.jpg" alt="Trái tim tạo lực hút gấp 8.000 lần não bộ" loading="lazy" />
            <div class="visual-body">
              <h3>❤️ Trái Tim = Nam Châm Khổng Lồ (Gấp 8.000 Lần Não!)</h3>
              <p style="margin:0">
                Mỗi suy nghĩ là tín hiệu điện sinh học chạy qua <strong>86 tỷ neuron thần kinh</strong> biến não bộ thành <em>bộ phát điện từ trường</em> (người bên cạnh chưa nói ta vẫn cảm nhận được năng lượng của họ).
                Nhưng <strong>lực hút từ trường của Trái Tim mạnh gấp 8.000 lần Não Bộ</strong> → <strong>Cảm xúc &gt;&gt;&gt; Lý trí!</strong>
              </p>
            </div>
          </article>

          <article class="visual-card">
            <img src="assets/nao-bo/electromagnetic-wave.jpg" alt="Dấu vết điện từ trường gửi vào vũ trụ" loading="lazy" />
            <div class="visual-body">
              <h3>🌌 Dấu Vết Điện Từ Gửi Vào Vũ Trụ</h3>
              <p style="margin:0">
                Bạn <strong>không thu hút</strong> những gì bạn chỉ nghĩ bằng não — mà bạn thu hút chính xác những gì bạn <strong>CẢM NHẬN từ trái tim</strong>.
                Sự kết hợp giữa <strong>Suy nghĩ rõ ràng (Não)</strong> + <strong>Cảm xúc rung động thật sự (Tim)</strong> tạo thành dấu vết điện từ riêng của bạn phát ra vũ trụ!
              </p>
            </div>
          </article>
        </div>

        <div class="book-grid">
          <img class="book-cover" src="assets/nao-bo/the-secret-book.jpg" alt="Bìa sách The Secret - Bí Mật của Rhonda Byrne" loading="lazy" />
          <div>
            <span class="nb-sec-kicker gold" style="margin-bottom:4px">📖 Sách gối đầu giường &amp; Câu chuyện thực tế</span>
            <h3 style="margin:2px 0 4px;font-size:16.5px;font-weight:800">The Secret (Bí Mật) — Rhonda Byrne</h3>
            <div class="book-meta">
              <span class="meta-tag">Tác giả: Rhonda Byrne (Úc)</span>
              <span class="meta-tag">Xuất bản: 2006</span>
              <span class="meta-tag">Dịch giả: Nguyễn Phúc Quang Ngọc</span>
              <span class="meta-tag">NXB Thế Giới · ~239k–298k</span>
            </div>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-sec)">
              <strong>Minh chứng sống từ Leader Jenny (EMC LAVA):</strong> từng bị tim bẩm sinh, âm nợ hơn <strong>4 tỷ đồng</strong>, phải sống trong căn phòng nhỏ cải tạo lại từ một nhà vệ sinh ở Tân Bình (TP.HCM) và từng muốn buông xuôi — nhưng nhờ cài đặt lại não bộ theo nguyên lý <em>The Secret</em> đã đảo ngược hoàn toàn cuộc đời &amp; dẫn dắt hệ thống mạnh mẽ.
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="nb-btn nb-btn-sm nb-btn-ghost" href="https://www.youtube.com/watch?v=FvXNYbeOgnM" target="_blank" rel="noopener">▶️ Xem câu chuyện thực tế (YouTube)</a>
              <a class="nb-btn nb-btn-sm nb-btn-ghost" href="https://canva.link/5739n8qd8g41axt" target="_blank" rel="noopener">🎨 Mở slide Canva bài học</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Ý Thức 5% vs Tiềm Thức 95% & Mô Hình Con Tàu Não Bộ -->
      <section class="nb-card" id="sec-ship">
        <span class="nb-sec-kicker">Phần 2 · Cấu trúc tâm trí</span>
        <h2 class="nb-card-title">🚢 Ý Thức (5%) vs Tiềm Thức (95%) — Mô Hình Con Tàu Não Bộ</h2>
        <p class="nb-card-sub">Vì sao rất nhiều người hô hào “tôi muốn giàu, tôi sẽ kỷ luật” nhưng chỉ vài ngày lại kiệt sức bỏ cuộc? Bí mật nằm ở cuộc chiến giữa 5% Ý thức và 95% Tiềm thức!</p>

        <div class="two-col">
          <article class="visual-card">
            <img class="contain-img" src="assets/nao-bo/conscious-subconscious.jpg" alt="Ý thức 5% và Tiềm thức 95%" loading="lazy" />
            <div class="visual-body">
              <h3>🧠 Tiềm Thức (95%) — Hệ Điều Hành Ngầm</h3>
              <p style="margin:0">
                Là kho lưu trữ khổng lồ chứa trọn bộ ký ức, cảm xúc, thói quen từ khi sinh ra và quyết định <strong>95% cuộc đời</strong>.
                Tâm trí không hề biết tuổi sinh học là bao nhiêu — dù <strong>tuổi sinh học 44 tuổi</strong>, hãy luôn cài đặt <strong>tuổi tâm trí rực rỡ nhất 18–20 tuổi</strong> để năng lượng luôn tươi trẻ, bứt phá!
              </p>
            </div>
          </article>

          <article class="visual-card">
            <img class="contain-img" src="assets/nao-bo/prefrontal-cortex.jpg" alt="Vỏ não trước trán - Ý thức 5-10%" loading="lazy" />
            <div class="visual-body">
              <h3>⚙️ Ý Thức (5–10%) — Vỏ Não Trước Trán</h3>
              <p style="margin:0">
                Tiếp xúc thế giới qua 5 giác quan; phân tích logic, con số, ra quyết định có chủ đích (chọn dậy học thay vì ngủ nướng, dọn bàn ngăn nắp).
                <strong>Nhược điểm:</strong> nguồn tài nguyên có hạn, đốt <strong>Glucose</strong> cực lớn → lo lắng/ép bản thân làm việc không thích sẽ nhanh tụt cân, hoa mắt, kiệt sức và bỏ cuộc!
              </p>
            </div>
          </article>
        </div>

        <div class="ship-grid">
          <div class="ship-role captain">
            <h4>👨‍✈️ 1. Thuyền Trưởng = Ý Thức (5%)</h4>
            Đứng trên boong tàu quan sát thế giới bên ngoài, phân tích dữ liệu, chọn mục tiêu &amp; phát mệnh lệnh xuống dưới.
          </div>
          <div class="ship-role crew">
            <h4>⚙️ 2. Thủy Thủ Đoàn &amp; Động Cơ = Tiềm Thức (95%)</h4>
            Ở dưới khoang máy, không tiếp xúc trực tiếp bên ngoài, không tranh luận đúng/sai — tuyệt đối vận hành con tàu 24/7 và <strong>LUÔN LUÔN THẮNG</strong>!
          </div>
          <div class="ship-role navigator">
            <h4>🔭 3. Vị Hoa Tiêu Trên Cột Buồm = Bộ Lọc RAS</h4>
            Cầm kính viễn vọng quét đại dương thông tin bên ngoài để lọc đúng con người, hoàn cảnh, cơ hội khớp tần số khoang máy rồi báo về thuyền trưởng.
          </div>
        </div>

        <div class="conflict-box">
          <strong>⚠️ Xung đột chí mạng khiến cuộc đời xoay vòng:</strong> Thuyền trưởng (Ý thức 5%) hét lớn muốn lái sang <strong>hướng Đông</strong> (giàu có, thành công, tự do), nhưng Thủy thủ đoàn (Tiềm thức 95%) lại quen sợ giông bão, tự ti, nghi ngờ nên âm thầm bẻ lái sang <strong>hướng Tây</strong>. Kết quả: 3 năm trước thiếu tiền, 3–5 năm sau vẫn giậm chân tại chỗ vì <strong>95% luôn thắng 5%</strong>!
        </div>
      </section>

      <!-- 3. 6 Quy Luật Quái Vật Của Tiềm Thức -->
      <section class="nb-card" id="sec-6-laws">
        <span class="nb-sec-kicker gold">Phần 3 · 6 Quy Luật Bất Biến</span>
        <h2 class="nb-card-title">🧩 6 Quy Luật “Quái Vật” Không Đổi Của Tiềm Thức</h2>
        <p class="nb-card-sub">Gọi là “quái vật” vì ngay cả khi lý trí biết rõ một thói quen không tốt, tiềm thức vẫn tự động chạy theo đúng 6 quy luật dưới đây:</p>

        <div class="laws-grid">
          ${SIX_LAWS.map(
            (law) => `
              <article class="law-card">
                <div class="law-head">
                  <span class="law-num">${law.num}</span>
                  <div class="law-title">${law.title}</div>
                </div>
                <p class="law-desc">${law.desc}</p>
                <div class="law-example"><strong>Ví dụ:</strong> ${law.example}</div>
              </article>
            `
          ).join("")}
        </div>

        <div style="margin-top:18px">
          <div style="font-weight:800;font-size:14.5px;margin-bottom:6px">🔄 Thực hành Luật #2: Đổi ngôn từ PHỦ ĐỊNH → KHẲNG ĐỊNH ngay hôm nay</div>
          <div class="reframe-list">
            ${REFRAME_PAIRS.map(
              (r) => `
                <div class="reframe-row">
                  <div class="reframe-bad">${r.bad}</div>
                  <div style="font-weight:800;color:var(--text-muted);text-align:center">→</div>
                  <div class="reframe-good">${r.good}</div>
                </div>
              `
            ).join("")}
          </div>
        </div>

        <div class="khoa-declaration">
          <div style="font-size:12px;font-weight:800;letter-spacing:0.04em;text-transform:uppercase;opacity:0.9">💎 Khẩu lệnh ra lệnh cho tiềm thức mỗi sáng &amp; mỗi đêm (Luật #5)</div>
          <blockquote>“Tôi chưa bao giờ nghi ngờ việc tôi là người vô cùng giàu có 1 giây 1 phút nào hết! Mọi nguồn lực tài chính, mọi cơ hội đang ở xung quanh tôi!”</blockquote>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="nb-btn nb-btn-sm nb-btn-gold" data-act="speak-wealth">🔊 Nghe đọc câu này</button>
            <button type="button" class="nb-btn nb-btn-sm nb-btn-glass" data-preset="wealth">⬆️ Đặt làm khẩu lệnh chính ở trên</button>
          </div>
        </div>
      </section>

      <!-- 4. Bộ Lọc Tự Động RAS + Mini-Game Đếm Chữ F -->
      <section class="nb-card" id="sec-ras">
        <span class="nb-sec-kicker indigo">Phần 4 · Hệ Thống Lưới Hoạt Hóa (RAS)</span>
        <h2 class="nb-card-title">🔭 RAS — Bộ Lọc Tự Động Của Não Bộ &amp; Thử Thách Đếm Chữ F</h2>
        <p class="nb-card-sub">Khoa học thần kinh tìm ra cơ quan nằm ở cuống não mang tên <strong>RAS (Reticular Activating System)</strong> — “người gác cổng thực tại” quyết định bạn nhìn thấy cơ hội hay chỉ thấy rủi ro!</p>

        <!-- Interactive F-Count Mini-Game -->
        <div class="ras-game-box">
          <div style="font-weight:800;font-size:15px;color:var(--indigo)">🎮 Mini-Test 10 Giây: Đọc nhanh 1 lần và đếm xem câu dưới đây có BAO NHIÊU chữ “F”?</div>
          <div class="ras-sentence">${renderRasSentence()}</div>
          <div class="ras-choices">
            ${[3, 4, 5, 6]
              .map(
                (n) => `
                  <button type="button" class="nb-btn ${state.rasGuess === n ? "nb-btn-primary" : ""}" data-ras-guess="${n}">
                    ${n} chữ F
                  </button>
                `
              )
              .join("")}
            ${
              state.rasGuess !== null
                ? `<button type="button" class="nb-btn nb-btn-ghost" data-ras-reset="1">🔄 Chơi lại</button>`
                : ""
            }
          </div>
          ${
            state.rasGuess !== null
              ? `
                <div class="ras-result">
                  ${
                    state.rasGuess === 6
                      ? `<strong>🎉 Chuẩn xác! Có đúng 6 chữ F!</strong> Rất ít người đếm đủ cả 6 ngay lần đầu.`
                      : `<strong>😮 Bạn đếm ${state.rasGuess} chữ F — nhưng đáp án thật là 6 chữ F!</strong> (Hãy nhìn các chữ <span class="ras-f-hit">F</span> được tô vàng ở trên!)`
                  }
                  <div style="margin-top:6px;color:var(--text-sec)">
                    <strong>Tại sao não hay bỏ sót 3 chữ F trong từ “OF”?</strong> Vì bộ lọc <strong>RAS</strong> tự động loại bỏ các từ nối nhỏ nó cho là “không quan trọng” (phát âm gần giống chữ V). Ngoài đời cũng y hệt: <em>cơ hội luôn nằm ngay trước mắt, nhưng nếu bạn chưa cài từ khóa vào RAS thì mắt nhìn thẳng vẫn bỏ sót!</em>
                  </div>
                </div>
              `
              : `<div style="text-align:center;font-size:12.5px;color:var(--text-muted);margin-top:8px">Bấm chọn số chữ F bạn vừa đếm được để xem cơ chế RAS hoạt động ngay trên chính não bạn!</div>`
          }
        </div>

        <div class="ras-metrics">
          <div class="ras-metric">
            <div class="ras-metric-val mono">2.000.000</div>
            <div class="ras-metric-lbl">Mẫu thông tin / giây ập vào não (172,8 GB/ngày)</div>
          </div>
          <div class="ras-metric">
            <div class="ras-metric-val mono">99,9%</div>
            <div class="ras-metric-lbl">Thông tin bị RAS chặn &amp; xóa để não không chập mạch</div>
          </div>
          <div class="ras-metric">
            <div class="ras-metric-val mono">130 mẫu/giây</div>
            <div class="ras-metric-lbl">Thông tin khớp từ khóa ưu tiên được mở cửa đi qua</div>
          </div>
        </div>

        <div class="two-col">
          <article class="visual-card">
            <img class="contain-img" src="assets/nao-bo/ras-brain.jpg" alt="Vị trí hệ thống lưới RAS ở cuống não" loading="lazy" />
            <div class="visual-body">
              <h3>📍 Vị Trí &amp; Nguyên Tắc Của RAS</h3>
              <p style="margin:0">
                RAS là mạng lưới tế bào thần kinh nằm ở <strong>cuống não</strong>, làm cổng trung gian giữa thế giới bên ngoài → Ý thức → Tiềm thức.
                RAS <strong>không có cảm xúc, không phân biệt tốt/xấu</strong> — nó vận hành mù quáng theo <strong>từ khóa ưu tiên</strong> bạn tập trung nhiều nhất (hoặc lo sợ nhất)!
              </p>
            </div>
          </article>

          <article class="visual-card">
            <img class="contain-img" src="assets/nao-bo/red-vision.jpg" alt="Ví dụ kinh điển chiếc xe Vision màu đỏ" loading="lazy" />
            <div class="visual-body">
              <h3>🛵 Ví Dụ Kinh Điển: Xe Vision Đỏ &amp; Chiếc Chìa Khóa</h3>
              <p style="margin:0">
                <strong>1. Chiếc Vision màu đỏ 40 triệu:</strong> Trước khi định mua chẳng thấy đâu; vừa chốt quyết tâm mua → ra đường thấy Vision đỏ chạy đầy đường! Vì RAS đã mở cửa cho đúng từ khóa đó.<br />
                <strong>2. Mù tạm thời khi trễ giờ:</strong> Sáng trễ làm → tiềm thức phát từ khóa “hoảng loạn” → RAS che mất khiến bạn không thấy chìa khóa nằm ngay trên bàn!
              </p>
            </div>
          </article>
        </div>
      </section>

      <!-- 5. 3 Cách Làm Việc & Cài Đặt Lại Tiềm Thức -->
      <section class="nb-card" id="sec-3-ways">
        <span class="nb-sec-kicker">Phần 5 · Ứng Dụng Thực Chiến</span>
        <h2 class="nb-card-title">🔑 3 Cách Làm Việc &amp; Lập Trình Lại Tiềm Thức</h2>
        <p class="nb-card-sub"><strong>Tiềm thức không làm việc với lời nói suông — nó chỉ làm việc với CẢM XÚC và sự lặp lại bền bỉ!</strong></p>

        <div class="three-col">
          <div class="method-card">
            <h3>1️⃣ Lặp đi lặp lại</h3>
            Lặp lại mỗi ngày 3 thời điểm vàng để thói quen tích cực chìm sâu vào vô thức. <strong>Hãy kiên định với suy nghĩ tích cực đến mức cố chấp!</strong> Khi lặp đủ nhiều, tiềm thức tự công nhận đó là chân lý.
          </div>

          <div class="method-card">
            <h3>2️⃣ Thôi miên &amp; Tự kỷ ám thị</h3>
            Tuyệt đối tin vào chính mình bất chấp người ngoài nói gì: <em>“Không một ai cướp đi giấc mơ của tôi!”</em> (Vui như thầy bói bảo không giàu được thì... không trả tiền, lắc quẻ tới khi quẻ tốt thì thôi!). Chủ động chọn niềm tin tốt đẹp để lưu vào não.
          </div>

          <div class="method-card">
            <h3>3️⃣ Trạng thái cảm xúc cao độ</h3>
            <em>“Món ngon nhớ lâu, đòn đau nhớ đời”</em> — câu chuyện cảm xúc mạnh in hằn suốt 20 năm. Vì vậy khi đọc khẩu lệnh Manager 03/2027, đừng hô hào vô cảm: hãy thả lỏng, mỉm cười và <strong>cảm nhận niềm vui thật sự từ trái tim</strong>!
          </div>
        </div>

        <div class="chain-strip">
          <div style="font-weight:800;font-size:15px">🧭 Công Thức Tạo Kết Quả Bền Vững (Đừng Để 5 Năm Chỉ Có Thời Gian Thay Đổi!)</div>
          <div class="chain-steps">
            <span class="chain-node">1. Môi trường</span>
            <span>→</span>
            <span class="chain-node">2. Suy nghĩ</span>
            <span>→</span>
            <span class="chain-node">3. Cảm xúc</span>
            <span>→</span>
            <span class="chain-node">4. Hành động</span>
            <span>→</span>
            <span class="chain-node">5. Kết quả</span>
          </div>
          <div style="font-size:13px;opacity:0.92;margin-top:10px">
            Những gì bạn đang trải qua ngay lúc này phản ánh chính tâm thức của bạn. Cài đặt lại não bộ vào <strong>3 thời điểm vàng mỗi ngày</strong> + hành động nhịp <em>“Tuyển người như hơi thở · Mời người đến ngồi nghe”</em> để đón kết quả Manager 03/2027!
          </div>
        </div>
      </section>

      <!-- 6. Kỹ Thuật #3: Ghi Đè Bằng Hình Ảnh 2 Giây (FLASH) -->
      <section class="nb-card" id="sec-flash-2s">
        <span class="nb-sec-kicker gold">Phần 6 · Kỹ Thuật Đột Phá Tốc Độ Tia Chớp</span>
        <h2 class="nb-card-title">⚡ 3. Ghi Đè Bằng Hình Ảnh 2 Giây (FLASH)</h2>
        <p class="nb-card-sub">Bí quyết “vượt rào cản Ý thức 5%” để nạp trực tiếp hình ảnh mục tiêu xuống <strong>Tiềm thức 95%</strong> mà không bị lý trí nghi ngờ hay bác bỏ:</p>

        <div class="flash-headline">
          ⚡ “1 HÌNH ẢNH ĐI KÈM VỚI CẢM XÚC CAO ĐỘ SẼ TẠO RA XUNG ĐIỆN MẠNH HƠN HÀNG NGÀN LỜI NÓI!”
        </div>

        <div class="flash-why-grid">
          <div class="flash-why-box">
            <strong>🛡️ 1. Tránh sự phản đối của Ý thức</strong>
            Khi bạn suy nghĩ quá lâu về mục tiêu lớn, Ý thức (5%) lập tức nhảy ra nghi ngờ: <em>“Liệu có làm được không? Khó lắm!”</em>. Chớp hình ảnh thật nhanh giúp đi vòng qua “người gác cổng hoài nghi” này.
          </div>
          <div class="flash-why-box">
            <strong>⚡ 2. Tốc độ tia chớp (Đúng 2 giây!)</strong>
            <strong>2 giây là quá nhanh</strong> để Ý thức không kịp hiểu chuyện gì đang xảy ra — <strong>không kịp phản biện, đánh giá hay phân biệt thật/giả</strong>. Nhờ đó hình ảnh + cảm xúc cao độ xuyên thẳng vào Tiềm thức để ghi đè lập trình cũ!
          </div>
        </div>

        <div class="flash-trainer">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <div>
              <div style="font-size:12px;font-weight:800;color:#fde047;text-transform:uppercase;letter-spacing:0.04em">⚡ Phòng Tập Bắn Flash 2 Giây Ngay Tại Đây</div>
              <div style="font-size:15.5px;font-weight:800;margin-top:2px">Chọn 1 hình ảnh mục tiêu → Mỉm cười hít sâu → Bấm bắn tia chớp đúng 2.0 giây!</div>
            </div>
            <span class="nb-streak-pill mono">⚡ Hôm nay: ${state.flashCountToday} lần Flash</span>
          </div>

          <div class="flash-scene-grid">
            ${FLASH_SCENES.map(
              (sc) => `
                <button type="button" class="flash-scene-btn ${state.flashSceneId === sc.id ? "active" : ""}" data-flash-scene="${sc.id}">
                  <div style="font-size:22px;margin-bottom:4px">${sc.emoji}</div>
                  <div style="font-weight:800;font-size:13.5px;color:#fde047">${sc.shortTitle}</div>
                  <div style="font-size:11.5px;opacity:0.86;margin-top:3px;line-height:1.4">${sc.headline}</div>
                </button>
              `
            ).join("")}
          </div>

          <button type="button" class="nb-btn nb-btn-gold" style="width:100%;padding:12px;font-size:14.5px" data-act="fire-flash">
            ⚡ Bắn Flash Hình Ảnh Đúng 2 Giây (Ghi Đè Tiềm Thức Ngay!)
          </button>
        </div>
      </section>

      ${
        state.flashActive
          ? (() => {
              const sc = FLASH_SCENES.find((x) => x.id === state.flashSceneId) || FLASH_SCENES[0];
              return `
                <div class="flash-overlay" id="nb-flash-overlay" role="dialog" aria-modal="true" aria-label="Flash 2 giây ghi đè tiềm thức">
                  <div class="flash-overlay-emoji">${sc.emoji}</div>
                  <div class="flash-overlay-title">${sc.headline}</div>
                  <div class="flash-overlay-sub">${sc.sub}</div>
                  <div class="flash-bar-track"><div class="flash-bar-fill"></div></div>
                  <div style="margin-top:10px;font-size:12.5px;font-weight:800;color:#fde047;letter-spacing:0.06em">⚡ FLASH 2.0 GIÂY — CẢM NHẬN BẰNG TRÁI TIM!</div>
                </div>
              `;
            })()
          : ""
      }
    `;

    bindEvents();
  }

  function markSlot(key, forceTrue = false) {
    const s = state.store;
    s.checks[key] = forceTrue ? true : !s.checks[key];
    const allDone = SLOTS.every((x) => s.checks[x.key]);
    if (allDone && s.lastFullDate !== s.date) {
      s.streak = (s.streak || 0) + 1;
      s.lastFullDate = s.date;
      showToast(`🔥 Tuyệt vời! Hoàn thành đủ 3/3 thời điểm vàng hôm nay (Chuỗi ${s.streak} ngày)!`);
    } else if (s.checks[key]) {
      showToast("✅ Đã ghi nhận lần cài đặt não bộ!");
    }
    saveStore(s);
    render();
  }

  function bindEvents() {
    document.querySelectorAll("[data-toggle-slot]").forEach((btn) => {
      btn.onclick = () => markSlot(btn.dataset.toggleSlot, false);
    });

    document.querySelectorAll("[data-time-key]").forEach((inp) => {
      inp.onchange = () => {
        state.store.times[inp.dataset.timeKey] = inp.value;
        saveStore(state.store);
      };
    });

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.onclick = () => {
        const found = PRESET_MANTRAS.find((p) => p.id === btn.dataset.preset);
        if (!found) return;
        state.store.mantra = found.text;
        state.editing = false;
        saveStore(state.store);
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        showToast(`✨ Đã chọn: ${found.label}`);
      };
    });

    document.querySelectorAll("[data-ras-guess]").forEach((btn) => {
      btn.onclick = () => {
        state.rasGuess = Number(btn.dataset.rasGuess);
        render();
      };
    });

    document.querySelectorAll("[data-ras-reset]").forEach((btn) => {
      btn.onclick = () => {
        state.rasGuess = null;
        render();
      };
    });

    document.querySelectorAll("[data-flash-scene]").forEach((btn) => {
      btn.onclick = () => {
        state.flashSceneId = btn.dataset.flashScene;
        render();
      };
    });

    document.querySelectorAll("[data-act]").forEach((btn) => {
      btn.onclick = () => {
        const a = btn.dataset.act;
        if (a === "toggle-edit") {
          state.editing = !state.editing;
          render();
        } else if (a === "cancel-edit") {
          state.editing = false;
          render();
        } else if (a === "reset-mantra") {
          state.store.mantra = DEFAULT_MANTRA;
          state.editing = false;
          saveStore(state.store);
          render();
          showToast("↩️ Đã khôi phục khẩu lệnh chuẩn của Anh Khoa!");
        } else if (a === "speak") {
          speakText(state.store.mantra, 1);
          showToast("🔊 Đang đọc khẩu lệnh...");
        } else if (a === "speak-wealth") {
          speakText(PRESET_MANTRAS[1].text, 1);
          showToast("🔊 Đang đọc tuyên bố giàu có...");
        } else if (a === "start-ritual") {
          state.ritualStep = 1;
          speakText(state.store.mantra, 1);
          render();
        } else if (a === "next-ritual") {
          state.ritualStep = Math.min(3, state.ritualStep + 1);
          speakText(state.store.mantra, 1);
          render();
        } else if (a === "finish-ritual") {
          state.ritualStep = 0;
          markSlot(getActiveSlotKey(), true);
        } else if (a === "stop-ritual") {
          state.ritualStep = 0;
          if ("speechSynthesis" in window) window.speechSynthesis.cancel();
          render();
        } else if (a === "download-ics") {
          downloadIcs();
        } else if (a === "fire-flash") {
          state.flashActive = true;
          state.flashCountToday += 1;
          render();
          clearTimeout(bindEvents._flashTimer);
          bindEvents._flashTimer = setTimeout(() => {
            state.flashActive = false;
            render();
            showToast("⚡ Đã bắn xong Flash 2 giây thẳng xuống Tiềm thức (Ý thức không kịp phản biện)!");
          }, 2000);
        }
      };
    });

    const form = document.getElementById("nb-edit-form");
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const val = String(new FormData(form).get("mantra") || "").trim();
        if (val) {
          state.store.mantra = val;
          state.editing = false;
          saveStore(state.store);
          render();
          showToast("💾 Đã lưu khẩu lệnh cài đặt não bộ!");
        }
      };
    }
  }

  const copyBtn = document.getElementById("btn-copy-nb");
  if (copyBtn) {
    copyBtn.onclick = async () => {
      const url = `${window.location.origin}/cai-dat-nao-bo`;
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
