/* Browser-local display settings shared by the hub and the printable brief. */
(function () {
  "use strict";
  var KEY = "china27-settings-v1";
  var hongKong = /hong[\s_-]*kong|香港|\bpath e\b|\bhk\$|\bHKD\b/i;
  var mainlandCardText = {
    "sh-wander-tx-huaihai": {
      hook: "A warehouse-style mall with chrome surfaces, pop-ups and art exhibitions on the Huaihai Road shopping stretch."
    },
    "sh-night-bar-leone-sinan-mansions": {
      hook: "Italian-style aperitivo cocktails and mortadella focaccia at Bar Leone in Shanghai's Sinan Mansions."
    },
    "sh-event-longhua-temple-fair-2027": {
      event_dates: "Annual on the 3rd day of the 3rd lunar month, which falls on Friday 9 April 2027. The event programme is still pending."
    }
  };
  var state = { hideHongKong: true };
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || "null")); } catch (e) { /* use defaults */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* keep the setting for this page */ }
  }
  function hasHongKong(value) { return hongKong.test(String(value || "")); }
  function showCity(city) { return !state.hideHongKong || city !== "hong_kong"; }
  function showPath(id) { return !state.hideHongKong || (id !== "E" && id !== "hk-sh"); }
  function showContent(parts) { return !state.hideHongKong || !hasHongKong(parts.join(" ")); }
  function text(value) {
    if (!state.hideHongKong || !hasHongKong(value)) return value;
    return String(value).split(/(?<=[.!?])\s+(?=[A-Z“‘])/).filter(function (part) { return !hasHongKong(part); }).join(" ");
  }

  window.TripSettings = {
    hidden: function () { return state.hideHongKong; },
    showCity: showCity,
    showPath: showPath,
    showContent: showContent,
    setHidden: function (hidden) {
      state.hideHongKong = !!hidden;
      save();
      document.dispatchEvent(new Event("trip:settings"));
    },
    text: text,
    cardText: function (card, field, value) {
      var alternate = mainlandCardText[card.id];
      return state.hideHongKong && alternate && alternate[field] || text(value === undefined ? card[field] : value);
    }
  };
})();
