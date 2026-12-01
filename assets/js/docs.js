/* Docs pages: copy buttons on code blocks, the mobile sidebar, and
   highlighting the current section in "On this page". */
(function () {
  // Copy: for terminal blocks, only the commands (no "$ ", no output).
  document.querySelectorAll(".code-block .copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.closest(".code-block");
      var code = block.querySelector("code");
      if (!code || !navigator.clipboard) return;
      var text = block.dataset.lang === "console"
        ? Array.prototype.map.call(code.querySelectorAll(".c-cmd"), function (c) { return c.textContent; }).join("\n")
        : code.textContent;
      navigator.clipboard.writeText(text.trim()).then(function () {
        btn.textContent = "copied";
        btn.classList.add("done");
        setTimeout(function () { btn.textContent = "copy"; btn.classList.remove("done"); }, 1600);
      });
    });
  });

  // Sidebar toggle (only acts on narrow screens, where the nav is collapsed).
  var side = document.querySelector(".docs-side");
  var menu = document.querySelector(".docs-menu");
  if (side && menu) {
    menu.addEventListener("click", function () {
      var open = side.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
    });
  }

  // On this page: mark the last heading scrolled past.
  var links = document.querySelectorAll(".docs-toc a");
  if (!links.length || !("IntersectionObserver" in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var headings = Array.prototype.filter.call(document.querySelectorAll(".docs-body h2[id]"), function (h) { return byId[h.id]; });
  var mark = function () {
    var current = headings[0];
    headings.forEach(function (h) { if (h.getBoundingClientRect().top < 120) current = h; });
    links.forEach(function (a) { a.classList.toggle("active", current && a === byId[current.id]); });
  };
  var io = new IntersectionObserver(mark, { rootMargin: "-80px 0px -60% 0px" });
  headings.forEach(function (h) { io.observe(h); });
  mark();
})();
