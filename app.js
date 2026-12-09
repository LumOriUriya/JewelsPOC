(function () {
  const params = new URLSearchParams(location.search);
  const ids = Object.keys(window.SHOPS);
  const shopId = ids.includes(params.get("shop")) ? params.get("shop") : ids[0];
  const S = window.SHOPS[shopId];
  const $ = (id) => document.getElementById(id);
  const ils = (n) => "₪" + n.toLocaleString("he-IL");
  const telHref = "tel:" + S.phone.replace(/\D/g, "");
  const catLabel = Object.fromEntries(window.CATEGORIES.map((c) => [c.id, c.label]));

  document.title = `${S.name} · ${S.tagline}`;
  const root = document.documentElement;
  root.dataset.palette = S.palette;
  if (S.hero.full) $("hero").classList.add("hero-full");

  // ---------- light / dark mode ----------
  function applyMode(mode) {
    root.dataset.mode = mode;
    localStorage.setItem("mode", mode);
    const h = S.hero[mode];
    $("heroImg").src = h.img;
    const hero = $("hero");
    hero.dataset.focus = h.focus;
    hero.dataset.mfocus = h.mfocus;
    dispatchEvent(new Event("themechange"));
  }
  applyMode(root.dataset.mode === "light" ? "light" : "dark");
  $("modeBtn").onclick = () => applyMode(root.dataset.mode === "dark" ? "light" : "dark");

  // ---------- contact (WhatsApp if configured, otherwise phone) ----------
  const WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg>';
  const PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>';
  function contact(text) {
    return S.whatsapp
      ? { href: `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`, label: "לפרטים בוואטסאפ", icon: WA, wa: true }
      : { href: telHref, label: "לפרטים: " + S.phone, icon: PHONE, wa: false };
  }
  function setLink(el, c, html) {
    el.href = c.href;
    el.innerHTML = html;
    if (c.wa) { el.target = "_blank"; el.rel = "noopener"; } else el.removeAttribute("target");
  }

  // ---------- shop content ----------
  const logo = `<b class="foil">${S.name}</b><small>${S.nameEn}</small>`;
  $("logo").innerHTML = logo;
  $("footLogo").innerHTML = logo;
  $("heroKicker").textContent = S.tagline;
  $("heroTitle").textContent = S.heroTitle;
  $("heroText").textContent = S.heroText;
  const stars = "★★★★★";
  const reviewsTxt = S.googleReviews ? `${S.googleReviews}+ ביקורות` : "ביקורות";
  $("heroRating").innerHTML = `<span class="stars">${stars}</span><span><b>${S.googleRating}</b> בגוגל · ${reviewsTxt}</span>`;
  $("aboutTitle").textContent = `${S.name}, ${S.city}`;
  $("aboutText").textContent = S.about;
  $("factRating").textContent = S.googleRating;
  $("factReviews").textContent = S.googleReviews ? S.googleReviews + "+" : "—";
  $("score").textContent = S.googleRating;
  $("scoreText").textContent = S.googleReviews
    ? `יותר מ-${S.googleReviews} לקוחות דירגו אותנו בגוגל. כאן יוצגו הביקורות שלהם.`
    : "כאן יוצגו ביקורות הלקוחות מגוגל.";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapsQuery);
  $("reviewsLink").href = mapsUrl;
  $("visitNav").href = mapsUrl;
  $("map").src = "https://maps.google.com/maps?q=" + encodeURIComponent(S.mapsQuery) + "&output=embed&hl=iw";
  $("visitAddress").textContent = S.address;
  $("hours").innerHTML = S.hours.map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join("");
  $("footTag").textContent = S.tagline;
  $("footAddr").textContent = S.address;
  $("footHours").textContent = S.hours.slice(0, 2).map(([d, h]) => `${d} ${h}`).join(" · ");
  $("footPhone").textContent = S.phone;
  $("footPhone").href = telHref;
  $("year").textContent = new Date().getFullYear();

  const general = contact(`שלום ${S.name}, אשמח לקבל פרטים`);
  setLink($("headerCta"), general, S.whatsapp ? "וואטסאפ" : S.phone);
  setLink($("visitCall"), general, general.icon + general.label);
  setLink($("bespokeCta"), contact(`שלום ${S.name}, אשמח לקבוע פגישת עיצוב אישי`), "לקביעת פגישת עיצוב");
  setLink($("fab"), general, general.icon);
  if (general.wa) $("fab").classList.add("wa");

  // admin account button: shows "connected" when LumOriUriya is signed in (session saved by supabase-js)
  (function account() {
    const btn = $("acctBtn");
    btn.addEventListener("click", () => localStorage.setItem("adminShop", shopId));
    try {
      const ref = new URL(window.DB.url).hostname.split(".")[0];
      const sess = JSON.parse(localStorage.getItem(`sb-${ref}-auth-token`) || "null");
      const email = (sess?.user?.email || "").toLowerCase();
      if (email === "lumoriuriya@gmail.com" && sess.expires_at * 1000 > Date.now() - 7 * 864e5) {
        btn.classList.add("on");
        $("acctLabel").textContent = "ניהול";
        btn.title = `מחובר: ${email}`;
        const pic = sess.user.user_metadata?.avatar_url;
        if (pic) btn.querySelector("svg").outerHTML = `<img src="${pic}" alt="" referrerpolicy="no-referrer" />`;
      }
    } catch (e) {}
  })();

  // header turns solid after the hero
  const header = $("header");
  const onScroll = () => header.classList.toggle("solid", scrollY > innerHeight * 0.85);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- categories ----------
  let cat = "all";
  $("cats").innerHTML = window.CATEGORIES.filter((c) => c.img)
    .map((c) => `<button class="cat reveal" data-cat="${c.id}"><img src="${c.img}" alt="${c.label}" loading="lazy" />
      <span class="cat-label"><span><small>${c.en}</small><b>${c.label}</b></span><i>←</i></span></button>`)
    .join("");
  $("cats").addEventListener("click", (e) => {
    const b = e.target.closest(".cat");
    if (!b) return;
    cat = b.dataset.cat;
    render();
    $("collection").scrollIntoView({ behavior: "smooth" });
  });

  // ---------- collection ----------
  function render() {
    $("tabs").innerHTML = window.CATEGORIES
      .map((c) => `<button class="tab${c.id === cat ? " on" : ""}" data-id="${c.id}">${c.label}</button>`).join("");
    const list = window.PRODUCTS.filter((p) => cat === "all" || p.cat === cat);
    $("grid").innerHTML = list.map((p) => `
      <article class="card reveal" data-id="${p.id}">
        <div class="card-media">
          ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ""}
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="card-cta">לפרטים ותיאום מדידה</span>
        </div>
        <div class="card-info">
          <div><h3>${p.name}</h3><p class="meta">${p.metal}${p.stone ? " · " + p.stone : ""}</p></div>
          <span class="price">${ils(p.price)}</span>
        </div>
      </article>`).join("");
    observe();
  }
  $("tabs").addEventListener("click", (e) => {
    const t = e.target.closest(".tab");
    if (t) { cat = t.dataset.id; render(); }
  });

  // ---------- product modal ----------
  const modal = $("modal");
  $("grid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const p = window.PRODUCTS.find((x) => x.id === +card.dataset.id);
    $("modalImg").src = p.img;
    $("modalImg").alt = p.name;
    $("modalCat").textContent = catLabel[p.cat];
    $("modalName").textContent = p.name;
    $("modalPrice").textContent = ils(p.price);
    $("modalSpecs").innerHTML = [["מתכת", p.metal], p.stone && ["אבנים", p.stone], ["תעודה", "כלולה"], ["זמינות", "במלאי בחנות"]]
      .filter(Boolean).map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join("");
    const c = contact(`שלום, ראיתי באתר את "${p.name}" (${ils(p.price)}) ואשמח לפרטים`);
    setLink($("modalCta"), c, c.icon + c.label);
    modal.showModal();
  });
  $("modalClose").onclick = () => modal.close();
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  // ---------- reveal on scroll ----------
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  function observe() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 0.08 + "s";
      io.observe(el);
    });
  }
  document.querySelectorAll(".values-grid > div, .about-text, .about-media, .bespoke-text, .faq > div").forEach((el) => el.classList.add("reveal"));
  // Load the catalog from "LumOU DB" (this shop's schema). Falls back to data.js if unreachable.
  async function loadProducts() {
    try {
      const r = await fetch(`${window.DB.url}/rest/v1/products?select=*&active=eq.true&order=sort.asc,id.asc`, {
        headers: { apikey: window.DB.key, Authorization: `Bearer ${window.DB.key}`, "Accept-Profile": S.schema },
      });
      if (!r.ok) throw new Error(r.status);
      const rows = await r.json();
      if (rows.length) {
        window.PRODUCTS = rows.map((x) => ({ id: x.id, name: x.name, cat: x.category, metal: x.metal, stone: x.stone, price: x.price, tag: x.tag || "", img: x.img }));
      }
    } catch (e) {
      console.warn("catalog: using built-in demo data", e);
    }
    render();
  }
  loadProducts();
})();
