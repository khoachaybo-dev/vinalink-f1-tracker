/* ============================================================================
   Vinalink F1 Tracker — Frontend Application (Leader Dashboard + F1 Portal)
   Synced live with Supabase Cloud + Automatic LocalStorage Fallback
   ============================================================================ */

(() => {
  "use strict";

  const CFG = window.VNL_CONFIG || {};
  const WORKSPACE_ID = CFG.workspaceId || "khoa-vinalink-main";
  const LOCAL_CACHE_KEY = `vnl_f1_cache_${WORKSPACE_ID}`;
  const BASE_URL_KEY = "vnl_custom_share_base_url";

  const TIMEFRAMES = [
    { key: "today", label: "Hôm nay", icon: "🔥", heading: "Hôm nay cần làm", tagClass: "tag-today" },
    { key: "tomorrow", label: "Ngày mai", icon: "📅", heading: "Ngày mai làm gì", tagClass: "tag-tomorrow" },
    { key: "next_week", label: "Tuần sau", icon: "🗓️", heading: "Kế hoạch tuần sau", tagClass: "tag-nextweek" },
    { key: "later", label: "Ghi chú thêm", icon: "📌", heading: "Việc dài hạn / Ghi chú thêm", tagClass: "tag-later" },
  ];

  const CATEGORIES = {
    reading: { label: "Đọc sách", icon: "📚" },
    zalo: { label: "Profile Zalo", icon: "💬" },
    channel: { label: "Kênh Khởi nghiệp", icon: "📣" },
    landing: { label: "Landing Page & Khóa học", icon: "🌐" },
    video: { label: "Quay Review", icon: "🎬" },
    sales: { label: "Kết nối & Tích CV", icon: "🚀" },
    general: { label: "Việc chung", icon: "✅" },
  };

  const AVATAR_COLORS = [
    "#0f766e", "#2563eb", "#d97706", "#7c3aed",
    "#b45309", "#be123c", "#059669", "#0284c7",
  ];

  // Fallback empty state when offline (all live F1 data is stored securely in Supabase Cloud)
  const DEFAULT_SEED = {
    settings: {
      workspace_id: WORKSPACE_ID,
      leader_name: "Anh Khoa",
      project_name: "Dự án Vinalink — Đội nhóm F1",
      bronze_cv: 2000,
      silver_cv: 4000,
      gold_cv: 10000,
      leader_pin: "",
    },
    members: [],
    tasks: [],
    supports: [],
    retailOrders: [],
  };

  // Application State
  const urlParams = new URLSearchParams(window.location.search);
  const f1Param = urlParams.get("f1");
  const tokenParam = urlParams.get("k");
  const isPreview = urlParams.get("preview") === "1";

  const state = {
    mode: f1Param ? "f1" : "leader",
    leaderTab: "f1", // f1 | retail
    f1Id: f1Param || null,
    f1Token: tokenParam || null,
    isPreview,
    online: false,
    loading: true,
    error: null,
    settings: { ...DEFAULT_SEED.settings },
    members: [],
    tasks: [],
    supports: [],
    retailOrders: [],
    selectedMemberId: null,
    searchQuery: "",
    sidebarFilter: "all", // all | pending_today | has_support
    timeframeTab: "all",  // all | today | tomorrow | next_week | later
    f1TimeframeTab: "all",
    retailSearch: "",
    retailFilter: "all",  // all | unpaid | paid | shipping | delivered | pending
    // Auth state (Leader Home gate)
    authStatus: f1Param ? "f1_bypass" : "checking", // checking | signed_out | unauthorized | authorized | f1_bypass
    authSession: null,
    authTab: "otp", // otp | password
    authEmail: "khoachaybo@gmail.com",
    authOtpSent: false,
    authMsg: null, // { type: 'info'|'error'|'warn', text: string }
    googleProviderEnabled: false,
    showGoogleSetupHint: false,
  };

  let sbAuth = null;

  function getAuthClient() {
    if (!sbAuth && window.supabase && CFG.supabaseUrl && CFG.supabaseAnonKey) {
      sbAuth = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      });
    }
    return sbAuth;
  }

  // ============================================================================
  // Supabase REST Helpers (JWT for Leader · Private Header Token for F1)
  // ============================================================================
  function hasSupabase() {
    return Boolean(CFG.supabaseUrl && CFG.supabaseAnonKey);
  }

  async function sbFetch(path, options = {}) {
    const url = `${CFG.supabaseUrl}/rest/v1/${path}`;
    const bearer =
      state.authSession?.access_token
        ? state.authSession.access_token
        : CFG.supabaseAnonKey;
    const headers = {
      apikey: CFG.supabaseAnonKey,
      Authorization: `Bearer ${bearer}`,
      "Content-Type": "application/json",
      ...(state.mode === "f1" && state.f1Token
        ? { "x-vnl-share-token": state.f1Token }
        : {}),
      ...(options.headers || {}),
    };
    const res = await fetch(url, { ...options, headers });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Supabase ${res.status}: ${txt}`);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  function saveLocalCache() {
    try {
      localStorage.setItem(
        LOCAL_CACHE_KEY,
        JSON.stringify({
          settings: state.settings,
          members: state.members,
          tasks: state.tasks,
          supports: state.supports,
          retailOrders: state.retailOrders,
        })
      );
    } catch (_) {}
  }

  function loadLocalCache() {
    try {
      const raw = localStorage.getItem(LOCAL_CACHE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return JSON.parse(JSON.stringify(DEFAULT_SEED));
  }

  // ============================================================================
  // Data Loading (Leader vs F1 Portal)
  // ============================================================================
  async function loadData(silent = false) {
    if (!silent) state.loading = true;
    state.error = null;

    if (hasSupabase()) {
      try {
        if (state.mode === "f1") {
          const [settingsRows, memberRows] = await Promise.all([
            sbFetch(`vnl_settings?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&select=*`),
            sbFetch(
              `vnl_members?id=eq.${encodeURIComponent(state.f1Id)}&share_token=eq.${encodeURIComponent(state.f1Token || "")}&select=*`
            ),
          ]);
          if (settingsRows && settingsRows[0]) state.settings = settingsRows[0];
          if (!memberRows || memberRows.length === 0) {
            state.online = true;
            state.loading = false;
            state.members = [];
            state.error = "INVALID_LINK";
            render();
            return;
          }
          const member = memberRows[0];
          const [taskRows, supportRows] = await Promise.all([
            sbFetch(`vnl_tasks?member_id=eq.${encodeURIComponent(member.id)}&order=sort_order.asc,created_at.asc&select=*`),
            sbFetch(`vnl_supports?member_id=eq.${encodeURIComponent(member.id)}&order=created_at.asc&select=*`),
          ]);
          state.members = [member];
          state.tasks = taskRows || [];
          state.supports = supportRows || [];
          state.selectedMemberId = member.id;
          state.online = true;
          state.loading = false;
          render();
          return;
        } else {
          const [settingsRows, memberRows, taskRows, supportRows, retailRows] = await Promise.all([
            sbFetch(`vnl_settings?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&select=*`),
            sbFetch(`vnl_members?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&order=sort_order.asc,created_at.asc&select=*`),
            sbFetch(`vnl_tasks?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&order=sort_order.asc,created_at.asc&select=*`),
            sbFetch(`vnl_supports?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&order=created_at.asc&select=*`),
            sbFetch(`vnl_retail_orders?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&order=sort_order.asc,created_at.asc&select=*`).catch(() => []),
          ]);
          if (settingsRows && settingsRows[0]) state.settings = settingsRows[0];
          state.members = memberRows || [];
          state.tasks = taskRows || [];
          state.supports = supportRows || [];
          state.retailOrders = retailRows || [];
          if (!state.selectedMemberId || !state.members.some((m) => m.id === state.selectedMemberId)) {
            state.selectedMemberId = state.members[0]?.id || null;
          }
          state.online = true;
          state.loading = false;
          saveLocalCache();
          render();
          return;
        }
      } catch (err) {
        console.warn("Supabase fetch failed, falling back to local cache:", err);
      }
    }

    // Offline / Local fallback
    const cached = loadLocalCache();
    state.settings = cached.settings || { ...DEFAULT_SEED.settings };
    if (state.mode === "f1") {
      const m = (cached.members || []).find(
        (x) => x.id === state.f1Id && x.share_token === state.f1Token
      );
      if (!m) {
        state.members = [];
        state.error = "INVALID_LINK";
      } else {
        state.members = [m];
        state.tasks = (cached.tasks || []).filter((t) => t.member_id === m.id);
        state.supports = (cached.supports || []).filter((s) => s.member_id === m.id);
        state.selectedMemberId = m.id;
      }
    } else {
      state.members = cached.members || [];
      state.tasks = cached.tasks || [];
      state.supports = cached.supports || [];
      state.retailOrders = cached.retailOrders || [];
      if (!state.selectedMemberId || !state.members.some((m) => m.id === state.selectedMemberId)) {
        state.selectedMemberId = state.members[0]?.id || null;
      }
    }
    state.online = false;
    state.loading = false;
    render();
  }

  // ============================================================================
  // Persistence Mutations (Optimistic + Supabase Sync)
  // ============================================================================
  async function persistInsert(table, row) {
    saveLocalCache();
    if (!hasSupabase()) return;
    try {
      await sbFetch(table, {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(row),
      });
      state.online = true;
    } catch (e) {
      console.error(e);
      state.online = false;
      showToast("Đã lưu cục bộ (chưa đồng bộ được Cloud)", "error");
    }
  }

  async function persistBatchInsert(table, rows) {
    saveLocalCache();
    if (!hasSupabase() || !rows.length) return;
    try {
      await sbFetch(table, {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(rows),
      });
      state.online = true;
    } catch (e) {
      console.error(e);
      state.online = false;
      showToast("Đã lưu cục bộ (lỗi đồng bộ hàng loạt lên Cloud)", "error");
    }
  }

  async function persistUpdate(table, matchQuery, patch) {
    saveLocalCache();
    if (!hasSupabase()) return;
    try {
      await sbFetch(`${table}?${matchQuery}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ ...patch, updated_at: new Date().toISOString() }),
      });
      state.online = true;
    } catch (e) {
      console.error(e);
      state.online = false;
      showToast("Đã lưu cục bộ (lỗi đồng bộ Cloud)", "error");
    }
  }

  async function persistDelete(table, matchQuery) {
    saveLocalCache();
    if (!hasSupabase()) return;
    try {
      await sbFetch(`${table}?${matchQuery}`, { method: "DELETE" });
      state.online = true;
    } catch (e) {
      console.error(e);
      state.online = false;
      showToast("Đã xóa cục bộ (lỗi đồng bộ Cloud)", "error");
    }
  }

  // ============================================================================
  // Utilities & Formatting
  // ============================================================================
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatVnd(num) {
    const n = Number(num) || 0;
    return n.toLocaleString("vi-VN") + "đ";
  }

  function formatVndShort(num) {
    const n = Number(num) || 0;
    if (n >= 1_000_000) {
      const m = n / 1_000_000;
      return `${Number.isInteger(m) ? m : m.toFixed(1).replace(/\.0$/, "")}tr`;
    }
    if (n >= 1_000) return `${Math.round(n / 1000)}k`;
    return `${n}đ`;
  }

  function formatCv(num) {
    return (Number(num) || 0).toLocaleString("vi-VN") + " CV";
  }

  function formatQty(q) {
    const n = Number(q);
    if (Number.isNaN(n)) return "1";
    return Number.isInteger(n) ? String(n) : String(n).replace(/\.0+$/, "");
  }

  function formatTimeAgo(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      return d.toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
      });
    } catch (_) {
      return "";
    }
  }

  function initials(name) {
    const parts = String(name || "?").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function slugify(text) {
    return (
      String(text || "f1")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "f1"
    );
  }

  function randomToken(prefix) {
    const chars = "abcdefghjkmnpqrstuvwxyz23456789";
    let out = "";
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return `vnl-${prefix.slice(0, 6)}-${out}`;
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function getShareBaseUrl() {
    const saved = (localStorage.getItem(BASE_URL_KEY) || "").trim();
    if (saved) return saved.replace(/\/+$/, "") + "/";
    return `${window.location.origin}${window.location.pathname}`;
  }

  function buildF1Link(member, preview = false) {
    const base = preview
      ? `${window.location.origin}${window.location.pathname}`
      : getShareBaseUrl();
    const qs = new URLSearchParams({ f1: member.id, k: member.share_token });
    if (preview) qs.set("preview", "1");
    return `${base}?${qs.toString()}`;
  }

  function getTierStatus(cv) {
    const bronze = Number(state.settings.bronze_cv) || 2000;
    const silver = Number(state.settings.silver_cv) || 4000;
    const gold = Number(state.settings.gold_cv) || 10000;
    const cur = Math.max(0, Number(cv) || 0);

    let rankLabel = "Khởi nghiệp";
    let rankClass = "tag-neutral";
    if (cur >= gold) {
      rankLabel = "🥇 NPP Vàng";
      rankClass = "tag-gold";
    } else if (cur >= silver) {
      rankLabel = "🥈 NPP Bạc";
      rankClass = "tag-silver";
    } else if (cur >= bronze) {
      rankLabel = "🥉 NPP Đồng";
      rankClass = "tag-bronze";
    }

    return {
      cur,
      rankLabel,
      rankClass,
      tiers: [
        {
          key: "bronze",
          name: "Gói Đồng",
          icon: "🥉",
          target: bronze,
          remaining: Math.max(0, bronze - cur),
          pct: Math.min(100, Math.round((cur / bronze) * 100)),
          achieved: cur >= bronze,
        },
        {
          key: "silver",
          name: "Gói Bạc",
          icon: "🥈",
          target: silver,
          remaining: Math.max(0, silver - cur),
          pct: Math.min(100, Math.round((cur / silver) * 100)),
          achieved: cur >= silver,
        },
        {
          key: "gold",
          name: "Gói Vàng",
          icon: "🥇",
          target: gold,
          remaining: Math.max(0, gold - cur),
          pct: Math.min(100, Math.round((cur / gold) * 100)),
          achieved: cur >= gold,
        },
      ],
    };
  }

  function getMemberStats(memberId) {
    const tasks = state.tasks.filter((t) => t.member_id === memberId);
    const todayTasks = tasks.filter((t) => t.timeframe === "today");
    const todayDone = todayTasks.filter((t) => t.is_done).length;
    const allDone = tasks.filter((t) => t.is_done).length;

    const supports = state.supports.filter((s) => s.member_id === memberId);
    const openSupports = supports.filter((s) => s.status !== "settled");
    const openMoney = openSupports
      .filter((s) => s.kind === "money")
      .reduce((acc, s) => acc + (Number(s.amount_vnd) || 0), 0);
    const openProducts = openSupports.filter((s) => s.kind === "product");
    const openProductCount = openProducts.reduce((acc, s) => acc + (Number(s.quantity) || 0), 0);
    const hasReportedPaid = openSupports.some((s) => s.f1_reported_paid);

    return {
      tasks,
      todayTasks,
      todayDone,
      allDone,
      supports,
      openSupports,
      openMoney,
      openProducts,
      openProductCount,
      hasReportedPaid,
    };
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || "Đã sao chép!", "success");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg || "Đã sao chép!", "success");
    }
  }

  function showToast(msg, type = "info") {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function buildZaloMessage(member) {
    const st = getMemberStats(member.id);
    const ts = getTierStatus(member.current_cv);
    const link = buildF1Link(member, false);
    const todayLines = st.todayTasks.length
      ? st.todayTasks
          .map((t, i) => `  ${t.is_done ? "✅" : `${i + 1}.`} ${t.title}`)
          .join("\n")
      : "  (Chưa có việc mới hôm nay)";
    const tomorrowTasks = st.tasks.filter((t) => t.timeframe === "tomorrow");
    const nextTier = ts.tiers.find((t) => !t.achieved);
    const cvLine = nextTier
      ? `🎯 Điểm CV hiện tại: ${formatCv(ts.cur)} — còn thiếu ${formatCv(nextTier.remaining)} để lên ${nextTier.name}.`
      : `🏆 Điểm CV hiện tại: ${formatCv(ts.cur)} — Đã cán mốc Gói Vàng!`;

    return [
      `Chào ${member.name} 👋 Anh Khoa gửi lịch công việc dự án Vinalink nhé:`,
      ``,
      `🔥 HÔM NAY LÀM GÌ:`,
      todayLines,
      tomorrowTasks.length ? `\n📅 NGÀY MAI: ${tomorrowTasks[0].title}` : "",
      `\n${cvLine}`,
      ``,
      `👉 Em bấm vào link riêng của em để tick "Đã làm" và xem kế hoạch tuần sau nhé:`,
      link,
    ]
      .filter((line) => line !== null)
      .join("\n");
  }

  const PERSONALITY_OPTIONS = [
    { key: "", label: "— Chưa phân loại nhóm tính cách —", hint: "Chọn nhóm DISC hoặc ghi rõ tính cách để AI & Leader chọn đúng cách giao tiếp và giao việc." },
    { key: "D", label: "🔴 Nhóm D — Quyết đoán · Thích mục tiêu & kết quả nhanh", hint: "Cách dẫn dắt: Nói thẳng trọng tâm, giao mục tiêu con số rõ ràng (mốc CV/thu nhập), trao quyền tự chủ, tránh nói dài dòng." },
    { key: "I", label: "🟡 Nhóm I — Cởi mở · Truyền cảm hứng · Thích kết nối", hint: "Cách dẫn dắt: Khen ngợi công khai, tạo không khí vui vẻ, tận dụng thế mạnh quay video/livestream/kết nối người mới, nhắc lịch sát sao." },
    { key: "S", label: "🟢 Nhóm S — Kiên định · Tận tâm · Giỏi chăm sóc bền bỉ", hint: "Cách dẫn dắt: Đồng hành gần gũi, lộ trình từng bước chắc chắn không gây áp lực sốc, phát huy thế mạnh chăm sóc khách hàng & đọc sách đều." },
    { key: "C", label: "🔵 Nhóm C — Tỉ mỉ · Logic · Thích số liệu & quy trình rõ", hint: "Cách dẫn dắt: Cung cấp tài liệu/chính sách KHTT rõ ràng, bảng tính CV minh bạch, quy trình từng bước cụ thể và cho thời gian nghiên cứu kỹ." },
  ];

  const FREE_TIME_SLOTS = [
    { key: "sang_som", label: "🌅 Sáng sớm (5h–7h)" },
    { key: "sang_t26", label: "☀️ Sáng T2–T6 (8h–11h)" },
    { key: "trua_t26", label: "🌤️ Trưa T2–T6 (11h30–13h30)" },
    { key: "chieu_t26", label: "🌇 Chiều T2–T6 (14h–17h30)" },
    { key: "toi_t26", label: "🌙 Tối T2–T6 (19h30–22h)" },
    { key: "cuoi_tuan_sang", label: "📅 Sáng T7–CN" },
    { key: "cuoi_tuan_toi", label: "✨ Tối T7–CN" },
  ];

  function getPersonalityMeta(key) {
    return PERSONALITY_OPTIONS.find((p) => p.key === (key || "")) || PERSONALITY_OPTIONS[0];
  }

  function normalizeSlots(raw) {
    if (Array.isArray(raw)) return raw.filter(Boolean);
    if (typeof raw === "string" && raw.trim()) {
      return raw.replace(/^\{|\}$/g, "").split(",").map((s) => s.trim().replace(/^"|"$/g, "")).filter(Boolean);
    }
    return [];
  }

  function formatFreeSlots(raw) {
    const arr = normalizeSlots(raw);
    if (!arr.length) return "Chưa cập nhật khung giờ rảnh";
    return arr.map((k) => FREE_TIME_SLOTS.find((s) => s.key === k)?.label || k).join(", ");
  }

  function buildAiStrategyPrompt(member) {
    const st = getMemberStats(member.id);
    const ts = getTierStatus(member.current_cv);
    const pMeta = getPersonalityMeta(member.personality_type);
    const freeSlotsText = formatFreeSlots(member.free_time_slots);
    const taskSummary = st.tasks
      .map((t) => `- [${TIMEFRAMES.find((x) => x.key === t.timeframe)?.label || t.timeframe}] ${t.title}${t.is_done ? " (Đã xong)" : ""}`)
      .join("\n");
    const prodSummary = st.openProducts.length
      ? st.openProducts.map((p) => `${formatQty(p.quantity)} ${p.unit} ${p.item_name}`).join(", ")
      : "Chưa có";

    return [
      `Tôi đang là Leader (Anh Khoa) dẫn dắt bạn F1 tên ${member.name} trong dự án Vinalink Group (mục tiêu Manager T03/2027 · Senior Manager T08/2027).`,
      `Hãy đóng vai chuyên gia huấn luyện kinh doanh hệ thống & DISC, giúp tôi lập chiến lược kinh doanh CÁ NHÂN HÓA và lịch họp online / đào tạo 1-1 bám sát tính cách & thời gian rảnh của ${member.name}.`,
      ``,
      `HỒ SƠ & HIỆN TRẠNG CỦA ${member.name.toUpperCase()}:`,
      `- Thế mạnh / Trọng tâm hiện tại: ${member.role_focus || "Đang xây dựng"}`,
      `- Nhóm tính cách (DISC): ${member.personality_type ? pMeta.label : "Chưa phân loại"}`,
      `- Chi tiết tính cách / Điểm mạnh / Động lực: ${member.personality_notes || "Chưa ghi chú"}`,
      `- Khung giờ rảnh có thể họp online / đào tạo: ${freeSlotsText}`,
      member.free_time_notes ? `- Ghi chú lịch rảnh cụ thể: ${member.free_time_notes}` : "",
      `- Điểm CV hiện có: ${formatCv(ts.cur)} (${ts.rankLabel})`,
      `- Cần thêm để lên Gói Đồng (${formatCv(ts.tiers[0].target)}): ${formatCv(ts.tiers[0].remaining)}`,
      `- Cần thêm để lên Gói Bạc (${formatCv(ts.tiers[1].target)}): ${formatCv(ts.tiers[1].remaining)}`,
      `- Cần thêm để lên Gói Vàng (${formatCv(ts.tiers[2].target)}): ${formatCv(ts.tiers[2].remaining)}`,
      `- Sản phẩm Vinalink đang cầm/support: ${prodSummary}`,
      st.openMoney > 0 ? `- Khoản hỗ trợ tài chính đang mở: ${formatVnd(st.openMoney)}` : "",
      ``,
      `CÁC ĐẦU VIỆC HIỆN TẠI:`,
      taskSummary || "- Chưa có đầu việc",
      ``,
      `YÊU CẦU CHIẾN LƯỢC & LỊCH ĐÀO TẠO:`,
      `1. Phân tích cách giao tiếp, khích lệ và điều CẦN TRÁNH phù hợp đúng tính cách của ${member.name}.`,
      `2. Gợi ý mục tiêu gói gần nhất khả thi trong 14–30 ngày tới và chiến lược bán hàng / tuyển F1 khớp đúng tính cách & thế mạnh (${member.role_focus}).`,
      `3. Thiết kế lịch họp online 1-1 & đào tạo ngắn gọn (15–30 phút/buổi) ĐÚNG KHUNG GIỜ RẢNH của ${member.name} với agenda bám sát mục tiêu CV.`,
      `4. Chia nhỏ việc làm cụ thể cho Hôm nay / Tuần này / Tuần sau + kịch bản mời người đến ngồi nghe tự nhiên.`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function buildMeetingInviteMsg(member) {
    const freeSlotsText = formatFreeSlots(member.free_time_slots);
    const ts = getTierStatus(member.current_cv);
    const nextTier = ts.tiers.find((t) => !t.achieved);
    const goalLine = nextTier
      ? `bám sát mục tiêu lên ${nextTier.name} (còn ${formatCv(nextTier.remaining)})`
      : "giữ nhịp tăng tốc cùng đội nhóm 2027";
    return [
      `Chào ${member.name} 👋`,
      `Anh Khoa xem lịch rảnh của em thấy thuận tiện vào khung: ${freeSlotsText}${member.free_time_notes ? ` (${member.free_time_notes})` : ""}.`,
      `Mình hẹn nhau 1 buổi Zoom ngắn 20–30 phút để cùng gỡ vướng và lên lộ trình ${goalLine} nhé!`,
      `Em chốt giúp anh khung giờ tiện nhất trong tuần này để anh gửi link phòng họp nha 🙌`,
    ].join("\n");
  }

  function buildTeamMeetingAiPrompt() {
    const lines = [
      `Tôi là Leader (Anh Khoa — ID 370076) đang dẫn dắt đội ngũ ${state.members.length} F1 trong dự án Vinalink Group (mục tiêu Manager T03/2027 · Senior Manager T08/2027).`,
      `Dưới đây là hồ sơ TÍNH CÁCH + THỜI GIAN RẢNH + ĐIỂM CV hiện tại của từng F1 trong đội:`,
      ``,
    ];
    state.members.forEach((m, idx) => {
      const ts = getTierStatus(m.current_cv);
      const pMeta = getPersonalityMeta(m.personality_type);
      lines.push(`${idx + 1}. ${m.name} (${formatCv(ts.cur)} · ${ts.rankLabel})`);
      lines.push(`   - Trọng tâm: ${m.role_focus || "—"}`);
      lines.push(`   - Tính cách: ${m.personality_type ? pMeta.label : "Chưa phân loại"}${m.personality_notes ? ` | ${m.personality_notes}` : ""}`);
      lines.push(`   - Giờ rảnh: ${formatFreeSlots(m.free_time_slots)}${m.free_time_notes ? ` (${m.free_time_notes})` : ""}`);
    });
    lines.push(
      ``,
      `HÃY GIÚP TÔI:`,
      `1. Chọn 1–2 khung giờ họp Zoom chung tối ưu nhất trong tuần để đông đủ đội F1 nhất.`,
      `2. Phân nhóm đào tạo (hoặc lịch họp 1-1 bổ sung) cho các bạn lệch khung giờ hoặc khác nhóm tính cách.`,
      `3. Thiết kế agenda buổi họp nhóm 45 phút bám sát mục tiêu lên gói Đồng/Bạc/Vàng & Manager 03/2027, giữ năng lượng cao cho cả nhóm D, I, S, C!`
    );
    return lines.join("\n");
  }

  // ============================================================================
  // Render Entrypoint
  // ============================================================================
  function render() {
    const app = document.getElementById("app");
    if (!app) return;

    if (state.mode === "f1") {
      document.body.classList.add("f1-mode");
      app.innerHTML = renderF1Portal();
    } else {
      document.body.classList.remove("f1-mode");
      if (state.authStatus === "checking") {
        app.innerHTML = `
          <div class="boot-screen">
            <div class="boot-spinner"></div>
            <p>Đang kiểm tra phiên đăng nhập Gmail...</p>
          </div>
        `;
        return;
      }
      if (state.authStatus === "signed_out") {
        app.innerHTML = renderLeaderLoginScreen();
      } else if (state.authStatus === "unauthorized") {
        app.innerHTML = renderUnauthorizedScreen();
      } else {
        app.innerHTML = renderLeaderDashboard();
      }
    }
    bindEvents();
  }

  function renderLeaderLoginScreen() {
    const msgHtml = state.authMsg
      ? `<div class="auth-alert ${esc(state.authMsg.type)}">${esc(state.authMsg.text)}</div>`
      : "";

    return `
      <div class="auth-page">
        <div class="auth-card">
          <div class="auth-header">
            <div class="brand-mark">VN</div>
            <h1 class="auth-title">Đăng nhập Leader</h1>
            <p class="auth-sub">Chỉ Gmail quản trị (<strong>Anh Khoa</strong>) mới xem được trang Home & Khách bán lẻ.</p>
          </div>

          <button type="button" class="google-btn" data-action="login-google">
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/>
            </svg>
            <span>Tiếp tục với Google (Gmail 1 chạm)</span>
          </button>

          ${
            state.showGoogleSetupHint
              ? `<div class="auth-alert warn" style="margin-top:10px">
                  <strong>Google OAuth chưa bật trên Supabase:</strong> Vào <em>Supabase Dashboard → Authentication → Providers → Google</em> để bật nút 1 chạm. Trong lúc đó, bro có thể đăng nhập Gmail ngay bằng <strong>Link / Mã OTP</strong> hoặc <strong>Mật khẩu</strong> ngay bên dưới!
                </div>`
              : ""
          }

          <div class="auth-divider">hoặc đăng nhập bằng Gmail</div>

          <div class="auth-tabs">
            <button type="button" class="auth-tab-btn ${state.authTab === "otp" ? "active" : ""}" data-auth-tab="otp">✉️ Mã / Link Gmail</button>
            <button type="button" class="auth-tab-btn ${state.authTab === "password" ? "active" : ""}" data-auth-tab="password">🔑 Gmail & Mật khẩu</button>
          </div>

          ${msgHtml}

          ${
            state.authTab === "otp"
              ? `
                <form id="auth-otp-form" class="auth-form" style="margin-top:10px">
                  <div class="field">
                    <label>Địa chỉ Gmail Leader</label>
                    <input class="input" type="email" name="email" required value="${esc(state.authEmail)}" placeholder="khoachaybo@gmail.com" />
                  </div>
                  <button type="submit" class="btn btn-primary" style="width:100%;padding:10px">
                    ${state.authOtpSent ? "🔄 Gửi lại link / mã về Gmail" : "✉️ Gửi link & mã đăng nhập về Gmail"}
                  </button>
                </form>

                ${
                  state.authOtpSent
                    ? `
                      <form id="auth-verify-otp-form" class="auth-form" style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--border)">
                        <div class="field">
                          <label>Hoặc nhập mã 6 số trong email vừa nhận</label>
                          <input class="input mono" name="token" inputmode="numeric" maxlength="8" required placeholder="Nhập mã xác thực..." />
                        </div>
                        <button type="submit" class="btn btn-soft" style="width:100%">✅ Xác nhận mã & Vào trang Home</button>
                      </form>
                    `
                    : ""
                }
              `
              : `
                <form id="auth-password-form" class="auth-form" style="margin-top:10px">
                  <div class="field">
                    <label>Địa chỉ Gmail Leader</label>
                    <input class="input" type="email" name="email" required value="${esc(state.authEmail)}" placeholder="khoachaybo@gmail.com" />
                  </div>
                  <div class="field">
                    <label>Mật khẩu</label>
                    <input class="input" type="password" name="password" required minlength="6" placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)" />
                  </div>
                  <div style="display:flex;gap:8px">
                    <button type="submit" data-pw-mode="signin" class="btn btn-primary" style="flex:1;padding:10px">🔐 Đăng nhập</button>
                    <button type="submit" data-pw-mode="signup" class="btn btn-soft" style="padding:10px" title="Dùng lần đầu nếu Gmail này chưa có mật khẩu">Tạo MK lần đầu</button>
                  </div>
                </form>
              `
          }

          <div class="f1-notice-box">
            👋 <strong>Bạn là thành viên F1?</strong><br/>
            Bạn không cần đăng nhập tại đây — hãy bấm trực tiếp vào <strong>link riêng</strong> mà anh Khoa đã gửi qua Zalo để xem việc cần làm và tick hoàn thành nhé!
          </div>
        </div>
      </div>
    `;
  }

  function renderUnauthorizedScreen() {
    const email = state.authSession?.user?.email || "tài khoản này";
    return `
      <div class="auth-page">
        <div class="auth-card" style="text-align:center">
          <div style="font-size:42px;margin-bottom:8px">⛔</div>
          <h1 class="auth-title">Chưa có quyền xem trang Home</h1>
          <p class="auth-sub" style="margin:10px 0 18px">
            Gmail <strong>${esc(email)}</strong> không nằm trong danh sách Leader quản trị.<br/>
            Nếu bạn là thành viên F1, vui lòng mở <strong>link riêng</strong> anh Khoa gửi qua Zalo!
          </p>
          <button type="button" class="btn btn-primary" style="width:100%" data-action="logout">🚪 Đăng xuất & Đổi Gmail khác</button>
        </div>
      </div>
    `;
  }

  const DEFAULT_KHOA_MANTRA =
    "Khoa sẽ lên chức Manager vào tháng 3/2027; có mức lương thụ động 20 triệu/tháng, được đi chơi thoải mái vẫn có tiền, có người yêu thương mình đi với mình.";
  const MINDSET_SLOTS = [
    { key: "morning", icon: "🌅", title: "Vừa thức dậy buổi sáng", time: "06:00" },
    { key: "noon", icon: "☀️", title: "Sau khi ăn buổi trưa", time: "12:30" },
    { key: "night", icon: "🌙", title: "Trước khi nhắm mắt đi ngủ", time: "22:00" },
  ];

  function getMindsetTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadMindset() {
    try {
      const raw = JSON.parse(localStorage.getItem("vnl_brain_mindset_v1") || "{}");
      const tk = getMindsetTodayKey();
      return {
        mantra: raw.mantra || DEFAULT_KHOA_MANTRA,
        date: tk,
        checks: raw.date === tk && raw.checks ? raw.checks : { morning: false, noon: false, night: false },
        streak: Number(raw.streak) || 0,
        lastFullDate: raw.lastFullDate || "",
      };
    } catch (_) {
      return { mantra: DEFAULT_KHOA_MANTRA, date: getMindsetTodayKey(), checks: { morning: false, noon: false, night: false }, streak: 0, lastFullDate: "" };
    }
  }

  function saveMindset(m) {
    try { localStorage.setItem("vnl_brain_mindset_v1", JSON.stringify(m)); } catch (_) {}
  }

  function renderLeaderMindsetCard() {
    const m = loadMindset();
    const done = MINDSET_SLOTS.filter((s) => m.checks[s.key]).length;
    return `
      <section class="mindset-card">
        <div class="mindset-head">
          <span class="mindset-kicker">🧠 Cài Đặt Não Bộ — 3 Thời Điểm Vàng Hôm Nay (${done}/3)${m.streak > 0 ? ` · 🔥 Chuỗi ${m.streak} ngày` : ""}</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn btn-xs" style="background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.3);color:#fff" data-action="mindset-speak">🔊 Nghe đọc</button>
            <button class="btn btn-xs btn-gold" data-action="mindset-ics">📅 Tải lịch nhắc 3 giờ (.ics)</button>
          </div>
        </div>
        <blockquote class="mindset-quote">“${esc(m.mantra)}”</blockquote>
        <div class="mindset-slots">
          ${MINDSET_SLOTS.map((s) => {
            const on = Boolean(m.checks[s.key]);
            return `
              <button type="button" class="mindset-slot-btn ${on ? "done" : ""}" data-action="mindset-toggle" data-slot="${s.key}">
                <div>
                  <div style="font-weight:800;font-size:13.5px">${s.icon} ${s.title}</div>
                  <div style="font-size:11.5px;color:rgba(255,255,255,0.8)">${on ? "Đã đọc & cài đặt hôm nay ✓" : `Bấm tick sau khi đọc (${s.time})`}</div>
                </div>
                <span class="mindset-slot-check">${on ? "✓" : ""}</span>
              </button>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function downloadLeaderMindsetIcs(mantra) {
    const safeDesc = String(mantra || DEFAULT_KHOA_MANTRA).replace(/\r?\n/g, " ").replace(/([,;\\])/g, "\\$1");
    const today = getMindsetTodayKey().replace(/-/g, "");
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
    showToast("📅 Đã tải lịch nhắc 3 thời điểm vàng (.ics)!", "success");
  }

  // ============================================================================
  // Render: Leader Dashboard (Anh Khoa)
  // ============================================================================
  function renderLeaderDashboard() {
    const totalMembers = state.members.length;
    const allTodayTasks = state.tasks.filter((t) => t.timeframe === "today");
    const allTodayDone = allTodayTasks.filter((t) => t.is_done).length;
    const todayPct = allTodayTasks.length ? Math.round((allTodayDone / allTodayTasks.length) * 100) : 0;

    const totalCv = state.members.reduce((sum, m) => sum + (Number(m.current_cv) || 0), 0);
    const achievedBronze = state.members.filter((m) => (Number(m.current_cv) || 0) >= (state.settings.bronze_cv || 2000)).length;

    const openSupports = state.supports.filter((s) => s.status !== "settled");
    const totalOpenMoney = openSupports
      .filter((s) => s.kind === "money")
      .reduce((sum, s) => sum + (Number(s.amount_vnd) || 0), 0);
    const totalOpenProdQty = openSupports
      .filter((s) => s.kind === "product")
      .reduce((sum, s) => sum + (Number(s.quantity) || 0), 0);
    const reportedCount = openSupports.filter((s) => s.f1_reported_paid).length;

    const filteredMembers = state.members.filter((m) => {
      const q = state.searchQuery.trim().toLowerCase();
      if (q && !m.name.toLowerCase().includes(q) && !(m.role_focus || "").toLowerCase().includes(q)) {
        return false;
      }
      const st = getMemberStats(m.id);
      if (state.sidebarFilter === "pending_today") {
        return st.todayTasks.some((t) => !t.is_done);
      }
      if (state.sidebarFilter === "has_support") {
        return st.openSupports.length > 0;
      }
      return true;
    });

    const selected = state.members.find((m) => m.id === state.selectedMemberId) || state.members[0] || null;
    const unpaidRetailCount = state.retailOrders.filter((r) => r.payment_status !== "paid").length;

    return `
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand">
            <div class="brand-mark">VN</div>
            <div>
              <h1 class="brand-title">${esc(state.settings.project_name || "Dự án Vinalink — Đội nhóm F1")}</h1>
              <p class="brand-sub">Leader: <strong>${esc(state.settings.leader_name || "Anh Khoa")}</strong> · Quản lý F1, Điểm CV, Sổ hỗ trợ & Khách bán lẻ</p>
            </div>
          </div>
          <div class="topbar-actions">
            <span class="sync-pill ${state.online ? "" : "offline"}" title="${state.online ? "Đồng bộ trực tiếp Supabase Cloud" : "Chế độ lưu cục bộ"}">
              <span class="sync-dot"></span>
              ${state.online ? "Cloud Live" : "Lưu cục bộ"}
            </span>
            ${
              state.authSession?.user?.email
                ? `<span class="user-email-pill" title="Đang đăng nhập Leader: ${esc(state.authSession.user.email)}">✉️ ${esc(state.authSession.user.email)}</span>`
                : ""
            }
            <button class="btn btn-sm" data-action="refresh" title="Làm mới dữ liệu từ Cloud">🔄 Làm mới</button>
            <a class="btn btn-soft btn-sm" href="muc-tieu-2027" target="_blank" title="Mở Bản đồ Mục tiêu 2027 & Lộ trình từng tháng">🎯 Mục tiêu 2027</a>
            <a class="btn btn-soft btn-sm" href="cai-dat-nao-bo" target="_blank" title="Mở trang Cài đặt não bộ 3 thời điểm vàng">🧠 Não bộ</a>
            <a class="btn btn-soft btn-sm" href="lien-ket-nhiem-mau" target="_blank" title="Mở trang Dự án Liên Kết Nhiệm Màu (so sánh HBL/Amway vs Vinalink) gửi F1">✨ Liên Kết Nhiệm Màu</a>
            <a class="btn btn-gold btn-sm" href="manager" target="_blank" title="Mở trang Case Study Lộ trình Manager 05/2027 để gửi cho đội nhóm & khách">🏆 Lộ trình Manager</a>
            <button class="btn btn-sm" data-action="open-meeting-planner" title="So khớp khung giờ rảnh & tính cách cả đội F1 để xếp lịch họp online">📅 Lịch họp F1</button>
            <button class="btn btn-sm" data-action="open-ledger">📊 Sổ công nợ F1</button>
            <button class="btn btn-sm" data-action="open-settings">⚙️ Mốc CV & Link</button>
            ${
              state.leaderTab === "retail"
                ? `<button class="btn btn-primary btn-sm" data-action="open-add-retail">+ Thêm đơn lẻ</button>`
                : `<button class="btn btn-primary btn-sm" data-action="open-add-member">+ Thêm F1</button>`
            }
            <button class="btn btn-ghost btn-sm" data-action="open-set-password" title="Đặt hoặc đổi mật khẩu đăng nhập nhanh">🔑</button>
            <button class="btn btn-danger-soft btn-sm" data-action="logout" title="Đăng xuất khỏi trang Leader">🚪 Thoát</button>
          </div>
        </div>
      </header>

      <main class="container">
        ${renderLeaderMindsetCard()}
        <!-- Main Section Switcher (F1 Team vs Retail Customers) -->
        <div class="main-nav-bar">
          <div class="main-tabs" role="tablist">
            <button class="main-tab-btn ${state.leaderTab === "f1" ? "active" : ""}" data-leader-tab="f1" role="tab">
              👥 Đội nhóm F1 <span class="tf-count">${totalMembers}</span>
            </button>
            <button class="main-tab-btn ${state.leaderTab === "retail" ? "active" : ""}" data-leader-tab="retail" role="tab">
              🛒 Khách bán lẻ <span class="tf-count">${state.retailOrders.length}</span>
              ${unpaidRetailCount > 0 ? `<span class="main-tab-badge">${unpaidRetailCount} chưa CK</span>` : ""}
            </button>
          </div>
          ${
            state.leaderTab === "retail"
              ? `<div style="display:flex;gap:8px;flex-wrap:wrap">
                  <button class="btn btn-soft btn-sm" data-action="open-excel-import">📥 Upload Excel / CSV</button>
                  <button class="btn btn-sm" data-action="export-retail-excel">📤 Xuất Excel (.xlsx)</button>
                  <button class="btn btn-sm" data-action="download-retail-template">📄 File mẫu</button>
                </div>`
              : ""
          }
        </div>

        ${
          state.leaderTab === "retail"
            ? renderRetailSection()
            : `
        <!-- 4 KPI Cards -->
        <section class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-head"><span>Đội ngũ F1 trực tiếp</span><span>👥</span></div>
            <div class="kpi-value">${totalMembers} bạn F1</div>
            <div class="kpi-sub">Mỗi bạn có 1 link check-in riêng tư gửi Zalo</div>
          </div>

          <div class="kpi-card">
            <div class="kpi-head"><span>Tiến độ việc Hôm nay</span><span>🔥</span></div>
            <div class="kpi-value">${allTodayDone}/${allTodayTasks.length} <span style="font-size:15px;font-weight:700;color:var(--primary)">(${todayPct}%)</span></div>
            <div class="mini-bar"><div class="mini-bar-fill" style="width:${todayPct}%"></div></div>
          </div>

          <div class="kpi-card">
            <div class="kpi-head"><span>Tổng điểm CV nhóm F1</span><span>🏆</span></div>
            <div class="kpi-value mono">${formatCv(totalCv)}</div>
            <div class="kpi-sub">Đã đạt từ Gói Đồng: <strong>${achievedBronze}/${totalMembers}</strong> bạn · Mốc ${formatCv(state.settings.bronze_cv)} / ${formatCv(state.settings.silver_cv)} / ${formatCv(state.settings.gold_cv)}</div>
          </div>

          <div class="kpi-card clickable" data-action="open-ledger" title="Bấm xem chi tiết toàn bộ công nợ & sản phẩm anh Khoa support">
            <div class="kpi-head"><span>Anh Khoa đang Support</span><span>🤝</span></div>
            <div class="kpi-value" style="color:${totalOpenMoney > 0 || totalOpenProdQty > 0 ? "var(--danger)" : "var(--success)"}">
              ${formatVnd(totalOpenMoney)}
            </div>
            <div class="kpi-sub">
              <span>+ <strong>${formatQty(totalOpenProdQty)}</strong> sản phẩm đang giao</span>
              ${reportedCount > 0 ? `<span class="tag tag-gold">🔔 ${reportedCount} báo đã trả</span>` : `<span style="color:var(--primary);font-weight:600">Xem sổ →</span>`}
            </div>
          </div>
        </section>

        <!-- Main 2-Column Workspace -->
        <section class="workspace-grid">
          <!-- Left Sidebar: F1 Roster -->
          <aside class="sidebar-card">
            <div class="sidebar-header">
              <div class="sidebar-title-row">
                <h2 class="sidebar-title">Danh sách F1 (${filteredMembers.length})</h2>
                <button class="btn btn-ghost btn-xs" data-action="open-add-member">+ Mới</button>
              </div>
              <input
                type="search"
                class="search-input"
                id="member-search"
                placeholder="Tìm tên F1 hoặc nhiệm vụ..."
                value="${esc(state.searchQuery)}"
              />
              <div class="filter-pills">
                <button class="pill-btn ${state.sidebarFilter === "all" ? "active" : ""}" data-filter="all">Tất cả</button>
                <button class="pill-btn ${state.sidebarFilter === "pending_today" ? "active" : ""}" data-filter="pending_today">Còn việc hôm nay</button>
                <button class="pill-btn ${state.sidebarFilter === "has_support" ? "active" : ""}" data-filter="has_support">Đang có nợ/SP</button>
              </div>
            </div>

            <div class="member-list">
              ${
                filteredMembers.length
                  ? filteredMembers.map((m) => renderSidebarMember(m, selected?.id === m.id)).join("")
                  : `<div class="empty-state">Không tìm thấy F1 phù hợp bộ lọc.</div>`
              }
            </div>
          </aside>

          <!-- Right Detail Workbench -->
          <div class="detail-stack">
            ${selected ? renderMemberWorkbench(selected) : `<div class="card"><div class="card-body"><div class="empty-state">Chưa có F1 nào. Bấm <strong>+ Thêm F1</strong> để bắt đầu!</div></div></div>`}
          </div>
        </section>
            `
        }
      </main>
    `;
  }

  function renderSidebarMember(member, isActive) {
    const st = getMemberStats(member.id);
    const ts = getTierStatus(member.current_cv);
    const debtParts = [];
    if (st.openMoney > 0) debtParts.push(formatVndShort(st.openMoney));
    if (st.openProductCount > 0) debtParts.push(`${formatQty(st.openProductCount)} SP`);

    return `
      <button class="member-item ${isActive ? "active" : ""}" data-select-member="${esc(member.id)}">
        <div class="avatar" style="background:${esc(member.avatar_color || "#0f766e")}">${esc(initials(member.name))}</div>
        <div class="member-item-body">
          <div class="member-item-top">
            <span class="member-name">${esc(member.name)}</span>
            <span class="tag ${st.todayDone === st.todayTasks.length && st.todayTasks.length > 0 ? "tag-success" : "tag-today"}">
              ${st.todayDone}/${st.todayTasks.length} hôm nay
            </span>
          </div>
          <div class="member-focus">${esc(member.role_focus || "F1 Vinalink")}</div>
          <div class="member-meta-row">
            <span class="tag ${ts.rankClass} mono">${formatCv(ts.cur)}</span>
            ${debtParts.length ? `<span class="tag tag-danger">🤝 ${esc(debtParts.join(" · "))}</span>` : ""}
            ${st.hasReportedPaid ? `<span class="tag tag-gold">🔔 Chờ duyệt</span>` : ""}
          </div>
        </div>
      </button>
    `;
  }

  function renderMemberWorkbench(member) {
    const st = getMemberStats(member.id);
    const ts = getTierStatus(member.current_cv);
    const shareUrl = buildF1Link(member, false);
    const previewUrl = buildF1Link(member, true);

    const tfCounts = {
      all: st.tasks.length,
      today: st.tasks.filter((t) => t.timeframe === "today").length,
      tomorrow: st.tasks.filter((t) => t.timeframe === "tomorrow").length,
      next_week: st.tasks.filter((t) => t.timeframe === "next_week").length,
      later: st.tasks.filter((t) => t.timeframe === "later").length,
    };

    const visibleGroups =
      state.timeframeTab === "all"
        ? TIMEFRAMES
        : TIMEFRAMES.filter((tf) => tf.key === state.timeframeTab);

    return `
      <!-- 1. Member Hero & Private Link Card -->
      <section class="card hero-card">
        <div class="card-body">
          <div class="hero-top">
            <div class="hero-identity">
              <div class="avatar avatar-lg" style="background:${esc(member.avatar_color || "#0f766e")}">${esc(initials(member.name))}</div>
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                  <h2 class="hero-name">${esc(member.name)}</h2>
                  <span class="tag ${ts.rankClass}">${ts.rankLabel}</span>
                </div>
                <p class="hero-focus">${esc(member.role_focus || "Thành viên F1 dự án Vinalink")}</p>
              </div>
            </div>
            <div class="hero-actions">
              <button class="btn btn-primary btn-sm" data-action="copy-f1-link" data-member="${esc(member.id)}">🔗 Copy Link riêng</button>
              <button class="btn btn-soft btn-sm" data-action="copy-zalo-msg" data-member="${esc(member.id)}">💬 Copy tin nhắn Zalo</button>
              <a class="btn btn-sm" href="${esc(previewUrl)}" target="_self">👁️ Xem góc nhìn F1</a>
              <button class="btn btn-sm" data-action="open-edit-member" data-member="${esc(member.id)}">✏️ Sửa F1</button>
            </div>
          </div>

          <div class="share-box">
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);margin-bottom:2px">LINK RIÊNG TƯ GỬI ${esc(member.name.toUpperCase())} (CHỈ XEM ĐƯỢC VIỆC & MỤC CỦA RIÊNG BẠN NÀY)</div>
              <div class="share-link-text">${esc(shareUrl)}</div>
            </div>
            <button class="btn btn-xs" data-action="copy-f1-link" data-member="${esc(member.id)}">📋 Sao chép</button>
          </div>

          ${
            member.leader_message
              ? `<div class="leader-note-box">
                  <div><strong>💌 Lời nhắn của anh Khoa hiển thị trên trang của ${esc(member.name)}:</strong><br/>${esc(member.leader_message)}</div>
                  <button class="btn btn-ghost btn-xs" data-action="open-edit-member" data-member="${esc(member.id)}">Sửa</button>
                </div>`
              : ""
          }
        </div>
      </section>

      <!-- 1B. Personality & Free-Time Coach Card (for AI Strategy & Online Meeting) -->
      ${(() => {
        const pMeta = getPersonalityMeta(member.personality_type);
        const slots = normalizeSlots(member.free_time_slots);
        return `
          <section class="card">
            <div class="card-header">
              <div class="card-title-group">
                <h3 class="card-title">🧬 Tính cách & Thời gian rảnh của ${esc(member.name)}</h3>
                ${member.personality_type ? `<span class="tag tag-primary">${esc(pMeta.label.split("—")[0].trim())}</span>` : `<span class="tag">Chưa phân loại</span>`}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn btn-gold btn-sm" data-action="copy-ai-prompt" data-member="${esc(member.id)}">✨ Prompt AI theo tính cách</button>
                <button class="btn btn-soft btn-sm" data-action="copy-meeting-invite" data-member="${esc(member.id)}">📅 Copy mời họp 1-1</button>
              </div>
            </div>
            <div class="card-body">
              <form id="member-profile-coach-form" data-member="${esc(member.id)}">
                <div class="profile-coach-grid">
                  <div class="profile-coach-box">
                    <div class="profile-coach-label">
                      <span>🎭 Nhóm tính cách (DISC) &amp; Đặc điểm</span>
                    </div>
                    <select class="select" name="personality_type">
                      ${PERSONALITY_OPTIONS.map(
                        (opt) => `<option value="${esc(opt.key)}" ${(member.personality_type || "") === opt.key ? "selected" : ""}>${esc(opt.label)}</option>`
                      ).join("")}
                    </select>
                    <textarea class="textarea" name="personality_notes" style="min-height:76px" placeholder="Ghi tính cách nổi bật, điểm mạnh, động lực và điều cần lưu ý khi dẫn dắt ${esc(member.name)}...">${esc(member.personality_notes || "")}</textarea>
                    <div class="coach-hint-strip">💡 ${esc(pMeta.hint)}</div>
                  </div>

                  <div class="profile-coach-box">
                    <div class="profile-coach-label">
                      <span>🕒 Thời gian rảnh (họp Online / Đào tạo)</span>
                      <span class="mono" style="font-size:11.5px;color:var(--primary)">${slots.length} khung chọn</span>
                    </div>
                    <div class="slot-pills-wrap">
                      ${FREE_TIME_SLOTS.map(
                        (sl) => `
                          <label class="slot-pill-check">
                            <input type="checkbox" name="free_time_slots" value="${esc(sl.key)}" ${slots.includes(sl.key) ? "checked" : ""} />
                            <span>${esc(sl.label)}</span>
                          </label>
                        `
                      ).join("")}
                    </div>
                    <textarea class="textarea" name="free_time_notes" style="min-height:66px" placeholder="Ghi chú cụ thể: ví dụ Rảnh tối T3, T5 sau 20h & sáng CN 8h–10h; bận giờ hành chính...">${esc(member.free_time_notes || "")}</textarea>
                  </div>
                </div>
                <div style="display:flex;justify-content:flex-end;margin-top:12px">
                  <button type="submit" class="btn btn-primary btn-sm">💾 Lưu Tính cách &amp; Thời gian rảnh</button>
                </div>
              </form>
            </div>
          </section>
        `;
      })()}

      <!-- 2. To-Do List by Timeframe (Today / Tomorrow / Next Week / Later) -->
      <section class="card">
        <div class="card-header">
          <div class="card-title-group">
            <h3 class="card-title">📋 Kế hoạch việc cần làm của ${esc(member.name)}</h3>
            <span class="tag tag-success">${st.allDone}/${st.tasks.length} hoàn thành</span>
          </div>
          <div class="timeframe-tabs">
            <button class="tf-tab ${state.timeframeTab === "all" ? "active" : ""}" data-tf-tab="all">
              Tất cả <span class="tf-count">${tfCounts.all}</span>
            </button>
            ${TIMEFRAMES.map(
              (tf) => `
                <button class="tf-tab ${state.timeframeTab === tf.key ? "active" : ""}" data-tf-tab="${tf.key}">
                  ${tf.icon} ${tf.label} <span class="tf-count">${tfCounts[tf.key]}</span>
                </button>`
            ).join("")}
          </div>
        </div>

        <div class="card-body">
          <!-- Quick Add Form -->
          <form id="quick-add-task-form" class="quick-add-form" data-member="${esc(member.id)}">
            <input
              type="text"
              name="title"
              class="input qa-title"
              placeholder="+ Thêm việc mới cho ${esc(member.name)} (ví dụ: Đọc chương 2 sách..., Đăng bài nhóm...)"
              required
            />
            <select name="timeframe" class="select">
              <option value="today" ${state.timeframeTab === "today" ? "selected" : ""}>🔥 Hôm nay</option>
              <option value="tomorrow" ${state.timeframeTab === "tomorrow" ? "selected" : ""}>📅 Ngày mai</option>
              <option value="next_week" ${state.timeframeTab === "next_week" ? "selected" : ""}>🗓️ Tuần sau</option>
              <option value="later" ${state.timeframeTab === "later" ? "selected" : ""}>📌 Ghi chú thêm</option>
            </select>
            <select name="priority" class="select">
              <option value="high">⚡ Ưu tiên cao</option>
              <option value="normal" selected>● Bình thường</option>
              <option value="low">○ Nhẹ nhàng</option>
            </select>
            <button type="submit" class="btn btn-primary qa-submit">+ Thêm việc</button>
          </form>

          <!-- Grouped Task Lists -->
          ${visibleGroups
            .map((tf) => {
              const items = st.tasks.filter((t) => t.timeframe === tf.key);
              if (state.timeframeTab === "all" && tf.key === "later" && items.length === 0) return "";
              return `
                <div class="tf-group">
                  <div class="tf-group-head">
                    <span class="tf-group-label ${tf.key}">${tf.icon} ${tf.heading}</span>
                    <button class="btn btn-ghost btn-xs" data-action="open-add-task" data-member="${esc(member.id)}" data-tf="${tf.key}">+ Thêm chi tiết</button>
                  </div>
                  ${
                    items.length
                      ? `<div class="task-list">${items.map((t) => renderLeaderTaskCard(t)).join("")}</div>`
                      : `<div class="empty-state">Chưa có đầu việc nào cho mục <strong>${tf.label}</strong>.</div>`
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      </section>

      <!-- 3. CV Points & Package Milestones (Bronze / Silver / Gold) + AI Strategy -->
      <section class="card">
        <div class="card-header">
          <div class="card-title-group">
            <h3 class="card-title">🏆 Điểm CV & Lộ trình lên Gói (Đồng · Bạc · Vàng)</h3>
          </div>
          <button class="btn btn-gold btn-sm" data-action="copy-ai-prompt" data-member="${esc(member.id)}">✨ Copy Prompt hỏi AI chiến thuật</button>
        </div>

        <div class="card-body">
          <div class="cv-top-row">
            <div class="cv-big-display">
              <span style="font-size:13px;font-weight:700;color:var(--text-muted)">ĐIỂM HIỆN TẠI:</span>
              <span class="cv-number">${formatCv(ts.cur)}</span>
              <span class="tag ${ts.rankClass}">${ts.rankLabel}</span>
            </div>

            <form id="cv-update-form" class="cv-editor" data-member="${esc(member.id)}">
              <input type="number" name="cv" class="input" min="0" step="100" value="${ts.cur}" aria-label="Điểm CV hiện tại" />
              <button type="button" class="btn btn-sm" data-action="bump-cv" data-delta="500">+500</button>
              <button type="button" class="btn btn-sm" data-action="bump-cv" data-delta="1000">+1.000</button>
              <button type="submit" class="btn btn-primary btn-sm">Lưu điểm</button>
            </form>
          </div>

          <div class="tiers-grid">
            ${ts.tiers
              .map(
                (tier) => `
                  <div class="tier-card ${tier.key} ${tier.achieved ? "achieved" : ""}">
                    <div class="tier-head">
                      <span>${tier.icon} ${tier.name}</span>
                      <span class="tier-target">${formatCv(tier.target)}</span>
                    </div>
                    <div class="tier-remaining" style="color:${tier.achieved ? "var(--success)" : "var(--text)"}">
                      ${tier.achieved ? "✅ Đã cán mốc!" : `Cần thêm <span class="mono">${formatCv(tier.remaining)}</span>`}
                    </div>
                    <div class="tier-bar"><div class="tier-bar-fill" style="width:${tier.pct}%"></div></div>
                    <div style="font-size:11.5px;color:var(--text-secondary);display:flex;justify-content:space-between">
                      <span>Tiến độ: <strong>${tier.pct}%</strong></span>
                      <span>${formatCv(Math.min(ts.cur, tier.target))} / ${formatCv(tier.target)}</span>
                    </div>
                  </div>
                `
              )
              .join("")}
          </div>

          <div class="strategy-box">
            <div class="strategy-head">
              <span class="strategy-label">🧠 Ghi chú chiến thuật lên gói (để hỏi AI hoặc ghi lại lộ trình cho ${esc(member.name)})</span>
              <button class="btn btn-sm btn-soft" data-action="save-strategy" data-member="${esc(member.id)}">💾 Lưu chiến thuật</button>
            </div>
            <textarea id="strategy-textarea" class="textarea" placeholder="Ghi chú hướng đi, sản phẩm chủ lực hoặc dán chiến thuật từ AI vào đây...">${esc(member.strategy_notes || "")}</textarea>
          </div>
        </div>
      </section>

      <!-- 4. Support & Debt Ledger (Money & Vinalink Products) -->
      <section class="card">
        <div class="card-header">
          <div class="card-title-group">
            <h3 class="card-title">🤝 Hỗ trợ / Công nợ của ${esc(member.name)} với Anh Khoa</h3>
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <label class="toggle-row" title="Cho phép F1 nhìn thấy danh sách khoản tiền/sản phẩm anh Khoa đang support trên link riêng của họ">
              <input type="checkbox" id="toggle-show-support" data-member="${esc(member.id)}" ${member.show_support_to_f1 ? "checked" : ""} />
              <span>Hiện trên link riêng của ${esc(member.name)}</span>
            </label>
            <button class="btn btn-primary btn-sm" data-action="open-add-support" data-member="${esc(member.id)}">+ Ghi nợ / Sản phẩm</button>
          </div>
        </div>

        <div class="card-body">
          <div class="support-summary-strip">
            <div class="summary-chip ${st.openMoney > 0 ? "debt-alert" : "clear"}">
              💰 Tiền đang nợ: <span class="mono">${formatVnd(st.openMoney)}</span>
            </div>
            <div class="summary-chip ${st.openProducts.length > 0 ? "debt-alert" : "clear"}">
              📦 Sản phẩm đang support:
              <strong>
                ${
                  st.openProducts.length
                    ? st.openProducts.map((p) => `${formatQty(p.quantity)} ${esc(p.unit)} ${esc(p.item_name)}`).join(", ")
                    : "Không có"
                }
              </strong>
            </div>
          </div>

          ${
            st.supports.length
              ? `<div class="support-list">${st.supports.map((s) => renderSupportRow(s, false)).join("")}</div>`
              : `<div class="empty-state">Hiện ${esc(member.name)} chưa có khoản tiền hay sản phẩm nào đang nợ anh Khoa.</div>`
          }
        </div>
      </section>
    `;
  }

  function renderLeaderTaskCard(task) {
    const cat = CATEGORIES[task.category] || CATEGORIES.general;
    const nextShift =
      task.timeframe === "today"
        ? { to: "tomorrow", label: "→ Mai" }
        : task.timeframe === "tomorrow"
          ? { to: "today", label: "← Hôm nay" }
          : { to: "tomorrow", label: "← Ngày mai" };

    return `
      <div class="task-card ${task.is_done ? "done" : ""}">
        <button class="check-btn ${task.is_done ? "checked" : ""}" data-action="toggle-task" data-task="${esc(task.id)}" aria-label="Đánh dấu hoàn thành">
          ${task.is_done ? "✓" : ""}
        </button>
        <div class="task-main">
          <div class="task-title-row">
            <span class="task-title">${esc(task.title)}</span>
            ${task.priority === "high" && !task.is_done ? `<span class="tag tag-danger">⚡ Ưu tiên</span>` : ""}
          </div>
          ${task.description ? `<p class="task-desc">${esc(task.description)}</p>` : ""}
          ${
            task.resource_url
              ? `<div style="margin-top:5px;font-size:12.5px">🔗 <a href="${esc(task.resource_url)}" target="_blank" rel="noopener noreferrer">${esc(task.resource_url)}</a></div>`
              : ""
          }
          ${
            task.f1_note
              ? `<div class="task-f1-note"><strong>💬 Ghi chú / Báo cáo từ F1:</strong> ${esc(task.f1_note)}</div>`
              : ""
          }
          <div class="task-footer">
            <div class="task-badges">
              <span class="tag tag-neutral">${cat.icon} ${cat.label}</span>
              ${task.is_done && task.done_at ? `<span class="tag tag-success">✓ Xong lúc ${formatTimeAgo(task.done_at)}</span>` : ""}
            </div>
            <div class="task-actions">
              <button class="btn btn-xs" data-action="shift-task" data-task="${esc(task.id)}" data-to="${nextShift.to}" title="Chuyển khung thời gian">${nextShift.label}</button>
              <button class="btn btn-xs" data-action="open-edit-task" data-task="${esc(task.id)}">Sửa</button>
              <button class="btn btn-xs btn-danger-soft" data-action="delete-task" data-task="${esc(task.id)}">Xóa</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSupportRow(sup, isF1View) {
    const isSettled = sup.status === "settled";
    const statusTag =
      sup.status === "settled"
        ? `<span class="tag tag-success">✅ Đã hoàn tất</span>`
        : sup.status === "partial"
          ? `<span class="tag tag-bronze">⏳ Đã trả một phần</span>`
          : `<span class="tag tag-danger">📌 Đang mở</span>`;

    const primaryValue =
      sup.kind === "money"
        ? formatVnd(sup.amount_vnd)
        : `${formatQty(sup.quantity)} ${esc(sup.unit || "sp")}${sup.amount_vnd > 0 ? ` (~${formatVnd(sup.amount_vnd)})` : ""}`;

    return `
      <div class="support-item ${isSettled ? "settled" : ""}">
        <div class="support-item-left">
          <div class="support-icon ${sup.kind === "money" ? "money" : "product"}">${sup.kind === "money" ? "💰" : "📦"}</div>
          <div style="min-width:0;flex:1">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="support-title">${esc(sup.item_name)}</span>
              <span class="support-amount">${primaryValue}</span>
              ${statusTag}
              ${
                !isSettled && sup.f1_reported_paid
                  ? `<span class="tag tag-gold">🔔 F1 đã báo gửi trả — chờ anh Khoa xác nhận</span>`
                  : ""
              }
            </div>
            ${sup.paid_note ? `<div class="support-note">${esc(sup.paid_note)}</div>` : ""}
            ${sup.support_date ? `<div class="support-note">Ngày ghi nhận: ${esc(sup.support_date)}</div>` : ""}
          </div>
        </div>

        <div class="task-actions">
          ${
            isF1View
              ? !isSettled
                ? `<button class="btn btn-xs ${sup.f1_reported_paid ? "btn-gold" : "btn-soft"}" data-action="f1-report-paid" data-support="${esc(sup.id)}">
                    ${sup.f1_reported_paid ? "✓ Đã báo anh Khoa" : "🙋 Báo anh Khoa đã trả"}
                  </button>`
                : ""
              : `
                <button class="btn btn-xs ${isSettled ? "" : "btn-soft"}" data-action="toggle-support-settled" data-support="${esc(sup.id)}">
                  ${isSettled ? "Mở lại" : "✓ Đã hoàn tất"}
                </button>
                <button class="btn btn-xs" data-action="open-edit-support" data-support="${esc(sup.id)}">Sửa</button>
                <button class="btn btn-xs btn-danger-soft" data-action="delete-support" data-support="${esc(sup.id)}">Xóa</button>
              `
          }
        </div>
      </div>
    `;
  }

  // ============================================================================
  // Render: F1 Personal Portal (Individual Share Link)
  // ============================================================================
  function renderF1Portal() {
    if (state.error === "INVALID_LINK" || !state.members[0]) {
      return `
        <div class="f1-shell" style="padding-top:60px">
          <div class="card">
            <div class="card-body" style="text-align:center;padding:36px 24px">
              <div style="font-size:42px;margin-bottom:10px">🔒</div>
              <h2 style="margin:0 0 8px">Liên kết riêng không hợp lệ</h2>
              <p style="color:var(--text-secondary);margin:0 0 18px">
                Mỗi thành viên F1 trong dự án Vinalink có 1 đường link riêng bảo mật.<br/>
                Vui lòng nhắn <strong>${esc(state.settings.leader_name || "Anh Khoa")}</strong> gửi lại link check-in mới nhất cho bạn nhé!
              </p>
            </div>
          </div>
        </div>
      `;
    }

    const member = state.members[0];
    const st = getMemberStats(member.id);
    const ts = getTierStatus(member.current_cv);
    const todayPct = st.todayTasks.length ? Math.round((st.todayDone / st.todayTasks.length) * 100) : 0;

    const visibleGroups =
      state.f1TimeframeTab === "all"
        ? TIMEFRAMES.filter((tf) => tf.key !== "later" || st.tasks.some((t) => t.timeframe === "later"))
        : TIMEFRAMES.filter((tf) => tf.key === state.f1TimeframeTab);

    return `
      ${
        state.isPreview
          ? `<div class="preview-banner">
              <span>👁️ Đang xem trước giao diện link riêng của <strong>${esc(member.name)}</strong></span>
              <a class="btn btn-xs btn-primary" href="${esc(window.location.pathname)}">← Quay lại trang Leader Anh Khoa</a>
            </div>`
          : ""
      }

      <div class="f1-shell">
        <!-- Personal Hero Banner -->
        <section class="f1-hero">
          <div class="f1-hero-top">
            <div style="display:flex;align-items:center;gap:12px">
              <div class="avatar avatar-lg" style="background:rgba(255,255,255,0.2);border:1.5px solid rgba(255,255,255,0.35)">${esc(initials(member.name))}</div>
              <div>
                <h1 class="f1-greeting">Chào ${esc(member.name)} 👋</h1>
                <p class="f1-role">${esc(member.role_focus || "Đồng hành dự án Vinalink cùng Anh Khoa")}</p>
              </div>
            </div>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.28);color:#fff" data-action="refresh">🔄 Làm mới</button>
          </div>

          ${
            member.leader_message
              ? `<div class="f1-leader-msg"><strong>💌 Nhắn từ ${esc(state.settings.leader_name || "Anh Khoa")}:</strong> ${esc(member.leader_message)}</div>`
              : ""
          }

          <div class="f1-progress-wrap">
            <div class="f1-progress-label">
              <span>Tiến độ việc Hôm nay: ${st.todayDone}/${st.todayTasks.length} việc</span>
              <span>${todayPct === 100 && st.todayTasks.length > 0 ? "🎉 Xuất sắc 100%!" : `${todayPct}%`}</span>
            </div>
            <div class="f1-progress-bar">
              <div class="f1-progress-fill" style="width:${todayPct}%"></div>
            </div>
          </div>
        </section>

        <!-- Timeframe Filter + Interactive Checklist -->
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">✅ Checklist công việc của bạn</h2>
            <div class="timeframe-tabs">
              <button class="tf-tab ${state.f1TimeframeTab === "all" ? "active" : ""}" data-f1-tf="all">Tất cả</button>
              <button class="tf-tab ${state.f1TimeframeTab === "today" ? "active" : ""}" data-f1-tf="today">🔥 Hôm nay</button>
              <button class="tf-tab ${state.f1TimeframeTab === "tomorrow" ? "active" : ""}" data-f1-tf="tomorrow">📅 Ngày mai</button>
              <button class="tf-tab ${state.f1TimeframeTab === "next_week" ? "active" : ""}" data-f1-tf="next_week">🗓️ Tuần sau</button>
            </div>
          </div>

          <div class="card-body">
            ${visibleGroups
              .map((tf) => {
                const items = st.tasks.filter((t) => t.timeframe === tf.key);
                return `
                  <div class="tf-group">
                    <div class="tf-group-head">
                      <span class="tf-group-label ${tf.key}">${tf.icon} ${tf.heading}</span>
                      <span style="font-size:12px;color:var(--text-muted)">${items.filter((i) => i.is_done).length}/${items.length} xong</span>
                    </div>
                    ${
                      items.length
                        ? `<div class="task-list">${items.map((t) => renderF1TaskCard(t)).join("")}</div>`
                        : `<div class="empty-state">Chưa có đầu việc cho mục ${tf.label}.</div>`
                    }
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- CV Points & Package Progress -->
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">🏆 Điểm CV & Mục tiêu lên Gói</h2>
            <span class="tag ${ts.rankClass} mono">${formatCv(ts.cur)} · ${ts.rankLabel}</span>
          </div>
          <div class="card-body">
            <div class="tiers-grid">
              ${ts.tiers
                .map(
                  (tier) => `
                    <div class="tier-card ${tier.key} ${tier.achieved ? "achieved" : ""}">
                      <div class="tier-head">
                        <span>${tier.icon} ${tier.name}</span>
                        <span class="tier-target">${formatCv(tier.target)}</span>
                      </div>
                      <div class="tier-remaining" style="color:${tier.achieved ? "var(--success)" : "var(--text)"}">
                        ${tier.achieved ? "✅ Đã đạt mốc!" : `Cần thêm <span class="mono">${formatCv(tier.remaining)}</span>`}
                      </div>
                      <div class="tier-bar"><div class="tier-bar-fill" style="width:${tier.pct}%"></div></div>
                    </div>
                  `
                )
                .join("")}
            </div>
            ${
              member.strategy_notes
                ? `<div class="strategy-box">
                    <div class="strategy-label" style="margin-bottom:4px">🧭 Định hướng chiến thuật từ ${esc(state.settings.leader_name || "Anh Khoa")}:</div>
                    <div style="font-size:13.5px;color:var(--text-secondary);white-space:pre-line">${esc(member.strategy_notes)}</div>
                  </div>`
                : ""
            }
          </div>
        </section>

        <!-- F1 Self-Update: Personality & Free Time for Coaching / Online Meetings -->
        ${(() => {
          const slots = normalizeSlots(member.free_time_slots);
          return `
            <section class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">🧬 Tính cách &amp; Thời gian rảnh của bạn</h2>
                  <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px">Điền giúp ${esc(state.settings.leader_name || "Anh Khoa")} &amp; AI lên chiến lược phù hợp nhất và xếp lịch họp Zoom đúng giờ rảnh của bạn!</div>
                </div>
              </div>
              <div class="card-body">
                <form id="f1-self-profile-form" data-member="${esc(member.id)}">
                  <div class="profile-coach-grid">
                    <div class="profile-coach-box">
                      <div class="profile-coach-label">🎭 Tính cách &amp; phong cách làm việc của bạn</div>
                      <select class="select" name="personality_type">
                        ${PERSONALITY_OPTIONS.map(
                          (opt) => `<option value="${esc(opt.key)}" ${(member.personality_type || "") === opt.key ? "selected" : ""}>${esc(opt.label)}</option>`
                        ).join("")}
                      </select>
                      <textarea class="textarea" name="personality_notes" style="min-height:74px" placeholder="Ví dụ: Mình thích học qua video ngắn, ngại bán hàng trực diện, mạnh về chia sẻ trải nghiệm thật...">${esc(member.personality_notes || "")}</textarea>
                    </div>
                    <div class="profile-coach-box">
                      <div class="profile-coach-label">🕒 Khung giờ bạn rảnh để họp online / đào tạo</div>
                      <div class="slot-pills-wrap">
                        ${FREE_TIME_SLOTS.map(
                          (sl) => `
                            <label class="slot-pill-check">
                              <input type="checkbox" name="free_time_slots" value="${esc(sl.key)}" ${slots.includes(sl.key) ? "checked" : ""} />
                              <span>${esc(sl.label)}</span>
                            </label>
                          `
                        ).join("")}
                      </div>
                      <textarea class="textarea" name="free_time_notes" style="min-height:66px" placeholder="Ghi cụ thể ngày/giờ tiện nhất cho bạn (VD: Tối T3 & T5 từ 20h–21h30, sáng CN)...">${esc(member.free_time_notes || "")}</textarea>
                    </div>
                  </div>
                  <div style="display:flex;justify-content:flex-end;margin-top:12px">
                    <button type="submit" class="btn btn-primary btn-sm">💾 Lưu gửi ${esc(state.settings.leader_name || "Anh Khoa")}</button>
                  </div>
                </form>
              </div>
            </section>
          `;
        })()}

        <!-- Support & Debt Transparency Card (if enabled by Khoa) -->
        ${
          member.show_support_to_f1
            ? `<section class="card">
                <div class="card-header">
                  <h2 class="card-title">🤝 Đối chiếu hỗ trợ cùng ${esc(state.settings.leader_name || "Anh Khoa")}</h2>
                  ${st.openSupports.length === 0 ? `<span class="tag tag-success">✓ Không có khoản mở</span>` : ""}
                </div>
                <div class="card-body">
                  ${
                    st.supports.length
                      ? `
                        <div class="support-summary-strip">
                          ${st.openMoney > 0 ? `<div class="summary-chip debt-alert">💰 Tiền hỗ trợ đang mở: <span class="mono">${formatVnd(st.openMoney)}</span></div>` : ""}
                          ${st.openProducts.length > 0 ? `<div class="summary-chip debt-alert">📦 Sản phẩm đang giữ: <strong>${st.openProducts.map((p) => `${formatQty(p.quantity)} ${esc(p.unit)} ${esc(p.item_name)}`).join(", ")}</strong></div>` : ""}
                        </div>
                        <div class="support-list">${st.supports.map((s) => renderSupportRow(s, true)).join("")}</div>
                      `
                      : `<div class="empty-state">Hiện chưa có khoản hỗ trợ hay sản phẩm nào cần đối chiếu.</div>`
                  }
                </div>
              </section>`
            : ""
        }

        <div style="text-align:center;font-size:12px;color:var(--text-muted);padding-top:4px">
          ${state.online ? "☁️ Mọi dấu tick của bạn được đồng bộ tự động tới anh Khoa" : "💾 Đang chạy chế độ lưu cục bộ"}
        </div>
      </div>
    `;
  }

  function renderF1TaskCard(task) {
    const cat = CATEGORIES[task.category] || CATEGORIES.general;
    return `
      <div class="task-card ${task.is_done ? "done" : ""}">
        <button class="check-btn f1-task-check ${task.is_done ? "checked" : ""}" data-action="toggle-task" data-task="${esc(task.id)}" aria-label="Tick hoàn thành">
          ${task.is_done ? "✓" : ""}
        </button>
        <div class="task-main">
          <div class="task-title-row">
            <span class="task-title">${esc(task.title)}</span>
            ${task.priority === "high" && !task.is_done ? `<span class="tag tag-danger">⚡ Quan trọng</span>` : ""}
          </div>
          ${task.description ? `<p class="task-desc">${esc(task.description)}</p>` : ""}
          ${
            task.resource_url
              ? `<div style="margin-top:5px;font-size:13px">🔗 <a href="${esc(task.resource_url)}" target="_blank" rel="noopener noreferrer">Mở tài liệu / link đính kèm</a></div>`
              : ""
          }
          ${
            task.f1_note
              ? `<div class="task-f1-note"><strong>💬 Báo cáo của bạn:</strong> ${esc(task.f1_note)}</div>`
              : ""
          }
          <div class="task-footer">
            <div class="task-badges">
              <span class="tag tag-neutral">${cat.icon} ${cat.label}</span>
              ${task.is_done && task.done_at ? `<span class="tag tag-success">✓ Đã tick lúc ${formatTimeAgo(task.done_at)}</span>` : ""}
            </div>
            <button class="btn btn-xs btn-soft" data-action="open-f1-note" data-task="${esc(task.id)}">
              ${task.f1_note ? "✏️ Sửa báo cáo" : "💬 Ghi chú / Báo cáo"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // Modals (Add/Edit F1, Task, Support, Settings, Global Ledger, F1 Note)
  // ============================================================================
  function openModal(html, wide = false) {
    const root = document.getElementById("modal-root");
    root.innerHTML = `<div class="modal-card ${wide ? "wide" : ""}">${html}</div>`;
    root.classList.remove("hidden");
    root.onclick = (e) => {
      if (e.target === root) closeModal();
    };
    root.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.onclick = closeModal;
    });
    window.onkeydown = (e) => {
      if (e.key === "Escape") closeModal();
    };
  }

  function closeModal() {
    const root = document.getElementById("modal-root");
    root.classList.add("hidden");
    root.innerHTML = "";
    window.onkeydown = null;
  }

  function openMeetingPlannerModal() {
    const slotStats = FREE_TIME_SLOTS.map((sl) => {
      const avail = state.members.filter((m) => normalizeSlots(m.free_time_slots).includes(sl.key));
      return { ...sl, avail };
    }).sort((a, b) => b.avail.length - a.avail.length);

    const maxAvail = Math.max(...slotStats.map((x) => x.avail.length), 0);

    openModal(`
      <div class="modal-header">
        <div>
          <h3 class="modal-title">📅 Lịch Họp Online &amp; Đào Tạo Cả Đội F1</h3>
          <div style="font-size:12px;color:var(--text-muted)">Tự động so khớp khung giờ rảnh &amp; nhóm tính cách của ${state.members.length} F1 để chọn giờ họp đông đủ nhất</div>
        </div>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:16px;max-height:72vh;overflow-y:auto">
        <div>
          <div style="font-weight:800;font-size:13.5px;margin-bottom:8px">🔥 Xếp hạng khung giờ vàng họp nhóm Online</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${slotStats
              .map((s) => {
                const isBest = maxAvail > 0 && s.avail.length === maxAvail;
                return `
                  <div class="meeting-slot-row ${isBest ? "best" : ""}">
                    <div>
                      <div style="font-weight:800;font-size:13.5px">
                        ${esc(s.label)}
                        ${isBest ? `<span class="tag tag-success" style="margin-left:6px">⭐ Đông đủ nhất</span>` : ""}
                      </div>
                      <div class="meeting-names" style="margin-top:5px">
                        ${
                          s.avail.length
                            ? s.avail.map((m) => `<span class="meeting-name-chip">${esc(m.name)}</span>`).join("")
                            : `<span style="font-size:12px;color:var(--text-muted)">Chưa có F1 chọn khung giờ này</span>`
                        }
                      </div>
                    </div>
                    <span class="mono" style="font-weight:800;font-size:14px;color:${isBest ? "var(--primary-dark)" : "var(--text-secondary)"}">${s.avail.length}/${state.members.length} F1</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <div>
          <div style="font-weight:800;font-size:13.5px;margin-bottom:8px">🧬 Tổng quan Tính cách × Thời gian rảnh từng F1</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${state.members
              .map((m) => {
                const pMeta = getPersonalityMeta(m.personality_type);
                return `
                  <div style="padding:10px 12px;border-radius:11px;border:1px solid var(--border);background:#fff;font-size:12.5px">
                    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:3px">
                      <strong>${esc(m.name)}</strong>
                      <span class="tag">${m.personality_type ? esc(pMeta.label.split("—")[0].trim()) : "Chưa phân loại DISC"}</span>
                    </div>
                    <div style="color:var(--text-secondary)"><strong>Tính cách:</strong> ${esc(m.personality_notes || "Chưa ghi chú")}</div>
                    <div style="color:var(--primary-dark);margin-top:2px"><strong>Giờ rảnh:</strong> ${esc(formatFreeSlots(m.free_time_slots))}${m.free_time_notes ? ` · ${esc(m.free_time_notes)}` : ""}</div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
      <div class="modal-footer" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
        <button type="button" class="btn btn-gold btn-sm" id="btn-copy-team-meeting-prompt">🤖 Copy Prompt AI lập lịch họp &amp; giáo án cả đội</button>
        <button type="button" class="btn" data-close-modal>Đóng</button>
      </div>
    `, true);

    const aiBtn = document.getElementById("btn-copy-team-meeting-prompt");
    if (aiBtn) {
      aiBtn.onclick = () => copyText(buildTeamMeetingAiPrompt(), "🤖 Đã copy Prompt AI lập lịch họp & đào tạo cho cả đội F1!");
    }
  }

  function openMemberModal(existing = null) {
    const isEdit = Boolean(existing);
    const color = existing?.avatar_color || AVATAR_COLORS[state.members.length % AVATAR_COLORS.length];

    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">${isEdit ? `✏️ Sửa thông tin F1: ${esc(existing.name)}` : "➕ Thêm F1 mới vào đội nhóm"}</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <form id="modal-member-form">
        <div class="modal-body">
          <div class="form-grid">
            <div class="field">
              <label>Tên F1 *</label>
              <input class="input" name="name" required value="${esc(existing?.name || "")}" placeholder="Ví dụ: Minh Anh" />
            </div>
            <div class="field">
              <label>Điểm CV hiện tại</label>
              <input class="input mono" type="number" name="current_cv" min="0" step="100" value="${Number(existing?.current_cv) || 0}" />
            </div>
            <div class="field full">
              <label>Trọng tâm công việc chính</label>
              <input class="input" name="role_focus" value="${esc(existing?.role_focus || "")}" placeholder="Ví dụ: Đọc sách, Quay review sản phẩm, Xây dựng Zalo..." />
            </div>
            <div class="field">
              <label>Nhóm tính cách (DISC)</label>
              <select class="select" name="personality_type">
                ${PERSONALITY_OPTIONS.map(
                  (opt) => `<option value="${esc(opt.key)}" ${(existing?.personality_type || "") === opt.key ? "selected" : ""}>${esc(opt.label)}</option>`
                ).join("")}
              </select>
            </div>
            <div class="field">
              <label>Ghi chú thời gian rảnh (họp online)</label>
              <input class="input" name="free_time_notes" value="${esc(existing?.free_time_notes || "")}" placeholder="VD: Tối T3, T5 sau 20h & sáng CN" />
            </div>
            <div class="field full">
              <label>Chi tiết tính cách &amp; điểm mạnh</label>
              <textarea class="textarea" name="personality_notes" style="min-height:64px" placeholder="Mô tả tính cách, điểm mạnh, động lực để AI/Leader dẫn dắt phù hợp...">${esc(existing?.personality_notes || "")}</textarea>
            </div>
            <div class="field full">
              <label>Lời nhắn động viên từ Anh Khoa (hiển thị trên đầu trang riêng của F1)</label>
              <textarea class="textarea" name="leader_message" placeholder="Lời nhắn ngắn gọn, gần gũi gửi bạn F1 này...">${esc(existing?.leader_message || "")}</textarea>
            </div>
            <div class="field">
              <label>Màu đại diện</label>
              <select class="select" name="avatar_color">
                ${AVATAR_COLORS.map(
                  (c) => `<option value="${c}" ${c === color ? "selected" : ""}>${c}</option>`
                ).join("")}
              </select>
            </div>
            <div class="field">
              <label>Hiển thị mục Hỗ trợ / Công nợ cho F1</label>
              <select class="select" name="show_support_to_f1">
                <option value="true" ${existing?.show_support_to_f1 !== false ? "selected" : ""}>Có — Minh bạch trên link riêng</option>
                <option value="false" ${existing?.show_support_to_f1 === false ? "selected" : ""}>Ẩn — Chỉ Anh Khoa thấy</option>
              </select>
            </div>
          </div>
        </div>
        <div class="modal-footer" style="justify-content:space-between">
          <div>
            ${isEdit ? `<button type="button" class="btn btn-danger-soft btn-sm" id="btn-delete-member">🗑️ Xóa F1</button>` : ""}
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="btn" data-close-modal>Hủy</button>
            <button type="submit" class="btn btn-primary">${isEdit ? "Lưu thay đổi" : "Tạo F1 & Sinh link riêng"}</button>
          </div>
        </div>
      </form>
    `);

    const form = document.getElementById("modal-member-form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      if (!name) return;

      if (isEdit) {
        const patch = {
          name,
          current_cv: Math.max(0, parseInt(fd.get("current_cv"), 10) || 0),
          role_focus: String(fd.get("role_focus") || "").trim(),
          personality_type: String(fd.get("personality_type") || "").trim(),
          personality_notes: String(fd.get("personality_notes") || "").trim(),
          free_time_notes: String(fd.get("free_time_notes") || "").trim(),
          leader_message: String(fd.get("leader_message") || "").trim(),
          avatar_color: String(fd.get("avatar_color") || color),
          show_support_to_f1: fd.get("show_support_to_f1") === "true",
        };
        Object.assign(existing, patch);
        closeModal();
        render();
        await persistUpdate("vnl_members", `id=eq.${encodeURIComponent(existing.id)}`, patch);
        showToast(`Đã cập nhật thông tin ${name}!`, "success");
      } else {
        const baseSlug = slugify(name);
        const id = state.members.some((m) => m.id === baseSlug) ? `${baseSlug}-${Math.random().toString(36).slice(2, 5)}` : baseSlug;
        const newMember = {
          id,
          workspace_id: WORKSPACE_ID,
          name,
          role_focus: String(fd.get("role_focus") || "").trim() || "Thành viên F1 Vinalink",
          personality_type: String(fd.get("personality_type") || "").trim(),
          personality_notes: String(fd.get("personality_notes") || "").trim(),
          free_time_slots: [],
          free_time_notes: String(fd.get("free_time_notes") || "").trim(),
          share_token: randomToken(baseSlug),
          avatar_color: String(fd.get("avatar_color") || color),
          current_cv: Math.max(0, parseInt(fd.get("current_cv"), 10) || 0),
          target_package: "bronze",
          strategy_notes: 'Bấm "Copy Prompt hỏi AI chiến thuật" để lập kế hoạch lên gói Đồng / Bạc / Vàng.',
          leader_message: String(fd.get("leader_message") || "").trim() || `Chào ${name}, hoàn thành việc nào em tick vào đây để anh Khoa tiện theo dõi và hỗ trợ nhé!`,
          show_support_to_f1: fd.get("show_support_to_f1") === "true",
          sort_order: state.members.length + 1,
        };
        state.members.push(newMember);
        state.selectedMemberId = newMember.id;
        closeModal();
        render();
        await persistInsert("vnl_members", newMember);
        showToast(`Đã thêm F1 ${name} và tạo link riêng!`, "success");
      }
    };

    const delBtn = document.getElementById("btn-delete-member");
    if (delBtn && existing) {
      delBtn.onclick = async () => {
        if (!confirm(`Xóa ${existing.name} cùng toàn bộ đầu việc và sổ hỗ trợ của bạn này?`)) return;
        state.members = state.members.filter((m) => m.id !== existing.id);
        state.tasks = state.tasks.filter((t) => t.member_id !== existing.id);
        state.supports = state.supports.filter((s) => s.member_id !== existing.id);
        state.selectedMemberId = state.members[0]?.id || null;
        closeModal();
        render();
        await persistDelete("vnl_members", `id=eq.${encodeURIComponent(existing.id)}`);
        showToast(`Đã xóa ${existing.name}.`);
      };
    }
  }

  function openTaskModal(memberId, existing = null, defaultTf = "today") {
    const isEdit = Boolean(existing);
    const member = state.members.find((m) => m.id === memberId);

    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">${isEdit ? "✏️ Sửa đầu việc" : `➕ Thêm việc chi tiết cho ${esc(member?.name || "F1")}`}</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <form id="modal-task-form">
        <div class="modal-body">
          <div class="form-grid">
            <div class="field full">
              <label>Tên đầu việc *</label>
              <input class="input" name="title" required value="${esc(existing?.title || "")}" placeholder="Ví dụ: Đọc 30 phút sách Đắc Nhân Tâm..." />
            </div>
            <div class="field">
              <label>Khung thời gian</label>
              <select class="select" name="timeframe">
                ${TIMEFRAMES.map(
                  (tf) => `<option value="${tf.key}" ${(existing?.timeframe || defaultTf) === tf.key ? "selected" : ""}>${tf.icon} ${tf.label}</option>`
                ).join("")}
              </select>
            </div>
            <div class="field">
              <label>Danh mục</label>
              <select class="select" name="category">
                ${Object.entries(CATEGORIES)
                  .map(([k, v]) => `<option value="${k}" ${(existing?.category || "general") === k ? "selected" : ""}>${v.icon} ${v.label}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label>Mức ưu tiên</label>
              <select class="select" name="priority">
                <option value="high" ${existing?.priority === "high" ? "selected" : ""}>⚡ Ưu tiên cao</option>
                <option value="normal" ${(existing?.priority || "normal") === "normal" ? "selected" : ""}>● Bình thường</option>
                <option value="low" ${existing?.priority === "low" ? "selected" : ""}>○ Nhẹ nhàng</option>
              </select>
            </div>
            <div class="field">
              <label>Link tài liệu / sách / Landing page (tùy chọn)</label>
              <input class="input" type="url" name="resource_url" value="${esc(existing?.resource_url || "")}" placeholder="https://..." />
            </div>
            <div class="field full">
              <label>Hướng dẫn / Mô tả chi tiết</label>
              <textarea class="textarea" name="description" placeholder="Ghi rõ tên sách, cách quay review, mẫu bài đăng hoặc tiêu chí hoàn thành...">${esc(existing?.description || "")}</textarea>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn" data-close-modal>Hủy</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "Lưu thay đổi" : "Thêm đầu việc"}</button>
        </div>
      </form>
    `);

    const form = document.getElementById("modal-task-form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const title = String(fd.get("title") || "").trim();
      if (!title) return;

      const payload = {
        title,
        timeframe: String(fd.get("timeframe") || "today"),
        category: String(fd.get("category") || "general"),
        priority: String(fd.get("priority") || "normal"),
        resource_url: String(fd.get("resource_url") || "").trim(),
        description: String(fd.get("description") || "").trim(),
      };

      if (isEdit) {
        Object.assign(existing, payload);
        closeModal();
        render();
        await persistUpdate("vnl_tasks", `id=eq.${encodeURIComponent(existing.id)}`, payload);
        showToast("Đã cập nhật đầu việc!", "success");
      } else {
        const newTask = {
          id: uid("task"),
          member_id: memberId,
          workspace_id: WORKSPACE_ID,
          ...payload,
          due_label: TIMEFRAMES.find((x) => x.key === payload.timeframe)?.label || "",
          is_done: false,
          done_at: null,
          f1_note: "",
          sort_order: state.tasks.filter((t) => t.member_id === memberId).length + 1,
        };
        state.tasks.push(newTask);
        closeModal();
        render();
        await persistInsert("vnl_tasks", newTask);
        showToast("Đã thêm việc mới!", "success");
      }
    };
  }

  function openSupportModal(memberId, existing = null) {
    const isEdit = Boolean(existing);
    const member = state.members.find((m) => m.id === memberId);
    const todayStr = new Date().toISOString().slice(0, 10);

    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">${isEdit ? "✏️ Sửa khoản hỗ trợ / công nợ" : `🤝 Ghi nhận hỗ trợ / công nợ cho ${esc(member?.name || "F1")}`}</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <form id="modal-support-form">
        <div class="modal-body">
          <div class="form-grid">
            <div class="field">
              <label>Loại hỗ trợ</label>
              <select class="select" name="kind" id="sup-kind-select">
                <option value="money" ${(existing?.kind || "product") === "money" ? "selected" : ""}>💰 Tiền mặt / Chuyển khoản (VNĐ)</option>
                <option value="product" ${(existing?.kind || "product") === "product" ? "selected" : ""}>📦 Sản phẩm Vinalink support</option>
              </select>
            </div>
            <div class="field">
              <label>Trạng thái</label>
              <select class="select" name="status">
                <option value="open" ${(existing?.status || "open") === "open" ? "selected" : ""}>📌 Đang mở (chưa trả)</option>
                <option value="partial" ${existing?.status === "partial" ? "selected" : ""}>⏳ Đã trả một phần</option>
                <option value="settled" ${existing?.status === "settled" ? "selected" : ""}>✅ Đã hoàn tất</option>
              </select>
            </div>
            <div class="field full">
              <label>Tên khoản tiền / Tên sản phẩm *</label>
              <input class="input" name="item_name" required value="${esc(existing?.item_name || "")}" placeholder="Ví dụ: Genecel Max, Cà phê Vinalink, Nước Quantum, Hỗ trợ tiền mặt..." />
            </div>
            <div class="field">
              <label>Số tiền (VNĐ)</label>
              <input class="input mono" type="number" name="amount_vnd" min="0" step="50000" value="${Number(existing?.amount_vnd) || 0}" placeholder="Ví dụ: 3100000" />
              <span class="field-hint">Với sản phẩm có thể để 0 hoặc ghi giá trị quy đổi tham khảo.</span>
            </div>
            <div class="field">
              <label>Số lượng & Đơn vị (cho sản phẩm)</label>
              <div style="display:flex;gap:6px">
                <input class="input mono" style="width:90px" type="number" name="quantity" min="0" step="0.5" value="${existing?.quantity ?? 1}" />
                <input class="input" name="unit" value="${esc(existing?.unit || "chai")}" placeholder="chai / hộp / gói" />
              </div>
            </div>
            <div class="field">
              <label>Ngày hỗ trợ</label>
              <input class="input" type="date" name="support_date" value="${esc(existing?.support_date || todayStr)}" />
            </div>
            <div class="field full">
              <label>Ghi chú đối chiếu</label>
              <textarea class="textarea" name="paid_note" placeholder="Ví dụ: Đã trả trước 1 triệu ngày..., hoặc sản phẩm support quay review...">${esc(existing?.paid_note || "")}</textarea>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn" data-close-modal>Hủy</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "Lưu cập nhật" : "Lưu vào sổ hỗ trợ"}</button>
        </div>
      </form>
    `);

    const form = document.getElementById("modal-support-form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const item_name = String(fd.get("item_name") || "").trim();
      if (!item_name) return;

      const payload = {
        kind: String(fd.get("kind") || "product"),
        status: String(fd.get("status") || "open"),
        item_name,
        amount_vnd: Math.max(0, parseInt(fd.get("amount_vnd"), 10) || 0),
        quantity: Math.max(0, parseFloat(fd.get("quantity")) || 1),
        unit: String(fd.get("unit") || "").trim(),
        support_date: String(fd.get("support_date") || todayStr),
        paid_note: String(fd.get("paid_note") || "").trim(),
      };
      if (payload.status === "settled") payload.f1_reported_paid = false;

      if (isEdit) {
        Object.assign(existing, payload);
        closeModal();
        render();
        await persistUpdate("vnl_supports", `id=eq.${encodeURIComponent(existing.id)}`, payload);
        showToast("Đã cập nhật sổ hỗ trợ!", "success");
      } else {
        const newSup = {
          id: uid("sup"),
          member_id: memberId,
          workspace_id: WORKSPACE_ID,
          ...payload,
          f1_reported_paid: false,
        };
        state.supports.push(newSup);
        closeModal();
        render();
        await persistInsert("vnl_supports", newSup);
        showToast("Đã ghi nhận khoản hỗ trợ mới!", "success");
      }
    };
  }

  function openGlobalLedgerModal() {
    const rows = state.supports
      .map((s) => ({
        ...s,
        memberName: state.members.find((m) => m.id === s.member_id)?.name || s.member_id,
      }))
      .sort((a, b) => (a.status === "settled" ? 1 : -1) - (b.status === "settled" ? 1 : -1));

    const openMoney = rows
      .filter((r) => r.status !== "settled" && r.kind === "money")
      .reduce((acc, r) => acc + (Number(r.amount_vnd) || 0), 0);
    const openProducts = rows.filter((r) => r.status !== "settled" && r.kind === "product");

    openModal(
      `
      <div class="modal-header">
        <h3 class="modal-title">📊 Sổ Tổng Hợp Tiền & Sản Phẩm Anh Khoa Support</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <div class="modal-body">
        <div class="support-summary-strip" style="margin-bottom:4px">
          <div class="summary-chip debt-alert">💰 Tổng tiền đang mở: <span class="mono">${formatVnd(openMoney)}</span></div>
          <div class="summary-chip debt-alert">📦 Tổng sản phẩm đang giao: <strong>${openProducts.reduce((a, p) => a + (Number(p.quantity) || 0), 0)} sản phẩm</strong> (${openProducts.length} dòng)</div>
        </div>
        ${
          rows.length
            ? `<div style="overflow-x:auto">
                <table class="ledger-table">
                  <thead>
                    <tr>
                      <th>F1</th>
                      <th>Khoản hỗ trợ / Sản phẩm</th>
                      <th>Giá trị / Số lượng</th>
                      <th>Trạng thái</th>
                      <th>Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${rows
                      .map(
                        (r) => `
                          <tr>
                            <td><strong>${esc(r.memberName)}</strong></td>
                            <td>${r.kind === "money" ? "💰" : "📦"} ${esc(r.item_name)}</td>
                            <td class="mono" style="font-weight:700;color:${r.status === "settled" ? "var(--success)" : "var(--danger)"}">
                              ${r.kind === "money" ? formatVnd(r.amount_vnd) : `${formatQty(r.quantity)} ${esc(r.unit)}`}
                            </td>
                            <td>
                              ${
                                r.status === "settled"
                                  ? `<span class="tag tag-success">Đã xong</span>`
                                  : r.f1_reported_paid
                                    ? `<span class="tag tag-gold">🔔 F1 báo đã trả</span>`
                                    : `<span class="tag tag-danger">Đang mở</span>`
                              }
                            </td>
                            <td style="font-size:12.5px;color:var(--text-secondary)">${esc(r.paid_note || "—")}</td>
                          </tr>
                        `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>`
            : `<div class="empty-state">Chưa có khoản hỗ trợ nào được ghi nhận.</div>`
        }
      </div>
      <div class="modal-footer">
        <button class="btn btn-primary" data-close-modal>Đóng</button>
      </div>
      `,
      true
    );
  }

  function openSettingsModal() {
    const customBase = localStorage.getItem(BASE_URL_KEY) || "";

    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">⚙️ Cài đặt mốc CV & Đường dẫn gửi F1</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <form id="modal-settings-form">
        <div class="modal-body">
          <div class="form-grid">
            <div class="field">
              <label>Tên dự án / Tiêu đề</label>
              <input class="input" name="project_name" value="${esc(state.settings.project_name || "")}" />
            </div>
            <div class="field">
              <label>Tên Leader</label>
              <input class="input" name="leader_name" value="${esc(state.settings.leader_name || "Anh Khoa")}" />
            </div>
            <div class="field">
              <label>🥉 Mốc Gói Đồng (CV)</label>
              <input class="input mono" type="number" name="bronze_cv" min="100" step="100" value="${Number(state.settings.bronze_cv) || 2000}" />
            </div>
            <div class="field">
              <label>🥈 Mốc Gói Bạc (CV)</label>
              <input class="input mono" type="number" name="silver_cv" min="100" step="100" value="${Number(state.settings.silver_cv) || 4000}" />
            </div>
            <div class="field">
              <label>🥇 Mốc Gói Vàng (CV)</label>
              <input class="input mono" type="number" name="gold_cv" min="100" step="500" value="${Number(state.settings.gold_cv) || 10000}" />
            </div>
            <div class="field full">
              <label>🌐 Đường dẫn web online để Copy Link gửi Zalo (tùy chọn)</label>
              <input class="input" name="custom_base_url" value="${esc(customBase)}" placeholder="Ví dụ: https://ten-github.github.io/vinalink-f1-tracker/" />
              <span class="field-hint">Để trống sẽ tự lấy địa chỉ hiện tại (${esc(window.location.origin + window.location.pathname)}). Khi publish lên GitHub Pages, dán link public vào đây để copy gửi Zalo từ máy tính luôn chuẩn!</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn" data-close-modal>Hủy</button>
          <button type="submit" class="btn btn-primary">Lưu cài đặt</button>
        </div>
      </form>
    `);

    const form = document.getElementById("modal-settings-form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const patch = {
        project_name: String(fd.get("project_name") || "").trim() || "Dự án Vinalink — Đội nhóm F1",
        leader_name: String(fd.get("leader_name") || "").trim() || "Anh Khoa",
        bronze_cv: Math.max(100, parseInt(fd.get("bronze_cv"), 10) || 2000),
        silver_cv: Math.max(100, parseInt(fd.get("silver_cv"), 10) || 4000),
        gold_cv: Math.max(100, parseInt(fd.get("gold_cv"), 10) || 10000),
      };
      const base = String(fd.get("custom_base_url") || "").trim();
      if (base) localStorage.setItem(BASE_URL_KEY, base);
      else localStorage.removeItem(BASE_URL_KEY);

      Object.assign(state.settings, patch);
      closeModal();
      render();
      await persistUpdate("vnl_settings", `workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}`, patch);
      showToast("Đã lưu cài đặt mốc CV & đường dẫn!", "success");
    };
  }

  function openF1NoteModal(task) {
    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">💬 Ghi chú / Báo cáo gửi ${esc(state.settings.leader_name || "Anh Khoa")}</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <form id="modal-f1-note-form">
        <div class="modal-body">
          <div style="font-weight:700;font-size:14px">${esc(task.title)}</div>
          <div class="field">
            <label>Nội dung báo cáo tiến độ / kết quả (hoặc dán link bài đăng, video)</label>
            <textarea class="textarea" name="f1_note" placeholder="Ví dụ: Em đã đọc xong chương 1-2 và rút ra 3 bài học... / Em đã đổi ảnh bìa Zalo xong...">${esc(task.f1_note || "")}</textarea>
          </div>
          <label class="toggle-row">
            <input type="checkbox" name="mark_done" ${task.is_done ? "checked" : ""} />
            <span>Đánh dấu việc này là <strong>Đã hoàn thành</strong></span>
          </label>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn" data-close-modal>Hủy</button>
          <button type="submit" class="btn btn-primary">Gửi báo cáo</button>
        </div>
      </form>
    `);

    const form = document.getElementById("modal-f1-note-form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const f1_note = String(fd.get("f1_note") || "").trim();
      const is_done = fd.get("mark_done") === "on";
      const done_at = is_done ? task.done_at || new Date().toISOString() : null;
      task.f1_note = f1_note;
      task.is_done = is_done;
      task.done_at = done_at;
      closeModal();
      render();
      await persistUpdate("vnl_tasks", `id=eq.${encodeURIComponent(task.id)}`, {
        f1_note,
        is_done,
        done_at,
      });
      showToast("Đã gửi báo cáo tới anh Khoa!", "success");
    };
  }

  // ============================================================================
  // Event Binding
  // ============================================================================
  function bindEvents() {
    // Search input
    const searchEl = document.getElementById("member-search");
    if (searchEl) {
      searchEl.oninput = (e) => {
        state.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("member-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      };
    }

    // Sidebar filter pills
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.onclick = () => {
        state.sidebarFilter = btn.dataset.filter;
        render();
      };
    });

    // Select F1 member
    document.querySelectorAll("[data-select-member]").forEach((btn) => {
      btn.onclick = () => {
        state.selectedMemberId = btn.dataset.selectMember;
        render();
      };
    });

    // Timeframe tabs (Leader)
    document.querySelectorAll("[data-tf-tab]").forEach((btn) => {
      btn.onclick = () => {
        state.timeframeTab = btn.dataset.tfTab;
        render();
      };
    });

    // Timeframe tabs (F1 Portal)
    document.querySelectorAll("[data-f1-tf]").forEach((btn) => {
      btn.onclick = () => {
        state.f1TimeframeTab = btn.dataset.f1Tf;
        render();
      };
    });

    // Quick Add Task inline form
    const qaForm = document.getElementById("quick-add-task-form");
    if (qaForm) {
      qaForm.onsubmit = async (e) => {
        e.preventDefault();
        const memberId = qaForm.dataset.member;
        const fd = new FormData(qaForm);
        const title = String(fd.get("title") || "").trim();
        if (!title) return;
        const timeframe = String(fd.get("timeframe") || "today");
        const priority = String(fd.get("priority") || "normal");

        const newTask = {
          id: uid("task"),
          member_id: memberId,
          workspace_id: WORKSPACE_ID,
          title,
          description: "",
          timeframe,
          category: "general",
          priority,
          due_label: TIMEFRAMES.find((x) => x.key === timeframe)?.label || "",
          resource_url: "",
          is_done: false,
          done_at: null,
          f1_note: "",
          sort_order: state.tasks.filter((t) => t.member_id === memberId).length + 1,
        };
        state.tasks.push(newTask);
        render();
        await persistInsert("vnl_tasks", newTask);
        showToast("Đã thêm việc mới!", "success");
      };
    }

    // CV Update Form
    const cvForm = document.getElementById("cv-update-form");
    if (cvForm) {
      cvForm.onsubmit = async (e) => {
        e.preventDefault();
        const member = state.members.find((m) => m.id === cvForm.dataset.member);
        if (!member) return;
        const val = Math.max(0, parseInt(cvForm.querySelector('input[name="cv"]').value, 10) || 0);
        member.current_cv = val;
        render();
        await persistUpdate("vnl_members", `id=eq.${encodeURIComponent(member.id)}`, {
          current_cv: val,
        });
        showToast(`Đã cập nhật điểm của ${member.name}: ${formatCv(val)}`, "success");
      };
    }

    // Toggle show support to F1
    const showSupToggle = document.getElementById("toggle-show-support");
    if (showSupToggle) {
      showSupToggle.onchange = async () => {
        const member = state.members.find((m) => m.id === showSupToggle.dataset.member);
        if (!member) return;
        member.show_support_to_f1 = showSupToggle.checked;
        await persistUpdate("vnl_members", `id=eq.${encodeURIComponent(member.id)}`, {
          show_support_to_f1: member.show_support_to_f1,
        });
        showToast(
          member.show_support_to_f1
            ? `Đã bật hiển thị mục Hỗ trợ trên link của ${member.name}`
            : `Đã ẩn mục Hỗ trợ trên link của ${member.name}`
        );
      };
    }

    // Delegated data-action buttons
    document.querySelectorAll("[data-action]").forEach((el) => {
      el.onclick = async () => {
        const action = el.dataset.action;

        if (action === "refresh") {
          await loadData(true);
          showToast("Đã đồng bộ dữ liệu mới nhất!", "success");
          return;
        }
        if (action === "open-add-member") {
          openMemberModal(null);
          return;
        }
        if (action === "open-edit-member") {
          const m = state.members.find((x) => x.id === el.dataset.member);
          if (m) openMemberModal(m);
          return;
        }
        if (action === "open-settings") {
          openSettingsModal();
          return;
        }
        if (action === "open-ledger") {
          openGlobalLedgerModal();
          return;
        }
        if (action === "copy-f1-link") {
          const m = state.members.find((x) => x.id === el.dataset.member);
          if (m) await copyText(buildF1Link(m, false), `🔗 Đã copy link riêng của ${m.name}!`);
          return;
        }
        if (action === "copy-zalo-msg") {
          const m = state.members.find((x) => x.id === el.dataset.member);
          if (m) await copyText(buildZaloMessage(m), `💬 Đã copy tin nhắn Zalo kèm link cho ${m.name}!`);
          return;
        }
        if (action === "copy-ai-prompt") {
          const m = state.members.find((x) => x.id === el.dataset.member);
          if (m) await copyText(buildAiStrategyPrompt(m), `✨ Đã copy Prompt AI (kèm tính cách & giờ rảnh) cho ${m.name}!`);
          return;
        }
        if (action === "copy-meeting-invite") {
          const m = state.members.find((x) => x.id === el.dataset.member);
          if (m) await copyText(buildMeetingInviteMsg(m), `📅 Đã copy tin mời họp 1-1 theo giờ rảnh của ${m.name}!`);
          return;
        }
        if (action === "open-meeting-planner") {
          openMeetingPlannerModal();
          return;
        }
        if (action === "bump-cv") {
          const input = document.querySelector('#cv-update-form input[name="cv"]');
          if (input) {
            const cur = parseInt(input.value, 10) || 0;
            input.value = Math.max(0, cur + (parseInt(el.dataset.delta, 10) || 0));
          }
          return;
        }
        if (action === "save-strategy") {
          const m = state.members.find((x) => x.id === el.dataset.member);
          const ta = document.getElementById("strategy-textarea");
          if (m && ta) {
            m.strategy_notes = ta.value.trim();
            await persistUpdate("vnl_members", `id=eq.${encodeURIComponent(m.id)}`, {
              strategy_notes: m.strategy_notes,
            });
            showToast(`Đã lưu ghi chú chiến thuật cho ${m.name}!`, "success");
          }
          return;
        }
        if (action === "open-add-task") {
          openTaskModal(el.dataset.member, null, el.dataset.tf || "today");
          return;
        }
        if (action === "open-edit-task") {
          const t = state.tasks.find((x) => x.id === el.dataset.task);
          if (t) openTaskModal(t.member_id, t, t.timeframe);
          return;
        }
        if (action === "toggle-task") {
          const t = state.tasks.find((x) => x.id === el.dataset.task);
          if (!t) return;
          t.is_done = !t.is_done;
          t.done_at = t.is_done ? new Date().toISOString() : null;
          render();
          await persistUpdate("vnl_tasks", `id=eq.${encodeURIComponent(t.id)}`, {
            is_done: t.is_done,
            done_at: t.done_at,
          });
          showToast(t.is_done ? "✅ Đã tick hoàn thành!" : "Đã bỏ tick hoàn thành", t.is_done ? "success" : "info");
          return;
        }
        if (action === "shift-task") {
          const t = state.tasks.find((x) => x.id === el.dataset.task);
          if (!t) return;
          t.timeframe = el.dataset.to;
          t.due_label = TIMEFRAMES.find((x) => x.key === t.timeframe)?.label || "";
          render();
          await persistUpdate("vnl_tasks", `id=eq.${encodeURIComponent(t.id)}`, {
            timeframe: t.timeframe,
            due_label: t.due_label,
          });
          showToast(`Đã chuyển sang mục ${t.due_label}!`);
          return;
        }
        if (action === "delete-task") {
          const t = state.tasks.find((x) => x.id === el.dataset.task);
          if (!t) return;
          if (!confirm(`Xóa đầu việc "${t.title}"?`)) return;
          state.tasks = state.tasks.filter((x) => x.id !== t.id);
          render();
          await persistDelete("vnl_tasks", `id=eq.${encodeURIComponent(t.id)}`);
          showToast("Đã xóa đầu việc.");
          return;
        }
        if (action === "open-f1-note") {
          const t = state.tasks.find((x) => x.id === el.dataset.task);
          if (t) openF1NoteModal(t);
          return;
        }
        if (action === "open-add-support") {
          openSupportModal(el.dataset.member, null);
          return;
        }
        if (action === "open-edit-support") {
          const s = state.supports.find((x) => x.id === el.dataset.support);
          if (s) openSupportModal(s.member_id, s);
          return;
        }
        if (action === "toggle-support-settled") {
          const s = state.supports.find((x) => x.id === el.dataset.support);
          if (!s) return;
          s.status = s.status === "settled" ? "open" : "settled";
          if (s.status === "settled") s.f1_reported_paid = false;
          render();
          await persistUpdate("vnl_supports", `id=eq.${encodeURIComponent(s.id)}`, {
            status: s.status,
            f1_reported_paid: s.f1_reported_paid,
          });
          showToast(s.status === "settled" ? "✅ Đã đánh dấu hoàn tất!" : "Đã mở lại khoản hỗ trợ");
          return;
        }
        if (action === "f1-report-paid") {
          const s = state.supports.find((x) => x.id === el.dataset.support);
          if (!s) return;
          s.f1_reported_paid = !s.f1_reported_paid;
          render();
          await persistUpdate("vnl_supports", `id=eq.${encodeURIComponent(s.id)}`, {
            f1_reported_paid: s.f1_reported_paid,
          });
          showToast(
            s.f1_reported_paid
              ? "🙋 Đã gửi thông báo tới anh Khoa để xác nhận!"
              : "Đã hủy thông báo gửi trả",
            "success"
          );
          return;
        }
        if (action === "delete-support") {
          const s = state.supports.find((x) => x.id === el.dataset.support);
          if (!s) return;
          if (!confirm(`Xóa dòng "${s.item_name}" khỏi sổ hỗ trợ?`)) return;
          state.supports = state.supports.filter((x) => x.id !== s.id);
          render();
          await persistDelete("vnl_supports", `id=eq.${encodeURIComponent(s.id)}`);
          showToast("Đã xóa khoản hỗ trợ.");
          return;
        }

        // Retail Orders Actions
        if (action === "open-add-retail") {
          openRetailOrderModal(null);
          return;
        }
        if (action === "open-edit-retail") {
          const r = state.retailOrders.find((x) => x.id === el.dataset.retail);
          if (r) openRetailOrderModal(r);
          return;
        }
        if (action === "delete-retail") {
          const r = state.retailOrders.find((x) => x.id === el.dataset.retail);
          if (!r) return;
          if (!confirm(`Xóa đơn bán lẻ của "${r.buyer_name}" (${r.product_name})?`)) return;
          state.retailOrders = state.retailOrders.filter((x) => x.id !== r.id);
          render();
          await persistDelete("vnl_retail_orders", `id=eq.${encodeURIComponent(r.id)}`);
          showToast("Đã xóa đơn bán lẻ.");
          return;
        }
        if (action === "cycle-retail-delivery") {
          const r = state.retailOrders.find((x) => x.id === el.dataset.retail);
          if (!r) return;
          const order = ["pending", "shipping", "delivered"];
          r.delivery_status = order[(order.indexOf(r.delivery_status) + 1) % order.length];
          render();
          await persistUpdate("vnl_retail_orders", `id=eq.${encodeURIComponent(r.id)}`, {
            delivery_status: r.delivery_status,
          });
          showToast(`Cập nhật giao hàng: ${getDeliveryMeta(r.delivery_status).label}`, "success");
          return;
        }
        if (action === "cycle-retail-payment") {
          const r = state.retailOrders.find((x) => x.id === el.dataset.retail);
          if (!r) return;
          r.payment_status = r.payment_status === "paid" ? "unpaid" : "paid";
          render();
          await persistUpdate("vnl_retail_orders", `id=eq.${encodeURIComponent(r.id)}`, {
            payment_status: r.payment_status,
          });
          showToast(
            r.payment_status === "paid" ? "✅ Đã đánh dấu Đã thanh toán / CK!" : "⏳ Chuyển về Chưa thanh toán",
            r.payment_status === "paid" ? "success" : "info"
          );
          return;
        }
        if (action === "open-excel-import") {
          openExcelImportModal();
          return;
        }
        if (action === "export-retail-excel") {
          exportRetailExcel();
          return;
        }
        if (action === "download-retail-template") {
          downloadRetailTemplate();
          return;
        }
        if (action === "filter-retail-unpaid") {
          state.retailFilter = state.retailFilter === "unpaid" ? "all" : "unpaid";
          render();
          return;
        }
        if (action === "login-google") {
          const client = getAuthClient();
          if (!client) {
            state.authMsg = { type: "error", text: "Không tải được thư viện Supabase Auth." };
            render();
            return;
          }
          if (!state.googleProviderEnabled) {
            state.showGoogleSetupHint = true;
            render();
            return;
          }
          const redirectTo = `${window.location.origin}${window.location.pathname}`;
          const { error } = await client.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo },
          });
          if (error) {
            state.showGoogleSetupHint = true;
            state.authMsg = { type: "error", text: error.message };
            render();
          }
          return;
        }
        if (action === "logout") {
          const client = getAuthClient();
          if (client) await client.auth.signOut();
          state.authSession = null;
          state.authStatus = "signed_out";
          state.members = [];
          state.tasks = [];
          state.supports = [];
          state.retailOrders = [];
          state.authMsg = { type: "info", text: "Đã đăng xuất an toàn." };
          try { localStorage.removeItem(LOCAL_CACHE_KEY); } catch (_) {}
          render();
          return;
        }
        if (action === "open-set-password") {
          openSetPasswordModal();
          return;
        }
        if (action === "mindset-toggle") {
          const slot = el.dataset.slot;
          const m = loadMindset();
          m.checks[slot] = !m.checks[slot];
          if (MINDSET_SLOTS.every((s) => m.checks[s.key]) && m.lastFullDate !== m.date) {
            m.streak = (m.streak || 0) + 1;
            m.lastFullDate = m.date;
            showToast(`🔥 Tuyệt vời! Đã hoàn thành đủ 3/3 thời điểm vàng (Chuỗi ${m.streak} ngày)!`, "success");
          } else if (m.checks[slot]) {
            showToast("✅ Đã cài đặt não bộ khung giờ này!", "success");
          }
          saveMindset(m);
          render();
          return;
        }
        if (action === "mindset-speak") {
          const m = loadMindset();
          if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(m.mantra);
            u.lang = "vi-VN";
            u.rate = 0.95;
            window.speechSynthesis.speak(u);
            showToast("🔊 Đang đọc khẩu lệnh...", "success");
          }
          return;
        }
        if (action === "mindset-ics") {
          downloadLeaderMindsetIcs(loadMindset().mantra);
          return;
        }
      };
    });

    // Save Personality & Free Time (Leader Dashboard OR F1 Personal Portal)
    ["member-profile-coach-form", "f1-self-profile-form"].forEach((formId) => {
      const pf = document.getElementById(formId);
      if (!pf) return;
      pf.onsubmit = async (e) => {
        e.preventDefault();
        const memberId = pf.dataset.member;
        const m = state.members.find((x) => x.id === memberId);
        if (!m) return;
        const fd = new FormData(pf);
        const slots = fd.getAll("free_time_slots").map(String).filter(Boolean);
        const patch = {
          personality_type: String(fd.get("personality_type") || "").trim(),
          personality_notes: String(fd.get("personality_notes") || "").trim(),
          free_time_slots: slots,
          free_time_notes: String(fd.get("free_time_notes") || "").trim(),
        };
        Object.assign(m, patch);
        render();
        await persistUpdate("vnl_members", `id=eq.${encodeURIComponent(m.id)}`, patch);
        showToast(
          formId === "f1-self-profile-form"
            ? "✅ Đã lưu Tính cách & Thời gian rảnh gửi anh Khoa!"
            : `✅ Đã lưu Tính cách & Thời gian rảnh của ${m.name}!`,
          "success"
        );
      };
    });

    // Auth Login Tabs & Forms
    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.onclick = () => {
        state.authTab = btn.dataset.authTab;
        state.authMsg = null;
        render();
      };
    });

    const otpForm = document.getElementById("auth-otp-form");
    if (otpForm) {
      otpForm.onsubmit = async (e) => {
        e.preventDefault();
        const client = getAuthClient();
        if (!client) return;
        const email = String(new FormData(otpForm).get("email") || "").trim().toLowerCase();
        state.authEmail = email;
        state.authMsg = { type: "info", text: "Đang gửi email đăng nhập..." };
        render();
        const redirectTo = `${window.location.origin}${window.location.pathname}`;
        const { error } = await client.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: redirectTo },
        });
        if (error) {
          state.authMsg = { type: "error", text: `Không gửi được email: ${error.message}` };
        } else {
          state.authOtpSent = true;
          state.authMsg = {
            type: "info",
            text: `✅ Đã gửi link / mã đăng nhập tới ${email}! Bro mở hộp thư Gmail (kiểm tra cả mục Quảng cáo/Spam) bấm vào link hoặc nhập mã xác thực bên dưới.`,
          };
        }
        render();
      };
    }

    const verifyOtpForm = document.getElementById("auth-verify-otp-form");
    if (verifyOtpForm) {
      verifyOtpForm.onsubmit = async (e) => {
        e.preventDefault();
        const client = getAuthClient();
        if (!client) return;
        const token = String(new FormData(verifyOtpForm).get("token") || "").trim();
        const { data, error } = await client.auth.verifyOtp({
          email: state.authEmail,
          token,
          type: "email",
        });
        if (error) {
          state.authMsg = { type: "error", text: `Mã chưa đúng hoặc đã hết hạn: ${error.message}` };
          render();
        } else if (data?.session) {
          await handleLeaderSession(data.session);
        }
      };
    }

    const pwForm = document.getElementById("auth-password-form");
    if (pwForm) {
      pwForm.onsubmit = async (e) => {
        e.preventDefault();
        const client = getAuthClient();
        if (!client) return;
        const mode = e.submitter?.dataset?.pwMode || "signin";
        const fd = new FormData(pwForm);
        const email = String(fd.get("email") || "").trim().toLowerCase();
        const password = String(fd.get("password") || "");
        state.authEmail = email;

        if (mode === "signup") {
          const redirectTo = `${window.location.origin}${window.location.pathname}`;
          const { data, error } = await client.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: redirectTo },
          });
          if (error) {
            state.authMsg = { type: "error", text: error.message };
            render();
          } else if (data?.session) {
            await handleLeaderSession(data.session);
          } else {
            state.authMsg = {
              type: "info",
              text: `✅ Đã tạo mật khẩu cho ${email}! Mở Gmail bấm link xác nhận 1 lần duy nhất rồi đăng nhập lại nhé.`,
            };
            render();
          }
        } else {
          const { data, error } = await client.auth.signInWithPassword({ email, password });
          if (error) {
            state.authMsg = {
              type: "error",
              text: `Đăng nhập thất bại: ${error.message}. (Nếu lần đầu dùng mật khẩu, bấm nút "Tạo MK lần đầu" bên cạnh nhé!)`,
            };
            render();
          } else if (data?.session) {
            await handleLeaderSession(data.session);
          }
        }
      };
    }

    // Main Leader Tab Switcher
    document.querySelectorAll("[data-leader-tab]").forEach((btn) => {
      btn.onclick = () => {
        state.leaderTab = btn.dataset.leaderTab;
        render();
      };
    });

    // Retail search & filter pills
    const retailSearchEl = document.getElementById("retail-search");
    if (retailSearchEl) {
      retailSearchEl.oninput = (e) => {
        state.retailSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("retail-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      };
    }

    document.querySelectorAll("[data-retail-filter]").forEach((btn) => {
      btn.onclick = () => {
        state.retailFilter = btn.dataset.retailFilter;
        render();
      };
    });

    // Quick Add Retail Order form
    const quickRetailForm = document.getElementById("quick-retail-form");
    if (quickRetailForm) {
      quickRetailForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(quickRetailForm);
        const buyer_name = String(fd.get("buyer_name") || "").trim();
        const product_name = String(fd.get("product_name") || "").trim();
        if (!buyer_name || !product_name) return;

        const now = new Date();
        const ddmm = `${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`;
        const newOrder = {
          id: uid("ret"),
          workspace_id: WORKSPACE_ID,
          buyer_name,
          product_name,
          quantity: Math.max(0.5, parseFloat(fd.get("quantity")) || 1),
          total_vnd: Math.max(0, parseInt(fd.get("total_vnd"), 10) || 0),
          delivery_status: "shipping",
          delivery_address: String(fd.get("delivery_address") || "").trim(),
          phone: normalizePhone(fd.get("phone")),
          delivery_date: ddmm,
          payment_status: String(fd.get("payment_status") || "unpaid"),
          notes: "",
          sort_order: state.retailOrders.length + 1,
        };
        state.retailOrders.push(newOrder);
        render();
        await persistInsert("vnl_retail_orders", newOrder);
        showToast(`Đã thêm đơn bán lẻ cho ${buyer_name}!`, "success");
      };
    }
  }

  // ============================================================================
  // Retail Customers & Orders Module (Table, CRUD, Excel Upload/Export)
  // ============================================================================
  function getDeliveryMeta(status) {
    if (status === "delivered") return { label: "📦 Đã giao hàng", cls: "delivered", excelText: "Đã giao hàng" };
    if (status === "shipping") return { label: "🚚 Đang giao", cls: "shipping", excelText: "Đang giao" };
    return { label: "🕒 Chưa giao", cls: "pending", excelText: "Chưa giao" };
  }

  function getPaymentMeta(status) {
    if (status === "paid") return { label: "✅ Đã thanh toán", cls: "paid", excelText: "Đã thanh toán" };
    if (status === "partial") return { label: "⏳ Cọc / 1 phần", cls: "partial", excelText: "Trả một phần" };
    return { label: "❗ Chưa thanh toán", cls: "unpaid", excelText: "Chưa thanh toán" };
  }

  function normalizeTextKey(val) {
    return String(val ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function normalizePhone(raw) {
    const cleaned = String(raw ?? "").trim().replace(/[^\d+]/g, "");
    if (!cleaned) return "";
    if (/^[35789]\d{8}$/.test(cleaned)) return "0" + cleaned;
    return String(raw ?? "").trim();
  }

  function parseVndNumber(raw) {
    if (typeof raw === "number" && !Number.isNaN(raw)) return Math.round(raw);
    const digits = String(raw ?? "").replace(/[^\d]/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }

  function normalizeDeliveryStatus(raw) {
    const k = normalizeTextKey(raw);
    if (!k) return "pending";
    if (k.includes("da giao") || k.includes("hoan tat") || k.includes("xong") || k === "delivered") return "delivered";
    if (k.includes("dang giao") || k.includes("ship") || k.includes("van chuyen") || k === "shipping") return "shipping";
    return "pending";
  }

  function normalizePaymentStatus(raw) {
    const k = normalizeTextKey(raw);
    if (!k) return "unpaid";
    if (k.includes("chua") || k.includes("no") || k.includes("unpaid")) return "unpaid";
    if (k.includes("coc") || k.includes("1 phan") || k.includes("mot phan") || k.includes("partial")) return "partial";
    if (k.includes("da") || k.includes("roi") || k.includes("paid") || k.includes("ck") || k.includes("xong")) return "paid";
    return "unpaid";
  }

  function formatExcelDateCell(raw) {
    if (raw === null || raw === undefined || raw === "") return "";
    if (typeof raw === "number" && raw > 20000 && raw < 80000) {
      // Excel serial date
      const utcDays = Math.floor(raw - 25569);
      const d = new Date(utcDays * 86400 * 1000);
      if (!Number.isNaN(d.getTime())) {
        return `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
      }
    }
    return String(raw).trim();
  }

  function renderRetailSection() {
    const orders = state.retailOrders;
    const totalOrders = orders.length;
    const totalQty = orders.reduce((s, r) => s + (Number(r.quantity) || 0), 0);
    const totalRevenue = orders.reduce((s, r) => s + (Number(r.total_vnd) || 0), 0);
    const paidOrders = orders.filter((r) => r.payment_status === "paid");
    const paidRevenue = paidOrders.reduce((s, r) => s + (Number(r.total_vnd) || 0), 0);
    const unpaidOrders = orders.filter((r) => r.payment_status !== "paid");
    const unpaidRevenue = unpaidOrders.reduce((s, r) => s + (Number(r.total_vnd) || 0), 0);
    const shippingCount = orders.filter((r) => r.delivery_status === "shipping").length;

    const q = state.retailSearch.trim().toLowerCase();
    const filtered = orders.filter((r) => {
      if (q) {
        const hay = [r.buyer_name, r.product_name, r.delivery_address, r.phone, r.notes, r.delivery_date]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (state.retailFilter === "unpaid") return r.payment_status !== "paid";
      if (state.retailFilter === "paid") return r.payment_status === "paid";
      if (state.retailFilter === "shipping") return r.delivery_status === "shipping";
      if (state.retailFilter === "delivered") return r.delivery_status === "delivered";
      if (state.retailFilter === "pending") return r.delivery_status === "pending";
      return true;
    });

    const filteredQty = filtered.reduce((s, r) => s + (Number(r.quantity) || 0), 0);
    const filteredTotal = filtered.reduce((s, r) => s + (Number(r.total_vnd) || 0), 0);

    return `
      <!-- Retail KPI Cards -->
      <section class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-head"><span>Tổng đơn khách bán lẻ</span><span>🧾</span></div>
          <div class="kpi-value">${totalOrders} đơn</div>
          <div class="kpi-sub">Tổng số lượng bán ra: <strong>${formatQty(totalQty)} sản phẩm</strong></div>
        </div>

        <div class="kpi-card">
          <div class="kpi-head"><span>Tổng thành tiền</span><span>💰</span></div>
          <div class="kpi-value mono" style="color:var(--primary)">${formatVnd(totalRevenue)}</div>
          <div class="kpi-sub">Đang giao hàng: <strong>${shippingCount} đơn</strong></div>
        </div>

        <div class="kpi-card">
          <div class="kpi-head"><span>Đã thanh toán (Đã CK)</span><span>✅</span></div>
          <div class="kpi-value mono" style="color:var(--success)">${formatVnd(paidRevenue)}</div>
          <div class="kpi-sub">${paidOrders.length}/${totalOrders} đơn đã thu tiền</div>
        </div>

        <div class="kpi-card clickable" data-action="filter-retail-unpaid" title="Bấm để lọc nhanh các đơn chưa thanh toán / chưa CK">
          <div class="kpi-head"><span>Chưa thanh toán (Chờ CK)</span><span>❗</span></div>
          <div class="kpi-value mono" style="color:${unpaidRevenue > 0 ? "var(--danger)" : "var(--success)"}">${formatVnd(unpaidRevenue)}</div>
          <div class="kpi-sub"><strong>${unpaidOrders.length} đơn</strong> cần nhắc CK · <span style="color:var(--primary);font-weight:600">Lọc nhanh →</span></div>
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <div class="card-title-group">
            <h2 class="card-title">🛒 Sổ Theo Dõi Khách Bán Lẻ (${filtered.length})</h2>
            <span class="tag tag-neutral">Bấm trực tiếp vào Trạng thái / Thanh toán để đổi nhanh 1 chạm</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-soft btn-sm" data-action="open-excel-import">📥 Upload Excel</button>
            <button class="btn btn-primary btn-sm" data-action="open-add-retail">+ Thêm đơn chi tiết</button>
          </div>
        </div>

        <div class="card-body">
          <!-- Quick Inline Add Form -->
          <form id="quick-retail-form" class="quick-retail-form">
            <input class="input" name="buyer_name" required placeholder="Tên người mua *" />
            <input class="input" name="product_name" required list="vnl-product-list" placeholder="Sản phẩm *" />
            <input class="input mono" name="quantity" type="number" min="0.5" step="0.5" value="1" title="Số lượng (SL)" placeholder="SL" />
            <input class="input mono" name="total_vnd" type="number" min="0" step="1000" placeholder="Thành tiền (đ)" />
            <input class="input" name="delivery_address" placeholder="Nơi giao hàng" />
            <select class="select" name="payment_status">
              <option value="unpaid">❗ Chưa CK</option>
              <option value="paid">✅ Đã thanh toán</option>
            </select>
            <button type="submit" class="btn btn-primary">+ Thêm</button>
          </form>
          <datalist id="vnl-product-list">
            <option value="Cà phê Vinalink"></option>
            <option value="Nước Quantum"></option>
            <option value="Genecel Max"></option>
            <option value="Nước uống cô đặc"></option>
            <option value="Vhealth"></option>
          </datalist>

          <!-- Search & Filter Bar -->
          <div class="retail-toolbar">
            <div class="retail-controls">
              <input
                type="search"
                id="retail-search"
                class="input retail-search"
                placeholder="Tìm người mua, sản phẩm, nơi giao, SĐT..."
                value="${esc(state.retailSearch)}"
              />
              <div class="filter-pills">
                <button class="pill-btn ${state.retailFilter === "all" ? "active" : ""}" data-retail-filter="all">Tất cả (${orders.length})</button>
                <button class="pill-btn ${state.retailFilter === "unpaid" ? "active" : ""}" data-retail-filter="unpaid">❗ Chưa CK (${unpaidOrders.length})</button>
                <button class="pill-btn ${state.retailFilter === "paid" ? "active" : ""}" data-retail-filter="paid">✅ Đã CK (${paidOrders.length})</button>
                <button class="pill-btn ${state.retailFilter === "shipping" ? "active" : ""}" data-retail-filter="shipping">🚚 Đang giao (${shippingCount})</button>
                <button class="pill-btn ${state.retailFilter === "delivered" ? "active" : ""}" data-retail-filter="delivered">📦 Đã giao</button>
              </div>
            </div>
          </div>

          ${
            filtered.length
              ? `
                <div class="retail-table-wrap">
                  <table class="retail-table">
                    <thead>
                      <tr>
                        <th style="width:48px">STT</th>
                        <th>Người mua</th>
                        <th>Sản phẩm</th>
                        <th style="width:60px;text-align:center">SL</th>
                        <th style="text-align:right">Thành tiền</th>
                        <th>Trạng thái</th>
                        <th>Nơi giao</th>
                        <th>Số điện thoại</th>
                        <th>Ngày giao</th>
                        <th>Thanh toán (CK)</th>
                        <th>Ghi chú</th>
                        <th style="width:105px;text-align:right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${filtered
                        .map((r, idx) => {
                          const dm = getDeliveryMeta(r.delivery_status);
                          const pm = getPaymentMeta(r.payment_status);
                          return `
                            <tr>
                              <td class="mono" style="color:var(--text-muted)">${idx + 1}</td>
                              <td class="retail-buyer">${esc(r.buyer_name)}</td>
                              <td class="retail-product">${esc(r.product_name)}</td>
                              <td class="mono" style="text-align:center;font-weight:700">${formatQty(r.quantity)}</td>
                              <td class="mono" style="text-align:right;font-weight:700">${formatVnd(r.total_vnd)}</td>
                              <td>
                                <button class="status-cycle-btn ${dm.cls}" data-action="cycle-retail-delivery" data-retail="${esc(r.id)}" title="Bấm để đổi trạng thái giao hàng">
                                  ${dm.label}
                                </button>
                              </td>
                              <td style="max-width:190px">${esc(r.delivery_address || "—")}</td>
                              <td>
                                ${
                                  r.phone
                                    ? `<a class="retail-phone" href="tel:${esc(r.phone.replace(/\s+/g, ""))}">${esc(r.phone)}</a>`
                                    : `<span style="color:var(--text-muted)">—</span>`
                                }
                              </td>
                              <td class="mono" style="white-space:nowrap">${esc(r.delivery_date || "—")}</td>
                              <td>
                                <button class="status-cycle-btn ${pm.cls}" data-action="cycle-retail-payment" data-retail="${esc(r.id)}" title="Bấm để chuyển Đã thanh toán / Chưa thanh toán">
                                  ${pm.label}
                                </button>
                              </td>
                              <td style="font-size:12.5px;color:var(--text-secondary);max-width:160px">${esc(r.notes || "")}</td>
                              <td style="text-align:right;white-space:nowrap">
                                <button class="btn btn-xs" data-action="open-edit-retail" data-retail="${esc(r.id)}">Sửa</button>
                                <button class="btn btn-xs btn-danger-soft" data-action="delete-retail" data-retail="${esc(r.id)}">Xóa</button>
                              </td>
                            </tr>
                          `;
                        })
                        .join("")}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colspan="3" style="text-align:right">TỔNG CỘNG (${filtered.length} đơn):</td>
                        <td class="mono" style="text-align:center">${formatQty(filteredQty)}</td>
                        <td class="mono" style="text-align:right;color:var(--primary);font-size:15px">${formatVnd(filteredTotal)}</td>
                        <td colspan="7"></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              `
              : `
                <div class="empty-state" style="padding:36px 20px">
                  <div style="font-size:34px;margin-bottom:8px">📊</div>
                  <div style="font-weight:700;color:var(--text);margin-bottom:6px">
                    ${orders.length ? "Không tìm thấy đơn bán lẻ khớp bộ lọc." : "Chưa có đơn khách bán lẻ nào."}
                  </div>
                  <p style="margin:0 0 14px">Anh Khoa có thể <strong>Upload trực tiếp file Excel (.xlsx / .csv)</strong> hiện có hoặc thêm nhanh đơn ở thanh trên!</p>
                  <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
                    <button class="btn btn-primary btn-sm" data-action="open-excel-import">📥 Upload file Excel ngay</button>
                    <button class="btn btn-sm" data-action="open-add-retail">+ Thêm đơn thủ công</button>
                  </div>
                </div>
              `
          }
        </div>
      </section>
    `;
  }

  function openRetailOrderModal(existing = null) {
    const isEdit = Boolean(existing);
    const now = new Date();
    const defaultDate = `${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`;

    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">${isEdit ? `✏️ Sửa đơn của ${esc(existing.buyer_name)}` : "➕ Thêm đơn khách bán lẻ mới"}</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <form id="modal-retail-form">
        <div class="modal-body">
          <div class="form-grid">
            <div class="field">
              <label>Người mua *</label>
              <input class="input" name="buyer_name" required value="${esc(existing?.buyer_name || "")}" placeholder="Ví dụ: Tiền pickleball, Thủy mẹ P..." />
            </div>
            <div class="field">
              <label>Sản phẩm *</label>
              <input class="input" name="product_name" required list="vnl-product-list" value="${esc(existing?.product_name || "Cà phê Vinalink")}" placeholder="Ví dụ: Cà phê Vinalink" />
            </div>
            <div class="field">
              <label>Số lượng (SL)</label>
              <input class="input mono" type="number" name="quantity" min="0.5" step="0.5" value="${existing?.quantity ?? 1}" />
            </div>
            <div class="field">
              <label>Thành tiền (VNĐ)</label>
              <input class="input mono" type="number" name="total_vnd" min="0" step="1000" value="${Number(existing?.total_vnd) || 353000}" />
            </div>
            <div class="field">
              <label>Trạng thái giao hàng</label>
              <select class="select" name="delivery_status">
                <option value="pending" ${existing?.delivery_status === "pending" ? "selected" : ""}>🕒 Chưa giao</option>
                <option value="shipping" ${(existing?.delivery_status || "shipping") === "shipping" ? "selected" : ""}>🚚 Đang giao</option>
                <option value="delivered" ${existing?.delivery_status === "delivered" ? "selected" : ""}>📦 Đã giao hàng</option>
              </select>
            </div>
            <div class="field">
              <label>Thanh toán (CK)</label>
              <select class="select" name="payment_status">
                <option value="unpaid" ${(existing?.payment_status || "unpaid") === "unpaid" ? "selected" : ""}>❗ Chưa thanh toán</option>
                <option value="partial" ${existing?.payment_status === "partial" ? "selected" : ""}>⏳ Trả một phần / Cọc</option>
                <option value="paid" ${existing?.payment_status === "paid" ? "selected" : ""}>✅ Đã thanh toán (Đã CK)</option>
              </select>
            </div>
            <div class="field">
              <label>Số điện thoại</label>
              <input class="input mono" name="phone" value="${esc(existing?.phone || "")}" placeholder="0939..." />
            </div>
            <div class="field">
              <label>Ngày giao</label>
              <input class="input mono" name="delivery_date" value="${esc(existing?.delivery_date || defaultDate)}" placeholder="Ví dụ: 11/24 hoặc 27/12" />
            </div>
            <div class="field full">
              <label>Nơi giao</label>
              <input class="input" name="delivery_address" value="${esc(existing?.delivery_address || "")}" placeholder="Ví dụ: Sân pickleball, Cty Bảo Việt, 52 Phan Bội Châu..." />
            </div>
            <div class="field full">
              <label>Ghi chú</label>
              <textarea class="textarea" name="notes" placeholder="Ví dụ: Mai ck, Gửi Viettel, Gửi cho thím Bình...">${esc(existing?.notes || "")}</textarea>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn" data-close-modal>Hủy</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "Lưu thay đổi" : "Lưu đơn bán lẻ"}</button>
        </div>
      </form>
    `);

    const form = document.getElementById("modal-retail-form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const buyer_name = String(fd.get("buyer_name") || "").trim();
      const product_name = String(fd.get("product_name") || "").trim();
      if (!buyer_name || !product_name) return;

      const payload = {
        buyer_name,
        product_name,
        quantity: Math.max(0.5, parseFloat(fd.get("quantity")) || 1),
        total_vnd: Math.max(0, parseInt(fd.get("total_vnd"), 10) || 0),
        delivery_status: String(fd.get("delivery_status") || "shipping"),
        payment_status: String(fd.get("payment_status") || "unpaid"),
        phone: normalizePhone(fd.get("phone")),
        delivery_date: String(fd.get("delivery_date") || "").trim(),
        delivery_address: String(fd.get("delivery_address") || "").trim(),
        notes: String(fd.get("notes") || "").trim(),
      };

      if (isEdit) {
        Object.assign(existing, payload);
        closeModal();
        render();
        await persistUpdate("vnl_retail_orders", `id=eq.${encodeURIComponent(existing.id)}`, payload);
        showToast(`Đã cập nhật đơn của ${buyer_name}!`, "success");
      } else {
        const newOrder = {
          id: uid("ret"),
          workspace_id: WORKSPACE_ID,
          ...payload,
          sort_order: state.retailOrders.length + 1,
        };
        state.retailOrders.push(newOrder);
        closeModal();
        render();
        await persistInsert("vnl_retail_orders", newOrder);
        showToast(`Đã thêm đơn bán lẻ cho ${buyer_name}!`, "success");
      }
    };
  }

  function parseRetailSheetRows(rows2d) {
    if (!rows2d || !rows2d.length) return [];

    // Locate header row within first 6 rows
    let headerIdx = 0;
    for (let i = 0; i < Math.min(6, rows2d.length); i++) {
      const joined = (rows2d[i] || []).map(normalizeTextKey).join(" | ");
      if (
        joined.includes("nguoi mua") ||
        joined.includes("san pham") ||
        joined.includes("thanh tien") ||
        joined.includes("khach")
      ) {
        headerIdx = i;
        break;
      }
    }

    const headers = (rows2d[headerIdx] || []).map(normalizeTextKey);
    const colMap = {
      buyer: -1,
      product: -1,
      qty: -1,
      total: -1,
      delivery: -1,
      address: -1,
      phone: -1,
      date: -1,
      payment: -1,
      notes: -1,
    };

    headers.forEach((h, idx) => {
      if (!h) return;
      if (colMap.buyer < 0 && (h.includes("nguoi mua") || h.includes("khach") || h.includes("buyer"))) colMap.buyer = idx;
      else if (colMap.product < 0 && (h.includes("san pham") || h === "sp" || h.includes("product"))) colMap.product = idx;
      else if (colMap.qty < 0 && (h === "sl" || h.includes("so luong") || h.includes("qty"))) colMap.qty = idx;
      else if (colMap.total < 0 && (h.includes("thanh tien") || h.includes("tong tien") || h.includes("so tien") || h.includes("tien"))) colMap.total = idx;
      else if (colMap.delivery < 0 && (h.includes("trang thai") || h.includes("giao hang"))) colMap.delivery = idx;
      else if (colMap.address < 0 && (h.includes("noi giao") || h.includes("dia chi") || h.includes("address"))) colMap.address = idx;
      else if (colMap.phone < 0 && (h.includes("dien thoai") || h.includes("sdt") || h.includes("phone"))) colMap.phone = idx;
      else if (colMap.date < 0 && (h.includes("ngay"))) colMap.date = idx;
      else if (colMap.payment < 0 && (h.includes("thanh toan") || h.includes("ck") || h.includes("chuyen khoan"))) colMap.payment = idx;
      else if (colMap.notes < 0 && (h.includes("ghi chu") || h.includes("note"))) colMap.notes = idx;
    });

    // Fallback to Khoa's exact Excel column order (A:STT, B:Người mua, C:Sản phẩm, D:SL, E:Thành tiền, F:Trạng thái, G:Nơi giao, H:SĐT, I:Ngày giao, J:Thanh toán, K:Ghi chú)
    if (colMap.buyer < 0 && headers.length >= 4) {
      const offset = headers[0] === "stt" || headers[0] === "#" ? 1 : 0;
      colMap.buyer = offset;
      colMap.product = offset + 1;
      colMap.qty = offset + 2;
      colMap.total = offset + 3;
      colMap.delivery = offset + 4;
      colMap.address = offset + 5;
      colMap.phone = offset + 6;
      colMap.date = offset + 7;
      colMap.payment = offset + 8;
      colMap.notes = offset + 9;
    } else if (colMap.notes < 0 && colMap.payment >= 0) {
      // Handle trailing unnamed notes column right after Thanh toán (like Column K in Khoa's sheet)
      colMap.notes = colMap.payment + 1;
    }

    const parsed = [];
    for (let r = headerIdx + 1; r < rows2d.length; r++) {
      const row = rows2d[r] || [];
      const buyer = String(row[colMap.buyer] ?? "").trim();
      const product = String(row[colMap.product] ?? "").trim();
      // Skip blank lines & summary/total rows where buyer & product are empty
      if (!buyer && !product) continue;
      if (normalizeTextKey(buyer).startsWith("tong") && !product) continue;

      const qtyRaw = row[colMap.qty];
      const qtyNum = parseFloat(String(qtyRaw ?? "1").replace(",", "."));
      const extraNotes = [];
      if (colMap.notes >= 0 && row[colMap.notes]) extraNotes.push(String(row[colMap.notes]).trim());
      // Capture any additional trailing columns beyond K if present
      for (let c = colMap.notes + 1; colMap.notes >= 0 && c < row.length; c++) {
        if (row[c]) extraNotes.push(String(row[c]).trim());
      }

      parsed.push({
        buyer_name: buyer || "(Chưa ghi tên)",
        product_name: product || "Sản phẩm Vinalink",
        quantity: Number.isFinite(qtyNum) && qtyNum > 0 ? qtyNum : 1,
        total_vnd: parseVndNumber(row[colMap.total]),
        delivery_status: normalizeDeliveryStatus(row[colMap.delivery]),
        delivery_address: String(row[colMap.address] ?? "").trim(),
        phone: normalizePhone(row[colMap.phone]),
        delivery_date: formatExcelDateCell(row[colMap.date]),
        payment_status: normalizePaymentStatus(row[colMap.payment]),
        notes: extraNotes.filter(Boolean).join(" · "),
      });
    }
    return parsed;
  }

  function openExcelImportModal() {
    let previewRows = [];

    openModal(
      `
      <div class="modal-header">
        <h3 class="modal-title">📥 Upload file Excel / CSV khách bán lẻ</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <div class="modal-body">
        <div id="excel-dropzone" class="excel-dropzone">
          <div style="font-size:32px;margin-bottom:6px">📑</div>
          <div style="font-weight:800;font-size:15px;color:var(--primary)">Kéo thả file Excel (.xlsx, .xls, .csv) vào đây hoặc bấm để chọn</div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px">
            Tự động nhận diện các cột: <strong>STT, Người mua, Sản phẩm, SL, Thành tiền, Trạng thái, Nơi giao, Số điện thoại, Ngày giao, Thanh toán, Ghi chú</strong>
          </div>
          <input type="file" id="excel-file-input" accept=".xlsx,.xls,.csv" class="hidden" />
        </div>

        <div id="excel-preview-area" class="hidden">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;flex-wrap:wrap">
            <div id="excel-preview-summary" style="font-weight:700;font-size:13.5px;color:var(--success)"></div>
            <label class="toggle-row">
              <input type="checkbox" id="excel-replace-mode" />
              <span>Thay thế toàn bộ danh sách cũ (bỏ tick để thêm tiếp)</span>
            </label>
          </div>
          <div class="excel-preview-wrap">
            <table class="ledger-table" id="excel-preview-table"></table>
          </div>
        </div>
      </div>
      <div class="modal-footer" style="justify-content:space-between">
        <button type="button" class="btn btn-sm" id="btn-dl-template-modal">📄 Tải file mẫu Excel</button>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn" data-close-modal>Đóng</button>
          <button type="button" class="btn btn-primary" id="btn-confirm-excel-import" disabled>Nhập vào hệ thống</button>
        </div>
      </div>
      `,
      true
    );

    const dropzone = document.getElementById("excel-dropzone");
    const fileInput = document.getElementById("excel-file-input");
    const previewArea = document.getElementById("excel-preview-area");
    const previewSummary = document.getElementById("excel-preview-summary");
    const previewTable = document.getElementById("excel-preview-table");
    const confirmBtn = document.getElementById("btn-confirm-excel-import");
    const dlBtn = document.getElementById("btn-dl-template-modal");

    dlBtn.onclick = () => downloadRetailTemplate();
    dropzone.onclick = () => fileInput.click();
    dropzone.ondragover = (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    };
    dropzone.ondragleave = () => dropzone.classList.remove("dragover");
    dropzone.ondrop = (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
    };
    fileInput.onchange = () => {
      if (fileInput.files?.[0]) handleFile(fileInput.files[0]);
    };

    async function handleFile(file) {
      try {
        let rows2d = [];
        if (window.XLSX) {
          const isCsv = file.name.toLowerCase().endsWith(".csv");
          let wb;
          if (isCsv) {
            const text = await file.text();
            wb = window.XLSX.read(text, { type: "string" });
          } else {
            const buf = await file.arrayBuffer();
            wb = window.XLSX.read(buf, { type: "array" });
          }
          const firstSheet = wb.Sheets[wb.SheetNames[0]];
          rows2d = window.XLSX.utils.sheet_to_json(firstSheet, { header: 1, raw: false, defval: "" });
        } else if (file.name.toLowerCase().endsWith(".csv")) {
          const text = await file.text();
          rows2d = text.split(/\r?\n/).map((line) => line.split(","));
        } else {
          showToast("Không tải được thư viện đọc Excel (SheetJS). Hãy thử xuất sang CSV!", "error");
          return;
        }

        previewRows = parseRetailSheetRows(rows2d);
        if (!previewRows.length) {
          showToast("Không tìm thấy dòng đơn hàng hợp lệ trong file này.", "error");
          return;
        }

        const totalMoney = previewRows.reduce((s, r) => s + r.total_vnd, 0);
        previewSummary.textContent = `✅ Đã đọc được ${previewRows.length} đơn hàng từ "${file.name}" · Tổng tiền: ${formatVnd(totalMoney)}`;
        previewTable.innerHTML = `
          <thead>
            <tr>
              <th>#</th>
              <th>Người mua</th>
              <th>Sản phẩm</th>
              <th>SL</th>
              <th>Thành tiền</th>
              <th>Trạng thái</th>
              <th>Nơi giao</th>
              <th>SĐT</th>
              <th>Ngày</th>
              <th>Thanh toán</th>
              <th>Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            ${previewRows
              .map(
                (r, idx) => `
                  <tr>
                    <td class="mono">${idx + 1}</td>
                    <td><strong>${esc(r.buyer_name)}</strong></td>
                    <td>${esc(r.product_name)}</td>
                    <td class="mono">${formatQty(r.quantity)}</td>
                    <td class="mono">${formatVnd(r.total_vnd)}</td>
                    <td>${getDeliveryMeta(r.delivery_status).label}</td>
                    <td>${esc(r.delivery_address || "—")}</td>
                    <td class="mono">${esc(r.phone || "—")}</td>
                    <td class="mono">${esc(r.delivery_date || "—")}</td>
                    <td>${getPaymentMeta(r.payment_status).label}</td>
                    <td>${esc(r.notes || "")}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        `;
        previewArea.classList.remove("hidden");
        confirmBtn.disabled = false;
        confirmBtn.textContent = `Nhập ${previewRows.length} đơn lên Cloud`;
      } catch (err) {
        console.error(err);
        showToast("Lỗi đọc file Excel: " + err.message, "error");
      }
    }

    confirmBtn.onclick = async () => {
      if (!previewRows.length) return;
      const replaceAll = document.getElementById("excel-replace-mode")?.checked;
      confirmBtn.disabled = true;
      confirmBtn.textContent = "Đang đồng bộ...";

      if (replaceAll) {
        state.retailOrders = [];
        await persistDelete("vnl_retail_orders", `workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}`);
      }

      const startOrder = state.retailOrders.length + 1;
      const newRecords = previewRows.map((r, i) => ({
        id: uid("ret") + "-" + i,
        workspace_id: WORKSPACE_ID,
        ...r,
        sort_order: startOrder + i,
      }));

      state.retailOrders.push(...newRecords);
      closeModal();
      render();
      await persistBatchInsert("vnl_retail_orders", newRecords);
      showToast(`🎉 Đã nhập thành công ${newRecords.length} đơn khách bán lẻ!`, "success");
    };
  }

  function exportRetailExcel() {
    if (!state.retailOrders.length) {
      showToast("Chưa có đơn bán lẻ nào để xuất Excel.");
      return;
    }
    const rows = state.retailOrders.map((r, idx) => ({
      STT: idx + 1,
      "Người mua": r.buyer_name,
      "Sản phẩm": r.product_name,
      SL: Number(r.quantity) || 1,
      "Thành tiền": Number(r.total_vnd) || 0,
      "Trạng thái": getDeliveryMeta(r.delivery_status).excelText,
      "Nơi giao": r.delivery_address || "",
      "Số điện thoại": r.phone || "",
      "Ngày giao": r.delivery_date || "",
      "Thanh toán": getPaymentMeta(r.payment_status).excelText,
      "Ghi chú": r.notes || "",
    }));

    if (window.XLSX) {
      const ws = window.XLSX.utils.json_to_sheet(rows);
      const wb = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(wb, ws, "KhachBanLe");
      const today = new Date().toISOString().slice(0, 10);
      window.XLSX.writeFile(wb, `Vinalink_KhachBanLe_${today}.xlsx`);
      showToast("📤 Đã xuất file Excel (.xlsx) thành công!", "success");
    } else {
      const headers = Object.keys(rows[0]);
      const csv = [headers.join(","), ...rows.map((r) => headers.map((h) => `"${String(r[h]).replace(/"/g, '""')}"`).join(","))].join("\n");
      const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `Vinalink_KhachBanLe.csv`;
      a.click();
      showToast("📤 Đã xuất file CSV!", "success");
    }
  }

  function downloadRetailTemplate() {
    const sample = [
      {
        STT: 1,
        "Người mua": "Nguyễn Văn A",
        "Sản phẩm": "Cà phê Vinalink",
        SL: 1,
        "Thành tiền": 353000,
        "Trạng thái": "Đã giao hàng",
        "Nơi giao": "Quận 1, TP.HCM",
        "Số điện thoại": "0901234567",
        "Ngày giao": "12/27",
        "Thanh toán": "Đã thanh toán",
        "Ghi chú": "Khách quen",
      },
      {
        STT: 2,
        "Người mua": "Trần Thị B",
        "Sản phẩm": "Nước Quantum",
        SL: 2,
        "Thành tiền": 352000,
        "Trạng thái": "Đang giao",
        "Nơi giao": "Cty Bảo Việt",
        "Số điện thoại": "0912345678",
        "Ngày giao": "12/27",
        "Thanh toán": "Chưa thanh toán",
        "Ghi chú": "Mai ck",
      },
    ];
    if (window.XLSX) {
      const ws = window.XLSX.utils.json_to_sheet(sample);
      const wb = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(wb, ws, "MauKhachBanLe");
      window.XLSX.writeFile(wb, "Mau_Khach_Ban_Le_Vinalink.xlsx");
      showToast("📄 Đã tải file mẫu Excel!", "success");
    } else {
      showToast("Đang dùng chế độ không có SheetJS.", "error");
    }
  }

  function openSetPasswordModal() {
    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">🔑 Đặt / Đổi mật khẩu đăng nhập nhanh</h3>
        <button class="btn btn-ghost btn-icon" data-close-modal>✕</button>
      </div>
      <form id="modal-set-pw-form">
        <div class="modal-body">
          <p style="margin:0;font-size:13px;color:var(--text-secondary)">
            Tài khoản: <strong>${esc(state.authSession?.user?.email || "")}</strong>.<br/>
            Đặt mật khẩu giúp lần sau đăng nhập trên máy khác nhanh hơn mà không cần chờ mở Gmail lấy link.
          </p>
          <div class="field">
            <label>Mật khẩu mới (tối thiểu 6 ký tự)</label>
            <input class="input" type="password" name="password" required minlength="6" placeholder="Nhập mật khẩu mới..." />
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn" data-close-modal>Hủy</button>
          <button type="submit" class="btn btn-primary">Lưu mật khẩu</button>
        </div>
      </form>
    `);

    const form = document.getElementById("modal-set-pw-form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const client = getAuthClient();
      if (!client) return;
      const password = String(new FormData(form).get("password") || "");
      const { error } = await client.auth.updateUser({ password });
      if (error) {
        showToast("Lỗi đặt mật khẩu: " + error.message, "error");
      } else {
        closeModal();
        showToast("✅ Đã lưu mật khẩu đăng nhập mới!", "success");
      }
    };
  }

  async function checkGoogleProvider() {
    try {
      const res = await fetch(`${CFG.supabaseUrl}/auth/v1/settings`, {
        headers: { apikey: CFG.supabaseAnonKey },
      });
      if (res.ok) {
        const d = await res.json();
        state.googleProviderEnabled = Boolean(d?.external?.google);
      }
    } catch (_) {}
  }

  async function handleLeaderSession(session) {
    state.authSession = session || null;
    if (!session) {
      state.authStatus = "signed_out";
      state.loading = false;
      render();
      return;
    }

    try {
      const rows = await sbFetch("vnl_admins?select=email");
      if (Array.isArray(rows) && rows.length > 0) {
        state.authStatus = "authorized";
        state.authMsg = null;
        await loadData(false);
      } else {
        state.authStatus = "unauthorized";
        state.loading = false;
        render();
      }
    } catch (err) {
      console.error("Admin verification failed:", err);
      state.authStatus = "unauthorized";
      state.loading = false;
      render();
    }
  }

  async function boot() {
    if (state.mode === "f1") {
      // F1 individual link: NO login required, token-scoped access via x-vnl-share-token
      await loadData(false);
      return;
    }

    // Leader Home mode: Require authorized Gmail login
    const client = getAuthClient();
    await checkGoogleProvider();
    if (!client) {
      state.authStatus = "signed_out";
      state.authMsg = { type: "error", text: "Không khởi tạo được Supabase Auth. Vui lòng tải lại trang." };
      render();
      return;
    }

    const { data } = await client.auth.getSession();
    await handleLeaderSession(data?.session || null);

    client.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        if (state.authStatus !== "authorized" || !state.authSession) {
          await handleLeaderSession(session);
        } else {
          state.authSession = session;
        }
      } else if (event === "SIGNED_OUT") {
        state.authSession = null;
        state.authStatus = "signed_out";
        render();
      }
    });
  }

  // Boot + Periodic Background Sync
  boot();
  setInterval(() => {
    const modalOpen = !document.getElementById("modal-root")?.classList.contains("hidden");
    const activeTag = document.activeElement?.tagName;
    const canRefresh = state.mode === "f1" || state.authStatus === "authorized";
    if (canRefresh && !modalOpen && activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
      loadData(true);
    }
  }, 20000);
})();
