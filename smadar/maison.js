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
  setInterval(() => { ann[ai].classList.remove("on"); ai = (ai + 1) % ann.length; ann[ai].classList.add("on"); }, 4200);

  // ---------- header + drawer ----------
  const hdr = $("hdr");
  const onScroll = () => {
    hdr.classList.toggle("solid", scrollY > innerHeight * 0.75 || $("drawer").classList.contains("open"));
    hdr.classList.toggle("top", scrollY < 36); // stay below the announcement bar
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
  const SRC = "../video/smadar-hero.mp4";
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
  setLink($("callLink"), general, S.whatsapp ? "תיאום פגישה בוואטסאפ" : "תיאום פגישה · " + S.phone);
  setLink($("bespokeCta"), contact("שלום סמדר תכשיטים, אשמח לתאם פגישת עיצוב אישי"), "לתיאום פגישת עיצוב");
  setLink($("fab"), general, general.icon);
  if (general.wa) $("fab").classList.add("wa");

  // ---------- categories ----------
  $("cats").innerHTML = Object.keys(CAT).map((c) => `
    <a class="cat reveal" href="#collection" data-cat="${c}">
      <div class="cat-media"><img src="${asset(CAT_IMG[c])}" alt="${CAT[c]}" loading="lazy" /></div>
      <div class="cat-name"><b>${CAT[c]}</b><small>${CAT_EN[c]}</small></div>
    </a>`).join("");

  // ---------- products ----------
  let products = (window.PRODUCTS || []).map((p) => ({ ...p }));
  let cat = "all";
  const card = (p) => `
    <article class="card reveal" data-id="${p.id}">
      <div class="card-media">${p.tag ? `<span class="badge">${esc(p.tag)}</span>` : ""}<img src="${esc(asset(p.img))}" alt="${esc(p.name)}" loading="lazy" /></div>
      <div class="card-info"><h3>${esc(p.name)}</h3><p class="mat">${esc(p.metal)}${p.stone ? " · " + esc(p.stone) : ""}</p><span class="price">${ils(p.price)}</span></div>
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
  const step = () => ($("rail").querySelector(".card")?.offsetWidth || 300) + 20;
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
    renderRail(); renderGrid();
  }

  // ---------- product dialog ----------
  const pd = $("pd");
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (!c) return;
    const p = products.find((x) => String(x.id) === c.dataset.id);
    if (!p) return;
    $("pdImg").src = asset(p.img); $("pdImg").alt = p.name;
    $("pdCat").textContent = CAT_EN[p.cat] || "";
    $("pdName").textContent = p.name;
    $("pdPrice").textContent = ils(p.price);
    $("pdSpecs").innerHTML = [["קטגוריה", CAT[p.cat]], ["מתכת", p.metal], p.stone && ["אבנים", p.stone], ["תעודה", "כלולה"], ["זמינות", "בבוטיק, אחוזה 109"]]
      .filter(Boolean).map(([k, v]) => `<li><span>${k}</span><span>${esc(v)}</span></li>`).join("");
    const ct = contact(`שלום, ראיתי באתר את "${p.name}" (${ils(p.price)}) ואשמח לפרטים`);
    setLink($("pdCta"), ct, ct.icon + ct.label);
    pd.showModal();
  });
  $("pdX").onclick = () => pd.close();
  pd.addEventListener("click", (e) => { if (e.target === pd) pd.close(); });

  // ---------- reveal + parallax ----------
  const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.12 });
  function observe() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 0.09 + "s"; io.observe(el); });
  }
  const qImg = document.querySelector(".quote img");
  if (!reduce) addEventListener("scroll", () => {
    const r = qImg.parentElement.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) qImg.style.transform = `translateY(${(r.top / innerHeight) * -60}px)`;
  }, { passive: true });

  renderRail(); renderGrid(); load();
})();
