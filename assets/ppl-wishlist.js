/* ==========================================================================
   PetPartyLab Lightweight Local Wishlist + Third-Party App Hook (window.PPLWishlist)
   Zero app cost, instant localStorage sync, ready for Swym/Wishlist Plus adapters
   ========================================================================== */
(function () {
  var STORAGE_KEY = 'ppl_wishlist_v1';
  var externalAdapter = null;

  function safeParse(raw) {
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function getItems() {
    if (externalAdapter && typeof externalAdapter.getItems === 'function') {
      return externalAdapter.getItems();
    }
    try {
      return safeParse(window.localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return [];
    }
  }

  function saveItems(items) {
    if (externalAdapter && typeof externalAdapter.saveItems === 'function') {
      externalAdapter.saveItems(items);
    } else {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch (e) {}
    }
    syncUI();
    window.dispatchEvent(new CustomEvent('ppl:wishlist:change', { detail: { items: items } }));
  }

  function has(handle) {
    if (!handle) return false;
    return getItems().some(function (it) { return it.handle === handle; });
  }

  function toggle(item) {
    if (!item || !item.handle) return false;
    var items = getItems();
    var idx = -1;
    for (var i = 0; i < items.length; i++) {
      if (items[i].handle === item.handle) { idx = i; break; }
    }
    var saved;
    if (idx > -1) {
      items.splice(idx, 1);
      saved = false;
    } else {
      items.unshift({
        handle: String(item.handle),
        title: String(item.title || item.handle),
        url: String(item.url || ('/products/' + item.handle)),
        price: String(item.price || ''),
        image: String(item.image || ''),
        format: String(item.format || ''),
        savedAt: Date.now()
      });
      saved = true;
    }
    saveItems(items);
    window.dispatchEvent(new CustomEvent('ppl:wishlist:toggle', { detail: { item: item, saved: saved } }));
    if (externalAdapter && typeof externalAdapter.onToggle === 'function') {
      externalAdapter.onToggle(item, saved);
    }
    return saved;
  }

  function remove(handle) {
    var items = getItems().filter(function (it) { return it.handle !== handle; });
    saveItems(items);
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderDrawer() {
    var body = document.querySelector('[data-ppl-wishlist-body]');
    if (!body) return;
    var items = getItems();
    if (!items.length) {
      body.innerHTML =
        '<div class="ppl-wl-empty">' +
          '<p style="font-family:var(--ppl-font-serif);font-size:1.8rem;color:var(--ppl-ink);margin:0 0 8px;">Your wishlist is empty</p>' +
          '<p style="margin:0 0 20px;font-size:1.4rem;">Tap the heart icon on any DIY kit or video class to save it for later.</p>' +
          '<a href="/collections/all-kits" class="ppl-btn ppl-btn--primary">Shop All DIY Kits</a>' +
        '</div>';
      return;
    }
    body.innerHTML = items.map(function (it) {
      return (
        '<div class="ppl-wl-item">' +
          (it.image
            ? '<a href="' + esc(it.url) + '"><img class="ppl-wl-item__img" src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy"></a>'
            : '<div class="ppl-wl-item__img"></div>') +
          '<div>' +
            '<a class="ppl-wl-item__title" href="' + esc(it.url) + '">' + esc(it.title) + '</a>' +
            (it.price ? '<div class="ppl-wl-item__price">' + esc(it.price) + '</div>' : '') +
            '<a class="ppl-btn ppl-btn--outline" style="padding:6px 14px;font-size:1.25rem;" href="' + esc(it.url) + '">View Project →</a>' +
          '</div>' +
          '<button type="button" class="ppl-wl-item__remove" data-ppl-wishlist-remove="' + esc(it.handle) + '" aria-label="Remove from wishlist">&times;</button>' +
        '</div>'
      );
    }).join('');
  }

  function syncUI() {
    var items = getItems();
    var count = items.length;
    document.querySelectorAll('[data-ppl-wishlist-count]').forEach(function (el) {
      el.textContent = String(count);
      el.hidden = count === 0;
    });
    document.querySelectorAll('[data-ppl-wishlist-btn]').forEach(function (btn) {
      var handle = btn.getAttribute('data-handle');
      var saved = has(handle);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
      btn.setAttribute('aria-label', saved ? 'Remove from wishlist' : 'Save to wishlist');
    });
    renderDrawer();
  }

  function openDrawer() {
    if (externalAdapter && typeof externalAdapter.open === 'function') {
      externalAdapter.open();
      return;
    }
    renderDrawer();
    var overlay = document.querySelector('[data-ppl-wishlist-overlay]');
    var drawer = document.querySelector('[data-ppl-wishlist-drawer]');
    if (overlay) overlay.classList.add('is-open');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    var overlay = document.querySelector('[data-ppl-wishlist-overlay]');
    var drawer = document.querySelector('[data-ppl-wishlist-drawer]');
    if (overlay) overlay.classList.remove('is-open');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-ppl-wishlist-open]');
    if (openBtn) {
      e.preventDefault();
      openDrawer();
      return;
    }
    var closeBtn = e.target.closest('[data-ppl-wishlist-close], [data-ppl-wishlist-overlay]');
    if (closeBtn) {
      e.preventDefault();
      closeDrawer();
      return;
    }
    var remBtn = e.target.closest('[data-ppl-wishlist-remove]');
    if (remBtn) {
      e.preventDefault();
      remove(remBtn.getAttribute('data-ppl-wishlist-remove'));
      return;
    }
    var toggleBtn = e.target.closest('[data-ppl-wishlist-btn]');
    if (toggleBtn) {
      e.preventDefault();
      e.stopPropagation();
      toggle({
        handle: toggleBtn.getAttribute('data-handle'),
        title: toggleBtn.getAttribute('data-title'),
        url: toggleBtn.getAttribute('data-url'),
        price: toggleBtn.getAttribute('data-price'),
        image: toggleBtn.getAttribute('data-image'),
        format: toggleBtn.getAttribute('data-format')
      });
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) syncUI();
  });

  document.addEventListener('DOMContentLoaded', syncUI);
  document.addEventListener('shopify:section:load', syncUI);

  // Public API + Third-party App adapter hook
  window.PPLWishlist = {
    getItems: getItems,
    has: has,
    toggle: toggle,
    remove: remove,
    open: openDrawer,
    close: closeDrawer,
    sync: syncUI,
    registerAdapter: function (adapter) {
      externalAdapter = adapter || null;
      syncUI();
    }
  };
})();
