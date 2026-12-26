/*
  Talk map: clicking (or Enter / Space on) a pin shows only the talks given
  in that city in the timeline below; clicking it again, or "Show all", resets.
  The map itself is drawn at build time (layouts/partials/talk-map.html).
*/
(function () {
  "use strict";

  document.querySelectorAll("[data-talk-map]").forEach(function (root) {
    var pins = root.querySelectorAll(".tm-pin");
    var text = root.querySelector("[data-tm-text]");
    var clear = root.querySelector("[data-tm-clear]");
    var list = document.querySelector(".timeline");
    if (!list || !pins.length) return;
    var items = list.querySelectorAll(".tl-item");
    var idle = text.textContent;
    var current = "";

    function show(key, name, n) {
      current = key;
      pins.forEach(function (p) { p.setAttribute("aria-pressed", String(p.dataset.place === key)); });
      list.classList.toggle("is-filtered", !!key);
      items.forEach(function (li) { li.classList.toggle("is-match", !key || li.dataset.place === key); });
      text.textContent = key ? name + ": " + n + " talk" + (n > 1 ? "s" : "") : idle;
      clear.hidden = !key;
    }
    function toggle(p) {
      if (current === p.dataset.place) show("");
      else show(p.dataset.place, p.dataset.name, +p.dataset.n);
    }

    pins.forEach(function (p) {
      p.addEventListener("click", function () { toggle(p); });
      p.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(p); }
      });
    });
    clear.addEventListener("click", function () { show(""); });
  });
})();
