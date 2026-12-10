(function () {
  const S = window.SHOPS.smadar;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ils = (n) => "₪" + Number(n).toLocaleString("he-IL");
  const asset = (p) => (/^(https?:)?\/\//.test(p) || p.startsWith("/") ? p : "../" + p);
  const CAT = { rings: "טבעות", necklaces: "שרשראות", earrings: "עגילים", bracelets: "צמידים" };
  const CAT_EN = { rings: "RINGS", necklaces: "NECKLACES", earrings: "EARRINGS", bracelets: "BRACELETS" };
  const CAT_IMG = { rings: "img/ring3.jpg", necklaces: "img/neck1.jpg", earrings: "img/ear1.jpg", bracelets: "img/brace1.jpg" };
  const root = document.documentElement;
  const telHref = "tel:" + S.phone.replace(/\D/g, "");

  // ---------- contact ----------
  const WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg>';
  const PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>';
  const contact = (text) => S.whatsapp
    ? { href: `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`, label: "לפרטים בוואטסאפ", icon: WA, wa: true }
    : { href: telHref, label: "לפרטים: " + S.phone, icon: PHONE, wa: false };
  function setLink(el, c, html) {
    el.href = c.href; el.innerHTML = html;
    if (c.wa) { el.target = "_blank"; el.rel = "noopener"; } else el.removeAttribute("target");
  }

  // ---------- mode ----------
  $("modeBtn").onclick = () => {
    const m = root.dataset.mode === "dark" ? "light" : "dark";
    root.dataset.mode = m; localStorage.setItem("smadarMode", m);
    dispatchEvent(new Event("themechange"));
  };

  // ---------- announcement rotator ----------
  const ann = [...$("announce").children];
  let ai = 0;
  const showAnn = (d) => { ann[ai].classList.remove("on"); ai = (ai + d + ann.length) % ann.length; ann[ai].classList.add("on"); };
  let annT = setInterval(() => showAnn(1), 4600);
  const annGo = (d) => { clearInterval(annT); showAnn(d); annT = setInterval(() => showAnn(1), 4600); };
  $("promoNext").onclick = () => annGo(1);
  $("promoPrev").onclick = () => annGo(-1);

  // ---------- header + drawer ----------
  const hdr = $("hdr");
  const onScroll = () => {
    hdr.classList.toggle("solid", scrollY > innerHeight * 0.85 || $("drawer").classList.contains("open"));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("burger").onclick = () => {
    const open = $("drawer").classList.toggle("open");
    $("burger").classList.toggle("open", open); document.body.style.overflow = open ? "hidden" : ""; onScroll();
  };
  $("drawer").onclick = (e) => { if (e.target.closest("a")) $("burger").click(); };

  // ---------- hero video (mobile gets a vertical crop) ----------
  const vid = $("heroVideo");
  const mobile = matchMedia("(max-width: 760px)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SRC = mobile ? "../video/smadar-hero-mobile.mp4" : "../video/smadar-hero.mp4";
  vid.poster = mobile ? "../video/smadar-hero-poster-mobile.jpg" : "../video/smadar-hero-poster.jpg";
  // some GPUs hit a decode error mid-loop: reload and resume, and after repeated failures rest on the poster
  let fails = 0;
  vid.addEventListener("error", () => {
    if (++fails > 3) { vid.removeAttribute("src"); vid.load(); $("vctl").classList.add("paused"); return; }
    const t = vid.currentTime || 0; vid.src = SRC; vid.currentTime = t; vid.play().catch(() => {});
  });
  if (!reduce) { vid.src = SRC; vid.play().catch(() => {}); }
  else $("vctl").classList.add("paused");
  $("vctl").onclick = () => {
    if (!vid.getAttribute("src")) { fails = 0; vid.src = SRC; }
    if (vid.paused) { vid.play(); $("vctl").classList.remove("paused"); $("vctl").setAttribute("aria-label", "השהיית הסרטון"); }
    else { vid.pause(); $("vctl").classList.add("paused"); $("vctl").setAttribute("aria-label", "הפעלת הסרטון"); }
  };

  // ---------- account button ----------
  (function account() {
    const a = $("acct");
    a.addEventListener("click", () => localStorage.setItem("adminShop", "smadar"));
    try {
      const ref = new URL(window.DB.url).hostname.split(".")[0];
      const s = JSON.parse(localStorage.getItem(`sb-${ref}-auth-token`) || "null");
      if ((s?.user?.email || "").toLowerCase() === "lumoriuriya@gmail.com") {
        a.classList.add("on"); $("acctLabel").textContent = "ניהול"; a.title = "מחובר: " + s.user.email;
        const pic = s.user.user_metadata?.avatar_url;
        if (pic) a.querySelector("svg").outerHTML = `<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer" />`;
      }
    } catch (e) {}
  })();

  // ---------- static shop info ----------
  $("hours").innerHTML = S.hours.map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join("");
  $("ftrHours").textContent = S.hours.slice(0, 2).map(([d, h]) => `${d} ${h}`).join(" · ");
  $("ftrPhone").textContent = S.phone; $("ftrPhone").href = telHref;
  $("year").textContent = new Date().getFullYear();
  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapsQuery);
  $("navLink").href = maps;
  $("rating").innerHTML = `<b>${S.googleRating}</b><span class="st">★★★★★</span><a href="${maps}" target="_blank" rel="noopener">${S.googleReviews ? S.googleReviews + "+ ביקורות בגוגל" : "ביקורות בגוגל"}</a>`;
  const general = contact("שלום סמדר תכשיטים, אשמח לתאם פגישה בבוטיק");
  setLink($("callLink"), general, S.whatsapp ? "תיאום פגישה בוואטסאפ" : "לתיאום פגישה · " + S.phone);
  setLink($("bespokeCta"), contact("שלום סמדר תכשיטים, אשמח לתאם פגישת עיצוב אישי"), "לתיאום פגישת עיצוב");
  setLink($("fab"), general, general.icon);
  setLink($("utilCall"), general, $("utilCall").innerHTML);
  setLink($("ftrCta"), general, S.whatsapp ? "תיאום בוואטסאפ" : "להתקשר · " + S.phone);
  if (general.wa) $("fab").classList.add("wa");

  // ---------- categories ----------
  const CATS5 = [["rings", "טבעות", CAT_IMG.rings], ["necklaces", "שרשראות", CAT_IMG.necklaces], ["earrings", "עגילים", CAT_IMG.earrings], ["bracelets", "צמידים", CAT_IMG.bracelets], ["rings", "אירוסין ונישואין", "img/ring1.jpg"]];
  $("cats").innerHTML = CATS5.map(([c, l, img]) => `
    <a class="cat reveal" href="#collection" data-cat="${c}">
      <div class="cat-media"><img src="${asset(img)}" alt="${l}" loading="lazy" /></div>
      <span class="cat-name">${l}</span>
    </a>`).join("");

  // ---------- products ----------
  let products = (window.PRODUCTS || []).map((p) => ({ ...p }));
  let cat = "all";
  const card = (p) => `
    <article class="card reveal" data-id="${p.id}">
      <div class="card-media">${p.tag ? `<span class="badge">${esc(p.tag)}</span>` : ""}<img src="${esc(asset(p.img))}" alt="${esc(p.name)}" loading="lazy" /></div>
      <div class="card-info"><div><h3>${esc(p.name)}</h3><span class="mat">${esc(p.metal)}</span></div><span class="price">${ils(p.price)}</span></div>
    </article>`;
  function renderRail() {
    const picks = products.filter((p) => p.tag).concat(products.filter((p) => !p.tag)).slice(0, 8);
    $("rail").innerHTML = picks.map(card).join("");
  }
  function renderGrid() {
    $("tabs").innerHTML = [["all", "הכל"], ...Object.entries(CAT)].map(([id, l]) => `<button class="tab${id === cat ? " on" : ""}" data-id="${id}">${l}</button>`).join("");
    $("grid").innerHTML = products.filter((p) => cat === "all" || p.cat === cat).map(card).join("");
    observe();
  }
  function setCat(c) { cat = c; renderGrid(); }
  $("tabs").onclick = (e) => { const t = e.target.closest(".tab"); if (t) setCat(t.dataset.id); };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-cat]");
    if (a) { setCat(a.dataset.cat); }
  });

  // rail arrows (RTL: "next" scrolls toward the left)
  const step = () => ($("rail").querySelector(".card")?.offsetWidth || 300) + 10;
  $("nextBtn").onclick = () => $("rail").scrollBy({ left: -step() * 2, behavior: "smooth" });
  $("prevBtn").onclick = () => $("rail").scrollBy({ left: step() * 2, behavior: "smooth" });

  async function load() {
    try {
      const r = await fetch(`${window.DB.url}/rest/v1/products?select=*&active=eq.true&order=sort.asc,id.asc`, {
        headers: { apikey: window.DB.key, Authorization: `Bearer ${window.DB.key}`, "Accept-Profile": S.schema },
      });
      if (!r.ok) throw new Error(r.status);
      const rows = await r.json();
      if (rows.length) products = rows.map((x) => ({ id: x.id, name: x.name, cat: x.category, metal: x.metal, stone: x.stone, price: x.price, tag: x.tag || "", img: x.img }));
    } catch (e) { console.warn("catalog: using built-in demo data", e); }
    renderRail(); renderGrid(); labelHotspots();
  }

  // ---------- product dialog ----------
  const pd = $("pd");
  function openProduct(p) {
    $("pdImg").src = asset(p.img); $("pdImg").alt = p.name;
    $("pdCat").textContent = CAT_EN[p.cat] || "";
    $("pdName").textContent = p.name;
    $("pdPrice").textContent = ils(p.price);
    $("pdSpecs").innerHTML = [["קטגוריה", CAT[p.cat]], ["מתכת", p.metal], p.stone && ["אבנים", p.stone], ["תעודה", "כלולה"], ["זמינות", "בבוטיק, אחוזה 109"]]
      .filter(Boolean).map(([k, v]) => `<li><span>${k}</span><span>${esc(v)}</span></li>`).join("");
    const ct = contact(`שלום, ראיתי באתר את "${p.name}" (${ils(p.price)}) ואשמח לפרטים`);
    setLink($("pdCta"), ct, ct.icon + ct.label);
    pd.showModal();
  }
  const byId = (id) => products.find((x) => String(x.id) === String(id));
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    const p = c && byId(c.dataset.id);
    if (p) openProduct(p);
  });
  $("pdX").onclick = () => pd.close();
  pd.addEventListener("click", (e) => { if (e.target === pd) pd.close(); });

  // ---------- reveal + parallax ----------
  const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.12 });
  function observe() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 0.09 + "s"; io.observe(el); });
  }
  // ---------- hero hotspots: labels come from the live catalog ----------
  function labelHotspots() {
    document.querySelectorAll(".hotspot").forEach((h) => {
      const p = byId(h.dataset.pid);
      if (p) h.querySelector(".hs-label").innerHTML = `<b>${esc(p.name)}</b><small>${esc(p.metal)} · ${ils(p.price)} · לגלות</small>`;
    });
  }

  // ---------- interactive hero: depth on pointer, gold dust that answers touch, jewelry hotspots ----------
  function HERO_FX() {
    const hero = $("hero"), stage = $("stage"), cv = $("dust"), ctx = cv.getContext("2d"), glow = $("glow"), copy = document.querySelector(".hero-copy");
    // where the jewelry sits in the video, [second, x, y] as fractions of the frame
    const TRACK = {
      hsRing: mobile
        ? [[0,.5,.449],[1,.492,.448],[2,.487,.448],[3,.486,.449],[4,.491,.451],[5,.5,.453],[6,.509,.454],[7,.514,.454],[8,.513,.453],[9,.508,.451],[10,.5,.449]]
        : [[0,.643,.534],[1,.639,.533],[2,.638,.535],[3,.64,.539],[4,.645,.545],[5,.651,.549],[6,.655,.551],[7,.656,.548],[8,.653,.543],[9,.648,.538],[10,.643,.534]],
    };
    const spots = Object.keys(TRACK).map((id) => ({ id, el: $(id), x: 0, y: 0 }));
    const at = (k, t) => {
      for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
        const a = k[i - 1], b = k[i], f = (t - a[0]) / (b[0] - a[0] || 1), e = f * f * (3 - 2 * f);
        return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e];
      }
      const l = k[k.length - 1]; return [l[1], l[2]];
    };
    let W = 0, H = 0, dpr = 1;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);

    // gold dust
    const N = innerWidth < 700 ? 55 : 110, dust = [], bursts = [];
    const rnd = (a, b) => a + Math.random() * (b - a);
    for (let i = 0; i < N; i++) dust.push({ x: rnd(0, W), y: rnd(0, H), r: rnd(.5, 2), vy: rnd(.12, .45), ph: rnd(0, 6.28), sp: rnd(.004, .012), ox: 0, oy: 0, hot: 0 });

    // pointer
    const P = { x: W / 2, y: H / 2, in: false, tx: 0, ty: 0, cx: 0, cy: 0 };
    const setP = (cx, cy) => { const r = hero.getBoundingClientRect(); P.x = cx - r.left; P.y = cy - r.top; P.in = P.y >= 0 && P.y <= r.height; };
    hero.addEventListener("pointermove", (e) => setP(e.clientX, e.clientY));
    hero.addEventListener("pointerleave", () => { P.in = false; });
    addEventListener("deviceorientation", (e) => { if (e.gamma == null) return; P.x = W / 2 + Math.max(-1, Math.min(1, e.gamma / 25)) * W / 2; P.y = H / 2 + Math.max(-1, Math.min(1, (e.beta - 45) / 25)) * H / 2; });

    function burst(x, y, n = 26, big = 1) {
      for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(.8, 4.2) * big; bursts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .6, life: 1, r: rnd(1, 3.2) * big, star: Math.random() < .45 }); }
      bursts.push({ ring: true, x, y, life: 1, R: 6 });
    }
    hero.addEventListener("click", (e) => {
      if (e.target.closest("a,button")) return;
      setP(e.clientX, e.clientY); burst(P.x, P.y);
    });
    spots.forEach((s) => s.el.addEventListener("click", (e) => {
      e.stopPropagation();
      burst(s.x, s.y, 40, 1.3);
      const p = byId(s.el.dataset.pid);
      if (p) setTimeout(() => { vid.pause(); openProduct(p); }, 420);
    }));
    $("pd").addEventListener("close", () => { if (!$("vctl").classList.contains("paused")) vid.play().catch(() => {}); });

    function star(x, y, r, a) {
      ctx.globalAlpha = a; ctx.beginPath();
      ctx.moveTo(x, y - r * 3); ctx.quadraticCurveTo(x, y, x + r * 3, y); ctx.quadraticCurveTo(x, y, x, y + r * 3); ctx.quadraticCurveTo(x, y, x - r * 3, y); ctx.quadraticCurveTo(x, y, x, y - r * 3);
      ctx.fill();
    }
    let visible = true;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(hero);

    function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;
      // depth: the scene drifts against the pointer, the copy drifts with it
      const nx = P.x / W - .5, ny = P.y / H - .5;
      P.tx += (-nx * 34 - P.tx) * .06; P.ty += (-ny * 22 - P.ty) * .06;
      stage.style.transform = `translate3d(${P.tx}px,${P.ty}px,0)`;
      copy.style.transform = `translate3d(${-P.tx * .35}px,${-P.ty * .35}px,0)`;
      glow.style.transform = `translate3d(${P.x}px,${P.y}px,0)`;

      // hotspots follow the jewelry inside the moving, cover-cropped video
      const vw = vid.videoWidth || 1280, vh = vid.videoHeight || 720, sr = stage.getBoundingClientRect(), hr = hero.getBoundingClientRect();
      const sc = Math.max(sr.width / vw, sr.height / vh), rw = vw * sc, rh = vh * sc;
      const px = parseFloat(getComputedStyle(vid).objectPosition) / 100 || .5;
      const ox = sr.left - hr.left + (sr.width - rw) * px, oy = sr.top - hr.top + (sr.height - rh) * .5;
      const t = vid.currentTime || 0, edge = false;
      spots.forEach((s) => {
        const [fx, fy] = at(TRACK[s.id], t);
        s.x = ox + fx * rw; s.y = oy + fy * rh;
        s.el.style.transform = `translate3d(${s.x}px,${s.y}px,0)`;
        s.el.style.opacity = edge ? 0 : 1;
        const near = P.in && Math.hypot(P.x - s.x, P.y - s.y) < 90;
        s.el.classList.toggle("near", near);
        if (near && Math.random() < .25) bursts.push({ x: s.x + rnd(-14, 14), y: s.y + rnd(-14, 14), vx: rnd(-.6, .6), vy: rnd(-1.2, -.2), life: 1, r: rnd(1, 2.4), star: true });
      });

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#FFE7B8";
      for (const d of dust) {
        d.ph += d.sp; d.y += d.vy; d.x += Math.sin(d.ph) * .25;
        if (d.y > H + 10) { d.y = -10; d.x = rnd(0, W); }
        // dust parts around the pointer and lights up
        const dx = d.x + d.ox - P.x, dy = d.y + d.oy - P.y, dist = Math.hypot(dx, dy);
        if (P.in && dist < 150) { const f = (150 - dist) / 150; d.ox += dx / (dist || 1) * f * 2.2; d.oy += dy / (dist || 1) * f * 2.2; d.hot = Math.min(1, d.hot + f * .2); }
        d.ox *= .94; d.oy *= .94; d.hot *= .96;
        const a = .25 + .35 * (.5 + .5 * Math.sin(d.ph * 3)) + d.hot * .6;
        if (d.hot > .35) star(d.x + d.ox, d.y + d.oy, d.r * (1 + d.hot), Math.min(1, a));
        else { ctx.globalAlpha = Math.min(1, a); ctx.beginPath(); ctx.arc(d.x + d.ox, d.y + d.oy, d.r, 0, 6.28); ctx.fill(); }
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        if (b.ring) {
          b.R += (90 - b.R) * .08; b.life -= .025;
          ctx.globalAlpha = Math.max(0, b.life) * .7; ctx.strokeStyle = "#FFE7B8"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(.1, b.R), 0, 6.28); ctx.stroke();
        } else {
          b.x += b.vx; b.y += b.vy; b.vx *= .96; b.vy = b.vy * .96 + .03; b.life -= .018;
          if (b.star) star(b.x, b.y, Math.max(0, b.r * b.life) + .3, Math.max(0, b.life));
          else { ctx.globalAlpha = Math.max(0, b.life); ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(.1, b.r * b.life), 0, 6.28); ctx.fill(); }
        }
        if (b.life <= 0) bursts.splice(i, 1);
      }
      ctx.globalAlpha = 1;
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  renderRail(); renderGrid(); load();
  labelHotspots(); HERO_FX();
})();
