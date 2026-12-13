/* tables.js - on phones, the wide tables on the city, hotels, guide, flights, getting-ready, apps and two-cities pages read as a stack of
   rows instead of scrolling sideways. This marks each row's first cell as its title and gives the other
   cells their column heading; css/tables.css does the layout. A new wide table on these pages is picked
   up by itself. */
(function () {
  "use strict";
  var VIEWS = ["beijing", "shanghai", "hotels", "guide", "flights", "ready", "apps", "twocities", "restaurants"];
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  function mark(table) {
    var head = table.tHead && table.tHead.rows[table.tHead.rows.length - 1];
    if (!head) return;
    var names = Array.prototype.map.call(head.cells, function (th) { return th.textContent.replace(/\s+/g, " ").trim(); });
    each(table.tBodies, function (body) {
      each(body.rows, function (row) {
        if (row.cells.length === 1 && row.cells[0].colSpan > 1) { row.classList.add("tbl-group"); return; }
        var column = 0;
        each(row.cells, function (cell) {
          if (column === 0) cell.classList.add("tbl-title");
          else if (names[column]) cell.setAttribute("data-label", names[column]);
          column += cell.colSpan;
        });
      });
    });
    table.classList.add("tbl-cards");
    /* no heading over the first column: the rows are compared across the others, so one value to a line */
    if (!names[0]) table.classList.add("tbl-compare");
    table.parentNode.classList.add("tbl-cards-wrap");
  }

  VIEWS.forEach(function (id) {
    var view = document.getElementById(id);
    if (view) each(view.querySelectorAll(".scroll-x > table.tbl.wide"), mark);
  });
})();
