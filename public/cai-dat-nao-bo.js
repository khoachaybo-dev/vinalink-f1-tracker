/* ============================================================================
   Cài Đặt Não Bộ — 3 Thời Điểm Vàng Mỗi Ngày (Dedicated Standalone Page)
   Shared localStorage key 'vnl_brain_mindset_v1' with Leader Home & LKNM
   ============================================================================ */

(() => {
  "use strict";

  const STORAGE_KEY = "vnl_brain_mindset_v1";
  const DEFAULT_MANTRA =
    "Khoa sẽ lên chức Manager vào tháng 3/2027; có mức lương thụ động 20 triệu/tháng, được đi chơi thoải mái vẫn có tiền, có người yêu thương mình đi với mình.";

  const SLOTS = [
    {
      key: "morning",
      icon: "🌅",
      title: "Thời điểm vàng 1: Vừa thức dậy buổi sáng",
      desc: "Ngay khi vừa mở mắt, não bộ còn ở sóng Alpha — đọc to khẩu lệnh 3 lần trước khi cầm điện thoại lướt tin!",
      defaultTime: "06:00",
    },
    {
      key: "noon",
      icon: "☀️",
      title: "Thời điểm vàng 2: Sau khi ăn buổi trưa",
      desc: "Nạp lại tần số năng lượng tích cực, hình dung rõ mục tiêu Manager 03/2027 và dòng tiền 20 triệu/tháng.",
      defaultTime: "12:30",
    },
    {
      key: "night",
      icon: "🌙",
      title: "Thời điểm vàng 3: Trước khi nhắm mắt đi ngủ",
      desc: "Hít thở sâu, mỉm cười biết ơn và đọc khẩu lệnh để tiềm thức vận hành suốt 7–8 tiếng giấc ngủ sâu.",
      defaultTime: "22:00",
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
    ritualStep: 0, // 0 = off, 1..3 = guided 3x reading
  };

  function showToast(msg) {
    const el = document.getElementById("nb-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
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

  function render() {
    const app = document.getElementById("nb-app");
    if (!app) return;
    const s = state.store;
    const activeKey = getActiveSlotKey();
    const doneCount = SLOTS.filter((x) => s.checks[x.key]).length;

    const ritualTexts = {
      1: { title: "Lần 1/3 · Đọc to & rõ từng chữ", hint: "Đặt tay lên ngực, đọc vang khẩu lệnh với giọng tự tin, dứt khoát." },
      2: { title: "Lần 2/3 · Hình dung sống động bằng cảm xúc", hint: "Nhắm nhẹ mắt thấy rõ ngày nhận danh hiệu Manager T03/2027, tin nhắn tài khoản +20 triệu/tháng và chuyến đi chơi cùng người yêu thương!" },
      3: { title: "Lần 3/3 · Mỉm cười biết ơn & tin tuyệt đối 100%", hint: "Cảm nhận như điều đó đã thành sự thật rồi — bấm hoàn thành để khóa vào tiềm thức!" },
    };

    app.innerHTML = `
      <!-- 1. Hero Mantra Sanctuary -->
      <section class="nb-hero">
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
                  <button type="button" class="nb-btn nb-btn-glass" data-act="reset-mantra">↩️ Khôi phục khẩu lệnh Anh Khoa</button>
                  <button type="button" class="nb-btn nb-btn-glass" data-act="cancel-edit">Hủy</button>
                </div>
              </form>
            `
            : `<blockquote class="nb-mantra-box">“${esc(s.mantra)}”</blockquote>`
        }

        <div class="nb-hero-controls">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="nb-btn nb-btn-gold" data-act="start-ritual">
              ${state.ritualStep > 0 ? "🔄 Đang thực hành 3 lần..." : "▶️ Bắt đầu nghi thức đọc 3 lần"}
            </button>
            <button type="button" class="nb-btn nb-btn-glass" data-act="speak">🔊 Nghe đọc to</button>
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

      <!-- 2. 3 Golden Times Daily Check-in -->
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

      <!-- 3. 14-Day Streak Calendar -->
      <section class="nb-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <h2 class="nb-card-title" style="margin-bottom:2px">🔥 Theo Dõi 14 Ngày Lập Trình Não Bộ</h2>
            <p class="nb-card-sub" style="margin:0">Mỗi ngày đạt <strong>⭐ 3/3</strong> sẽ sáng màu vàng và nối dài chuỗi kỷ luật của bạn.</p>
          </div>
          <span class="mono" style="font-size:16px;font-weight:800;color:var(--primary)">Chuỗi: ${s.streak} ngày</span>
        </div>
        <div class="history-grid">${renderLast14Days()}</div>
      </section>

      <!-- 4. Phone Daily Alarm (.ics) Customizer -->
      <section class="nb-card">
        <h2 class="nb-card-title">🔔 Cài Nhắc Nhở 3 Khung Giờ Lên Điện Thoại (Lặp Hằng Ngày)</h2>
        <p class="nb-card-sub">Chọn đúng 3 khung giờ sinh hoạt của bạn rồi bấm tải file <code>.ics</code> — mở trực tiếp trên iPhone, Android hoặc Google Calendar để điện thoại tự nhắc đúng câu khẩu lệnh mỗi ngày!</p>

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
      </section>

      <!-- 5. 3 Golden Rules of Subconscious Programming -->
      <section class="nb-card">
        <h2 class="nb-card-title">💡 3 Nguyên Tắc Giúp Cài Đặt Não Bộ Đạt Hiệu Quả Cao Nhất</h2>
        <div class="rules-3" style="margin-top:12px">
          <div class="rule-box">
            <strong>1. Ngôn từ khẳng định & mốc rõ ràng</strong>
            Luôn nói rõ chức danh (<em>Manager tháng 3/2027</em>), con số (<em>20 triệu/tháng</em>) và hình ảnh sống động (<em>đi chơi thoải mái, có người yêu thương bên cạnh</em>).
          </div>
          <div class="rule-box">
            <strong>2. Cảm xúc là "chìa khóa" mở tiềm thức</strong>
            Không đọc vẹt cho xong — hãy thả lỏng, mỉm cười và cảm nhận niềm vui thực sự như đã đang sống trong khoảnh khắc đó.
          </div>
          <div class="rule-box">
            <strong>3. Tiềm thức + Hành động mỗi ngày</strong>
            Cài đặt não bộ xong → hành động ngay nhịp <em>"Tuyển người như hơi thở · Mời người đến ngồi nghe"</em> để kết quả về đúng hẹn!
          </div>
        </div>
      </section>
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
