/* Trip hub behaviour: view routing, paths, decision picks, cost board, itinerary, district map, sources. */
(function () {
  "use strict";
  var T = window.TRIP, M = window.TripModel, Settings = window.TripSettings;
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
  function loadPicks(picks) {
    state = picks;
    save();
    renderDecisions();
    refresh();
  }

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
    $("paths").innerHTML = T.paths.filter(function (p) { return Settings.showPath(p.id); }).map(function (p) {
      var a = shape(p.short), b = shape(p.long);
      var most = { nights: Math.max(a.nights, b.nights), trains: Math.max(a.trains, b.trains) };
      var r = M.compute(Object.assign({}, state, { path: p.id }));
      var li = function (x) { return "<li>" + esc(x) + "</li>"; };
      return "<article class=\"path" + (state.path === p.id ? " is-picked" : "") + "\" id=\"path-" + p.id + "\" style=\"--c: var(--" + p.line + ")\">" +
        "<div class=\"path-head\"><span class=\"line-badge\">" + esc(p.id) + "</span><h3>" + esc(p.name) + "</h3>" +
        (p.id === M.defaults().path ? "<span class=\"chip pick\">Our pick</span>" : "") + (p.tag ? "<span class=\"chip\">" + esc(p.tag) + "</span>" : "") + "</div>" +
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

  /* ---------- the picked path on the city pages ---------- */
  /* The Beijing, Shanghai and Hong Kong pages follow the path picked above, worked out from T.paths:
       dl.facts[data-stay-city=key]   its dd[data-stay] rows: who, nights, move, rooms (rooms may carry data-rate)
       [data-stay-eyebrow=key]        the start of the page's eyebrow line
       [data-stay-when=key]           a sentence on when the group is in the city
       [data-stay-dates="key win"]    the days in the city in one date window (mar, apr, may, or pick: the picked one)
       [data-path-only="A B"]         shown on those paths only; [data-path-id] gets the picked path's letter
     Night 0 is the Saturday the group lands; each leg of a path says how many nights a city gets. */
  var WEEKDAY = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  var NUMBER = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen"];
  var CITY_NAME = { beijing: "Beijing", shanghai: "Shanghai", hong_kong: "Hong Kong", chengdu: "Chengdu" };
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function each(sel, fn, root) { Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function num(n) { return NUMBER[n] || String(n); }
  function wd(night) { return WEEKDAY[night % 7]; }
  function byWay(via) { return via === "train" || via === "flight" ? via : "train or flight"; }
  function pathOf(id) { return T.paths.filter(function (p) { return p.id === id; })[0] || T.paths[0]; }
  function stops(legs) {
    var out = [], night = 0, via = "";
    legs.forEach(function (l) {
      if (l.move) { via = l.move; return; }
      var s = { city: l.city, nights: l.nights, from: night, to: night + l.nights, via: via, prev: out[out.length - 1] || null, next: null };
      if (s.prev) s.prev.next = s;
      out.push(s);
      night = s.to; via = "";
    });
    return out;
  }
  /* One city on path p, or null when the path skips it. kind: "all" (all six, the same nights), "split" (all six
     arrive and the two stay on after the four fly home) or "two" (only the two come). */
  function stayIn(p, key) {
    var name = CITY_NAME[key] || key;
    var find = function (legs) { return stops(legs).filter(function (s) { return s.city === name; })[0] || null; };
    var four = find(p.short), two = find(p.long);
    if (!two) return null;
    /* out: the four check out of their last city after their last night and fly home late that day (dayOut in T.cost.nights). */
    if (four && !four.next) four.out = ((T.cost.nights[p.id] || {}).short || {}).dayOut || 0;
    return { four: four, two: two, kind: !four ? "two" : four.to === two.to ? "all" : "split" };
  }
  /* "the four fly home on [the] Sunday", or with a day out "the four check out on [the] Sunday and fly home that night". */
  function fourHome(st, the) {
    var day = (the ? "the " : "") + wd(st.four.to);
    return st.four.out ? "the four check out on " + day + " and fly home that night" : "the four fly home on " + day;
  }
  function onward(t) {
    var to = t.next.city;
    return t.next.via === "train" ? "take the train to " + to : t.next.via === "flight" ? "fly to " + to : "go on to " + to + " by train or plane";
  }
  var STAY = {
    who: function (st) { return st.kind === "all" ? "All six" : st.kind === "split" ? "All six, then the two" : T.group.longLabel; },
    nights: function (st) {
      var t = st.two;
      if (st.kind === "all") return t.nights + ", " + wd(t.from) + " to " + wd(t.to);
      if (st.kind === "split") return st.four.nights + " for the four, " + t.nights + " for the two";
      return t.nights + ", after " + t.prev.nights + " in " + t.prev.city;
    },
    move: function (st) {
      var t = st.two, arrive = t.prev ? cap(byWay(t.via)) + " from " + t.prev.city : "Fly in";
      if (st.kind === "split") return arrive + " on " + wd(t.from) + "; " + fourHome(st) + ", the two " + (t.next ? onward(t) + " " : st.four.out ? "fly home " : "") + "on the " + wd(t.to) + " after";
      if (st.kind === "all" && t.next) return arrive + "; " + (st.four.next ? "all six take the " + byWay(t.next.via) + " to " + t.next.city + " on " + wd(t.to) : "the four fly home, the two " + onward(t));
      return arrive + (t.next ? ", then the " + byWay(t.next.via) + " to " + t.next.city : ", fly home from " + t.city);
    },
    rooms: function (st) {
      var all = cap(num((T.group.short + T.group.long) / 2)), two = num(T.group.long / 2);
      return st.kind === "all" ? all + " twin rooms" : st.kind === "split" ? all + " twin rooms, then " + two : cap(two) + " twin room";
    }
  };
  function eyebrowText(st, p) {
    var t = st.two, head = "Path " + p.id + " · ";
    if (st.kind === "all") return head + num(t.nights) + " nights for all six" + (st.four.next ? ", then " + t.next.city : "");
    if (st.kind === "split") return head + num(st.four.nights) + " nights for all six, " + num(t.nights) + " for the two" + (t.next ? ", then " + t.next.city : "");
    return head + num(t.nights) + " nights for the two staying on";
  }
  function whenText(st) {
    var t = st.two, came = t.prev ? " on the " + wd(t.from) + " " + byWay(t.via) + " after " + num(t.prev.nights) + " nights in " + t.prev.city : " on a Saturday";
    if (st.kind === "two") return "The two arrive" + came + " and fly home the next " + wd(t.to);
    if (st.kind === "split") return "All six arrive" + came + "; " + fourHome(st, true) +
      (t.next ? (st.four.out ? ", and the two " : " and the two ") + onward(t) : st.four.out ? ", and the two fly home" : " and the two") + " on the " + wd(t.to) + " after";
    var stay = "All six " + (t.prev ? "arrive" : "land") + came + " and stay " + num(t.nights) + " nights";
    if (!t.next) return stay;
    return stay + (st.four.next ? ", then all six " + onward(t) : st.four.out ? "; " + fourHome(st, true) + ", and that day the two " + onward(t) :
      "; the four fly home on the " + wd(t.to) + ", when the two " + onward(t));
  }
  function landOf(win) {
    var d = T.decisions.filter(function (x) { return x.id === "dates"; })[0], o = d && d.options.filter(function (x) { return x.id === win; })[0];
    return o && o.land;
  }
  function dayAfter(land, n) { var d = new Date(land + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d; }
  function dayText(d, month) { return DOW[d.getUTCDay()] + " " + d.getUTCDate() + (month ? " " + MON[d.getUTCMonth()] : ""); }
  function datesText(st, land) {
    var t = st.two, a = dayAfter(land, t.from), b = dayAfter(land, st.kind === "split" ? st.four.to : t.to);
    var out = dayText(a, a.getUTCMonth() !== b.getUTCMonth()) + " to " + dayText(b, true);
    return st.kind === "split" ? out + "; the two to " + dayText(dayAfter(land, t.to), true) : out;
  }
  /* A city the picked path skips shows the first path that has it, and says so. */
  function applyPath(notify) {
    var p = pathOf(state.path), visible = Settings.showPath(p.id);
    each("[data-stay-city], [data-stay-eyebrow], [data-stay-when], [data-stay-dates]", function (el) { el.hidden = !visible; });
    each("[data-path-only]", function (el) { el.hidden = !visible || el.getAttribute("data-path-only").split(/\s+/).indexOf(p.id) < 0; });
    each("[data-path-id]", function (el) { el.textContent = visible ? p.id : ""; });
    each("dl.facts[data-stay-city]", function (dl) {
      var st = stayIn(p, dl.getAttribute("data-stay-city"));
      each("dd[data-stay]", function (dd) {
        var k = dd.getAttribute("data-stay"), row = dd.parentNode;
        row.hidden = !st && k !== "who";
        if (!st) { if (k === "who") dd.textContent = "No one on path " + p.id; return; }
        var rate = dd.getAttribute("data-rate");
        dd.textContent = STAY[k](st) + (k === "rooms" && rate ? ", " + rate + (st.kind === "two" ? "" : " each") : "");
      }, dl);
    });
    each("[data-stay-eyebrow]", function (el) {
      var st = stayIn(p, el.getAttribute("data-stay-eyebrow"));
      el.textContent = st ? eyebrowText(st, p) : "Not on path " + p.id + " · shown for comparison";
    });
    each("[data-stay-when]", function (el) {
      var key = el.getAttribute("data-stay-when"), st = stayIn(p, key);
      if (st) { el.textContent = whenText(st); return; }
      var alt = T.paths.filter(function (x) { return stayIn(x, key); })[0];
      el.textContent = (CITY_NAME[key] || key) + " is not on path " + p.id + "." + (alt ? " The dates below are path " + alt.id + "'s: " + whenText(stayIn(alt, key)).replace(/^\w/, function (c) { return c.toLowerCase(); }) : "");
    });
    each("[data-stay-dates]", function (el) {
      var arg = el.getAttribute("data-stay-dates").split(" "), land = landOf(arg[1] === "pick" ? state.dates : arg[1]);
      var st = stayIn(p, arg[0]) || T.paths.map(function (x) { return stayIn(x, arg[0]); }).filter(Boolean)[0];
      if (st && land) el.textContent = datesText(st, land);
    });
    if (!notify) return;
    try { document.dispatchEvent(new CustomEvent("trip:path", { detail: { path: p.id, land: landOf(state.dates) } })); } catch (e) { /* very old browsers: no hook */ }
  }
  /* The planner reads and sets the path through this. */
  function setPath(id) {
    if (!Settings.showPath(id) || !T.paths.some(function (p) { return p.id === id; }) || state.path === id) return;
    state.path = id;
    save();
    var input = $("pick-path-" + id);
    if (input) input.checked = true;
    refresh();
  }
  window.TripPicks = {
    get: function () { return Object.assign({}, state); },
    land: function () { return landOf(state.dates); },
    lands: function () { return ["mar", "apr", "may"].map(landOf).filter(Boolean); },
    setPath: setPath
  };

  /* ---------- decisions ---------- */
  function renderDecisions() {
    var rec = M.defaults();
    $("decisions").innerHTML = T.decisions.map(function (d, i) {
      var opts = d.options.filter(function (o) { return d.id !== "path" || Settings.showPath(o.id); }).map(function (o) {
        var id = "pick-" + d.id + "-" + o.id;
        var note = Settings.hidden() ? o.mainlandNote || Settings.text(o.note) : o.note;
        return "<label class=\"opt\" for=\"" + id + "\"><input type=\"radio\" name=\"pick-" + d.id + "\" id=\"" + id + "\" value=\"" + esc(o.id) + "\"" +
          (state[d.id] === o.id ? " checked" : "") + "><span class=\"opt-body\"><span class=\"opt-title\">" + esc(o.title) +
          (rec[d.id] === o.id ? " <span class=\"chip pick\">Our pick</span>" : "") + "</span><span class=\"opt-note\">" + esc(note) + "</span>" +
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
      if (!Settings.showPath(state.path)) { el.textContent = ""; return; }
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
    if (!Settings.showPath(state.path)) {
      $("board").innerHTML = "<p>Choose a visible route to see its estimate.</p>";
      return;
    }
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
      "<div><div class=\"mid\">" + M.approx(r.short.total) + "</div><small>each of the four: " + esc(M.where(r.short)) + "</small></div>" +
      "<div><div class=\"mid\">" + M.approx(r.long.total) + "</div><small>each of the two: " + esc(M.where(r.long)) + "</small></div></div>" +
      "<div class=\"bar\" role=\"img\" aria-label=\"Share of the group total by category\">" + segs + "</div><div class=\"legend\">" + legend + "</div>" +
      "<div class=\"scroll-x\" style=\"border:0;background:none\"><table><thead><tr><th>Per person, US dollars</th><th>Each of the four</th><th>Each of the two</th><th>Group</th></tr></thead><tbody>" + rows + nyc + "</tbody>" +
      "<tfoot><tr><td>Total</td><td>" + M.usd(r.short.total) + "</td><td>" + M.usd(r.long.total) + "</td><td>" + M.usd(r.total) + "</td></tr></tfoot></table></div>" +
      "<small>" + esc(T.cost.caveat) + " Shopping money is not included. <a href=\"#budget\">See every assumption</a></small>";
  }

  /* ---------- Beijing days ---------- */
  /* T.days fills #days (Beijing); T.daysHk fills #days-hk (Hong Kong), with its Chinese set in the traditional font. */
  function renderDays() {
    [["days", T.days, ""], ["days-hk", T.daysHk, "zh-Hant"]].forEach(function (cfg) {
      var el = $(cfg[0]), list = cfg[1], lang = cfg[2];
      if (!el || !list) return;
      var h = function (s) {
        s = s || "";
        return lang ? s.replace(/[㐀-鿿豈-﫿]+/g, function (m) { return "<span class=\"zh\" lang=\"" + lang + "\">" + m + "</span>"; }) : s;
      };
      el.innerHTML = list.map(function (d) {
        var eat = d.eat ? "<div><div class=\"pc-label\">Eat</div><p>" + h(d.eat) + "</p></div>" : "";
        return "<article class=\"day\"><div class=\"day-no\"><b>" + esc(d.n) + "</b><span>" + esc(d.when) + "</span></div><div class=\"day-main\">" +
          "<div class=\"plain\"><h3>" + esc(d.title) + "</h3><div class=\"chips\">" + (d.chips || []).map(function (c) {
            return "<span class=\"chip" + (c[1] ? " " + c[1] : "") + "\">" + esc(c[0]) + "</span>";
          }).join("") + "</div></div>" +
          "<div class=\"day-cols\"><div><div class=\"pc-label\">Anchor, around midday</div><p>" + h(d.anchor) + "</p></div>" +
          "<div><div class=\"pc-label\">Then wander</div><p>" + h(d.wander) + "</p></div>" + eat + "</div>" +
          (d.note ? "<p class=\"small muted\">" + h(d.note) + "</p>" : "") + "</div></article>";
      }).join("");
    });
  }

  /* ---------- day cards, ranked S, A, B ---------- */
  /* T.dayCards[city].cards: one day each, a planned event around midday paired with a shopping area. Text is
     plain; runs of Chinese characters are wrapped for the Chinese font (traditional for Hong Kong). */
  var TIERS = [["S", "Best days"], ["A", "Very good"], ["B", "Good if there is time"]];
  /* level: what the day's tickets, tours, shows and rides cost each, before meals and shopping. */
  var LEVELS = { "$": "under $25 a person", "$$": "$25 to $75 a person", "$$$": "over $75 a person" };
  function zhRuns(s, lang) {
    return esc(s).replace(/[㐀-鿿豈-﫿]+/g, function (m) { return "<span class=\"zh\" lang=\"" + lang + "\">" + m + "</span>"; });
  }
  function dayCard(c, lang) {
    var t = function (s) { return zhRuns(s, lang); };
    var row = function (label, text) { return text ? "<div><dt>" + label + "</dt><dd>" + t(text) + "</dd></div>" : ""; };
    var chips = (c.chips || []).map(function (x) { x = [].concat(x); return "<span class=\"chip" + (x[1] ? " " + x[1] : "") + "\">" + esc(x[0]) + "</span>"; }).join("");
    var lvl = c.level ? "<span class=\"chip lvl\" title=\"Tickets, tours and rides: " + esc(LEVELS[c.level] || "") + "\">" + esc(c.level) + "</span>" : "";
    return "<article class=\"dcard\" id=\"" + esc(c.id) + "\">" +
      "<h4><span>" + t(c.event) + "</span><span class=\"dc-then\">" + esc(c.then || "then") + " " + t(c.area) + "</span></h4>" +
      "<p class=\"dc-link\">" + t(c.link) + "</p>" +
      "<p class=\"dc-cost\">" + lvl + t(c.cost) + "</p>" +
      (chips ? "<div class=\"chips\">" + chips + "</div>" : "") +
      "<p class=\"dc-day\">" + t(c.day) + "</p>" +
      "<details><summary>" + (c.drink ? "Shopping, food, drinks and booking" : "Shopping, food and booking") + "</summary><dl>" +
      row("Shop for", c.shop) + row("Eat", c.eat) + row("Drink", c.drink) + row("Book and check", c.check) + row("Why " + esc(c.tier), c.why) +
      "</dl></details></article>";
  }
  function renderDayCards() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-daycards]"), function (el) {
      var D = T.dayCards && T.dayCards[el.getAttribute("data-daycards")], lang = (D && D.lang) || "zh-Hans";
      var box = el.closest("section");
      if (!box || box.classList.contains("view")) box = el;     // never hide a whole view
      if (!D || !D.cards || !D.cards.length) { box.hidden = true; return; }
      box.hidden = false;
      el.innerHTML = "<p class=\"tier-key\">Cost of each day's tickets, tours and rides, per person: " +
        ["$", "$$", "$$$"].map(function (k) { return "<span class=\"chip lvl\">" + k + "</span> " + LEVELS[k].replace(" a person", ""); }).join(", ") +
        ". Meals and shopping are extra.</p>" + TIERS.map(function (tier) {
        var list = D.cards.filter(function (c) { return c.tier === tier[0]; });
        return list.length ? "<div class=\"tier tier-" + tier[0].toLowerCase() + "\"><div class=\"tier-head\"><span class=\"tier-badge\">" + tier[0] + "</span>" +
          "<span class=\"tier-label\">" + esc(tier[1]) + "</span></div><div class=\"tier-cards\">" +
          list.map(function (c) { return dayCard(c, lang); }).join("") + "</div></div>" : "";
      }).join("") +
      (D.avoid && D.avoid.length ? "<details class=\"tier-avoid\"><summary>Pairings to avoid</summary><div><ul>" +
        D.avoid.map(function (a) { return "<li>" + zhRuns(a, lang) + "</li>"; }).join("") + "</ul></div></details>" : "");
    });
    /* Other scripts (a day planner) can add controls to each article.dcard, whose id is the card id. */
    try { document.dispatchEvent(new CustomEvent("trip:daycards")); } catch (e) { /* very old browsers: no hook */ }
  }

  /* ---------- maps ---------- */
  /* Each map in T.maps is drawn to scale from longitude and latitude (see the comment above T.maps in
     data.js). Every pin carries its name; places beyond the box are pointed to from the edge. */
  var PIN = { base: ["var(--seal)", "var(--seal-ink)"], shop: ["var(--ink)", "var(--paper)"], sight: ["var(--surface)", "var(--ink)"] };
  function projection(M) {
    var b = M.box, W = 640, PAD = 24, TOP = 46, BOT = 46;
    var kx = 111.32 * Math.cos((b[1] + b[3]) / 2 * Math.PI / 180), ky = 111.0;   // km per degree
    var s = (W - 2 * PAD) / ((b[2] - b[0]) * kx);                                 // px per km
    var h = (b[1] - b[3]) * ky * s;
    return {
      W: W, H: Math.round(TOP + h + BOT), s: s, top: TOP, bottom: TOP + h, left: PAD, right: W - PAD,
      x: function (lon) { return +(PAD + (lon - b[0]) * kx * s).toFixed(1); },
      y: function (lat) { return +(TOP + (b[1] - lat) * ky * s).toFixed(1); }
    };
  }
  function mapText(x, y, side, text, cls, gap) {
    var a = { r: ["start", x + gap, y + 4], l: ["end", x - gap, y + 4], t: ["middle", x, y - gap], b: ["middle", x, y + gap + 8], rb: ["start", x + 2, y + gap + 6] }[side || "r"];
    return "<text class=\"" + cls + "\" x=\"" + a[1].toFixed(1) + "\" y=\"" + a[2].toFixed(1) + "\" text-anchor=\"" + a[0] + "\">" + esc(text) + "</text>";
  }
  function pinMark(x, y, d, r) {
    var c = PIN[d.kind] || PIN.shop;
    return "<circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"" + r + "\" fill=\"" + c[0] + "\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>" +
      "<text class=\"m-num\" x=\"" + x + "\" y=\"" + (y + 3.4).toFixed(1) + "\" text-anchor=\"middle\" style=\"fill:" + c[1] + "\">" + d.n + "</text>";
  }
  function mapSVG(M) {
    var P = projection(M), out = [];
    function box(o) { return { x: P.x(o.w), y: P.y(o.n), w: +(P.x(o.e) - P.x(o.w)).toFixed(1), h: +(P.y(o.s) - P.y(o.n)).toFixed(1) }; }
    function rectTag(cls, r, rx) { return "<rect class=\"" + cls + "\" x=\"" + r.x + "\" y=\"" + r.y + "\" width=\"" + r.w + "\" height=\"" + r.h + "\" rx=\"" + rx + "\"/>"; }
    function pts(list) { return list.map(function (p) { return P.x(p[0]) + "," + P.y(p[1]); }).join(" "); }
    (M.shapes || []).forEach(function (sh) {
      var r;
      if (sh.t === "ring") {
        r = box(sh);
        out.push(rectTag("m-ring" + (sh.fill ? " m-inner" : ""), r, sh.fill ? 8 : 14));
        var c = { nw: [r.x + 9, r.y + 15, "start"], sw: [r.x + 9, r.y + r.h - 9, "start"], ne: [r.x + r.w - 9, r.y + 15, "end"], se: [r.x + r.w - 9, r.y + r.h - 9, "end"] }[sh.at || "nw"];
        out.push("<text class=\"m-note\" x=\"" + c[0].toFixed(1) + "\" y=\"" + c[1].toFixed(1) + "\" text-anchor=\"" + c[2] + "\">" + esc(sh.name) + "</text>");
      } else if (sh.t === "road") {
        out.push("<polyline class=\"m-road\" points=\"" + pts(sh.pts) + "\"/>");
        if (sh.name) out.push("<text class=\"m-note\" x=\"" + P.x(sh.at[0]) + "\" y=\"" + (P.y(sh.at[1]) - 6).toFixed(1) + "\">" + esc(sh.name) + "</text>");
      } else if (sh.t === "ferry") {
        out.push("<polyline class=\"m-ferry\" points=\"" + pts(sh.pts) + "\"/>");
        if (sh.name) out.push(mapText(P.x(sh.at[0]), P.y(sh.at[1]), sh.side || "r", sh.name, "m-note", 4));
      } else if (sh.t === "river") {
        out.push("<polyline class=\"m-river\" style=\"stroke-width:" + Math.max(3, sh.km * P.s).toFixed(1) + "px\" points=\"" + pts(sh.pts) + "\"/>");
      } else if (sh.t === "land" || sh.t === "sea") {
        out.push("<polygon class=\"m-" + sh.t + "\" points=\"" + pts(sh.pts) + "\"/>");
      } else if (sh.t === "lake") {
        out.push("<ellipse class=\"m-water\" cx=\"" + P.x(sh.c[0]) + "\" cy=\"" + P.y(sh.c[1]) + "\" rx=\"" + (sh.rx * P.s).toFixed(1) + "\" ry=\"" + (sh.ry * P.s).toFixed(1) + "\"/>");
      } else if (sh.t === "park" || sh.t === "block" || sh.t === "square") {
        r = box(sh);
        out.push(rectTag("m-" + sh.t, r, sh.t === "park" ? 6 : 1));
        if (sh.name) out.push(mapText(sh.side === "l" ? r.x : r.x + r.w, r.y + r.h / 2, sh.side || "r", sh.name, "m-note", 5));
      } else if (sh.t === "station") {
        var sx = P.x(sh.lon), sy = P.y(sh.lat);
        out.push("<rect class=\"m-station\" x=\"" + (sx - 4).toFixed(1) + "\" y=\"" + (sy - 4).toFixed(1) + "\" width=\"8\" height=\"8\"/>");
        out.push(mapText(sx, sy, sh.side, sh.name, "m-note", 8));
      } else if (sh.t === "place") {
        out.push(mapText(P.x(sh.lon), P.y(sh.lat), "t", sh.name, "m-place", 0));
      }
    });
    var b = M.box, labels = [], marks = [];
    M.pins.forEach(function (d) {
      if (d.lon < b[0] || d.lon > b[2] || d.lat > b[1] || d.lat < b[3]) return;   // beyond the edge: see M.off
      var x = P.x(d.lon), y = P.y(d.lat), lab = [].concat(d.lab || "r");
      labels.push(mapText(x, y, lab[0], d.short || d.name, "m-lab", lab[1] || 13));
      marks.push(pinMark(x, y, d, 9));
    });
    (M.off || []).forEach(function (o) {
      var d = o.n ? M.pins.filter(function (p) { return p.n === o.n; })[0] : null, x = o.at[0], y = o.at[1], end = o.anchor === "end";
      var text = end ? o.text + " " + o.arrow : o.arrow + " " + o.text, tx = d ? (end ? x - 22 : x + 22) : x;
      if (d) marks.push(pinMark(end ? x - 9 : x + 9, y - 4, d, 8));
      labels.push("<text class=\"m-off\" x=\"" + tx + "\" y=\"" + y + "\" text-anchor=\"" + (o.anchor || "start") + "\">" + esc(text) + "</text>");
    });
    var ky = P.H - 13, keys = [["base", "Where to stay", 30], ["shop", "Wander and shop", 124], ["sight", "Sight", 236]].map(function (k) {
      return "<circle cx=\"" + k[2] + "\" cy=\"" + (ky - 4) + "\" r=\"5\" fill=\"" + PIN[k[0]][0] + "\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><text class=\"m-key\" x=\"" + (k[2] + 9) + "\" y=\"" + ky + "\">" + k[1] + "</text>";
    }).join("");
    var km = M.scaleKm || 2, sl = km * P.s, sx0 = P.right - sl;
    var scale = "<path class=\"m-scale\" d=\"M" + sx0.toFixed(1) + " " + (ky - 7) + "v5h" + sl.toFixed(1) + "v-5\"/>" +
      "<text class=\"m-key\" x=\"" + (sx0 - 6).toFixed(1) + "\" y=\"" + ky + "\" text-anchor=\"end\">" + km + " km &middot; north is up</text>";
    return "<svg viewBox=\"0 0 " + P.W + " " + P.H + "\" role=\"img\" aria-label=\"" + esc(M.label) + "\">" +
      out.join("") + labels.join("") + marks.join("") + keys + scale + "</svg>";
  }
  function renderMaps() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-map]"), function (el) {
      var M = T.maps && T.maps[el.getAttribute("data-map")];
      if (M) el.innerHTML = mapSVG(M);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-map-list]"), function (el) {
      var M = T.maps && T.maps[el.getAttribute("data-map-list")];
      if (!M) return;
      el.innerHTML = M.pins.map(function (d) {
        var c = PIN[d.kind] || PIN.shop;
        return "<div class=\"district\"><span class=\"pin\" style=\"background:" + c[0] + ";color:" + c[1] + (d.kind === "sight" ? ";border:1.5px solid var(--ink)" : "") + "\">" + d.n + "</span><div><h4>" + esc(d.name) + zh(d.zh) + "</h4><p>" + d.text + "</p></div></div>";
      }).join("");
    });
  }

  /* ---------- sources and prices ---------- */
  var local = location.protocol === "file:";
  var STEP = 100, srcLimit = STEP, priceLimit = STEP;
  function sourceVisible(r) {
    return Settings.showContent([r.title, r.domain, r.url, r.dir, r.topics]);
  }
  function priceVisible(r) {
    return Settings.showContent([r.topic, r.currency, r.item, r.vendor, r.basis, r.notes, r.source_url]);
  }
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
    var all = S.rows.filter(sourceVisible);
    var hit = all.filter(function (r) {
      return (!t || r.topics.indexOf(t) >= 0) && (!q || (r.title + " " + r.domain + " " + r.url).toLowerCase().indexOf(q) >= 0);
    });
    $("src-count").textContent = hit.length + " of " + all.length + " pages";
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
    var all = P.filter(priceVisible);
    var hit = all.filter(function (r) {
      return (!c || r.category === c) && (!q || (r.item + " " + r.vendor + " " + r.basis + " " + r.notes).toLowerCase().indexOf(q) >= 0);
    });
    $("price-count").textContent = hit.length + " of " + all.length + " price points";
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
    var F = S.failed, rows = F.rows.filter(sourceVisible), n = rows.length;
    var refused = rows.filter(function (r) { return r.reason === "refused automated visits"; }).length;
    box.innerHTML = (Settings.hidden() ? "" : "<p>The capture tool could not save " + F.tried + " pages. Most sites refused automated visits; a few pages had moved, timed out or would not connect. " +
      F.later + " of them were later opened in an ordinary browser and saved as text.</p>") +
      "<p>Every link on this hub has a saved copy. Where one of the other " + n + " pages mattered, another source was used.</p>" +
      "<details class=\"blocked-list\"><summary>The " + n + " unsaved pages (" + refused + " refused)</summary><ul>" +
      rows.map(function (r) {
        return "<li><a href=\"" + esc(r.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(r.domain) + "</a> <span class=\"muted\">" + esc(r.reason) + ", " + esc(r.date) + "</span></li>";
      }).join("") + "</ul></details>";
  }
  function filterOptions(el, first, keys, label) {
    var selected = el.value;
    el.innerHTML = "<option value=\"\">" + first + "</option>" + keys.map(function (key) {
      return "<option value=\"" + esc(key) + "\">" + esc(label(key)) + "</option>";
    }).join("");
    if (keys.indexOf(selected) >= 0) el.value = selected;
  }
  function renderFilters() {
    var S = window.TRIP_SOURCES, P = window.TRIP_PRICES;
    if (S && $("src-topic")) {
      var rows = S.rows.filter(sourceVisible), topics = {};
      rows.forEach(function (r) { r.topics.forEach(function (t) { topics[t] = 1; }); });
      filterOptions($("src-topic"), "All topics", Object.keys(topics).sort(), function (t) { return S.labels[t] || t; });
      each("[data-source-count]", function (el) { el.textContent = rows.length; });
    }
    if (P && $("price-cat")) {
      var prices = P.filter(priceVisible), cats = {};
      prices.forEach(function (r) { if (r.category) cats[r.category] = 1; });
      filterOptions($("price-cat"), "All categories", Object.keys(cats).sort(), function (c) { return c.replace(/_/g, " "); });
      each("[data-price-count]", function (el) { el.textContent = prices.length; });
    }
  }

  /* ---------- routing ---------- */
  var views = Array.prototype.slice.call(document.querySelectorAll(".view"));
  /* On a phone the section tabs are one sideways-scrolling row: scroll that row, never the page, so the current tab shows. */
  function revealTab() {
    var strip = document.querySelector(".tabs"), a = strip && strip.querySelector("a[aria-current]");
    if (!a || strip.scrollWidth <= strip.clientWidth) return;
    var s = strip.getBoundingClientRect(), r = a.getBoundingClientRect(), pad = 16;
    var end = Math.max(pad, parseFloat(getComputedStyle(strip).paddingRight) || 0); /* the faded edge on a phone */
    if (r.left < s.left + pad) strip.scrollLeft -= s.left + pad - r.left;
    else if (r.right > s.right - end) strip.scrollLeft += r.right - (s.right - end);
  }
  /* The tab or section the address names: "#sh-shop", or on the published site …/sh-shop (js/share.js). */
  function addressId() {
    var hash = (location.hash || "").replace(/^#/, "");
    if (hash) return hash;
    var last = location.pathname.split("/").pop().replace(/\.html$/, "");
    return window.TRIP_SHARE && Object.prototype.hasOwnProperty.call(window.TRIP_SHARE, last) ? last : "";
  }
  window.TripAddressId = addressId;
  function route(scroll) {
    var id = addressId();
    var target = id ? $(id) : null;
    var view = target ? (target.classList.contains("view") ? target : target.closest(".view")) : null;
    if (Settings.hidden() && (id === "path-E" || (target && target.closest("#hongkong, [data-hong-kong]")))) {
      view = null;
      history.replaceState(null, "", "#start");
    }
    if (!view) { view = views[0]; target = null; }
    views.forEach(function (v) { v.hidden = v !== view; });
    Array.prototype.forEach.call(document.querySelectorAll(".tabs a"), function (a) {
      if (a.getAttribute("href") === "#" + view.id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    revealTab();
    if (scroll) {
      if (target && target !== view) target.scrollIntoView();
      else window.scrollTo(0, 0);
    }
  }

  function refresh(notify) {
    applyPath(notify !== false);
    renderPaths();
    renderBoard();
    updateDeltas();
    if ($("brief-body")) window.TripBrief.render($("brief-body"), state);
    if (window.TripBudget) window.TripBudget.render(state);
  }

  document.addEventListener("change", function (e) {
    var m = e.target && e.target.name && e.target.name.match(/^pick-(.+)$/);
    if (!m) return;
    if (m[1] === "path") { setPath(e.target.value); return; }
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
    if (b) { setPath(b.getAttribute("data-path")); return; }
    if (e.target.closest && e.target.closest("[data-reset]")) {
      loadPicks(M.defaults());
      return;
    }
    /* Budget page: load one scenario's picks (our picks plus the scenario's changes) into the Start page. */
    var sc = e.target.closest && e.target.closest("[data-scenario]");
    if (sc) {
      var scen = T.scenarios[+sc.getAttribute("data-scenario")];
      if (!scen) return;
      loadPicks(M.clean(Object.assign(M.defaults(), scen.picks)));
    }
  });
  window.addEventListener("hashchange", function () { route(true); });
  /* Back and forward between two addresses that have no "#" fire no hashchange: send one, so that
     everything that follows a tab change (this router, the "you are here" bar) still hears of it. */
  window.addEventListener("popstate", function () { if (!location.hash) window.dispatchEvent(new Event("hashchange")); });

  Array.prototype.forEach.call(document.querySelectorAll("[data-meta]"), function (el) { el.textContent = T.meta[el.getAttribute("data-meta")] || ""; });
  /* Links into the project folder only work when the hub is opened from disk. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-local-only]"), function (el) { el.hidden = !local; });

  var toggle = $("hide-hong-kong");
  if (toggle) toggle.addEventListener("change", function () { Settings.setHidden(toggle.checked); });
  function showSettings() {
    document.documentElement.toggleAttribute("data-hide-hong-kong", Settings.hidden());
    if (toggle) toggle.checked = Settings.hidden();
    renderDecisions();
    renderFilters();
    renderSources();
    renderPrices();
    renderBlocked();
    refresh(false);
    route(false);
  }
  document.addEventListener("trip:settings", showSettings);

  renderDays();
  renderDayCards();
  renderMaps();
  if ($("src-q")) {
    $("src-q").addEventListener("input", function () { srcLimit = STEP; renderSources(); });
    $("src-topic").addEventListener("change", function () { srcLimit = STEP; renderSources(); });
  }
  if ($("price-q")) {
    $("price-q").addEventListener("input", function () { priceLimit = STEP; renderPrices(); });
    $("price-cat").addEventListener("change", function () { priceLimit = STEP; renderPrices(); });
  }
  showSettings();
  route(!!addressId());
  /* The tabs widen once the web fonts arrive, which can push the current tab out of view again. */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(revealTab);
  window.addEventListener("load", revealTab);
})();
