/* flights.js - Proposed flights on the Flights page (#ready-flights): the tickets we would book for the path
   picked on the Start page, each with a link to its live search (on the two's ticket home from Chengdu, the flight
   there too, on Monday 19 April; on their ticket from Shanghai on the other paths, the plan of four more
   nights after the four leave; both from TRIP.twoHome), and the ways to more legroom short of business class. Drawn
   from TRIP.flightPlan in data.js; redrawn when the path or the dates change. */
(function () {
  "use strict";
  var T = window.TRIP, F = T && T.flightPlan;
  if (!F) return;
  var CITY = { bj: { en: "Beijing", zh: "北京" }, sh: { en: "Shanghai", zh: "上海" }, cd: { en: "Chengdu", zh: "成都" } };
  var AIR = { bj: { en: "Beijing Capital", zh: "首都机场" }, sh: { en: "Shanghai Pudong", zh: "浦东机场" }, cd: { en: "Chengdu Tianfu", zh: "天府机场" } };
  var WHO = { four: "The four", two: "The two" };
  var B = F.booked;      // the four's tickets as booked (flightPlan.booked)
  var B2 = F.bookedTwo;  // the two's tickets as booked (flightPlan.bookedTwo)
  var DAYS = { Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function money(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }   // $417.20
  function won(n) { return "&#8361;" + n.toLocaleString("en-US"); }
  function zh(s) { return " <span class=\"zh\" lang=\"zh-Hans\">" + s + "</span>"; }
  function city(k) { return CITY[k].en + zh(CITY[k].zh); }
  function port(code) { var a = F.airports[code]; return a[0] + (a[1] ? zh(a[1]) : ""); }      // "TFU" -> Chengdu Tianfu 天府机场
  function link(href, text) { return "<a href=\"" + esc(href) + "\" target=\"_blank\" rel=\"noopener\">" + text + "</a>"; }
  function day(s) { return s.split(",")[0]; }            // "Sun 18 Apr, 1:05 AM" -> "Sun 18 Apr"
  function time(s) { return s.split(", ")[1]; }          // "Sun 18 Apr, 1:05 AM" -> "1:05 AM"
  function longDay(s) { var p = day(s).split(" "); return DAYS[p[0]] + " " + p[1] + " " + ({ Apr: "April" }[p[2]] || p[2]); }
  function pair(a, b) { return a === b ? usd(a) + " for either ticket" : usd(a) + " for the four, " + usd(b) + " for the two"; }
  function num(s) { return +day(s).split(" ")[1]; }      // "Sat 24 Apr, 1:05 AM" -> 24
  function word(n) { return ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] || String(n); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* The four's booked tickets (flightPlan.booked): the paths whose ticket for the four is the booked one, the note
     on its card, and the warning when the path picked has another ticket for the four. */
  function bookedPaths() {
    var ids = Object.keys(F.paths).filter(function (k) { return F.paths[k].four === B.ticket; });
    return ids.length > 1 ? "paths " + ids.slice(0, -1).join(", ") + " and " + ids[ids.length - 1] : "path " + ids.join("");
  }
  function bookedNote() {
    var f = B.fares.map(function (x) {
      return word(x.n) + (x.n > 1 ? " seats" : "") + " in " + x.brand + " at " + usd(x.price) + (x.n > 1 ? ", each with " : ", with ") +
        word(x.bags) + " free checked bag" + (x.bags > 1 ? "s" : "");
    });
    return "<p class=\"fp-alt\"><b>Booked on " + esc(B.on) + "</b> on " + esc(B.via) + ", on " + word(B.bookings) + " bookings: " + f.join(", and ") +
      ". On Saver a second bag costs " + usd(B.bag2) + " each way. Seats can be picked free until 48 hours before each flight, except in fare class T, " +
      "where they cost about " + usd(B.seatsT) + " a person for the four flights, or are free at check-in.</p>";
  }
  /* The two's booked tickets (flightPlan.bookedTwo): the note on their card, and the warning when the path picked has
     another ticket for the two. Until the New York total is known (bookedTwo.nyc), the note gives Korean Air's price
     for that ticket on the day it was booked (the ticket's nyc). */
  function bookedNoteTwo(t) {
    return "<p class=\"fp-alt\"><b>Booked on " + esc(B2.on) + "</b>, on " + word(B2.bookings) + " bookings, one from O&rsquo;Hare and one from JFK, both in " +
      esc(B2.brand) + " with " + word(B2.bags) + " free checked bag" + (B2.bags > 1 ? "s" : "") + ": " + usd(B2.chi) + " from Chicago" +
      (B2.nyc ? " and " + usd(B2.nyc) + " from New York" : "; from New York, Korean Air&rsquo;s price for it that day was " + usd(t.nyc)) +
      ". On Saver a second bag costs " + usd(B ? B.bag2 : 200) + " each way. Seats on the flights home (fare class Q) can be picked free until 48 hours before each flight; " +
      "on the flights out (class T) they cost extra, or are free at check-in.</p>";
  }
  function notBookedTwo() {
    var ids = Object.keys(F.paths).filter(function (k) { return F.paths[k].two === B2.ticket; });
    return " <span class=\"chip warn\">Not what is booked</span> The two&rsquo;s tickets, booked on " + esc(B2.on) + ", fly home from " +
      city(F.tickets[B2.ticket].from) + ", the ticket for path " + ids.join(", ") + ".";
  }
  function notBooked() {
    var t = F.tickets[B.ticket];
    return " <span class=\"chip warn\">Not what is booked</span> The four&rsquo;s tickets, booked on " + esc(B.on) + ", fly into " + city(t.into) +
      " and home from " + city(t.from) + ", the ticket for " + bookedPaths() + ".";
  }

  /* For the two's ticket home from Shanghai (paths A and B), from TRIP.twoHome: the plan of four more nights after
     the four leave (twoHome.nights), on the same flight home sooner, with New York on it too so the two leave together.
     The two's flights on the Flights page has the rest. On path D the two fly home from Chengdu instead (toCd). */
  function twoMore(t, id) {
    var H = T.twoHome, h = t.home[0], p = F.paths[id];
    if (H && H.plan && p && t.from === "cd") return toCd(H);
    if (!H || !H.sh.homes || t.from !== "sh" || !p) return "";
    var four = F.tickets[p.four], d4 = num(four.home[0].leave), n = H.nights || 4, land = d4 + n, L = H.links, out = "";
    var S0 = H.sh.homes.filter(function (o) { return num(o.chi.land) === land; })[0];
    if (S0 && num(S0.chi.land) < num(h.land)) {
      var d = S0.chi.price - h.price;
      out += "<p class=\"fp-alt\"><b>" + cap(word(n)) + " more nights instead of " + word(num(h.land) - d4) + ":</b> after the four leave, home on " + longDay(S0.chi.land) +
        " on the same " + time(S0.chi.leave) + " flight, " + (d ? usd(Math.abs(d)) + (d > 0 ? " more" : " less") + " (" + usd(S0.chi.price) + ")" : "for the same " + usd(h.price)) +
        ", and New York takes it too, landing at JFK at " + time(S0.nyc.land) + " (" + usd(S0.nyc.price) + "), so the two go to the airport together and part in Seoul. " +
        link(L[S0.chi.link], "Live search") + " &middot; <a href=\"#flights-two\">other times and days</a></p>";
    }
    return out;
  }

  /* The two's ticket home from Chengdu (path D, twoHome.plan): the flight there, a ticket of its own, at midday on
     Monday 19 April after one more night in Shanghai (the final plan of 13 December 2026; plan.ways, flights in
     twoHome.ctu.hops). With more than one way, the first is our pick and the others follow it. */
  function toCd(H) {
    var C = H.ctu, L = H.links, out = "", many = H.plan.ways.length > 1;
    H.plan.ways.forEach(function (w, i) {
      var go = C.hops.filter(function (o) { return num(o.leave) === w.day; })[0];
      if (!go) return;
      out += "<p class=\"fp-alt\"><b>" + (i ? "Or on " + DAYS[day(go.leave).split(" ")[0]] : many ? "Getting there, our pick" : "Getting there") + ":</b> " + go.air + " " + go.no + " from " + port(go.from) +
        " at " + time(go.leave) + " on " + longDay(go.leave) + ", landing at " + port(go.to) + " at " + time(go.land) + " (" +
        (go.booked ? "booked on " + esc(go.booked.on) + " on the " + esc(go.booked.fare) + " fare, " + money(go.booked.paid) + " for both" : usd(go.price)) +
        ", a ticket of its own; a checked bag " + (go.bag ? "included" : "costs extra") + "), " + esc(w.short) + ". " + link(L[go.link], "Live search") + "</p>";
    });
    return out + "<p class=\"fp-alt\"><a href=\"#flights-two\">" + (many ? "Both days, with the other flights" : "The other flights that day") + "</a> &middot; <a href=\"#tc-days\">the days in Chengdu</a></p>";
  }

  function route(t) {
    return t.into === t.from ? "Round trip to " + city(t.into) : "Into " + city(t.into) + ", home from " + city(t.from);
  }
  function leg(label, leave, from, land, to, via) {
    return "<div class=\"fp-leg\"><span class=\"fp-lab\">" + label + "</span><div><b>" + esc(leave) + "</b> " + from +
      " <span class=\"fp-arr\" aria-hidden=\"true\">&rarr;</span> <b>" + esc(land) + "</b> " + to +
      "<span class=\"fp-via\">" + via + "</span></div></div>";
  }

  /* One group's ticket: the flight out, the flight home we propose, and any other flight home on the same ticket;
     extra is more paragraphs (the two's other days home, or their flights to Chengdu); out: they check out at noon on the day of a
     late flight home and keep no room for its evening (dayOut in T.cost.nights). */
  function card(who, key, extra, out) {
    var t = F.tickets[key], o = F.out[t.into], h = t.home[0], bk = who === "four" ? B && B.ticket === key : B2 && B2.ticket === key;
    var other = t.home.slice(1).map(function (x) {
      return (x.price === h.price ? "At the same price: " : "For " + usd(x.price) + ": ") + "the " + time(x.leave) + " flight on " +
        DAYS[day(x.leave).split(" ")[0]] + ", with " + x.seoul + " overnight in Seoul, landing " + longDay(x.land) + " at " + time(x.land) + ".";
    }).join(" ");
    return "<article class=\"panel fp-card\">" +
      "<header class=\"fp-head\"><div><div class=\"fp-who\">" + window.TripIcon("plane", "fp-ic") + WHO[who] +
      " <span class=\"chip\">home " + esc(longDay(h.land)) + "</span>" + (bk ? " <span class=\"chip ok\">Booked</span>" : "") + "</div>" +
      "<div class=\"fp-route\">" + route(t) + "</div></div>" +
      "<div class=\"fp-price\"><b>" + usd(h.price) + "</b><span>economy, round trip</span></div></header>" +
      "<div class=\"fp-legs\">" +
      leg("Out", o.leave, "O&rsquo;Hare", o.land, AIR[t.into].en + zh(AIR[t.into].zh), "Korean Air, " + o.seoul + " change in Seoul") +
      leg("Home", h.leave, AIR[t.from].en + zh(AIR[t.from].zh), h.land, "O&rsquo;Hare", "Korean Air, " + h.seoul + " change in Seoul") +
      "</div>" +
      "<p class=\"fp-tip\"><b>" + time(h.leave) + " is late on " + h.night + " night.</b> " + (out ?
        "Check out at 12:00 on " + h.night + " and leave the bags at the hotel desk for the day; collect them and leave for the airport by about " + (t.leaveBy || "10 PM") +
        (t.far ? ", as " + t.far : "") + ". No room is booked for " + h.night + " night." :
        "Leave the hotel by about " + (t.leaveBy || "10 PM") + (t.far ? ", as " + t.far : "") + ", and keep " + h.night +
        " night&rsquo;s room so there is somewhere to rest until then.") + "</p>" +
      (bk ? (who === "four" ? bookedNote() : bookedNoteTwo(t)) : "") + (other ? "<p class=\"fp-alt\">" + other + "</p>" : "") + (extra || "") +
      "<p class=\"fp-links\">" + link(F.links[key].url, "Live search on Google Flights") + " <span aria-hidden=\"true\">&middot;</span> " +
      link("https://www.koreanair.com/", "Korean Air") + "</p>" +
      "</article>";
  }

  /* The table of ways to more legroom, for the path's two tickets. */
  function legroom(p, four, two) {
    var g = F.legroom, longUsd = g.long + g.longKrw / g.krwPerUsd, allUsd = longUsd + g.short + g.shortKrw / g.krwPerUsd;
    var po = F.out[four.into].premium, L4 = F.links[p.four], L2 = F.links[p.two];
    var both = function (a, b, what) { return b ? pair(a, b) : usd(a) + " for the four; the two&rsquo;s " + what + " not priced"; };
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
      "<td class=\"num\" data-label=\"" + extra + "\">" + usd(four.premium - four.home[0].price) + " more<span class=\"fp-sub\">" + both(four.premium, two.premium, "ticket") + "</span></td>" +
      cell(what, "A separate cabin with bigger seats on the long flights" + (po.mixed ? "; the short Taipei&ndash;Beijing flight is economy" : "") + ". " +
        "Leaves O&rsquo;Hare at " + time(po.leave) + " on " + longDay(po.leave) + ", so late on " + po.night + " night, and lands at " + time(po.land) +
        " on Saturday, about " + po.earlier + " hours before the others. Times home were not checked. " +
        link(L4.premium, "Search, the four") + (L2.premium ? " &middot; " + link(L2.premium, "the two") : "")) + "</tr>" +
      "<tr><td class=\"tbl-title\"><b>Premium economy</b><span class=\"fp-sub\">from New York</span></td>" +
      "<td class=\"num\" data-label=\"" + extra + "\">" + usd(four.premiumNyc.price - four.nyc) + " more<span class=\"fp-sub\">" +
        both(four.premiumNyc.price, two.premiumNyc && two.premiumNyc.price, "ticket") + "</span></td>" +
      cell(what, (!two.premiumNyc ? "The four: " + esc(four.premiumNyc.how) + ". " :
          four.premiumNyc.how === two.premiumNyc.how ? "Both tickets: " + esc(four.premiumNyc.how) + ". " :
          "The four: " + esc(four.premiumNyc.how) + ". The two: " + esc(two.premiumNyc.how) + ". ") +
        "The cheapest with no more than one stop and no long wait. Times home were not checked. " +
        link(L4.premiumNyc, "Search, the four") + (L2.premiumNyc ? " &middot; " + link(L2.premiumNyc, "the two") : "")) + "</tr>";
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
    var isB = B && B.ticket === p.four, isB2 = B2 && B2.ticket === p.two,
      named = "<b>path " + esc(id) + "</b>" + (name ? " (" + esc(name) + ")" : "") + ", picked on the <a href=\"#decide\">Start page</a>";
    lede.innerHTML = (isB ? "For " + named + ": the four&rsquo;s tickets, booked on " + esc(B.on) +
        (isB2 ? ", and the two&rsquo;s, booked on " + esc(B2.on) + "." : ", and the ticket we would book for the two.") :
        "The tickets we would book for " + named + "." + (B ? notBooked() : "")) + (B2 && !isB2 ? notBookedTwo() : "") +
      (isB && isB2 ? " Prices are for one adult, taxes included; what each booking cost is under its ticket. The flights home leave after midnight, " :
        " Prices are for one adult, taxes included, as Google Flights showed them on " +
        esc(F.checked) + (two.checked ? " (the two&rsquo;s on " + esc(two.checked) + ")" : "") +
        ". They change daily, so each link opens the live search. The flights home we propose leave after midnight, ") +
      "so the last evening in China is the night before the date on the ticket. " + (two.from === "cd" ?
        "The two go home by way of Chengdu" + zh("成都") + "; their flights are set out under " :
        "The two&rsquo;s other ways home, with the four or by way of Vietnam, are under ") +
      "<a href=\"#flights-two\">The two&rsquo;s flights</a>." +
      (T.flightOptions ? " Other airlines and days, priced on " + esc(T.flightOptions.checked) + ", are under <a href=\"#ready-compare\">Compare flights</a> below." : "") +
      (s.dates && s.dates !== "apr" ? " <span class=\"chip warn\">Mid-April fares</span> The dates picked on the Start page were not checked." : "");
    var nt = T.cost && T.cost.nights[id];
    cards.innerHTML = card("four", p.four, "", nt && nt.short.dayOut) + card("two", p.two, twoMore(two, id), nt && nt.long.dayOut);
    var K2 = isB && isB2 && T.twoHome && T.twoHome.ctu ? T.twoHome.ctu.homes[0] : null;     // the two's flights home from Chengdu, as booked
    nyc.innerHTML = K2 ? "<b>From New York:</b> one of the two is booked from JFK on the 1:20 PM Friday flight, which joins the group&rsquo;s flight in Seoul and lands with them, " +
        "and home on the " + time(K2.nyc.leave) + " flight from Chengdu" + zh("成都") + " to JFK, landing at " + time(K2.nyc.land) + " on " + longDay(K2.nyc.land) + ". " +
        (B2.nyc ? "That ticket cost " + usd(B2.nyc) + "." : "Korean Air&rsquo;s price for it on " + esc(B2.on) + " was " + usd(two.nyc) + ".") + " " +
        link(F.links[p.two].nyc, "Live search") :
      "<b>From New York:</b> the same Korean Air tickets from JFK started at " + usd(four.nyc) + " for the four and " +
      usd(two.nyc) + " for the two. Take the 1:20 PM Friday flight: it joins the group&rsquo;s flight in Seoul and lands with them. " +
      (two.from === "cd" ? "The four&rsquo;s times home were not checked from New York, so their price with the 1 AM flight may be a little higher; the two&rsquo;s " +
        usd(two.nyc) + " is with the " + time(two.home[0].leave) + " flight from Chengdu. " :
        "Times home were not checked from New York, so the price with the 1 AM flight may be a little higher. ") +
      esc(F.nycHome) + " " + link(F.links[p.four].nyc, "Search, the four") + " &middot; " + link(F.links[p.two].nyc, "the two");
    root.querySelector(".fp-legroom tbody").innerHTML = legroom(p, four, two);
  }

  window.TripFlights = { render: render };
  document.addEventListener("trip:path", render);
  document.addEventListener("change", function (e) { if (e.target && e.target.name === "pick-dates") render(); });
  render();
})();

/* Compare flights on the Flights page (#ready-compare): every flight out we priced with its flights home, ranked by
   price, with filters for the route, the day out and the day home. Drawn from TRIP.flightOptions in data.js. The
   route follows the four's ticket on the path picked on the Start page (A: Beijing and back; B and D: into Beijing,
   home from Shanghai; C: Shanghai and back) until a reader picks one here; picking another path sets it again. */
(function () {
  "use strict";
  var T = window.TRIP, O = T && T.flightOptions, root = document.getElementById("ready-compare");
  if (!O || !root) return;
  var BJ = "Beijing" + zh("北京"), SH = "Shanghai" + zh("上海");
  var PEK = "<span class=\"xl-no\">Beijing Capital</span>" + zh("首都机场"), PVG = "<span class=\"xl-no\">Shanghai Pudong</span>" + zh("浦东机场");
  var ROUTE = {              // in the order of the chips: the route the group would like first
    bjsh: { chip: "Into " + BJ + ", home from " + SH, desc: "into " + BJ + " and home from " + SH, paths: "paths B and D",
            land: "All land at " + PEK + " and fly home from " + PVG + "." },
    bj: { chip: BJ + " round trip", desc: "to " + BJ + " and back", paths: "path A", land: "All land at " + PEK + "." },
    sh: { chip: SH + " round trip", desc: "to " + SH + " and back", paths: "path C", land: "All land at " + PVG + "." } };
  var DAYS = { Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };
  var EVE = { Sun: "Saturday", Mon: "Sunday", Tue: "Monday", Wed: "Tuesday", Thu: "Wednesday", Fri: "Thursday", Sat: "Friday" };
  var LEAVE = [["Fri", "Friday 9 April"], ["Thu", "Thursday 8 April"], ["any", "Either"]];
  var HOME = [["any", "Sunday or Monday"], ["Sun", "Sunday 18"], ["Mon", "Monday 19"]];
  var pick = { route: null, leave: "Fri", home: "any" };     // route null: follow the path picked on the Start page

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function prose(s) { return String(s).replace(/'/g, "&rsquo;"); }   // data.js prose: typographic apostrophes
  function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function zh(s) { return " <span class=\"zh\" lang=\"zh-Hans\">" + s + "</span>"; }
  function wday(s) { return s.split(" ")[0]; }                                  // "Fri 9 Apr, 8:05 PM" -> "Fri"
  function time(s) { return s.split(", ")[1]; }                                 // -> "8:05 PM"
  function mins(s) { var h = /(\d+) h/.exec(s), m = /(\d+) min/.exec(s); return (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0); }
  function lateNight(s) { return /^(12|1|2):\d\d AM$/.test(time(s)); }          // leaves after midnight: the night before
  function night(s) { return lateNight(s) ? "Late " + EVE[wday(s)] + " night; " : ""; }
  function and(list) { return list.length < 2 ? list.join("") : list.slice(0, -1).join(", ") + " and " + list[list.length - 1]; }
  function path() { var s = (window.TripPicks && window.TripPicks.get()) || {}; return s.path || "D"; }
  function routeOf(p) {      // the four's ticket on that path: bj or sh for a round trip, bjsh into Beijing and home from Shanghai
    var F = T.flightPlan, t = F && F.paths[p] && F.tickets[F.paths[p].four];
    var r = t ? (t.into === t.from ? t.into : t.into + t.from) : (p === "C" ? "sh" : "bj");
    return ROUTE[r] ? r : "bj";
  }
  function route() { return pick.route || routeOf(path()); }

  function group(label, key, opts, cur) {
    return "<div class=\"fc-group\" role=\"group\" aria-label=\"" + label + "\"><span class=\"fc-lab\">" + label + "</span>" +
      opts.map(function (o) {
        return "<button type=\"button\" class=\"pl-chip\" data-fc=\"" + key + "\" data-v=\"" + o[0] + "\" aria-pressed=\"" + (o[0] === cur) + "\"><span>" + o[1] + "</span></button>";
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
        "<span class=\"small\">" + night(o.out.leave) + esc(o.out.wait) + "</span>") +
      td("Flight home", "fc-leg", "<span class=\"fc-when\"><b>" + wday(h.leave) + " " + time(h.leave) + "</b>" + arr +
        (wday(h.land) !== wday(h.leave) ? wday(h.land) + " " : "") + time(h.land) + "</span>" +
        "<span class=\"small\">" + night(h.leave) + esc(h.wait) + "</span>" +
        (h.warn ? "<span class=\"chip warn\">" + esc(h.warn) + "</span>" : "")) +
      td("Days there", "fc-days", "<b>" + o.days + "</b><span class=\"small\">" + o.first + " to " + o.last +
        (o.plus ? ", plus " + esc(o.plus) : "") + "</span>") +
      td("Time off work", "fc-off", o.off.length ? esc(and(o.off)) : "None") +
      td("Price", "fc-price", "<b>" + usd(o.price) + "</b><span class=\"small\">" +
        (i === 0 ? "per person" : o.price === top ? "same price" : "+" + usd(o.price - top)) + "</span>" +
        "<a class=\"fc-live\" href=\"" + esc(O.links[o.link]) + "\" target=\"_blank\" rel=\"noopener\">Live price</a>") +
      "</tr>";
  }

  function notes(r, p) {
    var n = [], F = T.flightPlan, mine = routeOf(p);
    if (mine !== r) n.push("You picked path " + esc(p) + " on the Start page, where the four fly " + ROUTE[mine].desc + ". These tickets are for " + ROUTE[r].paths + ".");
    if (r === "bjsh") n.push("Out on a Friday, Korean Air costs the same this way as a round trip to either city, so ending in Shanghai adds nothing to the fare. Turkish costs more this way than to Beijing and back.");
    n.push("The two who stay longer fly out with the group" + (T.twoHome && T.twoHome.plan ? " and go home by way of Chengdu; their flights" : ". Their ways home") +
      " are under <a href=\"#flights-two\">The two&rsquo;s flights</a>.");
    n.push(r === "sh" ? "ANA lands at 12:45 AM: book the first hotel from the night before, so there is a room to go to." :
      "Turkish lands at 5:40 AM: book the first hotel from the night before, so the room is ready.");
    n.push("<b>From New York:</b> " + prose(O.nyc[r]) + " New York on a Thursday was not checked.");
    if (pick.leave !== "Fri" && r !== "bjsh") n.push("Korean Air on a Thursday was not priced with its flights home, so it is not listed.");
    n.push(r === "bjsh" ? "The first week of April (out on 1 or 2 April) was not priced for this ticket; it lands in the Qingming" + zh("清明") + " holiday, 3 to 5 April, which is best avoided." :
      "Leaving in the first week (1 or 2 April) costs about the same, but lands in the Qingming" + zh("清明") + " holiday, 3 to 5 April, which is best avoided.");
    if (F) n.push("Extra legroom was priced on Korean Air only, under <a href=\"#ready-flights\">Proposed flights</a>. That section still shows Korean Air at the " + esc(F.checked) + " prices until the group picks a flight here.");
    return n;
  }

  function render(focus) {
    var p = path(), r = route();
    root.querySelector(".fc-lede").innerHTML = "Every flight we priced on " + esc(O.checked) + " for the second week of April with changes of under 7 hours, " +
      "each with its flights home. " + ROUTE[r].land + " The route follows the path picked on the <a href=\"#decide\">Start page</a>: on path " + esc(p) +
      " the four fly " + ROUTE[routeOf(p)].desc + ".";
    root.querySelector(".fc-filters").innerHTML = group("Route", "route", Object.keys(ROUTE).map(function (k) { return [k, ROUTE[k].chip]; }), r) +
      group("Leave", "leave", LEAVE, pick.leave) + group("Home", "home", HOME, pick.home);
    var list = O.options.filter(function (o) {
      return o.city === r && (pick.leave === "any" || wday(o.out.leave) === pick.leave) && (pick.home === "any" || wday(o.home.land) === pick.home);
    }).sort(function (a, b) {
      return a.price - b.price || (mins(a.out.wait) + mins(a.home.wait)) - (mins(b.out.wait) + mins(b.home.wait)) || b.days - a.days;
    });
    root.querySelector(".fc-tbl tbody").innerHTML = list.length ? list.map(function (o, i) { return row(o, i, list[0].price); }).join("") :
      "<tr><td colspan=\"6\">None of the flights we priced fits these days.</td></tr>";
    var li = function (s) { return "<li>" + s + "</li>"; };
    root.querySelector(".fc-out ul").innerHTML = O.leftOut[r].map(function (s) { return li(prose(s)); }).join("");
    root.querySelector(".fc-notes ul").innerHTML = notes(r, p).map(li).join("");
    if (focus) { var b = root.querySelector("[data-fc=\"" + focus[0] + "\"][data-v=\"" + focus[1] + "\"]"); if (b) b.focus(); }
  }

  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-fc]");
    if (!b) return;
    pick[b.getAttribute("data-fc")] = b.getAttribute("data-v");
    render([b.getAttribute("data-fc"), b.getAttribute("data-v")]);
  });
  document.addEventListener("trip:path", function () { pick.route = null; render(); });
  render();
})();

/* Flight schedule on the Flights page (#flights-schedule): the tickets proposed for the path picked on the Start
   page, flight by flight in local time: the six's flight out (and the New York flight that meets it in Seoul), the
   four's flight home, and the two's: to Chengdu (flights.hop: our pick first, then the other day) and home from there
   when their ticket is home from Chengdu (path D), otherwise only what Proposed flights assumes. Drawn from
   TRIP.flightPlan (tickets, paths, legs, flights, airports). */
(function () {
  "use strict";
  var T = window.TRIP, F = T && T.flightPlan, root = document.getElementById("flights-schedule");
  if (!F || !F.legs || !root) return;
  var CITY = { bj: { en: "Beijing", zh: "北京" }, sh: { en: "Shanghai", zh: "上海" }, cd: { en: "Chengdu", zh: "成都" } };
  var DAYS = { Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };
  var WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function prose(s) { return esc(s).replace(/'/g, "&rsquo;"); }
  function zh(s) { return " <span class=\"zh\" lang=\"zh-Hans\">" + s + "</span>"; }
  function mins(s) { var h = /(\d+) h/.exec(s), m = /(\d+) min/.exec(s); return (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0); }
  function dur(n) { var h = Math.floor(n / 60), m = n % 60; return (h ? h + " h" : "") + (h && m ? " " : "") + (m ? m + " min" : ""); }
  function clock(t) { var m = /^(\d+):(\d\d) (AM|PM)$/.exec(t); return ((+m[1] % 12) + (m[3] === "PM" ? 12 : 0)) * 60 + +m[2]; }
  function day(s) { return s.split(",")[0]; }                       // "Sun 18 Apr, 1:05 AM" -> "Sun 18 Apr"
  function time(s) { return s.split(", ")[1]; }                     // -> "1:05 AM"
  function next(d) { var p = d.split(" "); return WD[(WD.indexOf(p[0]) + 1) % 7] + " " + (+p[1] + 1) + " " + p[2]; }
  function longDay(d) { var p = d.split(" "); return DAYS[p[0]] + " " + p[1] + " " + ({ Apr: "April" }[p[2]] || p[2]); }
  function city(k) { return CITY[k].en + zh(CITY[k].zh); }
  function place(code) { var a = F.airports[code]; return "<span class=\"xl-no\">" + prose(a[0]) + "</span>" + (a[1] ? zh(a[1]) : "") + " <span class=\"fs-code xl-no\">" + code + "</span>"; }
  function icon(name, cls) { return window.TripIcon ? window.TripIcon(name, cls) : ""; }
  /* The warning when the path picked has another ticket for the four than the one booked (flightPlan.booked). */
  function notBooked(B) {
    var t = F.tickets[B.ticket], ids = Object.keys(F.paths).filter(function (k) { return F.paths[k].four === B.ticket; });
    return "<span class=\"chip warn\">Not what is booked</span> The four&rsquo;s tickets, booked on " + esc(B.on) + ", fly into " + city(t.into) +
      " and home from " + city(t.from) + ", the ticket for " +
      (ids.length > 1 ? "paths " + ids.slice(0, -1).join(", ") + " and " + ids[ids.length - 1] : "path " + ids.join("")) + ". ";
  }

  function li(cls, timeHtml, rail, what) {
    return "<li class=\"" + cls + "\"><span class=\"fs-time\">" + timeHtml + "</span><span class=\"fs-rail\" aria-hidden=\"true\">" + rail +
      "</span><span class=\"fs-what\">" + what + "</span></li>";
  }
  function stop(cls, t, d, code, note) {
    return li("fs-stop " + cls, "<b>" + t + "</b>" + (d ? "<span>" + d + "</span>" : ""), "", place(code) + (note ? "<span class=\"fs-note\">" + note + "</span>" : ""));
  }
  function flight(L) {
    return li("fs-fly", "", icon("plane", "fs-plane"), "<b>" + L.no + "</b> <span class=\"xl-no\">" + (L.air || "Korean Air") + "</span>" +
      (L.plane ? " &middot; " + L.plane : "") + " &middot; " + L.time + (L.legroom ? " &middot; legroom " + L.legroom + " in" : "") +
      (L.late ? " <span class=\"chip warn\">Often 30+ min late</span>" : ""));
  }
  function wait(n, where) { return li("fs-wait", "", "", dur(n) + " in " + where + " to change planes"); }

  /* One journey from its first flight's day: a stop at each airport, the flights between, the wait in Seoul. The day
     is shown where the journey starts, where it moves to the next day, and where it ends. */
  function journey(codes, d, startNote, endNote) {
    var html = "", shown = "";
    codes.forEach(function (k, i) {
      var L = F.legs[k], last = i === codes.length - 1;
      html += stop(i ? "fs-mid" : "fs-start", L.leave, d !== shown ? d : "", L.from, i ? "" : startNote);
      shown = d;
      html += flight(L);
      if (L.next) d = next(d);
      html += stop(last ? "fs-end" : "fs-mid", L.land, last || d !== shown ? d : "", L.to, last ? endNote : "");
      shown = d;
      if (!last) html += wait(clock(F.legs[codes[i + 1]].leave) - clock(L.land), "Seoul");
    });
    return "<ol class=\"fs-line\">" + html + "</ol>";
  }
  function total(codes) {
    var n = 0;
    codes.forEach(function (k, i) {
      n += mins(F.legs[k].time);
      if (i) n += clock(F.legs[k].leave) - clock(F.legs[codes[i - 1]].land);
    });
    return n;
  }
  function card(who, chip, route, codes, d, startNote, endNote, foot, booked) {
    return "<article class=\"panel fs-card\"><header class=\"fs-head\"><div><div class=\"fs-who\">" + icon("plane", "fs-ic") + who +
      " <span class=\"chip\">" + chip + "</span>" + (booked ? " <span class=\"chip ok\">" + booked + "</span>" : "") + "</div><div class=\"fs-route\">" + route + "</div></div>" +
      "<div class=\"fs-total\"><b>" + dur(total(codes)) + "</b>in all</div></header>" +
      journey(codes, d, startNote, endNote) + (foot || "") + "</article>";
  }

  function render() {
    var s = (window.TripPicks && window.TripPicks.get()) || {};
    var id = s.path || "D", p = F.paths[id];
    var lede = root.querySelector(".fs-lede"), cards = root.querySelector(".fs-cards"), more = root.querySelector(".fs-more");
    if (!p) {
      lede.innerHTML = "No flights are proposed for path " + esc(id) + ". Pick one of paths A to D on the <a href=\"#decide\">Start page</a> to see them.";
      cards.innerHTML = more.innerHTML = "";
      return;
    }
    var four = F.tickets[p.four], two = F.tickets[p.two], h = four.home[0], h2 = two.home[0], o = F.out[four.into];
    var B = F.booked, homeB = B && B.ticket === p.four, outB = B && F.tickets[B.ticket].into === four.into, B2 = F.bookedTwo, twoB = B2 && B2.ticket === p.two;
    var outCodes = F.flights.out[four.into], homeCodes = F.flights.home[four.from], into = F.legs[outCodes[outCodes.length - 1]];
    var nyc = F.legs[F.flights.nyc], meet = clock(F.legs[outCodes[1]].leave) - clock(nyc.land);
    var hops = two.from === "cd" ? (F.flights.hop || []).map(function (k) { return F.legs[k]; }).filter(Boolean) : [];     // to Chengdu: our pick, then the other day
    var seen = two.checked ? two.checked.replace(/ \d{4}$/, "") : "";
    lede.innerHTML = "For <b>path " + esc(id) + "</b>, picked on the <a href=\"#decide\">Start page</a>: all six fly out together on " +
      longDay(day(o.leave)) + " and land in " + city(four.into) + " on " + DAYS[day(o.land).split(" ")[0]] + " night, and the four fly home from " +
      city(four.from) + " late on " + h.night + " night (" + time(h.leave) + " on " + longDay(day(h.leave)) + "). " +
      (hops.length ? "The two fly to " + city("cd") + " at midday on " + longDay(hops[0].day) + (hops[1] ? " (or on " + longDay(hops[1].day) + ")" : "") +
        " and home from there late on " + h2.night + " night (" + time(h2.leave) + " on " + longDay(day(h2.leave)) + "). " : "") +
      (homeB ? (twoB ? "The four&rsquo;s flights are booked (" + esc(B.on) + "), and so are the two&rsquo;s Korean Air tickets (" + esc(B2.on) + ")" +
        (hops.length ? (hops[0].booked ? " and their flight to Chengdu (" + esc(hops[0].booked) + ")" : "; their flight to Chengdu is not booked yet") : "") + ". " :
        "The four&rsquo;s flights are booked; the two&rsquo;s are not yet. ") : B ? notBooked(B) : "") +
      "Times are local: in April, Seoul is 14 hours ahead of Chicago, and " + (hops.length ? "Beijing, Shanghai and Chengdu are" : "Beijing and Shanghai are") + " 13. " +
      "Flight details as Google Flights showed them on 7 December 2026" + (hops.length && seen ? " (the two&rsquo;s on " + esc(seen) + ")" : "") +
      "; airlines can change times before April." +
      (s.dates && s.dates !== "apr" ? " <span class=\"chip warn\">Mid-April flights</span> The dates picked on the Start page were not checked." : "");
    var foot = "<p class=\"fs-nyc\"><b>From New York:</b> " + nyc.no + " leaves JFK at " + nyc.leave + " on " + DAYS[day(o.leave).split(" ")[0]] +
      " (<span class=\"xl-no\">Korean Air</span>, " + nyc.plane + ", " + nyc.time + ", legroom " + nyc.legroom + " in) and lands in Seoul at " + nyc.land +
      " on " + DAYS[day(o.land).split(" ")[0]] + ", " + dur(meet) + " before " + F.legs[outCodes[1]].no + ". Google marks it often 30+ minutes late" +
      (F.flights.nycAlt && F.flights.nycAlt[four.into] ? ", so the change is tight. <span class=\"xl-no\">" + prose(F.flights.nycAlt[four.into]) + "</span>" : ".") + "</p>";
    var homeOk = F.legs[homeCodes[0]].leave === time(h.leave);
    cards.innerHTML =
      card("All six fly out", esc(day(o.leave)), "Chicago O&rsquo;Hare to " + city(four.into) + ", one change in Seoul", outCodes, day(o.leave),
        "", DAYS[day(o.land).split(" ")[0]] + " night: the first night is in " + CITY[four.into].en, foot, outB ? (twoB ? "Booked for all six" : "Booked for the four") : "") +
      (homeOk ? card("The four fly home", esc(day(h.leave)), city(four.from) + " to Chicago O&rsquo;Hare, one change in Seoul", homeCodes, day(h.leave),
        "Late on " + h.night + " night: the last evening ends at the airport", DAYS[day(h.land).split(" ")[0]] + " morning, local time", "",
        homeB ? "Booked" : "") : "");
    var twoHome = F.flights.home[two.from];
    var good = function (wide) {
      return "<div class=\"note fs-notes" + (wide ? " fs-wide" : "") + "\"><strong>Good to know</strong><ul class=\"r-list\">" +
        "<li>On the way home the wait in Seoul is early in the morning, from " + F.legs[homeCodes[0]].land + " to " + F.legs[homeCodes[1]].leave + " for the four" +
        (hops.length && twoHome ? " and from " + F.legs[twoHome[0]].land + " to " + F.legs[twoHome[1]].leave + " for the two" : "") + ".</li>" +
        "<li>The long flights have above-average legroom (33 in); the short ones to and from China have 30 or 31 in. Extra-legroom seats are priced under <a href=\"#ready-flights\">Proposed flights</a>.</li>" +
        "</ul></div>";
    };
    if (hops.length && twoHome) {
      var ny = F.legs[F.flights.nycHome], seoul = ny && clock(ny.leave) - clock(F.legs[twoHome[0]].land), H1 = hops[0], H2 = hops[1];
      var footNy = ny ? "<p class=\"fs-nyc\"><b>To New York:</b> the one flying to New York waits " + dur(seoul) + " in Seoul and takes " + ny.no + " at " + ny.leave +
        " (<span class=\"xl-no\">Korean Air</span>, " + ny.plane + ", " + ny.time + "), landing at JFK at " + ny.land + ".</p>" : "";
      var footMon = H2 ? "<p class=\"fs-nyc\"><b>Or on " + longDay(H2.day) + ",</b> after one more night in Shanghai: " + H2.no + " (<span class=\"xl-no\">" + prose(H2.air) +
        "</span>, " + H2.time + ") leaves " + place(H2.from) + " at " + H2.leave + " and lands at " + place(H2.to) + " at " + H2.land + ".</p>" : "";
      more.innerHTML =
        card("The two fly to Chengdu", esc(H1.day), "<span class=\"xl-no\">" + prose(F.airports[H1.from][0]) + "</span> to Chengdu, nonstop, a ticket of its own",
          [F.flights.hop[0]], H1.day, "", "", footMon, H1.booked ? "Booked" : "") +
        card("The two fly home", esc(day(h2.leave)), "Chengdu to Chicago O&rsquo;Hare, one change in Seoul", twoHome, day(h2.leave),
          "Late on " + h2.night + " night: the last evening ends at the airport", DAYS[day(h2.land).split(" ")[0]] + " morning, local time", footNy, twoB ? "Booked" : "") +
        good(true);
      return;
    }
    more.innerHTML = "<div class=\"panel fs-two\"><div class=\"fs-who\">" + icon("plane", "fs-ic") + "The two fly home later <span class=\"chip\">not picked yet</span></div>" +
      "<p>For now <a href=\"#ready-flights\">Proposed flights</a> assumes " + time(h2.leave) + " on " + longDay(day(h2.leave)) + " (late on " + h2.night +
      " night) from " + city(two.from) + ", " + h2.seoul + " in Seoul, at O&rsquo;Hare at " + time(h2.land) + ". One of the two flies home to Chicago and one to New York; " +
      (two.from === "sh" ? "other ways home (with the four, after two weeks, or by way of Vietnam) are compared" : "the other ways home were priced only for the paths that end in Shanghai, A, B and D,") +
      " under <a href=\"#flights-two\">The two&rsquo;s flights</a>.</p></div>" + good(false);
  }

  document.addEventListener("trip:path", render);
  document.addEventListener("change", function (e) { if (e.target && e.target.name === "pick-dates") render(); });
  render();
})();

/* The two's flights on the Flights page (#flights-two): of the two who stay longer, one flies home to Chicago and
   one to New York. Since 12 December 2026 their plan is Chengdu (twoHome.plan, path D; it replaced Chongqing, the
   plan of 10 December): since the final plan of 13 December, the flight there at midday on Monday 19 April after one
   more night in Shanghai (plan.ways, with the flights in twoHome.ctu.hops; until then midday on the Sunday was our
   pick), and home on Korean Air only, late on the Friday night, keeping the Chengdu room that night
   (twoHome.ctu.homes), with the ways home priced before the decision folded away below. On the other paths, as
   before: the plan of 8 December, after the four leave the two stay four more nights (twoHome.nights), then go to
   the airport together and take the same Korean Air flight to Seoul, where they part. Three ways home, cheapest first
   for the two together: with the four (on the four's ticket for the path picked on the Start page), four more nights
   in Shanghai, or four nights in Vietnam. Each card gives the flights for the day four nights after the four's
   flight home (Thursday on path A, Friday on path B), then other times that day and other days, in the same rows.
   Drawn from TRIP.twoHome, with the four's flights from TRIP.flightPlan. Priced for the two ending the trip in
   Shanghai: path B, and path A for ways 1 and 2 only, as there the two are in Beijing when the four leave; path C
   ends in Beijing and was not priced. */
(function () {
  "use strict";
  var T = window.TRIP, H = T && T.twoHome, F = T && T.flightPlan, root = document.getElementById("flights-two");
  if (!H || !F || !root || !H.sh.homes) return;
  var AIR = { bj: "Beijing Capital" + zh("首都机场"), sh: "Shanghai Pudong" + zh("浦东机场"), hq: "Hongqiao Airport" + zh("虹桥机场") };
  var DAYS = { Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };
  var ORD = "O&rsquo;Hare", JFK = "JFK";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function prose(s) { return esc(s).replace(/'/g, "&rsquo;"); }
  function zhb(s) { return prose(s).replace(/\{([^}]+)\}/g, function (m, z) { return zh(z); }); }      // data.js prose with Chinese in braces
  function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function money(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }   // $417.20
  function zh(s) { return " <span class=\"zh\" lang=\"zh-Hans\">" + s + "</span>"; }
  function link(href, text) { return "<a href=\"" + esc(href) + "\" target=\"_blank\" rel=\"noopener\">" + text + "</a>"; }
  function port(code) { var a = F.airports[code]; return a[0] + (a[1] ? zh(a[1]) : ""); }      // "TFU" -> Chengdu Tianfu 天府机场
  function day(s) { return s.split(",")[0]; }                  // "Sat 24 Apr, 1:05 AM" -> "Sat 24 Apr"
  function time(s) { return s.split(", ")[1]; }                // -> "1:05 AM"
  function num(s) { return +day(s).split(" ")[1]; }            // -> 24
  function longDay(s) { var p = day(s).split(" "); return DAYS[p[0]] + " " + p[1] + " " + ({ Apr: "April" }[p[2]] || p[2]); }
  function icon(name, cls) { return window.TripIcon ? window.TripIcon(name, cls) : ""; }
  function span(a, b) { return a === b ? usd(a) : usd(Math.min(a, b)) + " to " + usd(Math.max(a, b)); }
  function word(n) { return ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] || String(n); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function wday(d) { return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][new Date(2027, 3, d).getDay()]; }
  function aprDay(d) { return wday(d) + " " + d + " April"; }

  /* One flight row: who, the price, then leave and land with the airports, and how. */
  function leg(who, price, leave, from, land, to, via, cls) {
    return "<div class=\"ft-leg" + (cls ? " " + cls : "") + "\"><div class=\"ft-top\"><span class=\"fp-lab\">" + who + "</span>" +
      "<b class=\"ft-price\">" + usd(price) + "</b></div>" +
      "<div><b>" + esc(leave) + "</b> " + from + " <span class=\"fp-arr\" aria-hidden=\"true\">&rarr;</span> <b>" + esc(land) + "</b> " + to +
      "<span class=\"fp-via\">" + via + "</span></div></div>";
  }
  /* A heading across both columns, over the rows that follow. */
  function sub(text) { return "<div class=\"ft-sub\">" + text + "</div>"; }
  function late(f) { return f.night ? "; leaves late on " + f.night + " night" : ""; }
  function via(f, extra) { return "Korean Air, " + f.seoul + " change in Seoul" + late(f) + (extra ? "; " + extra : ""); }
  function viaNyc(f, extra) { return "Korean Air, the same flight as far as Seoul, then " + f.seoul + " there" + late(f) + (extra ? "; " + extra : ""); }
  /* Both on one flight to Seoul: Chicago on the left, New York on the right. */
  function pair(o, from, extra) {
    return leg("To Chicago", o.chi.price, o.chi.leave, from, o.chi.land, ORD, via(o.chi, extra)) +
      leg("To New York", o.nyc.price, o.nyc.leave, from, o.nyc.land, JFK, viaNyc(o.nyc, extra));
  }
  /* Other times the same day, each for one of the two, Chicago's on the left and New York's on the right. */
  function others(list, from) {
    var c = list.filter(function (x) { return x.who === "chi"; }), n = list.filter(function (x) { return x.who === "nyc"; }), out = "";
    var one = function (x) {
      var chi = x.who === "chi";
      return leg((chi ? "To Chicago, " : "To New York, ") + x.what, x.price, x.leave, from, x.land, chi ? ORD : JFK,
        x.how || ("Korean Air, " + x.seoul + " change in Seoul" + late(x) + (x.note ? "; " + x.note : "")));
    };
    for (var i = 0; i < Math.max(c.length, n.length); i++)
      out += (c[i] ? one(c[i]) : "<div class=\"ft-leg ft-gap\" aria-hidden=\"true\"></div>") + (n[i] ? one(n[i]) : "");
    return out;
  }
  /* The flight there, for both, across both columns; its other flights that day side by side. */
  function hopLeg(label, h, from, to, extra) {
    return leg(label, h.price, h.leave, AIR[h.port] || from, h.land, to, h.air + ", nonstop, " + h.time + (extra ? "; " + extra : ""), "ft-all");
  }
  function hopOthers(label, h, from, to) {
    return (h.other || []).map(function (x) {
      return leg(label + ", " + x.what, x.price, x.leave, AIR[x.port] || from, x.land, to, x.air + ", nonstop, " + x.time + (x.note ? "; " + x.note : ""));
    }).join("");
  }
  /* A flight to Chengdu (twoHome.ctu.hops), with its airports by code and its flight number. */
  function hopRow(label, h, cls) {
    return leg(label, h.price, h.leave, port(h.from), h.land, port(h.to), prose(h.air) + (h.no ? " " + h.no : "") + ", nonstop, " + h.time +
      (h.bag === true ? "; a checked bag included" : h.bag === false ? "; a checked bag costs extra" : "") + (h.note ? "; " + zhb(h.note) : ""), cls);
  }
  /* The other days home within range nights of the card's day, each with both on one flight; what adds to the heading. */
  function otherDays(list, main, from, range, extra, what) {
    var m = num(main.chi.land);
    return list.filter(function (o) { var d = num(o.chi.land) - m; return d && Math.abs(d) <= range; }).map(function (o) {
      var d = num(o.chi.land) - m, n = Math.abs(d);
      return sub((n === 1 ? "A night " : cap(word(n)) + " nights ") + (d > 0 ? "longer" : "shorter") + ": home " + longDay(o.chi.land) + (what ? what(o) : "")) +
        pair(o, from, extra);
    }).join("");
  }
  /* chips: text, or { t: text, c: "pick" } for a coloured one */
  function card(n, title, chips, route, legs, after, links) {
    return "<article class=\"panel fp-card ft-card\">" +
      "<header class=\"fp-head\"><div><div class=\"fp-who\">" + icon("plane", "fp-ic") + (n ? n + ". " : "") + title +
      chips.map(function (c) { return "<span class=\"chip" + (c.c ? " " + c.c : "") + "\">" + (c.t || c) + "</span>"; }).join("") + "</div>" +
      "<div class=\"fp-route\">" + route + "</div></div></header>" +
      "<div class=\"ft-legs\">" + legs + "</div>" +
      after.filter(Boolean).map(function (s) { return "<p class=\"fp-alt\">" + s + "</p>"; }).join("") +
      "<p class=\"fp-links\">Live price: " + links.join(" <span aria-hidden=\"true\">&middot;</span> ") + "</p></article>";
  }

  function render() {
    var s = (window.TripPicks && window.TripPicks.get()) || {};
    var id = s.path || "D", p = F.paths[id];
    var lede = root.querySelector(".ft-lede"), cards = root.querySelector(".ft-cards"), notes = root.querySelector(".ft-notes");
    var two = p && F.tickets[p.two], planOnly = !!(H.plan && H.ctu && two && two.from === "cd");
    if (!p || (two.from !== "sh" && !planOnly)) {
      lede.innerHTML = !p ? "No flights are proposed for path " + esc(id) + ". Pick one of paths A to D on the <a href=\"#decide\">Start page</a> to see them." :
        "On path " + esc(id) + " the two end the trip in Beijing" + zh("北京") + ", and these ways home were priced from Shanghai" + zh("上海") +
        ", for paths A, B and D. Their ticket home from Beijing is under <a href=\"#ready-flights\">Proposed flights</a>; pick path A, B or D on the " +
        "<a href=\"#decide\">Start page</a> to see the ways home.";
      cards.innerHTML = "";
      notes.hidden = true;
      return;
    }
    notes.hidden = false;
    var t4 = F.tickets[p.four], h4 = t4.home[0], W = H.four, S = H.sh, V = H.vn, L = H.links, O = T.flightOptions;
    var N = H.nights || 4, d4 = num(h4.leave), land = d4 + N;           // the four's flight home leaves on day d4; the two land N days later
    var on = function (list) { return list.filter(function (o) { return num(o.chi.land) === land; })[0] || list[list.length - 1]; };
    var hop = function (list) { return list.filter(function (o) { return num(o.leave) === d4; })[0]; };
    var fromSh = t4.from === "sh";                                       // paths B and D; on path A the four fly home from Beijing
    var S0 = on(S.homes), V0 = on(V.homes), Vh = hop(V.hops);
    var ways = fromSh && !!Vh;                                           // Vietnam, flown to on the day of the four's flight home
    var nights = function (a, b) { return wday(a) + " to " + wday(b); };
    var cost = function (a, b) { return !a && !b ? "the same price as with the four" : "+" + span(a, b) + " each"; };
    var vnChi = V0.chi.price + (Vh ? Vh.price : 0), vnNyc = V0.nyc.price + (Vh ? Vh.price : 0);
    var shMore = S0.chi.price - W.chi, shMoreNyc = S0.nyc.price - W.nyc;

    lede.innerHTML = "Of the two who stay longer, one flies home to Chicago and one to New York. After the four fly home late on " + h4.night + " night, the two stay " +
      word(N) + " more nights, " + (ways ? "in Shanghai" + zh("上海") + " or, for one more city, in Vietnam" : "in Shanghai" + zh("上海") + ", by train from Beijing" + zh("北京")) +
      ", then go to the airport together and take the same Korean Air flight to Seoul, where they part, so both land in the morning. " +
      cap(word(2 + (ways ? 1 : 0))) + " ways home, cheapest first for the two together; each card gives that shared flight first, then other times and days. " +
      "Each price is the whole ticket for one adult in economy, taxes in: out with the group on " + longDay(F.out.bj.leave) + " and home on that flight, as Google Flights showed it on " +
      esc(H.checked) + ". Each link opens that live search with the flight out already chosen. " +
      "Against going home with the four, " + word(N) + " more nights in Shanghai " + (!shMore && !shMoreNyc ? "cost the same" : "cost " + span(shMore, shMoreNyc) + " more a person") +
      (ways ? ", and Vietnam " + span(vnChi - W.chi, vnNyc - W.nyc) + " more with the flight there, plus Vietnam&rsquo;s " + usd(V.entry.evisa) + " e-visa." :
        ". On path " + esc(id) + " the two are in Beijing when the four leave, so Vietnam would start with a flight from Beijing, which we have not priced.") +
      (H.plan && H.ctu ? " On path D, our suggestion, the two fly on to Chengdu" + zh(H.ctu.zh) + " instead: pick it on the <a href=\"#decide\">Start page</a> to see that plan." : "");

    /* 1. Home with the four: the four's flight to Chicago; New York joins it as far as Seoul (from Pudong). */
    var n4 = W.nycSh, chiLink = O && O.links[W.chiLink[p.four]], nycLink = L[W.nycLink[p.four]] || F.links[p.four].nyc;
    var nycLeg = fromSh ?
      leg("To New York", W.nyc, h4.leave, AIR.sh, day(h4.leave) + ", " + n4.land, JFK, "Korean Air with the four as far as Seoul, " + n4.seoul + " change there") :
      "<div class=\"ft-leg\"><div class=\"ft-top\"><span class=\"fp-lab\">To New York</span><b class=\"ft-price\">" + usd(W.nyc) + "</b></div>" +
        "<div>The same Korean Air ticket from JFK, as priced on " + esc(F.checked) + ". " + prose(W.nycBj) + " The times with the four&rsquo;s " + time(h4.leave) +
        " flight were not checked from New York.</div></div>";
    var c1 = card(planOnly ? 0 : 1, "Home with the four", ["home " + longDay(h4.land)], "On the four&rsquo;s flights from " + AIR[t4.from] + ", late on " + h4.night + " night",
      leg("To Chicago", W.chi, h4.leave, AIR[t4.from], h4.land, ORD, "Korean Air with the four, " + h4.seoul + " change in Seoul") + nycLeg,
      fromSh ? ["To New York, Korean Air&rsquo;s " + n4.alt.leave + " flight on " + DAYS[day(h4.leave).split(" ")[0]] + " costs the same: " + n4.alt.seoul +
        " in Seoul, JFK at " + n4.alt.land + "."] : [],
      [link(chiLink || F.links[p.four].url, "to Chicago"), link(nycLink, "to New York")]);

    /* 2. Four more nights in Shanghai, home from Pudong; on path A, by train from Beijing the day after the four leave. */
    var c2 = card(planOnly ? 0 : 2, cap(word(N)) + " more nights " + (fromSh ? "in Shanghai, home from there" : "and home from Shanghai"),
      ["home " + longDay(S0.chi.land), cost(shMore, shMoreNyc)],
      (fromSh ? cap(word(N)) + " more nights in Shanghai" + zh("上海") + ", " + nights(d4, land - 1) + ", after the four leave" :
        "The train to Shanghai" + zh("上海") + " on " + aprDay(d4) + ", after the four leave from Beijing, then " + word(N) + " nights there, " + nights(d4, land - 1)) +
        "; home late on " + S0.chi.night + " night, both on the same Korean Air flight via Seoul",
      pair(S0, AIR.sh) + (S0.other ? sub("Other times, landing " + longDay(S0.chi.land)) + others(S0.other, AIR.sh) : "") +
        otherDays(S.homes, S0, AIR.sh, 2, "", function (o) { return o.tag ? ", " + o.tag : ""; }),
      S.alt.map(prose).concat(planOnly ? [] : ["The two&rsquo;s ticket under <a href=\"#ready-flights\">Proposed flights</a> is this Korean Air ticket home on " +
        longDay(S.homes[S.homes.length - 1].chi.land) + ", the two weeks the budget still counts."]),
      [link(L[S0.chi.link], "to Chicago"), link(L[S0.nyc.link], "to New York")]);

    /* 3. Four nights in Vietnam: a nonstop from Pudong on the day of the four's flight home, then home from Ho Chi Minh City. */
    var c3 = ways ? card(planOnly ? 0 : 3, cap(word(N)) + " nights in Vietnam, home from " + V.city,
      ["home " + longDay(V0.chi.land), cost(vnChi - W.chi, vnNyc - W.nyc)],
      "Flying there on " + aprDay(d4) + ", after the four leave, then " + word(N) + " nights in " + V.city + ", " + nights(d4, land - 1) +
        "; home late on " + DAYS[V0.chi.leave.slice(0, 3)] + " night, both on the same Korean Air flight via Seoul",
      hopLeg("Both, to Vietnam", Vh, AIR.sh, V.city + " (Tan Son Nhat)", "a ticket of its own") + pair(V0, V.city, "one ticket") +
        (V0.other ? sub("Other times, landing " + longDay(V0.chi.land)) + others(V0.other, V.city) : "") +
        (Vh.other ? sub("Other flights to Vietnam on " + longDay(Vh.leave)) + hopOthers("To Vietnam", Vh, AIR.sh, V.city) : "") +
        otherDays(V.homes, V0, V.city, 1, "one ticket", function (o) { return ", " + word(num(o.chi.land) - d4) + " nights in " + V.city; }),
      ["<b>In all, with the flight to Vietnam:</b> " + usd(vnChi) + " to Chicago and " + usd(vnNyc) + " to New York, plus a " + usd(V.entry.evisa) +
        " e-visa each (under Good to know).", V0.note ? prose(V0.note) : "", Vh.also ? "Other nonstops there that " + wday(d4) + ": " + prose(Vh.also) + "." : ""],
      [link(L[V0.chi.link], "to Chicago"), link(L[V0.nyc.link], "to New York"), link(L[Vh.link], "Shanghai to " + V.city)]) : "";

    cards.innerHTML = c1 + c2 + c3;

    var hn = V.hanoi, E = V.entry, li = function (x) { return "<li>" + x + "</li>"; };
    var vSat = V.homes[V.homes.length - 1], vTue = V.hops[V.hops.length - 1];     // Hanoi was priced home on Saturday, flying there on Tuesday
    var hanoi = "<b>Hanoi instead of " + V.city + ",</b> priced for home on " + longDay(vSat.chi.land) + " with the flight there on " + longDay(vTue.leave) + ": " +
        usd(hn.chi + hn.hop) + " to Chicago and " + usd(hn.nyc + hn.hop) + " to New York in all, " +
        usd(hn.chi + hn.hop - vSat.chi.price - vTue.price) + " and " + usd(hn.nyc + hn.hop - vSat.nyc.price - vTue.price) + " more than " + V.city + " those days. " + prose(hn.note) + " " +
        link(L["pvg-han"], "Shanghai to Hanoi") + " &middot; " + link(L["han-chi"], "to Chicago") + " &middot; " + link(L["han-nyc"], "to New York");
    var entry = "<b>Entering Vietnam:</b> a US passport needs a visa. Each of the two applies online for an e-visa, " + usd(E.evisa) + " for one entry, on the official site, " +
        link(E.portal, "evisa.gov.vn") + " (other sites charge more). It takes " + E.wait + " and can be applied for up to a year ahead; the passport needs six months left after arrival. " +
        "Within the three days before landing at Tan Son Nhat, each also fills in a free pre-arrival form at " + link(E.form, "prearrival.immigration.gov.vn") +
        ", which the " + link(E.embassy, "US Embassy") + " says is required there.";
    var n = [];
    if (ways) n.push(hanoi,
      "<b>Visas:</b> on tourist visas, our suggestion under Visa or visa-free transit on the <a href=\"#decide\">Start page</a>, the two can leave China any day. Visa-free transit would fit only the Vietnam way home, " +
        "since the two arrive from Seoul and leave for Vietnam: they would have to leave by 11:59 PM on " + longDay(V.transit) + " (240 hours from the midnight after landing) " +
        "on a nonstop flight, as a flight to Vietnam through Seoul does not count. That saves the visa fee, about $140 each, but airlines have refused boarding when the onward flight was a separate ticket.",
      entry);
    var cmp = O && O.options.some(function (o) { return o.link === W.chiLink[p.four] && o.price === W.chi; });   // Compare flights lists this ticket at this price
    if (h4.price !== W.chi) n.push("Home with the four is at its " + esc(W.checked || H.checked) + " price" + (cmp ? ", as under <a href=\"#ready-compare\">Compare flights</a>" : "") + "; " +
      "<a href=\"#ready-flights\">Proposed flights</a> still shows the four&rsquo;s ticket at " + usd(h4.price) + ", its " + esc(F.checked) + " price.");
    n.push("Not priced: " + (ways ? "" : "flights from Beijing to Vietnam, and ") + "home from Shanghai on Sunday 25 April.");
    notes.querySelector("ul").innerHTML = n.map(li).join("");
    if (!planOnly) return;

    /* The plan (twoHome.plan): Chengdu, flown to at midday on Monday 19 April (plan.ways, each with its flight in
       ctu.hops by day; one way since the final plan of 13 December, "settled", with the old wording kept for more than
       one), and home on Korean Air's flight to Seoul late on the Friday night (ctu.homes[0]); the ways home priced
       before the decision folded away, with the notes on Vietnam. */
    var P = H.plan, C = H.ctu, K = C.homes[0], from = C.from || "TFU", B2 = F.bookedTwo, bk2 = B2 && B2.ticket === p.two;
    var vers = P.ways.map(function (w) { return { w: w, go: C.hops.filter(function (o) { return num(o.leave) === w.day; })[0] }; })
      .filter(function (v) { return v.go; });
    var settled = P.decided && vers.length === 1;
    var gb = settled && vers[0].go.booked;      // the flight to Chengdu as booked (ctu.hops[].booked), 14 December 2026
    lede.innerHTML = (settled ?
      "<b>Settled on " + esc(P.decided) + ": the two end the trip in Chengdu" + zh(C.zh) + ".</b> They fly there at midday on " +
        longDay(vers[0].go.leave) + ", " + prose(vers[0].w.short) + ", for " + word(vers[0].w.nights) + " nights. They keep the room on " + K.chi.night +
        " night and go to the airport late that night for Korean Air&rsquo;s " :
      "<b>On this plan the two end the trip in Chengdu" + zh(C.zh) + ".</b> After the last days in Shanghai" + zh("上海") + " with the four, they fly there at midday on " +
        vers.map(function (v, i) {
          return (i ? " or on " : "") + longDay(v.go.leave) + " (" + word(v.w.nights) + " nights in Chengdu" + (v.w.pick ? ", our pick" : ", " + prose(v.w.short)) + ")";
        }).join("") + ". " +
        "Either way they go to the airport on " + K.chi.night + " night for Korean Air&rsquo;s ") + time(K.chi.leave) + " flight to Seoul, where one flies on to Chicago and one to New York; " +
      "both land on " + DAYS[K.chi.land.split(" ")[0]] + " morning. " + (bk2 ?
        "The tickets from the US (out with the group on " + longDay(F.out.bj.leave) + ", home from Chengdu) were booked on " + esc(B2.on) + ": " + usd(B2.chi) + " from Chicago" +
          (B2.nyc ? " and " + usd(B2.nyc) + " from New York" : "; from New York, Korean Air&rsquo;s price for it that day was " + usd(K.nyc.price)) +
          (gb ? ". The flight to Chengdu, a ticket of its own, was booked on " + esc(gb.on) + " on " + prose(gb.via) + ": " + money(gb.paid) + " for both, " +
            money(gb.each) + " each and a " + money(gb.fee) + " payment fee; the other flights that day are priced for one adult, taxes in, as shown on " + esc(P.checked) + "." :
            ". The flight to Chengdu is a ticket of its own and is not booked yet; its prices are for one adult, taxes in, as shown on " + esc(P.checked) + ".") :
        "Korean Air is the only airline priced for the flight home. Prices are for one adult in economy, taxes in, as shown on " +
          esc(P.checked) + ". The ticket from the US (out with the group on " + longDay(F.out.bj.leave) + ", home from Chengdu) is " + usd(K.chi.price) + " from Chicago and " +
          usd(K.nyc.price) + " from New York; the flight to Chengdu is a ticket of its own.") +
      " Their days there are planned on the <a href=\"#twocities\">Chengdu tab</a>.";

    var goCards = vers.map(function (v, i) {
      var g = v.go, more = g.other || [];
      return card(0, (i ? "Or fly on " : "Fly to Chengdu on ") + longDay(g.leave), (v.w.pick ? [{ t: settled ? "the plan" : "our pick", c: "pick" }] : [])
        .concat(g.booked ? [{ t: "Booked", c: "ok" }] : [], [word(v.w.nights) + " nights in Chengdu"]),
        prose(g.air) + " from " + port(g.from) + "; a ticket of its own",
        hopRow("Both, to Chengdu", g, "ft-all") + (more.length ? sub("Other flights that day") + more.map(function (x) { return hopRow("To Chengdu, " + x.what, x); }).join("") : ""),
        [v.w.why ? zhb(v.w.why) : "",
          "<b>In all, with the flight home:</b> " + usd(K.chi.price + g.price) + " from Chicago and " + usd(K.nyc.price + g.price) + " from New York" +
            (g.bag ? ", checked bags included." : ", plus a checked bag on the flight there.")],
        [link(L[g.link], "Shanghai to Chengdu on " + DAYS[day(g.leave).split(" ")[0]])]);
    }).join("");
    var home = card(0, "Home from Chengdu on " + K.chi.night + " night", [{ t: "Korean Air", c: "pick" }].concat(bk2 ? [{ t: "Booked", c: "ok" }] : [], ["home " + longDay(K.chi.land)]),
      "Korean Air from " + port(from) + " at " + time(K.chi.leave) + ", both on the same flight to Seoul",
      pair(K, port(from), "one ticket"),
      (C.last ? ["<b>The last day:</b> " + zhb(C.last)] : []).concat((C.alt || []).map(zhb)),
      [link(L[K.chi.link], "to Chicago"), link(L[K.nyc.link], "to New York")]);
    cards.innerHTML = goCards + home + "<details class=\"ft-other\"><summary>Other ways home we priced before the decision</summary><div>" +
      c1 + c2 + c3 + (ways ? "<ul class=\"r-list\"><li>" + hanoi + "</li><li>" + entry + "</li></ul>" : "") + "</div></details>";
    notes.querySelector("ul").innerHTML = (C.notes || []).map(function (x) { return "<b>" + prose(x.b) + ":</b> " + zhb(x.t); }).concat([
      "<b>Visas:</b> the two need tourist visas, our suggestion for all six under Visa or visa-free transit on the <a href=\"#decide\">Start page</a>: " +
        "from landing on 10 April to the flight on " + longDay(K.chi.leave) + " is longer than the 10 days visa-free transit allows.",
      bk2 ? "<b>Booking:</b> the US tickets were booked on " + esc(B2.on) + ", one multi-city ticket each on Korean Air&rsquo;s flights (out to Beijing" + zh("北京") +
          " with the group, home from Chengdu)" + (gb ? ", and the flight to Chengdu on " + esc(gb.on) + ", a ticket of its own, on " + prose(gb.via) + " (" + esc(gb.fare) + ")." :
          ". The flight to Chengdu is still to buy, as a ticket of its own; check its price again first.") :
        "<b>Booking:</b> buy the US ticket as one multi-city ticket on Korean Air&rsquo;s flights (out to Beijing" + zh("北京") + " with the group, home from Chengdu), " +
        "and the flight to Chengdu as a ticket of its own" + (settled ? "" : " once the two pick the day") + ". Check each price again first."]).map(li).join("");
  }

  document.addEventListener("trip:path", render);
  render();
})();
