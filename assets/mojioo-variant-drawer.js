/* Mojioo variant drawer picker: turns Dawn variant radios into select boxes + dark drawer list */
(function () {
  var CHECK = '<svg class="mj-drawer__check" viewBox="0 0 12 10" aria-hidden="true"><path d="M1 5l3.5 3.5L11 1.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function labelText(fs, radio) {
    var lab = fs.querySelector('label[for="' + radio.id + '"]');
    var txt = lab ? lab.textContent : radio.value;
    return (txt || radio.value).replace(/Variant sold out or unavailable/g, "").trim() || radio.value;
  }

  function init(root) {
    if (!root || root.dataset.mjYarn === "true") return;
    if (root.querySelector(".mj-picker-wrap")) return; // already enhanced
    var fieldsets = [].slice.call(root.querySelectorAll("fieldset.product-form__input"));
    if (!fieldsets.length) return;
    root.classList.add("mj-variant-hidden");
    // drop stale overlays from a previous render of the same root
    var rid = root.id || "variant-selects";
    [].slice.call(document.querySelectorAll('.mj-drawer__overlay[data-mj-for="' + rid + '"]')).forEach(function (o) { o.remove(); });

    var wrap = document.createElement("div");
    wrap.className = "mj-picker-wrap";
    root.insertBefore(wrap, root.firstChild);

    var refreshers = [];

    fieldsets.forEach(function (fs) {
      var legend = fs.querySelector("legend");
      var name = legend ? legend.textContent.trim() : "Option";
      var radios = [].slice.call(fs.querySelectorAll('input[type="radio"]'));

      var picker = document.createElement("div");
      picker.className = "mj-picker";
      picker.innerHTML =
        '<span class="mj-picker__label">' + esc(name) + '</span>' +
        '<button type="button" class="mj-picker__btn" aria-haspopup="listbox" aria-expanded="false">' +
        '<span class="mj-picker__value"></span>' +
        '<svg class="mj-picker__chev" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>' +
        "</button>";
      wrap.appendChild(picker);

      var btn = picker.querySelector(".mj-picker__btn");
      var valEl = picker.querySelector(".mj-picker__value");

      var overlay = document.createElement("div");
      overlay.className = "mj-drawer__overlay";
      overlay.dataset.mjFor = rid;
      var panel = document.createElement("div");
      panel.className = "mj-drawer__panel";
      panel.setAttribute("role", "listbox");
      panel.innerHTML = '<div class="mj-drawer__title">' + esc(name) + '</div><ul class="mj-drawer__list"></ul>';
      var list = panel.querySelector(".mj-drawer__list");
      overlay.appendChild(panel);
      document.body.appendChild(overlay);

      var items = [];
      radios.forEach(function (r) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.className = "mj-drawer__opt";
        b.innerHTML = CHECK + "<span>" + esc(labelText(fs, r)) + "</span>";
        li.appendChild(b);
        list.appendChild(li);
        items.push({ radio: r, opt: b });
        b.addEventListener("click", function () {
          if (r.disabled) return;
          r.checked = true;
          r.dispatchEvent(new Event("change", { bubbles: true }));
          refresh();
          close();
        });
      });

      function refresh() {
        var sel = radios.filter(function (r) { return r.checked; })[0] || radios[0];
        if (sel) valEl.textContent = labelText(fs, sel);
        items.forEach(function (it) {
          it.opt.classList.toggle("is-selected", it.radio.checked);
          it.opt.classList.toggle("is-unavailable", it.radio.disabled);
        });
      }
      function open() {
        refresh();
        overlay.classList.add("is-open");
        panel.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      }
      function close() {
        overlay.classList.remove("is-open");
        panel.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }

      btn.addEventListener("click", function (e) { e.preventDefault(); open(); });
      overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
      radios.forEach(function (r) { r.addEventListener("change", refresh); });

      refreshers.push(refresh);
      refresh();
    });

    function refreshAll() { refreshers.forEach(function (f) { f(); }); }
    root.addEventListener("change", refreshAll);
    try {
      var mo = new MutationObserver(refreshAll);
      fieldsets.forEach(function (fs) {
        mo.observe(fs, { subtree: true, attributes: true, attributeFilter: ["disabled", "checked", "class"] });
      });
    } catch (e) {}
  }

  function boot() {
    [].slice.call(document.querySelectorAll("variant-selects")).forEach(init);
  }

  // Watchdog: if the drawer could not be built for a variant block, reveal the native controls.
  function watchdog() {
    [].slice.call(document.querySelectorAll("variant-selects")).forEach(function (root) {
      if (root.dataset.mjYarn === "true") return;
      var hasFields = root.querySelector("fieldset.product-form__input");
      var hasPicker = root.querySelector(".mj-picker-wrap");
      if (hasFields && !hasPicker) root.classList.add("mj-fallback");
      else root.classList.remove("mj-fallback");
    });
  }

  function start() { boot(); setTimeout(watchdog, 2500); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  document.addEventListener("shopify:section:load", start);
  setInterval(boot, 900);
})();
