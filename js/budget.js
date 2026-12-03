/* Budget view (#budget): the running estimate line by line, the three scenarios, and the source of every cost input.
   Reads window.TRIP (data.js) and window.TripModel (model.js); app.js calls TripBudget.render(state) after every pick. */
(function () {
  "use strict";
  var T = window.TRIP, M = window.TripModel, Settings = window.TripSettings;
  var $ = function (id) { return document.getElementById(id); };
  var local = location.protocol === "file:";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function opt(d, id) { return d.options.filter(function (o) { return o.id === id; })[0]; }
  function optName(d, id) { var o = opt(d, id); return o ? (o.short || o.title) : ""; }
  function lineName(key) {
    var l = M.LINES.filter(function (x) { return x[0] === key; })[0];
    return l ? l[1] : (key === "fx" ? "Exchange rate" : key);
  }

  /* ---------- current picks and totals ---------- */
  function renderNow(r, picks, rec) {
    var el = $("budget-now-body");
    if (!el) return;
    var list = T.decisions.map(function (d) {
      var changed = picks[d.id] !== rec[d.id];
      return "<div><dt>" + esc(d.title) + "</dt><dd>" + esc(optName(d, picks[d.id])) +
        (changed ? " <span class=\"chip warn\">not our pick</span>" : "") + "</dd></div>";
    }).join("");
    var nyc = r.nycDelta ? "<p class=\"small muted\">Includes " + (r.nycDelta > 0 ? "+" : "") + M.usd(r.nycDelta) +
      " for the one traveler flying from New York instead of Chicago.</p>" : "";
    el.innerHTML =
      "<div class=\"board\">" +
      "<div class=\"board-top\"><div><div class=\"big\">" + M.approx(r.total) + "</div><small>all six travelers, flights included</small></div>" +
      "<div><div class=\"mid\">" + M.approx(r.short.total) + "</div><small>each of the " + T.group.short + ": " + r.short.nights + " nights</small></div>" +
      "<div><div class=\"mid\">" + M.approx(r.long.total) + "</div><small>each of the " + T.group.long + ": " + r.long.nights + " nights</small></div></div>" +
      "<dl class=\"facts budget-picks\">" + list + "</dl>" + nyc +
      "<p class=\"small\"><a href=\"#decide\">Change these picks on the Start page</a></p></div>";
  }

  /* ---------- line by line ---------- */
  function renderLines(r) {
    var el = $("budget-lines-body");
    if (!el) return;
    var ex = r.short.how ? { short: r.short.how, long: r.long.how, nyc: r.nycHow } : null;
    var rows = M.LINES.map(function (l) {
      var k = l[0];
      var text = ex ? (ex.short && ex.short[k] ? "<div><span class=\"muted\">The " + T.group.short + ":</span> " + esc(ex.short[k]) + "</div>" : "") +
        (ex.long && ex.long[k] ? "<div><span class=\"muted\">The " + T.group.long + ":</span> " + esc(ex.long[k]) + "</div>" : "") : "";
      return "<tr><td><strong>" + esc(l[1]) + "</strong>" + (ex ? "<div class=\"budget-how-inline\">" + text + "</div>" : "") + "</td><td class=\"n\">" +
        M.usd(r.short.lines[k]) + "</td><td class=\"n\">" + M.usd(r.long.lines[k]) + "</td><td class=\"n\">" + M.usd(r.group[k]) + "</td>" +
        (ex ? "<td class=\"budget-how\">" + text + "</td>" : "") + "</tr>";
    }).join("");
    var nycText = ex ? "<div>" + esc(ex.nyc || "") + "</div>" : "";
    var nyc = r.nycDelta ? "<tr><td><span class=\"budget-nyc\">New York traveler's fare difference</span>" + (ex ? "<div class=\"budget-how-inline\">" + nycText + "</div>" : "") +
      "</td><td class=\"n\"></td><td class=\"n\"></td><td class=\"n\">" + M.usd(r.nycDelta) + "</td>" +
      (ex ? "<td class=\"budget-how\">" + nycText + "</td>" : "") + "</tr>" : "";
    el.innerHTML =
      "<div class=\"scroll-x\"><table class=\"tbl budget-lines\"><thead><tr><th>Line</th><th class=\"n\">Each of the " + T.group.short +
      "</th><th class=\"n\">Each of the " + T.group.long + "</th><th class=\"n\">Group</th>" + (ex ? "<th class=\"budget-how\">How it is worked out</th>" : "") +
      "</tr></thead><tbody>" + rows + nyc + "</tbody><tfoot><tr><td><strong>Total</strong></td><td class=\"n\"><strong>" + M.usd(r.short.total) +
      "</strong></td><td class=\"n\"><strong>" + M.usd(r.long.total) + "</strong></td><td class=\"n\"><strong>" + M.usd(r.total) + "</strong></td>" +
      (ex ? "<td class=\"budget-how\"></td>" : "") + "</tr></tfoot></table></div>" +
      "<p class=\"small muted\" style=\"margin-top:.6rem\">" + esc(T.cost.caveat || "") + "</p>";
  }

  /* ---------- scenarios ---------- */
  function renderScenarios(picks, rec) {
    var el = $("budget-scen-body");
    if (!el || !T.scenarios) return;
    var scen = T.scenarios.map(function (s) {
      var st = M.clean(Object.assign({}, rec, s.picks));
      return { s: s, st: st, r: M.compute(st) };
    });
    var head = scen.map(function (x) { return "<th class=\"n\">" + esc(x.s.name) + "</th>"; }).join("");
    function row(label, fn, cls) {
      return "<tr" + (cls ? " class=\"" + cls + "\"" : "") + "><td>" + label + "</td>" + scen.map(function (x) { return "<td class=\"n\">" + fn(x) + "</td>"; }).join("") + "</tr>";
    }
    var changes = row("<strong>What changes from our picks</strong>", function (x) {
      var diff = T.decisions.filter(function (d) { return x.st[d.id] !== rec[d.id]; });
      return diff.length ? diff.map(function (d) { return esc(optName(d, x.st[d.id])); }).join("<br>") : "<span class=\"muted\">Nothing: our picks</span>";
    }, "budget-changes");
    var body = changes +
      row("<strong>All six travelers</strong>", function (x) { return "<strong>" + M.approx(x.r.total) + "</strong>"; }) +
      row("Each of the " + T.group.short, function (x) { return M.approx(x.r.short.total); }) +
      row("Each of the " + T.group.long, function (x) { return M.approx(x.r.long.total); }) +
      M.LINES.map(function (l) {
        return row("<span class=\"muted\">" + esc(l[1]) + ", group</span>", function (x) { return M.approx(x.r.group[l[0]]); });
      }).join("") +
      row("", function (x) {
        var same = T.decisions.every(function (d) { return x.st[d.id] === picks[d.id]; });
        return "<button type=\"button\" class=\"btn quiet\" data-scenario=\"" + T.scenarios.indexOf(x.s) + "\"" + (same ? " disabled" : "") + ">" +
          (same ? "Current picks" : "Use these picks") + "</button>";
      });
    var notes = scen.map(function (x) { return "<li><strong>" + esc(x.s.name) + ":</strong> " + esc(x.s.note) + "</li>"; }).join("");
    el.innerHTML = "<div class=\"scroll-x\"><table class=\"tbl budget-scen\"><thead><tr><th></th>" + head + "</tr></thead><tbody>" + body +
      "</tbody></table></div><ul class=\"small\" style=\"margin-top:.7rem\">" + notes + "</ul>";
  }

  /* ---------- inputs and their sources ---------- */
  function sourceCell(b) {
    var out = [];
    if (b.url) out.push("<a href=\"" + esc(b.url) + "\" target=\"_blank\" rel=\"noopener\">source page</a>");
    if (b.dir) {
      var path = String(b.dir).replace(/\/+$/, "");
      var isFile = /\.[a-z0-9]+$/i.test(path);
      out.push(local ? "<a href=\"../" + esc(path) + (isFile ? "" : "/") + "\">saved copy</a>" : "<code>" + esc(path) + "</code>");
    }
    return out.join("<br>");
  }
  function renderInputs() {
    var el = $("budget-inputs-body");
    if (!el) return;
    var B = (T.cost.basis || []).filter(function (b) {
      return Settings.showContent([b.what, b.value, b.url, b.dir]);
    });
    if (!B.length) { el.innerHTML = "<p class=\"muted\">The list of inputs is being prepared.</p>"; return; }
    var order = M.LINES.map(function (l) { return l[0]; }).concat(["fx"]);
    B.forEach(function (b) { if (order.indexOf(b.line) < 0) order.push(b.line); });
    var body = order.map(function (key) {
      var rows = B.filter(function (b) { return b.line === key; });
      if (!rows.length) return "";
      return "<tr class=\"budget-group\"><th colspan=\"5\">" + esc(lineName(key)) + "</th></tr>" + rows.map(function (b) {
        /* data-label: on a phone the table stacks into one block per input, and each cell shows its column name. */
        var how = Settings.text(b.how);
        return "<tr><td>" + esc(b.what) + "</td><td class=\"n\" data-label=\"Value\"><strong>" + esc(b.value) + "</strong></td><td data-label=\"Where it comes from\">" + esc(how) + "</td>" +
          "<td class=\"num\" data-label=\"Checked\" style=\"white-space:nowrap\">" + esc(b.seen || "") + "</td><td class=\"small\" data-label=\"Source\">" + sourceCell(b) + "</td></tr>";
      }).join("");
    }).join("");
    el.innerHTML = "<div class=\"scroll-x\"><table class=\"tbl wide budget-inputs\"><thead><tr><th>Input</th><th class=\"n\">Value</th><th>Where it comes from</th><th>Checked</th><th>Source</th></tr></thead><tbody>" +
      body + "</tbody></table></div>";
  }

  function render(state) {
    if (!$("budget-now-body")) return;
    var picks = M.clean(state), rec = M.defaults(), r = M.compute(picks);
    if (Settings.showPath(picks.path)) {
      renderNow(r, picks, rec);
      renderLines(r);
    } else {
      $("budget-now-body").innerHTML = '<p>Choose a visible route on the <a href="#decide">Start page</a> to see its estimate.</p>';
      $("budget-lines-body").innerHTML = "";
    }
    renderScenarios(picks, rec);
    renderInputs();
  }

  window.TripBudget = { render: render };
})();
