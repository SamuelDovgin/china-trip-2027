/* The one-page decision brief. Rendered from the same data and cost model as the hub,
   inside the hub (#brief) and on the standalone printable page (one-pager.html). */
(function () {
  "use strict";
  var T = window.TRIP, M = window.TripModel, Settings = window.TripSettings;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function optTitle(d, id) {
    var o = d.options.filter(function (x) { return x.id === id; })[0];
    return o ? o.short || o.title : "";
  }

  function render(el, state) {
    var picks = M.clean(state);
    var rec = M.defaults();
    var same = Object.keys(rec).every(function (k) { return rec[k] === picks[k]; });
    var scen = T.scenarios.map(function (s) {
      var st = M.clean(Object.assign({}, rec, s.picks));
      return { s: s, r: M.compute(st) };
    });
    var currentVisible = Settings.showPath(picks.path);
    var cur = M.compute(picks);

    var decisionRows = T.decisions.map(function (d, i) {
      var alts = d.options.filter(function (o) { return o.id !== rec[d.id] && (d.id !== "path" || Settings.showPath(o.id)); })
        .map(function (o) { return esc(o.short || o.title); }).join(" &middot; ");
      return "<tr><td class=\"n\">" + (i + 1) + "</td><td><strong>" + esc(d.title) + "</strong><br><span class=\"muted\">" + esc(d.ask) + "</span></td>" +
        "<td><strong>" + esc(optTitle(d, rec[d.id])) + "</strong>" + (currentVisible && picks[d.id] !== rec[d.id] ? "<br><span class=\"muted\">Your pick: " + esc(optTitle(d, picks[d.id])) + "</span>" : "") + "</td>" +
        "<td class=\"muted\">" + alts + "</td><td class=\"muted\">" + esc(d.by || "") + "</td></tr>";
    }).join("");

    var cols = scen.map(function (x) { return "<th class=\"n\">" + esc(x.s.name) + "</th>"; }).join("");
    function row(label, fn, strong) {
      return "<tr><td>" + (strong ? "<strong>" + label + "</strong>" : label) + "</td>" + scen.map(function (x) {
        return "<td class=\"n\">" + (strong ? "<strong>" + fn(x.r) + "</strong>" : fn(x.r)) + "</td>";
      }).join("") + "</tr>";
    }
    var costRows =
      row("All six travelers", function (r) { return M.approx(r.total); }, true) +
      row("Each of the " + T.group.short + " (" + scen[0].r.short.nights + " nights)", function (r) { return M.approx(r.short.total); }) +
      row("Each of the " + T.group.long + " (" + scen[0].r.long.nights + " nights)", function (r) { return M.approx(r.long.total); }) +
      M.LINES.map(function (l) { return row("<span class=\"muted\">" + l[1] + ", group</span>", function (r) { return M.approx(r.group[l[0]]); }); }).join("");
    var scenNotes = scen.map(function (x) { return "<strong>" + esc(x.s.name) + ":</strong> " + esc(x.s.note); }).join(" ");

    var timeline = T.brief.timeline.map(function (t) { return "<tr><td style=\"white-space:nowrap\"><strong>" + esc(t.when) + "</strong></td><td>" + esc(t.what) + "</td></tr>"; }).join("");
    var open = T.brief.open.filter(function (q) { return Settings.showContent([q]); }).map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("");

    el.innerHTML =
      "<div class=\"brief\">" +
      "<div><div class=\"eyebrow\">" + esc(T.meta.draft) + " &middot; " + esc(T.meta.updated) + " &middot; prices in US dollars</div>" +
      "<h2>" + esc(T.brief.title) + "</h2><p class=\"muted\" style=\"max-width:none\">" + esc(T.brief.summary) + "</p></div>" +
      "<div><h3>Decisions, in the order to make them</h3><div class=\"scroll-x\" style=\"border:0\"><table class=\"tbl dec-tbl\"><thead><tr><th class=\"n\">#</th><th>Decision</th><th>Our pick</th><th>Other options</th><th>Decide by</th></tr></thead><tbody>" + decisionRows + "</tbody></table></div></div>" +
      "<div class=\"brief-cols\">" +
      "<div><h3>What it costs</h3><div class=\"scroll-x\" style=\"border:0\"><table class=\"tbl\"><thead><tr><th></th>" + cols + "</tr></thead><tbody>" + costRows + "</tbody></table></div>" +
      "<p class=\"small muted\" style=\"margin-top:.5rem\">" + scenNotes + " Shopping money is not included. " + esc(T.cost.caveat) +
      (same || !currentVisible ? "" : " With your current picks on the hub the group total is <strong>" + M.approx(cur.total) + "</strong>.") + "</p></div>" +
      "<div><h3>What to do when</h3><table class=\"tbl\"><tbody>" + timeline + "</tbody></table>" +
      "<h3 style=\"margin-top:.9rem\">Still open</h3><ul class=\"small\" style=\"margin-top:.4rem\">" + open + "</ul></div>" +
      "</div></div>";
  }

  window.TripBrief = { render: render };
})();
