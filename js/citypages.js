/* City pages: photo-led blocks drawn from the planner cards (js/planner-data.js), placed by markers in the views.
     <header data-city-hero="beijing">…the view's own h1 and intro…</header>   photo header with vibe words
     <div data-city-compare></div>                                             the three cities side by side
     <div data-city-picks="beijing" data-types="do,wander" data-limit="6"></div>  top picks with why people go
     <div data-city-hotels="beijing"></div>                                    hotels by tier
     <div data-city-going="beijing"></div>                                     what the group has decided to do (cards with a "going" block)
     <div data-city-maybe="beijing"></div>                                     one person's suggestions, not decided ("going" with "maybe": true);
                                                                               its [data-maybe-sec] and [data-maybe-link] hide while the city has none
     <div data-going-strip></div>                                              the same, both cities, short, maybes in a row of their own
                                                                               (its [data-going-sec] hides when there are neither)
     <div data-eat-going></div>                                                food and drink the group suggested ("going" with "page":
                                                                               "restaurants"), by city, at the top of the Restaurants tab; those
                                                                               cards stay off the city pages and the Start strip; its
                                                                               [data-eat-sec] and [data-eat-link] hide while there are none
   Needs js/icons.js, js/planner-data.js and js/planner.js (for the card dialog and "add to a day") first. */
(function () {
  "use strict";
  var P = window.TRIP_PLANNER, Settings = window.TripSettings;
  if (!P) return;
  var icon = window.TripIcon || function () { return ""; };
  var BASE = window.PLANNER_BASE || "";
  var VIEW = { beijing: "beijing", shanghai: "shanghai", hong_kong: "hongkong" };
  var CITY_ICON = { beijing: "gate", shanghai: "tower", hong_kong: "sail" };
  var TYPES = {
    "do": ["flag", "Do"], wander: ["walk", "Wander"], eat: ["bowl", "Eat"], night: ["moon", "Evening"],
    trip: ["mountain", "Day trip"], classic: ["temple", "Classic"], event: ["party", "Event"], hotel: ["bed", "Hotel"]
  };
  var PLURAL = { "do": "Things to do", wander: "Wander and shop", eat: "Food", night: "Evenings", trip: "Day trips", classic: "Classics with a guide", event: "Events", hotel: "Hotels" };
  var FAVORITES = ["chiikawa", "snoopy", "jewelry"];
  var NIGHTLIFE = [
    ["Speakeasies & hidden bars", ["speakeasy"]],
    ["Rooftop & skyline bars", ["rooftop"]],
    ["Cocktail bars", ["cocktails"]],
    ["Live music, karaoke & beer", ["live-music", "karaoke", "craft-beer"]]
  ];
  /* Boat rides: the cards with a boat block, split by whether dinner is served on board; cheapest first in each group. */
  var BOATS = [
    ["Dinner cruises", function (c) { return !!c.boat.dinner; }],
    ["Boat rides without dinner", function (c) { return !c.boat.dinner; }]
  ];
  var PICK = { metro: ["train", "Metro"], car: ["car", "Taxi or DiDi"], either: ["route", "Metro or taxi"], driver: ["steering", "Hired driver"], walk: ["walk", "Walk"], ferry: ["ferry", "Ferry"] };
  var TIERS = [["brand", "Big brands", "Hilton, Hyatt and the other chains: points, big rooms, predictable."],
    ["boutique", "Boutique", "Smaller places with character, in the lanes and old buildings."],
    ["value", "Best value", "Clean, central and cheaper, so the money goes on food and evenings."]];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function list(a) { return Array.isArray(a) ? a : (a ? [a] : []); }
  function cardText(c, field) { return Settings ? Settings.cardText(c, field) : c[field]; }
  function lang(city) { return (P.cities[city] && P.cities[city].lang) || "zh-Hans"; }
  function zh(s, city) { return s ? " <span class=\"zh\" lang=\"" + lang(city) + "\">" + esc(s) + "</span>" : ""; }
  function district(c) { var d = ((P.cities[c.city] || {}).districts || {})[c.district]; return d ? d.name : (c.area_name || ""); }
  function price(lv) {
    var n = (lv || "").length;
    return n ? "<span class=\"pl-price\"><b>" + "$".repeat(n) + "</b>" + "$".repeat(3 - n) + "</span>" : "";
  }
  function firstSentence(s, max) {
    s = String(s || "").trim();
    var m = /^(.{40,}?[.!?])\s/.exec(s + " ");
    var out = m ? m[1] : s;
    return out.length > (max || 220) ? out.slice(0, (max || 220) - 1).replace(/\s+\S*$/, "") + "…" : out;
  }
  function thumb(c, cls) {
    var ph = c.photo;
    var kind = TYPES[c.type] ? c.type : "do";
    if (ph && ph.file) {
      return "<span class=\"pl-thumb " + cls + "\"><img src=\"" + esc(BASE + ph.file) + "\" alt=\"" + esc(ph.alt || c.title) + "\"" + (ph.caption ? " title=\"" + esc(ph.caption) + "\"" : "") + " loading=\"lazy\" data-fallback=\"" + kind + "\"></span>";
    }
    return "<span class=\"pl-thumb is-tile " + cls + "\">" + icon(TYPES[kind][0]) + "</span>";
  }
  function credit(ph) {
    if (!ph) return "";
    var who = esc(ph.credit || "");
    var lic = ph.licence ? ", " + esc(ph.licence) : "";
    return ph.page ? "<a href=\"" + esc(ph.page) + "\" target=\"_blank\" rel=\"noopener\">" + icon("camera") + who + lic + "</a>" : who + lic;
  }
  function rank(c) {
    return (c.pick ? 100 - c.pick : 0) + (c.featured ? 8 : 0) + (c.confidence === "high" ? 3 : c.confidence === "medium" ? 2 : 0) + (c.photo ? 2 : 0) +
      (list(c.tags).indexOf("local-favourite") >= 0 ? 1 : 0) - (list(c.tags).indexOf("touristy") >= 0 ? 1 : 0);
  }
  function comparePicks(a, b) { return rank(b) - rank(a) || a.title.localeCompare(b.title); }
  function api() { return window.TripPlanner || null; }
  function usd(s) { var m = /(\d[\d,]*)/.exec(String(s || "")); return m ? parseInt(m[1].replace(/,/g, ""), 10) : null; }
  /* the middle of a card's per-person US$ range ("18-23" gives 20.5), for cheapest-first lists */
  function usdMid(c) {
    var n = String((c.cost || {}).usd || "").replace(/,/g, "").match(/\d+(?:\.\d+)?/g);
    return n ? (n.length > 1 ? (parseFloat(n[0]) + parseFloat(n[1])) / 2 : parseFloat(n[0])) : null;
  }
  /* cheapest good option first: cards resting on thin evidence (confidence low) go after the rest */
  function cheapestFirst(a, b) {
    var x = usdMid(a), y = usdMid(b);
    return (a.confidence === "low") - (b.confidence === "low") ||
      (x == null ? 9e9 : x) - (y == null ? 9e9 : y) || comparePicks(a, b);
  }
  /* "2026-12-03" -> "3 Dec 2026"; anything else is shown as written */
  function day(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
    return m ? +m[3] + " " + "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[+m[2] - 1] + " " + m[1] : String(s || "");
  }

  /* ---------- the photo header of a city view ---------- */
  function hero(el) {
    var key = el.getAttribute("data-city-hero"), city = P.cities[key];
    if (!city || el.getAttribute("data-done")) return;
    el.setAttribute("data-done", "1");
    el.classList.add("city-hero", "c-" + key);
    /* fact lists and anything marked no-hero stay below the photo, in the page's normal style */
    var below = Array.prototype.filter.call(el.children, function (k) { return k.matches(".facts, .jump, .no-hero, dl, .note, nav[aria-label='On this page']"); });
    var after = el;
    below.forEach(function (k) { after.parentNode.insertBefore(k, after.nextSibling); after = k; });
    var body = document.createElement("div");
    body.className = "city-hero-body";
    while (el.firstChild) body.appendChild(el.firstChild);
    el.appendChild(body);
    if (city.hero && city.hero.file) {
      el.insertAdjacentHTML("afterbegin", "<img src=\"" + esc(BASE + city.hero.file) + "\" alt=\"" + esc(city.hero.alt || city.name) + "\" data-fallback=\"city\">");
      el.insertAdjacentHTML("beforeend", "<p class=\"credit\">" + credit(city.hero) + "</p>");
    }
    var extra = "";
    if (list(city.vibe).length) extra += "<div class=\"vibe-words\">" + list(city.vibe).map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("") + "</div>";
    extra += "<div class=\"city-hero-cta\"><a class=\"btn\" href=\"#plan\" data-plan-city=\"" + key + "\">" + icon("calendar") + "Plan days in " + esc(city.name) + "</a>" +
      (el.getAttribute("data-hotels-link") ? "<a class=\"btn ghost\" href=\"#" + esc(el.getAttribute("data-hotels-link")) + "\">" + icon("bed") + "Hotels</a>" : "") + "</div>";
    body.insertAdjacentHTML("beforeend", extra);
  }

  /* ---------- the three cities side by side ---------- */
  function compare(el) {
    var keys = Object.keys(P.cities).filter(function (city) { return !Settings || Settings.showCity(city); });
    el.innerHTML = "<div class=\"city-compare\">" + keys.map(function (key) {
      var city = P.cities[key], cards = P.cards.filter(function (c) { return c.city === key; });
      var n = function (types) { return cards.filter(function (c) { return types.indexOf(c.type) >= 0; }).length; };
      var rates = cards.filter(function (c) { return c.type === "hotel" && c.hotel && c.hotel.rate; }).map(function (c) { return usd(c.hotel.rate.usd); }).filter(function (x) { return x; });
      var counts = [[n(["do", "classic", "event"]), "things to do", "flag"], [n(["wander"]), "places to wander", "walk"], [n(["eat"]), "places to eat", "bowl"], [n(["night"]), "evenings", "moon"], [n(["trip"]), "day trips", "mountain"]]
        .filter(function (x) { return x[0]; });
      return "<article class=\"cc c-" + key + "\">" +
        "<a class=\"cc-img\" href=\"#" + VIEW[key] + "\">" + (city.hero ? "<img src=\"" + esc(BASE + city.hero.file) + "\" alt=\"" + esc(city.hero.alt || city.name) + "\" loading=\"lazy\" data-fallback=\"city\">" : "") +
        "<span class=\"cc-badge\">" + icon(CITY_ICON[key]) + "</span></a>" +
        "<div class=\"cc-body\"><h3><a href=\"#" + VIEW[key] + "\">" + esc(city.name) + zh(city.zh, key) + "</a></h3>" +
        "<p class=\"cc-tag\">" + esc(city.tagline || "") + "</p>" +
        (list(city.vibe).length ? "<div class=\"cc-vibe\">" + list(city.vibe).map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("") + "</div>" : "") +
        (list(city.best_for).length ? "<ul class=\"cc-best\">" + list(city.best_for).map(function (b) { return "<li>" + icon("check") + "<span>" + esc(b) + "</span></li>"; }).join("") + "</ul>" : "") +
        (counts.length ? "<ul class=\"cc-counts\">" + counts.map(function (x) { return "<li>" + icon(x[2]) + "<span><b>" + x[0] + "</b> " + x[1] + "</span></li>"; }).join("") + "</ul>" : "") +
        (rates.length ? "<p class=\"cc-rate\">" + icon("bed") + "<span>Shortlisted hotels from about <b>US$" + Math.min.apply(null, rates) + "</b> a room a night</span></p>" : "") +
        "<div class=\"cc-cta\"><a class=\"btn\" href=\"#" + VIEW[key] + "\">" + icon("arrow") + "See " + esc(city.name) + "</a>" +
        "<a class=\"btn quiet\" href=\"#plan\" data-plan-city=\"" + key + "\">" + icon("calendar") + "Plan days</a></div>" +
        (city.hero ? "<p class=\"cc-credit\">" + credit(city.hero) + "</p>" : "") + "</div></article>";
    }).join("") + "</div>";
  }

  /* ---------- top picks: photo, why people go, and the practical line ---------- */
  /* A going block with "maybe": true is one person's suggestion that the group has not decided on. */
  function isMaybe(c) { return !!(c.going && c.going.maybe); }
  function goingFlag(c) {
    return isMaybe(c) ? "<span class=\"mag-flag is-maybe\">" + icon("chat") + "Maybe</span>" :
      "<span class=\"mag-flag is-going\">" + icon("check") + "We're doing this</span>";
  }
  function cardPhoto(c, flag) {
    var a = api();
    return "<div class=\"mag-media\">" +
      (a && a.photoCarousel ? a.photoCarousel(c, "mag-photo", "data-card-open") : "<button type=\"button\" class=\"mag-photo\" data-card-open=\"" + esc(c.id) + "\" aria-label=\"Open " + esc(c.title) + "\">" + thumb(c, "mag-img") + "</button>") +
      flag +
      (a && a.favoriteButton && (!c.going || isMaybe(c)) ? a.favoriteButton(c, "pl-iconbtn mag-heart") : "") + "</div>";
  }
  function magCard(c) {
    var t = TYPES[c.type] || TYPES["do"], pick = c.getting_there && PICK[c.getting_there.pick];
    var a = api(), inPlan = a && a.inPlan && a.inPlan(c.id);
    var shut = a && a.closedNote ? a.closedNote(c) : "";
    var popular = cardText(c, "why_popular"), reason = cardText(c, "why_go");
    return "<article class=\"mag-card t-" + c.type + " c-" + c.city + "\">" +
      cardPhoto(c, c.going ? goingFlag(c) : inPlan ? "<span class=\"mag-flag\">" + icon("check") + "In your plan</span>" : "") +
      "<div class=\"mag-body\">" +
      "<p class=\"pl-kicker\">" + icon(t[0]) + "<span>" + t[1] + "</span>" + (district(c) ? "<span class=\"pl-dot\"></span><span>" + esc(district(c)) + "</span>" : "") + "</p>" +
      "<h4><button type=\"button\" class=\"pl-open\" data-card-open=\"" + esc(c.id) + "\">" + esc(c.title) + "</button>" + zh(c.zh, c.city) + "</h4>" +
      "<p class=\"mag-hook\">" + esc(cardText(c, "hook") || "") + "</p>" +
      (popular ? "<p class=\"mag-why\"><b>" + icon("people") + "Why people go</b> " + esc(firstSentence(popular)) + "</p>" : "") +
      (reason ? "<p class=\"mag-why\"><b>" + icon("heart") + "Why it suits us</b> " + esc(firstSentence(reason)) + "</p>" : "") +
      "<div class=\"pl-meta\">" + price(c.price_level) +
      (c.time_needed ? "<span>" + icon("clock") + esc(c.time_needed) + "</span>" : "") +
      (c.boat && c.boat.dinner ? "<span>" + icon("bowl") + "Dinner on board</span>" : "") +
      (c.boat && c.boat.private ? "<span>" + icon("people") + "Whole boat</span>" : "") +
      (pick ? "<span>" + icon(pick[0]) + pick[1] + "</span>" : "") +
      (shut ? "<span class=\"pl-warn\">" + icon("warn") + esc(shut) + "</span>" : "") + "</div>" +
      "<div class=\"mag-act\">" + (c.going && !isMaybe(c) ? "" : "<button type=\"button\" class=\"btn\" data-card-add=\"" + esc(c.id) + "\">" + icon("plus") + "Add to a day</button>") +
      "<button type=\"button\" class=\"btn quiet\" data-card-open=\"" + esc(c.id) + "\">" + icon("info") + "Details and photos</button></div>" +
      "</div></article>";
  }

  /* ---------- what the group has decided to do ---------- */
  var MOOD = { good: ["check", "is-good"], mixed: ["info", "is-mixed"], bad: ["warn", "is-bad"] };
  /* food and drink the group suggested ("page": "restaurants" in the going block) shows on the Restaurants tab only */
  function onEatPage(c) { return !!(c.going && c.going.page === "restaurants"); }
  function goingCards(city, maybe, eat) {
    return P.cards.filter(function (c) {
      return c.going && isMaybe(c) === maybe && onEatPage(c) === !!eat && (!city || c.city === city) && (!Settings || Settings.showCity(c.city));
    })
      .sort(function (a, b) {
        return (a.going.order || 99) - (b.going.order || 99) || String(a.going.added).localeCompare(String(b.going.added)) || a.title.localeCompare(b.title);
      });
  }
  function committed(city) { return goingCards(city, false); }
  function maybes(city) { return goingCards(city, true); }
  function goingFact(ic, label, html) { return html ? "<div><dt>" + icon(ic) + label + "</dt><dd>" + html + "</dd></div>" : ""; }
  function small(s) { return s ? "<small>" + esc(s) + "</small>" : ""; }
  /* the card's own pages, not shown: links.js sends a publisher named on the card ("SmartShanghai", "Trip.com") to
     the card's own source rather than the first one of that site elsewhere on the page */
  function goingSrcs(c) {
    var seen = {}, urls = list(c.links).concat(list(c.sources)).map(function (s) { return s && s.url; }).filter(function (u) {
      if (!/^https?:\/\//.test(u || "") || seen[u]) return false;
      seen[u] = true;
      return true;
    });
    return urls.length ? "<div class=\"srcs\" hidden style=\"display:none\">" + urls.map(function (u) {
      return "<a href=\"" + esc(u) + "\" tabindex=\"-1\">" + esc(u) + "</a>";
    }).join("") + "</div>" : "";
  }
  /* the timed plan on the card itself; the detail view adds each step's note (planner.js) */
  function goingSchedule(g) {
    var steps = list(g.schedule);
    if (!steps.length) return "";
    return "<div class=\"going-sched\"><h4>" + icon("clock") + "Our timing</h4><ol>" + steps.map(function (s) {
      return "<li" + (s.key ? " class=\"is-key\"" : "") + "><span class=\"going-time\">" + esc(s.time) + "</span><span>" + esc(s.what) + "</span></li>";
    }).join("") + "</ol></div>";
  }
  function goingCard(c) {
    var g = c.going, t = TYPES[c.type] || TYPES["do"], pick = c.getting_there && PICK[c.getting_there.pick];
    var a = api(), say = g.people_say || {}, book = list(g.book)[0], cost = c.cost || {};
    var themes = list(say.themes).slice(0, 3).map(function (th) {
      var m = MOOD[th.mood] || ["info", ""];
      return "<li class=\"" + m[1] + "\">" + icon(m[0]) + "<span><b>" + esc(th.title) + "</b> " + esc(firstSentence(th.finding, 150)) + "</span></li>";
    }).join("");
    return "<article class=\"going-card t-" + c.type + " c-" + c.city + (isMaybe(c) ? " is-maybe" : "") + "\">" +
      "<div class=\"mag-media going-media\">" +
      (a && a.photoCarousel ? a.photoCarousel(c, "going-photo", "data-card-open") : thumb(c, "going-photo")) + goingFlag(c) + "</div>" +
      "<div class=\"going-body\">" +
      "<p class=\"pl-kicker\">" + icon(t[0]) + "<span>" + t[1] + "</span>" + (district(c) ? "<span class=\"pl-dot\"></span><span>" + esc(district(c)) + "</span>" : "") + "</p>" +
      "<h3><button type=\"button\" class=\"pl-open\" data-card-open=\"" + esc(c.id) + "\">" + esc(c.title) + "</button>" + zh(c.zh, c.city) + "</h3>" +
      "<p class=\"going-asked\">" + icon(isMaybe(c) ? "chat" : "people") + "<span><b>" + (isMaybe(c) ? "Suggested:" : "Asked for:") + "</b> " + esc(g.asked) + "</span></p>" +
      "<p class=\"going-sum\">" + esc(g.summary) + "</p>" +
      goingSchedule(g) +
      "<dl class=\"going-facts\">" +
      goingFact("calendar", "When", g.when ? esc(g.when) : "") +
      goingFact("clock", "Time", c.time_needed ? esc(c.time_needed) : "") +
      goingFact("coin", "Cost each", cost.usd ? "US$" + esc(cost.usd) + small(cost.local) : "") +
      goingFact("route", "Getting there", pick ? esc(pick[1]) + small(c.getting_there.why) : "") +
      goingFact("ticket", "Book", book ? esc(book.what) + small(book.when) : "") + "</dl>" +
      (say.verdict ? "<div class=\"going-say\"><h4>" + icon("people") + "What people say</h4><p>" + esc(say.verdict) + "</p>" + (themes ? "<ul>" + themes + "</ul>" : "") + "</div>" : "") +
      "<div class=\"mag-act\"><button type=\"button\" class=\"btn\" data-card-open=\"" + esc(c.id) + "\">" + icon("info") + "The plan, all the photos and what people say</button></div>" +
      "</div>" + goingSrcs(c) + "</article>";
  }
  function goingList(el) {
    var key = el.getAttribute("data-city-going"), city = P.cities[key];
    if (!city) return;
    var cards = committed(key);
    el.innerHTML = cards.length ? "<div class=\"going-list\">" + cards.map(goingCard).join("") + "</div>" :
      "<p class=\"going-none\">" + icon("check") + "<span>Nothing locked in for " + esc(city.name) + " yet.</span></p>";
    var planner = api();
    if (planner && planner.bindPhotoCarousels) planner.bindPhotoCarousels(el);
  }
  /* one person's suggestions: the section under "We're doing these", hidden with its link at the top of the page
     while the city has none */
  function maybeList(el) {
    var key = el.getAttribute("data-city-maybe");
    if (!P.cities[key]) return;
    var cards = maybes(key), section = el.closest("[data-maybe-sec]");
    if (section) section.hidden = !cards.length;
    each("[data-maybe-link=\"" + key + "\"]", function (link) { link.hidden = !cards.length; });
    el.innerHTML = cards.length ? "<div class=\"going-list\">" + cards.map(goingCard).join("") + "</div>" : "";
    var planner = api();
    if (planner && planner.bindPhotoCarousels) planner.bindPhotoCarousels(el);
  }
  function goingStrip(el) {
    var cards = committed(null), maybe = maybes(null), section = el.closest("[data-going-sec]");
    if (section) section.hidden = !cards.length && !maybe.length;
    function mini(c) {
      return "<button type=\"button\" class=\"going-mini c-" + c.city + " t-" + c.type + "\" data-card-open=\"" + esc(c.id) + "\">" + thumb(c, "going-thumb") +
        "<span class=\"going-mini-body\"><b>" + esc(c.title) + "</b><small>" + esc(P.cities[c.city].name) + (c.going.when ? " &middot; " + esc(c.going.when) : "") + "</small></span></button>";
    }
    el.innerHTML = (cards.length ? "<div class=\"going-strip\">" + cards.map(mini).join("") + "</div>" : "") +
      (maybe.length ? "<h3 class=\"going-sub\">" + icon("chat") + "<span>Maybes, suggested by one of us</span></h3>" +
        "<div class=\"going-strip\">" + maybe.map(mini).join("") + "</div>" : "");
  }
  /* the top of the Restaurants tab: food and drink the group suggested ("page": "restaurants"), by city, decided
     ones first; the section and its chip hide while there are none */
  function eatGoing(el) {
    var groups = Object.keys(P.cities).map(function (key) {
      return [key, goingCards(key, false, true).concat(goingCards(key, true, true))];
    }).filter(function (g) { return g[1].length; });
    var total = groups.reduce(function (n, g) { return n + g[1].length; }, 0), section = el.closest("[data-eat-sec]");
    if (section) section.hidden = !total;
    each("[data-eat-link]", function (link) { link.hidden = !total; });
    el.innerHTML = groups.map(function (g) {
      var city = P.cities[g[0]];
      return "<h3 class=\"going-sub eat-going-city c-" + g[0] + "\">" + icon(CITY_ICON[g[0]] || "pin") + "<span>" + esc(city.name) + zh(city.zh, g[0]) +
        "</span><small>" + g[1].length + (g[1].length === 1 ? " place" : " places") + "</small></h3>" +
        "<div class=\"going-list\">" + g[1].map(goingCard).join("") + "</div>";
    }).join("");
    var planner = api();
    if (planner && planner.bindPhotoCarousels) planner.bindPhotoCarousels(el);
  }
  function pickGroup(label, cards) {
    return cards.length ? "<section class=\"mag-pick-group\"><h3>" + esc(label) + "</h3><div class=\"mag-grid\">" + cards.map(magCard).join("") + "</div></section>" : "";
  }
  var picksGridCount = 0;
  function picks(el) {
    var key = el.getAttribute("data-city-picks");
    if (!P.cities[key]) return;
    var types = (el.getAttribute("data-types") || "do,wander,eat,night").split(",");
    var limit = parseInt(el.getAttribute("data-limit") || "6", 10);
    var ids = (el.getAttribute("data-ids") || "").split(",").filter(Boolean);
    var tag = el.getAttribute("data-tag") || "";
    var chosen = el.getAttribute("data-chosen") || "";
    var cards = P.cards.filter(function (c) { return c.city === key; });
    var hasChips = !ids.length && types.length > 1;
    var favorites = hasChips && !tag ? cards.filter(function (c) {
      return FAVORITES.some(function (favorite) { return list(c.tags).indexOf(favorite) >= 0; });
    }) : [];
    var nightlife = NIGHTLIFE.map(function () { return []; }), nightlifeCount = 0;
    if (hasChips && !tag && types.indexOf("night") >= 0) {
      cards.forEach(function (c) {
        if (c.type !== "night") return;
        var tags = list(c.tags);
        /* A card with multiple tags appears once. Speakeasies and rooftops take priority over general cocktail bars. */
        var index = NIGHTLIFE.findIndex(function (group) {
          return group[1].some(function (t) { return tags.indexOf(t) >= 0; });
        });
        if (index < 0) return;
        nightlife[index].push(c);
        nightlifeCount++;
      });
    }
    var boats = hasChips && !tag ? cards.filter(function (c) { return c.boat && types.indexOf(c.type) >= 0; }) : [];
    function chip(tp, label, ic, count, tone) {
      return count ? "<button type=\"button\" class=\"pl-chip" + (tone ? " t-" + tone : "") + "\" data-mag-type=\"" + tp + "\" aria-pressed=\"" +
        (chosen === tp) + "\">" + (ic ? icon(ic) : "") + label + " <small>" + count + "</small></button>" : "";
    }
    var chips = hasChips ? "<div class=\"pl-chips mag-chips\" role=\"group\" aria-label=\"City card filters\">" + [""].concat(types).map(function (tp) {
      var count = cards.filter(function (c) { return (!tag || list(c.tags).indexOf(tag) >= 0) && (!tp ? types.indexOf(c.type) >= 0 && !c.going : c.type === tp); }).length;
      var filter = tp ? chip(tp, PLURAL[tp], TYPES[tp][0], count, tp) : chip("", "All", "", count, "all");
      return tp === "night" ? filter + chip("nightlife", "Nightlife", "cocktail", nightlifeCount, "night") : filter;
    }).join("") + chip("boats", "Boat rides", "boat", boats.length) + chip("favorites", "Group favorites", "heart", favorites.length) + "</div>" : "";
    if (chosen === "favorites" && favorites.length) {
      favorites.sort(function (a, b) { return (a.type === "event") - (b.type === "event") || comparePicks(a, b); });
      el.innerHTML = chips + "<div class=\"mag-grid\">" + favorites.map(magCard).join("") + "</div>";
      var planner = api();
      if (planner && planner.bindPhotoCarousels) planner.bindPhotoCarousels(el);
      return;
    }
    if (chosen === "nightlife" && nightlifeCount) {
      el.innerHTML = chips + NIGHTLIFE.map(function (group, index) {
        return pickGroup(group[0], nightlife[index].sort(comparePicks));
      }).join("");
      var nightlifePlanner = api();
      if (nightlifePlanner && nightlifePlanner.bindPhotoCarousels) nightlifePlanner.bindPhotoCarousels(el);
      return;
    }
    if (chosen === "boats" && boats.length) {
      el.innerHTML = chips + "<p class=\"small muted mag-note\">Cheapest first in each group, with the thinly reviewed ones last. Open a card for the pier, the sailing times and what is served.</p>" +
        BOATS.map(function (group) { return pickGroup(group[0], boats.filter(group[1]).sort(cheapestFirst)); }).join("");
      var boatPlanner = api();
      if (boatPlanner && boatPlanner.bindPhotoCarousels) boatPlanner.bindPhotoCarousels(el);
      return;
    }
    var pool = cards.filter(function (c) {
      return (ids.length ? ids.indexOf(c.id) >= 0 : types.indexOf(c.type) >= 0) && (!tag || list(c.tags).indexOf(tag) >= 0) && (!chosen || c.type === chosen);
    });
    /* what the group has decided to do has its own section at the top of the page, so "All" leaves it out */
    if (!chosen && !ids.length) pool = pool.filter(function (c) { return !c.going; });
    pool.sort(ids.length ? function (a, b) { return ids.indexOf(a.id) - ids.indexOf(b.id); } : comparePicks);
    var total = pool.length, expanded = el.hasAttribute("data-mag-expanded");
    var shown = expanded ? total : limit;
    if (!ids.length && !chosen && types.length > 1) {
      /* "All": the best card of each type in turn, so the first row is a mix rather than six of one kind */
      var byType = types.map(function (tp) { return pool.filter(function (c) { return c.type === tp; }); }), mixed = [];
      for (var round = 0; mixed.length < shown && byType.some(function (g) { return g.length > round; }); round++) {
        byType.forEach(function (g) { if (g[round] && mixed.length < shown) mixed.push(g[round]); });
      }
      pool = mixed;
    }
    if (!el.dataset.magGrid) el.dataset.magGrid = "mag-grid-" + (++picksGridCount);
    var gridId = el.dataset.magGrid;
    var controls = total > limit ? "<div class=\"mag-more\">" +
      "<button type=\"button\" class=\"btn quiet\" data-mag-toggle aria-controls=\"" + gridId + "\" aria-expanded=\"" + expanded + "\">" +
      icon("down") + (expanded ? "Show fewer" : "Show all " + total + " here") + "</button>" +
      "<a href=\"#plan\" data-plan-city=\"" + key + "\" data-plan-type=\"" + esc(chosen || (types.length === 1 ? types[0] : "")) + "\">" +
      icon("arrow") + "See all " + total + " in the planner</a></div>" : "";
    var preview = pool.length ? "<div class=\"mag-grid\">" + pool.slice(0, limit).map(magCard).join("") + "</div>" :
      "<p class=\"muted\">Cards for this are still being researched.</p>";
    var more = total > limit ? "<div class=\"mag-grid mag-extra\" id=\"" + gridId + "\"" + (expanded ? "" : " hidden") + ">" +
      (expanded ? pool.slice(limit).map(magCard).join("") : "") + "</div>" : "";
    el.innerHTML = chips + preview + controls + more;
    var planner = api();
    if (planner && planner.bindPhotoCarousels) planner.bindPhotoCarousels(el);
  }

  /* ---------- hotels by tier ---------- */
  /* the card face keeps a long brand note to its name; the details view shows it whole */
  function brandLabel(b) {
    var s = String(b).split(/[;:]/)[0].replace(/\s*\((?:Chinese|local) name[^)]*\)/i, "").trim();
    return s.length > 44 ? s.split(",")[0].trim() : s;
  }
  function hotelCard(c) {
    var h = c.hotel || {}, r = h.rate || {}, a = api(), isBase = a && a.base && a.base(c.city) === c.id;
    var fact = function (ic, label, val) { return val ? "<div><dt>" + icon(ic) + label + "</dt><dd title=\"" + esc(val) + "\">" + esc(val) + "</dd></div>" : ""; };
    /* the face of the card keeps the rate short; how it was read (r.basis) is in the details view */
    var local = r.local ? (/^\d/.test(String(r.local)) ? (c.city === "hong_kong" ? "HK$" : "CNY ") : "") + r.local : "";
    var rate = r.usd ? "US$" + String(r.usd).replace(/^US\$/, "") + " a room a night" + (local ? ", " + local : "") + (r.observed ? ", checked " + day(r.observed) : "") : "";
    return "<article class=\"hotel-card c-" + c.city + (isBase ? " is-base" : "") + "\">" +
      cardPhoto(c, isBase ? "<span class=\"mag-flag\">" + icon("pin") + "Our base</span>" : "") +
      "<div class=\"mag-body\">" +
      "<p class=\"pl-kicker\">" + icon("bed") + "<span title=\"" + esc(h.brand || "") + "\">" + esc(brandLabel(h.brand || (h.tier === "boutique" ? "Independent" : "Hotel"))) + "</span>" + (district(c) ? "<span class=\"pl-dot\"></span><span>" + esc(district(c)) + "</span>" : "") + "</p>" +
      "<h4><button type=\"button\" class=\"pl-open\" data-card-open=\"" + esc(c.id) + "\">" + esc(c.title) + "</button>" + zh(c.zh, c.city) + "</h4>" +
      "<p class=\"mag-hook\">" + esc(cardText(c, "hook") || "") + "</p>" +
      "<dl class=\"hotel-facts\">" + fact("coin", "Rate", rate) + fact("train", "Metro", h.metro) +
      fact("walk", "Walk to", h.walkable) + fact("people", "For six", h.rooms_for_six) + fact("cup", "Breakfast", h.breakfast) + fact("star", "Points", h.program) + "</dl>" +
      ((list(h.pros).length || list(h.cons).length) ? "<div class=\"hotel-pc\">" +
        (list(h.pros).length ? "<ul class=\"pros\">" + list(h.pros).map(function (p) { return "<li>" + icon("check") + "<span>" + esc(p) + "</span></li>"; }).join("") + "</ul>" : "") +
        (list(h.cons).length ? "<ul class=\"cons\">" + list(h.cons).map(function (p) { return "<li>" + icon("warn") + "<span>" + esc(p) + "</span></li>"; }).join("") + "</ul>" : "") + "</div>" : "") +
      "<div class=\"mag-act\">" + (isBase ? "<span class=\"hotel-base\">" + icon("pin") + "Distances in the planner start here</span>" :
        "<button type=\"button\" class=\"btn\" data-card-base=\"" + esc(c.id) + "\">" + icon("pin") + "Make this our base</button>") +
      "<button type=\"button\" class=\"btn quiet\" data-card-open=\"" + esc(c.id) + "\">" + icon("info") + "Details and photos</button></div>" +
      "</div></article>";
  }
  function hotels(el) {
    var key = el.getAttribute("data-city-hotels");
    var hs = P.cards.filter(function (c) { return c.city === key && c.type === "hotel"; });
    if (!hs.length) { el.innerHTML = "<p class=\"muted\">The hotel shortlist for this city is still being researched.</p>"; return; }
    el.innerHTML = "<div class=\"hotel-tiers\">" + TIERS.map(function (tr) {
      var group = hs.filter(function (c) { return (c.hotel || {}).tier === tr[0]; }).sort(function (a, b) { return rank(b) - rank(a) || (usd((a.hotel.rate || {}).usd) || 9e9) - (usd((b.hotel.rate || {}).usd) || 9e9); });
      return group.length ? "<section class=\"hotel-tier\"><header><h3>" + icon(tr[0] === "brand" ? "building" : tr[0] === "boutique" ? "gem" : "wallet") + tr[1] + " <small>" + group.length + "</small></h3><p>" + tr[2] + "</p></header>" +
        "<div class=\"hotel-list\">" + group.map(hotelCard).join("") + "</div></section>" : "";
    }).join("") + "</div>";
    var planner = api();
    if (planner && planner.bindPhotoCarousels) planner.bindPhotoCarousels(el);
  }

  /* ---------- draw, and redraw when the plan changes ---------- */
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function draw() {
    each("[data-city-hero]", hero);
    each("[data-city-compare]", compare);
    each("[data-city-picks]", picks);
    each("[data-city-hotels]", hotels);
    each("[data-city-going]", goingList);
    each("[data-city-maybe]", maybeList);
    each("[data-going-strip]", goingStrip);
    each("[data-eat-going]", eatGoing);
  }
  document.addEventListener("click", function (e) {
    var el, a = api();
    if ((el = e.target.closest("[data-card-open]"))) { if (a) { e.preventDefault(); a.open(el.getAttribute("data-card-open")); } return; }
    if ((el = e.target.closest("[data-card-add]"))) { if (a) a.add(el.getAttribute("data-card-add")); return; }
    if ((el = e.target.closest("[data-card-base]"))) {
      var c = P.cards.filter(function (x) { return x.id === el.getAttribute("data-card-base"); })[0];
      if (a && c) a.setBase(c.city, c.id);
      return;
    }
    if ((el = e.target.closest("[data-plan-city]"))) { if (a) a.find(el.getAttribute("data-plan-city"), "", el.getAttribute("data-plan-type") || ""); return; }
    if ((el = e.target.closest("[data-mag-type], [data-mag-toggle]"))) {
      var box = el.closest("[data-city-picks]");
      var type = el.getAttribute("data-mag-type");
      if (type === null) {
        box.toggleAttribute("data-mag-expanded");
      } else {
        if ((box.getAttribute("data-chosen") || "") === type) return;
        box.setAttribute("data-chosen", type);
        box.removeAttribute("data-mag-expanded");
      }
      picks(box);
      box.querySelector(type === null ? "[data-mag-toggle]" : '[data-mag-type="' + type + '"]').focus({ preventScroll: true });
    }
  });
  document.addEventListener("trip:plan", function () { each("[data-city-picks]", picks); each("[data-city-hotels]", hotels); });
  document.addEventListener("trip:settings", draw);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw); else draw();
  window.TripCityPages = { draw: draw };
})();
