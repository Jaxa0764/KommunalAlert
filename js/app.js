/* ============================================================
   KOMMUNALALERT — App core: router, modals, admin, location, workers
   ============================================================ */

/* ---------------------------------------------------------- TOASTS */
const ToastModule = (() => {
  const icons = {
    success: `<svg class="toast-icon" style="color:var(--success)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>`,
    error: `<svg class="toast-icon" style="color:var(--danger)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>`,
    info: `<svg class="toast-icon" style="color:var(--primary)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>`
  };
  function show(message, type = "info", duration = 3200) {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast " + type;
    el.innerHTML = (icons[type] || icons.info) + `<span>${message}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity .3s, transform .3s";
      el.style.opacity = "0";
      el.style.transform = "translateY(-8px)";
      setTimeout(() => el.remove(), 300);
    }, duration);
  }
  return { show };
})();

/* ---------------------------------------------------------- MODALS */
const ModalModule = (() => {
  function open(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
  }
  function close(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
  }
  function init() {
    document.querySelectorAll("[data-close-modal]").forEach(btn => {
      btn.addEventListener("click", () => close(btn.getAttribute("data-close-modal")));
    });
    document.querySelectorAll(".modal-overlay").forEach(overlay => {
      overlay.addEventListener("click", (e) => { if (e.target === overlay) close(overlay.id); });
    });
  }
  return { open, close, init };
})();

/* ---------------------------------------------------------- ROUTER */
const RouterModule = (() => {
  let current = "home";

  function navigate(screenId) {
    const target = document.getElementById("screen-" + screenId);
    if (!target) return;
    document.querySelectorAll("[data-screen]").forEach(s => s.classList.add("hidden"));
    target.classList.remove("hidden");
    current = screenId;
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === screenId);
    });

    if ((screenId === "edit" || screenId === "admin") && !ProfileModule.getUser()) {
      ProfileModule.requireAuthOrPrompt();
      navigate("profile");
      return;
    }

    if (screenId === "map") HuduApp.ensureFullMap();
    if (screenId === "support") SupportModule.onScreenOpen();
    if (screenId === "profile") ProfileModule.refresh();
    if (screenId === "admin") AdminModule.refresh();
    if (screenId === "premium") PremiumModule.refreshUI(ProfileModule.getUser());
  }

  function init() {
    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.getAttribute("data-nav")));
    });
    document.querySelectorAll("[data-back]").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.getAttribute("data-back")));
    });
  }

  return { navigate, init, get current() { return current; } };
})();

/* ---------------------------------------------------------- ADMIN */
const AdminModule = (() => {
  const RISK_LABEL_KEY = { low: "risk_low", medium: "risk_medium", high: "risk_high", critical: "risk_critical" };

  function switchTab(tab) {
    document.querySelectorAll(".admin-tab").forEach(b => b.classList.toggle("active", b.getAttribute("data-admin-tab") === tab));
    document.querySelectorAll(".admin-panel-view").forEach(v => v.classList.add("hidden"));
    const target = document.getElementById("admin-panel-" + tab);
    if (target) target.classList.remove("hidden");
  }

  function formatTimeRemaining(expiresAt) {
    if (!expiresAt) return `<span class="badge-time permanent">Doimiy</span>`;
    const diff = expiresAt - Date.now();
    if (diff <= 0) return `<span class="badge-time expired">Muddati tugagan</span>`;
    const mins = Math.ceil(diff / 60000);
    if (mins < 60) return `<span class="badge-time active">⏱ ${mins} daq qoldi</span>`;
    const hours = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `<span class="badge-time active">⏱ ${hours}s ${remMins ? remMins + 'd' : ''} qoldi</span>`;
  }

  function renderOutages() {
    ApiService.getAllOutages().then(list => {
      const wrap = document.getElementById("admin-outage-list");
      if (!wrap) return;
      if (!list.length) {
        wrap.innerHTML = `<div class="state-block" style="padding:20px 0;"><div class="state-body">Kiritilgan uzilishlar yo'q</div></div>`;
        return;
      }
      wrap.innerHTML = list.map(o => `
        <div class="admin-table-row">
          <div style="flex:1; min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
              <strong>${o.region}, ${o.district}${o.neighborhood ? " (" + o.neighborhood + ")" : ""}</strong>
              <span class="atag" style="background:${HuduApp.colorFor(o.type)}">${t(o.type)}</span>
              ${formatTimeRemaining(o.expiresAt)}
            </div>
            <div style="font-size:11.5px;color:var(--muted)">
              ${o.startTime || ""}–${o.endTime || ""} · ${o.date || ""} · Lat: ${o.lat}, Lng: ${o.lng}
            </div>
          </div>
          <button class="btn-delete-item" data-delete-outage="${o.id}" title="${t('delete')}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            <span>${t("delete")}</span>
          </button>
        </div>
      `).join("");

      wrap.querySelectorAll("[data-delete-outage]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-delete-outage");
          ApiService.adminDeleteOutage(id).then(() => {
            ToastModule.show(t("deleted_success") + " ✓", "info");
            renderOutages();
            HuduApp.reloadHomeData();
          });
        });
      });
    });
  }

  function renderDangerZones() {
    ApiService.getDangerousAreas().then(list => {
      const wrap = document.getElementById("admin-danger-list");
      if (!wrap) return;
      if (!list.length) {
        wrap.innerHTML = `<div class="state-block" style="padding:20px 0;"><div class="state-body">Kiritilgan xavfli hududlar yo'q</div></div>`;
        return;
      }
      wrap.innerHTML = list.map(z => `
        <div class="admin-table-row">
          <div style="flex:1; min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
              <strong>${z.name}</strong>
              <span class="atag" style="background:${LocationModule.RISK_COLORS[z.riskLevel]}">${t(RISK_LABEL_KEY[z.riskLevel])}</span>
              ${formatTimeRemaining(z.expiresAt)}
            </div>
            <div style="font-size:11.5px;color:var(--muted)">
              ${z.probability}% ehtimollik · ${z.startTime}–${z.endTime} · Lat: ${z.lat}, Lng: ${z.lng}
            </div>
          </div>
          <button class="btn-delete-item" data-delete-danger="${z.id}" title="${t('delete')}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            <span>${t("delete")}</span>
          </button>
        </div>
      `).join("");

      wrap.querySelectorAll("[data-delete-danger]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-delete-danger");
          ApiService.adminDeleteDangerZone(id).then(() => {
            ToastModule.show(t("deleted_success") + " ✓", "info");
            renderDangerZones();
            HuduApp.reloadHomeData();
          });
        });
      });
    });
  }

  function addOutage() {
    const region = document.getElementById("ao-region").value.trim() || "Toshkent";
    const district = document.getElementById("ao-district").value.trim() || "Chilonzor";
    const latInput = document.getElementById("ao-lat").value.trim();
    const lngInput = document.getElementById("ao-lng").value.trim();

    // Expiration duration (default 1 hour = 3600000)
    const expirySelect = document.getElementById("ao-expiry");
    const durationMs = expirySelect ? parseInt(expirySelect.value, 10) : 3600000;

    const entry = {
      type: document.getElementById("ao-type").value,
      region,
      district,
      neighborhood: document.getElementById("ao-neigh").value.trim() || "",
      lat: latInput ? parseFloat(latInput) : null,
      lng: lngInput ? parseFloat(lngInput) : null,
      startTime: document.getElementById("ao-start").value.trim() || "14:00",
      endTime: document.getElementById("ao-end").value.trim() || "17:00",
      date: document.getElementById("ao-date").value.trim() || t("today"),
      description: document.getElementById("ao-desc").value.trim(),
      expiresDurationMs: durationMs
    };

    ApiService.adminCreateOutage(entry).then((created) => {
      ToastModule.show(t("save") + " ✓ (" + created.region + " xaritaga qo'shildi)", "success");
      // Reset some inputs
      document.getElementById("ao-neigh").value = "";
      document.getElementById("ao-desc").value = "";
      renderOutages();
      HuduApp.reloadHomeData();
    });
  }

  function addDangerZone() {
    const name = document.getElementById("ad-name").value.trim();
    if (!name) { ToastModule.show("Hudud nomini kiriting", "error"); return; }

    const latInput = document.getElementById("ad-lat").value.trim();
    const lngInput = document.getElementById("ad-lng").value.trim();
    const expirySelect = document.getElementById("ad-expiry");
    const durationMs = expirySelect ? parseInt(expirySelect.value, 10) : 3600000;

    const entry = {
      name,
      lat: latInput ? parseFloat(latInput) : 41.3111,
      lng: lngInput ? parseFloat(lngInput) : 69.2797,
      riskType: document.getElementById("ad-risktype").value.trim() || "flood",
      riskLevel: document.getElementById("ad-risklevel").value,
      probability: parseInt(document.getElementById("ad-prob").value, 10) || 60,
      startTime: document.getElementById("ad-start").value.trim() || "18:00",
      endTime: document.getElementById("ad-end").value.trim() || "23:00",
      date: t("today"),
      description: document.getElementById("ad-desc").value.trim(),
      expiresDurationMs: durationMs
    };

    ApiService.adminCreateDangerZone(entry).then(() => {
      ToastModule.show(t("save") + " ✓", "success");
      document.getElementById("ad-name").value = "";
      document.getElementById("ad-desc").value = "";
      renderDangerZones();
      HuduApp.reloadHomeData();
    });
  }

  function sendNotify() {
    const title = document.getElementById("an-title").value.trim();
    const body = document.getElementById("an-body").value.trim();
    const type = document.getElementById("an-type").value;
    if (!title || !body) { ToastModule.show(t("description"), "error"); return; }
    const notif = {
      id: "ntf-" + Date.now(),
      type, severity: type === "emergency" ? "warning" : "info",
      title: { uz: title, ru: title, en: title },
      body: { uz: body, ru: body, en: body },
      timestamp: Date.now(),
      read: false
    };
    ApiService.sendNotification(notif).then(() => {
      ToastModule.show(t("save") + " ✓", "success");
      document.getElementById("an-title").value = "";
      document.getElementById("an-body").value = "";
      HuduApp.refreshNotifBadge();
    });
  }

  // Location preset helper for admin form
  function populateLocationPreset(presetIndex) {
    const loc = UZ_LOCATIONS[presetIndex];
    if (!loc) return;
    const regionInput = document.getElementById("ao-region");
    const distInput = document.getElementById("ao-district");
    const latInput = document.getElementById("ao-lat");
    const lngInput = document.getElementById("ao-lng");
    if (regionInput) regionInput.value = loc.region;
    if (distInput) distInput.value = loc.district;
    if (latInput) latInput.value = loc.lat;
    if (lngInput) lngInput.value = loc.lng;
  }

  function refresh() { renderOutages(); renderDangerZones(); }

  function init() {
    document.querySelectorAll("[data-admin-tab]").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-admin-tab")));
    });

    const addOutageBtn = document.getElementById("admin-add-outage");
    if (addOutageBtn) addOutageBtn.addEventListener("click", addOutage);

    const addDangerBtn = document.getElementById("admin-add-danger");
    if (addDangerBtn) addDangerBtn.addEventListener("click", addDangerZone);

    const sendNotifyBtn = document.getElementById("admin-send-notify");
    if (sendNotifyBtn) sendNotifyBtn.addEventListener("click", sendNotify);

    // Preset location helper in admin outage form
    const presetSelect = document.getElementById("ao-preset-select");
    if (presetSelect) {
      presetSelect.addEventListener("change", (e) => {
        if (e.target.value !== "") {
          populateLocationPreset(parseInt(e.target.value, 10));
        }
      });
    }
  }

  return { init, refresh };
})();

/* ---------------------------------------------------------- MAIN APP ---------------------------------------------------------- */
const HuduApp = (() => {
  let outagesCache = [];
  let dangerCache = [];
  let fullMapRendered = false;

  function colorFor(type) {
    return { gas: "var(--gas)", electricity: "var(--elec)", water: "var(--water)" }[type] || "var(--primary)";
  }

  function statusMeta(status) {
    if (status === "active") return { cls: "active", key: "status_active_outage" };
    if (status === "scheduled") return { cls: "scheduled", key: "status_scheduled" };
    return { cls: "available", key: "status_available" };
  }

  function iconFor(type) {
    if (type === "gas") return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-2 4-6 6-6 11a6 6 0 0 0 12 0c0-2-1-3-2-4 0 2-1 3-2 3 1-3-1-5-2-8 0 2-1 3-2 4 .5-3 1-4 2-6z"/></svg>`;
    if (type === "electricity") return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 11-14h-7z"/></svg>`;
    return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z"/></svg>`;
  }

  /* --------------- UTILITY CARDS --------------- */
  function skeletonUtilityCards() {
    const grid = document.getElementById("utility-grid");
    if (grid) grid.innerHTML = Array.from({ length: 3 }).map(() => `<div class="skeleton skel-card"></div>`).join("");
  }

  function renderUtilityCards(outages) {
    const area = LocationModule.get().area;
    const grid = document.getElementById("utility-grid");
    if (!grid) return;
    const types = ["gas", "electricity", "water"];
    grid.innerHTML = types.map(type => {
      const match = outages.find(o => o.type === type && (!area || o.region === area.region)) ||
                    outages.find(o => o.type === type);
      const status = match ? match.status : "available";
      const meta = statusMeta(status);
      const timeStr = match && match.status !== "available"
        ? `${match.startTime}–${match.endTime}`
        : t("status_available");
      const dayStr = match && match.date ? match.date : "";
      return `
        <div class="utility-card" data-type="${type}" data-outage-id="${match ? match.id : ""}">
          <div class="utility-icon-wrap">${iconFor(type)}</div>
          <div class="utility-name">${t(type)}</div>
          <span class="status-badge ${meta.cls}"><span class="status-dot"></span>${t(meta.key)}</span>
          <div class="utility-time">${timeStr}</div>
          <div class="utility-sub">${match ? (match.neighborhood || match.district || match.region || "") : ""} ${dayStr ? "· " + dayStr : ""}</div>
        </div>`;
    }).join("");

    grid.querySelectorAll(".utility-card").forEach(card => {
      card.addEventListener("click", () => openUtilityDetail(card.getAttribute("data-outage-id"), card.getAttribute("data-type")));
    });
  }

  function openUtilityDetail(id, type) {
    const outage = outagesCache.find(o => o.id === id);
    document.getElementById("detail-title").textContent = t(type);
    const body = document.getElementById("detail-body");
    if (!outage) {
      body.innerHTML = `<div class="state-block">
        <svg class="state-icon" style="color:var(--success)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
        <div class="state-title">${t("status_available")}</div>
        <div class="state-body">${t("empty_map")}</div>
      </div>`;
    } else {
      const meta = statusMeta(outage.status);
      let expiryHtml = "";
      if (outage.expiresAt) {
        const minsLeft = Math.max(0, Math.round((outage.expiresAt - Date.now()) / 60000));
        expiryHtml = `<div class="popup-row" style="color:var(--danger);font-weight:700;"><span>${t("expires_in")}</span><b>⏱ ${minsLeft} daqiqa qoldi</b></div>`;
      }
      body.innerHTML = `
        <div class="card" style="box-shadow:none;">
          <span class="status-badge ${meta.cls}" style="margin-bottom:12px;"><span class="status-dot"></span>${t(meta.key)}</span>
          <div class="popup-row"><span>${t("region")}</span><b>${outage.region}, ${outage.district}</b></div>
          ${outage.neighborhood ? `<div class="popup-row"><span>${t("neighborhood")}</span><b>${outage.neighborhood}</b></div>` : ""}
          <div class="popup-row"><span>${t("start_time")}</span><b>${outage.startTime || "—"}</b></div>
          <div class="popup-row"><span>${t("end_time")}</span><b>${outage.endTime || "—"}</b></div>
          <div class="popup-row"><span>${t("duration")}</span><b>${durationStr(outage.startTime, outage.endTime)}</b></div>
          <div class="popup-row"><span>${t("updated")}</span><b>${t("today")}</b></div>
          ${expiryHtml}
          ${outage.description ? `<p style="font-size:12.5px;color:var(--muted);margin-top:10px;line-height:1.5;">${outage.description}</p>` : ""}
        </div>`;
    }
    ModalModule.open("modal-detail");
  }

  function durationStr(start, end) {
    if (!start || !end) return "—";
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    let mins = (eh * 60 + em) - (sh * 60 + sm);
    if (mins < 0) mins += 24 * 60;
    const h = Math.floor(mins / 60), m = mins % 60;
    return h + (m ? `h ${m}m` : "h");
  }

  /* --------------- MAP LEGEND --------------- */
  function renderLegend(targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const items = [
      { color: "var(--gas)", label: t("gas") },
      { color: "var(--elec)", label: t("electricity") },
      { color: "var(--water)", label: t("water") },
      { color: "var(--danger)", label: t("danger_title") }
    ];
    el.innerHTML = items.map(i => `<span class="legend-chip"><span class="legend-dot" style="background:${i.color}"></span>${i.label}</span>`).join("");
  }

  /* --------------- DANGER ZONES --------------- */
  function riskLabelKey(level) { return { low: "risk_low", medium: "risk_medium", high: "risk_high", critical: "risk_critical" }[level]; }

  function dangerCardHtml(z) {
    let expiryBadge = "";
    if (z.expiresAt) {
      const minsLeft = Math.max(0, Math.round((z.expiresAt - Date.now()) / 60000));
      expiryBadge = `<span style="font-size:11px;color:var(--danger);font-weight:700;">⏱ ${minsLeft} daq qoldi</span>`;
    }
    return `
      <div class="danger-card">
        <div class="risk-row">
          <span class="danger-name">${z.name}</span>
          <span class="risk-tag ${z.riskLevel}">${t(riskLabelKey(z.riskLevel))}</span>
        </div>
        <div class="danger-loc">📍 ${z.riskType ? z.riskType.charAt(0).toUpperCase() + z.riskType.slice(1) : t("danger_title")}</div>
        <div class="prob-bar-wrap"><div class="prob-bar" style="width:${z.probability}%;background:${LocationModule.RISK_COLORS[z.riskLevel]}"></div></div>
        <div class="danger-meta"><span>${t("probability")}</span><b>${z.probability}%</b></div>
        <div class="danger-meta"><span>${t("expected_period")}</span><b>${z.startTime}–${z.endTime}</b></div>
        ${expiryBadge ? `<div class="danger-meta">${expiryBadge}</div>` : ""}
        ${z.description ? `<div class="danger-desc">${z.description}</div>` : ""}
      </div>`;
  }

  function renderDangerList(zones, targetId, limit) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const list = limit ? zones.slice(0, limit) : zones;
    if (!list.length) {
      el.innerHTML = `<div class="state-block"><div class="state-body">${t("empty_map")}</div></div>`;
      return;
    }
    el.innerHTML = list.map(dangerCardHtml).join("");
  }

  /* --------------- NOTIFICATIONS --------------- */
  function refreshNotifBadge() {
    ApiService.getNotifications().then(list => {
      const unread = list.filter(n => !n.read).length;
      const badge = document.getElementById("notif-badge");
      if (badge) {
        badge.classList.toggle("hidden", unread === 0);
        badge.textContent = unread > 9 ? "9+" : (unread || "");
      }
    });
  }

  function timeAgo(ts) {
    const diff = Math.floor((Date.now() - ts) / 60000);
    if (diff < 60) return diff + "m";
    if (diff < 1440) return Math.floor(diff / 60) + "h";
    return Math.floor(diff / 1440) + "d";
  }

  function severityIcon(sev) {
    const color = sev === "danger" ? "var(--danger)" : sev === "warning" ? "var(--warning)" : "var(--primary)";
    return `<div class="notif-dot-col"><span class="dot" style="background:${color}"></span></div>`;
  }

  function renderNotifications() {
    ApiService.getNotifications().then(list => {
      const lang = SettingsModule.getLang();
      const wrap = document.getElementById("notif-list");
      if (!wrap) return;
      if (!list.length) {
        wrap.innerHTML = `<div class="state-block"><div class="state-body">${t("no_notifications")}</div></div>`;
        return;
      }
      wrap.innerHTML = list.map(n => `
        <div class="notif-item ${n.read ? "" : "unread"}" data-notif-id="${n.id}">
          ${severityIcon(n.severity)}
          <div style="flex:1;">
            <div class="notif-title">${n.title[lang] || n.title.uz || n.title.en}</div>
            <div class="notif-body">${n.body[lang] || n.body.uz || n.body.en}</div>
            <div class="notif-time">${timeAgo(n.timestamp)}</div>
          </div>
        </div>
      `).join("");
      wrap.querySelectorAll("[data-notif-id]").forEach(item => {
        item.addEventListener("click", () => {
          item.classList.remove("unread");
          refreshNotifBadge();
        });
      });
    });
  }

  /* --------------- MAPS --------------- */
  function ensureFullMap() {
    fullMapRendered = true;
    LocationModule.renderMap("map2", outagesCache, dangerCache);
    renderLegend("map-legend-2");
  }

  /* --------------- LOCATION UI & MODAL --------------- */
  function setLocationUI(state, area) {
    const valueEl = document.getElementById("loc-value");
    if (!valueEl) return;
    if (state === "loading") { valueEl.textContent = t("loc_fetching"); return; }
    if (state === "denied") { valueEl.textContent = t("loc_denied_title"); return; }
    if (state === "ok" && area) { valueEl.textContent = `${area.district}, ${area.region}`; }
  }

  function openLocationPicker() {
    const listWrap = document.getElementById("loc-picker-list");
    if (listWrap) {
      listWrap.innerHTML = UZ_LOCATIONS.map(loc => `
        <div class="loc-picker-item" data-loc-reg="${loc.region}" data-loc-dist="${loc.district}">
          <div>
            <strong>${loc.district}</strong>
            <span style="color:var(--muted);font-size:12px;"> · ${loc.region}</span>
          </div>
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
        </div>
      `).join("");

      listWrap.querySelectorAll(".loc-picker-item").forEach(item => {
        item.addEventListener("click", () => {
          const r = item.getAttribute("data-loc-reg");
          const d = item.getAttribute("data-loc-dist");
          ApiService.setManualLocation(r, d).then(({ coords, area }) => {
            LocationModule.setCoords(coords, area);
            setLocationUI("ok", area);
            reloadHomeData();
            ModalModule.close("modal-location-picker");
            ToastModule.show(`${area.district}, ${area.region} belgilandi ✓`, "success");
          });
        });
      });
    }
    ModalModule.open("modal-location-picker");
  }

  /* --------------- DATA LOAD --------------- */
  function reloadHomeData() {
    skeletonUtilityCards();
    Promise.all([ApiService.getAllOutages(), ApiService.getDangerousAreas()]).then(([outages, zones]) => {
      outagesCache = outages;
      dangerCache = zones;
      renderUtilityCards(outages);
      renderDangerList(zones, "home-danger-preview", 2);
      renderDangerList(zones, "danger-list");
      renderLegend("map-legend");

      const skel = document.getElementById("map-skel");
      const mapEl = document.getElementById("map");
      if (skel) skel.classList.add("hidden");
      if (mapEl) mapEl.classList.remove("hidden");
      LocationModule.renderMap("map", outages, zones);
      if (fullMapRendered) ensureFullMap();
    });
  }

  /* --------------- INIT LOCATION --------------- */
  function initLocation() {
    setLocationUI("loading");
    LocationModule.getCurrentLocation()
      .then(({ area }) => {
        setLocationUI("ok", area);
        reloadHomeData();
      })
      .catch(() => {
        setLocationUI("denied");
        reloadHomeData();
      });
  }

  function initHeaderButtons() {
    const locPill = document.getElementById("location-pill");
    if (locPill) locPill.addEventListener("click", openLocationPicker);

    const gpsBtn = document.getElementById("btn-detect-gps");
    if (gpsBtn) {
      gpsBtn.addEventListener("click", () => {
        localStorage.removeItem("kommunal_custom_loc");
        initLocation();
        ModalModule.close("modal-location-picker");
        ToastModule.show("GPS orqali joylashuv aniqlanmoqda...", "info");
      });
    }

    const notifBtn = document.getElementById("notif-btn");
    if (notifBtn) {
      notifBtn.addEventListener("click", () => {
        renderNotifications();
        ModalModule.open("modal-notifications");
      });
    }

    const markReadBtn = document.getElementById("mark-all-read");
    if (markReadBtn) {
      markReadBtn.addEventListener("click", () => {
        ApiService.markNotificationsRead().then(() => { renderNotifications(); refreshNotifBadge(); });
      });
    }

    const avatarBtn = document.getElementById("avatar-btn");
    if (avatarBtn) {
      avatarBtn.addEventListener("click", () => {
        if (ProfileModule.getUser()) { RouterModule.navigate("profile"); }
        else { AuthModule.openAuthModal("login"); }
      });
    }

    const tgBtn = document.getElementById("telegram-open-btn");
    if (tgBtn) {
      tgBtn.addEventListener("click", () => {
        window.open(APP_CONFIG.telegramUrl, "_blank", "noopener");
      });
    }
  }

  function hideSplash() {
    const splash = document.getElementById("splash-screen");
    if (splash) {
      splash.classList.add("fade-out");
      setTimeout(() => splash.remove(), 550);
    }
    const appEl = document.getElementById("app");
    if (appEl) appEl.classList.add("ready");
  }

  function initOfflineBanner() {
    const banner = document.getElementById("offline-banner");
    if (!banner) return;
    function update() { banner.classList.toggle("show", !navigator.onLine); }
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    update();
  }

  function init() {
    SettingsModule.init();
    ModalModule.init();
    RouterModule.init();
    AuthModule.init();
    ProfileModule.init();
    PremiumModule.init();
    SupportModule.init();
    AdminModule.init();
    initHeaderButtons();
    initOfflineBanner();

    ProfileModule.refresh();
    refreshNotifBadge();
    reloadHomeData();
    initLocation();

    document.addEventListener("hudud:langchange", () => {
      reloadHomeData();
      ProfileModule.refresh();
      PremiumModule.renderBenefits();
    });

    // Auto-cleanup background worker every 30 seconds
    setInterval(() => {
      ApiService.cleanExpiredItems();
      reloadHomeData();
    }, 30000);

    setTimeout(hideSplash, 1800);
  }

  document.addEventListener("DOMContentLoaded", init);

  return { colorFor, reloadHomeData, ensureFullMap, refreshNotifBadge, initLocation };
})();
