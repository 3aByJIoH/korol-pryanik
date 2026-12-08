(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Откуда пришёл человек: ?src=qr на наклейке, ?src=vk в группе и т.д. Попадает в текст заявки.
  const src = new URLSearchParams(location.search).get("src");
  const SRC_NAMES = { qr: "QR на коробке", vk: "ВКонтакте", maps: "Яндекс Карты", wa: "WhatsApp" };

  // ---------- Статистика (только после согласия на cookie) ----------
  function goal(name) { try { if (window.ym && S.metrika) ym(S.metrika, "reachGoal", name); } catch (e) {} }
  function loadMetrika() {
    if (!S.metrika) return;
    (function (m, e, t, r, i, k, a) { m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); }; m[i].l = 1 * new Date();
      k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a); })
      (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    ym(S.metrika, "init", { webvisor: true, clickmap: true, trackLinks: true, accurateTrackBounce: true });
  }
  function cookieInit() {
    let v = null; try { v = localStorage.getItem("kp-cookie"); } catch (e) {}
    if (v === "yes") return loadMetrika();
    if (v === "no" || !S.metrika) return;
    const box = $("[data-cookie]"); box.hidden = false;
    const set = (val) => { try { localStorage.setItem("kp-cookie", val); } catch (e) {} box.hidden = true; if (val === "yes") loadMetrika(); };
    $("[data-cookie-yes]").onclick = () => set("yes");
    $("[data-cookie-no]").onclick = () => set("no");
  }

  // ---------- Лайтбокс + кнопка «Назад» на телефоне (History API) ----------
  let overlayDepth = 0;
  function pushOverlay(kind) {
    try { history.pushState({ kpOverlay: kind }, ""); overlayDepth++; } catch (e) {}
  }
  function popOverlaySilently() {
    if (overlayDepth > 0) { overlayDepth--; try { history.back(); } catch (e) {} }
  }

  const lb = $("[data-lightbox]"), lbImg = $("[data-lb-img]"), lbCap = $("[data-lb-cap]");
  const lbPrev = $("[data-lb-prev]"), lbNext = $("[data-lb-next]");
  let lbItems = [], lbIdx = 0, lbTitle = "", lbTouchX = null;

  function renderLightbox() {
    lbImg.src = lbItems[lbIdx] || "";
    lbImg.alt = lbTitle;
    const multi = lbItems.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
    lbCap.textContent = multi ? `${lbTitle ? lbTitle + " · " : ""}${lbIdx + 1} / ${lbItems.length}` : lbTitle;
  }
  function openLightbox(imgsOrSrc, caption, startIdx = 0) {
    lbItems = Array.isArray(imgsOrSrc) ? imgsOrSrc.filter(Boolean) : [imgsOrSrc].filter(Boolean);
    if (!lbItems.length) return;
    lbIdx = ((startIdx % lbItems.length) + lbItems.length) % lbItems.length;
    lbTitle = caption || "";
    renderLightbox();
    if (lb.hidden) pushOverlay("lb");
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    goal("photo_zoom");
  }
  function stepLightbox(dir) {
    if (lbItems.length < 2) return;
    lbIdx = (lbIdx + dir + lbItems.length) % lbItems.length;
    renderLightbox();
  }
  function hideLightboxOnly() {
    lb.hidden = true;
    lbImg.src = "";
    lbItems = [];
    if (modal.hidden) document.body.style.overflow = "";
  }
  function closeLightbox(fromPop) {
    if (lb.hidden) return;
    hideLightboxOnly();
    if (!fromPop) popOverlaySilently();
  }
  $("[data-lb-close]").onclick = () => closeLightbox(false);
  lbPrev.onclick = (e) => { e.stopPropagation(); stepLightbox(-1); };
  lbNext.onclick = (e) => { e.stopPropagation(); stepLightbox(1); };
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(false); });
  lb.addEventListener("touchstart", (e) => { lbTouchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (lbTouchX == null) return;
    const dx = e.changedTouches[0].clientX - lbTouchX;
    lbTouchX = null;
    if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
  });
  const vkLink = $("[data-vk-link]");
  if (vkLink && S.contacts.vk) vkLink.href = S.contacts.vk;

  // ---------- Заглушки-картинки, пока нет фото ----------
  const SHAPES = {
    circle: '<circle cx="50" cy="50" r="40"/>',
    heart: '<path d="M50 86C20 64 10 48 14 34c4-14 22-20 36-6 14-14 32-8 36 6 4 14-6 30-36 52z"/>',
    hex: '<path d="M50 10l35 20v40L50 90 15 70V30z"/>',
    rect: '<rect x="18" y="12" width="64" height="76" rx="8"/>',
    egg: '<ellipse cx="50" cy="54" rx="31" ry="40"/>',
    ball: '<circle cx="50" cy="56" r="34"/><rect x="42" y="12" width="16" height="12" rx="3"/>',
    house: '<path d="M18 48L50 18l32 30v38H18z"/>',
    tree: '<path d="M50 10l26 34H62l20 26H18l20-26H24z"/><rect x="44" y="70" width="12" height="16"/>',
    box: '<rect x="16" y="34" width="68" height="50" rx="4"/><rect x="12" y="22" width="76" height="16" rx="4"/>'
  };
  function placeholder(w) {
    const [fill, line] = w.c || ["#fbf3e6", "#c98a3a"];
    const s = SHAPES[w.shape] || SHAPES.circle;
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#d7a76a" transform="translate(2 3)">${s}</g>
      <g fill="${fill}" stroke="${line}" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round">${s}</g>
      <circle cx="50" cy="52" r="7" fill="${line}" opacity=".55"/></svg>`;
  }

  // ---------- Тексты ----------
  $$("[data-brand]").forEach((el) => (el.textContent = S.brand));
  $$("[data-city]").forEach((el) => (el.textContent = S.city));
  $$("[data-address]").forEach((el) => (el.textContent = S.address || S.city));
  $$("[data-phone]").forEach((el) => { el.textContent = S.contacts.phone || ""; el.href = "tel:+" + S.contacts.whatsapp; el.onclick = () => goal("contact_phone"); });
  const extrasEl = $("[data-extras]");
  if (S.extras && extrasEl) extrasEl.innerHTML = S.extras.map((x, i) => `<li><span>${x.t}</span><span class="extra-p">${x.p}</span><button class="btn btn-sm btn-ghost" data-extra="${i}">Заказать</button></li>`).join("");
  if (S.ingredients) $("[data-ingredients]").innerHTML = S.ingredients.map((x) => `<p><b>${x.t}:</b> ${x.d}</p>`).join("");
  if (S.terms) $("[data-terms]").innerHTML = S.terms.map((x) => `<div><dt>${x.t}</dt><dd>${x.d}</dd></div>`).join("");
  $$("[data-hero]").forEach((el) => (el.textContent = S.hero[el.dataset.hero]));
  $$("[data-about]").forEach((el) => (el.textContent = S.about[el.dataset.about]));
  $("[data-steps]").innerHTML = S.steps.map((s) => `<li><b>${s.t}</b><span>${s.d}</span></li>`).join("");

  // ---------- Отзывы (скриншоты) ----------
  const revList = S.reviews || [];
  if (revList.length) {
    $("[data-reviews-sec]").hidden = false;
    $("[data-reviews]").innerHTML = revList.map((r, i) => {
      const imgSrc = typeof r === "string" ? r : r.img;
      const cap = typeof r === "string" ? `Отзыв #${i + 1}` : (r.cap || `Отзыв #${i + 1}`);
      return `<div class="review-item" data-zoom-src="${imgSrc}" data-zoom-cap="${cap}"><img src="${imgSrc}" alt="${cap}" loading="lazy"></div>`;
    }).join("");
    $("[data-reviews]").addEventListener("click", (e) => {
      const it = e.target.closest("[data-zoom-src]");
      if (it) openLightbox(it.dataset.zoomSrc, it.dataset.zoomCap);
    });
  }

  // ---------- Поводы, подкатегории и работы (с поддержкой архива archived: true) ----------
  const activeOccasions = (S.occasions || []).filter((o) => !o.archived);
  let current = activeOccasions[0];
  let currentSub = "all";
  const chips = $("[data-chips]");
  const subchips = $("[data-subchips]");
  const directCta = $("[data-direct-cta]");

  const imgsOf = (w) => (w && w.imgs && w.imgs.length) ? w.imgs : (w && w.img ? [w.img] : []);
  const CAT_ICON = { ny: ["ball", "#e9f3f0", "#1F3B32"], holidays: ["ball", "#fbe9ef", "#c45a7b"], cake: ["circle", "#fdf0f3", "#c97a92"], logo: ["rect", "#eef0f4", "#45506b"],
    wedding: ["heart", "#f6e7e1", "#c9a27a"], "3d": ["house", "#f3e3cc", "#9b6a3c"], guests: ["circle", "#fff7ea", "#c98a3a"],
    selfpaint: ["egg", "#eef2ea", "#8aa07a"], coloring: ["rect", "#ffffff", "#c98a3a"], mk: ["tree", "#e6f0e3", "#4f7a45"],
    extra: ["circle", "#fdf2f8", "#c45a7b"], custom: ["box", "#f6ede1", "#b97426"] };
  const catIcon = (id) => { const c = CAT_ICON[id] || ["circle", "#fbf3e6", "#c98a3a"]; return placeholder({ shape: c[0], c: [c[1], c[2]] }); };
  const catCover = (o) => o.cover || imgsOf((o.products || o.works || []).find((x) => imgsOf(x).length))[0];
  const catPic = (o) => { const c = catCover(o); const ic = CAT_ICON[o.id] || ["circle", "#fbf3e6", "#c98a3a"];
    return c ? `<img src="${c}" alt="" loading="lazy">` : `<span class="cat-draw" style="background:${ic[1]}">${catIcon(o.id)}</span>`; };

  function renderPic(w) {
    const imgs = imgsOf(w);
    if (!imgs.length) return `<div class="pic">${placeholder(w)}</div>`;
    if (imgs.length === 1) {
      return `<div class="pic zoomable" data-zoom-imgs="${imgs[0]}" data-zoom-idx="0" data-zoom-cap="${w.title}">
        <img src="${imgs[0]}" alt="${w.title}" loading="lazy"><span class="zoom-badge" aria-hidden="true">🔍</span>
      </div>`;
    }
    return `<div class="pic zoomable carousel" data-carousel data-zoom-imgs="${imgs.join("|")}" data-zoom-idx="0" data-zoom-cap="${w.title}">
      <div class="car-track" data-car-track>
        ${imgs.map((s, k) => `<div class="car-slide"><img src="${s}" alt="${w.title} (${k + 1})" loading="lazy"></div>`).join("")}
      </div>
      <span class="car-count" data-car-count>1 / ${imgs.length}</span>
      <button type="button" class="car-btn car-prev" data-car-dir="-1" aria-label="Предыдущее фото">‹</button>
      <button type="button" class="car-btn car-next" data-car-dir="1" aria-label="Следующее фото">›</button>
      <div class="car-dots" aria-hidden="true">${imgs.map((_, k) => `<span${k === 0 ? ' class="on"' : ""}></span>`).join("")}</div>
      <span class="zoom-badge" aria-hidden="true">🔍</span>
    </div>`;
  }

  function bindCarousels(root) {
    $$("[data-carousel]", root).forEach((box) => {
      const track = $("[data-car-track]", box);
      const dots = $$(".car-dots span", box);
      const cnt = $("[data-car-count]", box);
      if (!track || !dots.length) return;
      const sync = () => {
        const w = track.clientWidth || 1;
        const idx = Math.max(0, Math.min(dots.length - 1, Math.round(track.scrollLeft / w)));
        box.dataset.zoomIdx = String(idx);
        dots.forEach((d, k) => d.classList.toggle("on", k === idx));
        if (cnt) cnt.textContent = `${idx + 1} / ${dots.length}`;
      };
      let t = null;
      track.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(sync, 40); }, { passive: true });
    });
  }

  chips.innerHTML = activeOccasions.map((o) => `<button class="chip cat${o.seasonal ? " is-season" : ""}" role="tab" data-id="${o.id}">
      <span class="cat-pic" aria-hidden="true">${catPic(o)}</span><span class="cat-meta">${o.seasonal ? `<span class="cat-badge">${o.seasonLabel || "Сезон"}</span>` : ""}<span class="cat-t">${o.title}</span><span class="cat-p">${o.from}</span></span></button>`).join("");

  function writeCustom() {
    const lines = [`Здравствуйте, ${S.master}! Пишу с сайта.`, S.custom.text];
    if (src) lines.push(`(Откуда узнали: ${SRC_NAMES[src] || src})`);
    goal("custom_wa");
    window.open(`https://wa.me/${S.contacts.whatsapp}?text=` + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  }

  const fmtP = (n) => n.toLocaleString("ru-RU");
  const pricesOf = (p) => p.shapes.flatMap((x) => x.sizes.map((z) => z.p)).filter((v) => v != null);
  const minOf = (p) => p.noMin ? 0 : (p.min || (p.unit === "за штуку" ? S.minOrder || 0 : 0));
  const fromText = (p) => {
    const a = pricesOf(p);
    if (!a.length) return "цена уточняется";
    const mn = Math.min(...a), mx = Math.max(...a);
    const prefix = (mn < mx || p.priceFrom) ? "от " : "";
    return `${prefix}${fmtP(mn)} ₽ <small>${p.unit}${minOf(p) ? `, от ${minOf(p)} шт` : ""}</small>`;
  };

  function renderSubchips() {
    if (!current.subcats || !current.subcats.length) {
      subchips.hidden = true;
      subchips.innerHTML = "";
      return;
    }
    subchips.hidden = false;
    const allCount = (current.products || []).length;
    subchips.innerHTML =
      current.subcats.map((sc) => {
        const cnt = (current.products || []).filter((p) => p.sub === sc.id).length;
        return `<button type="button" class="subchip" data-sub="${sc.id}" aria-selected="${currentSub === sc.id}">${sc.name} (${cnt})</button>`;
      }).join("") +
      `<button type="button" class="subchip" data-sub="all" aria-selected="${currentSub === "all"}">Все (${allCount})</button>`;
  }

  function renderGrid() {
    const grid = $("[data-grid]");
    grid.classList.remove("swap"); void grid.offsetWidth; if (show.ready) grid.classList.add("swap"); show.ready = true;

    if (current.directOrder) {
      directCta.hidden = false;
      directCta.innerHTML = `<button type="button" class="btn" data-direct-open>${current.directOrder.btnText}</button>`;
    } else {
      directCta.hidden = true;
      directCta.innerHTML = "";
    }

    if (current.products) {
      const items = currentSub === "all"
        ? current.products.map((p, i) => ({ p, i }))
        : current.products.map((p, i) => ({ p, i })).filter((x) => x.p.sub === currentSub);

      grid.innerHTML = items.map(({ p, i }, idx) => `
      <article class="card prod-card" style="--i:${idx}">
        ${renderPic(p)}
        <div class="body"><h3>${p.title}</h3><p class="prod-desc">${p.desc}</p>
          ${p.shapes.length > 1 ? `<p class="prod-opts">Формы: ${p.shapes.map((x) => x.name.toLowerCase()).join(", ")}</p>` : ""}
          <p class="base-from">${fromText(p)}</p>
          <button class="btn" data-prod="${i}">Выбрать</button></div>
      </article>`).join("");
      bindCarousels(grid);
      return;
    }

    grid.innerHTML = (current.works || []).map((w, i) => `
      <article class="card" style="--i:${i}">
        ${renderPic(w)}
        <div class="body"><h3>${w.title}</h3>
          <button class="btn" data-want="${i}">${current.mk ? "Записаться" : "Хочу похожее"}</button></div>
      </article>`).join("");
    bindCarousels(grid);
  }

  function show(id) {
    current = activeOccasions.find((o) => o.id === id) || activeOccasions[0];
    currentSub = current.defaultSub || "all";
    $$(".chip", chips).forEach((c) => c.setAttribute("aria-selected", c.dataset.id === current.id));
    $("[data-occ-lead]").textContent = current.lead;
    $("[data-occ-from]").textContent = current.from;
    const occBar = $("[data-occ-bar]");
    if (occBar) occBar.classList.toggle("is-season", !!current.seasonal);
    const sTag = $("[data-season-tag]");
    if (sTag) { sTag.hidden = !current.seasonal; if (current.seasonal) sTag.textContent = current.title; }
    renderSubchips();
    renderGrid();
  }

  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    const occ = activeOccasions.find((o) => o.id === b.dataset.id);
    if (occ && occ.isCustomForm) {
      goal("occasion_custom");
      open({ title: "Свой вариант", desc: occ.lead }, null, false);
      return;
    }
    show(b.dataset.id); goal("occasion_" + b.dataset.id);
    if (window.innerWidth < 760) $(".occasion-head").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  subchips.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sub]"); if (!b) return;
    currentSub = b.dataset.sub;
    renderSubchips();
    renderGrid();
  });
  directCta.addEventListener("click", (e) => {
    if (e.target.closest("[data-direct-open]") && current.directOrder) {
      open({ title: current.directOrder.title, desc: current.directOrder.desc, defaultStick: !!current.directOrder.defaultStick }, null, false);
    }
  });
  $("[data-grid]").addEventListener("click", (e) => {
    const dirBtn = e.target.closest("[data-car-dir]");
    if (dirBtn) {
      e.stopPropagation();
      const box = dirBtn.closest("[data-carousel]");
      const track = box && $("[data-car-track]", box);
      if (!track) return;
      const count = $$(".car-slide", track).length;
      const cur = +box.dataset.zoomIdx || 0;
      const next = (cur + (+dirBtn.dataset.carDir) + count) % count;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
      box.dataset.zoomIdx = String(next);
      $$(".car-dots span", box).forEach((d, k) => d.classList.toggle("on", k === next));
      const cnt = $("[data-car-count]", box);
      if (cnt) cnt.textContent = `${next + 1} / ${count}`;
      return;
    }
    const z = e.target.closest("[data-zoom-imgs]");
    if (z) { openLightbox(z.dataset.zoomImgs.split("|"), z.dataset.zoomCap, +z.dataset.zoomIdx || 0); return; }
    const b = e.target.closest("[data-want]"); if (b) return open(current.works[+b.dataset.want], null, false);
    const k = e.target.closest("[data-prod]"); if (k) open(current.products[+k.dataset.prod], null, true);
  });
  const ownBtn = $("[data-own]");
  if (ownBtn) ownBtn.onclick = () => (S.custom ? writeCustom() : open(null));
  if (extrasEl) extrasEl.addEventListener("click", (e) => { const b = e.target.closest("[data-extra]"); if (b) open(null, S.extras[+b.dataset.extra].t, false); });
  show(current.id);

  // ---------- Варианты оформления (показываются только по ?demo=1) ----------
  const isDemo = new URLSearchParams(location.search).get("demo") === "1";
  const themerWrap = $("[data-themer]");
  if (themerWrap) themerWrap.hidden = !isDemo;
  const SW = {
    classic: ["#FFFCF8", "#FFF8F0", "#B9773A"], school: ["#FFFCF9", "#FBE3D3", "#C2562C"], ny: ["#FBFDFF", "#FFFFFF", "#1F3B32"], valentine: ["#FFFAFA", "#F9C9D3", "#C4475E"],
    feb23: ["#FAFBFC", "#FFFFFF", "#22344A"], march8: ["#FFFDF5", "#FFE58A", "#C9930F"], easter: ["#FFFDFB", "#EADCF7", "#8E6FA8"]
  };
  const DECO = { snow: "❄", hearts: "♥", stars: "★", flowers: "✿", eggs: "" };
  const EGG = ["#B79BDB", "#9DC27A", "#F0B57A", "#E895AE", "#8FB6E0"];
  const themes = S.themes || [];
  const list = $("[data-themer-list]"), panel = $("[data-themer-panel]"), toggle = $("[data-themer-toggle]");
  list.innerHTML = themes.map((t) => { const c = SW[t.id] || SW.classic;
    return `<button type="button" class="theme-opt" role="radio" data-theme-id="${t.id}" aria-checked="false">
      <span class="theme-swatch" style="--sw-bg:${c[0]};--sw-pipe:${c[1]};--sw-ring:${c[2]}"></span>${t.name}</button>`; }).join("");

  function applyTheme(id, user) {
    const t = themes.find((x) => x.id === id) || themes[0];
    if (!t) return;
    if (t.id === "classic") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t.id;
    $("[data-hero=kicker]").textContent = t.note || S.hero.kicker;
    $("[data-hero=title]").textContent = t.title || S.hero.title;
    $("[data-hero=text]").textContent = t.text || S.hero.text;
    $$(".theme-opt", list).forEach((b) => b.setAttribute("aria-checked", b.dataset.themeId === t.id));
    $("[data-themer-label]").textContent = "Оформление";
    if (user) {
      if (t.occasion) show(t.occasion);
      try { localStorage.setItem("kp-theme", t.id); } catch (e) {}
      const u = new URL(location.href); if (t.id === "classic") u.searchParams.delete("theme"); else u.searchParams.set("theme", t.id);
      history.replaceState(null, "", u);
      goal("theme_" + t.id);
    } else if (t.occasion) show(t.occasion);
  }
  toggle.addEventListener("click", () => { const isOpen = panel.hidden; panel.hidden = !isOpen; toggle.setAttribute("aria-expanded", isOpen); });
  list.addEventListener("click", (e) => { const b = e.target.closest(".theme-opt"); if (b) applyTheme(b.dataset.themeId, true); });
  document.addEventListener("click", (e) => { if (!panel.hidden && !e.target.closest("[data-themer]")) { panel.hidden = true; toggle.setAttribute("aria-expanded", "false"); } });

  const fonts = S.fonts || [], fontList = $("[data-font-list]");
  if (fontList) fontList.innerHTML = fonts.map((f) =>
    `<button type="button" class="font-opt" role="radio" data-font-id="${f.id}" aria-checked="false" style="font-family:${f.css.replace(/"/g, "'")}">${f.name}<small>Пряники</small></button>`).join("");
  function applyFont(id, user) {
    const f = fonts.find((x) => x.id === id) || fonts[0]; if (!f) return;
    document.documentElement.style.setProperty("--display", f.css + ', "Times New Roman", Georgia, serif');
    document.documentElement.dataset.font = f.id;
    $$(".font-opt", fontList).forEach((b) => b.setAttribute("aria-checked", b.dataset.fontId === f.id));
    if (user) {
      try { localStorage.setItem("kp-font", f.id); } catch (e) {}
      const u = new URL(location.href); if (f.id === fonts[0].id) u.searchParams.delete("font"); else u.searchParams.set("font", f.id);
      history.replaceState(null, "", u); goal("font_" + f.id);
    }
  }
  if (fontList) fontList.addEventListener("click", (e) => { const b = e.target.closest(".font-opt"); if (b) applyFont(b.dataset.fontId, true); });
  let startFont = new URLSearchParams(location.search).get("font");
  if (!startFont) { try { startFont = localStorage.getItem("kp-font"); } catch (e) {} }
  applyFont(startFont || (fonts[0] && fonts[0].id), false);

  let startTheme = new URLSearchParams(location.search).get("theme");
  if (!startTheme) { try { startTheme = localStorage.getItem("kp-theme"); } catch (e) {} }
  applyTheme(startTheme || "classic", false);

  // ---------- Окно заявки ----------
  const modal = $("[data-modal]"), form = $("[data-form]");
  const mPic = $("[data-m-pic]"), optsField = $("[data-opts]"), checksRow = $("[data-checks-row]"), designList = $("[data-design-list]");
  let work = null, extra = null, isBase = false, cfg = { sh: 0, sz: 0 };

  function renderDesignOptions(w) {
    if (w && w.designMode === "illustration") {
      designList.innerHTML = `
        <label class="radio"><input type="radio" name="design" value="выбрать иллюстрацию в чате (пришлите варианты)" checked><span>Выбрать иллюстрацию в чате<small>пришлю подборку картинок, отметите понравившиеся</small></span></label>
        <label class="radio"><input type="radio" name="design" value="у меня своя картинка (пришлю в этом чате)"><span>У меня своя картинка<small>пришлёте в чате</small></span></label>`;
      return;
    }
    designList.innerHTML = `
      <label class="radio"><input type="radio" name="design" value="подберите готовую картинку и добавьте надпись" checked><span>Подберите готовую картинку<small>соберу простой макет: картинка и ваш текст</small></span></label>
      <label class="radio"><input type="radio" name="design" value="у меня свой макет, картинка или логотип (пришлю в этом чате)"><span>У меня свой макет, картинка или логотип<small>пришлёте в чате</small></span></label>
      <label class="radio"><input type="radio" name="design" value="только надпись, без картинки"><span>Только надпись<small>текст напишите ниже</small></span></label>`;
  }

  function renderCheckOptions(w, mk, ex) {
    if (mk || ex || (w && w.noOptions)) {
      optsField.hidden = true;
      checksRow.innerHTML = "";
      return;
    }
    optsField.hidden = false;
    const giftP = (w && w.giftBoxPrice != null) ? w.giftBoxPrice : 50;
    const stickChecked = w && w.defaultStick ? " checked" : "";
    if (w && w.onlyGiftBox) {
      checksRow.innerHTML = `<label class="check-opt"><input type="checkbox" name="opt_box" data-box-price="${giftP}"><span>Подарочная коробка <small>+${fmtP(giftP)} ₽</small></span></label>`;
      return;
    }
    checksRow.innerHTML = `
      <label class="check-opt"><input type="checkbox" name="opt_stick"${stickChecked}><span>Палочка</span></label>
      <label class="check-opt"><input type="checkbox" name="opt_bag"><span>Пакетик</span></label>
      <label class="check-opt"><input type="checkbox" name="opt_box" data-box-price="${giftP}"><span>Подарочная коробка <small>+${fmtP(giftP)} ₽</small></span></label>`;
  }

  function open(w, ex, base) {
    work = w; extra = ex || null; isBase = !!base; cfg = { sh: 0, sz: 0 };
    form.reset();
    $("[data-m-occ]").textContent = extra ? "Дополнительно" : current.title;
    $("[data-m-title]").textContent = extra ? extra : (w ? w.title : "Свой вариант");

    const wImgs = imgsOf(w);
    if (wImgs.length) {
      mPic.hidden = false;
      mPic.innerHTML = `<img src="${wImgs[0]}" alt="${w.title}"><span class="zoom-badge" aria-hidden="true">🔍</span>`;
      mPic.onclick = () => openLightbox(wImgs, w.title, 0);
    } else {
      mPic.hidden = true;
      mPic.innerHTML = "";
      mPic.onclick = null;
    }

    const mk = !extra && !!current.mk;
    form.querySelector("[data-size]").hidden = mk || isBase;
    const showDesign = isBase && !w.noDesign;
    form.querySelector("[data-design]").hidden = !showDesign;
    if (showDesign) renderDesignOptions(w);

    renderCheckOptions(w, mk, extra);

    const sub = $("[data-m-sub]");
    const subText = w && w.desc ? w.desc : "";
    sub.hidden = !subText;
    sub.textContent = subText;

    form.note.placeholder = (w && w.notePlaceholder) || "надпись, цвета, какие фигурки нужны…";

    $("[data-config]").hidden = !isBase;
    $("[data-estimate]").hidden = !isBase;
    if (isBase) { renderConfig(); estimate(); }

    form.qty.placeholder = mk ? "сколько человек" : isBase && minOf(w) ? `от ${minOf(w)}` : "например, 20";
    form.qty.closest("label").firstChild.textContent = (isBase && w.qtyLabel) || (isBase && w.unit === "за набор" ? "Сколько наборов" : mk ? "Сколько человек" : "Сколько штук");
    if (modal.hidden) pushOverlay("modal");
    modal.hidden = false; document.body.style.overflow = "hidden";
    goal("want_open");
  }

  function renderConfig() {
    const p = work, sh = p.shapes[cfg.sh];
    let h = "";
    if (p.shapes.length > 1) h += `<div class="cfg-group"><span class="cfg-label">Форма</span><div class="cfg-pills">${p.shapes.map((x, i) =>
      `<button type="button" class="pill" data-sh="${i}" aria-pressed="${i === cfg.sh}">${x.name}</button>`).join("")}</div></div>`;
    if (sh.sizes.length > 1 || sh.sizes[0].p != null) {
      h += `<div class="cfg-group"><span class="cfg-label">${p.sizeLabel || "Размер"}</span><div class="cfg-pills">${sh.sizes.map((z, i) =>
        `<button type="button" class="pill" data-sz="${i}" aria-pressed="${i === cfg.sz}">${z.s}<small>${z.p == null ? "уточнить" : (p.priceFrom ? "от " : "") + fmtP(z.p) + " ₽"}</small></button>`).join("")}</div></div>`;
    }
    $("[data-config]").innerHTML = h;
  }

  function boxExtraPrice() {
    const cb = form.querySelector('input[name="opt_box"]');
    return cb && cb.checked ? (+cb.dataset.boxPrice || 0) : 0;
  }

  function estimate() {
    if (!isBase) return;
    const sh = work.shapes[cfg.sh], sz = sh.sizes[cfg.sz], bx = boxExtraPrice();
    const q = +form.qty.value || 0, el = $("[data-estimate]");
    if (sz.p == null) { el.innerHTML = `<b>Цена уточняется</b><small>Назову точную стоимость в чате.</small>`; return; }
    const unit = sz.p + bx, pref = work.priceFrom ? "от " : "";
    const mn = minOf(work), low = mn && q && q < mn ? `<span class="est-warn">Минимальный заказ ${mn} штук</span>` : "";
    el.innerHTML = q
      ? `<b>Примерно: ${fmtP(q)} × ${pref}${fmtP(unit)} ₽ = ${pref}${fmtP(q * unit)} ₽</b>${low}<small>Сумма примерная, точную назову в чате.</small>`
      : `<b>${pref}${fmtP(unit)} ₽ ${work.unit}</b><small>Укажите количество, и я посчитаю сумму.</small>`;
  }

  $("[data-config]").addEventListener("click", (e) => {
    const b = e.target.closest(".pill"); if (!b) return;
    if (b.dataset.sh != null) { cfg.sh = +b.dataset.sh; cfg.sz = 0; }
    if (b.dataset.sz != null) cfg.sz = +b.dataset.sz;
    renderConfig(); estimate();
  });
  checksRow.addEventListener("change", estimate);
  form.qty.addEventListener("input", estimate);

  function hideModalOnly() { modal.hidden = true; if (lb.hidden) document.body.style.overflow = ""; }
  function close(fromPop) {
    if (modal.hidden) return;
    hideModalOnly();
    if (!fromPop) popOverlaySilently();
  }
  $("[data-close]").onclick = () => close(false);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(false); });
  window.addEventListener("popstate", () => {
    if (overlayDepth > 0) overlayDepth--;
    if (!lb.hidden) { hideLightboxOnly(); return; }
    if (!modal.hidden) { hideModalOnly(); return; }
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLightbox(false);
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
      return;
    }
    if (e.key === "Escape" && !modal.hidden) close(false);
  });

  function fmtDate(v) { if (!v) return ""; const [y, m, d] = v.split("-"); return `${d}.${m}.${y}`; }
  function selectedOptionsLines() {
    const out = [];
    const stick = form.querySelector('input[name="opt_stick"]');
    const bag = form.querySelector('input[name="opt_bag"]');
    const box = form.querySelector('input[name="opt_box"]');
    const free = [];
    if (stick && stick.checked) free.push("палочка");
    if (bag && bag.checked) free.push("пакетик");
    if (free.length) out.push(`Нужно: ${free.join(", ")}`);
    if (box && box.checked) out.push(`Подарочная коробка (+${fmtP(+box.dataset.boxPrice || 50)} ₽)`);
    return out;
  }

  const UNIT_SHORT = { "за штуку": "шт", "за набор": "набор", "с человека": "чел" };
  function orderCard() {
    const f = form, sh = work.shapes[cfg.sh], sz = sh.sizes[cfg.sz], bx = boxExtraPrice();
    const u = UNIT_SHORT[work.unit] || "шт", q = +f.qty.value || 0, lines = [];
    lines.push(`Здравствуйте, ${S.master}! Хочу сделать заказ с сайта.`, "", "Заказ:");
    const sizePart = sz.s && sz.s !== "стандарт" ? `, ${sz.s}` : "";
    lines.push(`${work.title}${work.shapes.length > 1 ? ` (${sh.name.toLowerCase()})` : ""}${sizePart}`);
    selectedOptionsLines().forEach((l) => lines.push(l));
    if (!work.noDesign && f.design) lines.push(`Рисунок: ${f.design.value}`);
    if (q) lines.push(`Количество: ${q} ${u === "набор" ? "наб." : u}`);
    if (sz.p == null) lines.push("Цена: уточнить в чате");
    else { const pref = work.priceFrom ? "от " : ""; lines.push(`${pref}${fmtP(sz.p + bx)} р/${u}`); if (q) lines.push(`Сумма: примерно ${pref}${fmtP(q * (sz.p + bx))} р`); }
    if (f.date.value) lines.push(`Нужно к: ${fmtDate(f.date.value)}`);
    if (f.note.value.trim()) lines.push(`Пожелания: ${f.note.value.trim()}`);
    if (src) lines.push("", `(Откуда узнали: ${SRC_NAMES[src] || src})`);
    return lines.join("\n");
  }

  function message() {
    if (isBase) return orderCard();
    const f = form, mk = !extra && !!current.mk, lines = [];
    lines.push(`Здравствуйте, ${S.master}! Пишу с сайта.`);
    lines.push(extra ? `Хочу заказать: ${extra}.` : mk ? "Хочу мастеркласс по росписи пряников." : `Хочу заказать: ${work ? work.title : current.title}.`);
    selectedOptionsLines().forEach((l) => lines.push(l));
    if (f.qty.value) lines.push(`${mk ? "Участников" : "Количество"}: ${f.qty.value}`);
    if (f.date.value) lines.push(`На когда: ${fmtDate(f.date.value)}`);
    if (!mk && f.size.value.trim()) lines.push(`Размер и форма: ${f.size.value.trim()}`);
    if (f.note.value.trim()) lines.push(`Пожелания: ${f.note.value.trim()}`);
    if (src) lines.push(`(Откуда узнали: ${SRC_NAMES[src] || src})`);
    return lines.join("\n");
  }

  function toast(t) { const el = $("[data-toast]"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (el.hidden = true), 3500); }
  async function copy(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {
      const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {} a.remove(); return ok;
    }
  }
  const waLink = (text) => `https://wa.me/${S.contacts.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

  form.addEventListener("submit", (e) => {
    e.preventDefault(); goal("send_wa");
    window.open(waLink(message()), "_blank", "noopener");
  });

  const alt = [];
  if (S.contacts.max) alt.push(["max", "MAX", S.contacts.max]);
  if (S.contacts.vk) alt.push(["vk", "ВКонтакте", S.contacts.vkMessages || S.contacts.vk]);
  $("[data-alt]").innerHTML = alt.map(([k, t]) => `<button type="button" class="btn btn-ghost btn-sm" data-alt-go="${k}">${t}</button>`).join("");
  $("[data-alt]").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-alt-go]"); if (!b) return;
    const item = alt.find((a) => a[0] === b.dataset.altGo);
    const ok = await copy(message()); goal("send_" + item[0]);
    toast(ok ? "Текст заявки скопирован, вставьте его в чат" : "Не получилось скопировать, напишите своими словами");
    setTimeout(() => window.open(item[2], "_blank", "noopener"), 600);
  });

  // ---------- Общие кнопки связи ----------
  const general = `Здравствуйте, ${S.master}! Пишу с сайта.`;
  $$("[data-wa-general]").forEach((a) => { a.href = waLink(general); a.target = "_blank"; a.rel = "noopener"; a.onclick = () => goal("contact_wa"); });
  const cbtn = [`<a class="btn wa" href="${waLink(general)}" target="_blank" rel="noopener" data-g="contact_wa">WhatsApp</a>`];
  if (S.contacts.max) cbtn.push(`<a class="btn btn-ghost" href="${S.contacts.max}" target="_blank" rel="noopener" data-g="contact_max">MAX</a>`);
  if (S.contacts.vk) cbtn.push(`<a class="btn btn-ghost" href="${S.contacts.vk}" target="_blank" rel="noopener" data-g="contact_vk">ВКонтакте</a>`);
  $("[data-contacts]").innerHTML = cbtn.join("");
  $("[data-contacts]").addEventListener("click", (e) => { const a = e.target.closest("[data-g]"); if (a) goal(a.dataset.g); });

  cookieInit();
})();
