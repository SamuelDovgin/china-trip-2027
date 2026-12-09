/* Line icons for the hub, drawn for this site (24 x 24, stroke = currentColor).
   Injects one hidden SVG sprite and exposes window.TripIcon(name, extraClass, label). */
(function () {
  "use strict";
  var I = {
    /* card types and day slots */
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.2 4L17 12H5"/>',
    walk: '<path d="M8 3.5c1.6 0 2.5 1.7 2.5 3.7S9.4 11 8 11 5.5 9.2 5.5 7.2 6.4 3.5 8 3.5z"/><path d="M6.4 13.6h3.2l-.3 2.3a1.6 1.6 0 0 1-3.2-.1z"/><path d="M16 8.5c1.6 0 2.5 1.7 2.5 3.7S17.4 16 16 16s-2.5-1.8-2.5-3.8S14.4 8.5 16 8.5z"/><path d="M14.4 18.6h3.2l-.3 1.9a1.6 1.6 0 0 1-3.2-.1z"/>',
    bowl: '<path d="M3.5 11.5h17"/><path d="M4 11.5a8 8 0 0 0 16 0"/><path d="M9 21h6"/><path d="M14.5 3l-3.5 7"/><path d="M19 4l-5 6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    mountain: '<path d="M2.5 20l7-11.5 4 6 2.5-3.5L22 20z"/><circle cx="17" cy="6" r="2"/>',
    temple: '<path d="M2.5 9.5c3.5 0 6.5-2 9.5-5.5 3 3.5 6 5.5 9.5 5.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/><path d="M2 20h20"/>',
    bed: '<path d="M3 18.5V6.5"/><path d="M3 13.5h18v5"/><path d="M21 13.5a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.8" r="1.6"/>',
    party: '<path d="M4 20.5l4.2-12.3 8.1 8.1z"/><path d="M13 4.5l.8 2"/><path d="M19.5 9l1.8-.9"/><path d="M16.8 4l-.9 2.8"/><path d="M19.8 13.2l-2.2.4"/><path d="M10.5 3.5l.2 1"/>',
    /* tags and facts */
    cup: '<path d="M4 8.5h13v4.5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10.5h1.3a2.3 2.3 0 0 1 0 4.6H16.6"/><path d="M8 3.5c-.8 1 .8 2 0 3"/><path d="M12 3.5c-.8 1 .8 2 0 3"/>',
    cocktail: '<path d="M4 4.5h16L12 13z"/><path d="M12 13v7"/><path d="M8 20.5h8"/><path d="M15.5 4.5l2.5-2"/>',
    bag: '<path d="M5 8h14l-1 12.5H6z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
    building: '<rect x="4.5" y="3" width="15" height="18" rx="1"/><path d="M8.5 7h2M13.5 7h2M8.5 11h2M13.5 11h2M8.5 15h2M13.5 15h2"/><path d="M11 21v-2.5h2V21"/>',
    stall: '<path d="M3 9.5L5 4h14l2 5.5"/><path d="M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12.5V20h14v-7.5"/><path d="M9.5 20v-4.5h5V20"/>',
    frame: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M7 16.5l3.8-4.8 2.9 2.9 1.9-1.9 2.4 3.8"/><circle cx="9" cy="8.6" r="1.2"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
    boat: '<path d="M3 15h18l-2.4 4H5.4z"/><path d="M12 15V3.5"/><path d="M12 4.5l6 8.5h-6"/><path d="M12 7.5l-4.5 5.5H12"/><path d="M2.5 21.5c1.6 0 1.6-.8 3.2-.8s1.6.8 3.2.8 1.6-.8 3.2-.8 1.6.8 3.2.8 1.6-.8 3.2-.8 1.6.8 2.5.8"/>',
    leaf: '<path d="M5 19c0-8 5-13.5 15-15-1 10-6.5 15-15 15z"/><path d="M5 19l8.5-8.5"/>',
    train: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 10.5h12"/><path d="M9 14h.01M15 14h.01" stroke-width="2.6"/><path d="M8.5 21l2-4M15.5 21l-2-4"/>',
    car: '<path d="M3 17v-4l2.2-5.2A2 2 0 0 1 7 6.5h10a2 2 0 0 1 1.8 1.3L21 13v4z"/><path d="M3 13h18"/><circle cx="7.2" cy="17.4" r="1.8"/><circle cx="16.8" cy="17.4" r="1.8"/>',
    steering: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4"/><path d="M3.4 10.5h6.2M14.4 10.5h6.2M12 14.4V21"/>',
    ferry: '<path d="M4 14.5h16l-2 4.5H6z"/><path d="M7 14.5V10h10v4.5"/><path d="M9.5 10V7h5v3"/><path d="M12 7V4.5"/><path d="M2.5 21.5c1.6 0 1.6-.8 3.2-.8s1.6.8 3.2.8 1.6-.8 3.2-.8 1.6.8 3.2.8 1.6-.8 3.2-.8 1.6.8 2.5.8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.4c-.6-.9-1.6-1.4-3-1.4-1.7 0-3 .9-3 2.1 0 2.9 6 1.4 6 4.4 0 1.3-1.3 2.2-3 2.2-1.4 0-2.6-.6-3.1-1.5"/><path d="M12 6.3v11.4"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14.5 7v1.2M14.5 11.4v1.2M14.5 15.8V17"/>',
    umbrella: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6a2 2 0 0 1-4 0"/><path d="M12 3v.01"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6v.01" stroke-width="2.6"/>',
    heart: '<path d="M12 20s-7.4-4.5-9.1-9.3C1.7 7.2 4 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.2 0 5.5 3.2 4.3 6.7C19.4 15.5 12 20 12 20z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/>',
    sparkle: '<path d="M11 3.5l1.8 5.2 5.2 1.8-5.2 1.8L11 17.5l-1.8-5.2L4 10.5l5.2-1.8z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    fan: '<path d="M12 20.5L3.4 9.8a11.2 11.2 0 0 1 17.2 0z"/><path d="M12 20.5L8.2 6M12 20.5L15.8 6M12 20.5V5.3"/>',
    music: '<path d="M9 18V5.5l11-2v12.8"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16.3" r="2.5"/>',
    gem: '<path d="M6.5 3.5h11l3.5 5.5L12 20.5 3 9z"/><path d="M3 9h18"/><path d="M9.5 3.5L12 9l2.5-5.5"/><path d="M12 20.5L9 9M12 20.5L15 9"/>',
    shirt: '<path d="M8.5 3.5L3.5 6.3l1.9 4 2.1-1v11.2h9V9.3l2.1 1 1.9-4-5-2.8c-.6 1.4-1.9 2.3-3.5 2.3s-2.9-.9-3.5-2.3z"/>',
    star: '<path d="M12 3.2l2.7 5.5 6 .9-4.3 4.2 1 6L12 17l-5.4 2.8 1-6-4.3-4.2 6-.9z"/>',
    link: '<path d="M14 4h6v6"/><path d="M20 4l-8.5 8.5"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 15h6M9 18h4"/>',
    download: '<path d="M12 4v11"/><path d="M7 10.5l5 5 5-5"/><path d="M5 20h14"/>',
    upload: '<path d="M12 16V5"/><path d="M7 9.5l5-5 5 5"/><path d="M5 20h14"/>',
    copy: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v9.5a1 1 0 0 0 1 1h3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3"/>',
    arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    up: '<path d="M6 15l6-6 6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    filter: '<path d="M4 5h16l-6 7.2v5.8l-4 2v-7.8z"/>',
    settings: '<path d="M4 6h5m4 0h7M4 12h10m4 0h2M4 18h2m4 0h10"/><circle cx="11" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
    swap: '<path d="M7 20V4"/><path d="M3 8l4-4 4 4"/><path d="M17 4v16"/><path d="M13 16l4 4 4-4"/>',
    trash: '<path d="M4 7h16"/><path d="M9.5 7V4h5v3"/><path d="M6 7l1 13h10l1-13"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    warn: '<path d="M12 3.5l9.5 17h-19z"/><path d="M12 10v5"/><path d="M12 17.8v.01" stroke-width="2.6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17"/><path d="M8 3v4M16 3v4"/><path d="M7.5 13.5h2M11 13.5h2M14.5 13.5h2M7.5 17h2M11 17h2"/>',
    wallet: '<rect x="3" y="6.5" width="18" height="13" rx="2"/><path d="M3 10.5h18"/><path d="M16 15h2"/><path d="M6 6.5l9-3 1 3"/>',
    passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10.5" r="3"/><path d="M9 16.5h6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H19v-5"/>',
    plane: '<path d="M21 15.5l-8-4.2V5.2a1.5 1.5 0 0 0-3 0v6.1l-8 4.2v2.1l8-2.3v4.2l-2 1.5v1.6l3.5-1 3.5 1v-1.6L13 19.5v-4.2l8 2.3z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    /* the Apps view: data, chat, translation and scan-to-pay */
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.8 12.6a9.2 9.2 0 0 1 12.4 0"/><path d="M9.1 16.1a4.4 4.4 0 0 1 5.8 0"/><path d="M12 19.6v.01" stroke-width="2.6"/>',
    chat: '<path d="M4 4.5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H10l-5 4v-4H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z"/><path d="M7.5 9h9M7.5 12.5h6"/>',
    translate: '<path d="M3.5 5.5h9"/><path d="M8 3.5v2"/><path d="M10.5 5.5c-.6 3.6-3 6.4-6.5 8"/><path d="M5.8 8.8c1.3 1.9 3 3.4 5 4.4"/><path d="M12.5 20.5l4.2-9.5 4.3 9.5"/><path d="M14 17.2h5.4"/>',
    qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 20.5h1.5M20.5 14v1.5"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.2 14.4a4.8 4.8 0 0 1 6.3 4.6"/>',
    route: '<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.6"/>',
    dot: '<circle cx="12" cy="12" r="3"/>',
    /* the three cities */
    gate: '<path d="M2.5 6.5c3.5 0 6.5-1.3 9.5-3.3 3 2 6 3.3 9.5 3.3"/><path d="M4 9.5h16"/><path d="M6 9.5V21M18 9.5V21"/><path d="M10 9.5v5M14 9.5v5"/><path d="M6 14.5h12"/>',
    tower: '<path d="M12 2v3.2"/><circle cx="12" cy="8.2" r="3"/><circle cx="12" cy="15.2" r="1.8"/><path d="M12 11.2v2.2"/><path d="M9.6 10l-2.6 11M14.4 10l2.6 11"/><path d="M5.5 21h13"/>',
    sail: '<path d="M4.5 18h15l-2.2 3H6.7z"/><path d="M12 18V3"/><path d="M12 4c3.2 1.2 5.4 4.6 6.2 10H12"/><path d="M12 7.4h3.4M12 10.6h5.2"/><path d="M12 6c-2.4 1.6-3.8 4.4-4.2 8H12"/>'
  };
  var NS = "http://www.w3.org/2000/svg";
  function inject() {
    if (document.getElementById("trip-icon-sprite")) return;
    var host = document.createElement("div");
    host.innerHTML = '<svg xmlns="' + NS + '" id="trip-icon-sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">' +
      Object.keys(I).map(function (k) { return '<symbol id="ic-' + k + '" viewBox="0 0 24 24">' + I[k] + "</symbol>"; }).join("") + "</svg>";
    document.body.insertBefore(host.firstChild, document.body.firstChild);
  }
  if (document.body) inject(); else document.addEventListener("DOMContentLoaded", inject);
  window.TripIcon = function (name, cls, label) {
    var n = I[name] ? name : "dot";
    return '<svg class="ic' + (cls ? " " + cls : "") + '"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') +
      ' focusable="false"><use href="#ic-' + n + '"/></svg>';
  };
  window.TripIcon.names = Object.keys(I);
  /* Fill every empty element that carries data-icon="name" (used in the page's own HTML). A heading or link
     with text keeps its text: there data-icon only names the icon that wayfinding.js puts in front of it. */
  function paint(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll("[data-icon]"), function (el) {
      if (!el.firstElementChild && !el.textContent.trim()) el.innerHTML = window.TripIcon(el.getAttribute("data-icon"));
    });
  }
  window.TripIcon.paint = paint;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { paint(); });
  else paint();
})();
