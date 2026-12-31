/* PetPartyLab product media helpers:
   1. Switch the main gallery image when the Color option changes (for products
      whose variants have no featured image, matching images by file name/alt).
   2. Taobao-style hover magnifier on the active product image (desktop). */
(() => {
  'use strict';

  const COLOR_RE = /colou?r/i;
  const normalize = (value) =>
    (value || '')
      .toString()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  /* ---------- color -> media ---------- */

  function colorControlValue() {
    const selects = document.querySelectorAll('variant-selects select');
    for (const select of selects) {
      const wrapper = select.closest('.product-form__input--dropdown');
      const label = wrapper && wrapper.querySelector('label.form__label');
      if (label && COLOR_RE.test(label.textContent)) return select.value;
    }
    const fieldsets = document.querySelectorAll('variant-selects fieldset');
    for (const fieldset of fieldsets) {
      const legend = fieldset.querySelector('legend');
      if (legend && COLOR_RE.test(legend.textContent)) {
        const checked = fieldset.querySelector('input:checked');
        if (checked) return checked.value;
      }
    }
    return '';
  }

  function variantHasFeaturedMedia() {
    const script = document.querySelector('variant-selects script[data-selected-variant]');
    if (!script) return false;
    try {
      const variant = JSON.parse(script.textContent);
      return !!(variant && variant.featured_media);
    } catch (error) {
      return false;
    }
  }

  function mediaHaystack(item) {
    const image = item.querySelector('img');
    if (!image) return '';
    return normalize(
      [image.getAttribute('src'), image.currentSrc, image.getAttribute('alt')].filter(Boolean).join(' ')
    );
  }

  function scoreMedia(haystack) {
    if (haystack.includes('set-hero')) return 100;
    if (haystack.includes('hero')) return 90;
    if (haystack.includes('lifestyle')) return 70;
    if (haystack.includes('set')) return 60;
    if (haystack.includes('flatlay')) return 50;
    if (haystack.includes('kit-preview')) return 40;
    if (/closeup|detail|materials/.test(haystack)) return 20;
    return 10;
  }

  function findMediaForColor(color) {
    const slug = normalize(color);
    if (slug.length < 3) return null;
    let best = null;
    document
      .querySelectorAll('media-gallery .product__media-item[data-media-id]')
      .forEach((item, index) => {
        const haystack = mediaHaystack(item);
        if (!haystack.includes(slug)) return;
        const score = scoreMedia(haystack);
        if (!best || score > best.score) best = { item, score, index };
      });
    return best && best.item;
  }

  function syncMediaToColor() {
    if (variantHasFeaturedMedia()) return;
    const color = colorControlValue();
    if (!color) return;
    const item = findMediaForColor(color);
    const gallery = document.querySelector('media-gallery');
    if (!item || !gallery) return;
    if (item.classList.contains('is-active')) return;
    const mediaId = item.getAttribute('data-media-id');
    if (mediaId) gallery.setActiveMedia(mediaId);
  }

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (!target || !target.closest || !target.closest('variant-selects')) return;
    window.setTimeout(syncMediaToColor, 80);
    window.setTimeout(syncMediaToColor, 700);
  });

  document.addEventListener('shopify:section:load', (event) => {
    if (event.target && event.target.querySelector && event.target.querySelector('variant-selects')) {
      window.setTimeout(syncMediaToColor, 120);
    }
  });

  /* ---------- hover magnifier ---------- */

  const LENS_SIZE = 160;
  const PANEL_SIZE = 420;
  const ZOOM = PANEL_SIZE / LENS_SIZE;

  function highResolutionSrc(image) {
    const source = image.currentSrc || image.getAttribute('src') || '';
    return source.replace(/_(\d+)x(\.[a-z]+)(\?|$)/i, '_2048x$2$3');
  }

  function setupMagnifier() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1200px)').matches) return;
    const gallery = document.querySelector('media-gallery');
    if (!gallery) return;

    const lens = document.createElement('div');
    lens.className = 'ppl-zoom-lens';
    lens.setAttribute('aria-hidden', 'true');
    const panel = document.createElement('div');
    panel.className = 'ppl-zoom-panel';
    panel.setAttribute('aria-hidden', 'true');
    document.body.append(lens, panel);

    let image = null;
    let rect = null;

    function hide() {
      lens.classList.remove('is-visible');
      panel.classList.remove('is-visible');
      image = null;
    }

    function show() {
      lens.classList.add('is-visible');
      panel.classList.add('is-visible');
    }

    function activeImage(target) {
      if (!target || !target.closest) return null;
      if (target.closest('.ppl-gallery-nav, .ppl-gallery-counter, .ppl-thumbs-rail, .thumbnail-slider, button, video, iframe')) {
        return null;
      }
      const slide = target.closest('.product__media-item.is-active');
      return slide ? slide.querySelector('img') : null;
    }

    function onMove(event) {
      const nextImage = activeImage(event.target);
      if (!nextImage) {
        hide();
        return;
      }
      if (nextImage !== image) {
        image = nextImage;
        rect = image.getBoundingClientRect();
        if (rect.width < 420 || !image.complete) {
          hide();
          return;
        }
        panel.style.backgroundImage = `url("${highResolutionSrc(image)}")`;
      }
      rect = image.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        hide();
        return;
      }
      const lensLeft = Math.max(0, Math.min(x - LENS_SIZE / 2, rect.width - LENS_SIZE));
      const lensTop = Math.max(0, Math.min(y - LENS_SIZE / 2, rect.height - LENS_SIZE));

      lens.style.left = `${rect.left + lensLeft}px`;
      lens.style.top = `${rect.top + lensTop}px`;

      panel.style.width = `${PANEL_SIZE}px`;
      panel.style.height = `${PANEL_SIZE}px`;
      panel.style.backgroundSize = `${rect.width * ZOOM}px ${rect.height * ZOOM}px`;
      panel.style.backgroundPosition = `${-lensLeft * ZOOM}px ${-lensTop * ZOOM}px`;

      const rightSpace = window.innerWidth - rect.right - 24;
      let panelLeft = rect.right + 20;
      if (rightSpace < PANEL_SIZE) panelLeft = rect.left - PANEL_SIZE - 20;
      panelLeft = Math.max(12, Math.min(panelLeft, window.innerWidth - PANEL_SIZE - 12));
      const panelTop = Math.max(12, Math.min(rect.top, window.innerHeight - PANEL_SIZE - 12));
      panel.style.left = `${panelLeft}px`;
      panel.style.top = `${panelTop}px`;

      show();
    }

    gallery.addEventListener('mousemove', onMove);
    gallery.addEventListener('mouseleave', hide);
    gallery.addEventListener('ppl:mediaChanged', hide);
    window.addEventListener('scroll', hide, { passive: true });
  }

  function preloadColorHeroes() {
    const colorSlugs = [];
    document.querySelectorAll('variant-selects fieldset').forEach((fieldset) => {
      const legend = fieldset.querySelector('legend');
      if (!legend || !COLOR_RE.test(legend.textContent)) return;
      fieldset.querySelectorAll('input[type="radio"]').forEach((radio) => {
        const slug = normalize(radio.value);
        if (slug) colorSlugs.push(slug);
      });
    });
    if (!colorSlugs.length) return;
    const seen = new Set();
    document.querySelectorAll('media-gallery .product__media-item img').forEach((img) => {
      const source = img.getAttribute('src');
      if (!source || seen.has(source)) return;
      const haystack = normalize(source);
      if (!haystack.includes('hero')) return;
      if (!colorSlugs.some((slug) => haystack.includes(slug))) return;
      seen.add(source);
      if (seen.size > 10) return;
      const preload = new Image();
      preload.decoding = 'async';
      preload.src = source;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setupMagnifier();
      window.setTimeout(preloadColorHeroes, 1500);
    });
  } else {
    setupMagnifier();
    window.setTimeout(preloadColorHeroes, 1500);
  }
})();
