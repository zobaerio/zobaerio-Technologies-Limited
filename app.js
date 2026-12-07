// Zobaerio Technologies Limited — rendering + interactions.
// All content comes from SITE_DATA in data.js (interim content management).
(function () {
  "use strict";
  var D = window.SITE_DATA;
  if (!D) return;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function gradStyle(p) { return "--g1:" + p.gradient[0] + ";--g2:" + p.gradient[1]; }
  function statusClass(status) {
    if (status === "Live") return "live";
    if (status === "In Development") return "dev";
    if (status === "Upcoming") return "upcoming";
    return "experimental";
  }
  function fmtDate(iso) {
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }
  function productById(id) {
    for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) return D.products[i];
    return null;
  }
  function articleById(id) {
    for (var i = 0; i < D.news.length; i++) if (D.news[i].id === id) return D.news[i];
    return null;
  }

  var ICONS = {
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3Z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5M16 4.7a3.5 3.5 0 0 1 0 6.6M17.5 15.3c2 .6 3.5 2.1 4 4.7"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 5h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4M12 14v3M8 21h8M10 17h4l.7 4H9.3L10 17Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16.9v2.6a2 2 0 0 1-2.2 2A19.5 19.5 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h2.6a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 10.9a16 16 0 0 0 5 5l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  };
  var SOCIAL_ICONS = {
    GitHub: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8.1h4.56V23H.22V8.1ZM8.34 8.1h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.23h-4.55v-7.3c0-1.74-.03-3.98-2.43-3.98-2.43 0-2.8 1.9-2.8 3.86V23H8.34V8.1Z"/></svg>',
    Facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 12.07C23.5 5.4 18.1 0 11.43 0 4.76 0-.64 5.4-.64 12.07-.64 18.1 3.76 23.09 9.56 24v-8.44H6.5v-3.49h3.06V9.41c0-3.02 1.8-4.7 4.55-4.7 1.32 0 2.7.24 2.7.24v2.97h-1.52c-1.5 0-1.96.93-1.96 1.89v2.26h3.34l-.53 3.49h-2.81V24c5.8-.91 10.17-5.9 10.17-11.93Z" transform="translate(0.64) scale(0.97)"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z"/></svg>',
  };

  /* ---------- Shared: header/footer dynamic bits ---------- */
  function initChrome() {
    $all(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

    var fp = $(".js-footer-products");
    if (fp) {
      fp.innerHTML = D.products.map(function (p) {
        return '<li><a href="product.html?id=' + esc(p.id) + '">' + esc(p.name) + "</a></li>";
      }).join("");
    }
    var fs = $(".js-footer-services");
    if (fs) {
      fs.innerHTML = D.services.map(function (s) {
        return '<li><a href="index.html#divisions">' + esc(s) + "</a></li>";
      }).join("");
    }
    var soc = $(".js-socials");
    if (soc) {
      soc.innerHTML = D.socials.map(function (s) {
        return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.name) + '">' + (SOCIAL_ICONS[s.name] || "") + "</a>";
      }).join("");
    }

    // Header scroll state
    var header = $(".site-header");
    function onScroll() { header && header.classList.toggle("scrolled", window.scrollY > 24); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile nav
    var toggle = $(".nav-toggle");
    var nav = $(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      $all(".main-nav a").forEach(function (a) {
        a.addEventListener("click", function () {
          if (!a.parentElement.classList.contains("has-dropdown")) nav.classList.remove("open");
        });
      });
    }
    // Dropdown tap support (mobile / touch)
    $all(".has-dropdown > a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (window.innerWidth <= 1024) {
          e.preventDefault();
          a.parentElement.classList.toggle("open");
        }
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealObserver = null;
  function watchReveals() {
    var els = $all(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("visible"); revealObserver.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
    }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Count-up ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1500, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function watchCounters() {
    var nums = $all(".stat-num[data-count]");
    if (!nums.length) return;
    if (!("IntersectionObserver" in window)) { nums.forEach(countUp); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Card templates ---------- */
  function cardMedia(p, lazy) {
    if (p.image) {
      return '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' product visual" ' +
        (lazy ? 'loading="lazy" decoding="async"' : "") + ">";
    }
    return '<span class="mono-fallback" aria-hidden="true">' + esc(p.monogram) + "</span>";
  }
  function productCard(p, delay) {
    return (
      '<a class="product-card reveal" style="' + gradStyle(p) + (delay ? ";--d:" + delay + "s" : "") + '" href="product.html?id=' + esc(p.id) + '" aria-label="' + esc(p.name) + " — view product details\">" +
        '<span class="card-img">' + cardMedia(p, true) +
          '<span class="status-badge ' + statusClass(p.status) + '">' + esc(p.status) + "</span></span>" +
        '<span class="card-body">' +
          '<span class="card-title-row"><span class="logo-chip">' + esc(p.monogram) + "</span><h3>" + esc(p.name) + "</h3></span>" +
          '<span class="card-tagline">' + esc(p.tagline) + "</span>" +
          '<span class="card-cat">' + esc(p.category) + "</span>" +
        "</span>" +
        '<span class="card-arrow" aria-hidden="true">→</span>' +
      "</a>"
    );
  }
  function ecoCard(p, delay) {
    var chips = p.features.slice(0, 6).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
    var links = '<a class="text-link" href="product.html?id=' + esc(p.id) + '">Explore Product →</a>';
    if (p.url) links += '<a class="text-link" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.linkLabel || "Official Website") + " ↗</a>";
    return (
      '<article class="eco-card glass reveal" style="' + gradStyle(p) + (delay ? ";--d:" + delay + "s" : "") + '">' +
        '<span class="card-title-row"><span class="logo-chip">' + esc(p.monogram) + "</span><h3>" + esc(p.name) + "</h3>" +
        '<span class="status-badge ' + statusClass(p.status) + '" style="position:static;margin-left:auto">' + esc(p.status) + "</span></span>" +
        '<span class="card-cat">' + esc(p.category) + "</span>" +
        '<p class="positioning">' + esc(p.positioning) + "</p>" +
        '<p class="desc">' + esc(p.description) + "</p>" +
        '<ul class="chip-list">' + chips + "</ul>" +
        '<span class="card-links">' + links + "</span>" +
      "</article>"
    );
  }
  function newsCard(a, delay) {
    return (
      '<a class="news-card glass reveal" style="' + (delay ? "--d:" + delay + "s" : "") + '" href="article.html?id=' + esc(a.id) + '" aria-label="Read article: ' + esc(a.title) + '">' +
        '<span class="n-img"><img src="' + esc(a.cover) + '" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="n-body">' +
          '<span class="n-meta"><span class="n-cat">' + esc(a.category) + '</span><span class="n-date">' + esc(fmtDate(a.date)) + "</span></span>" +
          "<h3>" + esc(a.title) + "</h3><p>" + esc(a.excerpt) + "</p>" +
          '<span class="read-more">Read More →</span>' +
        "</span></a>"
    );
  }

  /* ---------- Page: home ---------- */
  function initHome() {
    var stats = $("#stats-panel");
    if (stats) {
      stats.innerHTML = D.stats.map(function (s) {
        return '<div class="stat"><span class="stat-icon">' + (ICONS[s.icon] || ICONS.chip) + "</span>" +
          '<span><span class="stat-num" data-count="' + s.value + '" data-suffix="' + esc(s.suffix) + '">0</span>' +
          '<span class="stat-label" style="display:block">' + esc(s.label) + "</span></span></div>";
      }).join("");
    }
    var showcase = $("#showcase-grid");
    if (showcase) showcase.innerHTML = D.products.filter(function (p) { return p.showcase; })
      .map(function (p, i) { return productCard(p, (i % 6) * 0.06); }).join("");

    var eco = $("#ecosystem-grid");
    if (eco) {
      var ecoList = D.products.filter(function (p) { return p.ecosystem; });
      var ecoCats = [];
      ecoList.forEach(function (p) { if (ecoCats.indexOf(p.category) === -1) ecoCats.push(p.category); });
      var ecoWrap = $("#eco-filters");
      function renderEco(cat) {
        eco.innerHTML = ecoList.filter(function (p) { return cat === "All" || p.category === cat; })
          .map(function (p, i) { return ecoCard(p, (i % 2) * 0.08); }).join("");
        watchReveals();
      }
      if (ecoWrap) {
        ecoWrap.innerHTML = ["All"].concat(ecoCats).map(function (v) {
          return '<button type="button" class="chip-btn' + (v === "All" ? " active" : "") + '" data-value="' + esc(v) + '">' + esc(v) + "</button>";
        }).join("");
        $all(".chip-btn", ecoWrap).forEach(function (b) {
          b.addEventListener("click", function () {
            $all(".chip-btn", ecoWrap).forEach(function (x) { x.classList.remove("active"); });
            b.classList.add("active");
            renderEco(b.getAttribute("data-value"));
          });
        });
      }
      renderEco("All");
    }

    var up = $("#upcoming-grid");
    if (up) up.innerHTML = D.products.filter(function (p) { return p.status === "Upcoming"; })
      .map(function (p, i) { return productCard(p, i * 0.08); }).join("");

    var div = $("#divisions-grid");
    if (div) div.innerHTML = D.divisions.map(function (d, i) {
      var hues = [["#1d7dff", "#38bdf8"], ["#818cf8", "#2ea6ff"], ["#f59e0b", "#f97316"], ["#34d399", "#0ea5e9"], ["#e879f9", "#8b5cf6"], ["#38bdf8", "#6366f1"], ["#facc15", "#fb923c"]];
      var g = hues[i % hues.length];
      return '<div class="division-tile glass reveal" style="--d:' + (i % 4) * 0.06 + 's"><span class="d-mark" style="background:linear-gradient(135deg,' + g[0] + "," + g[1] + ')">' + esc(d.name.replace("Zobaerio ", "").charAt(0)) + "</span><h3>" + esc(d.name) + "</h3><p>" + esc(d.blurb) + "</p></div>";
    }).join("");

    var focus = $("#focus-list");
    if (focus) focus.innerHTML = D.company.focusAreas.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");

    var newsPrev = $("#news-preview");
    if (newsPrev) {
      var sorted = D.news.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      newsPrev.innerHTML = sorted.slice(0, 3).map(function (a, i) { return newsCard(a, i * 0.08); }).join("");
    }

    // Hero parallax on mousemove
    var heroBg = $(".hero-bg");
    var hero = $(".hero");
    if (heroBg && hero && window.matchMedia("(pointer: fine)").matches) {
      hero.addEventListener("mousemove", function (e) {
        var x = (e.clientX / window.innerWidth - 0.5) * 14;
        var y = (e.clientY / window.innerHeight - 0.5) * 10;
        heroBg.style.transform = "translate(" + -x + "px," + -y + "px) scale(1.03)";
      });
    }

    // Contact form → opens the visitor's email app with a pre-filled message.
    var form = $("#contact-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = $("#cf-name").value.trim(), email = $("#cf-email").value.trim(), msg = $("#cf-msg").value.trim();
        var subject = encodeURIComponent("Business inquiry from " + name);
        var body = encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")");
        window.location.href = "mailto:" + D.company.email + "?subject=" + subject + "&body=" + body;
      });
    }
    watchCounters();
  }

  /* ---------- Page: products ---------- */
  function initProducts() {
    var grid = $("#all-products");
    if (!grid) return;
    var cats = [];
    D.products.forEach(function (p) { if (cats.indexOf(p.category) === -1) cats.push(p.category); });
    var statuses = ["Live", "In Development", "Upcoming", "Experimental"];
    var catWrap = $("#filter-categories"), stWrap = $("#filter-statuses");
    var activeCat = "All", activeStatus = "All";

    function chipRow(wrap, values, cb) {
      wrap.innerHTML = ["All"].concat(values).map(function (v) {
        return '<button type="button" class="chip-btn' + (v === "All" ? " active" : "") + '" data-value="' + esc(v) + '">' + esc(v) + "</button>";
      }).join("");
      $all(".chip-btn", wrap).forEach(function (b) {
        b.addEventListener("click", function () {
          $all(".chip-btn", wrap).forEach(function (x) { x.classList.remove("active"); });
          b.classList.add("active");
          cb(b.getAttribute("data-value"));
          render();
        });
      });
    }
    function render() {
      var list = D.products.filter(function (p) {
        return (activeCat === "All" || p.category === activeCat) &&
               (activeStatus === "All" || p.status === activeStatus);
      });
      grid.innerHTML = list.length
        ? list.map(function (p, i) { return productCard(p, (i % 4) * 0.05); }).join("")
        : '<p class="empty-msg glass">No products match the selected filters yet.</p>';
      watchReveals();
    }
    chipRow(catWrap, cats, function (v) { activeCat = v; });
    chipRow(stWrap, statuses, function (v) { activeStatus = v; });
    render();
  }

  /* ---------- Page: product detail ---------- */
  function initProductDetail() {
    var wrap = $("#product-detail");
    if (!wrap) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var p = id ? productById(id) : null;
    if (!p) {
      wrap.innerHTML = '<div class="container section" style="text-align:center">' +
        "<h1 style='font-size:2.2rem;margin-bottom:14px'>Product not found</h1>" +
        "<p style='color:var(--muted);margin-bottom:28px'>We could not find the product you are looking for. It may have been moved or renamed.</p>" +
        '<a class="btn btn-primary" href="products.html">Browse All Products →</a></div>';
      document.title = "Product Not Found | Zobaerio Technologies Limited";
      return;
    }
    document.title = p.name + " | Zobaerio Technologies Limited";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", p.name + " — " + p.tagline + ". " + p.description);
    var features = p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
    var siteBtn = p.url
      ? '<a class="btn btn-primary" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + (p.linkLabel === "View on GitHub" ? "View on GitHub ↗" : "Visit Official Website ↗") + "</a>"
      : "";
    var upcomingNote = p.status === "Upcoming"
      ? '<p class="form-note" style="font-size:0.92rem">This is a planned product concept from Zobaerio Technologies Limited. It has not launched yet — follow our News &amp; Insights for development updates.</p>'
      : "";
    wrap.innerHTML =
      '<div class="detail-hero"><div class="container">' +
        '<p class="breadcrumb"><a href="index.html">Home</a> · <a href="products.html">Products</a> · ' + esc(p.name) + "</p>" +
        '<div class="detail-media" style="' + gradStyle(p) + '">' + cardMedia(p, false) + "</div>" +
        '<div class="detail-head"><span class="logo-chip" style="' + gradStyle(p) + '">' + esc(p.monogram) + "</span>" +
          "<div><h1>" + esc(p.name) + '</h1><p class="tagline">' + esc(p.tagline) + "</p></div></div>" +
        '<div class="badge-row"><span class="badge status-' + statusClass(p.status) + '">' + esc(p.status) + '</span><span class="badge">' + esc(p.category) + "</span></div>" +
        '<p class="detail-positioning">“' + esc(p.positioning) + "”</p>" +
        '<p class="detail-desc">' + esc(p.description) + "</p>" +
        '<div class="detail-actions">' + siteBtn + '<a class="btn btn-ghost" href="products.html">← Back to Products</a></div>' +
        upcomingNote +
      "</div></div>" +
      '<section class="section" style="padding-top:56px"><div class="container">' +
        '<div class="section-head"><span class="eyebrow">Capabilities</span><h2>Features &amp; Capabilities</h2></div>' +
        '<ul class="chip-list" style="gap:10px">' + features + "</ul>" +
      "</div></section>";
  }

  /* ---------- Page: news ---------- */
  function initNews() {
    var grid = $("#news-grid");
    if (!grid) return;
    var chips = $("#news-categories");
    var search = $("#news-search");
    var activeCat = "All", query = "";
    chips.innerHTML = ["All"].concat(D.newsCategories).map(function (c) {
      return '<button type="button" class="chip-btn' + (c === "All" ? " active" : "") + '" data-value="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
    $all(".chip-btn", chips).forEach(function (b) {
      b.addEventListener("click", function () {
        $all(".chip-btn", chips).forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        activeCat = b.getAttribute("data-value");
        render();
      });
    });
    if (search) search.addEventListener("input", function () { query = search.value.trim().toLowerCase(); render(); });
    function render() {
      var list = D.news.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).filter(function (a) {
        var okCat = activeCat === "All" || a.category === activeCat;
        var okQ = !query || (a.title + " " + a.excerpt + " " + a.category).toLowerCase().indexOf(query) !== -1;
        return okCat && okQ;
      });
      grid.innerHTML = list.length
        ? list.map(function (a, i) { return newsCard(a, (i % 3) * 0.06); }).join("")
        : '<p class="empty-msg glass">No articles match your search yet. Try another keyword or category.</p>';
      watchReveals();
    }
    render();
  }

  /* ---------- Page: article ---------- */
  function initArticle() {
    var wrap = $("#article-wrap");
    if (!wrap) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var a = id ? articleById(id) : null;
    if (!a) {
      wrap.innerHTML = '<div style="text-align:center">' +
        "<h1 style='font-size:2.2rem;margin-bottom:14px'>Article not found</h1>" +
        "<p style='color:var(--muted);margin-bottom:28px'>We could not find the article you are looking for.</p>" +
        '<a class="btn btn-primary" href="news.html">Browse News &amp; Insights →</a></div>';
      document.title = "Article Not Found | Zobaerio Technologies Limited";
      return;
    }
    document.title = a.title + " | Zobaerio Technologies Limited";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", a.excerpt);
    wrap.innerHTML =
      '<p class="breadcrumb"><a href="index.html">Home</a> · <a href="news.html">News &amp; Insights</a></p>' +
      '<div class="n-meta"><span class="n-cat">' + esc(a.category) + '</span><span class="n-date">' + esc(fmtDate(a.date)) + "</span></div>" +
      "<h1>" + esc(a.title) + "</h1>" +
      '<div class="article-cover"><img src="' + esc(a.cover) + '" alt=""></div>' +
      '<div class="article-body">' + a.body.map(function (para) { return "<p>" + esc(para) + "</p>"; }).join("") + "</div>" +
      '<div style="margin-top:36px"><a class="btn btn-ghost" href="news.html">← Back to News &amp; Insights</a></div>';
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initChrome();
    var page = document.body.getAttribute("data-page");
    if (page === "home") initHome();
    if (page === "products") initProducts();
    if (page === "product") initProductDetail();
    if (page === "news") initNews();
    if (page === "article") initArticle();
    watchReveals();
  });
})();
