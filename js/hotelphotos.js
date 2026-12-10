/* The comparison of the two Jing'an hotels for 16 to 18 April, on the Hotels tab, in a dialog: pictures side by
   side by subject, with a large two-up viewer. The pictures and their data are in img/private/shanghai/hotels/
   (saved from Trip.com, never published). Where that folder is missing, as on the live site, the dialog shows our
   notes and suggestion instead, with a link to each hotel's photos on Trip.com and the address of the PDF on the
   organizer's laptop (data: js/hotelcompare.js); where the folder is there, a button opens the PDF. Both
   data files are written by tools/build_hotel_photos.py. Styles: css/hotelphotos.css; the dialog frame and the
   segmented buttons come from css/sidenote-edit.css. The link #hotel-photos opens it. */
(function () {
  "use strict";
  var view = document.getElementById("hotels");
  if (!view || !view.querySelector("[data-hp-open]")) return;
  var BASE = "img/private/shanghai/hotels/";
  var HOTELS = ["temple", "xikang"];
  var EDGE = { temple: "Jing'an Temple ahead", xikang: "Xikang Road ahead", even: "About even" };
  var D, shots, dlg, body, light, state = { cat: "room", src: "all" }, at = { temple: 0, xikang: 0 }, active = "temple";

  function load(src, done, failed) {
    var tag = document.createElement("script");
    tag.src = src;
    tag.onload = done;
    if (failed) tag.onerror = failed;
    document.head.appendChild(tag);
  }
  load(BASE + "photos.js", function () { ready(window.HOTEL_PHOTOS); }, function () {
    load("js/hotelcompare.js", function () { ready(window.HOTEL_COMPARE); });
  });

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function zh(t) { return t ? '<span class="zh" lang="zh-Hans">' + esc(t) + "</span>" : ""; }
  function list(h) {
    return D.photos.filter(function (p) {
      return p.h === h && p.c === state.cat && (state.src === "all" || (state.src === "guest") === !!p.g);
    });
  }
  function cat() { return D.cats.filter(function (c) { return c.key === state.cat; })[0] || D.cats[0]; }
  function month(m) {
    var t = /^(\d{4})-(\d{2})/.exec(m || "");
    return t ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+t[2] - 1] + " " + t[1] : "";
  }
  function caption(p) {
    return [p.g ? "Guest's photo" : "Hotel's photo", month(p.m), p.r, p.w].filter(Boolean).map(esc).join(" · ");
  }

  function ready(data) {
    D = data;
    if (!D || !D.cats || !D.cats.length) return;
    shots = !!(D.photos && D.photos.length);
    if (!D.cats.some(function (c) { return c.key === state.cat; })) state.cat = D.cats[0].key;
    Array.prototype.forEach.call(view.querySelectorAll("[data-hp-row]"), function (el) { el.hidden = false; });
    if (!shots) Array.prototype.forEach.call(view.querySelectorAll("[data-hp-open]"), function (el) {
      el.textContent = el.textContent.replace(/ in photos$/, "");
    });
    view.addEventListener("click", function (e) { if (e.target.closest("[data-hp-open]")) open(); });
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  function hotelCard(h) {
    var i = D.hotels[h];
    return '<div class="hp-card hp-' + h + '"><p class="hp-status">' + esc(i.status) + "</p>" +
      "<h3>" + esc(i.short) + " " + zh(i.zh) + "</h3>" +
      '<p class="hp-price">' + esc(i.price) + ' <span>after both credits</span></p>' +
      '<p class="hp-facts">' + esc(i.tier) + " location · " + esc(i.scoreLine) + "</p>" +
      '<p class="hp-facts">' + esc(i.rooms) + "</p>" +
      (i.page_url ? '<a class="hp-link" href="' + esc(i.page_url) + '" target="_blank" rel="noopener">Photos on Trip.com &#8599;</a>' : "") +
      "</div>";
  }

  function two(c) {
    return '<div class="hp-two">' + HOTELS.map(function (h) {
      return "<p><b>" + esc(D.hotels[h].short) + ".</b> " + esc(c[h]) + "</p>";
    }).join("") + "</div>";
  }
  function edge(c) { return c.edge ? '<span class="hp-edge">' + (EDGE[c.edge] || "") + "</span>" : ""; }

  /* the PDF: a button where the files are, and where to find it where they are not. A web page may not open a file
     on the computer by itself, so there the address is copied, to paste into a new tab. */
  function pdfNote() {
    if (shots) return '<p class="hp-pdf hp-pdf-row"><a class="hp-launch" href="' + BASE + 'Temple-vs-Xikang.pdf" target="_blank" rel="noopener">Open the PDF &#8599;</a>' +
      "<span>The comparison in 10 slides, saved on this computer.</span></p>";
    if (!D.pdf) return "";
    return '<div class="hp-pdf"><p><b>On the organizer\'s laptop:</b> every photo and a 10-slide PDF. Copy the PDF\'s address, open a new Chrome tab, paste and press Return.</p>' +
      '<p class="hp-pdf-row"><button type="button" class="hp-launch" data-hp-copy>Copy the PDF\'s address</button><code>' + esc(D.pdf) + "</code></p></div>";
  }

  function copy(button) {
    function done() { button.textContent = "Copied"; }
    function select() { /* no clipboard: select the address instead */
      var range = document.createRange(), sel = window.getSelection();
      range.selectNodeContents(dlg.querySelector(".hp-pdf code"));
      sel.removeAllRanges();
      sel.addRange(range);
      button.textContent = "Selected: press Cmd+C";
    }
    if (navigator.clipboard) navigator.clipboard.writeText(D.pdf).then(done, select); else select();
  }

  /* without the pictures: every subject's notes, one under the other */
  function subjects() {
    return D.cats.map(function (c) {
      return '<section class="hp-subject"><h3>' + esc(c.label) + " " + edge(c) + '</h3><div class="hp-note">' + two(c) + "</div></section>";
    }).join("");
  }

  function build() {
    if (dlg) return;
    dlg = document.createElement("dialog");
    dlg.className = "ew-dlg hp-dlg xl-no"; /* xl-no: links.js would link "Holiday Inn Express" to the wrong hotel */
    dlg.setAttribute("aria-labelledby", "hp-title");
    var pick = D.pick || {};
    dlg.innerHTML = '<div class="ew-head"><div><p class="ew-kicker">' + (shots ? "Pictures" : "Photos and reviews") + " from Trip.com, " + esc(D.read) + "</p>" +
      '<h2 id="hp-title">Jing\'an Temple or Xikang Road?</h2></div>' +
      '<button type="button" class="ew-x" data-hp-close aria-label="Close">&times;</button></div>' +
      '<div class="ew-body"><div class="hp-two">' + HOTELS.map(hotelCard).join("") + "</div>" + pdfNote() +
      (pick.headline ? '<div class="hp-pick"><b>Our suggestion: ' + esc(pick.headline) + "</b>" +
        (pick.why && pick.why.length ? "<ul>" + pick.why.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>" : "") +
        (pick.flip ? "<p>" + esc(pick.flip) + "</p>" : "") + "</div>" : "") +
      (shots ? '<div class="hp-browse"></div>' : subjects()) +
      '<p class="ew-foot">' + (shots ? "Pictures posted by guests with their Trip.com reviews, and the hotels\' own. They are saved on this " +
      "computer only and are not on the live site. Sorted by subject by us, so a few may sit in the wrong group." :
      "The pictures are not copied here, as they belong to the guests and the hotels: each hotel\'s Trip.com page has them. " +
      "The notes are ours, from those pictures and the reviews.") + "</p></div>";
    document.body.appendChild(dlg);
    body = dlg.querySelector(".hp-browse");
    dlg.addEventListener("click", function (e) {
      var t = e.target, b;
      if (t === dlg || t.closest("[data-hp-close]")) { close(); return; }
      if ((b = t.closest("[data-hp-copy]"))) { copy(b); return; }
      if ((b = t.closest("[data-hp-cat]"))) { state.cat = b.getAttribute("data-hp-cat"); reset(); render(); rewind(); return; }
      if ((b = t.closest("[data-hp-src]"))) { state.src = b.getAttribute("data-hp-src"); reset(); render(); rewind(); return; }
      if ((b = t.closest("[data-hp-pic]"))) {
        active = b.getAttribute("data-hp-hotel");
        at[active] = +b.getAttribute("data-hp-pic");
        zoom();
      }
    });
    dlg.addEventListener("close", function () { if (location.hash === "#hotel-photos") history.replaceState(null, "", "#hotels"); });
  }

  function reset() { at.temple = 0; at.xikang = 0; }

  /* after a change of subject, start at the top of the pictures if we were further down */
  function rewind() {
    var top = body.offsetTop - dlg.querySelector(".ew-head").offsetHeight;
    if (dlg.scrollTop > top) dlg.scrollTop = top;
  }

  function render() {
    var c = cat();
    var cats = '<div class="hp-scroll"><div class="ew-seg" role="group" aria-label="Subject">' + D.cats.map(function (k) {
      return '<button type="button" data-hp-cat="' + k.key + '" aria-pressed="' + (k.key === state.cat) + '">' + esc(k.label) + "</button>";
    }).join("") + "</div></div>";
    var src = '<div class="ew-seg" role="group" aria-label="Pictures from">' + [["all", "All"], ["guest", "Guests'"], ["hotel", "Hotel's"]].map(function (o) {
      return '<button type="button" data-hp-src="' + o[0] + '" aria-pressed="' + (state.src === o[0]) + '">' + o[1] + "</button>";
    }).join("") + "</div>";
    var note = c.temple || c.xikang ? '<div class="hp-note">' + edge(c) + two(c) + "</div>" : "";
    var cols = '<div class="hp-two hp-cols">' + HOTELS.map(function (h) {
      var l = list(h);
      return '<section class="hp-col"><h3>' + esc(D.hotels[h].short) + " <span>" + l.length + (l.length === 1 ? " picture" : " pictures") + "</span></h3>" +
        (l.length ? '<div class="hp-grid">' + l.map(function (p, i) {
          return '<button type="button" class="hp-th" data-hp-pic="' + i + '" data-hp-hotel="' + h + '">' +
            '<img loading="lazy" decoding="async" src="' + BASE + esc(p.t) + '" alt="' + esc(p.w || c.label) + '">' +
            (p.g ? "" : "<span>Hotel's</span>") + "</button>";
        }).join("") + "</div>" : '<p class="hp-none">None found.</p>') + "</section>";
    }).join("") + "</div>";
    body.innerHTML = '<div class="ew-bar">' + cats + src + "</div>" + note + cols;
    var strip = body.querySelector(".hp-scroll"), on = strip.querySelector('[aria-pressed="true"]');
    if (on) strip.scrollLeft = on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2; /* phones: keep it on screen */
  }

  function pane(h) {
    var l = list(h), i = Math.max(0, Math.min(at[h], l.length - 1)), p = l[i];
    at[h] = i;
    return '<section class="hp-pane' + (h === active ? " hp-active" : "") + '" data-hp-side="' + h + '">' +
      "<h4>" + esc(D.hotels[h].short) + " <span>" + (p ? (i + 1) + " of " + l.length : "none") + "</span></h4>" +
      '<div class="hp-stage">' + (p ? '<img src="' + BASE + esc(p.f) + '" alt="' + esc(p.w || cat().label) + '">' : '<p class="hp-none">No pictures of this.</p>') +
      (l.length > 1 ? '<button type="button" class="hp-arrow hp-prev" data-hp-step="-1" aria-label="Previous picture">&#8249;</button>' +
        '<button type="button" class="hp-arrow hp-next" data-hp-step="1" aria-label="Next picture">&#8250;</button>' : "") +
      "</div>" + '<p class="hp-cap">' + (p ? caption(p) : "") + "</p></section>";
  }

  function paint() {
    light.querySelector(".hp-panes").innerHTML = HOTELS.map(pane).join("");
    light.querySelector(".hp-l-cat").textContent = cat().label;
  }

  function step(h, by) {
    var n = list(h).length;
    if (!n) return;
    active = h;
    at[h] = (at[h] + by + n) % n;
    paint();
  }

  function zoom() {
    if (!light) {
      light = document.createElement("dialog");
      light.className = "hp-light xl-no";
      light.setAttribute("aria-label", "Pictures side by side");
      light.innerHTML = '<div class="hp-l-head"><strong class="hp-l-cat"></strong><span>Side by side. Arrows or arrow keys turn the marked side; click a picture to see it alone.</span>' +
        '<button type="button" class="ew-x" data-hp-shut aria-label="Close">&times;</button></div><div class="hp-panes"></div>';
      document.body.appendChild(light);
      light.addEventListener("click", function (e) {
        var side = e.target.closest("[data-hp-side]"), s = e.target.closest("[data-hp-step]");
        if (e.target.closest("[data-hp-shut]")) { shut(); return; }
        if (!side) return;
        var h = side.getAttribute("data-hp-side");
        if (s) { step(h, +s.getAttribute("data-hp-step")); return; }
        active = h;
        if (e.target.tagName === "IMG") light.querySelector(".hp-panes").classList.toggle("hp-solo");
        Array.prototype.forEach.call(light.querySelectorAll(".hp-pane"), function (el) {
          el.classList.toggle("hp-active", el.getAttribute("data-hp-side") === active);
        });
      });
      light.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { e.preventDefault(); step(active, -1); }
        if (e.key === "ArrowRight") { e.preventDefault(); step(active, 1); }
      });
    }
    light.querySelector(".hp-panes").classList.remove("hp-solo");
    paint();
    if (!light.open) { if (light.showModal) light.showModal(); else light.setAttribute("open", ""); }
  }

  function shut() { if (light && light.open) { if (light.close) light.close(); else light.removeAttribute("open"); } }
  function open() {
    build();
    if (shots) render();
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
    dlg.style.setProperty("--hp-head", dlg.querySelector(".ew-head").offsetHeight + "px");
    dlg.scrollTop = 0;
  }
  function close() { if (dlg && dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); } }
  function fromHash() { if (location.hash === "#hotel-photos") open(); }
})();
