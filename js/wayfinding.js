/* Wayfinding (needs js/icons.js and css/theme.css). Puts an icon on each nav tab and section heading, and a
   small "you are here" pill under the top bar that names the view and the section being read, with a menu
   of the view's sections. Runs again when the view changes and when the day cards are redrawn. */
(function () {
  "use strict";
  var icon = window.TripIcon;
  if (!icon) return;
  var VIEW = {
    start: ["compass", "Start here"], deadlines: ["clock", "Deadlines"], beijing: ["gate", "Beijing"], guide: ["steering", "Guide and driver"],
    flights: ["plane", "Flights"], ready: ["passport", "Getting ready"], apps: ["phone", "Apps"], shanghai: ["tower", "Shanghai"], hotels: ["bed", "Hotels"], restaurants: ["bowl", "Restaurants"], hongkong: ["sail", "Hong Kong"],
    plan: ["calendar", "Plan the days"], budget: ["wallet", "Budget"], sources: ["book", "Sources"], brief: ["doc", "One-page brief"],
    settings: ["settings", "Settings"]
  };
  var CITY = { beijing: "c-beijing", shanghai: "c-shanghai", hongkong: "c-hong_kong" };
  /* Section heading icons: the first rule whose words match the heading wins. */
  var RULES = [
    [/not in the estimate|trap|scam|avoid/i, "warn"],
    [/which city|three cities|city feels|compare/i, "compass"],
    [/top picks|highlights|favourite/i, "star"],
    [/schedule/i, "calendar"],
    [/flight|getting there|fly/i, "plane"],
    [/where to stay|hotel|stay\b|sleep/i, "bed"],
    [/getting around|transport|metro/i, "train"],
    [/great wall|day trip|side trip|nature/i, "mountain"],
    [/luggage|baggage/i, "bag"],
    [/shop/i, "bag"],
    [/eat|food|dining|restaurant/i, "bowl"],
    [/evening|night|bars?\b|drink/i, "moon"],
    [/health|safety|law|insurance/i, "shield"],
    [/visa|entry|passport/i, "passport"],
    [/phone|internet|sim\b/i, "phone"],
    [/money|apps|pay/i, "wallet"],
    [/price|number|cost|budget|estimate|line is worked/i, "coin"],
    [/manners|language|culture|packing/i, "people"],
    [/travel+ers|reports|what .* did/i, "people"],
    [/compan|help|guide|driver/i, "steering"],
    [/ask/i, "info"],
    [/day cards|ranked|cards/i, "star"],
    [/sights|book|ticket|anchor/i, "ticket"],
    [/timeline|week|plan|calendar|when/i, "calendar"],
    [/why/i, "sparkle"],
    [/ways|options|versions|decision|choice/i, "route"],
    [/how it works|how each/i, "info"],
    [/where to look|sources|saved pages/i, "book"],
    [/picks|current/i, "check"]
  ];
  function secIcon(text) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(text)) return RULES[i][1];
    return "pin";
  }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  var topbar = document.querySelector(".topbar");
  var topH = 0;
  function measure() {
    topH = topbar ? topbar.getBoundingClientRect().height : 0;
    root.style.setProperty("--top-h", Math.round(topH) + "px");
  }

  /* ---------- icons on tabs and headings ---------- */
  function paintTabs() {
    var tabs = document.querySelectorAll(".tabs a[href^='#']");
    for (var i = 0; i < tabs.length; i++) {
      var a = tabs[i], v = VIEW[a.getAttribute("href").slice(1)];
      if (v && !a.querySelector(".ic")) a.insertAdjacentHTML("afterbegin", icon(v[0]));
    }
  }
  function headings(view) {
    var out = [], hs = view.querySelectorAll("h2");
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h.closest("dialog, .city-hero, .planner, .brief, .no-here, [hidden]:not(.view), [data-hide-hong-kong] [data-hong-kong]")) continue;
      out.push(h);
    }
    return out;
  }
  function paintHeadings(scope) {
    /* the "on this page" link lists at the top of the views get the same icons as the headings */
    var jumps = (scope || document).querySelectorAll(".jump a, nav[aria-label='On this page'] a, .r-toc a");
    for (var j = 0; j < jumps.length; j++) {
      if (!jumps[j].querySelector(".ic")) jumps[j].insertAdjacentHTML("afterbegin", icon(jumps[j].getAttribute("data-icon") || secIcon(jumps[j].textContent)));
    }
    var views = (scope || document).querySelectorAll("section.view");
    for (var i = 0; i < views.length; i++) {
      headings(views[i]).forEach(function (h) {
        if (h.querySelector(".sec-ic")) return;
        h.insertAdjacentHTML("afterbegin", "<span class=\"sec-ic\" aria-hidden=\"true\">" + icon(h.getAttribute("data-icon") || secIcon(h.textContent)) + "</span>");
      });
    }
  }

  /* ---------- the "you are here" pill ---------- */
  var bar = document.createElement("div");
  bar.className = "here no-print";
  bar.hidden = true;
  bar.innerHTML = "<div class=\"wrap\"><div class=\"here-in\">" +
    "<button type=\"button\" class=\"here-view\" data-here-top></button>" +
    "<button type=\"button\" class=\"here-sec\" aria-expanded=\"false\" aria-controls=\"here-menu\"></button></div>" +
    "<nav class=\"here-menu\" id=\"here-menu\" aria-label=\"Sections on this page\" hidden></nav></div>";
  if (topbar && topbar.parentNode) topbar.parentNode.insertBefore(bar, topbar.nextSibling);
  else document.body.insertBefore(bar, document.body.firstChild);
  var viewBtn = bar.querySelector(".here-view"), secBtn = bar.querySelector(".here-sec"), menu = bar.querySelector(".here-menu");
  var view = null, secs = [], current = -1, ticking = false;

  function activeView() { return document.querySelector("section.view:not([hidden])"); }
  function label(h) { return (h.textContent || "").replace(/\s+/g, " ").trim(); }
  function setup() {
    view = activeView();
    secs = view && view.id !== "plan" && view.id !== "brief" ? headings(view) : [];
    current = -2;
    closeMenu();
    if (!view || secs.length < 2) { bar.hidden = true; return; }
    var v = VIEW[view.id] || ["pin", (view.querySelector("h1") || {}).textContent || ""];
    bar.className = "here no-print " + (CITY[view.id] || "");
    viewBtn.innerHTML = icon(v[0]) + "<span>" + v[1] + "</span>";
    viewBtn.title = "Back to the top of " + v[1];
    menu.innerHTML = secs.map(function (h, i) {
      return "<a href=\"#" + (view.id) + "\" data-sec=\"" + i + "\">" + icon(h.getAttribute("data-icon") || secIcon(label(h))) + "<span>" + escapeHTML(label(h)) + "</span></a>";
    }).join("");
    update();
  }
  function escapeHTML(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }
  function update() {
    ticking = false;
    if (!view || secs.length < 2) return;
    var line = topH + 90, idx = -1;
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].getBoundingClientRect().top < line) idx = i; else break;
    }
    if (idx === current) return;
    current = idx;
    bar.hidden = idx < 0;
    if (idx < 0) { closeMenu(); return; }
    var h = secs[idx];
    secBtn.innerHTML = icon(h.getAttribute("data-icon") || secIcon(label(h))) + "<span>" + escapeHTML(label(h)) + "</span>" + icon("down");
    secBtn.setAttribute("aria-label", "In this page: " + label(h) + ". Show all sections");
    var links = menu.querySelectorAll("a");
    for (var j = 0; j < links.length; j++) links[j].setAttribute("aria-current", j === idx ? "true" : "false");
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  function closeMenu() { menu.hidden = true; secBtn.setAttribute("aria-expanded", "false"); }
  function goTo(el) {
    var y = el ? el.getBoundingClientRect().top + window.pageYOffset - topH - 64 : 0;
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
  }
  secBtn.addEventListener("click", function () {
    var open = menu.hidden;
    menu.hidden = !open;
    secBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { var cur = menu.querySelector("[aria-current='true']"); if (cur) cur.focus({ preventScroll: true }); }
  });
  viewBtn.addEventListener("click", function () { closeMenu(); goTo(null); });
  menu.addEventListener("click", function (e) {
    var a = e.target.closest("[data-sec]");
    if (!a) return;
    e.preventDefault();
    closeMenu();
    goTo(secs[+a.getAttribute("data-sec")]);
  });
  document.addEventListener("click", function (e) { if (!menu.hidden && !bar.contains(e.target)) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { closeMenu(); secBtn.focus(); } });

  function refresh() { measure(); paintTabs(); paintHeadings(); setup(); }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measure(); onScroll(); });
  /* the bar can wrap to a second line, also after web fonts arrive: keep the sticky offsets true */
  if (window.ResizeObserver && topbar) new ResizeObserver(measure).observe(topbar);
  window.addEventListener("hashchange", function () { setTimeout(refresh, 0); });
  document.addEventListener("trip:daycards", function () { setTimeout(refresh, 0); });
  document.addEventListener("trip:settings", refresh);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", refresh); else refresh();
  window.TripWayfinding = { refresh: refresh, iconFor: secIcon };
})();
