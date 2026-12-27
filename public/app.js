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
  };

  // Application State
  const urlParams = new URLSearchParams(window.location.search);
  const f1Param = urlParams.get("f1");
  const tokenParam = urlParams.get("k");
  const isPreview = urlParams.get("preview") === "1";

  const state = {
    mode: f1Param ? "f1" : "leader",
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
    selectedMemberId: null,
    searchQuery: "",
    sidebarFilter: "all", // all | pending_today | has_support
    timeframeTab: "all",  // all | today | tomorrow | next_week | later
    f1TimeframeTab: "all",
  };

  // ============================================================================
  // Supabase REST Helpers (Zero Dependency)
  // ============================================================================
  function hasSupabase() {
    return Boolean(CFG.supabaseUrl && CFG.supabaseAnonKey);
  }

  async function sbFetch(path, options = {}) {
    const url = `${CFG.supabaseUrl}/rest/v1/${path}`;
    const headers = {
      apikey: CFG.supabaseAnonKey,
      Authorization: `Bearer ${CFG.supabaseAnonKey}`,
      "Content-Type": "application/json",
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
          const [settingsRows, memberRows, taskRows, supportRows] = await Promise.all([
            sbFetch(`vnl_settings?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&select=*`),
            sbFetch(`vnl_members?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&order=sort_order.asc,created_at.asc&select=*`),
            sbFetch(`vnl_tasks?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&order=sort_order.asc,created_at.asc&select=*`),
            sbFetch(`vnl_supports?workspace_id=eq.${encodeURIComponent(WORKSPACE_ID)}&order=created_at.asc&select=*`),
          ]);
          if (settingsRows && settingsRows[0]) state.settings = settingsRows[0];
          state.members = memberRows || [];
          state.tasks = taskRows || [];
          state.supports = supportRows || [];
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

  function buildAiStrategyPrompt(member) {
    const st = getMemberStats(member.id);
    const ts = getTierStatus(member.current_cv);
    const taskSummary = st.tasks
      .map((t) => `- [${TIMEFRAMES.find((x) => x.key === t.timeframe)?.label || t.timeframe}] ${t.title}${t.is_done ? " (Đã xong)" : ""}`)
      .join("\n");
    const prodSummary = st.openProducts.length
      ? st.openProducts.map((p) => `${formatQty(p.quantity)} ${p.unit} ${p.item_name}`).join(", ")
      : "Chưa có";

    return [
      `Tôi đang là Leader (Anh Khoa) dẫn dắt bạn F1 tên ${member.name} trong dự án Vinalink Group.`,
      `Hãy giúp tôi lập chiến thuật thực tế, rõ từng bước theo ngày/tuần để giúp ${member.name} tăng tốc tích lũy điểm CV lên gói cao hơn.`,
      ``,
      `THÔNG TIN HIỆN TẠI CỦA ${member.name.toUpperCase()}:`,
      `- Thế mạnh / Trọng tâm hiện tại: ${member.role_focus || "Đang xây dựng"}`,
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
      `YÊU CẦU CHIẾN THUẬT:`,
      `1. Gợi ý mục tiêu gói gần nhất khả thi trong 14–30 ngày tới cho ${member.name}.`,
      `2. Chia nhỏ thành hành động cụ thể theo Hôm nay / Tuần này / Tuần sau bám đúng thế mạnh (${member.role_focus}).`,
      `3. Kịch bản mở lời / tạo đơn hàng đầu tiên tự nhiên, không gây phản cảm.`,
    ]
      .filter(Boolean)
      .join("\n");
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
      app.innerHTML = renderLeaderDashboard();
    }
    bindEvents();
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

    return `
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand">
            <div class="brand-mark">VN</div>
            <div>
              <h1 class="brand-title">${esc(state.settings.project_name || "Dự án Vinalink — Đội nhóm F1")}</h1>
              <p class="brand-sub">Leader: <strong>${esc(state.settings.leader_name || "Anh Khoa")}</strong> · To-Do từng F1, Điểm CV (Đồng/Bạc/Vàng) & Sổ hỗ trợ</p>
            </div>
          </div>
          <div class="topbar-actions">
            <span class="sync-pill ${state.online ? "" : "offline"}" title="${state.online ? "Đồng bộ trực tiếp Supabase Cloud" : "Chế độ lưu cục bộ"}">
              <span class="sync-dot"></span>
              ${state.online ? "Cloud Live" : "Lưu cục bộ"}
            </span>
            <button class="btn btn-sm" data-action="refresh" title="Làm mới dữ liệu từ Cloud">🔄 Làm mới</button>
            <button class="btn btn-sm" data-action="open-ledger">📊 Sổ công nợ</button>
            <button class="btn btn-sm" data-action="open-settings">⚙️ Mốc CV & Link</button>
            <button class="btn btn-primary btn-sm" data-action="open-add-member">+ Thêm F1</button>
          </div>
        </div>
      </header>

      <main class="container">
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
          if (m) await copyText(buildAiStrategyPrompt(m), `✨ Đã copy Prompt hỏi AI chiến thuật cho ${m.name}!`);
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
      };
    });
  }

  // Boot + Periodic Background Sync
  loadData(false);
  setInterval(() => {
    // Only auto-refresh when no modal is open and user isn't typing in a textarea/input
    const modalOpen = !document.getElementById("modal-root")?.classList.contains("hidden");
    const activeTag = document.activeElement?.tagName;
    if (!modalOpen && activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
      loadData(true);
    }
  }, 20000);
})();
