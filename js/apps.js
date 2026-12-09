/* Apps view (#apps): each person ticks off the apps they have set up on their own phone.
   The ticks stay in this browser only (localStorage "china27-apps-v1"), so every phone keeps its own list,
   and the counter at the top of the short list follows them. Nothing is sent anywhere. */
(function () {
  "use strict";
  var KEY = "china27-apps-v1";
  var view = document.getElementById("apps");
  if (!view) return;
  var boxes = Array.prototype.slice.call(view.querySelectorAll("input[data-app-done]"));
  if (!boxes.length) return;
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { state = {}; }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* keep the ticks for this visit */ }
  }
  function each(sel, fn) { Array.prototype.forEach.call(view.querySelectorAll(sel), fn); }
  function paint() {
    var done = 0, must = 0, mustDone = 0;
    boxes.forEach(function (b) {
      var on = !!state[b.getAttribute("data-app-done")];
      var card = b.closest("[data-app]");
      b.checked = on;
      if (card) card.classList.toggle("is-done", on);
      if (on) done++;
      if (card && card.hasAttribute("data-must")) { must++; if (on) mustDone++; }
    });
    each("[data-apps-count]", function (el) { el.textContent = done + " of " + boxes.length; });
    each("[data-apps-must]", function (el) { el.textContent = mustDone + " of " + must; });
    each("[data-apps-meter]", function (el) { el.style.width = Math.round(100 * done / boxes.length) + "%"; });
    each("[data-apps-clear]", function (el) { el.hidden = done === 0; });
  }
  view.addEventListener("change", function (e) {
    var b = e.target;
    if (!b.matches || !b.matches("input[data-app-done]")) return;
    state[b.getAttribute("data-app-done")] = b.checked;
    save();
    paint();
  });
  view.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest("[data-apps-clear]")) return;
    state = {};
    save();
    paint();
  });
  paint();
})();
