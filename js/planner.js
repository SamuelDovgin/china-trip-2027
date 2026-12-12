/* Day planner (#plan): mix-and-match cards for each day of the trip.
   Cards come from js/planner-data.js (built by tools/build_planner.py from data/cards/).
   The plan lives in this browser (localStorage) and can be saved to and loaded from a plan file. */
(function () {
  "use strict";
  var P = window.TRIP_PLANNER, Settings = window.TripSettings;
  var root = document.getElementById("planner");
  if (!P || !root) return;
  var icon = window.TripIcon || function () { return ""; };
  var BASE = window.PLANNER_BASE || "";
  var KEY = "china27-planner-v1";
  var LOCAL = location.protocol === "file:";

  /* ---------- fixed vocab ---------- */
  var SLOTS = [
    { id: "morning", label: "Morning", hint: "Breakfast, brunch or coffee", icon: "cup", types: ["eat"] },
    { id: "midday", label: "Midday", hint: "The day's one plan", icon: "flag", types: ["do", "trip", "classic", "event"] },
    { id: "afternoon", label: "Afternoon", hint: "A district, market or mall to wander", icon: "walk", types: ["wander", "do", "event"] },
    { id: "dinner", label: "Dinner", hint: "Where to eat", icon: "bowl", types: ["eat"] },
    { id: "night", label: "Evening", hint: "Drinks, night markets, views", icon: "moon", types: ["night", "event"] }
  ];
  var SLOT = {};
  SLOTS.forEach(function (s) { SLOT[s.id] = s; });
  /* A dinner cruise (a card whose boat block serves dinner) also fits the dinner slot, which comes before the evening. */
  function fitsSlot(c, s) { return s.types.indexOf(c.type) >= 0 || (s.id === "dinner" && !!(c.boat && c.boat.dinner)); }
  var TYPES = {
    "do": { label: "Do", plural: "Things to do", icon: "flag" },
    wander: { label: "Wander", plural: "Wander and shop", icon: "walk" },
    eat: { label: "Eat", plural: "Food", icon: "bowl" },
    night: { label: "Evening", plural: "Evenings", icon: "moon" },
    trip: { label: "Day trip", plural: "Day trips", icon: "mountain" },
    classic: { label: "Classic", plural: "Classics with a guide", icon: "temple" },
    event: { label: "Event", plural: "Events and seasonal", icon: "party" },
    hotel: { label: "Hotel", plural: "Hotels", icon: "bed" }
  };
  var TYPE_ORDER = ["do", "wander", "eat", "night", "trip", "classic", "event", "hotel"];
  var TAG_ICON = {
    art: "frame", design: "frame", shopping: "bag", mall: "building", streetwear: "shirt", market: "stall",
    "night-market": "stall", "food-crawl": "bowl", cafe: "cup", breakfast: "cup", brunch: "cup", splurge: "gem",
    rooftop: "building", cocktails: "cocktail", view: "eye", boat: "boat", nature: "leaf", photo: "camera",
    hanfu: "fan", karaoke: "mic", "live-music": "music", character: "sparkle", festival: "party", temple: "temple",
    history: "temple", guided: "flag", "rainy-day": "umbrella", "monday-ok": "calendar", "late-night": "moon",
    "local-favourite": "star", touristy: "people", chiikawa: "sparkle", snoopy: "sparkle", jewelry: "gem",
    speakeasy: "cocktail", "craft-beer": "cup"
  };
  var TAG_LABEL = {
    "night-market": "Night market", "food-crawl": "Food crawl", "rainy-day": "Rainy day", "monday-ok": "Open Mondays",
    "late-night": "Late night", "local-favourite": "Local favourite", "live-music": "Live music",
    chiikawa: "Chiikawa", snoopy: "Snoopy", jewelry: "Jewelry markets", "craft-beer": "Craft beer"
  };
  var PICK = {
    metro: { label: "Metro", icon: "train" }, car: { label: "Taxi or DiDi", icon: "car" }, either: { label: "Metro or taxi", icon: "route" },
    driver: { label: "Hired driver", icon: "steering" }, walk: { label: "Walk", icon: "walk" }, ferry: { label: "Ferry", icon: "ferry" }
  };
  var CITY_ICON = { beijing: "gate", shanghai: "tower", hong_kong: "sail" };
  /* Routes A to E are the Start page's paths (js/data.js), each city's nights counted as its days, and they follow
     the path picked there (window.TripPicks, from app.js) both ways. "hk-sh" and "custom" are the planner's own. */
  var T = window.TRIP || { paths: [] };
  var CITY_OF = { "Beijing": "beijing", "Shanghai": "shanghai", "Hong Kong": "hong_kong" };
  /* A city the planner has no cards for (Chengdu, the two's last city since 12 December 2026, which replaced
     Chongqing; its days are planned on the Chengdu tab, #tc-days) is left out of the legs, and laterNote() says so
     under the days. It comes last on its path. */
  function pathLegs(p) {
    var four = p.short.filter(function (l) { return !l.move; });
    /* dayOut (T.cost.nights): the four's last day, after their last night, before a flight home that night. */
    var out = (((T.cost && T.cost.nights[p.id]) || {}).short || {}).dayOut || 0;
    return p.long.filter(function (l) { return !l.move && CITY_OF[l.city]; }).map(function (l, i) {
      var f = four[i] && four[i].city === l.city ? four[i] : null, days = f ? f.nights + (i === four.length - 1 ? out : 0) : 0;
      /* The leg has a day for each of the two's nights, or more when the four's day out comes after them (path D
         since 12 December 2026: the two fly on to Chengdu on the Sunday the four spend in Shanghai). */
      return [CITY_OF[l.city], Math.max(l.nights, days), !f ? "The two who stay" : days >= l.nights ? "All six" : "All six for " + days + " days, then the two"];
    });
  }
  var ROUTES = (T.paths || []).map(function (p) { return { id: p.id, label: p.id + ": " + p.name, legs: pathLegs(p) }; }).concat([
    { id: "hk-sh", label: "Hong Kong together, then Shanghai for two", legs: [["hong_kong", 7, "All six"], ["shanghai", 7, "The two who stay"]] },
    { id: "custom", label: "My own mix", legs: null }
  ]);
  var OLD_ROUTE = { "bj-sh": "A", "sh-bj": "C", "hk-bj": "E" };   // route ids before the paths were linked
  function isPath(id) { return (T.paths || []).some(function (p) { return p.id === id; }); }
  var Picks = window.TripPicks || null;
  function showCity(city) { return !Settings || Settings.showCity(city); }
  function availableCities() { return Object.keys(P.cities).filter(showCity); }
  function showRoute(route) { return !Settings || Settings.showPath(route.id); }
  function contentVisible(parts) { return !Settings || Settings.showContent(parts); }
  function visibleCard(id) { var c = byId[id]; return c && showCity(c.city) ? c : null; }
  function cardText(c, field) { return Settings ? Settings.cardText(c, field) : c[field]; }
  function eventDates(c) { return Settings ? Settings.cardText(c, "event_dates", c.event.dates) : c.event.dates; }
  var byId = {};
  P.cards.forEach(function (c) { byId[c.id] = c; });

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function langOf(city) { return (P.cities[city] && P.cities[city].lang) || "zh-Hans"; }
  function zhRuns(s, lang) {
    return esc(s).replace(/[㐀-鿿豈-﫿　-〿！-～]+/g, function (m) {
      return /[㐀-鿿豈-﫿]/.test(m) ? "<span class=\"zh\" lang=\"" + lang + "\">" + m + "</span>" : m;
    });
  }
  function zhTag(s, city) { return s ? " <span class=\"zh\" lang=\"" + langOf(city) + "\">" + esc(s) + "</span>" : ""; }
  function t(c, s) { return zhRuns(s, langOf(c.city)); }
  function list(a) { return Array.isArray(a) ? a : (a ? [a] : []); }
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var LONG_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : new Date(Date.UTC(2027, 3, 9));
  }
  function addDays(d, n) { return new Date(d.getTime() + n * 86400000); }
  function fmtDate(d) { return DAYS[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()]; }
  function nums(s) {
    var out = [];
    String(s == null ? "" : s).replace(/,/g, "").replace(/(\d+(?:\.\d+)?)/g, function (m) { out.push(parseFloat(m)); return m; });
    return out;
  }
  function usdMid(c) {
    var n = nums(c && c.cost && c.cost.usd);
    if (!n.length) return null;
    var mid = n.length > 1 ? (Math.min(n[0], n[1]) + Math.max(n[0], n[1])) / 2 : n[0];
    if (c.type === "hotel") mid = mid / 2;
    return mid;
  }
  function km(a, b) {
    if (!a || !b || a.lat == null || b.lat == null) return null;
    var R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
    var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function kmText(d) { return d < 10 ? d.toFixed(1) : String(Math.round(d)); }
  function hop(d) {
    if (d == null) return "";
    if (d < 0.25) return "Same spot";
    if (d < 1.3) return kmText(d) + " km apart, about " + Math.max(5, Math.round(d * 1.3 / 4.5 * 60 / 5) * 5) + " min on foot";
    if (d < 3) return kmText(d) + " km apart: a long walk or a short taxi";
    return kmText(d) + " km apart: metro or taxi";
  }
  function priceLevel(lv) {
    var n = (lv || "").length;
    return n ? "<span class=\"pl-price\" title=\"" + ["", "Under US$15 a person", "US$15 to 50 a person", "Over US$50 a person"][n] + "\"><b>" + "$".repeat(n) + "</b>" + "$".repeat(3 - n) + "</span>" : "";
  }
  function img(c, cls) {
    var ph = c.photo;
    if (!ph || !ph.file) return iconTile(c, cls);
    return "<span class=\"pl-thumb " + (cls || "") + "\"><img src=\"" + esc(BASE + ph.file) + "\" alt=\"" + esc(ph.alt || c.title) + "\"" + (ph.caption ? " title=\"" + esc(ph.caption) + "\"" : "") + " loading=\"lazy\" data-fallback=\"" + esc(c.type) + "\"></span>";
  }
  function cardPhotos(c) {
    var photos = list(c.photos).filter(function (ph) { return ph && ph.file; });
    if (!photos.length && c.photo && c.photo.file) photos = [c.photo];
    return photos;
  }
  function photoCarousel(c, cls, openAttr) {
    var photos = cardPhotos(c);
    if (!photos.length) return img(c, cls);
    var slide = openAttr ? "button" : "div", closeSlide = openAttr ? "</button>" : "</div>";
    var open = openAttr ? " " + openAttr + "=\"" + esc(c.id) + "\"" : "";
    return "<div class=\"card-photo-carousel " + (cls || "") + "\" data-card-photo-carousel>" +
      "<div class=\"card-photo-track\" tabindex=\"0\" aria-label=\"Photos of " + esc(c.title) + "\">" +
      photos.map(function (ph, i) {
        var label = ph.caption || ph.alt || c.title;
        return "<" + slide + (openAttr ? " type=\"button\"" : "") + " class=\"card-photo-slide\"" + open + (openAttr ? " aria-label=\"Photo " + (i + 1) + " of " + photos.length + ": " + esc(label) + "\"" : "") + ">" +
          "<img src=\"" + esc(BASE + ph.file) + "\" alt=\"" + esc(ph.alt || c.title) + "\"" + (ph.caption ? " title=\"" + esc(ph.caption) + "\"" : "") + " loading=\"lazy\" data-fallback=\"" + esc(c.type) + "\">" + closeSlide;
      }).join("") + "</div>" + (photos.length > 1 ?
        "<button type=\"button\" class=\"card-photo-nav is-prev\" data-card-photo-nav=\"-1\" aria-label=\"Previous photo of " + esc(c.title) + "\" disabled><span aria-hidden=\"true\">‹</span></button>" +
        "<button type=\"button\" class=\"card-photo-nav is-next\" data-card-photo-nav=\"1\" aria-label=\"Next photo of " + esc(c.title) + "\"><span aria-hidden=\"true\">›</span></button>" +
        "<span class=\"card-photo-count\" data-card-photo-count aria-live=\"polite\">1 / " + photos.length + "</span>" : "") + "</div>";
  }
  function syncPhotoCarousel(carousel) {
    var track = carousel && carousel.querySelector(".card-photo-track");
    if (!track || !track.clientWidth) return;
    var total = track.children.length, index = Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / track.clientWidth)));
    var count = carousel.querySelector("[data-card-photo-count]"), prev = carousel.querySelector('[data-card-photo-nav="-1"]'), next = carousel.querySelector('[data-card-photo-nav="1"]');
    if (count) count.textContent = (index + 1) + " / " + total;
    if (prev) prev.disabled = index <= 0;
    if (next) next.disabled = index >= total - 1;
  }
  function bindPhotoCarousels(scope) {
    if (!scope || !scope.querySelectorAll) return;
    Array.prototype.forEach.call(scope.querySelectorAll("[data-card-photo-carousel]"), function (carousel) {
      var track = carousel.querySelector(".card-photo-track");
      if (!track || track.dataset.carouselBound) return;
      track.dataset.carouselBound = "true";
      track.addEventListener("scroll", function () { syncPhotoCarousel(carousel); }, { passive: true });
      syncPhotoCarousel(carousel);
    });
  }
  function movePhotoCarousel(button) {
    var carousel = button.closest("[data-card-photo-carousel]"), track = carousel && carousel.querySelector(".card-photo-track");
    if (!track) return;
    track.scrollTo({ left: track.scrollLeft + (+button.getAttribute("data-card-photo-nav") * track.clientWidth), behavior: "auto" });
  }
  function iconTile(c, cls) {
    return "<span class=\"pl-thumb is-tile " + (cls || "") + "\">" + icon(TYPES[c.type] ? TYPES[c.type].icon : "dot") + "</span>";
  }
  function districtName(c) {
    var city = P.cities[c.city] || {};
    var d = city.districts && city.districts[c.district];
    return d ? d.name : (c.area_name || "");
  }

  /* ---------- state ---------- */
  function freshLegs(routeId) {
    var r = ROUTES.filter(function (x) { return x.id === routeId; })[0] || ROUTES[0];
    return (r.legs || ROUTES[0].legs).map(function (l) { return { city: l[0], days: l[1], who: l[2] }; });
  }
  function defaults() {
    var route = Picks && isPath(Picks.get().path) ? Picks.get().path : ROUTES[0].id;
    return { v: 2, route: route, start: (Picks && Picks.land()) || "2027-04-10", legs: freshLegs(route), plans: {}, base: {}, saved: [], deckCity: null, deckType: "", deckTag: "", deckPrice: "", deckSaved: false };
  }
  function clean(s) {
    var d = defaults();
    if (!s || typeof s !== "object") return d;
    var out = Object.assign(d, s);
    out.legs = list(out.legs).filter(function (l) { return l && P.cities[l.city]; }).map(function (l) {
      return { city: l.city, days: Math.max(1, Math.min(21, parseInt(l.days, 10) || 1)), who: String(l.who || "") };
    });
    if (OLD_ROUTE[out.route]) out.route = OLD_ROUTE[out.route];
    if (!ROUTES.some(function (r) { return r.id === out.route; })) out.route = "custom";
    /* v2 (10 December 2026): path D's two leave Shanghai for a third city after five nights, so a saved path-D plan
       takes the new legs once; its day plans stay. Since 12 December 2026 the city is Chengdu and the two leave on
       the Sunday, but the Shanghai leg keeps its five days, the four's day out included, so v2 plans need nothing. */
    if (s.v !== 2 && out.route === "D") out.legs = freshLegs("D");
    out.v = 2;
    if (!out.legs.length) out.legs = freshLegs(out.route);
    if (typeof out.plans !== "object" || !out.plans) out.plans = {};
    Object.keys(out.plans).forEach(function (city) {
      if (!P.cities[city] || !Array.isArray(out.plans[city])) { delete out.plans[city]; return; }
      out.plans[city] = out.plans[city].map(function (day) {
        var slots = {};
        SLOTS.forEach(function (s) { var id = day && day.slots && day.slots[s.id]; if (id && byId[id]) slots[s.id] = id; });
        return { slots: slots, note: String((day && day.note) || "").slice(0, 120) };
      });
    });
    out.saved = list(out.saved).filter(function (id) { return byId[id]; });
    Object.keys(out.base || {}).forEach(function (k) { if (!byId[out.base[k]]) delete out.base[k]; });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(out.start)) out.start = d.start;
    return out;
  }
  var state = defaults();
  try { state = clean(JSON.parse(localStorage.getItem(KEY) || "null")); } catch (e) { /* storage unavailable */ }
  /* Follow the Start page: a path route switches to the picked path, and an arrival day on one of the three date
     windows moves to the picked window. "My own mix", "hk-sh" and an arrival day of your own stay as they are.
     Day plans are kept per city, so switching back finds them again. */
  function follow(path, land) {
    var changed = false;
    if (isPath(state.route) && isPath(path) && state.route !== path) { state.route = path; state.legs = freshLegs(path); changed = true; }
    if (land && state.start !== land && Picks && Picks.lands().indexOf(state.start) >= 0) { state.start = land; changed = true; }
    if (changed && state.deckCity && state.legs.map(function (l) { return l.city; }).indexOf(state.deckCity) < 0) state.deckCity = state.legs[0].city;
    return changed;
  }
  if (Picks) follow(Picks.get().path, Picks.land());
  document.addEventListener("trip:path", function (e) {
    var d = e.detail || {};
    if (follow(d.path, d.land)) { save(); render(); }
  });
  document.addEventListener("trip:settings", function () {
    if (current && !showCity(current.city) && dlg.open) closeDialog(dlg);
    if (picker && picker.open) closeDialog(picker);
    render();
  });
  function save(notifyPlan) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    if (notifyPlan === false) return;
    try { document.dispatchEvent(new CustomEvent("trip:plan")); } catch (e) { /* very old browsers */ }
  }
  function dayPlan(city, i) {
    var arr = state.plans[city] || (state.plans[city] = []);
    while (arr.length <= i) arr.push({ slots: {}, note: "" });
    return arr[i];
  }
  /* The trip's days in order: [{city, i (day within the city), n (day of trip), date, leg, first}] */
  function tripDays() {
    var out = [], n = 0, start = parseDate(state.start);
    state.legs.forEach(function (leg, li) {
      for (var i = 0; i < leg.days; i++) {
        if (showCity(leg.city)) out.push({ city: leg.city, i: i, n: n + 1, date: addDays(start, n), leg: li, first: i === 0, last: i === leg.days - 1 });
        n++;
      }
    });
    return out;
  }
  function anchorOf(city) {
    var b = state.base[city] && byId[state.base[city]];
    if (b) return { lat: b.lat, lon: b.lon, name: b.title, hotel: true };
    var ref = P.cities[city] && P.cities[city].ref;
    return ref ? { lat: ref.lat, lon: ref.lon, name: ref.name } : null;
  }

  /* ---------- cards ---------- */
  function tagChips(c, max) {
    return list(c.tags).slice(0, max || 99).map(function (tg) {
      return "<span class=\"pl-tag\">" + icon(TAG_ICON[tg] || "dot") + esc(TAG_LABEL[tg] || (tg.charAt(0).toUpperCase() + tg.slice(1))) + "</span>";
    }).join("");
  }
  function favoriteButton(c, classes, withText) {
    var saved = state.saved.indexOf(c.id) >= 0;
    var label = "Favorite " + c.title;
    return "<button type=\"button\" class=\"" + classes + " pl-heart" + (saved ? " is-on" : "") +
      "\" data-heart=\"" + esc(c.id) + "\" aria-pressed=\"" + saved + "\" title=\"" + esc(label) +
      "\" aria-label=\"" + esc(label) + "\">" + icon("heart") + (withText ? "Favorite" : "") + "</button>";
  }
  /* a going block is decided unless it has "maybe": true (one person's suggestion, shown one rank lower) */
  function decided(c) { return !!(c.going && !c.going.maybe); }
  function cardHTML(c, opts) {
    opts = opts || {};
    var anchor = opts.anchor, d = anchor ? km(anchor, c) : null;
    var pick = c.getting_there && PICK[c.getting_there.pick];
    var actions = opts.choose
      ? "<button type=\"button\" class=\"btn pl-choose\" data-choose=\"" + esc(c.id) + "\">" + icon("plus") + "Choose</button>"
      : "<button type=\"button\" class=\"pl-iconbtn pl-add\" data-add=\"" + esc(c.id) + "\" title=\"Add to a day\" aria-label=\"Add " + esc(c.title) + " to a day\">" + icon("plus") + "</button>";
    var hook = cardText(c, "hook");
    return "<article class=\"pl-card t-" + esc(c.type) + " c-" + esc(c.city) + "\" data-card=\"" + esc(c.id) + "\"" + (opts.choose ? "" : " data-drag") + ">" +
      photoCarousel(c, "pl-card-photo") +
      "<div class=\"pl-cbody\">" +
        "<div class=\"pl-kicker\">" + icon(TYPES[c.type].icon) + "<span>" + esc(TYPES[c.type].label) + "</span>" + (districtName(c) ? "<span class=\"pl-dot\"></span><span>" + t(c, districtName(c)) + "</span>" : "") +
          (c.going && c.going.maybe ? "<span class=\"pl-top is-maybe\">" + icon("chat") + "Maybe</span>" :
            c.going ? "<span class=\"pl-top is-going\">" + icon("check") + "We're doing this</span>" : c.featured ? "<span class=\"pl-top\">" + icon("star") + "Top pick</span>" : "") + "</div>" +
        "<h4><button type=\"button\" class=\"pl-open\" data-open=\"" + esc(c.id) + "\">" + t(c, c.title) + "</button>" + zhTag(c.zh, c.city) + "</h4>" +
        (hook ? "<p class=\"pl-hook\">" + t(c, hook) + "</p>" : "") +
        "<div class=\"pl-meta\">" + priceLevel(c.price_level) +
          (c.time_needed ? "<span>" + icon("clock") + esc(c.time_needed) + "</span>" : "") +
          (c.boat && c.boat.dinner ? "<span>" + icon("bowl") + "Dinner on board</span>" : "") +
          (c.boat && c.boat.private ? "<span>" + icon("people") + "Whole boat</span>" : "") +
          (pick ? "<span>" + icon(pick.icon) + esc(pick.label) + "</span>" : "") +
          (d != null ? "<span title=\"Straight-line distance from " + esc(anchor.name) + "\">" + icon("pin") + kmText(d) + " km" + (anchor.hotel ? " from base" : "") + "</span>" : "") +
          (c.type === "event" && c.event ? "<span>" + icon("calendar") + esc(eventDates(c)) + "</span>" : "") +
        "</div>" +
      "</div>" +
      "<div class=\"pl-cact\">" + actions +
        (decided(c) ? "" : favoriteButton(c, "pl-iconbtn")) +
        (opts.choose ? "" : "<span class=\"pl-grip\" data-grip title=\"Drag onto a day\" aria-hidden=\"true\">" + icon("grip") + "</span>") +
      "</div>" +
    "</article>";
  }

  /* ---------- toolbar ---------- */
  function renderBar() {
    var days = tripDays(), filled = 0, spend = 0, unknown = 0;
    days.forEach(function (d) {
      var p = dayPlan(d.city, d.i);
      SLOTS.forEach(function (s) {
        var c = visibleCard(p.slots[s.id]);
        if (!c) return;
        filled++;
        var m = usdMid(c);
        if (m == null) unknown++; else spend += m;
      });
    });
    var currentRoute = ROUTES.find(function (r) { return r.id === state.route; });
    var routeOpts = ROUTES.filter(showRoute).map(function (r) { return "<option value=\"" + r.id + "\"" + (r.id === state.route ? " selected" : "") + ">" + esc(r.label) + "</option>"; }).join("");
    if (currentRoute && !showRoute(currentRoute)) routeOpts = '<option value="" selected disabled>Current route hidden</option>' + routeOpts;
    var strip = days.map(function (d) {
      var p = dayPlan(d.city, d.i), c = visibleCard(p.slots.midday) || visibleCard(p.slots.afternoon);
      return "<a class=\"pl-strip-day c-" + d.city + (c ? " has" : "") + "\" href=\"#pl-day-" + d.n + "\" data-jump=\"" + d.n + "\" title=\"Day " + d.n + ", " + fmtDate(d.date) + (c ? ": " + esc(c.title) : "") + "\">" +
        (c && c.photo && c.photo.file ? "<img src=\"" + esc(BASE + c.photo.file) + "\" alt=\"\" loading=\"lazy\" data-fallback=\"" + esc(c.type) + "\">" : icon(c ? TYPES[c.type].icon : CITY_ICON[d.city])) +
        "<b>" + d.n + "</b><small>" + DAYS[d.date.getUTCDay()] + "</small></a>";
    }).join("");
    document.getElementById("pl-bar").innerHTML =
      "<div class=\"pl-bar-row\">" +
        "<label class=\"pl-field\"><span>" + icon("route") + "Route</span><select id=\"pl-route\">" + routeOpts + "</select></label>" +
        "<label class=\"pl-field\"><span>" + icon("calendar") + "Arrival day</span><input id=\"pl-start\" type=\"date\" value=\"" + esc(state.start) + "\" min=\"2027-03-01\" max=\"2027-06-30\"></label>" +
        "<div class=\"pl-stats\"><div><b>" + days.length + "</b><small>days</small></div><div><b>" + filled + "</b><small>picks</small></div><div><b>US$" + Math.round(spend) + (unknown ? "+" : "") + "</b><small>a person, rough</small></div></div>" +
        "<div class=\"pl-files\">" +
          "<button type=\"button\" class=\"btn quiet\" data-act=\"export\">" + icon("download") + "Save plan file</button>" +
          "<button type=\"button\" class=\"btn quiet\" data-act=\"import\">" + icon("upload") + "Load plan file</button>" +
          "<button type=\"button\" class=\"btn quiet\" data-act=\"text\">" + icon("copy") + "Copy as text</button>" +
          "<button type=\"button\" class=\"btn quiet\" data-act=\"reset\">" + icon("trash") + "Start over</button>" +
        "</div>" +
      "</div>";
    var stripEl = document.getElementById("pl-strip");
    if (stripEl) stripEl.innerHTML = "<span class=\"pl-strip-label\">" + icon("calendar") + "Days</span>" + strip +
      "<button type=\"button\" class=\"pl-strip-deck\" data-to-deck>" + icon("star") + "<b>Cards</b></button>";
  }

  /* ---------- itinerary ---------- */
  function legHeader(leg, li, days) {
    var city = P.cities[leg.city], first = days[0], last = days[days.length - 1];
    var cityOpts = availableCities().map(function (k) { return "<option value=\"" + k + "\"" + (k === leg.city ? " selected" : "") + ">" + esc(P.cities[k].name) + "</option>"; }).join("");
    var hotels = P.cards.filter(function (c) { return c.city === leg.city && c.type === "hotel"; });
    var tiers = [["brand", "Big brands"], ["boutique", "Boutique"], ["value", "Best value"]];
    var hotelOpts = "<option value=\"\">Not chosen yet (distances from " + esc(city.ref ? city.ref.name : "the centre") + ")</option>" + tiers.map(function (tr) {
      var hs = hotels.filter(function (h) { return h.hotel && h.hotel.tier === tr[0]; });
      return hs.length ? "<optgroup label=\"" + tr[1] + "\">" + hs.map(function (h) {
        return "<option value=\"" + h.id + "\"" + (state.base[leg.city] === h.id ? " selected" : "") + ">" + esc(h.title) + "</option>";
      }).join("") + "</optgroup>" : "";
    }).join("");
    var hero = city.hero ? "<img class=\"pl-leg-hero\" src=\"" + esc(BASE + city.hero.file) + "\" alt=\"" + esc(city.hero.alt || city.name) + "\" loading=\"lazy\" data-fallback=\"city\">" : "";
    return "<header class=\"pl-leg-head\">" + hero +
      "<div class=\"pl-leg-title\">" +
        "<span class=\"pl-city-badge\">" + icon(CITY_ICON[leg.city]) + "</span>" +
        "<div><h3>" + esc(city.name) + zhTag(city.zh, leg.city) + "</h3>" +
        "<p>" + esc(leg.who || "") + (leg.who ? " · " : "") + leg.days + (leg.days === 1 ? " day" : " days") + " · " + fmtDate(first.date) + " to " + fmtDate(last.date) + "</p>" +
        (city.tagline ? "<p class=\"pl-leg-tag\">" + zhRuns(city.tagline, langOf(leg.city)) + "</p>" : "") + "</div>" +
      "</div>" +
      "<div class=\"pl-leg-tools\">" +
        (state.route === "custom" ? "<label class=\"pl-field\"><span>City</span><select data-leg-city=\"" + li + "\">" + cityOpts + "</select></label>" : "") +
        "<div class=\"pl-field pl-stepper\"><span>Days</span><div><button type=\"button\" class=\"pl-iconbtn\" data-leg-days=\"" + li + ":-1\" aria-label=\"One day fewer\">&minus;</button><b>" + leg.days + "</b><button type=\"button\" class=\"pl-iconbtn\" data-leg-days=\"" + li + ":1\" aria-label=\"One day more\">+</button></div></div>" +
        "<label class=\"pl-field pl-base\"><span>" + icon("bed") + "Your base</span><select data-base=\"" + leg.city + "\">" + hotelOpts + "</select></label>" +
        ((P.samples || {})[leg.city] ? "<button type=\"button\" class=\"btn quiet\" data-sample=\"" + li + "\">" + icon("sparkle") + "Fill empty days with a sample week</button>" : "") +
        "<button type=\"button\" class=\"btn quiet\" data-clear-leg=\"" + li + "\">" + icon("trash") + "Clear " + esc(city.name) + "</button>" +
      "</div>" +
    "</header>";
  }
  function slotHTML(d, s, p, prev) {
    var id = p.slots[s.id], c = visibleCard(id), drop = d.city + "|" + d.i + "|" + s.id;
    var mid = visibleCard(p.slots.midday);
    if (!c && s.id === "afternoon" && mid && mid.type === "trip") {
      return "<div class=\"pl-slot is-trip\" data-drop=\"" + drop + "\"><div class=\"pl-slot-label\">" + icon(s.icon) + s.label + "</div><p>The day trip carries on.</p></div>";
    }
    if (!c) {
      return "<div class=\"pl-slot is-empty\" data-drop=\"" + drop + "\"><div class=\"pl-slot-label\">" + icon(s.icon) + s.label + "</div>" +
        "<button type=\"button\" class=\"pl-slot-add\" data-pick=\"" + drop + "\">" + icon("plus") + "<span>" + esc(s.hint) + "</span></button></div>";
    }
    var dist = prev ? hop(km(prev, c)) : "";
    var closedWarn = closedOn(c, d.date);
    return "<div class=\"pl-slot is-full t-" + esc(c.type) + "\" data-drop=\"" + drop + "\">" +
      "<div class=\"pl-slot-label\">" + icon(s.icon) + s.label + (dist ? "<span class=\"pl-hop\" title=\"Straight-line estimate\">" + esc(dist) + "</span>" : "") + "</div>" +
      "<div class=\"pl-mini\" data-card=\"" + esc(c.id) + "\" data-from=\"" + drop + "\" data-drag>" +
        img(c, "is-mini") +
        "<div class=\"pl-mini-body\"><button type=\"button\" class=\"pl-open\" data-open=\"" + esc(c.id) + "\">" + t(c, c.title) + "</button>" +
        "<small>" + icon(TYPES[c.type].icon) + esc(TYPES[c.type].label) + " " + priceLevel(c.price_level) + (c.time_needed ? " · " + esc(c.time_needed) : "") + "</small>" +
        (closedWarn ? "<small class=\"pl-warn\">" + icon("warn") + esc(closedWarn) + "</small>" : "") + "</div>" +
        "<div class=\"pl-mini-act\"><span class=\"pl-grip\" data-grip title=\"Drag to another slot\" aria-hidden=\"true\">" + icon("grip") + "</span>" +
        "<button type=\"button\" class=\"pl-iconbtn\" data-remove=\"" + drop + "\" title=\"Remove\" aria-label=\"Remove " + esc(c.title) + "\">" + icon("x") + "</button></div>" +
      "</div></div>";
  }
  /* The "closed" note is free text ("Mondays", "Open daily", "Peridot closed Sunday", "Not confirmed").
     closedNote gives the line worth showing on a card, or "" when the note says nothing is closed. */
  var WEEKDAY = "(?:sun|mon|tues|wednes|thurs|fri|satur)day";
  function closedNote(c) {
    var t = String(c.closed || "").trim(), CLOSE = /\bclos(?:e|ed|es)\b/i;
    var rest = t.replace(/\bno (?:weekly )?(?:closing|closed) days?\b/gi, "");
    if (!t || (/^open\b/i.test(t) && !CLOSE.test(t)) || (rest !== t && !CLOSE.test(rest))) return "";
    if (/^(?:none|unknown|varies)\b|^not (?:confirmed|stated|captured|known|reported|found|published|applicable|closed)/i.test(t)) return "";
    if (new RegExp("^" + WEEKDAY + "s?\\b(?!\\s+hours)", "i").test(t)) return "Closed: " + t;
    if (CLOSE.test(t) || /^not?\b|\bonly\b|not stated|confirm/i.test(t)) return t;
    return new RegExp(WEEKDAY, "i").test(t) ? "Closed: " + t : "";
  }
  /* On a planned day: flag a card whose note names that weekday, or a closed range that covers it. */
  function closedOn(c, date) {
    var txt = String(c.closed || "").toLowerCase(), note = closedNote(c);
    if (!txt || !note) return "";
    var day = date.getUTCDay(), names = LONG_DAYS.map(function (x) { return x.toLowerCase(); });
    var said = txt.indexOf(names[day]) >= 0 || new RegExp("\\b" + DAYS[day].toLowerCase() + "\\b").test(txt);
    if (!said && /\bclosed?\b/.test(txt)) { /* "closed Monday-Thursday" */
      var re = new RegExp("(" + WEEKDAY + ")\\s*(?:-|–|to)\\s*(" + WEEKDAY + ")", "g"), m;
      while ((m = re.exec(txt))) {
        var a = names.indexOf(m[1]), b = names.indexOf(m[2]);
        for (var i = a, n = 0; a >= 0 && b >= 0 && n < 7; i = (i + 1) % 7, n++) { if (i === day) said = true; if (i === b) break; }
      }
    }
    if (!said) return "";
    return "Check " + LONG_DAYS[day] + ": " + (note.indexOf("Closed: ") === 0 ? "closed " + note.slice(8) : note);
  }
  function dayHTML(d) {
    var p = dayPlan(d.city, d.i), prev = null, spend = 0, any = false;
    var slots = SLOTS.map(function (s) {
      var html = slotHTML(d, s, p, prev);
      var c = visibleCard(p.slots[s.id]);
      if (c) { prev = c; any = true; var m = usdMid(c); if (m != null) spend += m; }
      return html;
    }).join("");
    var flags = [];
    if (d.first && d.leg === 0) flags.push("Arrival day: keep it light");
    else if (d.first) flags.push("Travel day: keep it light");
    if (d.last && d.leg === state.legs.length - 1 && !laterNote(state.route)) flags.push("Last night");
    return "<article class=\"pl-day c-" + d.city + "\" id=\"pl-day-" + d.n + "\">" +
      "<header class=\"pl-day-head\">" +
        "<div class=\"pl-day-no\"><b>" + d.n + "</b><span>Day</span></div>" +
        "<div class=\"pl-day-when\"><b>" + LONG_DAYS[d.date.getUTCDay()] + " " + d.date.getUTCDate() + " " + MONTHS[d.date.getUTCMonth()] + "</b>" +
          "<span>" + icon(CITY_ICON[d.city]) + esc(P.cities[d.city].name) + " · day " + (d.i + 1) + (flags.length ? " · " + esc(flags.join(" · ")) : "") + "</span></div>" +
        "<input class=\"pl-note\" data-note=\"" + d.city + "|" + d.i + "\" value=\"" + esc(p.note) + "\" placeholder=\"Name this day (optional)\" maxlength=\"120\" aria-label=\"Name for day " + d.n + "\">" +
        "<div class=\"pl-day-tools\">" + (any ? "<span class=\"pl-day-cost\" title=\"Rough per-person total of the cards' typical costs\">" + icon("coin") + "US$" + Math.round(spend) + "</span>" : "") +
          "<button type=\"button\" class=\"pl-iconbtn\" data-day-move=\"" + d.city + "|" + d.i + "|-1\" title=\"Swap with the day before\" aria-label=\"Move day " + d.n + " earlier\"" + (d.i === 0 ? " disabled" : "") + ">" + icon("up") + "</button>" +
          "<button type=\"button\" class=\"pl-iconbtn\" data-day-move=\"" + d.city + "|" + d.i + "|1\" title=\"Swap with the day after\" aria-label=\"Move day " + d.n + " later\"" + (d.last ? " disabled" : "") + ">" + icon("down") + "</button>" +
          (any ? "<button type=\"button\" class=\"pl-iconbtn\" data-day-clear=\"" + d.city + "|" + d.i + "\" title=\"Clear this day\" aria-label=\"Clear day " + d.n + "\">" + icon("trash") + "</button>" : "") +
        "</div>" +
      "</header>" +
      "<div class=\"pl-slots\">" + slots + "</div>" +
    "</article>";
  }
  function laterNote(route) {
    var p = (T.paths || []).filter(function (x) { return x.id === route; })[0];
    return (p ? p.long.filter(function (l) { return !l.move && !CITY_OF[l.city]; }) : []).map(function (l) {
      return "<div class=\"note pl-later\"><strong>Then " + esc(l.city) + (l.zh ? " <span class=\"zh\" lang=\"zh-Hans\">" + esc(l.zh) + "</span>" : "") +
        ", " + l.nights + " nights for the two" + (l.or ? ", " + esc(l.or) : "") + "</strong><span>Its days are planned on the <a href=\"#tc-days\">" + esc(l.city) + " tab</a>, not here; flights and hotels are under " +
        "<a href=\"#flights-two\">Flights</a> and <a href=\"#ht-ckg\">Hotels</a>.</span></div>";
    }).join("");
  }
  function renderTrip() {
    var days = tripDays(), html = "";
    state.legs.forEach(function (leg, li) {
      if (!showCity(leg.city)) return;
      var ld = days.filter(function (d) { return d.leg === li; });
      html += "<section class=\"pl-leg c-" + leg.city + "\">" + legHeader(leg, li, ld) + "<div class=\"pl-days\">" + ld.map(dayHTML).join("") + "</div></section>";
    });
    if (!days.length) html = "<p>There are no visible days on this route.</p>";
    else html += laterNote(state.route);
    if (state.route === "custom") {
      html += "<div class=\"pl-leg-add\">" + (state.legs.length < 4 ? "<button type=\"button\" class=\"btn quiet\" data-act=\"add-leg\">" + icon("plus") + "Add another city</button>" : "") +
        (state.legs.length > 1 && showCity(state.legs[state.legs.length - 1].city) ? "<button type=\"button\" class=\"btn quiet\" data-act=\"drop-leg\">" + icon("x") + "Remove the last city</button>" : "") + "</div>";
    }
    document.getElementById("pl-trip").innerHTML = html;
  }

  /* ---------- deck ---------- */
  function deckCity() {
    var c = state.deckCity;
    if (!c || !P.cities[c] || !showCity(c)) {
      var leg = state.legs.find(function (item) { return showCity(item.city); });
      c = leg ? leg.city : availableCities()[0];
    }
    return c;
  }
  function matches(c, f) {
    if (c.city !== f.city) return false;
    if (f.types && f.types.indexOf(c.type) < 0) return false;
    if (f.type && c.type !== f.type) return false;
    if (!f.type && !f.types && !f.saved && c.type === "hotel") return false;
    if (f.tag && list(c.tags).indexOf(f.tag) < 0) return false;
    if (f.price && c.price_level !== f.price) return false;
    if (f.q) {
      var hay = [c.title, c.zh, cardText(c, "hook"), c.area_name, districtName(c), list(c.tags).join(" "), cardText(c, "why_popular")].join(" ").toLowerCase();
      if (hay.indexOf(f.q) < 0) return false;
    }
    return true;
  }
  function score(c) {
    return (c.going ? (c.going.maybe ? 50 : 100) : 0) + (c.confidence === "high" ? 3 : c.confidence === "medium" ? 2 : 0) + (c.photo && c.photo.file ? 1 : 0) + (state.saved.indexOf(c.id) >= 0 ? 5 : 0) + (c.featured ? 4 : 0);
  }
  function sorted(cards, sortBy, anchor) {
    var arr = cards.slice();
    if (sortBy === "near" && anchor) arr.sort(function (a, b) { return (km(anchor, a) || 999) - (km(anchor, b) || 999); });
    else if (sortBy === "price") arr.sort(function (a, b) { return (usdMid(a) == null ? 999 : usdMid(a)) - (usdMid(b) == null ? 999 : usdMid(b)); });
    else if (sortBy === "az") arr.sort(function (a, b) { return a.title.localeCompare(b.title); });
    else arr.sort(function (a, b) { return score(b) - score(a) || TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type) || a.title.localeCompare(b.title); });
    return arr;
  }
  var deckQ = "", deckSort = "top";
  function renderDeck() {
    var city = deckCity(), all = P.cards.filter(function (c) { return c.city === city; });
    var savedCounts = {};
    state.saved.forEach(function (id) {
      var savedCity = byId[id].city;
      savedCounts[savedCity] = (savedCounts[savedCity] || 0) + 1;
    });
    var collection = state.deckSaved ? all.filter(function (c) { return state.saved.indexOf(c.id) >= 0; }) : all;
    var counts = {};
    collection.forEach(function (c) { counts[c.type] = (counts[c.type] || 0) + 1; });
    var tags = {};
    collection.forEach(function (c) { list(c.tags).forEach(function (tg) { tags[tg] = (tags[tg] || 0) + 1; }); });
    var f = { city: city, type: state.deckType || "", tag: state.deckTag, price: state.deckPrice, saved: state.deckSaved, q: deckQ.toLowerCase() };
    var anchor = anchorOf(city);
    var hit = sorted(collection.filter(function (c) { return matches(c, f); }), deckSort, anchor);
    var cityTabs = availableCities().map(function (k) {
      return "<button type=\"button\" class=\"pl-ctab c-" + k + "\" data-deck-city=\"" + k + "\" aria-pressed=\"" + (k === city) + "\">" + icon(CITY_ICON[k]) + esc(P.cities[k].name) +
        (f.saved ? " <small>" + (savedCounts[k] || 0) + "</small>" : "") + "</button>";
    }).join("");
    var typeChips = "<button type=\"button\" class=\"pl-chip\" data-deck-type=\"\" aria-pressed=\"" + !f.type + "\">All</button>" + TYPE_ORDER.filter(function (k) { return counts[k]; }).map(function (k) {
      return "<button type=\"button\" class=\"pl-chip t-" + k + "\" data-deck-type=\"" + k + "\" aria-pressed=\"" + (f.type === k) + "\">" + icon(TYPES[k].icon) + esc(TYPES[k].plural) + " <small>" + counts[k] + "</small></button>";
    }).join("");
    var tagOpts = "<option value=\"\">Any tag</option>" + Object.keys(tags).sort().map(function (tg) {
      return "<option value=\"" + tg + "\"" + (f.tag === tg ? " selected" : "") + ">" + esc(TAG_LABEL[tg] || (tg.charAt(0).toUpperCase() + tg.slice(1))) + " (" + tags[tg] + ")</option>";
    }).join("");
    var priceOpts = ["", "$", "$$", "$$$"].map(function (p) { return "<option value=\"" + p + "\"" + (f.price === p ? " selected" : "") + ">" + (p || "Any price") + "</option>"; }).join("");
    var sortOpts = [["top", "Best first"], ["near", "Nearest to " + (anchor && anchor.hotel ? "your base" : (anchor ? anchor.name : "centre"))], ["price", "Cheapest first"], ["az", "A to Z"]].map(function (s) {
      return "<option value=\"" + s[0] + "\"" + (deckSort === s[0] ? " selected" : "") + ">" + esc(s[1]) + "</option>";
    }).join("");
    document.getElementById("pl-deck").innerHTML =
      "<div class=\"pl-deck-head\">" +
        "<h3>" + icon("bag") + "Card deck</h3>" +
        "<p>Drag a card onto a day, or tap <b>+</b>. Tap a name for photos, tips and how to get there.</p>" +
        "<div class=\"pl-chips pl-deck-views\" role=\"group\" aria-label=\"Card view\">" +
          "<button type=\"button\" class=\"pl-chip\" data-deck-view=\"all\" aria-pressed=\"" + !f.saved + "\">All cards</button>" +
          "<button type=\"button\" class=\"pl-chip\" data-deck-view=\"favorites\" aria-pressed=\"" + !!f.saved + "\">" + icon("heart") + "Favorites <small>" + (savedCounts[city] || 0) + "</small></button>" +
        "</div>" +
        "<div class=\"pl-ctabs\" role=\"group\" aria-label=\"City\">" + cityTabs + "</div>" +
        "<div class=\"pl-chips\" role=\"group\" aria-label=\"Card type\">" + typeChips + "</div>" +
        "<div class=\"pl-filters\">" +
          "<label class=\"pl-search\">" + icon("search") + "<input id=\"pl-q\" type=\"search\" placeholder=\"Search cards\" value=\"" + esc(deckQ) + "\" aria-label=\"Search cards\"></label>" +
          "<select id=\"pl-tag\" aria-label=\"Tag\">" + tagOpts + "</select>" +
          "<select id=\"pl-price\" aria-label=\"Price\">" + priceOpts + "</select>" +
          "<select id=\"pl-sort\" aria-label=\"Sort\">" + sortOpts + "</select>" +
        "</div>" +
      "</div>" +
      "<div class=\"pl-deck-drop\" data-drop=\"deck\"><span>" + icon("trash") + "Drop here to take a card off the plan</span></div>" +
      "<div class=\"pl-cards\">" + (hit.length ? hit.map(function (c) { return cardHTML(c, { anchor: anchor }); }).join("") :
        "<p class=\"pl-none\">" + (f.saved && !savedCounts[city] ? "No favorites in " + esc(P.cities[city].name) +
          " yet. Tap the heart on any card to save it here." : "No cards match. Clear a filter or search for something else.") + "</p>") + "</div>";
    bindPhotoCarousels(document.getElementById("pl-deck"));
  }

  function render() { renderBar(); renderTrip(); renderDeck(); bindImages(root); }
  function bindImages(scope) {
    Array.prototype.forEach.call(scope.querySelectorAll("img[data-fallback]"), function (im) {
      if (im.complete && im.naturalWidth === 0 && im.getAttribute("src")) fallback(im);
    });
  }
  function fallback(im) {
    var kind = im.getAttribute("data-fallback");
    var wrap = im.parentNode;
    if (!wrap) return;
    if (kind === "city") { im.remove(); return; }
    if (wrap.classList && wrap.classList.contains("pl-thumb")) {
      wrap.classList.add("is-tile");
      wrap.innerHTML = icon(TYPES[kind] ? TYPES[kind].icon : "camera");
    } else if (wrap.classList && wrap.classList.contains("card-photo-slide")) {
      wrap.classList.add("is-missing");
      wrap.innerHTML = icon(TYPES[kind] ? TYPES[kind].icon : "camera");
    } else if (wrap.classList && wrap.classList.contains("pl-strip-day")) {
      im.outerHTML = icon(TYPES[kind] ? TYPES[kind].icon : "dot");
    } else {
      im.remove();
    }
  }
  /* Photos from other sites stay off the public copy, so a missing file falls back to an icon tile. */
  document.addEventListener("error", function (e) {
    var im = e.target;
    if (im && im.tagName === "IMG" && im.hasAttribute("data-fallback")) fallback(im);
  }, true);

  /* ---------- detail dialog ---------- */
  var dlg = document.getElementById("pl-detail");
  var current = null;
  function factRow(ic, label, html) { return html ? "<div class=\"pl-fact\"><dt>" + icon(ic) + label + "</dt><dd>" + html + "</dd></div>" : ""; }
  function linkList(c) {
    return list(c.links).filter(function (l) { return contentVisible([l.title, l.url]); }).map(function (l) {
      return "<li><a href=\"" + esc(l.url) + "\" target=\"_blank\" rel=\"noopener\">" + icon("link") + t(c, l.title) + "</a>" +
        (l.kind ? " <span class=\"pl-kind\">" + esc(l.kind) + "</span>" : "") +
        (LOCAL && l.archive ? " <a class=\"pl-saved\" href=\"" + esc((window.PLANNER_ARCHIVE || "../") + l.archive + "/page.txt") + "\">" + icon("doc") + "saved copy</a>" : "") + "</li>";
    }).join("");
  }
  function sourceList(c) {
    return list(c.sources).filter(function (s) { return contentVisible([s.title, s.url, s.claim]); }).map(function (s) {
      return "<li><span class=\"pl-kind\">" + esc(s.label || "") + "</span> " + t(c, s.claim || "") + " <a href=\"" + esc(s.url) + "\" target=\"_blank\" rel=\"noopener\">" + t(c, s.title || s.url) + "</a>" + (s.date ? ", " + esc(s.date) : "") +
        (LOCAL && s.archive ? " <a class=\"pl-saved\" href=\"" + esc((window.PLANNER_ARCHIVE || "../") + s.archive + "/page.txt") + "\">saved copy</a>" : "") + "</li>";
    }).join("");
  }
  function nearList(c) {
    var want = { "do": ["wander", "eat", "night"], wander: ["eat", "night", "do"], eat: ["night", "wander", "do"], night: ["eat", "wander"], trip: ["eat", "night"], classic: ["wander", "eat"], hotel: ["eat", "night", "wander", "do"], event: ["eat", "wander", "night"] }[c.type] || [];
    var near = P.cards.filter(function (o) { return o.city === c.city && o.id !== c.id && want.indexOf(o.type) >= 0; })
      .map(function (o) { return [o, km(c, o)]; })
      .filter(function (x) { return x[1] != null && x[1] < 2.5; })
      .sort(function (a, b) { return a[1] - b[1]; }).slice(0, 8);
    return near.map(function (x) {
      return "<li><button type=\"button\" class=\"pl-linkbtn\" data-open=\"" + esc(x[0].id) + "\">" + icon(TYPES[x[0].type].icon) + t(x[0], x[0].title) + "</button> <span class=\"pl-kind\">" + kmText(x[1]) + " km</span></li>";
    }).join("");
  }
  function pairList(c) {
    return list(c.pairs_with).filter(function (id) { return visibleCard(id); }).map(function (id) {
      var o = byId[id];
      return "<li><button type=\"button\" class=\"pl-linkbtn\" data-open=\"" + esc(id) + "\">" + icon(TYPES[o.type].icon) + t(o, o.title) + "</button></li>";
    }).join("");
  }
  function gallery(c) {
    var photos = list(c.photos).filter(function (p) { return p.file; });
    if (!photos.length && c.photo && c.photo.file) photos = [c.photo];
    if (!photos.length) return "<div class=\"pl-gallery is-empty t-" + esc(c.type) + "\">" + icon(TYPES[c.type].icon) + "<span>No photo yet</span></div>";
    return "<div class=\"pl-gallery\" data-gallery><div class=\"pl-gallery-track\" tabindex=\"0\" aria-label=\"Photos of " + esc(c.title) + "\">" + photos.map(function (ph, i) {
      return "<figure class=\"pl-gallery-slide\"><img src=\"" + esc(BASE + ph.file) + "\" alt=\"" + esc(ph.alt || c.title) + "\" data-fallback=\"" + esc(c.type) + "\">" +
        "<figcaption>" + (ph.caption ? "<span class=\"pl-cap\">" + esc(ph.caption) + "</span>" : "") +
        "<span class=\"pl-credit\">" + icon("camera") + (ph.page ? "<a href=\"" + esc(ph.page) + "\" target=\"_blank\" rel=\"noopener\">" + esc(ph.credit || "Photo") + "</a>" : esc(ph.credit || "Photo")) + (ph.licence ? ", " + esc(ph.licence) : "") + "</span></figcaption></figure>";
    }).join("") + "</div>" + (photos.length > 1 ?
      "<button type=\"button\" class=\"pl-gallery-nav is-prev\" data-gallery-nav=\"-1\" aria-label=\"Previous photo\" disabled><span aria-hidden=\"true\">‹</span></button>" +
      "<button type=\"button\" class=\"pl-gallery-nav is-next\" data-gallery-nav=\"1\" aria-label=\"Next photo\"><span aria-hidden=\"true\">›</span></button>" +
      "<span class=\"pl-gallery-count\" aria-live=\"polite\" data-gallery-count>1 / " + photos.length + "</span>" : "") + "</div>";
  }
  function bindGallery(galleryEl) {
    var track = galleryEl && galleryEl.querySelector(".pl-gallery-track");
    if (!track || track.dataset.galleryBound) return;
    track.dataset.galleryBound = "true";
    track.addEventListener("scroll", function () {
      var total = track.children.length, index = Math.round(track.scrollLeft / track.clientWidth);
      var count = galleryEl.querySelector("[data-gallery-count]"), prev = galleryEl.querySelector('[data-gallery-nav="-1"]'), next = galleryEl.querySelector('[data-gallery-nav="1"]');
      if (count) count.textContent = (index + 1) + " / " + total;
      if (prev) prev.disabled = index <= 0;
      if (next) next.disabled = index >= total - 1;
    }, { passive: true });
  }
  function addControls(c) {
    if (c.type === "hotel") {
      var isBase = state.base[c.city] === c.id;
      return "<button type=\"button\" class=\"btn\" data-make-base=\"" + esc(c.id) + "\"" + (isBase ? " disabled" : "") + ">" + icon("bed") + (isBase ? "This is your base" : "Make this your base in " + esc(P.cities[c.city].name)) + "</button>";
    }
    var opts = tripDays().filter(function (d) { return d.city === c.city; }).map(function (d) {
      return "<option value=\"" + d.city + "|" + d.i + "\">Day " + d.n + ", " + fmtDate(d.date) + "</option>";
    }).join("");
    if (!opts) return "<p class=\"pl-kind\">" + esc(P.cities[c.city].name) + " is not on your route. Change the route at the top to plan it.</p>";
    var best = SLOTS.filter(function (s) { return fitsSlot(c, s); })[0] || SLOTS[1];
    var slotOpts = SLOTS.map(function (s) { return "<option value=\"" + s.id + "\"" + (s === best ? " selected" : "") + ">" + s.label + "</option>"; }).join("");
    return "<div class=\"pl-addto\"><select id=\"pl-addto-day\" aria-label=\"Day\">" + opts + "</select><select id=\"pl-addto-slot\" aria-label=\"Time of day\">" + slotOpts + "</select>" +
      "<button type=\"button\" class=\"btn\" data-addto=\"" + esc(c.id) + "\">" + icon("plus") + (decided(c) ? "Pick this day" : "Add to plan") + "</button></div>";
  }
  /* ---------- the extra sections of a card the group has decided to do (its "going" block), or that one of us
     suggested ("maybe": true in that block) ---------- */
  var MOOD = { good: ["check", "Mostly good"], mixed: ["info", "Mixed"], bad: ["warn", "Complaints"] };
  function savedLink(archive) { return LOCAL && archive ? " <a class=\"pl-saved\" href=\"" + esc((window.PLANNER_ARCHIVE || "../") + archive + "/page.txt") + "\">saved copy</a>" : ""; }
  function bulletSec(c, ic, title, items) {
    return list(items).length ? "<section class=\"pl-sec\"><h4>" + icon(ic) + title + "</h4><ul>" +
      list(items).map(function (x) { return "<li>" + t(c, x) + "</li>"; }).join("") + "</ul></section>" : "";
  }
  function peopleSay(c, ps) {
    if (!ps) return "";
    var themes = list(ps.themes).map(function (th) {
      var m = MOOD[th.mood];
      var quotes = list(th.quotes).map(function (q) {
        return "<blockquote class=\"pl-quote\"><p>&ldquo;" + t(c, q.text) + "&rdquo;</p><footer>" + esc(q.who) + (q.date ? ", " + esc(q.date) : "") +
          " &middot; <a href=\"" + esc(q.url) + "\" target=\"_blank\" rel=\"noopener\">source</a>" + savedLink(q.archive) + "</footer></blockquote>";
      }).join("");
      return "<div class=\"pl-theme" + (th.mood ? " is-" + th.mood : "") + "\"><h5>" + (m ? icon(m[0]) : "") + "<span>" + t(c, th.title) + "</span>" +
        (m ? "<span class=\"pl-kind\">" + m[1] + "</span>" : "") + "</h5><p>" + t(c, th.finding) + "</p>" + quotes + "</div>";
    }).join("");
    return "<section class=\"pl-sec pl-say\"><h4>" + icon("people") + "What people say</h4>" +
      (ps.verdict ? "<p class=\"pl-verdict\">" + t(c, ps.verdict) + "</p>" : "") + themes +
      (ps.read ? "<p class=\"pl-kind xl-no\">" + t(c, ps.read) + "</p>" : "") + "</section>";
  }
  function itinerary(c, steps) {
    return list(steps).length ? "<section class=\"pl-sec pl-itin\"><h4>" + icon("clock") + "Itinerary</h4><ol>" + list(steps).map(function (s) {
      return "<li" + (s.key ? " class=\"is-key\"" : "") + "><span class=\"pl-time\">" + esc(s.time) + "</span><div><b>" + t(c, s.what) + "</b>" +
        (s.note ? "<p>" + t(c, s.note) + "</p>" : "") + "</div></li>";
    }).join("") + "</ol></section>" : "";
  }
  function goingSections(c) {
    var g = c.going;
    var book = list(g.book).length ? "<section class=\"pl-sec\"><h4>" + icon("ticket") + "Book ahead</h4><ul>" + list(g.book).map(function (b) {
      return "<li><b>" + t(c, b.what) + ":</b> " + t(c, b.when) + (/[.!?]$/.test(b.when) ? "" : ".") + (b.how ? " " + t(c, b.how) : "") + "</li>";
    }).join("") + "</ul></section>" : "";
    var videos = list(g.videos).length ? "<section class=\"pl-sec\"><h4>" + icon("eye") + "Watch before you go</h4><ul class=\"pl-links\">" + list(g.videos).map(function (v) {
      return "<li><a href=\"" + esc(v.url) + "\" target=\"_blank\" rel=\"noopener\">" + icon("link") + t(c, v.title) + "</a>" +
        (v.by ? " <span class=\"pl-kind\">" + esc(v.by) + "</span>" : "") + (v.why ? " <span>" + t(c, v.why) + "</span>" : "") + savedLink(v.archive) + "</li>";
    }).join("") + "</ul></section>" : "";
    return itinerary(c, g.schedule) + book + peopleSay(c, g.people_say) +
      bulletSec(c, "warn", "Watch out", g.watch_out) + bulletSec(c, "info", "Good to know", g.know) + bulletSec(c, "bag", "Bring", g.bring) + videos;
  }

  function openDetail(id) {
    var c = visibleCard(id);
    if (!c || !dlg) return;
    current = c;
    var g = c.getting_there || {}, pick = PICK[g.pick] || null;
    var hook = cardText(c, "hook");
    var map = (c.lat != null) ? "<a class=\"pl-map\" href=\"https://maps.apple.com/?ll=" + c.lat + "," + c.lon + "&q=" + encodeURIComponent(c.title) + "\" target=\"_blank\" rel=\"noopener\" data-map-link>" + icon("pin") + "Open in Apple Maps</a>" : "";
    var h = c.hotel, ev = c.event, b = c.boat;
    var hotelBlock = h ? "<section class=\"pl-sec\"><h4>" + icon("bed") + "The hotel</h4><dl class=\"pl-facts\">" +
      factRow("star", "Type", esc({ brand: "Big brand", boutique: "Boutique", value: "Best value" }[h.tier] || h.tier) + (h.brand ? " · " + esc(h.brand) : "")) +
      factRow("gem", "Points", h.program ? t(c, h.program) : "") +
      factRow("train", "Metro", h.metro ? t(c, h.metro) : "") +
      factRow("walk", "On foot", h.walkable ? t(c, h.walkable) : "") +
      factRow("people", "Rooms for six", h.rooms_for_six ? t(c, h.rooms_for_six) : "") +
      factRow("coin", "Rate", h.rate ? esc((h.rate.local || "") + (h.rate.usd ? " (US$" + h.rate.usd + ")" : "")) + (h.rate.basis ? "<small>" + t(c, h.rate.basis) + (h.rate.observed ? ", checked " + esc(h.rate.observed) : "") + "</small>" : "") : "") +
      factRow("cup", "Breakfast", h.breakfast ? t(c, h.breakfast) : "") + "</dl>" +
      (list(h.pros).length || list(h.cons).length ? "<div class=\"pl-proscons\">" + (list(h.pros).length ? "<div><h5>" + icon("check") + "Good</h5><ul>" + list(h.pros).map(function (x) { return "<li>" + t(c, x) + "</li>"; }).join("") + "</ul></div>" : "") +
        (list(h.cons).length ? "<div><h5>" + icon("warn") + "Watch out</h5><ul>" + list(h.cons).map(function (x) { return "<li>" + t(c, x) + "</li>"; }).join("") + "</ul></div>" : "") + "</div>" : "") +
      "</section>" : "";
    var eventBlock = ev ? "<section class=\"pl-sec\"><h4>" + icon("calendar") + "When</h4><dl class=\"pl-facts\">" +
      factRow("calendar", "Dates", esc(eventDates(c)) + " <span class=\"pl-kind\">" + esc({ confirmed: "2027 dates published", pattern: "2027 dates not out yet", permanent: "always there" }[ev.date_status] || ev.date_status || "") + "</span>") +
      factRow("pin", "Where", ev.where ? t(c, ev.where) : "") + factRow("ticket", "Tickets", ev.ticket ? t(c, ev.ticket) : "") + "</dl></section>" : "";
    var boatBlock = b ? "<section class=\"pl-sec\"><h4>" + icon("boat") + "The boat</h4><dl class=\"pl-facts\">" +
      factRow("bowl", b.dinner ? "Dinner" : "Food", b.meal ? t(c, b.meal) : (b.dinner ? "Served on board" : "")) +
      factRow("clock", "On the water", b.length ? t(c, b.length) : "") +
      factRow("route", "Route", b.route ? t(c, b.route) : "") +
      factRow("pin", "Boards at", b.pier ? t(c, b.pier) : "") +
      factRow("calendar", "Sailings", b.sailings ? t(c, b.sailings) : "") +
      factRow("people", "Aboard", b.private ? "Only your group: the whole boat is yours" : "Shared with other passengers") + "</dl></section>" : "";
    var popular = cardText(c, "why_popular"), reason = cardText(c, "why_go");
    var activities = list(c.what_to_do).filter(function (x) { return contentVisible([x]); });
    var advice = list(c.tips).filter(function (x) { return contentVisible([x]); });
    var why = (popular ? "<section class=\"pl-sec pl-why\"><h4>" + icon("people") + "Why people rate it</h4><p>" + t(c, popular) + "</p></section>" : "") +
      (reason ? "<section class=\"pl-sec pl-why\"><h4>" + icon("star") + "Why it's worth a slot</h4><p>" + t(c, reason) + "</p></section>" : "");
    var todo = activities.length ? "<section class=\"pl-sec\"><h4>" + icon("flag") + "What to do there</h4><ul>" + activities.map(function (x) { return "<li>" + t(c, x) + "</li>"; }).join("") + "</ul></section>" : "";
    var tips = advice.length ? "<section class=\"pl-sec\"><h4>" + icon("info") + "Tips</h4><ul>" + advice.map(function (x) { return "<li>" + t(c, x) + "</li>"; }).join("") + "</ul></section>" : "";
    var getting = (g.metro || g.car) ? "<section class=\"pl-sec pl-getting\"><h4>" + icon("route") + "Getting there</h4>" +
      (pick ? "<p class=\"pl-pick\">" + icon(pick.icon) + "<b>Best: " + esc(pick.label) + "</b>" + (g.why ? " " + t(c, g.why) : "") + "</p>" : "") +
      "<dl class=\"pl-facts\">" + factRow("train", "Metro", g.metro ? t(c, g.metro) : "") + factRow("car", "By car", g.car ? t(c, g.car) : "") + "</dl>" + map + "</section>" : (map ? "<section class=\"pl-sec\">" + map + "</section>" : "");
    var stay = c.type === "hotel"; /* a hotel has no visiting time, best slot or opening hours */
    var facts = "<dl class=\"pl-facts pl-keyfacts\">" +
      (stay ? "" : factRow("clock", "Time", c.time_needed ? esc(c.time_needed) : "") +
        factRow("sun", "Best", list(c.best_slot).map(function (s) { return SLOT[s] ? SLOT[s].label : (s === "full-day" ? "Full day" : s); }).join(", ")) +
        factRow("calendar", "Hours", c.hours ? t(c, c.hours) : "")) +
      factRow("warn", "Closing days", c.closed ? t(c, c.closed) : "") +
      factRow("ticket", "Booking", c.booking ? t(c, c.booking) : "") +
      factRow("coin", "Cost", c.cost ? esc((c.cost.local || "") + (c.cost.usd ? " (US$" + c.cost.usd + ")" : "")) + (c.cost.basis ? "<small>" + t(c, c.cost.basis) + "</small>" : "") : "") +
      factRow("leaf", "Mid-April", c.seasonal ? t(c, c.seasonal) : "") +
      "</dl>";
    var links = linkList(c), near = nearList(c), pairs = pairList(c), srcs = sourceList(c);
    dlg.className = "pl-detail t-" + c.type + " c-" + c.city;
    dlg.innerHTML =
      "<div class=\"pl-dhead\">" + gallery(c) +
        "<button type=\"button\" class=\"pl-iconbtn pl-close\" data-close aria-label=\"Close\">" + icon("x") + "</button></div>" +
      "<div class=\"pl-dbody\">" +
        "<div class=\"pl-kicker\">" + icon(TYPES[c.type].icon) + "<span>" + esc(TYPES[c.type].label) + "</span><span class=\"pl-dot\"></span>" + icon(CITY_ICON[c.city]) + "<span>" + esc(P.cities[c.city].name) + "</span>" + (districtName(c) ? "<span class=\"pl-dot\"></span><span>" + t(c, districtName(c)) + "</span>" : "") + "</div>" +
        "<h2 id=\"pl-dtitle\">" + t(c, c.title) + zhTag(c.zh, c.city) + "</h2>" +
        (c.going ? "<div class=\"pl-going-band" + (c.going.maybe ? " is-maybe" : "") + "\"><p>" + icon(c.going.maybe ? "chat" : "check") + "<span><b>" +
          (c.going.maybe ? "A maybe.</b> Suggested by one of us: " : "We're doing this.</b> Asked for: ") + t(c, c.going.asked) + "</span></p><p>" + t(c, c.going.summary) + "</p></div>" : "") +
        (hook ? "<p class=\"pl-dhook\">" + t(c, hook) + "</p>" : "") +
        "<div class=\"pl-tags\">" + priceLevel(c.price_level) + tagChips(c) + (c.confidence === "low" ? "<span class=\"pl-tag is-warn\">" + icon("warn") + "Thin evidence: check before going</span>" : "") + "</div>" +
        "<div class=\"pl-dactions\">" + addControls(c) +
          (decided(c) ? "" : favoriteButton(c, "btn quiet", true)) + "</div>" +
        "<div class=\"pl-dcols\"><div class=\"pl-dmain\">" + (c.going ? goingSections(c) : "") + why + boatBlock + todo + tips + hotelBlock + eventBlock + "</div>" +
          "<aside class=\"pl-dside\">" + facts + getting +
            (pairs ? "<section class=\"pl-sec\"><h4>" + icon("route") + "Pairs well with</h4><ul class=\"pl-plain\">" + pairs + "</ul></section>" : "") +
            (near ? "<section class=\"pl-sec\"><h4>" + icon("pin") + "Close by</h4><ul class=\"pl-plain\">" + near + "</ul></section>" : "") +
          "</aside></div>" +
        (links ? "<section class=\"pl-sec\"><h4>" + icon("book") + "Read more</h4><ul class=\"pl-links\">" + links + "</ul></section>" : "") +
        (srcs ? "<details class=\"pl-srcs\"><summary>" + icon("doc") + "Sources for this card (" + list(c.sources).length + ")</summary><ul>" + srcs + "</ul></details>" : "") +
        "<p class=\"pl-kind pl-checked\">Researched " + esc(c.researched || "") + ". Hours and prices change: check before going.</p>" +
      "</div>";
    dlg.setAttribute("aria-labelledby", "pl-dtitle");
    bindGallery(dlg.querySelector("[data-gallery]"));
    bindImages(dlg);
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
    dlg.scrollTop = 0;
  }
  function closeDialog(d) { if (d && d.open) { if (d.close) d.close(); else d.removeAttribute("open"); } }

  /* ---------- picker (tap an empty slot) ---------- */
  var picker = document.getElementById("pl-picker");
  var pickTarget = null, pickQ = "", pickType = "";
  function openPicker(drop) {
    var p = drop.split("|"), city = p[0], i = +p[1], slot = SLOT[p[2]];
    pickTarget = { city: city, i: i, slot: slot.id };
    pickQ = ""; pickType = "";
    renderPicker();
    if (!picker.open) { if (picker.showModal) picker.showModal(); else picker.setAttribute("open", ""); }
  }
  function renderPicker() {
    var tg = pickTarget, slot = SLOT[tg.slot], d = tripDays().filter(function (x) { return x.city === tg.city && x.i === tg.i; })[0];
    var plan = dayPlan(tg.city, tg.i);
    /* Sort by distance from where the group will be: the slot before (or else after) this one, skipping
       day trips, which are far out; breakfast sorts from the hotel when one is chosen. */
    var near = null, order = SLOTS.map(function (s) { return s.id; }), k = order.indexOf(tg.slot);
    var useAt = function (j) {
      var c = byId[plan.slots[order[j]]];
      if (c && c.type !== "trip" && c.type !== "hotel") near = { lat: c.lat, lon: c.lon, name: c.title };
      return !!near;
    };
    if (!(tg.slot === "morning" && state.base[tg.city])) {
      for (var j = k - 1; j >= 0 && !near; j--) useAt(j);
      for (j = k + 1; j < order.length && !near; j++) useAt(j);
    }
    var anchor = near || anchorOf(tg.city);
    var types = pickType ? [pickType] : slot.types;
    var hit = P.cards.filter(function (c) {
      return matches(c, { city: tg.city, types: types, q: pickQ.toLowerCase() }) ||
        (!pickType && fitsSlot(c, slot) && matches(c, { city: tg.city, q: pickQ.toLowerCase() }));  /* dinner cruises in the dinner slot */
    });
    hit = sorted(hit, anchor ? "near" : "top", anchor);
    var chips = "<button type=\"button\" class=\"pl-chip\" data-pick-type=\"\" aria-pressed=\"" + !pickType + "\">Suggested</button>" +
      TYPE_ORDER.filter(function (k) { return k !== "hotel"; }).map(function (k) {
        return "<button type=\"button\" class=\"pl-chip t-" + k + "\" data-pick-type=\"" + k + "\" aria-pressed=\"" + (pickType === k) + "\">" + icon(TYPES[k].icon) + esc(TYPES[k].plural) + "</button>";
      }).join("");
    picker.className = "pl-picker c-" + tg.city;
    picker.innerHTML = "<div class=\"pl-phead\"><div><div class=\"pl-kicker\">" + icon(slot.icon) + "<span>" + esc(slot.label) + "</span><span class=\"pl-dot\"></span><span>Day " + (d ? d.n + ", " + fmtDate(d.date) : "") + "</span><span class=\"pl-dot\"></span><span>" + esc(P.cities[tg.city].name) + "</span></div>" +
      "<h2>" + esc(slot.hint) + "</h2>" + (anchor ? "<p class=\"pl-kind\">Sorted by distance from " + t({ city: tg.city }, anchor.name) + ".</p>" : "") + "</div>" +
      "<button type=\"button\" class=\"pl-iconbtn pl-close\" data-close aria-label=\"Close\">" + icon("x") + "</button></div>" +
      "<div class=\"pl-pfilters\"><div class=\"pl-chips\">" + chips + "</div>" +
      "<label class=\"pl-search\">" + icon("search") + "<input id=\"pl-pq\" type=\"search\" placeholder=\"Search\" value=\"" + esc(pickQ) + "\" aria-label=\"Search cards\"></label></div>" +
      "<div class=\"pl-cards is-picker\">" + (hit.length ? hit.map(function (c) { return cardHTML(c, { anchor: anchor, choose: true }); }).join("") : "<p class=\"pl-none\">Nothing here yet for this city.</p>") + "</div>";
    bindImages(picker);
  }

  /* ---------- plan changes ---------- */
  function setSlot(city, i, slot, id) {
    var p = dayPlan(city, i);
    if (id) p.slots[slot] = id; else delete p.slots[slot];
  }
  function parseDrop(s) { var p = s.split("|"); return { city: p[0], i: +p[1], slot: p[2] }; }
  /* A slot is open when it is empty and not taken up by a day trip; a day trip also needs the afternoon. */
  function slotOpen(p, sid) {
    if (p.slots[sid]) return false;
    var mid = visibleCard(p.slots.midday);
    return !(sid === "afternoon" && mid && mid.type === "trip");
  }
  function openFor(c, p) {
    return function (s) { return slotOpen(p, s.id) && (c.type !== "trip" || slotOpen(p, "afternoon")); };
  }
  function firstFreeSlot(c, city, i) {
    var p = dayPlan(city, i);
    var fits = SLOTS.filter(function (s) { return fitsSlot(c, s); });
    var free = fits.filter(openFor(c, p))[0];
    return (free || fits[0] || SLOTS[1]).id;
  }
  var lastDay = null;
  function quickAdd(id) {
    var c = visibleCard(id);
    if (!c) return;
    var days = tripDays().filter(function (d) { return d.city === c.city; });
    if (!days.length) { toast(P.cities[c.city].name + " is not on your route yet. Pick a route that includes it at the top."); return; }
    var fits = SLOTS.filter(function (s) { return fitsSlot(c, s); });
    var target = null;
    if (lastDay && lastDay.city === c.city) {
      var p = dayPlan(lastDay.city, lastDay.i);
      var free = fits.filter(openFor(c, p))[0];
      if (free) target = { city: lastDay.city, i: lastDay.i, slot: free.id };
    }
    if (!target) {
      days.some(function (d) {
        var p = dayPlan(d.city, d.i);
        var free = fits.filter(openFor(c, p))[0];
        if (free) { target = { city: d.city, i: d.i, slot: free.id }; return true; }
        return false;
      });
    }
    if (!target) { toast("Every " + (fits[0] ? fits[0].label.toLowerCase() : "") + " slot in " + P.cities[c.city].name + " is full. Drag the card onto a day to swap it in."); return; }
    setSlot(target.city, target.i, target.slot, id);
    lastDay = { city: target.city, i: target.i };
    save(); render();
    var dn = tripDays().filter(function (d) { return d.city === target.city && d.i === target.i; })[0];
    toast("Added to day " + (dn ? dn.n : "") + ", " + SLOT[target.slot].label.toLowerCase() + ".", dn ? dn.n : null);
  }
  var toastTimer = null;
  function toast(msg, dayN) {
    var el = document.getElementById("pl-toast");
    if (!el) return;
    el.innerHTML = esc(msg) + (dayN ? " <a href=\"#pl-day-" + dayN + "\" data-jump=\"" + dayN + "\">Show</a>" : "");
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 4200);
  }

  /* ---------- plan files ---------- */
  function planFile() {
    return { app: "china27-planner", version: 1, v: state.v, saved_at: new Date().toISOString(), cards_built: P.built, start: state.start, route: state.route, legs: state.legs, plans: state.plans, base: state.base, saved: state.saved };
  }
  function planText() {
    var lines = ["China 2027 plan", ""];
    var days = tripDays(), lastLeg = -1;
    days.forEach(function (d) {
      if (d.leg !== lastLeg) {
        var leg = state.legs[d.leg], base = state.base[d.city] && byId[state.base[d.city]];
        lines.push(P.cities[d.city].name.toUpperCase() + " (" + leg.days + " days" + (leg.who ? ", " + leg.who : "") + ")" + (base ? ", staying at " + base.title : ""));
        lastLeg = d.leg;
      }
      var p = dayPlan(d.city, d.i);
      lines.push("Day " + d.n + ", " + fmtDate(d.date) + (p.note ? ": " + p.note : ""));
      SLOTS.forEach(function (s) {
        var c = visibleCard(p.slots[s.id]);
        if (c) lines.push("  " + s.label + ": " + c.title + (c.zh ? " " + c.zh : "") + (districtName(c) ? " (" + districtName(c) + ")" : ""));
      });
      lines.push("");
    });
    return lines.join("\n");
  }
  var io = document.getElementById("pl-io");
  var pendingYes = null;
  function ask(message, yesLabel, onYes) {
    pendingYes = onYes;
    io.innerHTML = "<div class=\"pl-phead\"><h2>" + icon("warn") + "Are you sure?</h2>" +
      "<button type=\"button\" class=\"pl-iconbtn pl-close\" data-close aria-label=\"Close\">" + icon("x") + "</button></div>" +
      "<p>" + esc(message) + "</p><p class=\"pl-io-btns\"><button type=\"button\" class=\"btn\" data-act=\"confirm-yes\">" + icon("check") + esc(yesLabel) + "</button>" +
      "<button type=\"button\" class=\"btn quiet\" data-close>Cancel</button></p>";
    io.className = "pl-io";
    if (!io.open) { if (io.showModal) io.showModal(); else io.setAttribute("open", ""); }
  }
  function showIO(mode, text) {
    io.innerHTML = "<div class=\"pl-phead\"><h2>" + (mode === "import" ? icon("upload") + "Load a plan" : mode === "text" ? icon("copy") + "Your plan as text" : icon("download") + "Your plan file") + "</h2>" +
      "<button type=\"button\" class=\"pl-iconbtn pl-close\" data-close aria-label=\"Close\">" + icon("x") + "</button></div>" +
      (mode === "import"
        ? "<p>Choose a plan file someone sent you (it ends in .json), or paste its contents below. This replaces the plan in this browser, so save yours first if you want to keep it.</p>" +
          "<p><label class=\"btn\">" + icon("upload") + "Choose plan file<input id=\"pl-file\" type=\"file\" accept=\".json,application/json\" hidden></label></p>" +
          "<textarea id=\"pl-paste\" rows=\"7\" placeholder=\"Or paste the plan here\"></textarea>" +
          "<p><button type=\"button\" class=\"btn\" data-act=\"import-paste\">" + icon("check") + "Load pasted plan</button></p>"
        : "<p>" + (mode === "text" ? "Copied if your browser allowed it. If not, select all of it below and copy." : "If the download did not start, copy all of this into a file ending in .json, or send it as it is: Load plan file accepts pasted text too.") + "</p>" +
          "<textarea rows=\"14\" readonly>" + esc(text) + "</textarea>") +
      "<p class=\"pl-io-msg\" id=\"pl-io-msg\" role=\"status\"></p>";
    io.className = "pl-io";
    if (!io.open) { if (io.showModal) io.showModal(); else io.setAttribute("open", ""); }
    var ta = io.querySelector("textarea[readonly]");
    if (ta) { ta.focus(); ta.select(); }
  }
  function exportPlan() {
    var text = JSON.stringify(planFile(), null, 1);
    var framed = false;
    try { framed = window.top !== window.self; } catch (e) { framed = true; }
    var ok = false;
    try {
      var blob = new Blob([text], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "china-2027-plan-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      ok = true;
    } catch (e) { ok = false; }
    if (ok && !framed) toast("Plan file saved to your downloads. Send it to the group, or load it on another device.");
    else showIO("export", text);
  }
  function importText(text) {
    var data;
    try { data = JSON.parse(text); } catch (e) { return "That is not a plan file (it could not be read as JSON)."; }
    if (!data || data.app !== "china27-planner") return "That file is not a plan from this planner.";
    var missing = 0;
    Object.keys(data.plans || {}).forEach(function (city) {
      list(data.plans[city]).forEach(function (day) { Object.keys((day && day.slots) || {}).forEach(function (s) { if (!byId[day.slots[s]]) missing++; }); });
    });
    var keep = { deckCity: state.deckCity, deckType: state.deckType, deckTag: state.deckTag, deckPrice: state.deckPrice, deckSaved: state.deckSaved };
    state = clean(Object.assign({}, data, keep));
    save(); render();
    closeDialog(io);
    toast("Plan loaded." + (missing ? " " + (missing > 1 ? missing + " cards in it are no longer in the deck and were" : "1 card in it is no longer in the deck and was") + " left out." : ""));
    return "";
  }
  function copyText() {
    var text = planText();
    var done = function () { toast("Plan copied. Paste it into the group chat."); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { showIO("text", text); });
    } else showIO("text", text);
  }

  /* ---------- drag and drop (mouse, pen and touch) ---------- */
  var drag = null, justDragged = 0, scrollRAF = null;
  function onDown(e) {
    if (e.button !== 0) return;
    var el = e.target.closest("[data-drag]");
    if (!el || !root.contains(el)) return;
    var grip = e.target.closest("[data-grip]");
    if (e.pointerType !== "mouse" && !grip) return; /* on touch screens only the grip drags, so the page still scrolls */
    if (!grip && e.target.closest("button, a, input, select, textarea, label")) return;
    drag = { id: el.getAttribute("data-card"), from: el.getAttribute("data-from"), x: e.clientX, y: e.clientY, el: el, started: false };
    if (grip) e.preventDefault();
    document.addEventListener("pointermove", onMove, { passive: false });
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onCancel);
  }
  function startDrag() {
    var c = byId[drag.id];
    drag.started = true;
    var g = document.createElement("div");
    g.className = "pl-ghost t-" + c.type;
    g.innerHTML = icon(TYPES[c.type].icon) + "<span>" + esc(c.title) + "</span>";
    document.body.appendChild(g);
    drag.ghost = g;
    drag.el.classList.add("is-dragging");
    root.classList.add("is-dragging");
    Array.prototype.forEach.call(root.querySelectorAll("[data-drop]"), function (t) {
      var v = t.getAttribute("data-drop");
      if (v === "deck") { if (drag.from) t.classList.add("can-drop"); return; }
      if (parseDrop(v).city === c.city) t.classList.add("can-drop"); else t.classList.add("no-drop");
    });
  }
  function onMove(e) {
    if (!drag) return;
    if (!drag.started) {
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 7) return;
      startDrag();
    }
    e.preventDefault();
    drag.ghost.style.transform = "translate(" + (e.clientX + 12) + "px," + (e.clientY + 10) + "px)";
    var under = document.elementFromPoint(e.clientX, e.clientY);
    var target = under && under.closest("[data-drop]");
    if (target && !target.classList.contains("can-drop")) target = null;
    if (drag.over && drag.over !== target) drag.over.classList.remove("is-over");
    if (target) target.classList.add("is-over");
    drag.over = target;
    drag.vy = e.clientY < 80 ? -1 : (e.clientY > window.innerHeight - 80 ? 1 : 0);
    if (drag.vy && !scrollRAF) scrollRAF = requestAnimationFrame(autoScroll);
  }
  function autoScroll() {
    scrollRAF = null;
    if (!drag || !drag.vy) return;
    window.scrollBy(0, drag.vy * 14);
    scrollRAF = requestAnimationFrame(autoScroll);
  }
  function endDrag() {
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerup", onUp);
    document.removeEventListener("pointercancel", onCancel);
    if (drag && drag.started) {
      if (drag.ghost) drag.ghost.remove();
      drag.el.classList.remove("is-dragging");
      root.classList.remove("is-dragging");
      Array.prototype.forEach.call(root.querySelectorAll(".can-drop, .no-drop, .is-over"), function (t) { t.classList.remove("can-drop", "no-drop", "is-over"); });
      justDragged = Date.now();
    }
  }
  function onUp() {
    if (!drag) return;
    var d = drag, target = d.over;
    endDrag();
    drag = null;
    if (!d.started || !target) return;
    var v = target.getAttribute("data-drop");
    if (v === "deck") {
      if (d.from) { var f = parseDrop(d.from); setSlot(f.city, f.i, f.slot, null); }
    } else {
      var to = parseDrop(v), existing = dayPlan(to.city, to.i).slots[to.slot];
      if (d.from) {
        var from = parseDrop(d.from);
        if (from.city === to.city && from.i === to.i && from.slot === to.slot) return;
        setSlot(from.city, from.i, from.slot, existing || null);
      }
      setSlot(to.city, to.i, to.slot, d.id);
      lastDay = { city: to.city, i: to.i };
    }
    save(); render();
  }
  function onCancel() { endDrag(); drag = null; }
  root.addEventListener("pointerdown", onDown);
  /* A card grabbed by its photo would start the browser's own image drag, which cancels ours (Chrome, Edge). */
  root.addEventListener("dragstart", function (e) { if (e.target.closest && e.target.closest("[data-drag]")) e.preventDefault(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && drag) { onCancel(); } });

  /* ---------- events ---------- */
  function updateFavorite(button) {
    var id = button.getAttribute("data-heart");
    if (!visibleCard(id)) return;
    var index = state.saved.indexOf(id), saved = index < 0;
    if (saved) state.saved.push(id);
    else state.saved.splice(index, 1);
    save(false);

    var deck = document.getElementById("pl-deck");
    var restoreFocus = deck.contains(button);
    renderDeck(); bindImages(root);
    var hearts = document.querySelectorAll('[data-heart="' + CSS.escape(id) + '"]');
    hearts.forEach(function (heart) {
      heart.classList.toggle("is-on", saved);
      heart.setAttribute("aria-pressed", saved);
    });
    if (restoreFocus) {
      var next = deck.querySelector('[data-heart="' + CSS.escape(id) + '"]') || deck.querySelector('[data-deck-view="favorites"]');
      next.focus({ preventScroll: true });
    }
  }
  function onClick(e) {
    if (Date.now() - justDragged < 350) { e.preventDefault(); return; }
    var el;
    if ((el = e.target.closest("[data-close]"))) { closeDialog(el.closest("dialog")); return; }
    if ((el = e.target.closest("[data-gallery-nav]"))) {
      var galleryEl = el.closest("[data-gallery]"), track = galleryEl && galleryEl.querySelector(".pl-gallery-track");
      if (track) track.scrollTo({ left: track.scrollLeft + (+el.getAttribute("data-gallery-nav") * track.clientWidth), behavior: "auto" });
      return;
    }
    if ((el = e.target.closest("[data-card-photo-nav]"))) { movePhotoCarousel(el); return; }
    if ((el = e.target.closest("[data-open]"))) { openDetail(el.getAttribute("data-open")); return; }
    if ((el = e.target.closest("[data-heart]"))) { updateFavorite(el); return; }
    if ((el = e.target.closest("[data-add]"))) { quickAdd(el.getAttribute("data-add")); return; }
    if ((el = e.target.closest("[data-choose]"))) {
      if (pickTarget) {
        setSlot(pickTarget.city, pickTarget.i, pickTarget.slot, el.getAttribute("data-choose"));
        lastDay = { city: pickTarget.city, i: pickTarget.i };
        save(); closeDialog(picker); render();
      }
      return;
    }
    if ((el = e.target.closest("[data-addto]"))) {
      var dv = document.getElementById("pl-addto-day").value.split("|"), sv = document.getElementById("pl-addto-slot").value;
      setSlot(dv[0], +dv[1], sv, el.getAttribute("data-addto"));
      lastDay = { city: dv[0], i: +dv[1] };
      save(); closeDialog(dlg); render();
      var dn = tripDays().filter(function (d) { return d.city === dv[0] && d.i === +dv[1]; })[0];
      toast("Added to day " + (dn ? dn.n : "") + ".", dn ? dn.n : null);
      return;
    }
    if ((el = e.target.closest("[data-make-base]"))) {
      var hc = byId[el.getAttribute("data-make-base")];
      if (hc) { state.base[hc.city] = hc.id; save(); render(); openDetail(hc.id); toast("Distances in " + P.cities[hc.city].name + " now start from " + hc.title + "."); }
      return;
    }
    if ((el = e.target.closest("[data-pick]"))) { openPicker(el.getAttribute("data-pick")); return; }
    if ((el = e.target.closest("[data-pick-type]"))) { pickType = el.getAttribute("data-pick-type"); renderPicker(); return; }
    if ((el = e.target.closest("[data-remove]"))) { var r = parseDrop(el.getAttribute("data-remove")); setSlot(r.city, r.i, r.slot, null); save(); render(); return; }
    if ((el = e.target.closest("[data-day-move]"))) {
      var m = el.getAttribute("data-day-move").split("|"), arr = state.plans[m[0]] || [], a = +m[1], b = a + (+m[2]);
      dayPlan(m[0], Math.max(a, b));
      var tmp = arr[a]; arr[a] = arr[b]; arr[b] = tmp;
      save(); render();
      return;
    }
    if ((el = e.target.closest("[data-day-clear]"))) { var dc = el.getAttribute("data-day-clear").split("|"); var dp = dayPlan(dc[0], +dc[1]); dp.slots = {}; save(); render(); return; }
    if ((el = e.target.closest("[data-deck-city]"))) { state.deckCity = el.getAttribute("data-deck-city"); state.deckTag = ""; save(); renderDeck(); bindImages(root); return; }
    if ((el = e.target.closest("[data-deck-type]"))) { state.deckType = el.getAttribute("data-deck-type"); save(); renderDeck(); bindImages(root); return; }
    if ((el = e.target.closest("[data-deck-view]"))) {
      var view = el.getAttribute("data-deck-view"), favorites = view === "favorites";
      if (state.deckSaved === favorites) return;
      state.deckSaved = favorites;
      state.deckType = state.deckTag = state.deckPrice = deckQ = "";
      save(false); renderDeck(); bindImages(root);
      root.querySelector('[data-deck-view="' + view + '"]').focus({ preventScroll: true });
      return;
    }
    if ((el = e.target.closest("[data-leg-days]"))) {
      var ld = el.getAttribute("data-leg-days").split(":"), leg = state.legs[+ld[0]];
      leg.days = Math.max(1, Math.min(21, leg.days + (+ld[1])));
      if (state.route !== "custom") state.route = "custom";
      save(); render();
      return;
    }
    if ((el = e.target.closest("[data-sample]"))) {
      var sl = state.legs[+el.getAttribute("data-sample")], sample = (P.samples || {})[sl.city] || [], filledDays = 0;
      for (var i = 0; i < sl.days && i < sample.length; i++) {
        var plan = dayPlan(sl.city, i);
        if (Object.keys(plan.slots).length) continue;
        Object.keys(sample[i].slots || {}).forEach(function (s) { if (byId[sample[i].slots[s]]) plan.slots[s] = sample[i].slots[s]; });
        if (!plan.note && sample[i].title) plan.note = sample[i].title;
        filledDays++;
      }
      save(); render();
      toast(filledDays ? "Filled " + filledDays + " empty day" + (filledDays > 1 ? "s" : "") + " from the sample week. Drag cards around to make it yours." : "No empty days to fill. Clear a day first.");
      return;
    }
    if ((el = e.target.closest("[data-clear-leg]"))) {
      var cl = state.legs[+el.getAttribute("data-clear-leg")];
      ask("Clear every day in " + P.cities[cl.city].name + "? Your saved cards stay saved.", "Clear " + P.cities[cl.city].name, function () { state.plans[cl.city] = []; save(); render(); });
      return;
    }
    if ((el = e.target.closest("[data-to-deck]"))) {
      var deckEl = document.getElementById("pl-deck");
      if (deckEl) { var y = deckEl.getBoundingClientRect().top + window.pageYOffset - (document.getElementById("pl-strip").offsetHeight || 0) - 70; window.scrollTo({ top: y, behavior: "smooth" }); }
      return;
    }
    if ((el = e.target.closest("[data-jump]"))) {
      var target = document.getElementById("pl-day-" + el.getAttribute("data-jump"));
      if (target) {
        e.preventDefault();
        var hiddenView = target.closest(".view[hidden]");
        if (hiddenView) location.hash = hiddenView.id;
        setTimeout(function () {
          target.scrollIntoView({ behavior: hiddenView ? "auto" : "smooth", block: "start" });
          target.classList.add("is-flash");
          setTimeout(function () { target.classList.remove("is-flash"); }, 1200);
        }, hiddenView ? 60 : 0);
      }
      return;
    }
    if ((el = e.target.closest("[data-act]"))) {
      var act = el.getAttribute("data-act");
      if (act === "export") exportPlan();
      else if (act === "import") showIO("import");
      else if (act === "text") copyText();
      else if (act === "reset") { ask("Start over? This clears every day in this browser. Save a plan file first if you want to keep it.", "Clear the plan", function () { var keepSaved = state.saved; state = defaults(); state.saved = keepSaved; save(); render(); }); }
      else if (act === "confirm-yes") { var fn = pendingYes; pendingYes = null; closeDialog(io); if (fn) fn(); }
      else if (act === "import-paste") { var msg = importText(document.getElementById("pl-paste").value); if (msg) document.getElementById("pl-io-msg").textContent = msg; }
      else if (act === "add-leg") { var used = state.legs.map(function (l) { return l.city; }); var next = availableCities().filter(function (k) { return used.indexOf(k) < 0; })[0] || availableCities()[0]; state.legs.push({ city: next, days: 4, who: "" }); save(); render(); }
      else if (act === "drop-leg") { state.legs.pop(); save(); render(); }
    }
  }
  document.addEventListener("click", function (e) {
    if (!root.contains(e.target) && !(dlg && dlg.contains(e.target)) && !(picker && picker.contains(e.target)) && !(io && io.contains(e.target)) && !e.target.closest("#pl-toast, [data-heart], [data-card-photo-nav]")) return;
    onClick(e);
  });
  [dlg, picker, io].forEach(function (d) {
    if (!d) return;
    d.addEventListener("click", function (e) { if (e.target === d) closeDialog(d); }); /* click on the backdrop */
  });
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (!el || !(root.contains(el) || (io && io.contains(el)))) return;
    if (el.id === "pl-route") {
      state.route = el.value;
      if (el.value !== "custom") state.legs = freshLegs(el.value);
      if (state.legs.map(function (l) { return l.city; }).indexOf(state.deckCity) < 0) state.deckCity = state.legs[0].city;
      save(); render();
      if (Picks && isPath(el.value)) Picks.setPath(el.value);   // the Start page and the city pages follow
    } else if (el.id === "pl-start") {
      if (/^\d{4}-\d{2}-\d{2}$/.test(el.value)) { state.start = el.value; save(); render(); }
    } else if (el.hasAttribute("data-leg-city")) {
      state.legs[+el.getAttribute("data-leg-city")].city = el.value; save(); render();
    } else if (el.hasAttribute("data-base")) {
      if (el.value) state.base[el.getAttribute("data-base")] = el.value; else delete state.base[el.getAttribute("data-base")];
      save(); render();
    } else if (el.id === "pl-tag") { state.deckTag = el.value; save(); renderDeck(); bindImages(root); }
    else if (el.id === "pl-price") { state.deckPrice = el.value; save(); renderDeck(); bindImages(root); }
    else if (el.id === "pl-sort") { deckSort = el.value; renderDeck(); bindImages(root); }
    else if (el.id === "pl-file" && el.files && el.files[0]) {
      var reader = new FileReader();
      reader.onload = function () { var msg = importText(String(reader.result || "")); if (msg) document.getElementById("pl-io-msg").textContent = msg; };
      reader.readAsText(el.files[0]);
    }
  });
  var qTimer = null;
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.id === "pl-q") {
      deckQ = el.value;
      clearTimeout(qTimer);
      qTimer = setTimeout(function () {
        var pos = el.selectionStart;
        renderDeck(); bindImages(root);
        var again = document.getElementById("pl-q");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (x) { /* ignore */ } }
      }, 180);
    } else if (el.id === "pl-pq") {
      pickQ = el.value;
      clearTimeout(qTimer);
      qTimer = setTimeout(function () {
        var pos = el.selectionStart;
        renderPicker();
        var again = document.getElementById("pl-pq");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (x) { /* ignore */ } }
      }, 180);
    } else if (el.hasAttribute && el.hasAttribute("data-note")) {
      var n = el.getAttribute("data-note").split("|");
      dayPlan(n[0], +n[1]).note = el.value.slice(0, 120);
      save();
    }
  });
  root.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("pl-note")) e.target.blur();
  });

  /* The dialogs move to the end of the page, so other views can open a card while the planner view is hidden. */
  [dlg, picker, io, document.getElementById("pl-toast")].forEach(function (d) { if (d && d.parentNode !== document.body) document.body.appendChild(d); });

  /* Other views can open a card, jump to the planner with a search, or read the plan (the city pages use these). */
  window.TripPlanner = {
    open: openDetail,
    add: quickAdd,
    closedNote: closedNote,
    setBase: function (city, id) {
      if (!visibleCard(id) || !P.cities[city] || !showCity(city)) return;
      state.base[city] = id; save(); render();
      toast("Distances in " + P.cities[city].name + " now start from " + byId[id].title + ".");
    },
    base: function (city) { return state.base[city] || null; },
    isSaved: function (id) { return state.saved.indexOf(id) >= 0; },
    favoriteButton: favoriteButton,
    photoCarousel: photoCarousel,
    bindPhotoCarousels: bindPhotoCarousels,
    inPlan: function (id) {
      return Object.keys(state.plans).some(function (city) {
        return state.plans[city].some(function (d) { return Object.keys(d.slots).some(function (k) { return d.slots[k] === id; }); });
      });
    },
    find: function (city, q, type) {
      if (!showCity(city)) return;
      if (P.cities[city]) state.deckCity = city;
      deckQ = q || ""; state.deckType = TYPES[type] ? type : "";
      state.deckSaved = false;
      state.deckTag = state.deckPrice = "";
      save(); renderDeck(); bindImages(root);
    }
  };

  render();
})();
