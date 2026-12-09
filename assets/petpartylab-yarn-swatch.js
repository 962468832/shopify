/* PetPartyLab Yarn Swatch & Size Accordion v1.0 */
(function () {
  var PALETTES = {"cloudloft": [{"name": "Ivory White", "key": "ivory white", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-01-Ivory_White.jpg?v=1796716140&width=160"}, {"name": "Sand Beige", "key": "sand beige", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-02-Sand_Beige.jpg?v=1796716140&width=160"}, {"name": "Coral Orange", "key": "coral orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-03-Coral_Orange.jpg?v=1796716140&width=160"}, {"name": "Midnight Blue", "key": "midnight blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-04-Midnight_Blue.jpg?v=1796716140&width=160"}, {"name": "Forest Green", "key": "forest green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-05-Forest_Green.jpg?v=1796716140&width=160"}, {"name": "Slate Grey", "key": "slate grey", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-06-Slate_Grey.jpg?v=1796716140&width=160"}, {"name": "Berry Purple", "key": "berry purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-07-Berry_Purple.jpg?v=1796716140&width=160"}, {"name": "Blush Pink", "key": "blush pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-08-Blush_Pink.jpg?v=1796716140&width=160"}, {"name": "Amber Orange", "key": "amber orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-09-Amber_Orange.jpg?v=1796716157&width=160"}, {"name": "Neon Green", "key": "neon green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-10-Neon_Green.jpg?v=1796716157&width=160"}, {"name": "Charcoal Black", "key": "charcoal black", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-11-Charcoal_Black.jpg?v=1796716157&width=160"}, {"name": "Olive Green", "key": "olive green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-12-Olive_Green.jpg?v=1796716157&width=160"}, {"name": "Burgundy Red", "key": "burgundy red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-13-Burgundy_Red.jpg?v=1796716157&width=160"}, {"name": "Denim Blue", "key": "denim blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-14-Denim_Blue.jpg?v=1796716157&width=160"}, {"name": "Glacier Blue", "key": "glacier blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-15-Glacier_Blue.jpg?v=1796716157&width=160"}, {"name": "Deep Red", "key": "deep red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-16-Deep_Red.jpg?v=1796716157&width=160"}, {"name": "Deep Purple", "key": "deep purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-17-Deep_Purple.jpg?v=1796716157&width=160"}, {"name": "Caramel Brown", "key": "caramel brown", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-18-Caramel_Brown.jpg?v=1796716157&width=160"}, {"name": "Lemon Yellow", "key": "lemon yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-19-Lemon_Yellow.jpg?v=1796716178&width=160"}, {"name": "Peach Pink", "key": "peach pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-20-Peach_Pink.jpg?v=1796716178&width=160"}, {"name": "Golden Yellow", "key": "golden yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-21-Golden_Yellow.jpg?v=1796716178&width=160"}, {"name": "Classic Red", "key": "classic red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-22-Classic_Red.jpg?v=1796716178&width=160"}], "puffy": [{"name": "Ivory White", "key": "ivory white", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-01_Ivory_White.jpg?v=1796716178&width=160"}, {"name": "Pearl Apricot", "key": "pearl apricot", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-02_Pearl_Apricot.jpg?v=1796716178&width=160"}, {"name": "Pale Green", "key": "pale green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-03_Pale_Green.jpg?v=1796716178&width=160"}, {"name": "Aqua Green", "key": "aqua green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-04_Aqua_Green.jpg?v=1796716178&width=160"}, {"name": "Emerald Green", "key": "emerald green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-05_Emerald_Green.jpg?v=1796716178&width=160"}, {"name": "Glacier Blue", "key": "glacier blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-06_Glacier_Blue.jpg?v=1796716178&width=160"}, {"name": "Tiffany Blue", "key": "tiffany blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-07_Tiffany_Blue.jpg?v=1796716198&width=160"}, {"name": "Lake Blue", "key": "lake blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-08_Lake_Blue.jpg?v=1796716198&width=160"}, {"name": "Pale Yellow", "key": "pale yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-09_Pale_Yellow.jpg?v=1796716197&width=160"}, {"name": "Lemon Yellow", "key": "lemon yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-10_Lemon_Yellow.jpg?v=1796716198&width=160"}, {"name": "Golden Yellow", "key": "golden yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-11_Golden_Yellow.jpg?v=1796716198&width=160"}, {"name": "Amber Orange", "key": "amber orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-12_Amber_Orange.jpg?v=1796716198&width=160"}, {"name": "Sunny Orange", "key": "sunny orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-13_Sunny_Orange.jpg?v=1796716198&width=160"}, {"name": "Autumn Yellow", "key": "autumn yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-14_Autumn_Yellow.jpg?v=1796716198&width=160"}, {"name": "Vibrant Orange", "key": "vibrant orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-15_Vibrant_Orange.jpg?v=1796716198&width=160"}, {"name": "Classic Red", "key": "classic red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-16_Classic_Red.jpg?v=1796716198&width=160"}, {"name": "Rose Pink", "key": "rose pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-17_Rose_Pink.jpg?v=1796716274&width=160"}, {"name": "Caramel Brown", "key": "caramel brown", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-18_Caramel_Brown.jpg?v=1796716274&width=160"}, {"name": "Burgundy Purple", "key": "burgundy purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-19_Burgundy_Red.jpg?v=1796716274&width=160"}, {"name": "Deep Purple", "key": "deep purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-20_Deep_Purple.jpg?v=1796716274&width=160"}, {"name": "Berry Purple", "key": "berry purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-21_Berry_Purple.jpg?v=1796716274&width=160"}, {"name": "Peach Pink", "key": "peach pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-22_Peach_Pink.jpg?v=1796716274&width=160"}, {"name": "Slate Grey", "key": "slate grey", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-23_Slate_Grey.jpg?v=1796716274&width=160"}, {"name": "Charcoal Grey", "key": "charcoal grey", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-24_Charcoal_Grey.jpg?v=1796716274&width=160"}]};
  window.__pplSwatchState = window.__pplSwatchState || {};

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[_\-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pretty(s) {
    return String(s || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function getForm(formId, wrap) {
    if (formId) {
      var f = document.getElementById(formId);
      if (f) return f;
    }
    var scope = wrap.closest('product-info, section, .product__info-wrapper') || document;
    return scope.querySelector('form[action*="/cart/add"]');
  }

  function ensureHiddenInput(form, id, propName) {
    if (!form) return null;
    var el = form.querySelector('#' + id);
    if (!el) {
      el = document.createElement('input');
      el.type = 'hidden';
      el.id = id;
      el.name = propName;
      el.disabled = true;
      form.appendChild(el);
    }
    return el;
  }

  function initWrap(wrap) {
    if (!wrap || wrap.dataset.mjBound === '1') return;
    var sectionId = wrap.dataset.section || 'default';
    var vsId = 'variant-selects-' + sectionId;
    var vs = document.getElementById(vsId);
    if (!vs) return;

    wrap.dataset.mjBound = '1';
    var slotsCount = parseInt(wrap.dataset.slots || '1', 10) === 2 ? 2 : 1;
    var paletteKey = wrap.dataset.palette === 'puffy' ? 'puffy' : 'cloudloft';
    var palette = PALETTES[paletteKey] || PALETTES.cloudloft;
    var formId = wrap.dataset.productFormId || '';

    var state = window.__pplSwatchState[sectionId];
    if (!state) {
      state = {
        slot1: null,
        slot2: null,
        activeSlot: 1,
        gridOpen: true,
        openAccs: {}
      };
      window.__pplSwatchState[sectionId] = state;
    }

    // Build static skeleton once (lives OUTSIDE <variant-selects> so Dawn AJAX never destroys it!)
    wrap.innerHTML =
      '<div class="mj-sw-section">' +
        '<button type="button" class="mj-sw-toggle" aria-expanded="true">' +
          '<span class="mj-sw-toggle-left">' +
            '<span class="mj-sw-title">COLOURS</span>' +
            '<span class="mj-sw-cur"></span>' +
          '</span>' +
          '<span class="mj-sw-caret" aria-hidden="true">&#9660;</span>' +
        '</button>' +
        '<div class="mj-sw-collapsible">' +
          '<div class="mj-slot-bar"></div>' +
          '<div class="mj-sw-grid"></div>' +
          '<div class="mj-hint"></div>' +
        '</div>' +
      '</div>' +
      '<div class="mj-size-accs"></div>';

    var toggleBtn = wrap.querySelector('.mj-sw-toggle');
    var curEl = wrap.querySelector('.mj-sw-cur');
    var collapsible = wrap.querySelector('.mj-sw-collapsible');
    var slotBar = wrap.querySelector('.mj-slot-bar');
    var gridEl = wrap.querySelector('.mj-sw-grid');
    var hintEl = wrap.querySelector('.mj-hint');
    var accsEl = wrap.querySelector('.mj-size-accs');

    toggleBtn.addEventListener('click', function () {
      state.gridOpen = !state.gridOpen;
      toggleBtn.setAttribute('aria-expanded', state.gridOpen ? 'true' : 'false');
      collapsible.classList.toggle('is-collapsed', !state.gridOpen);
    });

    function getLiveVS() {
      return document.getElementById(vsId);
    }

    function getFieldsets() {
      var live = getLiveVS();
      if (!live) return [];
      return [].slice.call(live.querySelectorAll('fieldset.product-form__input'));
    }

    function findColorFieldset() {
      var fss = getFieldsets();
      for (var i = 0; i < fss.length; i++) {
        var leg = fss[i].querySelector('legend');
        var nm = leg ? leg.textContent.toLowerCase() : '';
        if (nm.indexOf('color') !== -1 || nm.indexOf('colour') !== -1) return fss[i];
      }
      return fss[0] || null;
    }

    function getSizeFieldsets() {
      var cfs = findColorFieldset();
      return getFieldsets().filter(function (fs) { return fs !== cfs; });
    }

    function findSwatchByKey(k) {
      var nk = norm(k);
      for (var i = 0; i < palette.length; i++) {
        if (norm(palette[i].name) === nk) return palette[i];
      }
      // Alias fallback: burgundy red <-> burgundy purple
      if (nk === 'burgundy red' || nk === 'burgundy purple') {
        for (var j = 0; j < palette.length; j++) {
          if (norm(palette[j].name).indexOf('burgundy') !== -1) return palette[j];
        }
      }
      return null;
    }

    function triggerNativeColor(swatchName) {
      var cfs = findColorFieldset();
      var form = getForm(formId, wrap);
      var primaryProp = ensureHiddenInput(form, 'mjPrimaryColourInput', 'properties[Primary Colour]');
      if (!cfs) return;
      var radios = [].slice.call(cfs.querySelectorAll('input[type="radio"]'));
      var targetNorm = norm(swatchName);
      var matched = null;
      for (var i = 0; i < radios.length; i++) {
        if (norm(radios[i].value) === targetNorm) {
          matched = radios[i];
          break;
        }
      }
      if (matched) {
        // Exact Shopify variant option exists -> select native radio & disable fallback property
        if (primaryProp) { primaryProp.disabled = true; primaryProp.value = ''; }
        if (!matched.checked) {
          matched.checked = true;
          matched.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else {
        // Color outside truncated 6-color Shopify option (e.g. candy-life 24-color palette) -> pass via line item property
        if (primaryProp) {
          primaryProp.value = swatchName;
          primaryProp.disabled = false;
        }
      }
    }

    function syncFormAndATC() {
      var form = getForm(formId, wrap);
      var secInput = ensureHiddenInput(form, 'mjSecondaryColourInput', 'properties[Secondary Colour]');
      if (secInput) {
        if (slotsCount === 2 && state.slot2) {
          secInput.value = state.slot2.name;
          secInput.disabled = false;
        } else {
          secInput.value = '';
          secInput.disabled = true;
        }
      }
      var primaryProp = form ? form.querySelector('#mjPrimaryColourInput') : null;
      if (primaryProp && !state.slot1) {
        primaryProp.value = '';
        primaryProp.disabled = true;
      }

      var ready = slotsCount === 2 ? Boolean(state.slot1 && state.slot2) : Boolean(state.slot1);
      var atcBtn = form ? form.querySelector('button[name="add"]') : null;
      if (atcBtn) {
        if (!ready) {
          atcBtn.disabled = true;
          atcBtn.classList.add('mj-atc-locked');
          atcBtn.setAttribute('aria-disabled', 'true');
        } else {
          // Only unlock if Dawn did not mark the selected variant sold out
          if (!atcBtn.dataset.mjSoldOut) {
            atcBtn.disabled = false;
            atcBtn.classList.remove('mj-atc-locked');
            atcBtn.removeAttribute('aria-disabled');
          }
        }
      }

      if (!state.slot1) {
        hintEl.textContent = 'Please select Primary Color A.';
      } else if (slotsCount === 2 && !state.slot2) {
        hintEl.textContent = 'Please select Colour B.';
      } else {
        hintEl.textContent = '';
      }
    }

    function renderSlots() {
      var parts = [];
      // Slot 1
      var s1 = state.slot1;
      parts.push(
        '<button type="button" class="mj-slot' + (state.activeSlot === 1 ? ' mj-active' : '') + (s1 ? ' mj-filled' : '') + '" data-slot="1" aria-label="Primary Color A">' +
          '<span class="mj-slot-circle">' +
            (s1 ? '<img class="mj-slot-img" src="' + esc(s1.img) + '" alt="' + esc(s1.name) + '">' : '<span class="mj-slot-plus">+</span>') +
          '</span>' +
          '<span class="mj-slot-lbl">' + (s1 ? esc(s1.name) : 'ADD PRIMARY COLOR A') + '</span>' +
        '</button>'
      );
      if (slotsCount === 2) {
        var s2 = state.slot2;
        parts.push(
          '<button type="button" class="mj-slot' + (state.activeSlot === 2 ? ' mj-active' : '') + (s2 ? ' mj-filled' : '') + '" data-slot="2" aria-label="Colour B">' +
            '<span class="mj-slot-circle">' +
              (s2 ? '<img class="mj-slot-img" src="' + esc(s2.img) + '" alt="' + esc(s2.name) + '">' : '<span class="mj-slot-plus">+</span>') +
            '</span>' +
            '<span class="mj-slot-lbl">' + (s2 ? esc(s2.name) : 'ADD COLOUR B') + '</span>' +
          '</button>'
        );
      }
      parts.push('<button type="button" class="mj-clear-all" id="mjClearAll">CLEAR ALL</button>');
      slotBar.innerHTML = parts.join('');

      // Header summary text
      if (s1 && state.slot2 && slotsCount === 2) {
        curEl.textContent = '— ' + s1.name + ' + ' + state.slot2.name;
      } else if (s1) {
        curEl.textContent = '— ' + s1.name;
      } else {
        curEl.textContent = '';
      }

      [].slice.call(slotBar.querySelectorAll('.mj-slot')).forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activeSlot = parseInt(btn.dataset.slot, 10);
          renderSlots();
          renderGridSelection();
        });
      });

      var clearBtn = slotBar.querySelector('.mj-clear-all');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          state.slot1 = null;
          state.slot2 = null;
          state.activeSlot = 1;
          renderSlots();
          renderGridSelection();
          syncFormAndATC();
        });
      }
    }

    function renderGrid() {
      gridEl.innerHTML = palette.map(function (sw) {
        return (
          '<button type="button" class="mj-sw-item" data-color="' + esc(sw.name) + '">' +
            '<span class="mj-sw-dot"><img src="' + esc(sw.img) + '" alt="' + esc(sw.name) + '" loading="lazy"></span>' +
            '<span class="mj-sw-lbl">' + esc(sw.name) + '</span>' +
          '</button>'
        );
      }).join('');

      [].slice.call(gridEl.querySelectorAll('.mj-sw-item')).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var sw = findSwatchByKey(btn.dataset.color);
          if (!sw) return;
          if (state.activeSlot === 1) {
            state.slot1 = sw;
            triggerNativeColor(sw.name);
            if (slotsCount === 2 && !state.slot2) {
              state.activeSlot = 2;
            }
          } else {
            state.slot2 = sw;
          }
          renderSlots();
          renderGridSelection();
          syncFormAndATC();
        });
      });
      renderGridSelection();
    }

    function renderGridSelection() {
      var activeSw = state.activeSlot === 1 ? state.slot1 : state.slot2;
      var activeKey = activeSw ? norm(activeSw.name) : '';
      [].slice.call(gridEl.querySelectorAll('.mj-sw-item')).forEach(function (btn) {
        var isSel = activeKey && norm(btn.dataset.color) === activeKey;
        btn.classList.toggle('mj-on', Boolean(isSel));
      });
    }

    function renderSizeAccordions() {
      var sizeFss = getSizeFieldsets();
      accsEl.innerHTML = '';
      sizeFss.forEach(function (fs, idx) {
        var leg = fs.querySelector('legend');
        var rawLabel = leg ? leg.textContent.split(':')[0].trim() : ('Option ' + (idx + 1));
        var radios = [].slice.call(fs.querySelectorAll('input[type="radio"]'));
        if (!radios.length) return;
        var checked = radios.filter(function (r) { return r.checked; })[0] || radios[0];
        var accKey = rawLabel.toLowerCase();

        var det = document.createElement('details');
        det.className = 'mj-size-acc';
        if (state.openAccs[accKey]) det.open = true;

        var sum = document.createElement('summary');
        sum.innerHTML =
          '<span class="mj-size-acc-left">' +
            '<span class="mj-size-acc-label">' + esc(rawLabel) + '</span>' +
            '<span class="mj-size-cur">— ' + esc(pretty(checked.value)) + '</span>' +
          '</span>' +
          '<span class="mj-size-acc-chevron" aria-hidden="true">&#9654;</span>';
        det.appendChild(sum);

        var body = document.createElement('div');
        body.className = 'mj-size-acc-body';
        radios.forEach(function (r) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'mj-size-btn' + (r.checked ? ' mj-on' : '');
          b.textContent = pretty(r.value);
          b.disabled = r.disabled;
          b.addEventListener('click', function () {
            if (r.disabled) return;
            r.checked = true;
            r.dispatchEvent(new Event('change', { bubbles: true }));
            // Immediate optimistic UI update before Section Rendering finishes
            sum.querySelector('.mj-size-cur').textContent = '— ' + pretty(r.value);
            [].slice.call(body.querySelectorAll('.mj-size-btn')).forEach(function (x) { x.classList.remove('mj-on'); });
            b.classList.add('mj-on');
          });
          body.appendChild(b);
        });
        det.appendChild(body);

        det.addEventListener('toggle', function () {
          state.openAccs[accKey] = det.open;
        });
        accsEl.appendChild(det);
      });
    }

    renderSlots();
    renderGrid();
    renderSizeAccordions();
    syncFormAndATC();

    // Keep synced after Dawn Section Rendering replaces <variant-selects> or Buy Buttons
    var lastVSRef = getLiveVS();
    var lastATC = null;
    setInterval(function () {
      var curVS = getLiveVS();
      if (curVS && curVS !== lastVSRef) {
        lastVSRef = curVS;
        renderSizeAccordions();
        syncFormAndATC();
      }
      var form = getForm(formId, wrap);
      var atc = form ? form.querySelector('button[name="add"]') : null;
      if (atc && atc !== lastATC) {
        lastATC = atc;
        syncFormAndATC();
      } else {
        syncFormAndATC();
      }
    }, 350);
  }

  function boot() {
    [].slice.call(document.querySelectorAll('.mj-wrap[data-mj-swatch-wrap="true"]')).forEach(initWrap);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  document.addEventListener('shopify:section:load', boot);
  setInterval(boot, 800);
})();
