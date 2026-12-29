(() => {
  "use strict";

  const SIZES = {
    story: { width: 1080, height: 1920, label: "1080 × 1920 px" },
    square: { width: 1080, height: 1080, label: "1080 × 1080 px" },
    a4: { width: 1240, height: 1754, label: "1240 × 1754 px" },
  };

  const FIXED = {
    bgSrc: "assets/templates/tmpnotice_img.jpg",
    logoSrc: "assets/Logo_temple_trans.png",
    heroSrc: "assets/Temple_sideview.jpg",
    invocation: "ഓം ശരവണ ഭവ:",
    templeName: "ഇറമ്പമൺ ശ്രീ സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രം",
    templeLocation: "ചെന്നിത്തല",
    footerText: "",
    creditText: "Designed by Trinity Webworks • For inquiries: trinitywebworks.dev@gmail.com",
    socialQrHeading: "ക്ഷേത്ര വിശേഷങ്ങൾക്കും അറിയിപ്പുകൾക്കുമായി ഞങ്ങളോടൊപ്പം ചേരൂ",
    socialQrs: [
      { src: "assets/qr_wp.png", label: "വാട്സ്ആപ്പ്" },
      { src: "assets/qr_fb.png", label: "ഫേസ്ബുക്ക്" },
      { src: "assets/qr_insta.png", label: "ഇൻസ്റ്റാഗ്രാം" },
    ],
    font: "Noto Sans Malayalam",
    accent: "#6b1109",
    accentSoft: "#4a1408",
    textPrimary: "#1a0802",
    textMuted: "#2e1207",
  };

  const MALAYALAM_MONTHS = [
    "മേടം", "ഇടവം", "മിഥുനം", "കർക്കടകം", "ചിങ്ങം", "കന്നി",
    "തുലാം", "വൃശ്ചികം", "ധനു", "മകരം", "കുംഭം", "മീനം",
  ];

  const NAKSHATRAS = [
    "അശ്വതി", "ഭരണി", "കാർത്തിക", "രോഹിണി", "മകയിരം", "തിരുവാതിര",
    "പുണർതം", "പൂയം", "ആയില്യം", "മകം", "പൂരം", "ഉത്രം",
    "അത്തം", "ചിത്തിര", "ചോതി", "വിശാഖം", "അനിഴം", "തൃക്കേട്ട",
    "മൂലം", "പൂരാടം", "ഉത്രാടം", "തിരുവോണം", "അവിട്ടം", "ചതയം",
    "പൂരുരുട്ടാതി", "ഉത്രട്ടാതി", "രേവതി",
  ];

  const today = new Date().toISOString().slice(0, 10);

  const PROGRAMS = [
    {
      id: "prog-1",
      label: "പരിപാടി 1 — ഭഗവതി സേവ",
      title: "ഭഗവതി സേവ",
      subtitle: "വിശേഷാൽ പൂജയും ദീപാരാധനയും • ഏവർക്കും സ്വാഗതം",
      eventDate: today,
      eventTime: "വൈകുന്നേരം 5:30 – 8:30",
      scheduleHeading: "പ്രോഗ്രാം വിവരങ്ങൾ",
      schedule: [
        { time: "5:30 PM", name: "നടതുറക്കൽ & നിർമ്മാല്യം" },
        { time: "6:30 PM", name: "ദീപാരാധന & ഭഗവതി സേവ" },
        { time: "8:00 PM", name: "അത്താഴപൂജ & പ്രസാദവിതരണം" },
      ],
    },
    {
      id: "prog-2",
      label: "പരിപാടി 2 — കുമാര ഷഷ്ഠി",
      title: "കുമാര ഷഷ്ഠി",
      subtitle: "അഭിഷേകം, അർച്ചന & വിശേഷാൽ വഴിപാടുകൾ",
      eventDate: today,
      eventTime: "രാവിലെ 6:00 – രാത്രി 8:00",
      scheduleHeading: "പൂജാസമയം",
      schedule: [
        { time: "6:00 AM", name: "ഗണപതിഹോമം & ഉഷഃപൂജ" },
        { time: "8:30 AM", name: "ഷഷ്ഠി അഭിഷേകം" },
        { time: "6:30 PM", name: "ദീപാരാധന & പുഷ്പാഭിഷേകം" },
      ],
    },
    {
      id: "prog-3",
      label: "പരിപാടി 3 — മണ്ഡലച്ചിറപ്പ് മഹോത്സവം",
      title: "മണ്ഡലച്ചിറപ്പ് മഹോത്സവം",
      subtitle: "ചിറപ്പ് വഴിപാട് • ₹600",
      eventDate: today,
      eventTime: "രാവിലെ 5:30 – രാത്രി 9:00",
      scheduleHeading: "പരിപാടികൾ",
      schedule: [
        { time: "5:30 AM", name: "നിർമ്മാല്യ ദർശനം & അഭിഷേകം" },
        { time: "6:30 PM", name: "ചുറ്റുവിളക്ക് & ദീപാരാധന" },
        { time: "7:30 PM", name: "പ്രസാദ വിതരണം" },
      ],
    },
    {
      id: "prog-4",
      label: "പരിപാടി 4 — തൈപ്പൂയ മഹോത്സവം",
      title: "തൈപ്പൂയ മഹോത്സവം",
      subtitle: "കാവടിയാട്ടം, അന്നദാനം & കലാപരിപാടികൾ",
      eventDate: today,
      eventTime: "രാവിലെ 5:30 – രാത്രി 9:30",
      scheduleHeading: "ഉത്സവ പരിപാടികൾ",
      schedule: [
        { time: "5:30 AM", name: "നിർമ്മാല്യ ദർശനം & ഗണപതിഹോമം" },
        { time: "12:30 PM", name: "മഹാ അന്നദാനം" },
        { time: "6:30 PM", name: "പുഷ്പാഭിഷേകം & ദീപാരാധന" },
      ],
    },
  ];

  const USER_STORAGE_KEY = "temple_poster_user_v1";

  function createDefaultUserState() {
    return {
      posterSize: "story",
      selectedProgramId: PROGRAMS[0].id,
      title: PROGRAMS[0].title,
      showSubtitle: false,
      subtitle: PROGRAMS[0].subtitle,
      eventDate: PROGRAMS[0].eventDate,
      eventTime: PROGRAMS[0].eventTime,
      showMalayalamDate: true,
      malayalamDate: "",
      showSchedule: false,
      scheduleHeading: PROGRAMS[0].scheduleHeading,
      schedule: PROGRAMS[0].schedule.map((s) => ({ ...s })),
      enableDragMode: false,
      offsets: {},
      groups: [],
      lockedKeys: [],
      itemSizes: {},
      itemColors: {},
      logoZoom: 100,
      heroZoom: 105,
      heroCropX: 0,
      heroCropY: 0,
    };
  }

  function loadUserState() {
    const def = createDefaultUserState();
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      if (raw) return { ...def, ...JSON.parse(raw) };
    } catch (_) {
      // Ignore storage errors
    }
    return def;
  }

  function saveUserState() {
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors
    }
  }

  let state = loadUserState();

  const imageCache = new Map();
  let hitBoxes = [];
  let selectedKeys = [];
  let isExporting = false;
  let dragState = null;
  const canvas = document.getElementById("posterCanvas");
  const ctx = canvas.getContext("2d");

  const els = {
    dimensionsBadge: document.getElementById("dimensionsBadge"),
    programSelect: document.getElementById("programSelect"),
    programTitle: document.getElementById("programTitle"),
    showSubtitle: document.getElementById("showSubtitle"),
    programSubtitle: document.getElementById("programSubtitle"),
    eventDate: document.getElementById("eventDate"),
    eventTime: document.getElementById("eventTime"),
    showMalayalamDate: document.getElementById("showMalayalamDate"),
    malayalamDate: document.getElementById("malayalamDate"),
    mlYear: document.getElementById("mlYear"),
    mlMonth: document.getElementById("mlMonth"),
    mlDay: document.getElementById("mlDay"),
    mlStar: document.getElementById("mlStar"),
    posterSize: document.getElementById("posterSize"),
    showSchedule: document.getElementById("showSchedule"),
    scheduleHeading: document.getElementById("scheduleHeading"),
    scheduleList: document.getElementById("scheduleList"),
    btnAddSchedule: document.getElementById("btnAddSchedule"),
    btnReset: document.getElementById("btnReset"),
    btnDownloadPng: document.getElementById("btnDownloadPng"),
    btnDownloadJpg: document.getElementById("btnDownloadJpg"),
    enableDragMode: document.getElementById("enableDragMode"),
    dragStatusHint: document.getElementById("dragStatusHint"),
    btnGroupSelected: document.getElementById("btnGroupSelected"),
    btnUngroupSelected: document.getElementById("btnUngroupSelected"),
    btnLockSelected: document.getElementById("btnLockSelected"),
    btnResetPositions: document.getElementById("btnResetPositions"),
    selectedInspector: document.getElementById("selectedInspector"),
  };

  function getImage(src) {
    if (!src) return null;
    if (imageCache.has(src)) {
      const entry = imageCache.get(src);
      return entry.loaded ? entry.img : null;
    }
    const img = new Image();
    const entry = { img, loaded: false };
    imageCache.set(src, entry);
    img.onload = () => {
      entry.loaded = true;
      renderPoster();
    };
    img.src = src;
    return null;
  }

  function toJulianDay(year, month, day) {
    let y = year;
    let m = month;
    if (m <= 2) {
      y -= 1;
      m += 12;
    }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + 0.0208 - 1524.5 + B;
  }

  function siderealPositions(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const rad = Math.PI / 180;
    const norm = (deg) => ((deg % 360) + 360) % 360;
    const L0 = norm(280.46646 + 36000.76983 * T);
    const M = norm(357.52911 + 35999.05029 * T);
    const sunTrop = norm(L0 + 1.914602 * Math.sin(M * rad) + 0.019993 * Math.sin(2 * M * rad));
    const Lm = norm(218.3164477 + 481267.88123421 * T);
    const Mm = norm(134.9633964 + 477198.8675055 * T);
    const D = norm(297.8501921 + 445267.1114034 * T);
    const moonTrop = norm(
      Lm + 6.288774 * Math.sin(Mm * rad) + 1.274027 * Math.sin((2 * D - Mm) * rad)
      + 0.658314 * Math.sin(2 * D * rad) + 0.213618 * Math.sin(2 * Mm * rad) - 0.185116 * Math.sin(M * rad)
    );
    const ayanamsa = 23.8547 + 0.013968 * ((jd - 2451545.0) / 365.25);
    return { sun: norm(sunTrop - ayanamsa), moon: norm(moonTrop - ayanamsa) };
  }

  function computeMalayalamParts(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
    const [year, month, day] = isoDate.split("-").map(Number);
    const jd = toJulianDay(year, month, day);
    const pos = siderealPositions(jd);
    const rashi = Math.floor(pos.sun / 30);
    let mlDay = 1;
    for (let i = 1; i <= 32; i += 1) {
      if (Math.floor(siderealPositions(jd - i).sun / 30) === rashi) mlDay += 1;
      else break;
    }
    const kollamYear = month >= 8 && rashi >= 4 ? year - 824 : year - 825;
    return {
      kollamYear,
      mlMonth: MALAYALAM_MONTHS[rashi],
      mlDay,
      nakshatra: NAKSHATRAS[Math.floor(pos.moon / (360 / 27))],
    };
  }

  function formatMalayalamParts(parts) {
    if (!parts) return "";
    const starPart = parts.nakshatra ? ` • ${parts.nakshatra} നക്ഷത്രം` : "";
    return `കൊല്ലവർഷം ${parts.kollamYear} • ${parts.mlMonth} ${parts.mlDay}${starPart}`;
  }

  function initPickers() {
    PROGRAMS.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.label;
      els.programSelect.appendChild(opt);
    });

    for (let y = 1198; y <= 1210; y += 1) {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      els.mlYear.appendChild(opt);
    }
    MALAYALAM_MONTHS.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m;
      els.mlMonth.appendChild(opt);
    });
    for (let d = 1; d <= 32; d += 1) {
      const opt = document.createElement("option");
      opt.value = String(d);
      opt.textContent = String(d);
      els.mlDay.appendChild(opt);
    }
    const noneOpt = document.createElement("option");
    noneOpt.value = "";
    noneOpt.textContent = "— നക്ഷത്രം —";
    els.mlStar.appendChild(noneOpt);
    NAKSHATRAS.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s;
      els.mlStar.appendChild(opt);
    });
  }

  function syncMalayalamFromDate(isoDate) {
    const parts = computeMalayalamParts(isoDate);
    if (!parts) return;
    state.malayalamDate = formatMalayalamParts(parts);
    els.malayalamDate.value = state.malayalamDate;
    els.mlYear.value = String(parts.kollamYear);
    els.mlMonth.value = parts.mlMonth;
    els.mlDay.value = String(parts.mlDay);
    els.mlStar.value = parts.nakshatra;
  }

  function renderScheduleEditor() {
    els.scheduleList.innerHTML = "";
    state.schedule.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "schedule-row";
      const tInp = document.createElement("input");
      tInp.type = "text";
      tInp.value = item.time;
      tInp.addEventListener("input", (e) => {
        state.schedule[idx].time = e.target.value;
        renderPoster();
      });
      const nInp = document.createElement("input");
      nInp.type = "text";
      nInp.value = item.name;
      nInp.addEventListener("input", (e) => {
        state.schedule[idx].name = e.target.value;
        renderPoster();
      });
      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "btn-remove";
      rmBtn.textContent = "×";
      rmBtn.addEventListener("click", () => {
        state.schedule.splice(idx, 1);
        renderScheduleEditor();
        renderPoster();
      });
      row.append(tInp, nInp, rmBtn);
      els.scheduleList.appendChild(row);
    });
  }

  function wrapText(text, maxWidth, font) {
    ctx.font = font;
    const lines = [];
    String(text || "").split("\n").forEach((para) => {
      const words = para.trim().split(/\s+/).filter(Boolean);
      if (words.length === 0) return;
      let cur = words[0];
      for (let i = 1; i < words.length; i += 1) {
        const cand = `${cur} ${words[i]}`;
        if (ctx.measureText(cand).width <= maxWidth) cur = cand;
        else {
          lines.push(cur);
          cur = words[i];
        }
      }
      lines.push(cur);
    });
    return lines;
  }

  function drawRoundedRect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawTempleArchPath(x, y, w, h) {
    const ah = Math.min(w * 0.42, h * 0.42);
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + ah);
    ctx.quadraticCurveTo(x, y, x + w / 2, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + ah);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  }

  function drawMandalaWatermark(cx, cy, radius, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.05;
    [0.32, 0.55, 0.78, 0.96].forEach((rf, idx) => {
      ctx.lineWidth = idx === 3 ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, radius * rf, 0, Math.PI * 2);
      ctx.stroke();
    });
    for (let i = 0; i < 16; i += 1) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 16);
      ctx.beginPath();
      ctx.moveTo(0, -radius * 0.32);
      ctx.quadraticCurveTo(radius * 0.14, -radius * 0.62, 0, -radius * 0.92);
      ctx.quadraticCurveTo(-radius * 0.14, -radius * 0.62, 0, -radius * 0.32);
      ctx.stroke();
      ctx.restore();
    }
    for (let i = 0; i < 8; i += 1) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 8);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(radius * 0.09, -radius * 0.18, 0, -radius * 0.32);
      ctx.quadraticCurveTo(-radius * 0.09, -radius * 0.18, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawHangingBell(x, topY, height, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.3;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, topY);
    ctx.lineTo(x, topY + height * 0.48);
    ctx.stroke();
    const bellY = topY + height * 0.48;
    const bellH = height * 0.42;
    const bellW = height * 0.38;
    ctx.beginPath();
    ctx.moveTo(x - bellW * 0.15, bellY);
    ctx.quadraticCurveTo(x - bellW * 0.45, bellY + bellH * 0.65, x - bellW * 0.55, bellY + bellH);
    ctx.lineTo(x + bellW * 0.55, bellY + bellH);
    ctx.quadraticCurveTo(x + bellW * 0.45, bellY + bellH * 0.65, x + bellW * 0.15, bellY);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, bellY + bellH + 4, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawOrnamentalDivider(cx, y, width, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 2;
    const half = width / 2;
    ctx.beginPath();
    ctx.moveTo(cx - half, y);
    ctx.lineTo(cx - 18, y);
    ctx.moveTo(cx + 18, y);
    ctx.lineTo(cx + half, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, y - 7);
    ctx.lineTo(cx + 9, y);
    ctx.lineTo(cx, y + 7);
    ctx.lineTo(cx - 9, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawScrollBorder(w, h, color) {
    const padX = Math.round(w * 0.14);
    const padTop = Math.round(h * 0.145);
    const padBot = Math.round(h * 0.155);
    const inner = 10;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    drawRoundedRect(padX, padTop, w - padX * 2, h - padTop - padBot, 14);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.82;
    drawRoundedRect(padX + inner, padTop + inner, w - (padX + inner) * 2, h - (padTop + padBot + inner * 2), 10);
    ctx.stroke();
    ctx.restore();
  }

  function drawImageCover(img, x, y, w, h, zoomPct, panXPct = 0, panYPct = 0) {
    const zoom = (zoomPct || 100) / 100;
    const ir = img.width / img.height;
    const br = w / h;
    const dw = ir > br ? h * zoom * ir : w * zoom;
    const dh = ir > br ? h * zoom : (w * zoom) / ir;
    const maxShiftX = Math.max(0, (dw - w) / 2);
    const maxShiftY = Math.max(0, (dh - h) / 2);
    const dx = x + (w - dw) / 2 + (Number(panXPct) / 50) * maxShiftX;
    const dy = y + (h - dh) / 2 + (Number(panYPct) / 50) * maxShiftY;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function withOffset(key, x, y, w, h, drawFn) {
    const off = (state.offsets && state.offsets[key]) || { dx: 0, dy: 0 };
    const dx = Number(off.dx) || 0;
    const dy = Number(off.dy) || 0;
    hitBoxes.push({ key, x: x + dx, y: y + dy, w, h });
    ctx.save();
    ctx.translate(dx, dy);
    drawFn();
    ctx.restore();
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const p = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(p.getTime())) return isoDate;
    return p.toLocaleDateString("ml-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }

  function renderPoster() {
    saveUserState();
    hitBoxes = [];
    const size = SIZES[state.posterSize] || SIZES.story;
    const W = size.width;
    const H = size.height;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    els.dimensionsBadge.textContent = size.label;

    const bgImg = getImage(FIXED.bgSrc);
    ctx.fillStyle = "#f5ebd6";
    ctx.fillRect(0, 0, W, H);
    if (bgImg) {
      if (W / H > 0.72) {
        ctx.drawImage(bgImg, bgImg.width * 0.055, bgImg.height * 0.045, bgImg.width * 0.89, bgImg.height * 0.91, 0, 0, W, H);
      } else {
        drawImageCover(bgImg, 0, 0, W, H, 116);
      }
    }

    drawScrollBorder(W, H, FIXED.accent);

    const sideMargin = Math.round(W * 0.18);
    const contentWidth = W - sideMargin * 2;
    let y = Math.round(H * 0.17);
    const bottomSafeY = Math.round(H * 0.82);
    const availH = Math.max(240, bottomSafeY - y);
    const layoutScale = Math.max(0.42, Math.min(1.4, Math.min(W / 1080, availH / 1248)));
    const gap = Math.round(16 * layoutScale);
    const font = FIXED.font;

    drawMandalaWatermark(W / 2, (y + bottomSafeY) / 2, Math.min(contentWidth * 0.44, 290 * layoutScale), FIXED.accent);
    const bellTop = Math.round(H * 0.175);
    const bSize = Math.round((Number(state.itemSizes.bell) || 126) * layoutScale);
    const bwBell = Math.max(36, Math.round(bSize * 0.5));
    withOffset("bellLeft", sideMargin + 16 - bwBell / 2, bellTop, bwBell, bSize, () => {
      drawHangingBell(sideMargin + 16, bellTop, bSize, state.itemColors.bellLeft || FIXED.accent);
    });
    withOffset("bellRight", W - sideMargin - 16 - bwBell / 2, bellTop, bwBell, bSize, () => {
      drawHangingBell(W - sideMargin - 16, bellTop, bSize, state.itemColors.bellRight || FIXED.accent);
    });

    // Invocation
    const invPx = Math.round((Number(state.itemSizes.invocation) || 26) * layoutScale);
    const invY = y;
    withOffset("invocation", sideMargin, invY, contentWidth, invPx + 6, () => {
      ctx.fillStyle = state.itemColors.invocation || FIXED.accentSoft;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.font = `700 ${invPx}px "${font}", sans-serif`;
      ctx.fillText(FIXED.invocation, W / 2, invY, contentWidth);
    });
    y += invPx + gap;

    // Logo
    const logoImg = getImage(FIXED.logoSrc);
    if (logoImg) {
      const lh = Math.round((Number(state.itemSizes.logo) || 152) * layoutScale);
      const lw = Math.round(lh * (logoImg.width / logoImg.height));
      const lx = (W - lw) / 2;
      const ly = y;
      withOffset("logo", lx, ly, lw, lh, () => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(lx, ly, lw, lh);
        ctx.clip();
        drawImageCover(logoImg, lx, ly, lw, lh, state.logoZoom || 100, 0, 0);
        ctx.restore();
      });
      y += lh + gap;
    }

    // Temple Name & Location
    let namePx = Math.round((Number(state.itemSizes.templeName) || 32) * layoutScale);
    ctx.font = `800 ${namePx}px "${font}", sans-serif`;
    while (ctx.measureText(FIXED.templeName).width > contentWidth && namePx > 14) {
      namePx -= 1;
      ctx.font = `800 ${namePx}px "${font}", sans-serif`;
    }
    const ny = y;
    withOffset("templeName", sideMargin, ny, contentWidth, namePx + 6, () => {
      ctx.fillStyle = state.itemColors.templeName || FIXED.accent;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.font = `800 ${namePx}px "${font}", sans-serif`;
      ctx.fillText(FIXED.templeName, W / 2, ny);
    });
    y += namePx + Math.round(gap * 0.75);

    const locPx = Math.round((Number(state.itemSizes.templeLocation) || 28) * layoutScale);
    const lcy = y;
    withOffset("templeLocation", sideMargin, lcy, contentWidth, locPx + 6, () => {
      ctx.fillStyle = state.itemColors.templeLocation || FIXED.textMuted;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.font = `600 ${locPx}px "${font}", sans-serif`;
      ctx.fillText(FIXED.templeLocation, W / 2, lcy, contentWidth);
    });
    y += locPx + gap;

    // Temple Photo (Rounded Card)
    const heroImg = getImage(FIXED.heroSrc);
    if (heroImg) {
      const bw = Math.round(contentWidth * ((Number(state.itemSizes.heroWidth) || 85) / 100));
      const bh = Math.round((Number(state.itemSizes.heroHeight) || 236) * layoutScale);
      const bx = (W - bw) / 2;
      const by = y;
      withOffset("hero", bx, by, bw, bh, () => {
        ctx.save();
        drawRoundedRect(bx, by, bw, bh, 16);
        ctx.clip();
        drawImageCover(heroImg, bx, by, bw, bh, state.heroZoom || 105, state.heroCropX, state.heroCropY);
        ctx.restore();
        ctx.save();
        ctx.strokeStyle = FIXED.accent;
        ctx.lineWidth = 3;
        drawRoundedRect(bx, by, bw, bh, 16);
        ctx.stroke();
        ctx.restore();
      });
      y += bh + gap + 10;
    }

    const divW = Math.min(contentWidth * 0.9, Number(state.itemSizes.divider) || 340);
    const divY = y + 6;
    withOffset("divider", W / 2 - divW / 2, divY - 10, divW, 20, () => {
      drawOrnamentalDivider(W / 2, divY, divW, state.itemColors.divider || FIXED.accent);
    });
    y += 24;

    // Program Title & Subtitle
    const titlePx = Math.round((Number(state.itemSizes.title) || 58) * layoutScale);
    const titleFont = `800 ${titlePx}px "${font}", sans-serif`;
    const titleLines = wrapText(state.title, contentWidth, titleFont);
    const ty = y;
    const th = titleLines.length * Math.round(titlePx * 1.25);
    withOffset("title", sideMargin, ty, contentWidth, th, () => {
      ctx.font = titleFont;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      titleLines.forEach((line, i) => {
        const ly = ty + i * Math.round(titlePx * 1.25);
        ctx.lineWidth = 6;
        ctx.strokeStyle = "rgba(255,249,235,0.9)";
        ctx.strokeText(line, W / 2, ly);
        ctx.fillStyle = state.itemColors.title || FIXED.textPrimary;
        ctx.fillText(line, W / 2, ly);
      });
    });
    y += th + 6;

    if (state.showSubtitle && state.subtitle.trim()) {
      const subPx = Math.round((Number(state.itemSizes.subtitle) || 24) * layoutScale);
      const subFont = `500 ${subPx}px "${font}", sans-serif`;
      const subLines = wrapText(state.subtitle, contentWidth - 20, subFont);
      const sy = y;
      const sh = subLines.length * Math.round(subPx * 1.25);
      withOffset("subtitle", sideMargin, sy, contentWidth, sh, () => {
        ctx.fillStyle = state.itemColors.subtitle || FIXED.textMuted;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = subFont;
        subLines.forEach((line, i) => {
          ctx.fillText(line, W / 2, sy + i * Math.round(subPx * 1.25));
        });
      });
      y += sh + gap;
    }

    // Date & Time Ribbon
    const dtParts = [formatDisplayDate(state.eventDate), state.eventTime.trim()].filter(Boolean).join("  •  ");
    if (dtParts) {
      const dtPx = Math.round((Number(state.itemSizes.dateTime) || 28) * layoutScale);
      ctx.font = `700 ${dtPx}px "${font}", sans-serif`;
      const pillW = Math.min(contentWidth, ctx.measureText(dtParts).width + 64);
      const pillH = Math.round(dtPx * 1.95);
      const pillX = (W - pillW) / 2;
      const py = y;
      withOffset("dateTime", pillX, py, pillW, pillH, () => {
        ctx.fillStyle = FIXED.accent;
        drawRoundedRect(pillX, py, pillW, pillH, 10);
        ctx.fill();
        ctx.strokeStyle = "#f3d58d";
        ctx.lineWidth = 2;
        drawRoundedRect(pillX + 5, py + 5, pillW - 10, pillH - 10, 7);
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${dtPx}px "${font}", sans-serif`;
        ctx.fillText(dtParts, W / 2, py + pillH / 2 + 1, pillW - 28);
        ctx.textBaseline = "top";
      });
      y += pillH + gap + 6;
    }

    // Malayalam Date
    if (state.showMalayalamDate && state.malayalamDate.trim()) {
      const mlPx = Math.round((Number(state.itemSizes.malayalamDate) || 26) * layoutScale);
      const my = y;
      withOffset("malayalamDate", sideMargin, my, contentWidth, mlPx + 6, () => {
        ctx.fillStyle = state.itemColors.malayalamDate || FIXED.accentSoft;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `700 ${mlPx}px "${font}", sans-serif`;
        ctx.fillText(`✦  ${state.malayalamDate.trim()}  ✦`, W / 2, my, contentWidth);
      });
      y += mlPx + gap + 6;
    }

    // Social QRs metrics (reserved so schedule never overlaps)
    const qrItems = FIXED.socialQrs
      .map((q) => ({ ...q, img: getImage(q.src) }))
      .filter((q) => q.img);
    const qrSize = Math.round((Number(state.itemSizes.qrSize) || 116) * layoutScale);
    const headPx = Math.round((Number(state.itemSizes.qrHead) || 28) * layoutScale);
    const gapX = Math.round((Number(state.itemSizes.qrGap) || 62) * layoutScale);
    const headingLines = wrapText(FIXED.socialQrHeading, contentWidth * 0.85, `700 ${headPx}px "${font}", sans-serif`);
    const headingH = headingLines.length * Math.round(headPx * 1.32) + 20;
    const socialH = qrItems.length > 0 ? headingH + qrSize + 20 : 0;

    // Optional Schedule
    const validRows = state.schedule.filter((item) => item.time.trim() || item.name.trim());
    const schedHead = (state.scheduleHeading || "").trim();
    if (state.showSchedule && (validRows.length > 0 || schedHead)) {
      const schedPx = Math.round(19 * layoutScale);
      const rowH = Math.round(schedPx * 1.8);
      const headSpace = schedHead ? Math.round(schedPx * 2.3) : 14;
      const maxRows = Math.min(validRows.length, 6);
      const schedH = headSpace + maxRows * rowH + 14;
      if (y + schedH < bottomSafeY - socialH - 16) {
        ctx.save();
        ctx.strokeStyle = "rgba(107, 17, 9, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sideMargin + 20, y);
        ctx.lineTo(sideMargin + contentWidth - 20, y);
        ctx.moveTo(sideMargin + 20, y + schedH);
        ctx.lineTo(sideMargin + contentWidth - 20, y + schedH);
        ctx.stroke();
        ctx.restore();

        let ry = y + 12;
        if (schedHead) {
          ctx.fillStyle = FIXED.accent;
          ctx.textAlign = "center";
          ctx.font = `700 ${schedPx + 2}px "${font}", sans-serif`;
          ctx.fillText(schedHead, W / 2, ry, contentWidth - 30);
          ry += Math.round(schedPx * 1.7);
        }
        validRows.slice(0, maxRows).forEach((item) => {
          ctx.textAlign = "left";
          ctx.fillStyle = FIXED.accentSoft;
          ctx.font = `700 ${schedPx}px "${font}", sans-serif`;
          ctx.fillText(item.time.trim(), sideMargin + 20, ry);
          ctx.fillStyle = FIXED.textPrimary;
          ctx.font = `500 ${schedPx}px "${font}", sans-serif`;
          ctx.fillText(item.name.trim(), sideMargin + 150, ry, contentWidth - 170);
          ry += rowH;
        });
        ctx.textAlign = "center";
        y += schedH + gap;
      }
    }

    if (qrItems.length > 0) {
      const socialTopY = Math.max(y + 12, Math.round((y + (bottomSafeY - socialH - 12)) / 2));
      const totalW = qrItems.length * qrSize + (qrItems.length - 1) * gapX;
      const sx = Math.min(sideMargin, W / 2 - totalW / 2 - 12);
      const sw = Math.max(contentWidth, totalW + 24);
      withOffset("socialQr", sx, socialTopY, sw, socialH, () => {
        ctx.fillStyle = state.itemColors.socialQr || FIXED.accent;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `700 ${headPx}px "${font}", sans-serif`;
        headingLines.forEach((line, idx) => {
          ctx.fillText(line, W / 2, socialTopY + idx * Math.round(headPx * 1.32));
        });

        const qrY = socialTopY + headingH;
        const startX = W / 2 - totalW / 2;
        qrItems.forEach((it, i) => {
          const qx = startX + i * (qrSize + gapX);
          ctx.save();
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = FIXED.accent;
          ctx.lineWidth = 1.5;
          drawRoundedRect(qx - 6, qrY - 6, qrSize + 12, qrSize + 12, 10);
          ctx.fill();
          ctx.globalAlpha = 0.35;
          ctx.stroke();
          ctx.restore();
          const ir = it.img.width / it.img.height;
          const dw = ir > 1 ? qrSize : qrSize * ir;
          const dh = ir > 1 ? qrSize / ir : qrSize;
          ctx.drawImage(it.img, qx + (qrSize - dw) / 2, qrY + (qrSize - dh) / 2, dw, dh);
        });
      });
    }

    if (FIXED.creditText) {
      const crPx = Math.max(12, Math.round(16 * layoutScale));
      ctx.save();
      ctx.font = `600 ${crPx}px sans-serif`;
      const tw = ctx.measureText(FIXED.creditText).width;
      const pillW = Math.min(W - 40, tw + 28);
      const pillH = crPx + 12;
      const crCenterY = Math.round(H * 0.865);
      const crX = (W - pillW) / 2;
      const crY = crCenterY - pillH / 2;
      ctx.fillStyle = "rgba(255, 250, 238, 0.88)";
      drawRoundedRect(crX, crY, pillW, pillH, 6);
      ctx.fill();
      ctx.fillStyle = "#2a1205";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(FIXED.creditText, W / 2, crCenterY, pillW - 16);
      ctx.restore();
    }

    if (state.enableDragMode && !isExporting && selectedKeys.length > 0) {
      ctx.save();
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 6]);
      hitBoxes.forEach((b) => {
        if (selectedKeys.includes(b.key)) {
          const isLocked = (state.lockedKeys || []).includes(b.key);
          ctx.strokeStyle = isLocked ? "#38bdf8" : "#f59e0b";
          ctx.strokeRect(b.x - 6, b.y - 6, b.w + 12, b.h + 12);
        }
      });
      ctx.restore();
    }

    if (FIXED.footerText) {
      const ftPx = Math.round(22 * layoutScale);
      ctx.fillStyle = FIXED.textMuted;
      ctx.font = `600 ${ftPx}px "${font}", sans-serif`;
      ctx.fillText(FIXED.footerText, W / 2, bottomSafeY - ftPx, contentWidth);
    }
  }

  function sanitizePart(str) {
    return String(str || "")
      .trim()
      .replace(/[\\/:*?"<>|]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function saveToGallery(mime, ext) {
    isExporting = true;
    renderPoster();
    isExporting = false;
    const progName = sanitizePart((state.title || "temple-poster").split("\n")[0]);
    const datePart = sanitizePart(state.eventDate || today);
    const timePart = sanitizePart(state.eventTime);
    const filename = `${[progName || "temple-poster", datePart, timePart].filter(Boolean).join("_")}.${ext}`;

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], filename, { type: mime });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: state.title });
          renderPoster();
          return;
        } catch (_) {
          // Fallback to direct download
        }
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = filename;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
      renderPoster();
    }, mime, 0.95);
  }

  function syncUserInputs() {
    els.programSelect.value = state.selectedProgramId;
    els.programTitle.value = state.title;
    els.showSubtitle.checked = Boolean(state.showSubtitle);
    els.programSubtitle.value = state.subtitle;
    els.eventDate.value = state.eventDate;
    els.eventTime.value = state.eventTime;
    els.showMalayalamDate.checked = state.showMalayalamDate !== false;
    els.posterSize.value = state.posterSize || "story";
    els.showSchedule.checked = Boolean(state.showSchedule);
    els.scheduleHeading.value = state.scheduleHeading;
    els.enableDragMode.checked = Boolean(state.enableDragMode);
    canvas.style.cursor = state.enableDragMode ? "grab" : "default";
    canvas.style.touchAction = state.enableDragMode ? "none" : "auto";
    if (!state.malayalamDate) {
      syncMalayalamFromDate(state.eventDate);
    } else {
      els.malayalamDate.value = state.malayalamDate;
      const parts = computeMalayalamParts(state.eventDate);
      if (parts) {
        els.mlYear.value = String(parts.kollamYear);
        els.mlMonth.value = parts.mlMonth;
        els.mlDay.value = String(parts.mlDay);
        els.mlStar.value = parts.nakshatra;
      }
    }
    renderScheduleEditor();
    updateDragButtons();
  }

  initPickers();
  syncUserInputs();

  if (els.btnReset) {
    els.btnReset.addEventListener("click", () => {
      state = createDefaultUserState();
      selectedKeys = [];
      syncUserInputs();
      renderPoster();
    });
  }

  els.programSelect.addEventListener("change", () => {
    const prog = PROGRAMS.find((p) => p.id === els.programSelect.value) || PROGRAMS[0];
    state.selectedProgramId = prog.id;
    state.title = prog.title;
    state.subtitle = prog.subtitle;
    state.eventDate = prog.eventDate;
    state.eventTime = prog.eventTime;
    state.scheduleHeading = prog.scheduleHeading;
    state.schedule = prog.schedule.map((s) => ({ ...s }));
    els.programTitle.value = state.title;
    els.programSubtitle.value = state.subtitle;
    els.eventDate.value = state.eventDate;
    els.eventTime.value = state.eventTime;
    els.scheduleHeading.value = state.scheduleHeading;
    syncMalayalamFromDate(state.eventDate);
    renderScheduleEditor();
    renderPoster();
  });

  els.showSubtitle.checked = state.showSubtitle;
  els.showSubtitle.addEventListener("change", () => { state.showSubtitle = els.showSubtitle.checked; renderPoster(); });
  els.programTitle.addEventListener("input", () => { state.title = els.programTitle.value; renderPoster(); });
  els.programSubtitle.addEventListener("input", () => { state.subtitle = els.programSubtitle.value; renderPoster(); });
  els.eventDate.addEventListener("change", () => {
    state.eventDate = els.eventDate.value;
    syncMalayalamFromDate(state.eventDate);
    renderPoster();
  });
  els.eventTime.addEventListener("input", () => { state.eventTime = els.eventTime.value; renderPoster(); });
  els.showMalayalamDate.addEventListener("change", () => { state.showMalayalamDate = els.showMalayalamDate.checked; renderPoster(); });
  els.malayalamDate.addEventListener("input", () => { state.malayalamDate = els.malayalamDate.value; renderPoster(); });
  [els.mlYear, els.mlMonth, els.mlDay, els.mlStar].forEach((sel) => {
    sel.addEventListener("change", () => {
      state.malayalamDate = formatMalayalamParts({
        kollamYear: els.mlYear.value,
        mlMonth: els.mlMonth.value,
        mlDay: els.mlDay.value,
        nakshatra: els.mlStar.value,
      });
      els.malayalamDate.value = state.malayalamDate;
      renderPoster();
    });
  });
  els.posterSize.addEventListener("change", () => { state.posterSize = els.posterSize.value; renderPoster(); });
  els.showSchedule.addEventListener("change", () => { state.showSchedule = els.showSchedule.checked; renderPoster(); });
  els.scheduleHeading.addEventListener("input", () => { state.scheduleHeading = els.scheduleHeading.value; renderPoster(); });
  els.btnAddSchedule.addEventListener("click", () => {
    state.schedule.push({ time: "7:00 PM", name: "വിശേഷാൽ പൂജ" });
    renderScheduleEditor();
    renderPoster();
  });

  els.btnDownloadPng.addEventListener("click", () => saveToGallery("image/png", "png"));
  els.btnDownloadJpg.addEventListener("click", () => saveToGallery("image/jpeg", "jpg"));

  function expandSelectionWithGroups(keys) {
    const out = new Set(keys);
    state.groups.forEach((grp) => {
      if (grp.some((k) => out.has(k))) grp.forEach((k) => out.add(k));
    });
    return Array.from(out);
  }

  function renderSelectedInspector() {
    const box = els.selectedInspector;
    if (!box) return;
    if (!state.enableDragMode || selectedKeys.length !== 1) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }
    const key = selectedKeys[0];
    box.style.display = "flex";
    box.innerHTML = "";

    const addRange = (labelText, min, max, val, onChange) => {
      const wrap = document.createElement("div");
      wrap.className = "range-row";
      const sp = document.createElement("span");
      sp.textContent = labelText;
      const inp = document.createElement("input");
      inp.type = "range";
      inp.min = String(min);
      inp.max = String(max);
      inp.value = String(val);
      inp.addEventListener("input", () => onChange(inp.value));
      wrap.append(sp, inp);
      box.appendChild(wrap);
    };

    if (key === "hero") {
      addRange("Zoom", 100, 200, state.heroZoom, (v) => { state.heroZoom = v; renderPoster(); });
      addRange("Width %", 40, 100, state.itemSizes.heroWidth ?? 88, (v) => { state.itemSizes.heroWidth = v; renderPoster(); });
      addRange("Height", 100, 460, state.itemSizes.heroHeight ?? 248, (v) => { state.itemSizes.heroHeight = v; renderPoster(); });
      addRange("Pan X", -50, 50, state.heroCropX, (v) => { state.heroCropX = v; renderPoster(); });
      addRange("Pan Y", -50, 50, state.heroCropY, (v) => { state.heroCropY = v; renderPoster(); });
      return;
    }
    if (key === "logo") {
      addRange("Logo Size", 60, 260, state.itemSizes.logo ?? 138, (v) => { state.itemSizes.logo = v; renderPoster(); });
      addRange("Logo Zoom", 100, 200, state.logoZoom, (v) => { state.logoZoom = v; renderPoster(); });
      return;
    }
    if (key === "socialQr") {
      addRange("QR Size", 60, 160, state.itemSizes.qrSize ?? 124, (v) => { state.itemSizes.qrSize = v; renderPoster(); });
      addRange("QR Spacing", 12, 90, state.itemSizes.qrGap ?? 58, (v) => { state.itemSizes.qrGap = v; renderPoster(); });
      addRange("Heading Size", 16, 40, state.itemSizes.qrHead ?? 30, (v) => { state.itemSizes.qrHead = v; renderPoster(); });
      return;
    }
    if (key === "bellLeft" || key === "bellRight") {
      addRange("Bell Size", 50, 200, state.itemSizes.bell ?? 132, (v) => { state.itemSizes.bell = v; renderPoster(); });
      return;
    }
    if (key === "divider") {
      addRange("Width", 120, 700, state.itemSizes.divider ?? 360, (v) => { state.itemSizes.divider = v; renderPoster(); });
      return;
    }

    const sizeDefs = {
      invocation: [14, 44, 28],
      templeName: [18, 54, 35],
      templeLocation: [14, 44, 29],
      title: [28, 88, 64],
      subtitle: [14, 40, 24],
      dateTime: [14, 42, 28],
      malayalamDate: [14, 42, 26],
    };
    const sd = sizeDefs[key];
    if (sd) {
      addRange("Text Size", sd[0], sd[1], state.itemSizes[key] ?? sd[2], (v) => {
        state.itemSizes[key] = v;
        renderPoster();
      });
    }
  }

  function updateDragButtons() {
    const locked = state.lockedKeys || [];
    const isGrouped = state.groups.some((grp) => grp.some((k) => selectedKeys.includes(k)));
    const allSelectedLocked = selectedKeys.length > 0 && selectedKeys.every((k) => locked.includes(k));
    els.btnGroupSelected.disabled = !state.enableDragMode || selectedKeys.length < 2;
    els.btnUngroupSelected.disabled = !state.enableDragMode || !isGrouped;
    if (els.btnLockSelected) {
      els.btnLockSelected.disabled = !state.enableDragMode || selectedKeys.length === 0;
      els.btnLockSelected.textContent = allSelectedLocked ? "Unlock" : "Lock";
    }
    if (!state.enableDragMode) {
      els.dragStatusHint.textContent = "Tick to click & drag any item on the poster. Shift+Click to select multiple items to group.";
    } else if (selectedKeys.length === 0) {
      els.dragStatusHint.textContent = "Click an item on the poster to select & drag. Shift+Click for multi-select.";
    } else {
      const anyLocked = selectedKeys.some((k) => locked.includes(k));
      els.dragStatusHint.textContent = `Selected: ${selectedKeys.join(", ")}${isGrouped ? " (Grouped)" : ""}${anyLocked ? " 🔒" : ""}`;
    }
    renderSelectedInspector();
  }

  function getCanvasCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  els.enableDragMode.addEventListener("change", () => {
    state.enableDragMode = els.enableDragMode.checked;
    if (!state.enableDragMode) selectedKeys = [];
    canvas.style.cursor = state.enableDragMode ? "grab" : "default";
    canvas.style.touchAction = state.enableDragMode ? "none" : "auto";
    updateDragButtons();
    renderPoster();
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (!state.enableDragMode) return;
    e.preventDefault();
    const pt = getCanvasCoords(e.clientX, e.clientY);
    const hit = [...hitBoxes].reverse().find((b) => pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h);
    if (!hit) {
      selectedKeys = [];
      updateDragButtons();
      renderPoster();
      return;
    }
    if (e.shiftKey) {
      selectedKeys = selectedKeys.includes(hit.key)
        ? selectedKeys.filter((k) => k !== hit.key)
        : expandSelectionWithGroups([...selectedKeys, hit.key]);
    } else if (!selectedKeys.includes(hit.key)) {
      selectedKeys = expandSelectionWithGroups([hit.key]);
    }
    const startOffsets = {};
    selectedKeys.forEach((k) => {
      const cur = state.offsets[k] || { dx: 0, dy: 0 };
      startOffsets[k] = { dx: Number(cur.dx) || 0, dy: Number(cur.dy) || 0 };
    });
    dragState = { startX: pt.x, startY: pt.y, startOffsets };
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
    updateDragButtons();
    renderPoster();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragState || !state.enableDragMode) return;
    e.preventDefault();
    const pt = getCanvasCoords(e.clientX, e.clientY);
    const dx = Math.round(pt.x - dragState.startX);
    const dy = Math.round(pt.y - dragState.startY);
    const locked = state.lockedKeys || [];
    selectedKeys.forEach((k) => {
      if (locked.includes(k)) return;
      const base = dragState.startOffsets[k] || { dx: 0, dy: 0 };
      state.offsets[k] = { dx: base.dx + dx, dy: base.dy + dy };
    });
    renderPoster();
  });

  function endDrag() {
    if (!dragState) return;
    dragState = null;
    canvas.style.cursor = state.enableDragMode ? "grab" : "default";
  }
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  els.btnGroupSelected.addEventListener("click", () => {
    if (selectedKeys.length < 2) return;
    state.groups = state.groups.map((g) => g.filter((k) => !selectedKeys.includes(k))).filter((g) => g.length > 1);
    state.groups.push([...selectedKeys]);
    updateDragButtons();
  });

  els.btnUngroupSelected.addEventListener("click", () => {
    state.groups = state.groups.filter((g) => !g.some((k) => selectedKeys.includes(k)));
    updateDragButtons();
  });

  if (els.btnLockSelected) {
    els.btnLockSelected.addEventListener("click", () => {
      if (selectedKeys.length === 0) return;
      state.lockedKeys = state.lockedKeys || [];
      const allLocked = selectedKeys.every((k) => state.lockedKeys.includes(k));
      if (allLocked) {
        state.lockedKeys = state.lockedKeys.filter((k) => !selectedKeys.includes(k));
      } else {
        selectedKeys.forEach((k) => {
          if (!state.lockedKeys.includes(k)) state.lockedKeys.push(k);
        });
      }
      updateDragButtons();
      renderPoster();
    });
  }

  els.btnResetPositions.addEventListener("click", () => {
    const locked = state.lockedKeys || [];
    const nextOffsets = {};
    locked.forEach((k) => {
      if (state.offsets[k]) nextOffsets[k] = state.offsets[k];
    });
    state.offsets = nextOffsets;
    state.groups = [];
    selectedKeys = [];
    updateDragButtons();
    renderPoster();
  });

  renderPoster();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderPoster());
  }
})();
