/* The "Price check" link at the foot of the Hotels tab: booking sites' rates for the two Shanghai Holiday Inn Express
   view rooms, Fri 16 to Sun 18 April 2027, cheapest first, with the call on a Chase price match, in a dialog.
   Data: js/pricecheck-data.js (window.PRICE_CHECK, written by data/price_match/runs/2026-12-09/make_site_page.py).
   The link #price-check opens it directly. Styles: css/pricecheck.css; the dialog frame and the segmented
   buttons come from css/sidenote-edit.css. */
(function () {
  "use strict";
  var D = window.PRICE_CHECK;
  var view = document.getElementById("hotels");
  if (!D || !view || !D.stays || !D.stays.length) return;
  var wrap = view.querySelector(".wrap") || view;

  var HOTELS = {
    xikang: { name: "Xikang Road", zh: "西康路", full: "Holiday Inn Express Shanghai Jing'an Xikang Road", fullZh: "上海静安寺西康路智选假日酒店" },
    temple: { name: "Jing'an Temple", zh: "静安寺", full: "Holiday Inn Express Shanghai Jing'an Temple", fullZh: "上海静安寺智选假日酒店" }
  };
  var ROOMNAMES = { king: "King", two: "Two beds" };
  var BADGES = { chase: "Chase", best: "Best bet", long: "Long shot", unl: "Unlikely", no: "No" };
  var state = { hotel: "xikang", room: "king", show: "all" };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function zh(t) { return '<span class="zh" lang="zh-Hans">' + esc(t) + "</span>"; }
  function link(name, url) {
    return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(name) + "</a>" : esc(name);
  }
  function seg(label, key, options) {
    return '<div class="ew-seg" role="group" aria-label="' + label + '">' + options.map(function (o) {
      return '<button type="button" data-pc-' + key + '="' + o[0] + '" aria-pressed="' + (state[key] === o[0]) + '">' + o[1] + "</button>";
    }).join("") + "</div>";
  }

  function row(r) {
    var cls = r.v === "no" ? (r.refundable ? "" : "pc-non") : "pc-" + r.v;
    var also = r.also.length ? '<span class="small">The same price on ' + r.also.map(function (a) { return link(a[0], a[1]); }).join(", ") +
      (r.also.length > 1 ? " (one booking engine)" : "") + "</span>" : "";
    return '<tr class="' + cls + '">' +
      '<td class="pc-site"><span class="pc-n">' + r.n + "</span> <strong>" + link(r.site, r.url) + "</strong>" +
      (r.room ? '<span class="small">' + esc(r.room) + "</span>" : "") + also + "</td>" +
      '<td class="n" data-label="A night before tax">' + esc(r.bt) + "</td>" +
      '<td class="n" data-label="Stay total">' + esc(r.total) + (r.totalNote ? '<span class="small">' + esc(r.totalNote) + "</span>" : "") + "</td>" +
      '<td data-label="Cancellation">' + esc(r.cancel) + "</td>" +
      '<td class="n" data-label="Against Chase">' + esc(r.vs) + "</td>" +
      '<td class="pc-why"><span class="pc-badge">' + BADGES[r.v] + "</span> " + esc(r.why) + "</td></tr>";
  }

  function render() {
    var s = D.stays.filter(function (x) { return x.hotel === state.hotel && x.room === state.room; })[0];
    var h = HOTELS[state.hotel];
    var rows = s.rows.filter(function (r) { return state.show === "all" || r.refundable; });
    var non = s.rows.filter(function (r) { return !r.refundable; }).length;
    body.innerHTML =
      '<p class="ew-lead">What booking sites charged for the view rooms at two Holiday Inn Express hotels in Jing\'an ' + zh("静安") +
      ", Friday 16 to Sunday 18 April, one room for two adults. Read on " + esc(D.read) + " in US dollars; prices change daily.</p>" +
      '<ul class="pc-answer">' +
      "<li><strong>Xikang Road " + zh("西康路") + ":</strong> nothing to claim. Chase's $126 a night ($288 a room for the two nights) is the lowest price that can be cancelled. The cheaper ones, about $115, are non-refundable.</li>" +
      "<li><strong>Jing'an Temple " + zh("静安寺") + ":</strong> this is the one we booked. Claim against Priceline: $166 (king) and $182 (two beds) a night against Chase's $185 and $202, about $38 and $40 back per room. It is the best bet, not a sure one.</li>" +
      "<li><strong>To claim:</strong> within 24 hours of booking, open the booking under Trips on Chase Travel and use the price-match button, with the other site's link, the nightly price before tax and a fresh screenshot showing the hotel, dates, guests, room, beds, price and cancellation terms.</li></ul>" +
      '<div class="ew-bar">' + seg("Hotel", "hotel", [["xikang", HOTELS.xikang.name], ["temple", HOTELS.temple.name]]) +
      seg("Room", "room", [["king", ROOMNAMES.king], ["two", ROOMNAMES.two]]) +
      seg("Rates shown", "show", [["all", "All rates"], ["can", "Cancellable only"]]) + "</div>" +
      '<section class="ew-sec"><h3>' + esc(h.full) + " " + zh(h.fullZh) + "</h3>" +
      "<p>Chase sells it as <strong>" + esc(s.sells) + "</strong>, with breakfast, at <strong>" + esc(s.chaseBt) + " a night before tax</strong> (" +
      esc(s.chaseTotal) + " for the two nights with tax). " +
      (s.cheaperCancellable ? s.cheaperCancellable + " cancellable rates are more than $5 a night below Chase."
        : "No cancellable rate on any site is more than $5 a night below Chase.") +
      (state.show === "can" ? " " + non + " non-refundable rates are hidden." : "") + "</p>" +
      '<div class="scroll-x pc-wrap"><table class="tbl pc-tbl"><thead><tr><th>Site and room</th><th class="n">A night before tax</th>' +
      '<th class="n">Stay total</th><th>Cancellation</th><th class="n">Against Chase</th><th>Would Chase accept it?</th></tr></thead><tbody>' +
      rows.map(row).join("") + "</tbody></table></div></section>" +
      '<ul class="ew-facts">' +
      "<li>Ranked by the price a night before tax, which is what Chase compares. \"About\" means the site showed only a total, so the nightly price was worked out at Chase's tax rate.</li>" +
      "<li>Stay totals are as each site shows them; some leave out a tax. One line per site for each kind of rate.</li>" +
      "<li>About 60 sites were checked. Left out: those with neither hotel or no price for these rooms, a sign-in wall or no new bookings, search sites that only pass on to other sellers, and other rooms. Dinogo's cheaper Extra Floor Space rooms are not the view rooms compared here, and it is not confirmed which way their windows face.</li>" +
      "<li>The claim counts are travelers' own reports. The pages the prices were read from are saved with the project's records.</li></ul>";
  }

  var dlg, body;
  function build() {
    if (dlg) return;
    dlg = document.createElement("dialog");
    dlg.className = "ew-dlg pc-dlg xl-no"; /* xl-no: links.js would link "Holiday Inn Express" here to the wrong hotel */
    dlg.setAttribute("aria-labelledby", "pc-title");
    dlg.innerHTML = '<div class="ew-head"><div><p class="ew-kicker">Price check, ' + esc(D.read) + "</p>" +
      '<h2 id="pc-title">Shanghai view rooms, 16 to 18 April</h2></div>' +
      '<button type="button" class="ew-x" data-pc-close aria-label="Close">&times;</button></div><div class="ew-body"></div>';
    document.body.appendChild(dlg);
    body = dlg.querySelector(".ew-body");
    dlg.addEventListener("click", function (e) {
      var t = e.target;
      if (t === dlg || t.closest("[data-pc-close]")) { close(); return; }
      var keys = ["hotel", "room", "show"];
      for (var i = 0; i < keys.length; i++) {
        var b = t.closest("[data-pc-" + keys[i] + "]");
        if (b) { state[keys[i]] = b.getAttribute("data-pc-" + keys[i]); render(); return; }
      }
    });
    dlg.addEventListener("close", function () { if (location.hash === "#price-check") history.replaceState(null, "", "#hotels"); });
  }
  function open() {
    build();
    render();
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
    dlg.scrollTop = 0;
  }
  function close() { if (dlg && dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); } }

  var foot = document.createElement("p");
  foot.className = "ew-trigger pc-trigger";
  foot.id = "price-check";
  foot.innerHTML = '<button type="button" class="ew-open" data-pc-open>Price check: the 16 to 18 April view rooms, site by site</button>';
  var other = document.getElementById("edit-weekends");
  if (other && other.parentNode === wrap) wrap.insertBefore(foot, other); else wrap.appendChild(foot);
  foot.addEventListener("click", function (e) { if (e.target.closest("[data-pc-open]")) open(); });

  function fromHash() { if (location.hash === "#price-check") open(); }
  window.addEventListener("hashchange", fromHash);
  if (location.hash === "#price-check") {
    /* app.js routed before this link existed: route again so the Hotels tab shows under the dialog */
    try { window.dispatchEvent(new HashChangeEvent("hashchange")); } catch (err) { fromHash(); }
  }
})();
