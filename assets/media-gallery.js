if (!customElements.get('media-gallery')) {
  customElements.define(
    'media-gallery',
    class MediaGallery extends HTMLElement {
      constructor() {
        super();
        this.elements = {
          liveRegion: this.querySelector('[id^="GalleryStatus"]'),
          viewer: this.querySelector('[id^="GalleryViewer"]'),
          viewerList: this.querySelector('[id^="Slider-Gallery"]'),
          thumbnails: this.querySelector('[id^="GalleryThumbnails"]'),
          thumbRail: this.querySelector('.ppl-thumbs-rail'),
          thumbList: this.querySelector('[id^="Slider-Thumbnails"]'),
          prevBtn: this.querySelector('[data-gallery-nav="prev"]'),
          nextBtn: this.querySelector('[data-gallery-nav="next"]'),
          counterCurrent: this.querySelector('[data-gallery-current]'),
          counterTotal: this.querySelector('[data-gallery-total]'),
          thumbUpBtn: this.querySelector('[data-thumb-scroll="up"]'),
          thumbDownBtn: this.querySelector('[data-thumb-scroll="down"]'),
        };
        this.mql = window.matchMedia('(min-width: 750px)');
        this.isProgrammaticScroll = false;
        this.programmaticScrollTimer = null;
        this.mobileScrollRaf = null;
        this.thumbCenterTimer = null;

        if (!this.elements.viewer) return;

        if (this.elements.prevBtn) {
          this.elements.prevBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            this.stepMedia(-1);
          });
        }
        if (this.elements.nextBtn) {
          this.elements.nextBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            this.stepMedia(1);
          });
        }

        if (this.elements.thumbnails) {
          this.elements.thumbnails.querySelectorAll('[data-target]').forEach((mediaToSwitch) => {
            const button = mediaToSwitch.querySelector('button');
            if (!button) return;
            button.addEventListener('click', (event) => {
              event.preventDefault();
              this.setActiveMedia(mediaToSwitch.dataset.target, false);
            });
          });
        }

        if (this.elements.thumbUpBtn) {
          this.elements.thumbUpBtn.addEventListener('click', (event) => {
            event.preventDefault();
            this.scrollThumbnails(-1);
          });
        }
        if (this.elements.thumbDownBtn) {
          this.elements.thumbDownBtn.addEventListener('click', (event) => {
            event.preventDefault();
            this.scrollThumbnails(1);
          });
        }

        if (this.elements.viewerList) {
          this.elements.viewerList.addEventListener('scroll', this.onViewerScroll.bind(this), { passive: true });
        }

        if (this.elements.thumbList) {
          this.elements.thumbList.addEventListener('scroll', this.updateThumbScrollState.bind(this), {
            passive: true,
          });
        }

        if (this.elements.thumbRail) {
          this.elements.thumbRail.addEventListener('wheel', this.onThumbRailWheel.bind(this), {
            passive: false,
          });
        }

        this.addEventListener('keydown', this.onKeyDown.bind(this));

        const onBreakpointChange = () => {
          if (!this.mql.matches && this.elements.viewerList) {
            const activeMedia = this.getActiveSlide();
            if (activeMedia) {
              this.elements.viewerList.scrollTo({ left: activeMedia.offsetLeft, behavior: 'auto' });
            }
          }
          this.updateThumbScrollState();
        };
        if (this.mql.addEventListener) {
          this.mql.addEventListener('change', onBreakpointChange);
        } else if (this.mql.addListener) {
          this.mql.addListener(onBreakpointChange);
        }

        if (typeof ResizeObserver !== 'undefined') {
          this.resizeObserver = new ResizeObserver(() => this.updateThumbScrollState());
          this.resizeObserver.observe(this.elements.viewer);
          if (this.elements.thumbList) this.resizeObserver.observe(this.elements.thumbList);
        }

        if (this.dataset.desktopLayout && this.dataset.desktopLayout.includes('thumbnail') && this.mql.matches) {
          this.removeListSemantic();
        }

        this.updateCounter();
        window.requestAnimationFrame(() => this.updateThumbScrollState());
      }

      getSlides() {
        return Array.from(this.elements.viewer.querySelectorAll('.product__media-item[data-media-id]'));
      }

      getActiveSlide() {
        const slides = this.getSlides();
        return slides.find((slide) => slide.classList.contains('is-active')) || slides[0] || null;
      }

      getActiveIndex() {
        const slides = this.getSlides();
        const idx = slides.findIndex((slide) => slide.classList.contains('is-active'));
        return idx >= 0 ? idx : 0;
      }

      stepMedia(delta) {
        const slides = this.getSlides();
        if (slides.length < 2) return;
        const currentIndex = this.getActiveIndex();
        const nextIndex = (currentIndex + delta + slides.length) % slides.length;
        const nextMediaId = slides[nextIndex].dataset.mediaId;
        if (nextMediaId) this.setActiveMedia(nextMediaId, false);
      }

      onKeyDown(event) {
        const tag = event.target && event.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          this.stepMedia(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          this.stepMedia(1);
        }
      }

      onViewerScroll() {
        if (this.mql.matches || this.isProgrammaticScroll || !this.elements.viewerList) return;
        if (this.mobileScrollRaf) return;
        this.mobileScrollRaf = window.requestAnimationFrame(() => {
          this.mobileScrollRaf = null;
          const list = this.elements.viewerList;
          const slides = this.getSlides();
          if (!slides.length) return;
          const center = list.scrollLeft + list.clientWidth / 2;
          let closestSlide = slides[0];
          let closestDistance = Infinity;
          for (const slide of slides) {
            const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
            const distance = Math.abs(slideCenter - center);
            if (distance < closestDistance) {
              closestDistance = distance;
              closestSlide = slide;
            }
          }
          if (!closestSlide || closestSlide.classList.contains('is-active')) return;
          slides.forEach((el) => el.classList.remove('is-active'));
          closestSlide.classList.add('is-active');
          this.updateCounter();
          if (this.elements.thumbnails) {
            const thumbnail = this.elements.thumbnails.querySelector(
              `[data-target="${closestSlide.dataset.mediaId}"]`
            );
            this.setActiveThumbnail(thumbnail, false);
            window.clearTimeout(this.thumbCenterTimer);
            this.thumbCenterTimer = window.setTimeout(() => {
              this.scrollThumbnailIntoView(thumbnail);
            }, 90);
          }
        });
      }

      onSlideChanged(event) {
        if (!this.elements.thumbnails || !event || !event.detail || !event.detail.currentElement) return;
        const thumbnail = this.elements.thumbnails.querySelector(
          `[data-target="${event.detail.currentElement.dataset.mediaId}"]`
        );
        this.setActiveThumbnail(thumbnail, true);
        this.updateCounter();
      }

      setActiveMedia(mediaId, prepend) {
        const activeMedia =
          this.elements.viewer.querySelector(`[data-media-id="${mediaId}"]`) ||
          this.elements.viewer.querySelector('[data-media-id]');
        if (!activeMedia) {
          return;
        }
        this.elements.viewer.querySelectorAll('[data-media-id]').forEach((element) => {
          element.classList.remove('is-active');
        });
        activeMedia.classList.add('is-active');
        activeMedia.classList.remove('scroll-trigger--offscreen');
        const activeImg = activeMedia.querySelector('img');
        if (activeImg && activeImg.loading === 'lazy') {
          activeImg.loading = 'eager';
        }

        if (prepend) {
          if (activeMedia.parentElement.firstElementChild !== activeMedia) {
            activeMedia.parentElement.prepend(activeMedia);
          }
          if (this.elements.thumbnails) {
            const activeThumbnail = this.elements.thumbnails.querySelector(`[data-target="${mediaId}"]`);
            if (activeThumbnail && activeThumbnail.parentElement.firstElementChild !== activeThumbnail) {
              activeThumbnail.parentElement.prepend(activeThumbnail);
            }
          }
          if (this.elements.viewer.slider && typeof this.elements.viewer.resetPages === 'function') {
            this.elements.viewer.resetPages();
          }
        }

        // Scroll ONLY the horizontal mobile media track — NEVER hijack page window scroll.
        if (!this.mql.matches && this.elements.viewerList) {
          this.isProgrammaticScroll = true;
          window.clearTimeout(this.programmaticScrollTimer);
          this.elements.viewerList.scrollTo({
            left: activeMedia.offsetLeft,
            behavior: 'smooth',
          });
          this.programmaticScrollTimer = window.setTimeout(() => {
            this.isProgrammaticScroll = false;
          }, 460);
        }

        this.playActiveMedia(activeMedia);
        this.updateCounter();

        if (this.elements.thumbnails) {
          const activeThumbnail = this.elements.thumbnails.querySelector(`[data-target="${mediaId}"]`);
          this.setActiveThumbnail(activeThumbnail, true);
          if (activeThumbnail) {
            this.announceLiveRegion(activeMedia, activeThumbnail.dataset.mediaPosition);
          }
        }

        this.dispatchEvent(
          new CustomEvent('ppl:mediaChanged', {
            bubbles: true,
            detail: { mediaId, activeMedia },
          })
        );
      }

      updateCounter() {
        const slides = this.getSlides();
        if (!slides.length) return;
        const activeIndex = this.getActiveIndex();
        if (this.elements.counterCurrent) {
          this.elements.counterCurrent.textContent = String(activeIndex + 1);
        }
        if (this.elements.counterTotal) {
          this.elements.counterTotal.textContent = String(slides.length);
        }
      }

      setActiveThumbnail(thumbnail, shouldScroll = true) {
        if (!this.elements.thumbnails || !thumbnail) return;

        this.elements.thumbnails
          .querySelectorAll('button.thumbnail')
          .forEach((element) => element.removeAttribute('aria-current'));
        const button = thumbnail.querySelector('button.thumbnail');
        if (button) button.setAttribute('aria-current', 'true');

        if (shouldScroll) {
          this.scrollThumbnailIntoView(thumbnail);
        }
      }

      scrollThumbnailIntoView(thumbnail) {
        const list = this.elements.thumbList;
        if (!list || !thumbnail) return;

        if (this.mql.matches) {
          // Desktop vertical thumbnail rail: center active thumbnail inside the rail only.
          const targetTop = thumbnail.offsetTop - (list.clientHeight - thumbnail.offsetHeight) / 2;
          list.scrollTo({
            top: Math.max(0, targetTop),
            behavior: 'smooth',
          });
        } else {
          // Mobile horizontal thumbnail strip: center active thumbnail inside the strip only.
          const targetLeft = thumbnail.offsetLeft - (list.clientWidth - thumbnail.offsetWidth) / 2;
          list.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: 'smooth',
          });
        }
      }

      scrollThumbnails(direction) {
        const list = this.elements.thumbList;
        if (!list) return;
        const step = Math.max(160, Math.round(list.clientHeight * 0.65));
        list.scrollBy({
          top: direction * step,
          behavior: 'smooth',
        });
      }

      onThumbRailWheel(event) {
        if (!this.mql.matches) return;
        const list = this.elements.thumbList;
        if (!list) return;
        const maxScroll = list.scrollHeight - list.clientHeight;
        if (maxScroll <= 2) return;

        let deltaY = event.deltaY;
        if (event.deltaMode === 1) {
          deltaY *= 28;
        } else if (event.deltaMode === 2) {
          deltaY *= list.clientHeight;
        }
        if (deltaY === 0) return;

        // Keep wheel scrolling strictly inside the thumbnail rail so the page doesn't move.
        event.preventDefault();
        event.stopPropagation();
        list.scrollTop = Math.max(0, Math.min(maxScroll, list.scrollTop + deltaY));
        this.updateThumbScrollState();
      }

      updateThumbScrollState() {
        const thumbs = this.elements.thumbnails;
        const list = this.elements.thumbList;
        if (!thumbs || !list) return;

        if (!this.mql.matches) {
          thumbs.classList.remove('has-scroll-up', 'has-scroll-down');
          return;
        }

        const hasOverflow = list.scrollHeight > list.clientHeight + 4;
        const canUp = hasOverflow && list.scrollTop > 4;
        const canDown = hasOverflow && list.scrollTop + list.clientHeight < list.scrollHeight - 4;

        thumbs.classList.toggle('has-scroll-up', canUp);
        thumbs.classList.toggle('has-scroll-down', canDown);
        if (this.elements.thumbUpBtn) this.elements.thumbUpBtn.disabled = !canUp;
        if (this.elements.thumbDownBtn) this.elements.thumbDownBtn.disabled = !canDown;
      }

      announceLiveRegion(activeItem, position) {
        if (!this.elements.liveRegion || !window.accessibilityStrings?.imageAvailable) return;
        this.elements.liveRegion.setAttribute('aria-hidden', 'false');
        this.elements.liveRegion.innerHTML = window.accessibilityStrings.imageAvailable.replace(
          '[index]',
          position || ''
        );
        window.setTimeout(() => {
          if (this.elements.liveRegion) {
            this.elements.liveRegion.setAttribute('aria-hidden', 'true');
          }
        }, 2000);
      }

      playActiveMedia(activeItem) {
        if (typeof window.pauseAllMedia === 'function') window.pauseAllMedia();
        const deferredMedia = activeItem.querySelector('.deferred-media');
        if (deferredMedia && typeof deferredMedia.loadContent === 'function') {
          deferredMedia.loadContent(false);
        }
      }

      preventStickyHeader() {
        this.stickyHeader = this.stickyHeader || document.querySelector('sticky-header');
        if (!this.stickyHeader) return;
        this.stickyHeader.dispatchEvent(new Event('preventHeaderReveal'));
      }

      removeListSemantic() {
        if (!this.elements.viewer.slider) return;
        this.elements.viewer.slider.setAttribute('role', 'presentation');
        this.elements.viewer.sliderItems.forEach((slide) => slide.setAttribute('role', 'presentation'));
      }
    }
  );
}
