/* links.js - turns the places, businesses, apps and agencies named on the hub into links.

   The names and addresses are in links-data.js. An English name goes to the page about it, or failing
   that to its planner card or to a map search. A Chinese name goes to a map search, so it can be shown to
   a driver. A name at the start of a table row or in a small heading also gets a map pin and a photo
   button for its planner card. A publisher named in a sentence goes to its source in the same section.

   It runs once over the page and again on whatever scripts add later (day cards, hotel and sight cards,
   the planner's pop-up). Links, buttons, form fields, page headings, source lists and the planner's own
   controls are left as they are. Add class="xl-no" to anything else that should be left alone, or
   data-link="key" around a short name to send it to one entry. */
(function () {
  "use strict";
  var LIST = window.TRIP_LINKS;
  if (!LIST || !document.createTreeWalker || !window.MutationObserver) return;

  var SKIP = "a, button, summary, select, option, textarea, input, label, svg, script, style, template, code, h1, h2, nav, " +
    ".srcs, .chip, .xl-no, .pl-deck, .pl-bar, .pl-srcs, .pl-kicker, .pl-gallery, .pl-tags, #plan, #sources, #settings, " +
    /* Hong Kong is out of the trip: its hidden pages get nothing added. */
    "#hongkong, [data-hong-kong], [data-daycards=\"hongkong\"], [data-map=\"hongkong\"], [data-map-list=\"hongkong\"], .c-hong_kong";
  var BLOCK = "p, li, td, th, dd, dt, h3, h4, figcaption, blockquote, div, section";
  var CITY = { sh: ["上海", "Shanghai"], bj: ["北京", "Beijing"], sz: ["苏州", "Suzhou"], hz: ["杭州", "Hangzhou"],
    jx: ["嘉兴", "Jiaxing"], xa: ["西安", "Xi'an"], tj: ["天津", "Tianjin"] };
  /* A name is not matched inside a longer word, or inside a longer run of Chinese characters. */
  var WORD = /[A-Za-z0-9À-ɏ]/, HAN = /[㐀-鿿]/;
  function joined(a, b) { return (WORD.test(a) && WORD.test(b)) || (HAN.test(a) && HAN.test(b)); }
  /* The printed brief gets the links without the extra buttons, and has no planner cards to open. */
  var PLAIN = document.body.hasAttribute("data-links-plain");

  /* names by first character, longest first; mixed: Chinese names with digits or letters in them */
  var byKey = {}, index = {}, mixed = [];
  LIST.forEach(function (e) {
    byKey[e.k] = e;
    (e.en || []).forEach(function (n) { add(n, e, "en"); });
    (e.zh || []).forEach(function (n) { add(n, e, "zh"); });
  });
  function add(name, e, lang) {
    var c = name.charAt(0), bucket = index[c] || (index[c] = {});
    (bucket[name] || (bucket[name] = [])).push({ e: e, lang: lang, name: name });
    if (lang === "zh" && /[A-Za-z0-9]/.test(name)) mixed.push(name);
  }
  Object.keys(index).forEach(function (c) {
    var bucket = index[c];
    index[c] = Object.keys(bucket).sort(function (a, b) { return b.length - a.length; }).map(function (n) { return bucket[n]; });
  });

  /* A street address with its number, such as "47 Xinle Road" or "No. 2, Alley 693 Xinhua Road". */
  var ADDRESS = /(?:No\. ?\d+, )?(?:(?:No\.|Lane|Alley) )?\b\d{1,4}(?:[-–]\d{1,4})? (?:(?:North|South|East|West|Middle) )?(?:[A-Z][a-z']+ ){1,3}(?:Road|Street|Lu|Hutong|Lane|Avenue|Xiejie|Dajie|Jie)\b/g;
  function nextAddress(text, from) {
    ADDRESS.lastIndex = from;
    for (var m; (m = ADDRESS.exec(text)); ADDRESS.lastIndex = m.index + 1) {
      var before = text.slice(Math.max(0, m.index - 10), m.index);
      if (/(?:Lines?|Exit|Day|Gate|Terminal|CNY) $|[$:]$|\d[,.] ?$|\d (?:and|or|to) $/.test(before) || /^(?:19|20)\d\d /.test(m[0])) continue;
      return { start: m.index, end: m.index + m[0].length, address: true };
    }
    return null;
  }

  /* The next name or address in the text, from a position on. */
  function find(text, from) {
    var address = nextAddress(text, from), stop = address ? address.start : text.length;
    for (var i = from; i < stop; i++) {
      var list = index[text.charAt(i)];
      if (!list) continue;
      for (var j = 0; j < list.length; j++) {
        var name = list[j][0].name, end = i + name.length;
        if (!text.startsWith(name, i)) continue;
        if (joined(text.charAt(i - 1), name.charAt(0)) || joined(name.charAt(name.length - 1), text.charAt(end))) continue;
        return { start: i, end: end, cands: list[j] };
      }
    }
    return address;
  }

  function group(c) { return c === "bj" || c === "tj" ? "bj" : c === "sh" || c === "sz" || c === "hz" || c === "jx" ? "sh" : null; }

  /* Which city the text around an element is about, if it is about one. */
  function cityOf(el) {
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      var view = n.classList.contains("view");
      var v = n.getAttribute("data-daycards") || n.getAttribute("data-map") || n.getAttribute("data-map-list") || (view ? n.id : "");
      if (v === "beijing" || n.classList.contains("c-beijing")) return "bj";
      if (v === "shanghai" || n.classList.contains("c-shanghai")) return "sh";
      if (view) return null;
    }
    return null;
  }

  /* One entry for a name that was found, or none. */
  function resolve(cands, city, recent, cell, rest) {
    var ok = cands.filter(function (c) {
      var e = c.e;
      if (e.cell && !(cell && cell.textContent.trim() === c.name)) return false;
      if (e.only && e.only !== city) return false;
      if (e.not && e.not === city) return false;
      if (e.own && e.own.indexOf(c.name) >= 0 && group(e.city) !== city) return false;
      if (e.notNext && rest.replace(/^\s+/, "").indexOf(e.notNext) === 0) return false;
      return true;
    });
    if (ok.length < 2) return ok[0] || null;
    if (city) {
      var near = ok.filter(function (c) { return group(c.e.city) === city; });
      if (near.length) ok = near;
      if (ok.length < 2) return ok[0];
    }
    /* the thing the words just before were about, as in "Gulou 鼓楼" */
    for (var i = recent.length - 1; i >= 0; i--) {
      for (var j = 0; j < ok.length; j++) if (ok[j].e.k === recent[i]) return ok[j];
    }
    var paged = ok.filter(function (c) { return c.e.url; });
    return paged.length === 1 ? paged[0] : null;
  }

  /* Is this where a row or a short block names its subject? */
  function leads(parent, el) {
    for (var n = parent.firstChild; n; n = n.nextSibling) {
      if (n === el) return true;
      if (n.nodeType === 1 || n.nodeValue.trim()) return false;
    }
    return false;
  }
  function isName(el) {
    if (el.closest("h3, h4")) return true;
    var strong = el.closest("strong, b"), cell = el.closest("td, th");
    if (cell) {
      if (cell.closest("thead") || cell !== cell.parentElement.firstElementChild) return false;
      return !!strong || !cell.querySelector("strong, b");
    }
    return !!strong && /^(P|LI|DD)$/.test(strong.parentElement.tagName) && leads(strong.parentElement, strong);
  }

  /* The link a publisher already has in the sources of the same section or card. */
  function fromSite(host, sites) {
    return sites.some(function (s) { return s.indexOf(".") < 0 ? host.indexOf(s) >= 0 : host === s || host.slice(-s.length - 1) === "." + s; });
  }
  function sourceNear(el, sites) {
    var dialog = el.closest("#pl-detail");
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      var links = null;
      if (dialog) { if (n === dialog) links = n.querySelectorAll(".pl-links a[href], .pl-srcs a[href]"); }
      else if (n.tagName === "SECTION" || n.tagName === "ARTICLE") links = n.querySelectorAll(".srcs a[href]");
      if (links) for (var i = 0; i < links.length; i++) if (fromSite(links[i].hostname, sites)) return links[i].href;
      if (n === dialog || n.classList.contains("view")) break;
    }
    return null;
  }

  /* Where Apple Maps should look. Without this, a search made from outside China is made around the
     reader and often lands in the wrong place. */
  var NEAR = { sh: "31.2304,121.4737", bj: "39.9042,116.4074", sz: "31.2990,120.5853", hz: "30.2741,120.1551",
    jx: "30.7461,120.7555", xa: "34.3416,108.9398", tj: "39.0842,117.2010" };
  function mapUrl(query, city) {
    return "https://maps.apple.com/?q=" + encodeURIComponent(query) + (NEAR[city] ? "&sll=" + NEAR[city] : "");
  }
  function stationQuery(e, name) {
    var city = CITY[e.city] || ["", ""], zh = e.zh && e.zh[0];
    if (zh) return (/站$/.test(zh) ? zh : zh + "地铁站") + " " + city[0];
    return name + " metro station " + city[1];
  }

  /* mark: "en" or "zh" for the name itself, "x" for the buttons beside it */
  function make(tag, cls, e, mark) {
    var x = document.createElement(tag);
    x.className = "xl " + cls;
    x.setAttribute("data-xl", e.k);
    x.setAttribute("data-xlz", mark);
    return x;
  }
  function link(href, text, cls, e, mark, title) {
    var a = make("a", cls, e, mark);
    a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = text;
    if (title) a.title = title;
    return a;
  }
  function cardButton(id, text, cls, e, mark) {
    var b = make("button", cls, e, mark);
    b.type = "button"; b.textContent = text;
    b.setAttribute("data-card-open", id);
    b.title = "Photos and details";
    return b;
  }
  function iconOnly(x, icon, label) {
    x.innerHTML = window.TripIcon ? window.TripIcon(icon) : "";
    x.setAttribute("aria-label", label);
    x.title = label;
    return x;
  }

  /* The card an element sits in, which its own name should not open again. */
  function ownCard(el) {
    var box = el.closest(".mag-card, .hotel-card, #pl-detail");
    if (!box) return null;
    var dialog = box.id === "pl-detail";
    var mark = box.querySelector(dialog ? ".pl-dactions [data-heart]" : ".pl-open[data-card-open]");
    return mark ? mark.getAttribute(dialog ? "data-heart" : "data-card-open") : null;
  }

  /* The nodes that replace one name, or null to leave it as text. */
  function build(c, text, rest, el, block) {
    var e = c.e, plain = PLAIN || !!el.closest("#brief");
    var card = !plain && window.TripPlanner && e.card && e.card !== ownCard(el) ? e.card : null;
    if (c.lang === "zh") {
      if (e.map) return [link(mapUrl(e.map, e.city), text, "xl-zh", e, "zh", "Open in Apple Maps")];
      return e.url ? [link(e.url, text, "xl-page", e, "zh")] : null;
    }
    /* "East Nanjing Road (2, 10)": a metro station with its lines */
    if (/^\s*\(\d+(\s*,\s*\d+)*\)/.test(rest)) return [link(mapUrl(stationQuery(e, text), e.city), text, "xl-map", e, "en", "Station in Apple Maps")];
    var named = isName(el), href = e.url;
    if (e.from) {
      var near = sourceNear(el, e.from);
      href = named ? e.url || near : near || e.url;
    }
    var out = [];
    if (href) out.push(link(href, text, "xl-page", e, "en"));
    else if (card) out.push(cardButton(card, text, "xl-open", e, "en"));
    else if (e.map) out.push(link(mapUrl(e.map, e.city), text, "xl-map", e, "en", "Search in Apple Maps"));
    else return null;
    if (named && !plain && !el.closest(".mag-card") && !/^'s\b/.test(rest)) {
      var shown = (e.zh || []).some(function (z) { return block.textContent.indexOf(z) >= 0; });
      if (href && e.map && !shown) out.push(iconOnly(link(mapUrl(e.map, e.city), "", "xl-pin", e, "x"), "pin", "Map: " + text));
      if (href && card) out.push(iconOnly(cardButton(card, "", "xl-card", e, "x"), "camera", "Photos and details: " + text));
    }
    return out;
  }

  function swap(node, parts) {
    var box = node.parentNode;
    /* in a flex or grid row, keep the sentence together as one item */
    var frag = /flex|grid/.test(window.getComputedStyle(box).display) ? document.createElement("span") : document.createDocumentFragment();
    parts.forEach(function (p) { frag.appendChild(p); });
    box.replaceChild(frag, node);
  }

  /* Put a name's map and photo buttons after the whole name, not in the middle of it: after its bold
     text and the Chinese name that follows, and after any buttons already there. */
  function beside(name, buttons) {
    var after = name.closest("strong, b") || name;
    var next = after.nextElementSibling;
    if (next && next.classList.contains("zh") && (after.nextSibling === next || !after.nextSibling.textContent.trim())) after = next;
    while (after.nextSibling && after.nextSibling.nodeType === 1 && after.nextSibling.getAttribute("data-xlz") === "x") after = after.nextSibling;
    buttons.forEach(function (x) { after.parentNode.insertBefore(x, after.nextSibling); after = x; });
  }

  function linkText(node) {
    var el = node.parentElement, block = el.closest(BLOCK) || el, raw = node.nodeValue;
    if (el.hasAttribute("data-link")) {
      var forced = byKey[el.getAttribute("data-link")];
      var made = forced && build({ e: forced, lang: HAN.test(raw) ? "zh" : "en" }, raw, "", el, block);
      if (made) { swap(node, made.slice(0, 1)); beside(made[0], made.slice(1)); }
      return;
    }
    var text = raw.replace(/’/g, "'"), hit = find(text, 0);
    if (!hit) return;
    var city = cityOf(el), cell = el.closest("td, th"), done = {}, recent = [];
    /* each name is linked once in a block; two Chinese names of one place each get a link */
    function once(key, mark, name) { return mark === "zh" ? key + " " + name : key + " " + mark; }
    Array.prototype.forEach.call(block.querySelectorAll("[data-xl]"), function (x) {
      done[once(x.getAttribute("data-xl"), x.getAttribute("data-xlz"), x.textContent)] = true;
      recent.push(x.getAttribute("data-xl"));
    });
    var parts = [], at = 0, buttons = [];
    for (; hit; hit = find(text, hit.end)) {
      var name = raw.slice(hit.start, hit.end), made = null;
      if (hit.address) {
        if (city) made = [link(mapUrl(name + ", " + CITY[city][1], city), name, "xl-map", { k: "address" }, "address", "Address in Apple Maps")];
      } else {
        var rest = text.slice(hit.end), c = resolve(hit.cands, city, recent, cell, rest);
        if (!c) continue;
        var id = once(c.e.k, c.lang, name);
        recent.push(c.e.k);
        if (done[id]) continue;
        made = build(c, name, rest, el, block);
        if (made) done[id] = true;
      }
      if (!made) continue;
      parts.push(document.createTextNode(raw.slice(at, hit.start)), made[0]);
      if (made.length > 1) buttons.push([made[0], made.slice(1)]);
      at = hit.end;
    }
    if (!parts.length) return;
    parts.push(document.createTextNode(raw.slice(at)));
    swap(node, parts);
    buttons.forEach(function (b) { beside(b[0], b[1]); });
  }

  /* Scripts wrap runs of Chinese in span.zh, which splits names such as "798艺术区", "纯K" or
     "方砖厂69号": put each of those back into one span. */
  function mend(span) {
    var own = span.firstChild, prev = span.previousSibling, after = span.nextSibling;
    if (!own || own.nodeType !== 3) return;
    var b = prev && prev.nodeType === 3 ? /[A-Za-z0-9]*$/.exec(prev.nodeValue)[0] : "";
    var a = after && after.nodeType === 3 ? /^[A-Za-z0-9]*/.exec(after.nodeValue)[0] : "";
    var more = a && a === after.nodeValue && after.nextSibling && after.nextSibling.nodeType === 1 &&
      after.nextSibling.matches("span.zh") ? after.nextSibling : null;
    if (!a && !b) return;
    var s = own.nodeValue, all = b + s + a + (more ? more.textContent : "");
    mixed.some(function (name) {
      var from = all.indexOf(name), to = from + name.length;
      var touches = from >= 0 && from < b.length + s.length && to > b.length;
      if (!touches || (from >= b.length && to <= b.length + s.length)) return false;
      var lead = Math.max(0, b.length - from), tail = Math.max(0, to - b.length - s.length);
      var rest = tail > a.length ? more.textContent.slice(0, tail - a.length) : "";
      own.nodeValue = b.slice(b.length - lead) + s + a.slice(0, tail) + rest;
      if (lead) prev.nodeValue = prev.nodeValue.slice(0, -lead);
      if (tail) after.nodeValue = after.nodeValue.slice(Math.min(tail, a.length));
      if (rest) more.textContent = more.textContent.slice(rest.length);
      if (rest && !more.textContent) more.remove();
      return true;
    });
  }

  function run(root) {
    if (!root.isConnected || root.closest(SKIP)) return;
    Array.prototype.forEach.call(root.querySelectorAll("span.zh"), mend);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) return n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
        return n.nodeValue.trim().length > 1 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var texts = [], n;
    while ((n = walker.nextNode())) texts.push(n);
    texts.forEach(linkText);
  }

  /* Run over some elements without reacting to our own changes, then watch for the next ones. */
  var observer = new MutationObserver(function (records) {
    var added = [];
    records.forEach(function (r) {
      Array.prototype.forEach.call(r.addedNodes, function (n) {
        var el = n.nodeType === 1 ? n : n.nodeType === 3 ? n.parentElement : null;
        if (el && added.indexOf(el) < 0) added.push(el);
      });
    });
    if (added.length) work(added);
  });
  function work(roots) {
    observer.disconnect();
    try { roots.forEach(run); }
    finally { observer.observe(document.body, { childList: true, subtree: true }); }
  }
  function start() { work([document.body]); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
