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
