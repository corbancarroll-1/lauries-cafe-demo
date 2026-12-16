/* Weekly specials board from data/specials.json. Uses textContent only (no HTML injection). */
(function () {
  "use strict";
  var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  document.addEventListener("DOMContentLoaded", function () {
    var board = document.querySelector("[data-specials]");
    if (!board || !window.fetch) return;
    fetch("data/specials.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("specials"); return r.json(); })
      .then(function (d) {
        if (!d || !DATE_RE.test(d.weekOf) || !Array.isArray(d.items)) return;
        var start = new Date(d.weekOf + "T12:00:00");
        var end = new Date(start.getTime() + 5 * 864e5);
        var opts = { month: "long", day: "numeric", year: "numeric" };
        var label = board.querySelector("[data-specials-week]");
        label.textContent = "Week of " + start.toLocaleDateString("en-US", opts) + " (Mon–Sat " +
          start.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + "–" + end.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ")";
        var stale = (Date.now() - start.getTime()) / 864e5 > 8;
        var list = board.querySelector("[data-specials-list]");
        list.textContent = "";
        d.items.slice(0, 12).forEach(function (it) {
          if (!it || typeof it.label !== "string" || typeof it.text !== "string") return;
          var li = document.createElement("li");
          var dt = document.createElement("h3"); dt.textContent = it.label.slice(0, 60);
          var dd = document.createElement("p"); dd.textContent = it.text.slice(0, 300);
          li.appendChild(dt); li.appendChild(dd); list.appendChild(li);
        });
        board.querySelector("[data-specials-stale]").hidden = !stale;
        list.hidden = stale;
      })
      .catch(function () { /* keep the static board */ });
  });
})();
