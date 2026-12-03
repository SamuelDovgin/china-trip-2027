/* Trip hub behaviour: view routing, paths, decision picks, cost board, itinerary, district map, sources. */
(function () {
  "use strict";
  var T = window.TRIP, M = window.TripModel;
  var KEY = "china27-picks-v1";
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function zh(s) { return s ? " <span class=\"zh\" lang=\"zh-Hans\">" + esc(s) + "</span>" : ""; }

  /* ---------- picks ---------- */
  var state = M.defaults();
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved) state = M.clean(saved);
  } catch (e) { /* storage unavailable: defaults are fine */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  /* ---------- paths ---------- */
  /* Flights and the train are dashed stretches with a floor width (site.css) so their labels stay readable.
     A row with fewer train rides gets an invisible stand-in for each, so both rows keep the same scale. */
  function shape(legs) {
    var s = { nights: 0, trains: 0 };
    legs.forEach(function (l) { if (l.move) s.trains += 1; else s.nights += l.nights; });
    return s;
  }
  function move(n, label) {
    return "<div class=\"seg move\" style=\"--n:" + n + (label ? "\"><small>" + esc(label) + "</small>" : ";visibility:hidden\" aria-hidden=\"true\">") + "</div>";
  }
  function rail(legs, most) {
    var me = shape(legs), html = move(0.8, "fly in");
    legs.forEach(function (l) {
      html += l.move ? move(1, l.move) : "<div class=\"seg\" style=\"--n:" + l.nights + "\"><b>" + esc(l.city) + zh(l.zh) + "</b><small>" + l.nights + " nights</small></div>";
    });
    html += move(0.8, "fly home") + "<div class=\"seg end\"></div>";
    for (var i = me.trains; i < most.trains; i++) html += move(1, "");
    if (most.nights > me.nights) html += "<div style=\"flex:" + (most.nights - me.nights) + " 1 0\"></div>";
    return html;
  }

  function renderPaths() {
    $("paths").innerHTML = T.paths.map(function (p) {
      var a = shape(p.short), b = shape(p.long);
      var most = { nights: Math.max(a.nights, b.nights), trains: Math.max(a.trains, b.trains) };
      var r = M.compute(Object.assign({}, state, { path: p.id }));
      var li = function (x) { return "<li>" + esc(x) + "</li>"; };
      return "<article class=\"path" + (state.path === p.id ? " is-picked" : "") + "\" id=\"path-" + p.id + "\" style=\"--c: var(--" + p.line + ")\">" +
        "<div class=\"path-head\"><span class=\"line-badge\">" + esc(p.id) + "</span><h3>" + esc(p.name) + "</h3>" +
        (p.pick ? "<span class=\"chip pick\">Our pick</span>" : "") + (p.tag ? "<span class=\"chip\">" + esc(p.tag) + "</span>" : "") + "</div>" +
        "<p style=\"max-width:72ch\">" + esc(p.blurb) + "</p>" +
        "<div class=\"track\"><div class=\"track-row\"><div class=\"track-who\">" + esc(T.group.shortLabel) + "</div><div class=\"rail\">" + rail(p.short, most) + "</div></div>" +
        "<div class=\"track-row\"><div class=\"track-who\">" + esc(T.group.longLabel) + "</div><div class=\"rail\">" + rail(p.long, most) + "</div></div></div>" +
        "<div class=\"path-body\"><div><div class=\"pc-label\">Why choose it</div><ul>" + p.pros.map(li).join("") + "</ul></div>" +
        "<div><div class=\"pc-label\">What you give up</div><ul>" + p.cons.map(li).join("") + "</ul></div></div>" +
        "<div class=\"path-foot\"><span class=\"price num\">" + M.approx(r.total) + " for all six</span>" +
        "<span class=\"small muted num\">" + M.approx(r.short.total) + " each for the four &middot; " + M.approx(r.long.total) + " each for the two, with your other picks</span>" +
        "<button type=\"button\" class=\"btn\" data-path=\"" + esc(p.id) + "\"" + (state.path === p.id ? " disabled" : "") + ">" +
        (state.path === p.id ? "Selected" : "Use path " + esc(p.id)) + "</button></div></article>";
    }).join("");
  }

  /* ---------- decisions ---------- */
  function renderDecisions() {
    $("decisions").innerHTML = T.decisions.map(function (d, i) {
      var opts = d.options.map(function (o) {
        var id = "pick-" + d.id + "-" + o.id;
        return "<label class=\"opt\" for=\"" + id + "\"><input type=\"radio\" name=\"pick-" + d.id + "\" id=\"" + id + "\" value=\"" + esc(o.id) + "\"" +
          (state[d.id] === o.id ? " checked" : "") + "><span class=\"opt-body\"><span class=\"opt-title\">" + esc(o.title) +
          (o.rec ? " <span class=\"chip pick\">Our pick</span>" : "") + "</span><span class=\"opt-note\">" + esc(o.note) + "</span>" +
          "<span class=\"opt-cost\" data-cost=\"" + esc(d.id) + "|" + esc(o.id) + "\"></span></span></label>";
      }).join("");
      return "<div class=\"decision\" id=\"decide-" + esc(d.id) + "\"><div class=\"station\">" + (i + 1) + "</div><div class=\"decision-body\">" +
        "<h3>" + esc(d.title) + "</h3><p>" + esc(d.ask) + "</p><div class=\"opts\" role=\"radiogroup\" aria-label=\"" + esc(d.title) + "\">" + opts + "</div>" +
        "<p class=\"why\"><b>Why it matters:</b> " + esc(d.why) + (d.more ? " <a href=\"" + esc(d.more) + "\">" + esc(d.moreLabel || "Details") + "</a>" : "") + "</p>" +
        (d.by ? "<p class=\"why\"><b>Decide by:</b> " + esc(d.by) + "</p>" : "") + "</div></div>";
    }).join("");
  }
  function updateDeltas() {
    var base = M.compute(state).total;
    Array.prototype.forEach.call(document.querySelectorAll("[data-cost]"), function (el) {
      var parts = el.getAttribute("data-cost").split("|"), alt = {};
      alt[parts[0]] = parts[1];
      var diff = M.compute(Object.assign({}, state, alt)).total - base;
      if (state[parts[0]] === parts[1]) el.textContent = "Selected";
      else if (Math.abs(diff) < 25) el.textContent = "About the same cost";
      else el.textContent = (diff > 0 ? "+" : "−") + M.approx(Math.abs(diff)).replace("−", "") + " for the group";
      el.style.color = state[parts[0]] === parts[1] ? "var(--muted)" : (diff > 0 ? "var(--amber)" : "var(--jade)");
    });
  }

  /* ---------- cost board ---------- */
  var BAR = ["l2", "l1", "l6", "l4", "l5", "l10"];
  function renderBoard() {
    var r = M.compute(state);
    var segs = M.LINES.map(function (l, i) {
      return "<i style=\"width:" + (100 * r.group[l[0]] / (r.total - r.nycDelta)).toFixed(2) + "%;background:var(--" + BAR[i] + ")\" title=\"" + esc(l[1]) + "\"></i>";
    }).join("");
    var legend = M.LINES.map(function (l, i) { return "<span style=\"--c:var(--" + BAR[i] + ")\">" + esc(l[1]) + "</span>"; }).join("");
    var rows = M.LINES.map(function (l) {
      return "<tr><td>" + esc(l[1]) + "</td><td>" + M.usd(r.short.lines[l[0]]) + "</td><td>" + M.usd(r.long.lines[l[0]]) + "</td><td>" + M.usd(r.group[l[0]]) + "</td></tr>";
    }).join("");
    var nyc = r.nycDelta ? "<tr><td>One traveler from New York instead of Chicago</td><td></td><td></td><td>" + M.usd(r.nycDelta) + "</td></tr>" : "";
    $("board").innerHTML =
      "<div class=\"eyebrow\">Running estimate with your current picks</div>" +
      "<div class=\"board-top\"><div><div class=\"big\">" + M.approx(r.total) + "</div><small>all six travelers, flights included</small></div>" +
      "<div><div class=\"mid\">" + M.approx(r.short.total) + "</div><small>each of the four: " + r.short.nights + " nights" + (r.short.sh ? " (" + r.short.bj + " Beijing, " + r.short.sh + " Shanghai)" : " in Beijing") + "</small></div>" +
      "<div><div class=\"mid\">" + M.approx(r.long.total) + "</div><small>each of the two: " + r.long.nights + " nights (" + r.long.bj + " Beijing, " + r.long.sh + " Shanghai)</small></div></div>" +
      "<div class=\"bar\" role=\"img\" aria-label=\"Share of the group total by category\">" + segs + "</div><div class=\"legend\">" + legend + "</div>" +
      "<div class=\"scroll-x\" style=\"border:0;background:none\"><table><thead><tr><th>Per person, US dollars</th><th>Each of the four</th><th>Each of the two</th><th>Group</th></tr></thead><tbody>" + rows + nyc + "</tbody>" +
      "<tfoot><tr><td>Total</td><td>" + M.usd(r.short.total) + "</td><td>" + M.usd(r.long.total) + "</td><td>" + M.usd(r.total) + "</td></tr></tfoot></table></div>" +
      "<small>" + esc(T.cost.caveat) + " Shopping money is not included. <a href=\"#budget\">See every assumption</a></small>";
  }

  /* ---------- Beijing days ---------- */
  function renderDays() {
    var el = $("days");
    if (!el) return;
    el.innerHTML = T.days.map(function (d) {
      var eat = d.eat ? "<div><div class=\"pc-label\">Eat</div><p>" + d.eat + "</p></div>" : "";
      return "<article class=\"day\"><div class=\"day-no\"><b>" + esc(d.n) + "</b><span>" + esc(d.when) + "</span></div><div class=\"day-main\">" +
        "<div class=\"plain\"><h3>" + esc(d.title) + "</h3><div class=\"chips\">" + (d.chips || []).map(function (c) {
          return "<span class=\"chip" + (c[1] ? " " + c[1] : "") + "\">" + esc(c[0]) + "</span>";
        }).join("") + "</div></div>" +
        "<div class=\"day-cols\"><div><div class=\"pc-label\">Anchor, around midday</div><p>" + d.anchor + "</p></div>" +
        "<div><div class=\"pc-label\">Then wander</div><p>" + d.wander + "</p></div>" + eat + "</div>" +
        (d.note ? "<p class=\"small muted\">" + d.note + "</p>" : "") + "</div></article>";
    }).join("");
  }

  /* ---------- district map ---------- */
  /* Districts carry the research grid (x 0-100 = longitude 116.25-116.51 E, y 0-100 = latitude 40.01-39.86 N).
     One grid step east is 3.8 px and one step south 2.85 px, which keeps the city's true proportions. */
  function mx(x) { return +(20 + x * 3.8).toFixed(1); }
  function my(y) { return +(34 + y * 2.85).toFixed(1); }
  var PIN = { base: ["var(--seal)", "var(--seal-ink)"], shop: ["var(--ink)", "var(--paper)"], sight: ["var(--surface)", "var(--ink)"] };
  function ring(x0, y0, x1, y1, attrs) {
    return "<rect x=\"" + mx(x0) + "\" y=\"" + my(y0) + "\" width=\"" + (mx(x1) - mx(x0)).toFixed(1) + "\" height=\"" + (my(y1) - my(y0)).toFixed(1) + "\" " + attrs + "/>";
  }
  function renderMap() {
    var el = $("map");
    if (!el) return;
    var pins = T.districts.map(function (d) {
      var c = PIN[d.kind] || PIN.shop;
      return "<g><circle cx=\"" + mx(d.x) + "\" cy=\"" + my(d.y) + "\" r=\"8\" fill=\"" + c[0] + "\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>" +
        "<text x=\"" + mx(d.x) + "\" y=\"" + (my(d.y) + 3.2).toFixed(1) + "\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" style=\"fill:" + c[1] + "\">" + d.n + "</text></g>";
    }).join("");
    var key = [["base", "Where to stay", 16], ["shop", "Wander and shop", 92], ["sight", "Sight", 190]].map(function (k) {
      return "<circle cx=\"" + k[2] + "\" cy=\"13\" r=\"4.5\" fill=\"" + PIN[k[0]][0] + "\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text x=\"" + (k[2] + 8) + "\" y=\"16\" font-size=\"9\">" + k[1] + "</text>";
    }).join("");
    el.innerHTML =
      "<svg viewBox=\"0 0 420 380\" role=\"img\" aria-label=\"Map of central Beijing showing where each numbered district sits\">" +
      ring(22.7, 28, 81.2, 104, "rx=\"14\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"5\"") +
      ring(41.2, 41.3, 71.5, 96, "rx=\"8\" fill=\"var(--wash)\" stroke=\"var(--line)\" stroke-width=\"5\"") +
      "<text x=\"" + (mx(22.7) + 6) + "\" y=\"" + (my(28) + 13) + "\" font-size=\"9\" style=\"fill:var(--muted)\">3rd Ring Road</text>" +
      "<text x=\"" + (mx(41.2) + 6) + "\" y=\"" + (my(96) - 6) + "\" font-size=\"9\" style=\"fill:var(--muted)\">2nd Ring Road</text>" +
      "<text x=\"" + (mx(56.5) - 11) + "\" y=\"" + (my(62.7) + 3) + "\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"600\">Forbidden City</text>" +
      "<rect x=\"" + (mx(54.2) - 6) + "\" y=\"" + (my(71.3) - 4) + "\" width=\"12\" height=\"8\" fill=\"none\" stroke=\"var(--seal)\" stroke-width=\"1.5\"/>" +
      "<text x=\"" + (mx(54.2) - 10) + "\" y=\"" + (my(71.3) + 3) + "\" text-anchor=\"end\" font-size=\"8.5\" style=\"fill:var(--muted)\">Tiananmen Sq.</text>" +
      "<rect x=\"" + (mx(49.6) - 4) + "\" y=\"" + (my(96.7) - 4) + "\" width=\"8\" height=\"8\" fill=\"var(--ink)\"/>" +
      "<text x=\"" + mx(49.6) + "\" y=\"" + (my(96.7) + 15) + "\" text-anchor=\"middle\" font-size=\"8.5\" style=\"fill:var(--muted)\">Beijing South: train to Shanghai</text>" +
      "<g font-size=\"9\" style=\"fill:var(--muted)\"><text x=\"414\" y=\"40\" text-anchor=\"end\">Mutianyu Great Wall, 70 km &#8599;</text><text x=\"414\" y=\"106\" text-anchor=\"end\">Capital Airport PEK, 25 km &#8599;</text>" +
      "<text x=\"336\" y=\"262\">Universal Beijing,</text><text x=\"336\" y=\"273\">25 km &#8594;</text><text x=\"224\" y=\"372\" text-anchor=\"middle\">Daxing Airport PKX, 45 km &#8595;</text></g>" +
      key + pins + "</svg>";
    $("districts").innerHTML = T.districts.map(function (d) {
      var c = PIN[d.kind] || PIN.shop;
      return "<div class=\"district\"><span class=\"pin\" style=\"background:" + c[0] + ";color:" + c[1] + (d.kind === "sight" ? ";border:1.5px solid var(--ink)" : "") + "\">" + d.n + "</span><div><h4>" + esc(d.name) + zh(d.zh) + "</h4><p>" + d.text + "</p></div></div>";
    }).join("");
  }

  /* ---------- sources and prices ---------- */
  var local = location.protocol === "file:";
  var STEP = 100, srcLimit = STEP, priceLimit = STEP;
  function moreButton(name, shown, total) {
    var b = document.querySelector("[data-more=\"" + name + "\"]");
    if (!b) return;
    b.hidden = shown >= total;
    b.textContent = "Show " + Math.min(STEP, total - shown) + " more (" + shown + " of " + total + " shown)";
  }
  function renderSources() {
    var S = window.TRIP_SOURCES;
    if (!S || !$("src-rows")) return;
    var q = $("src-q").value.trim().toLowerCase(), t = $("src-topic").value;
    var hit = S.rows.filter(function (r) {
      return (!t || r.topics.indexOf(t) >= 0) && (!q || (r.title + " " + r.domain + " " + r.url).toLowerCase().indexOf(q) >= 0);
    });
    $("src-count").textContent = hit.length + " of " + S.rows.length + " pages";
    moreButton("src", Math.min(srcLimit, hit.length), hit.length);
    $("src-rows").innerHTML = hit.slice(0, srcLimit).map(function (r) {
      var dates = (r.published ? " &middot; published " + esc(r.published) : "") + (r.modified ? " &middot; updated " + esc(r.modified) : "");
      var where = local ? "<a href=\"../" + esc(r.dir) + "/\">" + esc(r.dir.replace("archive/snapshots/", "")) + "</a>" : "<code>" + esc(r.dir) + "</code>";
      return "<tr><td><a href=\"" + esc(r.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(r.title) + "</a><br><span class=\"muted\">" + esc(r.domain) + dates + "</span></td>" +
        "<td>" + r.topics.map(function (x) { return "<span class=\"chip\">" + esc(S.labels[x] || x) + "</span>"; }).join(" ") + "</td>" +
        "<td class=\"num\" style=\"white-space:nowrap\">" + esc(r.captured.slice(0, 10)) + (r.pdf ? " <span class=\"chip ok\">PDF</span>" : "") + (r.track ? " <span class=\"chip pick\">price</span>" : "") + "</td>" +
        "<td class=\"small\">" + where + "</td></tr>";
    }).join("");
  }
  function renderPrices() {
    var P = window.TRIP_PRICES;
    if (!P || !$("price-rows")) return;
    var q = $("price-q").value.trim().toLowerCase(), c = $("price-cat").value;
    var hit = P.filter(function (r) {
      return (!c || r.category === c) && (!q || (r.item + " " + r.vendor + " " + r.basis + " " + r.notes).toLowerCase().indexOf(q) >= 0);
    });
    $("price-count").textContent = hit.length + " of " + P.length + " price points";
    moreButton("price", Math.min(priceLimit, hit.length), hit.length);
    $("price-rows").innerHTML = hit.slice(0, priceLimit).map(function (r) {
      var n = parseFloat(String(r.price).replace(/[^0-9.\-]/g, ""));
      var price = isNaN(n) ? esc(r.price) : (r.currency === "USD" ? "$" : r.currency === "CNY" ? "¥" : "") + n.toLocaleString("en-US") + (r.currency !== "USD" && r.currency !== "CNY" ? " " + esc(r.currency) : "");
      return "<tr><td><strong>" + esc(r.item) + "</strong><br><span class=\"muted\">" + esc(r.vendor) + "</span></td><td class=\"n\">" + price + "</td>" +
        "<td>" + esc(String(r.unit).replace(/_/g, " ")) + "</td><td class=\"muted\">" + esc(r.basis) + (r.notes ? " " + esc(r.notes) : "") + "</td>" +
        "<td>" + (r.source_url ? "<a href=\"" + esc(r.source_url) + "\" target=\"_blank\" rel=\"noopener\">source</a>" : "") + "<br><span class=\"muted num\">" + esc(r.observed_date) + "</span></td></tr>";
    }).join("");
  }
  function renderBlocked() {
    var S = window.TRIP_SOURCES, box = $("blocked-note");
    if (!S || !S.failed || !box) return;
    var F = S.failed, n = F.rows.length;
    var refused = F.rows.filter(function (r) { return r.reason === "refused automated visits"; }).length;
    box.innerHTML = "<p>The capture tool could not save " + F.tried + " pages. Most sites refused automated visits; a few pages had moved, timed out or would not connect. " +
      F.later + " of them were later opened in an ordinary browser and saved as text.</p>" +
      "<p>Every link on this hub has a saved copy. Where one of the other " + n + " pages mattered, another source was used.</p>" +
      "<details class=\"blocked-list\"><summary>The " + n + " unsaved pages (" + refused + " refused)</summary><ul>" +
      F.rows.map(function (r) {
        return "<li><a href=\"" + esc(r.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(r.domain) + "</a> <span class=\"muted\">" + esc(r.reason) + ", " + esc(r.date) + "</span></li>";
      }).join("") + "</ul></details>";
  }
  function setupFilters() {
    var S = window.TRIP_SOURCES, P = window.TRIP_PRICES;
    if (S && $("src-topic")) {
      var topics = {};
      S.rows.forEach(function (r) { r.topics.forEach(function (t) { topics[t] = 1; }); });
      $("src-topic").innerHTML = "<option value=\"\">All topics</option>" + Object.keys(topics).sort().map(function (t) {
        return "<option value=\"" + esc(t) + "\">" + esc(S.labels[t] || t) + "</option>";
      }).join("");
      var resetSrc = function () { srcLimit = STEP; renderSources(); };
      $("src-q").addEventListener("input", resetSrc);
      $("src-topic").addEventListener("change", resetSrc);
      Array.prototype.forEach.call(document.querySelectorAll("[data-source-count]"), function (el) { el.textContent = S.rows.length; });
    }
    if (P && $("price-cat")) {
      var cats = {};
      P.forEach(function (r) { if (r.category) cats[r.category] = 1; });
      $("price-cat").innerHTML = "<option value=\"\">All categories</option>" + Object.keys(cats).sort().map(function (c) {
        return "<option value=\"" + esc(c) + "\">" + esc(c.replace(/_/g, " ")) + "</option>";
      }).join("");
      var resetPrice = function () { priceLimit = STEP; renderPrices(); };
      $("price-q").addEventListener("input", resetPrice);
      $("price-cat").addEventListener("change", resetPrice);
      Array.prototype.forEach.call(document.querySelectorAll("[data-price-count]"), function (el) { el.textContent = P.length; });
    }
  }

  /* ---------- routing ---------- */
  var views = Array.prototype.slice.call(document.querySelectorAll(".view"));
  function route(scroll) {
    var id = (location.hash || "").replace(/^#/, "");
    var target = id ? $(id) : null;
    var view = target ? (target.classList.contains("view") ? target : target.closest(".view")) : null;
    if (!view) { view = views[0]; target = null; }
    views.forEach(function (v) { v.hidden = v !== view; });
    Array.prototype.forEach.call(document.querySelectorAll(".tabs a"), function (a) {
      if (a.getAttribute("href") === "#" + view.id) { a.setAttribute("aria-current", "page"); if (a.scrollIntoView && scroll) a.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      else a.removeAttribute("aria-current");
    });
    if (scroll) {
      if (target && target !== view) target.scrollIntoView();
      else window.scrollTo(0, 0);
    }
  }

  function refresh() {
    renderPaths();
    renderBoard();
    updateDeltas();
    if ($("brief-body")) window.TripBrief.render($("brief-body"), state);
    if (window.TripBudget) window.TripBudget.render(state);
  }

  document.addEventListener("change", function (e) {
    var m = e.target && e.target.name && e.target.name.match(/^pick-(.+)$/);
    if (!m) return;
    state[m[1]] = e.target.value;
    save();
    refresh();
  });
  document.addEventListener("click", function (e) {
    var more = e.target.closest && e.target.closest("[data-more]");
    if (more) {
      if (more.getAttribute("data-more") === "src") { srcLimit += STEP; renderSources(); }
      else { priceLimit += STEP; renderPrices(); }
      return;
    }
    var b = e.target.closest && e.target.closest("[data-path]");
    if (b) {
      state.path = b.getAttribute("data-path");
      save();
      var input = $("pick-path-" + state.path);
      if (input) input.checked = true;
      refresh();
      return;
    }
    if (e.target.closest && e.target.closest("[data-reset]")) {
      state = M.defaults();
      save();
      renderDecisions();
      refresh();
      return;
    }
    /* Budget page: load one scenario's picks (our picks plus the scenario's changes) into the Start page. */
    var sc = e.target.closest && e.target.closest("[data-scenario]");
    if (sc) {
      var scen = T.scenarios[+sc.getAttribute("data-scenario")];
      if (!scen) return;
      state = M.clean(Object.assign(M.defaults(), scen.picks));
      save();
      renderDecisions();
      refresh();
    }
  });
  window.addEventListener("hashchange", function () { route(true); });

  Array.prototype.forEach.call(document.querySelectorAll("[data-meta]"), function (el) { el.textContent = T.meta[el.getAttribute("data-meta")] || ""; });
  /* Links into the project folder only work when the hub is opened from disk. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-local-only]"), function (el) { el.hidden = !local; });

  renderDecisions();
  renderDays();
  renderMap();
  setupFilters();
  renderSources();
  renderPrices();
  renderBlocked();
  refresh();
  route(!!location.hash);
})();
