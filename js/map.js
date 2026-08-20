/* ============================================================
   KOMMUNALALERT — Location + Leaflet map module
   ============================================================ */

const LocationModule = (() => {
  let currentCoords = null;
  let currentArea = null;

  const MARKER_COLORS = { gas: "#FF6B35", electricity: "#7C5CFF", water: "#1E9DE3" };
  const RISK_COLORS = { low: "#28A876", medium: "#F5A524", high: "#FF7A1A", critical: "#E5484D" };

  function buildDivIcon(color, glyphSvg) {
    return L.divIcon({
      html: `<div style="width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);
              background:${color};display:flex;align-items:center;justify-content:center;
              box-shadow:0 4px 10px rgba(0,0,0,.35);border:2.5px solid #fff;">
              <div style="transform:rotate(45deg);color:#fff;display:flex;align-items:center;justify-content:center;">${glyphSvg}</div>
            </div>`,
      className: "",
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -30]
    });
  }

  const ICONS = {
    gas: buildDivIcon(MARKER_COLORS.gas, `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-2 4-6 6-6 11a6 6 0 0 0 12 0c0-2-1-3-2-4 0 2-1 3-2 3 1-3-1-5-2-8 0 2-1 3-2 4 .5-3 1-4 2-6z"/></svg>`),
    electricity: buildDivIcon(MARKER_COLORS.electricity, `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 3 14h7l-1 8 11-14h-7z"/></svg>`),
    water: buildDivIcon(MARKER_COLORS.water, `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z"/></svg>`),
    danger: (level) => buildDivIcon(RISK_COLORS[level] || RISK_COLORS.medium, `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 1 21h22z"/></svg>`),
    user: L.divIcon({
      html: `<div class="user-map-pin">
               <div class="user-map-pulse"></div>
               <div class="user-map-core"></div>
             </div>`,
      className: "", iconSize: [24, 24], iconAnchor: [12, 12]
    })
  };

  function getCurrentLocation() {
    return ApiService.getCurrentLocation().then(coords => {
      currentCoords = coords;
      return ApiService.resolveArea(coords.lat, coords.lng).then(area => {
        currentArea = area;
        updateAllMapUserMarkers();
        return { coords, area };
      });
    });
  }

  function setCoords(coords, area) {
    currentCoords = coords;
    currentArea = area;
    updateAllMapUserMarkers();
  }

  function get() { return { coords: currentCoords, area: currentArea }; }

  function popupHtml(o) {
    const typeLabelKey = o.type === "gas" ? "gas" : o.type === "water" ? "water" : "electricity";
    const statusKey = o.status === "active" ? "status_active_outage" : o.status === "scheduled" ? "status_scheduled" : "status_available";
    
    // Check remaining expiration time
    let remainingBadge = "";
    if (o.expiresAt) {
      const minsLeft = Math.max(0, Math.round((o.expiresAt - Date.now()) / 60000));
      if (minsLeft > 0) {
        remainingBadge = `<div class="popup-row" style="color:var(--danger)"><span>${t("expires_in")}</span><b>⏱ ${minsLeft} daq</b></div>`;
      }
    }

    return `<div class="popup-body">
      <div class="popup-title">${t(typeLabelKey)} — ${t(statusKey)}</div>
      <div class="popup-row"><span>${t("region")}</span><b>${o.region}, ${o.district}</b></div>
      ${o.neighborhood ? `<div class="popup-row"><span>${t("neighborhood")}</span><b>${o.neighborhood}</b></div>` : ""}
      ${o.startTime ? `<div class="popup-row"><span>${t("start_time")}</span><b>${o.startTime}</b></div>` : ""}
      ${o.endTime ? `<div class="popup-row"><span>${t("end_time")}</span><b>${o.endTime}</b></div>` : ""}
      ${o.date ? `<div class="popup-row"><span>${t("today")}/${t("tomorrow")}</span><b>${o.date}</b></div>` : ""}
      ${remainingBadge}
      ${o.description ? `<p style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.4;">${o.description}</p>` : ""}
    </div>`;
  }

  function dangerPopupHtml(z) {
    let remainingBadge = "";
    if (z.expiresAt) {
      const minsLeft = Math.max(0, Math.round((z.expiresAt - Date.now()) / 60000));
      if (minsLeft > 0) {
        remainingBadge = `<div class="popup-row" style="color:var(--danger)"><span>${t("expires_in")}</span><b>⏱ ${minsLeft} daq</b></div>`;
      }
    }

    return `<div class="popup-body">
      <div class="popup-title">⚠️ ${z.name}</div>
      <div class="popup-row"><span>${t("probability")}</span><b>${z.probability}%</b></div>
      <div class="popup-row"><span>${t("expected_period")}</span><b>${z.startTime}–${z.endTime}</b></div>
      ${remainingBadge}
      ${z.description ? `<p style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.4;">${z.description}</p>` : ""}
    </div>`;
  }

  function updateAllMapUserMarkers() {
    if (!currentCoords) return;
    ["map", "map2"].forEach(id => {
      const el = document.getElementById(id);
      if (el && el._map_instance) {
        const map = el._map_instance;
        if (el._user_marker) {
          el._user_marker.setLatLng([currentCoords.lat, currentCoords.lng]);
        } else {
          el._user_marker = L.marker([currentCoords.lat, currentCoords.lng], { icon: ICONS.user, zIndexOffset: 1000 }).addTo(map);
        }
        map.setView([currentCoords.lat, currentCoords.lng], map.getZoom() || APP_CONFIG.mapDefaultZoom);
      }
    });
  }

  function renderMap(elId, outages, dangerZones) {
    const el = document.getElementById(elId);
    if (!el) return null;

    let map = el._map_instance;
    if (!map) {
      const center = currentCoords ? [currentCoords.lat, currentCoords.lng] : APP_CONFIG.mapDefaultCenter;
      map = L.map(elId, { zoomControl: true }).setView(center, APP_CONFIG.mapDefaultZoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors | KommunalAlert',
        maxZoom: 19
      }).addTo(map);
      el._map_instance = map;
      el._markers_layer = L.layerGroup().addTo(map);
      el._user_marker = null;
      setTimeout(() => map.invalidateSize(), 250);
    }

    // Refresh user location marker
    if (currentCoords) {
      if (el._user_marker) {
        el._user_marker.setLatLng([currentCoords.lat, currentCoords.lng]);
      } else {
        el._user_marker = L.marker([currentCoords.lat, currentCoords.lng], { icon: ICONS.user, zIndexOffset: 1000 }).addTo(map);
      }
    }

    // Refresh outage / danger markers
    el._markers_layer.clearLayers();

    (outages || []).forEach(o => {
      if (!o.lat || !o.lng) return;
      const marker = L.marker([parseFloat(o.lat), parseFloat(o.lng)], { icon: ICONS[o.type] || ICONS.electricity })
        .addTo(el._markers_layer)
        .bindPopup(popupHtml(o));
    });

    (dangerZones || []).forEach(z => {
      if (!z.lat || !z.lng) return;
      const marker = L.marker([parseFloat(z.lat), parseFloat(z.lng)], { icon: ICONS.danger(z.riskLevel) })
        .addTo(el._markers_layer)
        .bindPopup(dangerPopupHtml(z));
    });

    setTimeout(() => map.invalidateSize(), 200);
    return map;
  }

  return { getCurrentLocation, setCoords, get, renderMap, updateAllMapUserMarkers, ICONS, MARKER_COLORS, RISK_COLORS };
})();
