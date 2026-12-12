/* ==========================================================================
   日本百名山マップ（Hyakumeizan Atlas）— Main Interactive Application
   ========================================================================== */
(function () {
  "use strict";

  const MOUNTAINS = window.HYAKUMEIZAN_DATA || [];
  const REGIONS = window.HYAKUMEIZAN_REGIONS || [];
  const CITY_BASES = window.HYAKUMEIZAN_CITY_BASES || [];
  const QUIZ_ITEMS = window.HYAKUMEIZAN_QUIZ || [];

  const STORAGE_KEYS = {
    climbed: "hyakumeizan_climbed_log_v1",
    theme: "hyakumeizan_theme_v1"
  };

  // Application state
  const state = {
    query: "",
    region: "all",
    pref: "all",
    elevBand: "all",
    quickTag: "all",
    sortBy: "book",
    baseCity: "tokyo",
    userPos: null,
    selectedId: null,
    activeLayer: "pale",
    showLabels: false,
    useCluster: false,
    skylineSort: "book",
    climbedLog: {}, // { [id]: { date: "YYYY-MM-DD", note: "..." } }
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizChosen: null
  };

  let map = null;
  let tileLayers = {};
  let markerGroup = null;
  let markersById = new Map();
  let userLocationMarker = null;
  let toastTimer = null;

  // =========================================================================
  // Utilities
  // =========================================================================
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2600);
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function getBasePoint() {
    if (state.baseCity === "gps" && state.userPos) {
      return { name: "現在地", lat: state.userPos.lat, lng: state.userPos.lng };
    }
    const found = CITY_BASES.find((c) => c.id === state.baseCity) || CITY_BASES[0];
    return found || { name: "東京駅", lat: 35.68124, lng: 139.76712 };
  }

  function getTierColor(elev) {
    if (elev >= 3000) return "var(--tier-3000)";
    if (elev >= 2500) return "var(--tier-2500)";
    if (elev >= 2000) return "var(--tier-2000)";
    if (elev >= 1500) return "var(--tier-1500)";
    return "var(--tier-low)";
  }

  function getTierHex(elev) {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (elev >= 3000) return dark ? "#e05b46" : "#b83b28";
    if (elev >= 2500) return dark ? "#e6893e" : "#c76921";
    if (elev >= 2000) return dark ? "#3ea878" : "#1f6a4a";
    if (elev >= 1500) return dark ? "#559bc4" : "#2b6b8e";
    return dark ? "#b89f63" : "#7d693d";
  }

  function getRegionMeta(regionId) {
    return REGIONS.find((r) => r.id === regionId) || { id: regionId, name: regionId, short: regionId };
  }

  function isClimbed(id) {
    return Boolean(state.climbedLog[String(id)]);
  }

  function getClimbedCount() {
    return Object.keys(state.climbedLog).length;
  }

  function loadClimbedLog() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.climbed);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.climbedLog = parsed;
        }
      }
    } catch (_) {
      state.climbedLog = {};
    }
  }

  function saveClimbedLog() {
    try {
      localStorage.setItem(STORAGE_KEYS.climbed, JSON.stringify(state.climbedLog));
    } catch (_) {}
  }

  // =========================================================================
  // Theme Handling
  // =========================================================================
  function applyTheme(theme) {
    const normalized = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    if (sun) sun.hidden = normalized === "dark";
    if (moon) moon.hidden = normalized === "light";
    try {
      localStorage.setItem(STORAGE_KEYS.theme, normalized);
    } catch (_) {}
    if (map) renderMarkers();
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.theme);
    } catch (_) {}
    applyTheme(saved || "light");

    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  // =========================================================================
  // Filtering & Sorting
  // =========================================================================
  function getFilteredMountains() {
    const q = state.query.trim().toLowerCase();
    const basePt = getBasePoint();

    const filtered = MOUNTAINS.filter((m) => {
      if (state.region !== "all" && m.region !== state.region) return false;
      if (state.pref !== "all" && !m.prefectures.includes(state.pref)) return false;

      if (state.elevBand === "3000" && m.elevation < 3000) return false;
      if (state.elevBand === "2500" && (m.elevation < 2500 || m.elevation >= 3000)) return false;
      if (state.elevBand === "2000" && (m.elevation < 2000 || m.elevation >= 2500)) return false;
      if (state.elevBand === "1500" && (m.elevation < 1500 || m.elevation >= 2000)) return false;
      if (state.elevBand === "low" && m.elevation >= 1500) return false;

      if (state.quickTag === "climbed") {
        if (!isClimbed(m.id)) return false;
      } else if (state.quickTag !== "all") {
        if (!m.tags.includes(state.quickTag)) return false;
      }

      if (q) {
        const hay = [
          String(m.id),
          m.name,
          m.bookName,
          m.kana,
          m.romaji,
          m.alias,
          m.range,
          m.park,
          m.prefectures.join(" "),
          m.tags.join(" "),
          m.summary
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    }).map((m) => ({
      ...m,
      distKm: Math.round(haversineKm(basePt.lat, basePt.lng, m.lat, m.lng))
    }));

    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case "elev-desc":
          return b.elevation - a.elevation || a.id - b.id;
        case "elev-asc":
          return a.elevation - b.elevation || a.id - b.id;
        case "dist":
          return a.distKm - b.distKm || a.id - b.id;
        case "north":
          return b.lat - a.lat || a.id - b.id;
        case "kana":
          return a.kana.localeCompare(b.kana, "ja");
        case "book":
        default:
          return a.id - b.id;
      }
    });

    return filtered;
  }

  function hasActiveFilters() {
    return (
      state.query.trim() !== "" ||
      state.region !== "all" ||
      state.pref !== "all" ||
      state.elevBand !== "all" ||
      state.quickTag !== "all"
    );
  }

  // =========================================================================
  // Leaflet Map Initialization & Markers
  // =========================================================================
  function createPeakIcon(m, isSelected) {
    const climbed = isClimbed(m.id);
    const fill = getTierHex(m.elevation);
    const stroke = climbed ? "#e6b235" : "#ffffff";
    const strokeW = climbed ? 2.4 : 1.7;
    const size = m.elevation >= 3000 ? 28 : m.elevation >= 2500 ? 25 : 23;

    const starMarkup = climbed
      ? `<circle cx="23" cy="6" r="5.4" fill="#d49b1a" stroke="#ffffff" stroke-width="1.4"/>
         <path d="M23 3.1l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L20.1 5.2l2-.3z" fill="#ffffff"/>`
      : "";

    const labelMarkup = state.showLabels
      ? `<span class="peak-pin-label">${escapeHtml(m.name)}</span>`
      : "";

    const html = `
      <div class="peak-pin ${isSelected ? "is-selected" : ""}" style="width:${size}px;height:${size}px;">
        <svg viewBox="0 0 28 28" width="${size}" height="${size}" aria-hidden="true">
          <path d="M14 3 L26 24 L2 24 Z" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" stroke-linejoin="round"/>
          <path d="M14 7.5 L18 14.5 L15.5 13.2 L14 15.2 L12.5 13.2 L10 14.5 Z" fill="#ffffff" opacity="0.88"/>
          ${starMarkup}
        </svg>
        ${labelMarkup}
      </div>
    `;

    return L.divIcon({
      className: "peak-marker-wrap",
      html,
      iconSize: [size, size],
      iconAnchor: [size / 2, size - 3]
    });
  }

  function initMap() {
    map = L.map("hyakumeizan-map", {
      center: [37.6, 138.2],
      zoom: 5,
      minZoom: 4,
      maxZoom: 16,
      zoomControl: true
    });

    tileLayers = {
      pale: L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png", {
        attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院（淡色地図）</a>',
        minNativeZoom: 5,
        maxNativeZoom: 18,
        maxZoom: 18
      }),
      std: L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png", {
        attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院（標準地図）</a>',
        minNativeZoom: 5,
        maxNativeZoom: 18,
        maxZoom: 18
      }),
      relief: L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/relief/{z}/{x}/{y}.png", {
        attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院（色別標高図）</a>',
        minNativeZoom: 5,
        maxNativeZoom: 15,
        maxZoom: 18
      }),
      photo: L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg", {
        attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院（航空写真）</a>',
        minNativeZoom: 2,
        maxNativeZoom: 18,
        maxZoom: 18
      }),
      osm: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
        maxZoom: 18
      })
    };

    // Graceful auto-fallback to OSM if initial GSI pale tiles fail repeatedly
    let gsiFailCount = 0;
    let gsiSuccessCount = 0;
    tileLayers.pale.on("tileload", () => {
      gsiSuccessCount += 1;
    });
    tileLayers.pale.on("tileerror", () => {
      gsiFailCount += 1;
      if (state.activeLayer === "pale" && gsiSuccessCount === 0 && gsiFailCount >= 4) {
        switchLayer("osm");
      }
    });

    tileLayers.pale.addTo(map);
    updateDarkableTilesClass();
  }

  function updateDarkableTilesClass() {
    const stage = document.getElementById("map-stage");
    if (!stage) return;
    const darkable = state.activeLayer === "pale" || state.activeLayer === "std" || state.activeLayer === "osm";
    stage.classList.toggle("is-darkable-tiles", darkable);
  }

  function switchLayer(layerKey) {
    if (!map || !tileLayers[layerKey]) return;
    Object.values(tileLayers).forEach((l) => {
      if (map.hasLayer(l)) map.removeLayer(l);
    });
    tileLayers[layerKey].addTo(map);
    state.activeLayer = layerKey;
    updateDarkableTilesClass();

    document.querySelectorAll("[data-layer]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.layer === layerKey);
    });
  }

  function fitJapanBounds(animate = true) {
    if (!map) return;
    const bounds = [
      [30.1, 129.6],
      [45.5, 145.6]
    ];
    if (animate) {
      map.flyToBounds(bounds, { padding: [26, 26], duration: 0.7 });
    } else {
      map.fitBounds(bounds, { padding: [26, 26] });
    }
  }

  function renderMarkers(filteredList) {
    if (!map) return;
    const list = filteredList || getFilteredMountains();

    if (markerGroup) {
      map.removeLayer(markerGroup);
    }
    markersById.clear();

    const canCluster = state.useCluster && typeof L.markerClusterGroup === "function";
    markerGroup = canCluster
      ? L.markerClusterGroup({
          maxClusterRadius: 42,
          spiderfyOnMaxZoom: true,
          showCoverageOnHover: false,
          iconCreateFunction(cluster) {
            return L.divIcon({
              html: `<div class="hyaku-cluster-inner">${cluster.getChildCount()}</div>`,
              className: "hyaku-cluster",
              iconSize: [38, 38]
            });
          }
        })
      : L.layerGroup();

    list.forEach((m) => {
      const marker = L.marker([m.lat, m.lng], {
        icon: createPeakIcon(m, state.selectedId === m.id),
        title: `#${m.id} ${m.name} (${m.elevation.toLocaleString("ja-JP")}m)`,
        zIndexOffset: state.selectedId === m.id ? 600 : Math.floor(m.elevation / 10)
      });

      const climbedTag = isClimbed(m.id) ? " ★登頂済" : "";
      marker.bindTooltip(
        `<strong>#${m.id} ${escapeHtml(m.name)}</strong> <span class="mono">${m.elevation.toLocaleString("ja-JP")}m</span>${climbedTag}<br><span style="opacity:.75;font-size:11px;">${escapeHtml(m.prefectures.join("・"))} / ${escapeHtml(m.range)}</span>`,
        {
          direction: "top",
          offset: [0, -18],
          className: "peak-tooltip"
        }
      );

      marker.on("click", () => {
        selectMountain(m.id, { panMap: true, scrollList: true });
      });

      markerGroup.addLayer(marker);
      markersById.set(m.id, marker);
    });

    markerGroup.addTo(map);
  }

  // =========================================================================
  // Sidebar List & Region Bar Rendering
  // =========================================================================
  function renderRegionBar() {
    const bar = document.getElementById("map-region-bar");
    if (!bar) return;

    bar.innerHTML = REGIONS.map((reg) => {
      const count = reg.id === "all" ? MOUNTAINS.length : MOUNTAINS.filter((m) => m.region === reg.id).length;
      const active = state.region === reg.id ? "is-active" : "";
      return `<button type="button" class="region-pill ${active}" data-region="${escapeHtml(reg.id)}">${escapeHtml(reg.short)} <span class="mono" style="opacity:.75">${count}</span></button>`;
    }).join("");

    bar.querySelectorAll(".region-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const regId = btn.dataset.region;
        state.region = regId;
        updateAll();
        const meta = REGIONS.find((r) => r.id === regId);
        if (meta && meta.bounds && map) {
          map.flyToBounds(meta.bounds, { padding: [36, 36], duration: 0.65 });
        }
      });
    });
  }

  function populatePrefectureSelect() {
    const select = document.getElementById("pref-select");
    if (!select) return;

    const counts = new Map();
    MOUNTAINS.forEach((m) => {
      m.prefectures.forEach((p) => {
        counts.set(p, (counts.get(p) || 0) + 1);
      });
    });

    // Standard North-to-South JIS prefecture order
    const prefOrder = [
      "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県",
      "茨城県", "栃木県", "群馬県", "埼玉県", "東京都", "神奈川県",
      "新潟県", "富山県", "石川県", "福井県", "山梨県", "長野県", "岐阜県", "静岡県",
      "三重県", "滋賀県", "奈良県", "鳥取県", "徳島県", "愛媛県",
      "熊本県", "大分県", "宮崎県", "鹿児島県"
    ];

    const opts = [`<option value="all">すべての都道府県 (${counts.size})</option>`];
    prefOrder.forEach((p) => {
      if (counts.has(p)) {
        opts.push(`<option value="${escapeHtml(p)}">${escapeHtml(p)} (${counts.get(p)}座)</option>`);
      }
    });
    select.innerHTML = opts.join("");
  }

  function renderSidebarList(filteredList) {
    const listEl = document.getElementById("mountain-list");
    const countEl = document.getElementById("visible-count");
    const sidebarClimbedEl = document.getElementById("sidebar-climbed-count");
    const resetBtn = document.getElementById("reset-filters-btn");

    if (countEl) countEl.textContent = String(filteredList.length);
    if (sidebarClimbedEl) {
      const visibleClimbed = filteredList.filter((m) => isClimbed(m.id)).length;
      sidebarClimbedEl.textContent = String(visibleClimbed);
    }
    if (resetBtn) resetBtn.hidden = !hasActiveFilters();
    if (!listEl) return;

    if (filteredList.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <p>条件に合う山が無い</p>
          <button type="button" class="btn btn-secondary btn-sm" id="empty-reset-btn">絞り込みをリセット</button>
        </div>
      `;
      const btn = document.getElementById("empty-reset-btn");
      if (btn) btn.addEventListener("click", resetFilters);
      return;
    }

    const basePt = getBasePoint();
    listEl.innerHTML = filteredList
      .map((m) => {
        const climbed = isClimbed(m.id);
        const selected = state.selectedId === m.id;
        const numStr = `#${String(m.id).padStart(3, "0")}`;
        const shortAlias = m.alias ? m.alias.replace(/（[^）]*）/g, "").split("・")[0].trim() : "";
        const aliasHtml = shortAlias ? `<span>· ${escapeHtml(shortAlias)}</span>` : "";
        const climbedBadge = climbed ? `<span class="m-card-climbed-badge">★ 登頂済</span>` : "";
        const alertDot = m.volcanoAlert ? `<span class="m-card-alert-dot" title="火山・入山規制注意"></span>` : "";

        return `
          <button
            type="button"
            class="m-card ${selected ? "is-selected" : ""}"
            role="listitem"
            data-id="${m.id}"
            id="m-card-${m.id}"
          >
            <span class="m-card-tier-bar" style="background:${getTierColor(m.elevation)};"></span>
            <span class="m-card-body">
              <span class="m-card-title-row">
                <span class="m-card-num">${numStr}</span>
                <span class="m-card-name">${escapeHtml(m.name)}</span>
                ${climbedBadge}
                ${alertDot}
              </span>
              <span class="m-card-meta">
                <span>${escapeHtml(m.prefectures.join("・"))}</span>
                <span>· ${escapeHtml(m.difficultyLabel)}</span>
                ${aliasHtml}
              </span>
            </span>
            <span class="m-card-right">
              <span class="m-card-elev">${m.elevation.toLocaleString("ja-JP")}m</span>
              <span class="m-card-dist" title="${escapeHtml(basePt.name)}からの直線距離">${m.distKm.toLocaleString("ja-JP")} km</span>
            </span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".m-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = Number(card.dataset.id);
        selectMountain(id, { panMap: true, scrollList: false });
      });
    });
  }

  // =========================================================================
  // Slide-Over Detail Sheet
  // =========================================================================
  function getNearestPeaks(mountain, count = 5) {
    return MOUNTAINS.filter((other) => other.id !== mountain.id)
      .map((other) => ({
        ...other,
        gapKm: Math.round(haversineKm(mountain.lat, mountain.lng, other.lat, other.lng) * 10) / 10
      }))
      .sort((a, b) => a.gapKm - b.gapKm)
      .slice(0, count);
  }

  function renderDetailSheet(m) {
    const sheet = document.getElementById("detail-sheet");
    const bookNumEl = document.getElementById("detail-book-num");
    const regTagEl = document.getElementById("detail-region-tag");
    const titleEl = document.getElementById("detail-title");
    const subEl = document.getElementById("detail-sub");
    const bodyEl = document.getElementById("detail-body");
    if (!sheet || !bodyEl) return;

    const regMeta = getRegionMeta(m.region);
    const basePt = getBasePoint();
    const distKm = Math.round(haversineKm(basePt.lat, basePt.lng, m.lat, m.lng));
    const climbed = isClimbed(m.id);
    const logEntry = state.climbedLog[String(m.id)] || { date: "", note: "" };
    const elevPct = Math.min(100, Math.round((m.elevation / 3776) * 100));
    const avgPct = Math.round((2276 / 3776) * 100);
    const nearest = getNearestPeaks(m, 5);

    if (bookNumEl) {
      bookNumEl.textContent = `百名山 #${String(m.id).padStart(3, "0")}`;
      bookNumEl.style.background = getTierHex(m.elevation);
    }
    if (regTagEl) regTagEl.textContent = `${regMeta.name} · ${m.prefectures.join("・")}`;
    if (titleEl) titleEl.textContent = m.name;
    if (subEl) {
      const parts = [m.kana, m.romaji];
      if (m.alias) parts.push(`別名：${m.alias}`);
      subEl.textContent = parts.join(" · ");
    }

    const alertMarkup = m.volcanoAlert
      ? `<div class="volcano-alert"><strong>⚠ 火山・登山規制に注意</strong>${escapeHtml(m.volcanoAlert)}</div>`
      : "";

    const summitNoteRow = m.summitNote
      ? `<dt>最高地点</dt><dd>${escapeHtml(m.summitNote)}</dd>`
      : "";

    const bookNameRow =
      m.bookName && m.bookName !== m.name
        ? `<dt>著書表記</dt><dd>『${escapeHtml(m.bookName)}』</dd>`
        : "";

    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${m.lat},${m.lng}`;
    const wikiUrl = `https://ja.wikipedia.org/wiki/${encodeURIComponent(m.wikiTitle)}`;

    bodyEl.innerHTML = `
      <div class="detail-stats-strip">
        <div class="detail-stat-box">
          <span class="detail-stat-label">標高</span>
          <span class="detail-stat-val">${m.elevation.toLocaleString("ja-JP")}m</span>
          <span class="detail-stat-sub">百名山 第${m.elevRank}位</span>
        </div>
        <div class="detail-stat-box">
          <span class="detail-stat-label">難易度目安</span>
          <span class="detail-stat-val" style="font-family:var(--font-sans);font-size:13.5px;">${escapeHtml(m.difficultyLabel)}</span>
          <span class="detail-stat-sub">${"★".repeat(m.difficulty)}${"☆".repeat(5 - m.difficulty)}</span>
        </div>
        <div class="detail-stat-box">
          <span class="detail-stat-label">${escapeHtml(basePt.name)}から</span>
          <span class="detail-stat-val">${distKm.toLocaleString("ja-JP")}km</span>
          <span class="detail-stat-sub">直線距離</span>
        </div>
      </div>

      <div class="elev-compare-box">
        <div class="elev-compare-head">
          <span>富士山 (3,776m) 比 <strong class="mono">${elevPct}%</strong></span>
          <span>縦線：百名山平均 2,276m</span>
        </div>
        <div class="elev-track">
          <div class="elev-fill" style="width:${elevPct}%;background:${getTierHex(m.elevation)};"></div>
          <div class="elev-avg-tick" style="left:${avgPct}%;" title="百名山平均標高 2,276m"></div>
        </div>
      </div>

      ${alertMarkup}

      <div class="climb-log-box">
        <button type="button" class="climb-toggle-btn ${climbed ? "is-climbed" : ""}" id="detail-climb-toggle">
          ${climbed ? "★ 登頂済み（クリックで解除）" : "☆ 登頂済みスタンプを押す"}
        </button>
        <div class="climb-note-fields" id="climb-note-fields" ${climbed ? "" : "hidden"}>
          <input type="date" id="detail-climb-date" class="climb-input" value="${escapeHtml(logEntry.date || "")}" aria-label="登頂日" />
          <input type="text" id="detail-climb-note" class="climb-input" value="${escapeHtml(logEntry.note || "")}" placeholder="一言山行メモ（天気・ルート等）" maxlength="80" aria-label="一言山行メモ" />
        </div>
      </div>

      <p class="detail-summary">${escapeHtml(m.summary)}</p>

      <div class="detail-tags">
        ${m.tags.map((t) => `<span class="detail-tag">${escapeHtml(t)}</span>`).join("")}
      </div>

      <dl class="detail-kv-list">
        <dt>山系</dt><dd>${escapeHtml(m.range)}</dd>
        <dt>都道府県</dt><dd>${escapeHtml(m.prefectures.join("・"))}</dd>
        ${summitNoteRow}
        ${bookNameRow}
        <dt>自然公園</dt><dd>${escapeHtml(m.park)}</dd>
        <dt>標準時間</dt><dd>${escapeHtml(m.courseTime)}</dd>
        <dt>好適期</dt><dd>${escapeHtml(m.bestSeason)}</dd>
        <dt>山頂座標</dt><dd class="mono">${m.lat.toFixed(5)}°N, ${m.lng.toFixed(5)}°E</dd>
      </dl>

      <div class="detail-actions">
        <a href="${escapeHtml(m.gsiUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">地理院地図で開く ↗</a>
        <a href="${escapeHtml(googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Googleマップ ↗</a>
        <a href="${escapeHtml(wikiUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Wikipedia ↗</a>
        <button type="button" class="btn btn-secondary btn-sm" id="detail-share-btn">この山のURLをコピー</button>
      </div>

      <div class="nearby-peaks-section">
        <h3 class="nearby-title">近隣の日本百名山（直線距離）</h3>
        <div class="nearby-list">
          ${nearest
            .map(
              (n) => `
              <button type="button" class="nearby-item" data-jump-id="${n.id}">
                <span><strong>#${n.id} ${escapeHtml(n.name)}</strong> <span class="mono" style="opacity:.7">${n.elevation.toLocaleString("ja-JP")}m</span></span>
                <span class="mono" style="color:var(--accent);font-weight:700;">${n.gapKm} km →</span>
              </button>
            `
            )
            .join("")}
        </div>
      </div>
    `;

    // Bind detail events
    const climbBtn = document.getElementById("detail-climb-toggle");
    if (climbBtn) {
      climbBtn.addEventListener("click", () => toggleClimbed(m.id));
    }

    const dateInput = document.getElementById("detail-climb-date");
    const noteInput = document.getElementById("detail-climb-note");
    const saveNote = () => {
      if (!state.climbedLog[String(m.id)]) return;
      state.climbedLog[String(m.id)] = {
        date: dateInput ? dateInput.value : "",
        note: noteInput ? noteInput.value.trim() : ""
      };
      saveClimbedLog();
    };
    if (dateInput) dateInput.addEventListener("change", saveNote);
    if (noteInput) noteInput.addEventListener("input", saveNote);

    const shareBtn = document.getElementById("detail-share-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        const shareUrl = `${window.location.origin}${window.location.pathname}#m=${m.id}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => {
            showToast(`${m.name} のリンクをコピーした`);
          });
        } else {
          showToast(shareUrl);
        }
      });
    }

    bodyEl.querySelectorAll("[data-jump-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = Number(btn.dataset.jumpId);
        selectMountain(nextId, { panMap: true, scrollList: true });
      });
    });

    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
  }

  function closeDetailSheet() {
    const sheet = document.getElementById("detail-sheet");
    if (sheet) {
      sheet.classList.remove("is-open");
      sheet.setAttribute("aria-hidden", "true");
    }
    state.selectedId = null;
    updateAll();
  }

  function selectMountain(id, options = {}) {
    const m = MOUNTAINS.find((item) => item.id === id);
    if (!m) return;

    state.selectedId = id;
    if (history.replaceState) {
      history.replaceState(null, "", `#m=${id}`);
    }

    // If mountain is currently filtered out, clear filters so marker is visible
    const visible = getFilteredMountains();
    if (!visible.some((item) => item.id === id)) {
      state.query = "";
      state.region = "all";
      state.pref = "all";
      state.elevBand = "all";
      state.quickTag = "all";
      syncFilterControlsUI();
    }

    updateAll();
    renderDetailSheet(m);

    if (options.panMap !== false && map) {
      const targetZoom = Math.max(map.getZoom(), 10);
      map.flyTo([m.lat, m.lng], targetZoom, { duration: 0.7 });
    }

    if (options.scrollToMap) {
      const mapEl = document.getElementById("map-section");
      if (mapEl) mapEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (options.scrollList) {
      const card = document.getElementById(`m-card-${id}`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  // =========================================================================
  // Climbed Log Management & Stampbook
  // =========================================================================
  function toggleClimbed(id) {
    const key = String(id);
    const m = MOUNTAINS.find((item) => item.id === id);
    if (state.climbedLog[key]) {
      delete state.climbedLog[key];
      showToast(`${m ? m.name : ""} の登頂記録を解除した`);
    } else {
      const today = new Date().toISOString().slice(0, 10);
      state.climbedLog[key] = { date: today, note: "" };
      showToast(`★ ${m ? m.name : ""} を登頂済みに記録した`);
    }
    saveClimbedLog();
    updateAll();
    if (state.selectedId === id && m) {
      renderDetailSheet(m);
    }
  }

  function getClimbRankTitle(count) {
    if (count >= 100) return "日本百名山 完登マスター";
    if (count >= 70) return "雲上のアルピニスト";
    if (count >= 40) return "稜線の縦走者";
    if (count >= 15) return "森林限界の旅人";
    if (count >= 5) return "百名山チャレンジャー";
    if (count >= 1) return "第一歩の登山者";
    return "山麓の旅人";
  }

  function renderStampbook() {
    const climbedCount = getClimbedCount();
    const climbedMountains = MOUNTAINS.filter((m) => isClimbed(m.id));
    const elevSum = climbedMountains.reduce((acc, m) => acc + m.elevation, 0);
    const threeKCount = climbedMountains.filter((m) => m.elevation >= 3000).length;

    const headerPill = document.getElementById("header-climbed-count");
    if (headerPill) headerPill.textContent = `${climbedCount}/100`;

    const totalNum = document.getElementById("stamp-total-num");
    if (totalNum) totalNum.textContent = String(climbedCount);

    const rankBadge = document.getElementById("stamp-rank-badge");
    if (rankBadge) rankBadge.textContent = getClimbRankTitle(climbedCount);

    const fill = document.getElementById("stamp-progress-fill");
    if (fill) fill.style.width = `${climbedCount}%`;

    const pctEl = document.getElementById("stamp-pct");
    if (pctEl) pctEl.textContent = `${climbedCount}%`;

    const elevSumEl = document.getElementById("stamp-elev-sum");
    if (elevSumEl) elevSumEl.textContent = `${elevSum.toLocaleString("ja-JP")} m`;

    const threeKEl = document.getElementById("stamp-3k-count");
    if (threeKEl) threeKEl.textContent = `${threeKCount} / 13`;

    // Regional bars
    const regBarsEl = document.getElementById("region-bars-grid");
    if (regBarsEl) {
      const regionalItems = REGIONS.filter((r) => r.id !== "all");
      regBarsEl.innerHTML = regionalItems
        .map((reg) => {
          const allInReg = MOUNTAINS.filter((m) => m.region === reg.id);
          const doneInReg = allInReg.filter((m) => isClimbed(m.id)).length;
          const pct = allInReg.length ? Math.round((doneInReg / allInReg.length) * 100) : 0;
          return `
            <button type="button" class="reg-prog-item" data-jump-region="${escapeHtml(reg.id)}">
              <div class="reg-prog-head">
                <span>${escapeHtml(reg.short)}</span>
                <span class="mono">${doneInReg}/${allInReg.length}</span>
              </div>
              <div class="reg-prog-track">
                <div class="reg-prog-fill" style="width:${pct}%;"></div>
              </div>
            </button>
          `;
        })
        .join("");

      regBarsEl.querySelectorAll("[data-jump-region]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const regId = btn.dataset.jumpRegion;
          state.region = regId;
          syncFilterControlsUI();
          updateAll();
          const mapEl = document.getElementById("map-section");
          if (mapEl) mapEl.scrollIntoView({ behavior: "smooth" });
          const meta = REGIONS.find((r) => r.id === regId);
          if (meta && meta.bounds && map) {
            map.flyToBounds(meta.bounds, { padding: [36, 36], duration: 0.65 });
          }
        });
      });
    }

    // 100 Stamp Grid
    const gridEl = document.getElementById("stamp-grid");
    if (gridEl) {
      gridEl.innerHTML = MOUNTAINS.map((m) => {
        const climbed = isClimbed(m.id);
        return `
          <button
            type="button"
            class="stamp-cell ${climbed ? "is-climbed" : ""}"
            data-stamp-id="${m.id}"
            title="#${m.id} ${escapeHtml(m.name)} (${m.elevation}m) — クリックで地図表示"
          >
            <span class="stamp-cell-top">
              <span>#${String(m.id).padStart(3, "0")}</span>
              <span>${climbed ? "★" : "○"}</span>
            </span>
            <span class="stamp-cell-name">${escapeHtml(m.name)}</span>
            <span class="stamp-cell-elev">${m.elevation.toLocaleString("ja-JP")}m</span>
          </button>
        `;
      }).join("");

      gridEl.querySelectorAll("[data-stamp-id]").forEach((cell) => {
        cell.addEventListener("click", () => {
          const id = Number(cell.dataset.stampId);
          selectMountain(id, { panMap: true, scrollToMap: true, scrollList: true });
        });
      });
    }
  }

  // =========================================================================
  // Elevation Skyline Chart
  // =========================================================================
  function renderSkyline() {
    const barsEl = document.getElementById("skyline-bars");
    const readoutEl = document.getElementById("skyline-hover-readout");
    if (!barsEl) return;

    const sorted = [...MOUNTAINS].sort((a, b) => {
      if (state.skylineSort === "elev-desc") return b.elevation - a.elevation || a.id - b.id;
      if (state.skylineSort === "north") return b.lat - a.lat || a.id - b.id;
      return a.id - b.id;
    });

    barsEl.innerHTML = sorted
      .map((m) => {
        const hPct = Math.max(8, (m.elevation / 3900) * 100);
        const climbedClass = isClimbed(m.id) ? "is-climbed" : "";
        return `
          <button
            type="button"
            class="skyline-bar-btn ${climbedClass}"
            role="listitem"
            data-sky-id="${m.id}"
            aria-label="#${m.id} ${escapeHtml(m.name)} ${m.elevation}メートル"
          >
            <span class="skyline-bar-fill" style="height:${hPct.toFixed(1)}%;background:${getTierColor(m.elevation)};"></span>
          </button>
        `;
      })
      .join("");

    barsEl.querySelectorAll("[data-sky-id]").forEach((btn) => {
      const id = Number(btn.dataset.skyId);
      const m = MOUNTAINS.find((item) => item.id === id);
      if (!m) return;

      const showInfo = () => {
        if (!readoutEl) return;
        const climbedStr = isClimbed(m.id) ? " · ★登頂済" : "";
        readoutEl.innerHTML = `
          <strong>#${String(m.id).padStart(3, "0")} ${escapeHtml(m.name)}</strong>
          （${escapeHtml(m.prefectures.join("・"))} / ${escapeHtml(m.range)}）
          — <strong class="mono">${m.elevation.toLocaleString("ja-JP")} m</strong>（第${m.elevRank}位）${climbedStr}
        `;
      };

      btn.addEventListener("mouseenter", showInfo);
      btn.addEventListener("focus", showInfo);
      btn.addEventListener("click", () => {
        selectMountain(id, { panMap: true, scrollToMap: true, scrollList: true });
      });
    });
  }

  // =========================================================================
  // Interactive Quiz
  // =========================================================================
  function renderQuiz() {
    const card = document.getElementById("quiz-card");
    if (!card || QUIZ_ITEMS.length === 0) return;

    if (state.quizIndex >= QUIZ_ITEMS.length) {
      const ratio = state.quizScore / QUIZ_ITEMS.length;
      const verdict =
        ratio === 1
          ? "全問正解。百名山マスター"
          : ratio >= 0.7
            ? "高得点。山の知識は十分"
            : "地図で各山の解説を読むと復習できる";

      card.innerHTML = `
        <div class="quiz-top">
          <span>QUIZ COMPLETE</span>
          <span>SCORE ${state.quizScore} / ${QUIZ_ITEMS.length}</span>
        </div>
        <h3 class="quiz-question">あなたの成績：${state.quizScore} / ${QUIZ_ITEMS.length} 問正解</h3>
        <p style="margin:0 0 18px;color:var(--ink-secondary);">${verdict}</p>
        <button type="button" class="btn btn-primary" id="quiz-restart-btn">もう一度挑戦する</button>
      `;

      const restart = document.getElementById("quiz-restart-btn");
      if (restart) {
        restart.addEventListener("click", () => {
          state.quizIndex = 0;
          state.quizScore = 0;
          state.quizAnswered = false;
          state.quizChosen = null;
          renderQuiz();
        });
      }
      return;
    }

    const item = QUIZ_ITEMS[state.quizIndex];
    const mRef = MOUNTAINS.find((m) => m.id === item.mountainId);

    const optionsHtml = item.options
      .map((opt, idx) => {
        let cls = "";
        if (state.quizAnswered) {
          if (idx === item.answer) cls = "is-correct";
          else if (idx === state.quizChosen) cls = "is-wrong";
        }
        return `
          <button
            type="button"
            class="quiz-opt-btn ${cls}"
            data-opt-idx="${idx}"
            ${state.quizAnswered ? "disabled" : ""}
          >
            ${escapeHtml(opt)}
          </button>
        `;
      })
      .join("");

    const feedbackHtml = state.quizAnswered
      ? `
        <div class="quiz-feedback">
          <strong>${state.quizChosen === item.answer ? "◎ 正解！" : "× 惜しい！"}</strong>
          ${escapeHtml(item.explain)}
          <div class="quiz-feedback-actions">
            ${
              mRef
                ? `<button type="button" class="btn btn-secondary btn-sm" id="quiz-jump-map-btn">地図で「${escapeHtml(mRef.name)}」を見る</button>`
                : ""
            }
            <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">
              ${state.quizIndex + 1 < QUIZ_ITEMS.length ? "次の問題へ →" : "結果を見る →"}
            </button>
          </div>
        </div>
      `
      : "";

    card.innerHTML = `
      <div class="quiz-top">
        <span>QUESTION ${state.quizIndex + 1} / ${QUIZ_ITEMS.length}</span>
        <span>現在の正解数：${state.quizScore}</span>
      </div>
      <h3 class="quiz-question">${escapeHtml(item.q)}</h3>
      <div class="quiz-options">${optionsHtml}</div>
      ${feedbackHtml}
    `;

    card.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quizAnswered) return;
        const chosen = Number(btn.dataset.optIdx);
        state.quizAnswered = true;
        state.quizChosen = chosen;
        if (chosen === item.answer) state.quizScore += 1;
        renderQuiz();
      });
    });

    const nextBtn = document.getElementById("quiz-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.quizIndex += 1;
        state.quizAnswered = false;
        state.quizChosen = null;
        renderQuiz();
      });
    }

    const jumpBtn = document.getElementById("quiz-jump-map-btn");
    if (jumpBtn && mRef) {
      jumpBtn.addEventListener("click", () => {
        selectMountain(mRef.id, { panMap: true, scrollToMap: true, scrollList: true });
      });
    }
  }

  // =========================================================================
  // Sync Controls & Master Update
  // =========================================================================
  function syncFilterControlsUI() {
    const searchInput = document.getElementById("search-input");
    const clearBtn = document.getElementById("search-clear-btn");
    const prefSel = document.getElementById("pref-select");
    const elevSel = document.getElementById("elev-select");
    const sortSel = document.getElementById("sort-select");

    if (searchInput) searchInput.value = state.query;
    if (clearBtn) clearBtn.hidden = state.query.trim() === "";
    if (prefSel) prefSel.value = state.pref;
    if (elevSel) elevSel.value = state.elevBand;
    if (sortSel) sortSel.value = state.sortBy;

    document.querySelectorAll("#quick-chips .chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.tag === state.quickTag);
    });
  }

  function resetFilters() {
    state.query = "";
    state.region = "all";
    state.pref = "all";
    state.elevBand = "all";
    state.quickTag = "all";
    syncFilterControlsUI();
    updateAll();
    fitJapanBounds(true);
  }

  function updateAll() {
    const filtered = getFilteredMountains();
    renderRegionBar();
    renderSidebarList(filtered);
    renderMarkers(filtered);
    renderStampbook();
    renderSkyline();
  }

  // =========================================================================
  // GPS Geolocation
  // =========================================================================
  function locateUser() {
    if (!navigator.geolocation) {
      showToast("このブラウザでは位置情報（GPS）を使えない");
      return;
    }

    const btn = document.getElementById("locate-me-btn");
    if (btn) btn.classList.add("is-active");
    showToast("現在地を取得中…");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        state.userPos = { lat, lng };

        const citySelect = document.getElementById("base-city-select");
        if (citySelect) {
          let gpsOpt = citySelect.querySelector('option[value="gps"]');
          if (!gpsOpt) {
            gpsOpt = document.createElement("option");
            gpsOpt.value = "gps";
            gpsOpt.textContent = "基準：現在地 (GPS)";
            citySelect.insertBefore(gpsOpt, citySelect.firstChild);
          }
          citySelect.value = "gps";
        }

        state.baseCity = "gps";
        state.sortBy = "dist";
        syncFilterControlsUI();

        if (map) {
          if (userLocationMarker) map.removeLayer(userLocationMarker);
          userLocationMarker = L.circleMarker([lat, lng], {
            radius: 7,
            fillColor: "#1f6a4a",
            color: "#ffffff",
            weight: 2.5,
            fillOpacity: 1
          })
            .addTo(map)
            .bindTooltip("現在地", { direction: "top" });
          map.flyTo([lat, lng], 8, { duration: 0.8 });
        }

        updateAll();
        showToast("現在地から近い順に表示");
      },
      () => {
        if (btn) btn.classList.remove("is-active");
        showToast("位置情報の取得が許可されなかった（主要都市から選べる）");
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  }

  // =========================================================================
  // Event Binding & Boot
  // =========================================================================
  function bindEvents() {
    // Search
    const searchInput = document.getElementById("search-input");
    const clearBtn = document.getElementById("search-clear-btn");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        if (clearBtn) clearBtn.hidden = state.query.trim() === "";
        updateAll();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.query = "";
        syncFilterControlsUI();
        updateAll();
        if (searchInput) searchInput.focus();
      });
    }

    // Quick chips
    document.querySelectorAll("#quick-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.quickTag = chip.dataset.tag;
        syncFilterControlsUI();
        updateAll();
      });
    });

    // Selects
    const prefSel = document.getElementById("pref-select");
    if (prefSel) {
      prefSel.addEventListener("change", () => {
        state.pref = prefSel.value;
        updateAll();
        const filtered = getFilteredMountains();
        if (filtered.length > 0 && map) {
          const bounds = L.latLngBounds(filtered.map((m) => [m.lat, m.lng]));
          map.flyToBounds(bounds, { padding: [46, 46], maxZoom: 10, duration: 0.65 });
        }
      });
    }

    const elevSel = document.getElementById("elev-select");
    if (elevSel) {
      elevSel.addEventListener("change", () => {
        state.elevBand = elevSel.value;
        updateAll();
      });
    }

    const sortSel = document.getElementById("sort-select");
    if (sortSel) {
      sortSel.addEventListener("change", () => {
        state.sortBy = sortSel.value;
        updateAll();
      });
    }

    const citySel = document.getElementById("base-city-select");
    if (citySel) {
      citySel.addEventListener("change", () => {
        state.baseCity = citySel.value;
        updateAll();
        if (state.selectedId) {
          const m = MOUNTAINS.find((item) => item.id === state.selectedId);
          if (m) renderDetailSheet(m);
        }
      });
    }

    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    // Map layer & display buttons
    document.querySelectorAll("[data-layer]").forEach((btn) => {
      btn.addEventListener("click", () => switchLayer(btn.dataset.layer));
    });

    const labelsBtn = document.getElementById("toggle-labels-btn");
    if (labelsBtn) {
      labelsBtn.addEventListener("click", () => {
        state.showLabels = !state.showLabels;
        labelsBtn.classList.toggle("is-active", state.showLabels);
        labelsBtn.setAttribute("aria-pressed", String(state.showLabels));
        renderMarkers();
      });
    }

    const clusterBtn = document.getElementById("toggle-cluster-btn");
    if (clusterBtn) {
      clusterBtn.addEventListener("click", () => {
        state.useCluster = !state.useCluster;
        clusterBtn.classList.toggle("is-active", state.useCluster);
        clusterBtn.setAttribute("aria-pressed", String(state.useCluster));
        renderMarkers();
      });
    }

    const fitBtn = document.getElementById("fit-japan-btn");
    if (fitBtn) {
      fitBtn.addEventListener("click", () => {
        state.region = "all";
        updateAll();
        fitJapanBounds(true);
      });
    }

    // Detail close & Escape key
    const closeBtn = document.getElementById("detail-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeDetailSheet);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.selectedId !== null) {
        closeDetailSheet();
      }
    });

    // GPS
    const locateBtn = document.getElementById("locate-me-btn");
    if (locateBtn) locateBtn.addEventListener("click", locateUser);

    // Mobile drawer
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Skyline sort tabs
    document.querySelectorAll("[data-skyline-sort]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.skylineSort = btn.dataset.skylineSort;
        document.querySelectorAll("[data-skyline-sort]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderSkyline();
      });
    });

    // Curated presets
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.dataset.preset;
        state.query = "";
        state.region = "all";
        state.pref = "all";
        state.elevBand = "all";

        if (preset === "beginner") {
          state.quickTag = "初心者向け";
          state.sortBy = "elev-asc";
        } else if (preset === "3000m") {
          state.quickTag = "3000m峰";
          state.sortBy = "elev-desc";
        } else if (preset === "fuji") {
          state.quickTag = "独立峰";
          state.sortBy = "north";
        } else if (preset === "ropeway") {
          state.quickTag = "ロープウェイ有";
          state.sortBy = "elev-desc";
        }

        syncFilterControlsUI();
        updateAll();

        const mapEl = document.getElementById("map-section");
        if (mapEl) mapEl.scrollIntoView({ behavior: "smooth" });
        const filtered = getFilteredMountains();
        if (filtered.length > 0 && map) {
          const bounds = L.latLngBounds(filtered.map((m) => [m.lat, m.lng]));
          map.flyToBounds(bounds, { padding: [40, 40], duration: 0.7 });
        }
        showToast(`${filtered.length}座を表示`);
      });
    });

    // Stampbook JSON Export / Import / Reset
    const exportBtn = document.getElementById("export-log-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const payload = {
          app: "hyakumeizan-map",
          exportedAt: new Date().toISOString(),
          climbedCount: getClimbedCount(),
          climbedLog: state.climbedLog
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `hyakumeizan-log-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("登頂記録をJSONファイルに保存した");
      });
    }

    const importInput = document.getElementById("import-log-input");
    if (importInput) {
      importInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ""));
            const incoming = parsed.climbedLog && typeof parsed.climbedLog === "object" ? parsed.climbedLog : parsed;
            if (!incoming || typeof incoming !== "object") throw new Error("Invalid JSON");
            const next = {};
            Object.keys(incoming).forEach((k) => {
              const idNum = Number(k);
              if (Number.isInteger(idNum) && idNum >= 1 && idNum <= 100) {
                const entry = incoming[k];
                next[String(idNum)] = {
                  date: typeof entry?.date === "string" ? entry.date : "",
                  note: typeof entry?.note === "string" ? entry.note.slice(0, 80) : ""
                };
              }
            });
            state.climbedLog = next;
            saveClimbedLog();
            updateAll();
            showToast(`${Object.keys(next).length}座の登頂記録を復元した`);
          } catch (_) {
            showToast("JSONファイルを読み込めなかった");
          }
          importInput.value = "";
        };
        reader.readAsText(file);
      });
    }

    const clearLogBtn = document.getElementById("clear-log-btn");
    if (clearLogBtn) {
      clearLogBtn.addEventListener("click", () => {
        if (getClimbedCount() === 0) {
          showToast("登頂記録はまだ無い");
          return;
        }
        if (window.confirm("すべての登頂スタンプと山行メモをリセットしますか？")) {
          state.climbedLog = {};
          saveClimbedLog();
          updateAll();
          if (state.selectedId) {
            const m = MOUNTAINS.find((item) => item.id === state.selectedId);
            if (m) renderDetailSheet(m);
          }
          showToast("登頂記録をリセットした");
        }
      });
    }
  }

  function handleInitialHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#m=(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      if (id >= 1 && id <= 100) {
        setTimeout(() => {
          selectMountain(id, { panMap: true, scrollList: true });
        }, 280);
      }
    }
  }

  function initExplainerVideo() {
    const video = document.getElementById("explainer-video");
    const chapterWrap = document.getElementById("video-chapters");
    if (!video || !chapterWrap) return;

    const buttons = Array.from(chapterWrap.querySelectorAll("[data-seek]"));
    if (buttons.length === 0) return;

    const setActiveButton = (activeBtn) => {
      buttons.forEach((btn) => btn.classList.toggle("is-active", btn === activeBtn));
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetTime = Number(btn.dataset.seek);
        if (!Number.isFinite(targetTime)) return;
        const seekAndPlay = () => {
          video.currentTime = targetTime;
          setActiveButton(btn);
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
          }
        };
        if (video.readyState >= 1) {
          seekAndPlay();
        } else {
          video.addEventListener("loadedmetadata", seekAndPlay, { once: true });
          video.load();
        }
      });
    });

    video.addEventListener("timeupdate", () => {
      const now = video.currentTime;
      let current = buttons[0];
      for (const btn of buttons) {
        const ts = Number(btn.dataset.seek);
        if (Number.isFinite(ts) && now >= ts - 0.15) {
          current = btn;
        }
      }
      setActiveButton(current);
    });
  }

  function boot() {
    loadClimbedLog();
    initTheme();
    populatePrefectureSelect();
    initMap();
    bindEvents();
    updateAll();
    renderQuiz();
    initExplainerVideo();
    handleInitialHash();

    if (typeof window.initHyakumeizanVisitorCounter === "function") {
      window.initHyakumeizanVisitorCounter();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
