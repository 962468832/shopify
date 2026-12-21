/* PetPartyLab Yarn Swatch & Size Accordion v1.0 */
(function () {
  var PALETTES = {"cloudloft": [{"name": "Ivory White", "key": "ivory white", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-01-Ivory_White.jpg?v=1796716140&width=160"}, {"name": "Sand Beige", "key": "sand beige", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-02-Sand_Beige.jpg?v=1796716140&width=160"}, {"name": "Coral Orange", "key": "coral orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-03-Coral_Orange.jpg?v=1796716140&width=160"}, {"name": "Midnight Blue", "key": "midnight blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-04-Midnight_Blue.jpg?v=1796716140&width=160"}, {"name": "Forest Green", "key": "forest green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-05-Forest_Green.jpg?v=1796716140&width=160"}, {"name": "Slate Grey", "key": "slate grey", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-06-Slate_Grey.jpg?v=1796716140&width=160"}, {"name": "Berry Purple", "key": "berry purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-07-Berry_Purple.jpg?v=1796716140&width=160"}, {"name": "Blush Pink", "key": "blush pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-08-Blush_Pink.jpg?v=1796716140&width=160"}, {"name": "Amber Orange", "key": "amber orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-09-Amber_Orange.jpg?v=1796716157&width=160"}, {"name": "Neon Green", "key": "neon green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-10-Neon_Green.jpg?v=1796716157&width=160"}, {"name": "Charcoal Black", "key": "charcoal black", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-11-Charcoal_Black.jpg?v=1796716157&width=160"}, {"name": "Olive Green", "key": "olive green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-12-Olive_Green.jpg?v=1796716157&width=160"}, {"name": "Burgundy Red", "key": "burgundy red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-13-Burgundy_Red.jpg?v=1796716157&width=160"}, {"name": "Denim Blue", "key": "denim blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-14-Denim_Blue.jpg?v=1796716157&width=160"}, {"name": "Glacier Blue", "key": "glacier blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-15-Glacier_Blue.jpg?v=1796716157&width=160"}, {"name": "Deep Red", "key": "deep red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-16-Deep_Red.jpg?v=1796716157&width=160"}, {"name": "Deep Purple", "key": "deep purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-17-Deep_Purple.jpg?v=1796716157&width=160"}, {"name": "Caramel Brown", "key": "caramel brown", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-18-Caramel_Brown.jpg?v=1796716157&width=160"}, {"name": "Lemon Yellow", "key": "lemon yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-19-Lemon_Yellow.jpg?v=1796716178&width=160"}, {"name": "Peach Pink", "key": "peach pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-20-Peach_Pink.jpg?v=1796716178&width=160"}, {"name": "Golden Yellow", "key": "golden yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-21-Golden_Yellow.jpg?v=1796716178&width=160"}, {"name": "Classic Red", "key": "classic red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-22-Classic_Red.jpg?v=1796716178&width=160"}], "puffy": [{"name": "Ivory White", "key": "ivory white", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-01_Ivory_White.jpg?v=1796716178&width=160"}, {"name": "Pearl Apricot", "key": "pearl apricot", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-02_Pearl_Apricot.jpg?v=1796716178&width=160"}, {"name": "Pale Green", "key": "pale green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-03_Pale_Green.jpg?v=1796716178&width=160"}, {"name": "Aqua Green", "key": "aqua green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-04_Aqua_Green.jpg?v=1796716178&width=160"}, {"name": "Emerald Green", "key": "emerald green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-05_Emerald_Green.jpg?v=1796716178&width=160"}, {"name": "Glacier Blue", "key": "glacier blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-06_Glacier_Blue.jpg?v=1796716178&width=160"}, {"name": "Tiffany Blue", "key": "tiffany blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-07_Tiffany_Blue.jpg?v=1796716198&width=160"}, {"name": "Lake Blue", "key": "lake blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-08_Lake_Blue.jpg?v=1796716198&width=160"}, {"name": "Pale Yellow", "key": "pale yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-09_Pale_Yellow.jpg?v=1796716197&width=160"}, {"name": "Lemon Yellow", "key": "lemon yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-10_Lemon_Yellow.jpg?v=1796716198&width=160"}, {"name": "Golden Yellow", "key": "golden yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-11_Golden_Yellow.jpg?v=1796716198&width=160"}, {"name": "Amber Orange", "key": "amber orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-12_Amber_Orange.jpg?v=1796716198&width=160"}, {"name": "Sunny Orange", "key": "sunny orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-13_Sunny_Orange.jpg?v=1796716198&width=160"}, {"name": "Autumn Yellow", "key": "autumn yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-14_Autumn_Yellow.jpg?v=1796716198&width=160"}, {"name": "Vibrant Orange", "key": "vibrant orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-15_Vibrant_Orange.jpg?v=1796716198&width=160"}, {"name": "Classic Red", "key": "classic red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-16_Classic_Red.jpg?v=1796716198&width=160"}, {"name": "Rose Pink", "key": "rose pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-17_Rose_Pink.jpg?v=1796716274&width=160"}, {"name": "Caramel Brown", "key": "caramel brown", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-18_Caramel_Brown.jpg?v=1796716274&width=160"}, {"name": "Burgundy Purple", "key": "burgundy purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-19_Burgundy_Red.jpg?v=1796716274&width=160"}, {"name": "Deep Purple", "key": "deep purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-20_Deep_Purple.jpg?v=1796716274&width=160"}, {"name": "Berry Purple", "key": "berry purple", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-21_Berry_Purple.jpg?v=1796716274&width=160"}, {"name": "Peach Pink", "key": "peach pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-22_Peach_Pink.jpg?v=1796716274&width=160"}, {"name": "Slate Grey", "key": "slate grey", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-23_Slate_Grey.jpg?v=1796716274&width=160"}, {"name": "Charcoal Grey", "key": "charcoal grey", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/petpartylab-Puffy_Icelandic-24_Charcoal_Grey.jpg?v=1796716274&width=160"}], "macrame4mm": [{"name": "Royal Blue", "key": "royal blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-01-Royal_Blue.jpg?width=160"}, {"name": "Navy Blue", "key": "navy blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-02-Navy_Blue.jpg?width=160"}, {"name": "Emerald Green", "key": "emerald green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-03-Emerald_Green.jpg?width=160"}, {"name": "Bright Red", "key": "bright red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-04-Bright_Red.jpg?width=160"}, {"name": "Pale Yellow", "key": "pale yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-05-Pale_Yellow.jpg?width=160"}, {"name": "Pale Green", "key": "pale green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-06-Pale_Green.jpg?width=160"}, {"name": "Dark Brown", "key": "dark brown", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-07-Dark_Brown.jpg?width=160"}, {"name": "Black", "key": "black", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-08-Black.jpg?width=160"}, {"name": "Marled Red", "key": "marled red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-09-Marled_Red.jpg?width=160"}, {"name": "Marled Mint", "key": "marled mint", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-10-Marled_Mint.jpg?width=160"}, {"name": "Natural Jute", "key": "natural jute", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-11-Natural_Jute.jpg?width=160"}, {"name": "Yellow", "key": "yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-12-Yellow.jpg?width=160"}, {"name": "Slate Grey", "key": "slate grey", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-13-Slate_Grey.jpg?width=160"}, {"name": "Caramel Brown", "key": "caramel brown", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-14-Caramel_Brown.jpg?width=160"}, {"name": "Golden Yellow", "key": "golden yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-15-Golden_Yellow.jpg?width=160"}, {"name": "Crimson Red", "key": "crimson red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-16-Crimson_Red.jpg?width=160"}, {"name": "Burgundy", "key": "burgundy", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-17-Burgundy.jpg?width=160"}, {"name": "Amber Orange", "key": "amber orange", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-18-Amber_Orange.jpg?width=160"}, {"name": "Olive Green", "key": "olive green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-19-Olive_Green.jpg?width=160"}, {"name": "Peacock Blue", "key": "peacock blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-20-Peacock_Blue.jpg?width=160"}, {"name": "Rose Pink", "key": "rose pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-21-Rose_Pink.jpg?width=160"}, {"name": "Ivory White", "key": "ivory white", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-22-Ivory_White.jpg?width=160"}, {"name": "Forest Green", "key": "forest green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-23-Forest_Green.jpg?width=160"}, {"name": "Butter Yellow", "key": "butter yellow", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-24-Butter_Yellow.jpg?width=160"}, {"name": "Milk Coffee", "key": "milk coffee", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-25-Milk_Coffee.jpg?width=160"}, {"name": "Avocado Green", "key": "avocado green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-26-Avocado_Green.jpg?width=160"}, {"name": "Pure White", "key": "pure white", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-27-Pure_White.jpg?width=160"}, {"name": "Apple Green", "key": "apple green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-28-Apple_Green.jpg?width=160"}, {"name": "Soft Pink", "key": "soft pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-29-Soft_Pink.jpg?width=160"}, {"name": "Light Grey", "key": "light grey", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-30-Light_Grey.jpg?width=160"}, {"name": "Light Lavender", "key": "light lavender", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-31-Light_Lavender.jpg?width=160"}, {"name": "Deep Pink", "key": "deep pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-32-Deep_Pink.jpg?width=160"}, {"name": "Deep Violet", "key": "deep violet", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-33-Deep_Violet.jpg?width=160"}, {"name": "Aqua Blue", "key": "aqua blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-34-Aqua_Blue.jpg?width=160"}, {"name": "Soft Sky Blue", "key": "soft sky blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-35-Soft_Sky_Blue.jpg?width=160"}, {"name": "Sage Green", "key": "sage green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-36-Sage_Green.jpg?width=160"}, {"name": "Dusty Blue", "key": "dusty blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-37-Dusty_Blue.jpg?width=160"}, {"name": "Watermelon Red", "key": "watermelon red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-38-Watermelon_Red.jpg?width=160"}, {"name": "Mustard Ochre", "key": "mustard ochre", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-39-Mustard_Ochre.jpg?width=160"}, {"name": "Neon Green", "key": "neon green", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-40-Neon_Green.jpg?width=160"}, {"name": "Ice Blue", "key": "ice blue", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-41-Ice_Blue.jpg?width=160"}, {"name": "Blush Pink", "key": "blush pink", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-42-Blush_Pink.jpg?width=160"}, {"name": "Terracotta Red", "key": "terracotta red", "img": "https://cdn.shopify.com/s/files/1/0858/1690/1891/files/ppl-cord4mm-43-Terracotta_Red.jpg?width=160"}]};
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
    var parsedSlots = parseInt(wrap.dataset.slots || '1', 10);
    var slotsCount = (parsedSlots >= 1 && parsedSlots <= 6) ? parsedSlots : 1;
    var paletteKey = PALETTES[wrap.dataset.palette] ? wrap.dataset.palette : 'cloudloft';
    var isMacrame = paletteKey === 'macrame4mm';
    var palette = PALETTES[paletteKey] || PALETTES.cloudloft;
    var formId = wrap.dataset.productFormId || '';
    var hasCollarAddon = wrap.dataset.collarAddon === 'true';
    var collarDiffCents = parseInt(wrap.dataset.collarDiffCents || '0', 10);
    var recWeight = wrap.dataset.recWeight || '';

    var state = window.__pplSwatchState[sectionId];
    if (!state || !state.slots || state.slots.length !== slotsCount) {
      state = {
        slots: new Array(slotsCount).fill(null),
        activeSlot: 0,
        gridOpen: true,
        openAccs: {},
        collarChecked: false
      };
      window.__pplSwatchState[sectionId] = state;
    }

    function fmtUsd(cents) {
      return '$' + (cents / 100).toFixed(2).replace(/\.00$/, '');
    }

    // Build static skeleton once (lives OUTSIDE <variant-selects> so Dawn AJAX never destroys it!)
    var recHtml = recWeight
      ? '<div class="mj-rec-weight"><span class="mj-rec-badge">RECOMMENDED</span><span class="mj-rec-text">' + esc(recWeight) + '</span></div>'
      : '';
    var collarHtml = hasCollarAddon
      ? '<div class="mj-collar-wrap"></div>'
      : '';

    wrap.innerHTML =
      recHtml +
      '<div class="mj-sw-section">' +
        '<button type="button" class="mj-sw-toggle" aria-expanded="true">' +
          '<span class="mj-sw-toggle-left">' +
            '<span class="mj-sw-title">COLOURS</span>' +
            '<span class="mj-sw-cur"></span>' +
          '</span>' +
          '<span class="mj-sw-caret" aria-hidden="true">&#9660;</span>' +
        '</button>' +
        '<div class="mj-sw-collapsible">' +
          '<div class="mj-slot-bar' + (slotsCount >= 4 ? ' mj-slot-bar--multi' : '') + '"></div>' +
          '<div class="mj-sw-grid"></div>' +
          '<div class="mj-hint"></div>' +
        '</div>' +
      '</div>' +
      collarHtml +
      '<div class="mj-size-accs"></div>';

    var toggleBtn = wrap.querySelector('.mj-sw-toggle');
    var curEl = wrap.querySelector('.mj-sw-cur');
    var collapsible = wrap.querySelector('.mj-sw-collapsible');
    var slotBar = wrap.querySelector('.mj-slot-bar');
    var gridEl = wrap.querySelector('.mj-sw-grid');
    var hintEl = wrap.querySelector('.mj-hint');
    var collarWrap = wrap.querySelector('.mj-collar-wrap');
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
      if (isMacrame) return null; // Macrame products use Set (Leash vs Leash+Collar) as native option
      var fss = getFieldsets();
      for (var i = 0; i < fss.length; i++) {
        var leg = fss[i].querySelector('legend');
        var nm = leg ? leg.textContent.toLowerCase() : '';
        if (nm.indexOf('color') !== -1 || nm.indexOf('colour') !== -1) return fss[i];
      }
      return fss[0] || null;
    }

    function findCollarFieldset() {
      if (!hasCollarAddon) return null;
      var fss = getFieldsets();
      for (var i = 0; i < fss.length; i++) {
        var radios = [].slice.call(fss[i].querySelectorAll('input[type="radio"]'));
        for (var j = 0; j < radios.length; j++) {
          if (String(radios[j].value || '').toLowerCase().indexOf('collar') !== -1) {
            return fss[i];
          }
        }
      }
      return null;
    }

    function getSizeFieldsets() {
      var cfs = findColorFieldset();
      var colfs = findCollarFieldset();
      return getFieldsets().filter(function (fs) { return fs !== cfs && fs !== colfs; });
    }

    function findSwatchByKey(k) {
      var nk = norm(k);
      for (var i = 0; i < palette.length; i++) {
        if (norm(palette[i].name) === nk) return palette[i];
      }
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
        if (primaryProp) { primaryProp.disabled = true; primaryProp.value = ''; }
        if (!matched.checked) {
          matched.checked = true;
          matched.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else {
        if (primaryProp) {
          primaryProp.value = swatchName;
          primaryProp.disabled = false;
        }
      }
    }

    function setCollarSelection(checked) {
      state.collarChecked = Boolean(checked);
      var colfs = findCollarFieldset();
      if (!colfs) return;
      var radios = [].slice.call(colfs.querySelectorAll('input[type="radio"]'));
      var target = null;
      for (var i = 0; i < radios.length; i++) {
        var isCombo = String(radios[i].value || '').toLowerCase().indexOf('collar') !== -1;
        if (checked && isCombo) target = radios[i];
        if (!checked && !isCombo) target = radios[i];
      }
      if (target && !target.checked) {
        target.checked = true;
        target.dispatchEvent(new Event('change', { bubbles: true }));
      }
      syncFormAndATC();
    }

    function renderCollarAddon() {
      if (!collarWrap) return;
      var colfs = findCollarFieldset();
      if (colfs) {
        var radios = [].slice.call(colfs.querySelectorAll('input[type="radio"]'));
        var cur = radios.filter(function (r) { return r.checked; })[0];
        if (cur) {
          state.collarChecked = String(cur.value || '').toLowerCase().indexOf('collar') !== -1;
        }
      }
      var priceLabel = collarDiffCents > 0 ? ('+' + fmtUsd(collarDiffCents)) : '';
      collarWrap.innerHTML =
        '<label class="mj-collar-card' + (state.collarChecked ? ' is-checked' : '') + '">' +
          '<input type="checkbox" class="mj-collar-cb"' + (state.collarChecked ? ' checked' : '') + ' />' +
          '<span class="mj-collar-box" aria-hidden="true"></span>' +
          '<span class="mj-collar-body">' +
            '<span class="mj-collar-top">' +
              '<span class="mj-collar-title">Add matching Dog Collar</span>' +
              (priceLabel ? '<span class="mj-collar-price">' + esc(priceLabel) + '</span>' : '') +
            '</span>' +
            '<span class="mj-collar-sub">Includes extra matching 4mm cotton cord &amp; collar hardware in your chosen colours.</span>' +
          '</span>' +
        '</label>';

      var cb = collarWrap.querySelector('.mj-collar-cb');
      var card = collarWrap.querySelector('.mj-collar-card');
      cb.addEventListener('change', function () {
        card.classList.toggle('is-checked', cb.checked);
        setCollarSelection(cb.checked);
      });
    }

    function syncFormAndATC() {
      var form = getForm(formId, wrap);
      if (isMacrame) {
        for (var i = 0; i < slotsCount; i++) {
          var inp = ensureHiddenInput(form, 'mjMacrameColor' + (i + 1), 'properties[Color ' + (i + 1) + ']');
          if (inp) {
            if (state.slots[i]) {
              inp.value = state.slots[i].name;
              inp.disabled = false;
            } else {
              inp.value = '';
              inp.disabled = true;
            }
          }
        }
        var colProp = ensureHiddenInput(form, 'mjMatchingCollarProp', 'properties[Matching Collar]');
        if (colProp) {
          if (state.collarChecked) {
            colProp.value = 'Yes (' + (collarDiffCents > 0 ? '+' + fmtUsd(collarDiffCents) : 'Included') + ')';
            colProp.disabled = false;
          } else {
            colProp.value = '';
            colProp.disabled = true;
          }
        }
      } else {
        var secInput = ensureHiddenInput(form, 'mjSecondaryColourInput', 'properties[Secondary Colour]');
        if (secInput) {
          if (slotsCount === 2 && state.slots[1]) {
            secInput.value = state.slots[1].name;
            secInput.disabled = false;
          } else {
            secInput.value = '';
            secInput.disabled = true;
          }
        }
        var primaryProp = form ? form.querySelector('#mjPrimaryColourInput') : null;
        if (primaryProp && !state.slots[0]) {
          primaryProp.value = '';
          primaryProp.disabled = true;
        }
      }

      var filledCount = 0;
      var firstEmpty = -1;
      for (var k = 0; k < slotsCount; k++) {
        if (state.slots[k]) filledCount++;
        else if (firstEmpty === -1) firstEmpty = k;
      }
      var ready = filledCount === slotsCount;

      var atcBtn = form ? form.querySelector('button[name="add"]') : null;
      if (atcBtn) {
        if (!ready) {
          atcBtn.disabled = true;
          atcBtn.classList.add('mj-atc-locked');
          atcBtn.setAttribute('aria-disabled', 'true');
        } else {
          if (!atcBtn.dataset.mjSoldOut) {
            atcBtn.disabled = false;
            atcBtn.classList.remove('mj-atc-locked');
            atcBtn.removeAttribute('aria-disabled');
          }
        }
      }

      if (!ready) {
        if (isMacrame) {
          hintEl.textContent = 'Please select Color ' + (firstEmpty + 1) + ' (' + filledCount + ' of ' + slotsCount + ' selected).';
        } else if (!state.slots[0]) {
          hintEl.textContent = 'Please select Primary Color A.';
        } else {
          hintEl.textContent = 'Please select Colour B.';
        }
      } else {
        hintEl.textContent = isMacrame ? ('All ' + slotsCount + ' colours selected ✓') : '';
      }
    }

    function slotDefaultLabel(idx) {
      if (isMacrame) return 'ADD COLOR ' + (idx + 1);
      return idx === 0 ? 'ADD PRIMARY COLOR A' : 'ADD COLOUR B';
    }

    function renderSlots() {
      var parts = [];
      for (var i = 0; i < slotsCount; i++) {
        var sw = state.slots[i];
        var lbl = sw ? sw.name : slotDefaultLabel(i);
        parts.push(
          '<button type="button" class="mj-slot' + (state.activeSlot === i ? ' mj-active' : '') + (sw ? ' mj-filled' : '') + '" data-slot="' + i + '" aria-label="Color ' + (i + 1) + '">' +
            '<span class="mj-slot-circle">' +
              (sw ? '<img class="mj-slot-img" src="' + esc(sw.img) + '" alt="' + esc(sw.name) + '">' : '<span class="mj-slot-plus">+</span>') +
            '</span>' +
            '<span class="mj-slot-lbl">' + esc(lbl) + '</span>' +
          '</button>'
        );
      }
      parts.push('<button type="button" class="mj-clear-all" id="mjClearAll">CLEAR ALL</button>');
      slotBar.innerHTML = parts.join('');

      var chosenNames = state.slots.filter(Boolean).map(function (s) { return s.name; });
      if (isMacrame) {
        curEl.textContent = chosenNames.length ? ('— ' + chosenNames.length + '/' + slotsCount + ' selected') : ('— Choose ' + slotsCount);
      } else {
        curEl.textContent = chosenNames.length ? ('— ' + chosenNames.join(' + ')) : '';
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
          state.slots = new Array(slotsCount).fill(null);
          state.activeSlot = 0;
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
          state.slots[state.activeSlot] = sw;
          if (!isMacrame && state.activeSlot === 0) {
            triggerNativeColor(sw.name);
          }
          // Auto-advance to the next empty slot
          var nextEmpty = -1;
          for (var i = 0; i < slotsCount; i++) {
            var idx = (state.activeSlot + 1 + i) % slotsCount;
            if (!state.slots[idx]) { nextEmpty = idx; break; }
          }
          if (nextEmpty !== -1) state.activeSlot = nextEmpty;
          renderSlots();
          renderGridSelection();
          syncFormAndATC();
        });
      });
      renderGridSelection();
    }

    function renderGridSelection() {
      var activeSw = state.slots[state.activeSlot];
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
    renderCollarAddon();
    renderSizeAccordions();
    syncFormAndATC();

    // Keep synced after Dawn Section Rendering replaces <variant-selects> or Buy Buttons
    var lastVSRef = getLiveVS();
    var lastATC = null;
    setInterval(function () {
      var curVS = getLiveVS();
      if (curVS && curVS !== lastVSRef) {
        lastVSRef = curVS;
        renderCollarAddon();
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
