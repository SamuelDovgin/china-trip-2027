/* share.js - the address bar follows what is on screen, so a copied link opens at that tab or section
   and previews as it.

   Everything after "#" stays in the browser: the server never sees it, and Apple's link previewer runs no
   scripts, so every index.html#tab link previews alike. The published site therefore has a small page per
   tab and section (tools/share_pages.py), each with its own title and picture, and window.TRIP_SHARE lists
   them: id -> [title, description, picture]. The address is then …/shanghai or …/sh-shop, and the same
   preview tags are written into this page for share sheets that read the open page. Opened from disk or a
   local server there is no list, and only the "#section" part of the address follows the scrolling. */
(function () {
  "use strict";
  if (!window.TripAddressId) return; /* app.js did not run, so there is nothing to follow */
  var pages = window.TRIP_SHARE || null;
  var root = document.documentElement;
  var topbar = document.querySelector(".topbar");

  function el(id) { return id ? document.getElementById(id) : null; }
  function activeView() { return document.querySelector("section.view:not([hidden])"); }

  /* The blocks of a view that have an id and a heading of their own, in page order. As in wayfinding.js,
     the planner and the one-page brief count as one place each. */
  function sections(view) {
    var out = [];
    if (view.id === "plan" || view.id === "brief") return out;
    Array.prototype.forEach.call(view.querySelectorAll("h2"), function (h) {
      var block = h.closest("[id]");
      if (block && block !== view && out.indexOf(block) < 0 && block.getClientRects().length) out.push(block);
    });
    return out;
  }

  /* The view on screen and the block being read in it. */
  function reading() {
    var view = activeView();
    if (!view) return null;
    var height = window.innerHeight, line = (topbar ? topbar.offsetHeight : 0) + 90;
    var atEnd = window.pageYOffset + height >= root.scrollHeight - 4;
    /* Keep the name the address already has while that block still starts near the top of the screen, or is
       anywhere on screen at the very end of the page, where it cannot be scrolled any higher. */
    var named = el(window.TripAddressId());
    if (named && named !== view && view.contains(named) && named.getClientRects().length) {
      var top = named.getBoundingClientRect().top;
      if (top > -20 && top < (atEnd ? height : line + 90)) return { view: view.id, id: named.id };
    }
    var list = sections(view), id = view.id;
    for (var i = 0; i < list.length; i++) {
      var y = list[i].getBoundingClientRect().top;
      if (y < line || (atEnd && y < height)) id = list[i].id; else break;
    }
    return { view: view.id, id: id };
  }

  /* ---------- the address, the page title and the preview tags ---------- */
  var tags = ['meta[property="og:title"]', 'meta[property="og:description"]', 'meta[name="description"]',
    'meta[property="og:url"]', 'meta[property="og:image"]', 'meta[property="og:image:type"]',
    'meta[property="og:image:width"]', 'meta[property="og:image:height"]', 'meta[name="twitter:card"]']
    .map(function (q) { return document.querySelector(q); });
  var home = tags.map(function (tag) { return tag ? tag.content : ""; });
  var homeTitle = document.title;

  /* The same values tools/share_pages.py writes into that page: a small picture asks for the small card.
     The apple-touch-icon stays as it is, so "Add to Home Screen" always gets the hub's own icon. */
  function describe(at) {
    if (!pages) return;
    var id = pages[at.id] ? at.id : at.view, page = pages[id], base = home[3], values = home;
    if (page) {
      var small = page[2].indexOf("brand/thumb/") === 0;
      values = [page[0], page[1], page[1], base + id, base + page[2],
        /\.png$/.test(page[2]) ? "image/png" : "image/jpeg",
        small ? "144" : home[6], small ? "144" : home[7], small ? "summary" : home[8]];
    }
    document.title = page ? page[0] : homeTitle;
    tags.forEach(function (tag, i) { if (tag) tag.content = values[i]; });
  }

  function address(at) {
    if (!pages) return "#" + at.id;
    if (pages[at.id]) return at.id;
    if (at.id === "start") return "./";
    /* something with no page of its own: preview as its tab, and still open at the same place */
    return (pages[at.view] ? at.view : "./") + "#" + at.id;
  }

  /* Leave the address alone until the page has loaded (or the reader takes over): the browser needs the
     "#section" it was opened with to jump there, and until then the page is still being built around it. */
  var ready = false, timer = 0;
  function sync() {
    if (!ready || document.querySelector("dialog[open]")) return;
    var hash = (location.hash || "").slice(1);
    if (hash && !el(hash)) return; /* a pop-up's own address, such as #price-check */
    var at = reading();
    if (!at || (!pages && at.id === "start" && !hash)) return;
    describe(at);
    var url = address(at);
    if (new URL(url, location.href).href !== location.href) history.replaceState(history.state, "", url);
  }
  /* After the scrolling stops, so a fling down the page rewrites the address once. */
  function later(ms) { clearTimeout(timer); timer = setTimeout(sync, ms); }

  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (name) {
    window.addEventListener(name, function () { ready = true; }, { passive: true });
  });
  window.addEventListener("load", function () { setTimeout(function () { ready = true; sync(); }, 0); });
  window.addEventListener("scroll", function () { later(250); }, { passive: true });
  window.addEventListener("hashchange", function () { later(0); }); /* app.js sends one for Back too */
  document.addEventListener("trip:settings", function () { later(0); });
})();
