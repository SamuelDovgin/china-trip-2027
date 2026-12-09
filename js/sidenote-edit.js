/* Side note on the Hotels tab, not part of the China trip: Edit weekends in Chicago and New York.
   Adds a small link at the foot of the Hotels tab that opens a dialog. The prices come from js/edit-weekends.js
   (window.EDIT_WEEKENDS, written by tools/edit_weekends/build.py from Chase Travel scans saved in the archive,
   topic us_edit_weekends). The link #edit-weekends opens it directly. Styles: css/sidenote-edit.css. */
(function () {
  "use strict";
  var D = window.EDIT_WEEKENDS;
  var view = document.getElementById("hotels");
  if (!D || !view || !D.weeks || !D.weeks.length) return;
  var wrap = view.querySelector(".wrap") || view;

  /* Picks written after reading the scan of 9 December 2026: hotel name and check-in date. Every number shown with
     them comes from the data, so a new scan updates the prices; reread the picks after one. */
  var PICKS = {
    chicago: [
      { hotel: "Fairmont Chicago, Millennium Park", cin: "2027-01-08", tag: "Best value",
        why: "The cheapest Edit stay in either city, and the low price holds on most weekends from January to March, so the date can follow your plans." },
      { hotel: "Chicago Athletic Association, a Hyatt Hotel", cin: "2027-02-05", tag: "Runner-up",
        why: "Close behind once its destination fee is counted, but only on a few winter weekends." },
      { hotel: "Nobu Hotel Chicago", cin: "2027-01-01", tag: "Cheapest five-star",
        why: "Five stars for far less than the other five-star hotels in Chicago, and close to this price on several winter weekends." }
    ],
    newyork: [
      { hotel: "Ace Hotel Brooklyn", cin: "2027-01-29", tag: "Best value",
        why: "The cheapest stay in the city itself, but only this weekend: most weekends it costs hundreds more." },
      { hotel: "InterContinental New York Barclay by IHG", cin: "2027-02-26", tag: "Cheapest five-star",
        why: "Five stars in Midtown, and still among the cheapest once its resort fee is counted." },
      { hotel: "Virgin Hotels New York City", cin: "2027-01-08", tag: "Steadiest price",
        why: "Five stars in Manhattan, and close to this price on several winter weekends." }
    ]
  };
  /* Short notes under a hotel's name in the tables */
  var NOTES = {
    "The Rockaway Hotel & Spa": "Rockaway Beach, Queens, about an hour from Manhattan"
  };

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var CREDIT = D.credit || 250;
  var NEAR = 25;
  var state = { city: "chicago", grid: "pay", all: false };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function day(iso) { var p = iso.split("-"); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
  function short(iso) { var x = day(iso); return x.d + " " + MONTHS[x.m]; }
  function long(iso) { var x = day(iso); return x.d + " " + LONG[x.m] + " " + x.y; }
  function stay(cin, cout) {
    var a = day(cin), b = day(cout);
    return "Fri " + a.d + (a.m === b.m ? "" : " " + MONTHS[a.m]) + " to Sun " + b.d + " " + MONTHS[b.m] + (b.y !== 2027 ? " " + b.y : "");
  }
  function usd(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function median(a) { if (!a.length) return null; var s = a.slice().sort(function (x, y) { return x - y; }); var h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; }
  function stars(n) { return n ? n + "-star" : ""; }
  var STATUS = { min_stay: "Longer stay required", sold_out: "Sold out", rate_unavailable: "Rate unavailable", no_price: "No price" };
  function loyalty(e) { return (e || "").split(/\s*&\s*/).filter(function (x) { return x && !/select hotel credit/i.test(x); }).join(", "); }

  /* The fee the hotel charges at the property for the two nights (Chase's prepaid total leaves it out). A fee with a
     season (Nobu Chicago: 1 August to 1 December) counts only when the check-in falls inside it. */
  function feeFor(h, cin) {
    var x = day(cin), k = (x.m + 1) * 100 + x.d, n = 0;
    (h.fees || []).forEach(function (f) {
      var s = f.season;
      if (s) {
        var a = s[0] * 100 + s[1], b = s[2] * 100 + s[3];
        if (a <= b ? (k < a || k > b) : (k < a && k > b)) return;
      }
      n += f.night;
    });
    return 2 * n;
  }
  function feeName(h) { return (h.fees && h.fees[0] && h.fees[0].name) || "hotel fee"; }
  function pay(h, cin) { var p = h.prices[cin]; return Array.isArray(p) && p[0] ? p[0] - CREDIT + feeFor(h, cin) : null; }

  var weeksBy = {}, coutOf = {};
  D.weeks.forEach(function (w) { (weeksBy[w.city] = weeksBy[w.city] || []).push(w.cin); coutOf[w.city + w.cin] = w.cout; });

  function cityHotels(city) {
    return D.hotels.filter(function (h) { return h.city === city; }).map(function (h) {
      var priced = [];
      Object.keys(h.prices).forEach(function (cin) {
        var p = h.prices[cin];
        if (Array.isArray(p) && p[0]) priced.push({ cin: cin, total: p[0], nightly: p[1], save: p[2], fee: feeFor(h, cin), pay: pay(h, cin) });
      });
      priced.sort(function (a, b) { return a.pay - b.pay || (a.cin < b.cin ? -1 : 1); });
      var best = priced[0] || null;
      return {
        h: h, priced: priced, best: best,
        med: median(priced.map(function (p) { return p.pay; })),
        near: best ? priced.filter(function (p) { return p !== best && p.pay - best.pay <= NEAR; }) : []
      };
    }).sort(function (a, b) { return (a.best ? a.best.pay : 1e9) - (b.best ? b.best.pay : 1e9) || (a.h.name < b.h.name ? -1 : 1); });
  }

  function feeLine(h, fee) {
    if (fee) return "plus " + usd(fee) + " " + feeName(h) + " at the hotel";
    if (h.fees && h.fees.length) return "and its " + feeName(h) + " does not apply that weekend";
    return h.detailed ? "no hotel fee listed" : "hotel fees not checked";
  }
  function feeCell(h, fee) {
    if (fee) return usd(fee) + '<span class="small">' + esc(feeName(h)) + "</span>";
    if (h.fees && h.fees.length) return 'None<span class="small">' + esc(feeName(h)) + " out of season</span>";
    return h.detailed ? "None listed" : "Not checked";
  }
  function nearList(r, max) {
    var list = r.near.slice().sort(function (a, b) { return a.cin < b.cin ? -1 : 1; });
    return list.slice(0, max).map(function (p) { return short(p.cin); }).join(", ") + (list.length > max ? " and " + (list.length - max) + " more" : "");
  }

  function picksHtml(city, rows) {
    var list = PICKS[city] || [];
    if (!list.length) return "";
    return '<div class="ew-picks">' + list.map(function (pk) {
      var r = rows.filter(function (x) { return x.h.name === pk.hotel; })[0];
      var p = r && r.priced.filter(function (x) { return x.cin === pk.cin; })[0];
      if (!p) return "";
      var near = r.priced.filter(function (x) { return x !== p && Math.abs(x.pay - p.pay) <= NEAR; });
      r = { near: near };
      return '<div class="ew-pick"><span class="ew-tag">' + esc(pk.tag || "Pick") + "</span><b>" + esc(pk.hotel) + "</b>" +
        '<span class="ew-num">' + usd(p.pay) + ' <span class="small">you pay, for two nights</span></span>' +
        '<p class="ew-sum">' + esc(stay(pk.cin, coutOf[city + pk.cin])) + ". " + usd(p.total) + " on Chase, less the " + usd(CREDIT) + " credit, " +
        esc(feeLine(D.hotels.filter(function (h) { return h.city === city && h.name === pk.hotel; })[0], p.fee)) + "." +
        (near.length ? " Within " + usd(NEAR) + " on " + esc(nearList(r, 5)) + "." : "") + "</p>" +
        "<p>" + esc(pk.why || "") + "</p></div>";
    }).join("") + "</div>";
  }

  function nameCell(h) {
    var sub = [stars(h.stars), loyalty(h.eligible), NOTES[h.name] || ""].filter(Boolean).join(", ");
    return "<strong>" + esc(h.name) + '</strong><span class="small">' + esc(sub) + "</span>";
  }

  function bestTable(city, rows) {
    var show = state.all ? rows : rows.slice(0, 10);
    var body = show.map(function (r, i) {
      var h = r.h, b = r.best;
      if (!b) return '<tr><td class="n">' + (i + 1) + "</td><td>" + nameCell(h) + '</td><td colspan="5">No price on any weekend scanned</td></tr>';
      var near = nearList(r, 4);
      return "<tr" + (i < 3 ? ' class="ew-best"' : "") + '><td class="n"><span class="rank-n">' + (i + 1) + "</span></td><td>" + nameCell(h) + "</td>" +
        '<td class="n ew-pay">' + usd(b.pay) + '<span class="small">' + usd(b.pay / 2) + " a night</span></td>" +
        "<td>" + esc(stay(b.cin, coutOf[city + b.cin])) + (near ? '<span class="small">Within ' + usd(NEAR) + ": " + esc(near) + "</span>" : "") + "</td>" +
        '<td class="n">' + usd(b.total) + '<span class="small">' + usd(b.nightly) + " a night before tax</span></td>" +
        '<td class="n">' + feeCell(h, b.fee) + "</td>" +
        '<td class="n">' + usd(r.med) + '<span class="small">' + r.priced.length + " of " + weeksBy[city].length + " weekends</span></td></tr>";
    }).join("");
    return '<div class="scroll-x"><table class="tbl wide rank-tbl ew-tbl"><thead><tr><th class="n">#</th><th>Hotel</th><th class="n">You pay</th><th>Cheapest weekend</th>' +
      '<th class="n">Chase total</th><th class="n">Hotel fee</th><th class="n">Usual weekend</th></tr></thead><tbody>' + body + "</tbody></table></div>" +
      (rows.length > 10 ? '<button type="button" class="btn quiet ew-more" data-ew-all>' + (state.all ? "Show the top 10" : "Show all " + rows.length + " hotels") + "</button>" : "");
  }

  function weeksTable(city, rows) {
    var cins = weeksBy[city];
    var stats = cins.map(function (cin) {
      var list = [];
      rows.forEach(function (r) { var v = pay(r.h, cin); if (v != null) list.push({ name: r.h.name, pay: v, total: r.h.prices[cin][0] }); });
      list.sort(function (a, b) { return a.pay - b.pay; });
      return { cin: cin, list: list, med: median(list.map(function (x) { return x.pay; })) };
    });
    var order = stats.filter(function (s) { return s.list.length; }).slice().sort(function (a, b) { return a.list[0].pay - b.list[0].pay; });
    var top = {}; order.slice(0, 3).forEach(function (s) { top[s.cin] = 1; });
    var body = stats.map(function (s) {
      if (!s.list.length) return "<tr><td>" + esc(stay(s.cin, coutOf[city + s.cin])) + '</td><td colspan="4">No Edit prices</td></tr>';
      var a = s.list[0], b = s.list[1];
      return "<tr" + (top[s.cin] ? ' class="ew-best"' : "") + "><td>" + esc(stay(s.cin, coutOf[city + s.cin])) + "</td>" +
        "<td>" + esc(a.name) + '<span class="small">' + usd(a.total) + " on Chase</span></td>" +
        '<td class="n ew-pay">' + usd(a.pay) + "</td>" +
        "<td>" + (b ? esc(b.name) + '<span class="small">' + usd(b.pay) + " you pay</span>" : "") + "</td>" +
        '<td class="n">' + usd(s.med) + '<span class="small">' + s.list.length + " hotels priced</span></td></tr>";
    }).join("");
    return '<div class="scroll-x"><table class="tbl wide ew-tbl"><thead><tr><th>Weekend</th><th>Cheapest Edit hotel</th><th class="n">You pay</th>' +
      '<th>Next cheapest</th><th class="n">Middle hotel, you pay</th></tr></thead><tbody>' + body + "</tbody></table></div>";
  }

  function gridTable(city, rows) {
    var cins = weeksBy[city];
    var vals = [];
    rows.forEach(function (r) { r.priced.forEach(function (p) { vals.push(p.pay); }); });
    vals.sort(function (a, b) { return a - b; });
    var lo = vals[0] || 0, hi = vals[Math.floor(vals.length * 0.6)] || lo + 1;
    var head = '<tr><th class="ew-h">Hotel</th>' + cins.map(function (cin) { var x = day(cin); return "<th><span>" + MONTHS[x.m] + "</span>" + x.d + "</th>"; }).join("") + "</tr>";
    var body = rows.map(function (r) {
      var best = r.best ? r.best.pay : null;
      return '<tr><th class="ew-h" scope="row">' + esc(r.h.name) + "</th>" + cins.map(function (cin) {
        var p = r.h.prices[cin];
        if (!Array.isArray(p) || !p[0]) return '<td class="ew-na" title="' + esc(STATUS[p] || "Not listed that weekend") + '">-</td>';
        var v = pay(r.h, cin), fee = feeFor(r.h, cin);
        var t = Math.max(0, Math.min(1, (hi - v) / Math.max(1, hi - lo)));
        var bg = t > 0 ? ' style="background:color-mix(in srgb, var(--jade) ' + Math.round(8 + t * 34) + '%, var(--surface))"' : "";
        var tip = r.h.name + ", " + stay(cin, coutOf[city + cin]) + ": " + usd(p[0]) + " on Chase" + (fee ? ", plus " + usd(fee) + " " + feeName(r.h) : "") + ", " + usd(v) + " you pay";
        return "<td" + (v === best ? ' class="ew-low"' : "") + bg + ' title="' + esc(tip) + '">' + usd(state.grid === "pay" ? v : p[0]) + "</td>";
      }).join("") + "</tr>";
    }).join("");
    return '<div class="scroll-x" style="max-height:62vh"><table class="ew-grid"><thead>' + head + "</thead><tbody>" + body + "</tbody></table></div>";
  }

  function render() {
    var city = state.city, rows = cityHotels(city);
    var label = D.cities[city];
    var obs = day(D.observed);
    var sk = Object.keys(D.skipped || {}).map(day);
    var skipped = sk.length === 2 && sk[0].m === sk[1].m ? sk[0].d + " and " + sk[1].d + " " + LONG[sk[0].m] : Object.keys(D.skipped || {}).map(short).join(" and ");
    var first = weeksBy[city][0], last = weeksBy[city][weeksBy[city].length - 1];
    var withFee = rows.filter(function (r) { return r.h.fees && r.h.fees.length; }).length;
    var reads = (D.detail_reads && D.detail_reads[city]) || [];
    body.innerHTML =
      '<p class="ew-lead">Chase Travel\'s own prices for every hotel in The Edit, for each Friday-to-Sunday stay between ' + esc(long(first)) +
      " and " + esc(long(coutOf[city + last])) + (skipped ? " (except the weekends of " + esc(skipped) + ", during the China trip)" : "") + ", read signed in with a Sapphire Reserve on " +
      obs.d + " " + LONG[obs.m] + " " + obs.y + ". Two adults, one room. <strong>You pay</strong> is Chase's all-in total, less the Edit credit of " + usd(CREDIT) +
      ", plus any resort or destination fee the hotel charges at check-in, which Chase's total leaves out. The select-hotel credit is left out: it is already spoken for.</p>" +
      '<div class="ew-bar"><div class="ew-seg" role="group" aria-label="City">' +
      Object.keys(D.cities).map(function (c) { return '<button type="button" data-ew-city="' + c + '" aria-pressed="' + (c === city) + '">' + esc(D.cities[c]) + "</button>"; }).join("") +
      '</div><span class="ew-note">' + rows.length + " Edit hotels in " + esc(label) + ", " + weeksBy[city].length + " weekends</span></div>" +
      picksHtml(city, rows) +
      '<section class="ew-sec"><h3>Best candidates in ' + esc(label) + "</h3><p>Each hotel at its cheapest weekend, cheapest first. \"Within " + usd(NEAR) + "\" lists other weekends close to that price; " +
      "\"usual weekend\" is the middle of what you would pay across the weekends it had a price. " + withFee + " of the " + rows.length + " hotels charge a resort or destination fee.</p>" + bestTable(city, rows) + "</section>" +
      '<section class="ew-sec"><h3>Weekend by weekend</h3><p>The cheapest Edit hotel each weekend, by what you would pay. The three cheapest weekends are shaded.</p>' + weeksTable(city, rows) + "</section>" +
      '<section class="ew-sec"><h3>Every hotel, every weekend</h3><div class="ew-bar"><div class="ew-seg" role="group" aria-label="Prices shown">' +
      '<button type="button" data-ew-grid="pay" aria-pressed="' + (state.grid === "pay") + '">You pay</button>' +
      '<button type="button" data-ew-grid="total" aria-pressed="' + (state.grid === "total") + '">Chase total</button></div>' +
      '<span class="ew-key"><span><i style="background:color-mix(in srgb, var(--jade) 40%, var(--surface))"></i>cheaper</span><span><i style="outline:2px solid var(--jade);outline-offset:-2px"></i>that hotel\'s cheapest weekend</span><span>- no price (hover for why)</span></span></div>' +
      gridTable(city, rows) + "</section>" +
      '<section class="ew-sec"><h3>How the credit works</h3><ul class="ew-facts">' +
      "<li>Up to " + usd(CREDIT) + " back on each prepaid (\"Pay Now\") stay of two nights or more booked through The Edit on Chase Travel with the Reserve, up to $500 a calendar year. It posts as a statement credit, usually within three business days, and the part it covers earns no points.</li>" +
      "<li>The booking date counts, not the stay date, and unused credit does not carry over. A stay booked by 31 December 2026 uses the 2026 allowance even if the stay is in 2027; the 2027 allowance starts on 1 January. Chase warns that processing delays can push a purchase into the next period, so book a 2026 stay a few days before the year ends.</li>" +
      "<li>Every Edit stay comes with breakfast for two each morning, a $100 credit to spend at the hotel, and an upgrade, early check-in and late check-out when available.</li>" +
      "<li>Chase's total leaves out what the hotel collects itself. \"You pay\" adds the resort or destination fee Chase lists for each hotel" + (reads.length ? " (read on the weekend of " + esc(reads.map(function (w) { return short(w.cin); }).join(" and ")) + ")" : "") + "; parking, a damage deposit held at check-in, and anything a hotel did not tell Chase are extra.</li>" +
      "<li>On the weekends checked, every rate shown was prepaid and could be cancelled for a refund. Check the rate before booking: Chase can take the credit back if the booking is cancelled or changed.</li>" +
      "<li>The rest of the price can be paid with Chase points, which The Edit values at up to 2 cents each.</li>" +
      "<li>Chase's price match (a refund of the gap if the same room is cheaper elsewhere, claimed within 24 hours of booking) has not been checked for these hotels yet.</li>" +
      '</ul></section><p class="ew-foot">Prices are from Chase\'s results list with The Edit filter on; each card showed The Edit\'s benefits. They change daily. Every scan is saved in the project archive (topic us_edit_weekends).</p>';
  }

  var dlg, body;
  function build() {
    if (dlg) return;
    dlg = document.createElement("dialog");
    dlg.className = "ew-dlg";
    dlg.setAttribute("aria-labelledby", "ew-title");
    dlg.innerHTML = '<div class="ew-head"><div><p class="ew-kicker">Side note, not part of the China trip</p><h2 id="ew-title">Edit weekends in Chicago and New York</h2></div>' +
      '<button type="button" class="ew-x" data-ew-close aria-label="Close">&times;</button></div><div class="ew-body"></div>';
    document.body.appendChild(dlg);
    body = dlg.querySelector(".ew-body");
    dlg.addEventListener("click", function (e) {
      var t = e.target;
      if (t === dlg || t.closest("[data-ew-close]")) { close(); return; }
      var c = t.closest("[data-ew-city]");
      if (c) { state.city = c.getAttribute("data-ew-city"); state.all = false; render(); return; }
      var g = t.closest("[data-ew-grid]");
      if (g) { state.grid = g.getAttribute("data-ew-grid"); render(); return; }
      if (t.closest("[data-ew-all]")) { state.all = !state.all; render(); }
    });
    dlg.addEventListener("close", function () { if (location.hash === "#edit-weekends") history.replaceState(null, "", "#hotels"); });
  }
  function open() {
    build();
    render();
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
    dlg.scrollTop = 0;
  }
  function close() { if (dlg && dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); } }

  var foot = document.createElement("p");
  foot.className = "ew-trigger";
  foot.id = "edit-weekends";
  foot.innerHTML = '<button type="button" class="ew-open" data-ew-open>Side note: Edit weekends in Chicago and New York</button>';
  wrap.appendChild(foot);
  foot.addEventListener("click", function (e) { if (e.target.closest("[data-ew-open]")) open(); });

  function fromHash() { if (location.hash === "#edit-weekends") open(); }
  window.addEventListener("hashchange", fromHash);
  if (location.hash === "#edit-weekends") {
    /* app.js routed before this link existed: route again so the Hotels tab shows under the dialog */
    try { window.dispatchEvent(new HashChangeEvent("hashchange")); } catch (err) { fromHash(); }
  }
})();
