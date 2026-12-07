/* flights.js - Proposed flights on the Ready page (#ready-flights): the tickets we would book for the path
   picked on the Start page, each with a link to its live search, and the ways to more legroom short of
   business class. Drawn from TRIP.flightPlan in data.js; redrawn when the path or the dates change. */
(function () {
  "use strict";
  var T = window.TRIP, F = T && T.flightPlan;
  if (!F) return;
  var CITY = { bj: { en: "Beijing", zh: "北京" }, sh: { en: "Shanghai", zh: "上海" } };
  var AIR = { bj: { en: "Beijing Capital", zh: "首都机场" }, sh: { en: "Shanghai Pudong", zh: "浦东机场" } };
  var WHO = { four: "The four", two: "The two" };
  var DAYS = { Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function won(n) { return "&#8361;" + n.toLocaleString("en-US"); }
  function zh(s) { return " <span class=\"zh\" lang=\"zh-Hans\">" + s + "</span>"; }
  function city(k) { return CITY[k].en + zh(CITY[k].zh); }
  function link(href, text) { return "<a href=\"" + esc(href) + "\" target=\"_blank\" rel=\"noopener\">" + text + "</a>"; }
  function day(s) { return s.split(",")[0]; }            // "Sun 18 Apr, 1:05 AM" -> "Sun 18 Apr"
  function time(s) { return s.split(", ")[1]; }          // "Sun 18 Apr, 1:05 AM" -> "1:05 AM"
  function longDay(s) { var p = day(s).split(" "); return DAYS[p[0]] + " " + p[1] + " " + ({ Apr: "April" }[p[2]] || p[2]); }
  function pair(a, b) { return a === b ? usd(a) + " for either ticket" : usd(a) + " for the four, " + usd(b) + " for the two"; }

  function route(t) {
    return t.into === t.from ? "Round trip to " + city(t.into) : "Into " + city(t.into) + ", home from " + city(t.from);
  }
  function leg(label, leave, from, land, to, via) {
    return "<div class=\"fp-leg\"><span class=\"fp-lab\">" + label + "</span><div><b>" + esc(leave) + "</b> " + from +
      " <span class=\"fp-arr\" aria-hidden=\"true\">&rarr;</span> <b>" + esc(land) + "</b> " + to +
      "<span class=\"fp-via\">" + via + "</span></div></div>";
  }

  /* One group's ticket: the flight out, the flight home we propose, and any other flight home on the same ticket. */
  function card(who, key) {
    var t = F.tickets[key], o = F.out[t.into], h = t.home[0];
    var other = t.home.slice(1).map(function (x) {
      return (x.price === h.price ? "At the same price: " : "For " + usd(x.price) + ": ") + "the " + time(x.leave) + " flight on " +
        DAYS[day(x.leave).split(" ")[0]] + ", with " + x.seoul + " overnight in Seoul, landing " + longDay(x.land) + " at " + time(x.land) + ".";
    }).join(" ");
    return "<article class=\"panel fp-card\">" +
      "<header class=\"fp-head\"><div><div class=\"fp-who\">" + window.TripIcon("plane", "fp-ic") + WHO[who] +
      " <span class=\"chip\">home " + esc(longDay(h.land)) + "</span></div>" +
      "<div class=\"fp-route\">" + route(t) + "</div></div>" +
      "<div class=\"fp-price\"><b>" + usd(h.price) + "</b><span>economy, round trip</span></div></header>" +
      "<div class=\"fp-legs\">" +
      leg("Out", o.leave, "O&rsquo;Hare", o.land, AIR[t.into].en + zh(AIR[t.into].zh), "Korean Air, " + o.seoul + " change in Seoul") +
      leg("Home", h.leave, AIR[t.from].en + zh(AIR[t.from].zh), h.land, "O&rsquo;Hare", "Korean Air, " + h.seoul + " change in Seoul") +
      "</div>" +
      "<p class=\"fp-tip\"><b>" + time(h.leave) + " is late on " + h.night + " night.</b> Leave the hotel by about 10 PM, and keep " +
      h.night + " night&rsquo;s room so there is somewhere to rest until then.</p>" +
      (other ? "<p class=\"fp-alt\">" + other + "</p>" : "") +
      "<p class=\"fp-links\">" + link(F.links[key].url, "Live search on Google Flights") + " <span aria-hidden=\"true\">&middot;</span> " +
      link("https://www.koreanair.com/", "Korean Air") + "</p>" +
      "</article>";
  }

  /* The table of ways to more legroom, for the path's two tickets. */
  function legroom(p, four, two) {
    var g = F.legroom, longUsd = g.long + g.longKrw / g.krwPerUsd, allUsd = longUsd + g.short + g.shortKrw / g.krwPerUsd;
    var po = F.out[four.into].premium, L4 = F.links[p.four], L2 = F.links[p.two];
    var cell = function (label, html) { return "<td data-label=\"" + label + "\">" + html + "</td>"; };
    var extra = "Extra per person, round trip", what = "What you get";
    return "<tr><td class=\"tbl-title\"><b>Extra-legroom seat</b><span class=\"fp-sub\">on the same Korean Air flights</span></td>" +
      "<td class=\"num\" data-label=\"" + extra + "\">about " + usd(longUsd) + "<span class=\"fp-sub\">" + usd(allUsd) + " with the short flights</span></td>" +
      cell(what, "Seats with more legroom than standard. " + usd(g.long) + " on the flight from the US and " + won(g.longKrw) + " (about " + usd(g.longKrw / g.krwPerUsd) +
        ") on the flight back from Seoul; " + usd(g.short) + " and " + won(g.shortKrw) + " (about " + usd(g.shortKrw / g.krwPerUsd) + ") on the short Seoul flights. " +
        "Buy them any time from booking until boarding closes. They can be refunded until 48 hours before the flight, but not if the ticket is cancelled. " +
        "Korean Air&rsquo;s list of fare classes for these seats leaves out class T, so check the fare class before paying. " +
        "<a class=\"r-src\" href=\"" + esc(g.url) + "\" target=\"_blank\" rel=\"noopener\">Source</a>") + "</tr>" +
      "<tr><td class=\"tbl-title\"><b>Premium economy</b><span class=\"fp-sub\">from Chicago: EVA Air via Taipei" + zh("台北") + "</span></td>" +
      "<td class=\"num\" data-label=\"" + extra + "\">" + usd(four.premium - four.home[0].price) + " more<span class=\"fp-sub\">" + pair(four.premium, two.premium) + "</span></td>" +
      cell(what, "A separate cabin with bigger seats on the long flights" + (po.mixed ? "; the short Taipei&ndash;Beijing flight is economy" : "") + ". " +
        "Leaves O&rsquo;Hare at " + time(po.leave) + " on " + longDay(po.leave) + ", so late on " + po.night + " night, and lands at " + time(po.land) +
        " on Saturday, about " + po.earlier + " hours before the others. Times home were not checked. " +
        link(L4.premium, "Search, the four") + " &middot; " + link(L2.premium, "the two")) + "</tr>" +
      "<tr><td class=\"tbl-title\"><b>Premium economy</b><span class=\"fp-sub\">from New York</span></td>" +
      "<td class=\"num\" data-label=\"" + extra + "\">" + usd(four.premiumNyc.price - four.nyc) + " more<span class=\"fp-sub\">" + pair(four.premiumNyc.price, two.premiumNyc.price) + "</span></td>" +
      cell(what, (four.premiumNyc.how === two.premiumNyc.how ? "Both tickets: " + esc(four.premiumNyc.how) + ". " :
          "The four: " + esc(four.premiumNyc.how) + ". The two: " + esc(two.premiumNyc.how) + ". ") +
        "The cheapest with no more than one stop and no long wait. Times home were not checked. " +
        link(L4.premiumNyc, "Search, the four") + " &middot; " + link(L2.premiumNyc, "the two")) + "</tr>";
  }

  function render() {
    var root = document.getElementById("ready-flights");
    if (!root) return;
    var s = (window.TripPicks && window.TripPicks.get()) || {};
    var id = s.path || "D", p = F.paths[id];
    var lede = root.querySelector(".fp-lede"), cards = root.querySelector(".fp-cards"),
      nyc = root.querySelector(".fp-nyc"), more = root.querySelector(".fp-more");
    if (!p) {
      lede.innerHTML = "No tickets are proposed for path " + esc(id) + ". Pick one of paths A to D on the <a href=\"#decide\">Start page</a> to see them.";
      cards.innerHTML = "";
      nyc.innerHTML = "";
      more.hidden = true;
      return;
    }
    more.hidden = false;
    var four = F.tickets[p.four], two = F.tickets[p.two];
    var path = T.paths.filter(function (x) { return x.id === id; })[0] || {};
    var name = path.name ? (/^(Beijing|Shanghai)/.test(path.name) ? path.name : path.name.charAt(0).toLowerCase() + path.name.slice(1)) : "";
    lede.innerHTML = "The tickets we would book for <b>path " + esc(id) + "</b>" + (name ? " (" + esc(name) + ")" : "") +
      ", picked on the <a href=\"#decide\">Start page</a>. Prices are for one adult, taxes included, as Google Flights showed them on " +
      esc(F.checked) + ". They change daily, so each link opens the live search. The flights home we propose leave around 1 AM, " +
      "so the last evening in China is the night before the date on the ticket." +
      (T.flightOptions ? " Other airlines and days, priced on " + esc(T.flightOptions.checked) + ", are under <a href=\"#ready-compare\">Compare flights</a> below." : "") +
      (s.dates && s.dates !== "apr" ? " <span class=\"chip warn\">Mid-April fares</span> The dates picked on the Start page were not checked." : "");
    cards.innerHTML = card("four", p.four) + card("two", p.two);
    nyc.innerHTML = "<b>From New York:</b> the same Korean Air tickets from JFK started at " + usd(four.nyc) + " for the four and " +
      usd(two.nyc) + " for the two. Take the 1:20 PM Friday flight: it joins the group&rsquo;s flight in Seoul and lands with them. " +
      "Times home were not checked from New York, so the price with the 1 AM flight may be a little higher. " +
      esc(F.nycHome) + " " + link(F.links[p.four].nyc, "Search, the four") + " &middot; " + link(F.links[p.two].nyc, "the two");
    root.querySelector(".fp-legroom tbody").innerHTML = legroom(p, four, two);
  }

  window.TripFlights = { render: render };
  document.addEventListener("trip:path", render);
  document.addEventListener("change", function (e) { if (e.target && e.target.name === "pick-dates") render(); });
  render();
})();

/* Compare flights on the Ready page (#ready-compare): every flight out we priced with its flights home, ranked by
   price, with filters for the city, the day out and the day home. Drawn from TRIP.flightOptions in data.js. The
   city follows the path picked on the Start page (paths A, B and D start in Beijing, C in Shanghai) until a reader
   picks one here; picking another path sets it again. */
(function () {
  "use strict";
  var T = window.TRIP, O = T && T.flightOptions, root = document.getElementById("ready-compare");
  if (!O || !root) return;
  var CITY = { bj: { en: "Beijing", zh: "北京", air: "Beijing Capital", airZh: "首都机场", paths: "A, B and D" },
               sh: { en: "Shanghai", zh: "上海", air: "Shanghai Pudong", airZh: "浦东机场", paths: "C" } };
  var DAYS = { Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };
  var EVE = { Sun: "Saturday", Mon: "Sunday", Tue: "Monday", Wed: "Tuesday", Thu: "Wednesday", Fri: "Thursday", Sat: "Friday" };
  var LEAVE = [["Fri", "Friday 9 April"], ["Thu", "Thursday 8 April"], ["any", "Either"]];
  var HOME = [["any", "Sunday or Monday"], ["Sun", "Sunday 18"], ["Mon", "Monday 19"]];
  var pick = { city: null, leave: "Fri", home: "any" };      // city null: follow the path picked on the Start page

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function prose(s) { return String(s).replace(/'/g, "&rsquo;"); }   // data.js prose: typographic apostrophes
  function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function zh(s) { return " <span class=\"zh\" lang=\"zh-Hans\">" + s + "</span>"; }
  function wday(s) { return s.split(" ")[0]; }                                  // "Fri 9 Apr, 8:05 PM" -> "Fri"
  function time(s) { return s.split(", ")[1]; }                                 // -> "8:05 PM"
  function mins(s) { var h = /(\d+) h/.exec(s), m = /(\d+) min/.exec(s); return (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0); }
  function lateNight(s) { return /^(12|1|2):\d\d AM$/.test(time(s)); }          // leaves after midnight: the night before
  function and(list) { return list.length < 2 ? list.join("") : list.slice(0, -1).join(", ") + " and " + list[list.length - 1]; }
  function path() { var s = (window.TripPicks && window.TripPicks.get()) || {}; return s.path || "D"; }
  function cityOf(p) { return p === "C" ? "sh" : "bj"; }
  function city() { return pick.city || cityOf(path()); }

  function group(label, key, opts, cur) {
    return "<div class=\"fc-group\" role=\"group\" aria-label=\"" + label + "\"><span class=\"fc-lab\">" + label + "</span>" +
      opts.map(function (o) {
        return "<button type=\"button\" class=\"pl-chip\" data-fc=\"" + key + "\" data-v=\"" + o[0] + "\" aria-pressed=\"" + (o[0] === cur) + "\">" + o[1] + "</button>";
      }).join("") + "</div>";
  }

  function row(o, i, top) {
    var td = function (label, cls, html) { return "<td class=\"" + cls + "\" data-label=\"" + label + "\">" + html + "</td>"; };
    var arr = " <span class=\"fc-arr\" aria-hidden=\"true\">&rarr;</span> ", h = o.home;
    var badges = (i === 0 ? " <span class=\"chip ok\">Cheapest</span>" : "") + (o.off.length ? "" : " <span class=\"chip ok\">No time off</span>");
    return "<tr" + (i === 0 ? " class=\"fc-top\"" : "") + ">" +
      "<td class=\"tbl-title\"><span class=\"rank-n\">" + (i + 1) + "</span> <strong class=\"xl-no\">" + esc(o.air) + "</strong>" + badges +
        "<span class=\"small\">via " + esc(o.via) + ", " + DAYS[wday(o.out.leave)] + " to " + DAYS[wday(h.land)] + "</span></td>" +
      td("Flight out", "fc-leg", "<span class=\"fc-when\"><b>" + wday(o.out.leave) + " " + time(o.out.leave) + "</b>" + arr + wday(o.out.land) + " " + time(o.out.land) + "</span>" +
        "<span class=\"small\">" + esc(o.out.wait) + "</span>") +
      td("Flight home", "fc-leg", "<span class=\"fc-when\"><b>" + wday(h.leave) + " " + time(h.leave) + "</b>" + arr +
        (wday(h.land) !== wday(h.leave) ? wday(h.land) + " " : "") + time(h.land) + "</span>" +
        "<span class=\"small\">" + (lateNight(h.leave) ? "Late " + EVE[wday(h.leave)] + " night; " : "") + esc(h.wait) + "</span>" +
        (h.warn ? "<span class=\"chip warn\">" + esc(h.warn) + "</span>" : "")) +
      td("Days there", "fc-days", "<b>" + o.days + "</b><span class=\"small\">" + o.first + " to " + o.last +
        (o.plus ? ", plus " + esc(o.plus) : "") + "</span>") +
      td("Time off work", "fc-off", o.off.length ? esc(and(o.off)) : "None") +
      td("Round trip", "fc-price", "<b>" + usd(o.price) + "</b><span class=\"small\">" +
        (i === 0 ? "per person" : o.price === top ? "same price" : "+" + usd(o.price - top)) + "</span>" +
        "<a class=\"fc-live\" href=\"" + esc(O.links[o.link]) + "\" target=\"_blank\" rel=\"noopener\">Live price</a>") +
      "</tr>";
  }

  function notes(c, p) {
    var n = [], F = T.flightPlan, t = F && F.paths[p] && F.tickets[F.paths[p].four];
    if (cityOf(p) !== c) n.push("You picked path " + esc(p) + " on the Start page, which starts in " + CITY[cityOf(p)].en + ". " + CITY[c].en + " is the start for path" + (c === "sh" ? " C." : "s A, B and D."));
    if (c === "bj" && t && t.from !== t.into) n.push("On path " + esc(p) + " the four fly home from Shanghai" + zh("上海") + ", not Beijing. These prices are round trips to Beijing. " +
      "Only Korean Air was priced into Beijing and home from Shanghai: " + usd(t.home[0].price) + " with the flight home on " + DAYS[wday(t.home[0].land)] + ", on " + esc(F.checked) + ".");
    n.push("The two who stay longer fly out with the group. Their flights home are picked later, so their price is not shown here.");
    n.push(c === "bj" ? "Turkish lands at 5:40 AM: book the first hotel from the night before, so the room is ready." :
      "ANA lands at 12:45 AM: book the first hotel from the night before, so there is a room to go to.");
    n.push("<b>From New York:</b> " + prose(O.nyc[c]) + " New York on a Thursday was not checked.");
    if (pick.leave !== "Fri") n.push("Korean Air on a Thursday was not priced with its flights home, so it is not listed.");
    n.push("Leaving in the first week (1 or 2 April) costs about the same, but lands in the Qingming" + zh("清明") + " holiday, 3 to 5 April, which is best avoided.");
    if (F) n.push("Extra legroom was priced on Korean Air only, under <a href=\"#ready-flights\">Proposed flights</a>. That section still shows Korean Air at the " + esc(F.checked) + " prices until the group picks a flight here.");
    return n;
  }

  function render(focus) {
    var p = path(), c = city();
    root.querySelector(".fc-lede").innerHTML = "Every flight we priced on " + esc(O.checked) + " for the second week of April with changes of under 7 hours, " +
      "each with its flights home. All land at " + CITY[c].air + zh(CITY[c].airZh) + ". The city follows the path picked on the " +
      "<a href=\"#decide\">Start page</a>: path " + esc(p) + " starts in " + CITY[cityOf(p)].en + ".";
    root.querySelector(".fc-filters").innerHTML = group("Start in", "city", [["bj", "Beijing" + zh("北京")], ["sh", "Shanghai" + zh("上海")]], c) +
      group("Leave", "leave", LEAVE, pick.leave) + group("Home", "home", HOME, pick.home);
    var list = O.options.filter(function (o) {
      return o.city === c && (pick.leave === "any" || wday(o.out.leave) === pick.leave) && (pick.home === "any" || wday(o.home.land) === pick.home);
    }).sort(function (a, b) {
      return a.price - b.price || (mins(a.out.wait) + mins(a.home.wait)) - (mins(b.out.wait) + mins(b.home.wait)) || b.days - a.days;
    });
    root.querySelector(".fc-tbl tbody").innerHTML = list.length ? list.map(function (o, i) { return row(o, i, list[0].price); }).join("") :
      "<tr><td colspan=\"6\">None of the flights we priced fits these days.</td></tr>";
    var li = function (s) { return "<li>" + s + "</li>"; };
    root.querySelector(".fc-out ul").innerHTML = O.leftOut[c].map(function (s) { return li(prose(s)); }).join("");
    root.querySelector(".fc-notes ul").innerHTML = notes(c, p).map(li).join("");
    if (focus) { var b = root.querySelector("[data-fc=\"" + focus[0] + "\"][data-v=\"" + focus[1] + "\"]"); if (b) b.focus(); }
  }

  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-fc]");
    if (!b) return;
    pick[b.getAttribute("data-fc")] = b.getAttribute("data-v");
    render([b.getAttribute("data-fc"), b.getAttribute("data-v")]);
  });
  document.addEventListener("trip:path", function () { pick.city = null; render(); });
  render();
})();
