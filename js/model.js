/* Cost model for the trip hub. Pure functions over window.TRIP.cost and a set of decision picks.
   Used by both index.html and one-pager.html so the two can never disagree.

   Traveler types: "short" = the four who leave first, "long" = the two who stay two weeks.
   The traveler who may fly from New York is counted as one of the four.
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

  /* Which round trip a traveler needs: into and out of Beijing, into and out of Shanghai, or one of each. */
  function routeKey(n) { return n.bj > 0 && n.sh > 0 ? "openjaw" : (n.bj > 0 ? "beijing" : "shanghai"); }

  /* One traveler's fare from one origin: the cabin's fare for the route, the change for the chosen dates
     from that origin, and the extra that a routing qualifying for visa-free transit costs.
     The four's open jaw comes home with them on the 18th, priced in economy only (openjawShort). */
  function fare(origin, s, route, type, transit) {
    var F = T.cost.flights, f = F[origin][s.cabin];
    var base = route === "openjaw" && type === "short" && f.openjawShort != null ? f.openjawShort : f[route];
    return base + (F.dateAdj[origin][s.dates] || 0) + (transit ? F.transitPremium[origin] : 0);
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
  var ROUTE = { beijing: "round trip to Beijing", shanghai: "round trip to Shanghai", openjaw: "into Beijing, home from Shanghai" };
  var CABIN = { economy: "economy", premium: "premium economy", business: "business" };
  var WHEN = { mar: "late March", apr: "mid-April", may: "mid-May" };
  var TIER = { value: "good value", mid: "comfortable", splurge: "splurge" };
  var TRAIN = { value: "second class", mid: "first class", splurge: "business class" };

  function person(type, s) {
    var C = T.cost;
    var P = C.nights[s.path];
    var n = P[type];
    var bj = n.bj, sh = n.sh, nights = bj + sh;
    var both = bj > 0 && sh > 0;
    var transit = s.entry === "mixed" && type === "short";      // the four enter visa-free; the two still need visas
    var lines = {};

    var how = {};
    var route = routeKey(n), F = T.cost.flights;
    var legs = ((T.paths.filter(function (x) { return x.id === s.path; })[0] || {})[type]) || [];
    var shFirst = legs.length > 0 && legs[0].city === "Shanghai";
    lines.flights = fare("chicago", s, route, type, transit);
    var adj = F.dateAdj.chicago[s.dates] || 0;
    how.flights = "From Chicago, " + CABIN[s.cabin] + ", " +
      (route === "openjaw" && shFirst ? "into Shanghai, home from Beijing (priced as the reverse ticket)" : ROUTE[route]) + ": " +
      usd(lines.flights - adj - (transit ? F.transitPremium.chicago : 0)) +
      (adj ? ", plus " + usd(adj) + " for " + WHEN[s.dates] : "") +
      (transit ? ", plus " + usd(F.transitPremium.chicago) + " for one-way tickets that qualify for visa-free transit" : "") + ".";

    var share = C.rooms[s.rooms][type];                         // 0.5 = sharing a room, 1 = a room to yourself
    var season = C.hotel.dateFactor[s.dates] || 1;
    lines.hotels = share * season * (bj * C.hotel.bj[s.hotel] + sh * C.hotel.sh[s.hotel]);
    var stays = [];
    if (bj) stays.push(" in Beijing at " + usd(C.hotel.bj[s.hotel]));
    if (sh) stays[shFirst ? "unshift" : "push"](" in Shanghai at " + usd(C.hotel.sh[s.hotel]));
    stays = stays.map(function (x, i) { return (x.indexOf("Beijing") > 0 ? bj : sh) + (i ? "" : " nights") + x; });
    how.hotels = stays.join(" and ") + " a room (" + TIER[s.hotel] + "), " + (share < 1 ? "half of a shared twin room" : "a room alone") +
      (season !== 1 ? ", times " + season + " for " + WHEN[s.dates] : "") + ".";

    lines.daily = nights * C.daily[s.hotel];
    how.daily = nights + " days at " + usd(C.daily[s.hotel]) + " (" + TIER[s.hotel] + ") for food, sights, the subway and taxis.";

    var g = C.guide[s.guide];
    var sharedBj = Math.min(P.short.bj, P.long.bj), sharedSh = Math.min(P.short.sh, P.long.sh);
    var gb = guideCity(g.bj, sharedBj, P.long.bj - sharedBj), gs = guideCity(g.sh, sharedSh, P.long.sh - sharedSh);
    var six = T.group.short + T.group.long, groupShared = gb.shared + gs.shared, pairExtra = gb.extra + gs.extra;
    lines.guide = groupShared / six + (type === "long" ? pairExtra / T.group.long : 0);
    var gparts = [];
    if (groupShared) gparts.push(usd(groupShared) + " for the whole group, split six ways");
    if (type === "long" && pairExtra) gparts.push(usd(pairExtra) + " for days when only the two are in the city, split two ways");
    how.guide = gparts.length ? gparts.join("; ") + "." : "Nothing.";

    /* The train for anyone who visits both cities, and an airport run each way unless the guide option already pays for them. */
    lines.ground = (both ? C.train[s.hotel] : 0) + (g.transfersIncluded ? 0 : 2 * C.airportRun);
    how.ground = [both ? "Train between the cities, " + TRAIN[s.hotel] + ", " + usd(C.train[s.hotel]) : "",
      g.transfersIncluded ? "airport runs come with the guide and van" : "two airport runs at " + usd(C.airportRun) + " each"]
      .filter(Boolean).join("; ").replace(/^./, function (c) { return c.toUpperCase(); }) + ".";

    lines.entry = (transit ? 0 : C.visa) + C.insurance[type] + C.phone[type];
    how.entry = (transit ? "No visa (visa-free transit)" : "Visa " + usd(C.visa)) + ", insurance " + usd(C.insurance[type]) +
      ", phone data " + usd(C.phone[type]) + ".";

    var total = 0;
    Object.keys(lines).forEach(function (k) { lines[k] = Math.round(lines[k]); total += lines[k]; });
    return { lines: lines, how: how, total: total, nights: nights, bj: bj, sh: sh };
  }

  function compute(state) {
    var s = clean(state);
    var C = T.cost;
    var a = person("short", s), b = person("long", s);
    /* One of the four flies from New York: add the difference from a Chicago fare on the same route and dates. */
    var key = routeKey(C.nights[s.path].short), transit = s.entry === "mixed";
    var nycFare = fare("nyc", s, key, "short", transit), chiFare = fare("chicago", s, key, "short", transit);
    var nyc = Math.round(nycFare - chiFare);
    var nycHow = "One of the four flies from New York: " + usd(nycFare) + " instead of " + usd(chiFare) + " from Chicago.";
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

  window.TripModel = { defaults: defaults, clean: clean, compute: compute, usd: usd, approx: approx,
    LINES: [["flights", "Flights"], ["hotels", "Hotels"], ["daily", "Food, tickets, getting around"],
            ["guide", "Guide and driver"], ["ground", "Train and airport transfers"], ["entry", "Visa, insurance, phone"]] };
})();
