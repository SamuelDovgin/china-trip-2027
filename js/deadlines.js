/* The Deadlines tab: TRIP.deadlines (js/data.js) drawn as a short list by month, each line with the time left,
   counted from today on the reader's own clock, and the next deadline on top. Needs js/icons.js and
   css/deadlines.css. Dates and wording live in data.js; this file only draws them. */
(function () {
  "use strict";
  var D = window.TRIP && window.TRIP.deadlines;
  var top = document.querySelector("[data-dl-top]"), list = document.querySelector("[data-dl-list]");
  if (!D || !top || !list) return;
  var icon = window.TripIcon || function () { return ""; };
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WHO = { each: "Each of us", all: "All six", two: "The two" };
  var DAY = 864e5;

  function at(iso) { var p = iso.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function today() { var n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); }
  function dateText(t, long) {
    var d = new Date(t);
    return long ? DAYS[d.getUTCDay()] + " " + d.getUTCDate() + " " + MON[d.getUTCMonth()]
      : DOW[d.getUTCDay()] + " " + d.getUTCDate() + " " + MON[d.getUTCMonth()].slice(0, 3);
  }
  /* "in 7 days", "in about 11 weeks" */
  function left(n, approx) {
    if (n < 0) return "passed";
    if (n === 0) return "today";
    if (n === 1) return "tomorrow";
    var a = approx ? "about " : "";
    return n < 21 ? "in " + a + n + " days" : "in " + a + Math.round(n / 7) + " weeks";
  }
  function big(n, approx) {
    if (n === 0) return ["Today", ""];
    if (n === 1) return ["1", "day"];
    if (n < 21) return [String(n), "days"];
    return [(approx ? "~" : "") + Math.round(n / 7), "weeks"];
  }
  function whenText(it) {
    if (!it.date) return "";
    var t = at(it.date);
    if (it.show) return it.show.toLowerCase() + " " + MON[new Date(t).getUTCMonth()];
    return (it.approx ? "about " : "") + dateText(t);
  }

  /* Order: "now" first, then by date (data.js order for the same day), "trip" last. */
  function sorted() {
    return D.items.map(function (it, i) { return { it: it, i: i }; }).sort(function (a, b) {
      function key(x) { return x.it.when === "now" ? -Infinity : x.it.when === "trip" ? Infinity : at(x.it.date); }
      return key(a) - key(b) || a.i - b.i;
    }).map(function (x) { return x.it; });
  }

  function row(it, now) {
    var t = it.date ? at(it.date) : null, n = t === null ? null : Math.round((t - now) / DAY), d = t === null ? null : new Date(t);
    var past = !it.done && n !== null && n < 0;
    var cls = "dl-row" + (it.hot ? " is-hot" : "") + (it.trip ? " is-trip" : "") + (it.done ? " is-done" : "") + (past ? " is-past" : "");
    var box = it.show ? "<b class=\"dl-word\">" + it.show + "</b>" + (d ? "<small>" + MON[d.getUTCMonth()].slice(0, 3) + "</small>" : "")
      : "<b>" + d.getUTCDate() + "</b><small>" + DOW[d.getUTCDay()] + "</small>";
    var chip = it.done ? "<span class=\"chip ok\">" + icon("check") + "Done " + it.done + "</span>"
      : "<span class=\"chip" + (it.hot ? " warn" : it.trip ? " pick" : "") + "\">" + it.tag + "</span>";
    var count = it.done || n === null ? "" : "<span class=\"dl-count\">" + left(n, it.approx) + "</span>";
    return "<li class=\"" + cls + "\"><a href=\"" + it.link + "\">" +
      "<span class=\"dl-date\">" + box + "</span>" +
      "<span class=\"dl-main\"><span class=\"dl-title\">" + it.title + "</span>" +
      (it.best ? "<span class=\"dl-best\">" + it.best + "</span>" : "") +
      "<span class=\"dl-line\">" + it.line + "</span></span>" +
      "<span class=\"dl-side\">" + chip + count + (it.who ? "<span class=\"dl-who\">" + WHO[it.who] + "</span>" : "") + "</span>" +
      "</a></li>";
  }

  function render() {
    var now = today(), items = sorted();
    var label = list.closest(".view") && list.closest(".view").querySelector("[data-dl-today]");
    if (label) label.textContent = "today is " + dateText(now, true);

    /* Next up: the first dated line still ahead, and the two after it. */
    var ahead = items.filter(function (it) { return it.date && !it.done && !it.trip && at(it.date) >= now; });
    var html = "";
    if (ahead.length) {
      var f = ahead[0], n = Math.round((at(f.date) - now) / DAY), b = big(n, f.approx);
      html += "<a class=\"dl-next" + (f.hot ? " is-hot" : "") + "\" href=\"" + f.link + "\">" +
        "<span class=\"dl-next-n\"><b>" + b[0] + "</b>" + (b[1] ? "<small>" + b[1] + "</small>" : "") + "</span>" +
        "<span class=\"dl-next-body\"><span class=\"dl-kicker\">" + icon("clock") + "Next up</span>" +
        "<strong>" + f.title + "</strong>" +
        "<span class=\"dl-next-when\">" + f.tag + " " + whenText(f) + (f.who ? " &middot; " + WHO[f.who] : "") + "</span>" +
        (ahead.length > 1 ? "<span class=\"dl-then\">Then: " + ahead.slice(1, 3).map(function (x) {
          return (x.short || x.title) + " (" + whenText(x) + ")";
        }).join(" &middot; ") + "</span>" : "") +
        "</span></a>";
    }
    var fly = D.fly ? Math.round((at(D.fly) - now) / DAY) : null;
    html += "<div class=\"dl-side-card\">" +
      (fly !== null && fly >= 0 ? "<p class=\"dl-fly\">" + icon("plane") + "<span>" + (fly === 0 ? "We fly <b>today</b>" : "We fly in <b>" + fly + " day" + (fly === 1 ? "" : "s") + "</b>") +
        "<small>" + dateText(at(D.fly), true) + "</small></span></p>" : "") +
      "<p class=\"dl-kicker\">Booked</p><ul class=\"dl-booked\">" + (D.booked || []).map(function (s) {
        return "<li>" + icon("check") + "<span>" + s + "</span></li>";
      }).join("") + "</ul></div>";
    top.innerHTML = html;

    /* The list, a block per month. */
    var groups = [], last = null;
    items.forEach(function (it) {
      var name = it.when === "now" ? "Now" : it.when === "trip" ? "In China" : (function (d) { return MON[d.getUTCMonth()] + " " + d.getUTCFullYear(); })(new Date(at(it.date)));
      if (!last || last.name !== name) groups.push(last = { name: name, rows: [] });
      last.rows.push(it);
    });
    list.innerHTML = groups.map(function (g) {
      return "<h3 class=\"dl-month\">" + g.name + "</h3><ol class=\"dl-list\">" + g.rows.map(function (it) { return row(it, now); }).join("") + "</ol>";
    }).join("");
  }

  render();
  /* A tab left open over midnight counts again when the reader comes back to it. */
  window.addEventListener("hashchange", function () { if (location.hash === "#deadlines") render(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) render(); });
})();
