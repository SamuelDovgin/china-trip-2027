/* Cost model for the trip hub. Pure functions over window.TRIP.cost and a set of decision picks.
   Used by both index.html and one-pager.html so the two can never disagree.

   Traveler types: "short" = the four who leave first, "long" = the two who stay two weeks.
   The one traveler who flies from New York is one of the two (the organizer, 10 December 2026).
   Cities: bj = Beijing, sh = Shanghai, cq = Chongqing, hk = Hong Kong. A path's nights per city are in T.cost.nights;
   the order of the cities comes from the path's legs in T.paths.
   Every figure is US dollars per person unless it says "group". */
(function () {
  "use strict";
  var T = window.TRIP;

  function defaults() {
    var s = {};
    T.decisions.forEach(function (d) {
      var rec = d.options.filter(function (o) { return o.rec; })[0] || d.options[0];
      s[d.id] = rec.id;
    });
    return s;
  }

  function clean(state) {
    var s = defaults();
    Object.keys(state || {}).forEach(function (k) {
      var d = T.decisions.filter(function (x) { return x.id === k; })[0];
      if (d && d.options.some(function (o) { return o.id === state[k]; })) s[k] = state[k];
    });
    return s;
  }

  var CITY = { bj: "Beijing", sh: "Shanghai", cq: "Chongqing", hk: "Hong Kong" };
  function nights(n) { return { bj: n.bj || 0, sh: n.sh || 0, cq: n.cq || 0, hk: n.hk || 0 }; }

  /* Which ticket a traveler needs: a round trip to Beijing, Shanghai or Hong Kong, into Beijing and home
     from Shanghai (openjaw), into Beijing and home from Chongqing (openjawCq: the two on path D), or into Hong
     Kong and home from Beijing (hkbj). */
  function routeKey(n) {
    n = nights(n);
    if (n.hk > 0) return n.bj > 0 ? "hkbj" : "hongkong";
    if (n.cq > 0) return "openjawCq";
    return n.bj > 0 && n.sh > 0 ? "openjaw" : (n.bj > 0 ? "beijing" : "shanghai");
  }

  /* Visa-free transit (decision "entry", option "mixed"). On the Beijing and Shanghai paths the four qualify
     only on one-way tickets via a third country, which cost more (transitPremium). On a Hong Kong path the
     two qualify on the tickets as booked: Hong Kong counts as a separate region, so arriving from it and
     flying on to the US is a transit, provided they spend no more than 10 days on the mainland. The four
     on a Hong Kong path never enter the mainland and need no visa at all. */
  function entryFor(s, type) {
    var n = nights(T.cost.nights[s.path][type]);
    var mainland = n.bj + n.sh + n.cq > 0, hkPath = nights(T.cost.nights[s.path].short).hk > 0;
    var transit = mainland && s.entry === "mixed" && (hkPath || type === "short");
    return { mainland: mainland, transit: transit, premium: transit && !hkPath };
  }

  /* One traveler's fare from one origin: the cabin's fare for the route, the change for the chosen dates
     from that origin, and the extra that a routing qualifying for visa-free transit costs.
     The four's open jaw comes home on Sunday the 18th after eight days (openjawShort) or on Monday the 19th
     after nine (openjawNine), counting their hotel nights and any day out after the last one (dayOut in
     T.cost.nights); a cabin without those fares uses the two's open jaw. */
  function fare(origin, s, route, type, premium) {
    var F = T.cost.flights, f = F[origin][s.cabin], base = f[route];
    /* Premium economy and business home from Chongqing were not priced: the ticket home from Shanghai stands in. */
    if (base == null && route === "openjawCq") base = f.openjaw;
    if (route === "openjaw" && type === "short") {
      var P = T.cost.nights[s.path].short, n = nights(P), k = n.bj + n.sh + (P.dayOut || 0) > 8 ? "openjawNine" : "openjawShort";
      if (f[k] != null) base = f[k];
    }
    return base + dateAdj(origin, s, route) + (premium ? F.transitPremium[origin] : 0);
  }
  /* The change for the chosen dates. Hong Kong tickets use their own table when one is given. */
  function dateAdj(origin, s, route) {
    var F = T.cost.flights, hk = route === "hongkong" || route === "hkbj";
    var table = hk && F.dateAdjHk ? F.dateAdjHk : F.dateAdj;
    return table[origin][s.dates] || 0;
  }

  /* Guide and driver cost for one city, split between the days all six share and the days only the two are there.
     fixed = set pieces (for example two guided days); perDay = a charge for every further full day in the city;
     pairShare = the share of the group price the two pay when only they are in the city. */
  function guideCity(g, shared, extra) {
    var fixed = g.fixed || 0, perDay = g.perDay || 0, pair = g.pairShare == null ? 1 : g.pairShare;
    var sharedCost = shared > 0 ? fixed + perDay * Math.max(shared - 1, 0) : 0;
    var extraCost = extra > 0 ? ((shared > 0 ? 0 : fixed) + perDay * (shared > 0 ? extra : Math.max(extra - 1, 0))) * pair : 0;
    return { shared: sharedCost, extra: extraCost };     // whole-group dollars
  }

  /* Words for the Budget page's "how it is worked out" column, built from the same numbers as the lines. */
  var ROUTE = { beijing: "round trip to Beijing", shanghai: "round trip to Shanghai", openjaw: "into Beijing, home from Shanghai",
    openjawCq: "into Beijing, home from Chongqing", hongkong: "round trip to Hong Kong", hkbj: "into Hong Kong, home from Beijing" };
  var CABIN = { economy: "economy", premium: "premium economy", business: "business" };
  var WHEN = { mar: "late March", apr: "mid-April", may: "mid-May" };
  var TIER = { value: "good value", mid: "comfortable", splurge: "splurge" };
  var TRAIN = { value: "second class", mid: "first class", splurge: "business class" };

  function person(type, s) {
    var C = T.cost;
    var P = C.nights[s.path];
    var n = nights(P[type]);
    var bj = n.bj, sh = n.sh, cq = n.cq, hk = n.hk, total_nights = bj + sh + cq + hk;
    var out = P[type].dayOut || 0;          // a last day after checking out, flying home that night: day money, no hotel night
    var both = bj > 0 && sh > 0;
    var E = entryFor(s, type);
    var lines = {};

    var how = {};
    var route = routeKey(n), F = T.cost.flights;
    var legs = ((T.paths.filter(function (x) { return x.id === s.path; })[0] || {})[type]) || [];
    /* The cities in the order they are visited, from the path's legs. */
    var KEY = { Beijing: "bj", Shanghai: "sh", Chongqing: "cq", "Hong Kong": "hk" };
    var order = legs.filter(function (l) { return !l.move && KEY[l.city] && n[KEY[l.city]] > 0; }).map(function (l) { return KEY[l.city]; });
    ["hk", "bj", "sh", "cq"].forEach(function (c) { if (n[c] > 0 && order.indexOf(c) < 0) order.push(c); });
    var shFirst = order[0] === "sh";
    lines.flights = fare("chicago", s, route, type, E.premium);
    var adj = dateAdj("chicago", s, route);
    how.flights = "From Chicago, " + CABIN[s.cabin] + ", " +
      (route === "openjaw" && shFirst ? "into Shanghai, home from Beijing (priced as the reverse ticket)" : ROUTE[route]) + ": " +
      usd(lines.flights - adj - (E.premium ? F.transitPremium.chicago : 0)) +
      (adj ? ", plus " + usd(adj) + " for " + WHEN[s.dates] : "") +
      (E.premium ? ", plus " + usd(F.transitPremium.chicago) + " for one-way tickets that qualify for visa-free transit" : "") +
      (route === "hkbj" && F.hkbjNote ? "; " + F.hkbjNote : "") +
      (route === "openjawCq" && F.chicago[s.cabin].openjawCq == null ? "; not priced home from Chongqing, so the price home from Shanghai stands in" : "") + ".";

    var share = C.rooms[s.rooms][type];                         // 0.5 = sharing a room, 1 = a room to yourself
    /* Rates in the other windows, against mid-April: Hong Kong has its own table (dateFactorHk) when given. */
    function season(c) {
      var t = c === "hk" && C.hotel.dateFactorHk ? C.hotel.dateFactorHk : C.hotel.dateFactor;
      return t[s.dates] || 1;
    }
    lines.hotels = share * order.reduce(function (sum, c) { return sum + n[c] * C.hotel[c][s.hotel] * season(c); }, 0);
    var stays = order.map(function (c, i) { return n[c] + (i ? "" : " nights") + " in " + CITY[c] + " at " + usd(C.hotel[c][s.hotel]); });
    /* "times 0.9 for late March" when every city shares a factor; otherwise name the cities whose rate changes. */
    var fs = order.map(season), differ = fs.some(function (f) { return f !== fs[0]; });
    var parts = !differ ? (fs[0] !== 1 ? [String(fs[0])] : [])
      : order.map(function (c, i) { return fs[i] !== 1 ? fs[i] + " in " + CITY[c] : ""; }).filter(Boolean);
    var seasonText = parts.length ? ", times " + parts.join(" and ") + " for " + WHEN[s.dates] : "";
    how.hotels = stays.slice(0, -2).concat(stays.slice(-2).join(" and ")).join(", ") + " a room (" + TIER[s.hotel] + "), " + (share < 1 ? "half of a shared twin room" : "a room alone") +
      seasonText + ".";

    /* Day money: Hong Kong has its own rate (dailyHk) when given; Beijing and Shanghai share one. */
    var dayHk = C.dailyHk ? C.dailyHk[s.hotel] : C.daily[s.hotel];
    lines.daily = (bj + sh + cq + out) * C.daily[s.hotel] + hk * dayHk;
    how.daily = hk ? [hk + " days in Hong Kong at " + usd(dayHk), bj + sh + cq + out ? (bj + sh + cq + out) + " on the mainland at " + usd(C.daily[s.hotel]) : ""]
      .filter(Boolean).join(" and ") + " (" + TIER[s.hotel] + ") for food, sights and getting around."
      : (total_nights + out) + " days at " + usd(C.daily[s.hotel]) + " (" + TIER[s.hotel] + ") for food, sights, the subway and taxis" +
        (out ? ", the last after checking out on the day of the flight home" : "") + ".";

    var g = C.guide[s.guide];
    var Ps = nights(P.short), Pl = nights(P.long);              // a city a path skips counts as 0 nights
    var sharedBj = Math.min(Ps.bj, Pl.bj), sharedSh = Math.min(Ps.sh, Pl.sh);
    var gb = guideCity(g.bj, sharedBj, Pl.bj - sharedBj), gs = guideCity(g.sh, sharedSh, Pl.sh - sharedSh);
    var six = T.group.short + T.group.long, groupShared = gb.shared + gs.shared, pairExtra = gb.extra + gs.extra;
    lines.guide = groupShared / six + (type === "long" ? pairExtra / T.group.long : 0);
    var gparts = [];
    if (groupShared) gparts.push(usd(groupShared) + " for the whole group, split six ways");
    if (type === "long" && pairExtra) gparts.push(usd(pairExtra) + " for days when only the two are in the city, split two ways");
    how.guide = gparts.length ? gparts.join("; ") + "." : "Nothing.";

    /* The train for anyone who visits Beijing and Shanghai, the flight from Shanghai to Chongqing (flightCq), the
       move from Hong Kong to Beijing (hkMove), and an airport run at each end. A guide with a van covers the Beijing
       and Shanghai runs, not Hong Kong's (airportRunHk). */
    var hkMove = hk && (bj || sh) && C.hkMove ? C.hkMove[s.hotel] : 0;
    var ends = [order[0], order[order.length - 1]];
    var hkEnds = ends.filter(function (c) { return c === "hk"; }).length, mainEnd = ends.filter(function (c) { return c !== "hk"; })[0];
    var runs = hkEnds * (C.airportRunHk || 0) + (g.transfersIncluded ? 0 : (2 - hkEnds) * C.airportRun);
    var runText = !hkEnds ? (g.transfersIncluded ? "airport runs come with the guide and van" : "two airport runs at " + usd(C.airportRun) + " each")
      : hkEnds === 2 ? "two airport runs in Hong Kong at " + usd(C.airportRunHk) + " each"
      : "the airport run in Hong Kong " + usd(C.airportRunHk) + " and in " + CITY[mainEnd] + " " + (g.transfersIncluded ? "with the guide and van" : usd(C.airportRun));
    var cqHop = cq ? C.flightCq || 0 : 0;
    lines.ground = (both ? C.train[s.hotel] : 0) + cqHop + hkMove + runs;
    how.ground = [both ? "Train between the cities, " + TRAIN[s.hotel] + ", " + usd(C.train[s.hotel]) : "",
      cqHop ? (C.flightCqLabel || "Flight from Shanghai to Chongqing") + ", " + usd(cqHop) : "",
      hkMove ? (C.hkMoveLabel || "Hong Kong to Beijing") + ", " + usd(hkMove) : "", runText]
      .filter(Boolean).join("; ").replace(/^./, function (c) { return c.toUpperCase(); }) + ".";

    var visa = E.mainland && !E.transit ? C.visa : 0;
    lines.entry = visa + C.insurance[type] + C.phone[type];
    how.entry = (!E.mainland ? "No visa (Hong Kong only)" : E.transit ? "No visa (visa-free transit)" : "Visa " + usd(C.visa)) +
      ", insurance " + usd(C.insurance[type]) + ", phone data " + usd(C.phone[type]) + ".";

    var total = 0;
    Object.keys(lines).forEach(function (k) { lines[k] = Math.round(lines[k]); total += lines[k]; });
    return { lines: lines, how: how, total: total, nights: total_nights, bj: bj, sh: sh, cq: cq, hk: hk,
      cities: order.map(function (c) { return [CITY[c], n[c]]; }) };
  }

  function compute(state) {
    var s = clean(state);
    var C = T.cost;
    var a = person("short", s), b = person("long", s);
    /* One of the two flies from New York: add the difference from a Chicago fare on the same route and dates. */
    var key = routeKey(C.nights[s.path].long), premium = entryFor(s, "long").premium;
    var nycFare = fare("nyc", s, key, "long", premium), chiFare = fare("chicago", s, key, "long", premium);
    var nyc = Math.round(nycFare - chiFare);
    var nycHow = "One of the two flies from New York: " + usd(nycFare) + " instead of " + usd(chiFare) + " from Chicago.";
    var group = {};
    Object.keys(a.lines).forEach(function (k) { group[k] = T.group.short * a.lines[k] + T.group.long * b.lines[k]; });
    var total = T.group.short * a.total + T.group.long * b.total + nyc;
    return { state: s, short: a, long: b, group: group, nycDelta: nyc, nycHow: nycHow, total: total };
  }

  function usd(n) {
    var v = Math.round(n);
    return (v < 0 ? "−$" : "$") + Math.abs(v).toLocaleString("en-US");
  }
  /* Round to a sensible planning figure: nearest $50 under 5k, nearest $100 above. */
  function approx(n) {
    var step = Math.abs(n) < 5000 ? 50 : 100;
    return usd(Math.round(n / step) * step);
  }

  /* "8 nights in Beijing" or "7 Hong Kong, 7 Beijing": where one traveler type sleeps, in order. */
  function where(p) {
    return p.cities.length === 1 ? p.nights + " nights in " + p.cities[0][0]
      : p.nights + " nights (" + p.cities.map(function (c) { return c[1] + " " + c[0]; }).join(", ") + ")";
  }

  window.TripModel = { defaults: defaults, clean: clean, compute: compute, usd: usd, approx: approx, where: where, CITY: CITY,
    LINES: [["flights", "Flights"], ["hotels", "Hotels"], ["daily", "Food, tickets, getting around"],
            ["guide", "Guide and driver"], ["ground", "Train, flight and airport transfers"], ["entry", "Visa, insurance, phone"]] };
})();
