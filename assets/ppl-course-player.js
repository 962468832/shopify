/* ==========================================================================
   PetPartyLab v2.1 — Enhanced Course & Free Tutorial Video Player
   Supports Vimeo Player SDK & YouTube IFrame API with:
   - Poster cover image before play (fast load, crisp mobile 100% width)
   - Dedicated tactile controls: -10s rewind, Play/Pause, +10s forward
   - localStorage resume-from-last-pause memory per video
   - AI Chat launcher helper (Microsoft Clarity Brand Agent + Contact fallback)
   ========================================================================== */
(function () {
  var vimeoPromise = null;
  var ytPromise = null;

  function loadVimeoSDK() {
    if (window.Vimeo && window.Vimeo.Player) return Promise.resolve(window.Vimeo.Player);
    if (!vimeoPromise) {
      vimeoPromise = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'https://player.vimeo.com/api/player.js';
        s.async = true;
        s.onload = function () { resolve(window.Vimeo && window.Vimeo.Player); };
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return vimeoPromise;
  }

  function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (!ytPromise) {
      ytPromise = new Promise(function (resolve) {
        var prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function () {
          if (typeof prev === 'function') prev();
          resolve(window.YT);
        };
        var s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api';
        s.async = true;
        document.head.appendChild(s);
      });
    }
    return ytPromise;
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    var mm = (h > 0 && m < 10 ? '0' : '') + m;
    var ss = (s < 10 ? '0' : '') + s;
    return h > 0 ? h + ':' + mm + ':' + ss : mm + ':' + ss;
  }

  function storageKey(id) {
    return 'ppl_vid_pos_' + String(id || 'default').replace(/[^a-zA-Z0-9_-]/g, '_');
  }

  function getSavedTime(id) {
    try {
      var v = parseFloat(window.localStorage.getItem(storageKey(id)) || '0');
      return isFinite(v) && v > 3 ? v : 0;
    } catch (e) {
      return 0;
    }
  }

  function saveTime(id, sec, dur) {
    try {
      if (dur && sec > dur - 5) {
        window.localStorage.removeItem(storageKey(id));
      } else if (sec > 3) {
        window.localStorage.setItem(storageKey(id), String(Math.floor(sec)));
      }
    } catch (e) {}
  }

  function parseVideo(url) {
    url = String(url || '').trim();
    if (!url) return null;
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url) || /cdn\.shopify\.com\/videos\//i.test(url)) {
      return { provider: 'html5', id: url, embed: url };
    }
    var yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (yt) return { provider: 'youtube', id: yt[1], embed: 'https://www.youtube.com/embed/' + yt[1] + '?enablejsapi=1&rel=0&playsinline=1&autoplay=1' };
    var pvm = url.match(/player\.vimeo\.com\/video\/(\d+)/);
    if (pvm) {
      var hm = url.match(/[?&]h=([a-zA-Z0-9]+)/);
      var h = hm ? hm[1] : '';
      return { provider: 'vimeo', id: pvm[1], hash: h, embed: 'https://player.vimeo.com/video/' + pvm[1] + (h ? '?h=' + h + '&' : '?') + 'autoplay=1&badge=0&autopause=0&title=0&byline=0&portrait=0' };
    }
    var vm = url.match(/vimeo\.com\/(\d+)(?:\/([a-zA-Z0-9]+))?/);
    if (vm) {
      var h2 = vm[2] || '';
      return { provider: 'vimeo', id: vm[1], hash: h2, embed: 'https://player.vimeo.com/video/' + vm[1] + (h2 ? '?h=' + h2 + '&' : '?') + 'autoplay=1&badge=0&autopause=0&title=0&byline=0&portrait=0' };
    }
    if (/^\d+$/.test(url)) {
      return { provider: 'vimeo', id: url, hash: '', embed: 'https://player.vimeo.com/video/' + url + '?autoplay=1&badge=0&autopause=0&title=0&byline=0&portrait=0' };
    }
    return null;
  }

  function initPlayer(root) {
    if (!root || root.dataset.pplPlayerInit === '1') return;
    root.dataset.pplPlayerInit = '1';

    var stage = root.querySelector('[data-ppl-stage]');
    var poster = root.querySelector('[data-ppl-poster]');
    var playTrigger = root.querySelector('[data-ppl-start-play]');
    var resumeBanner = root.querySelector('[data-ppl-resume-btn]');
    var previewEndEl = root.querySelector('[data-ppl-preview-end]');
    var replayPreviewBtn = root.querySelector('[data-ppl-replay-preview]');
    var btnBack = root.querySelector('[data-ppl-ctrl="back"]');
    var btnToggle = root.querySelector('[data-ppl-ctrl="toggle"]');
    var btnFwd = root.querySelector('[data-ppl-ctrl="fwd"]');
    var timeEl = root.querySelector('[data-ppl-time]');

    var activeUrl = root.getAttribute('data-video-url') || '';
    var activeKey = root.getAttribute('data-video-key') || activeUrl;
    var isPreviewMode = root.getAttribute('data-preview-mode') === 'true';
    var activeProvider = null;
    var vimeoPlayer = null;
    var ytPlayer = null;
    var html5Video = null;
    var ytInterval = null;
    var loadWarnTimer = null;
    var isPlaying = false;
    var duration = 0;

    function updateResumeUI() {
      if (isPreviewMode) {
        if (resumeBanner) resumeBanner.hidden = true;
        if (timeEl && !vimeoPlayer && !ytPlayer && !html5Video) {
          timeEl.textContent = '30s free preview';
        }
        return;
      }
      var saved = getSavedTime(activeKey);
      if (resumeBanner) {
        if (saved > 3) {
          resumeBanner.textContent = '▶ Resume from ' + fmtTime(saved);
          resumeBanner.hidden = false;
        } else {
          resumeBanner.hidden = true;
        }
      }
      if (timeEl && !vimeoPlayer && !ytPlayer && !html5Video) {
        timeEl.textContent = saved > 3 ? 'Paused at ' + fmtTime(saved) : 'Ready to play';
      }
    }

    function updateToggleBtn() {
      if (btnToggle) {
        if (isPlaying) {
          btnToggle.textContent = '⏸ Pause';
        } else {
          btnToggle.textContent = isPreviewMode && !html5Video && !vimeoPlayer && !ytPlayer ? '▶ Play 30s Preview' : '▶ Play';
        }
        btnToggle.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      }
    }

    function destroyActive() {
      if (ytInterval) { clearInterval(ytInterval); ytInterval = null; }
      if (loadWarnTimer) { clearTimeout(loadWarnTimer); loadWarnTimer = null; }
      if (vimeoPlayer && typeof vimeoPlayer.destroy === 'function') {
        try { vimeoPlayer.destroy(); } catch (e) {}
      }
      if (ytPlayer && typeof ytPlayer.destroy === 'function') {
        try { ytPlayer.destroy(); } catch (e) {}
      }
      if (html5Video) {
        try { html5Video.pause(); html5Video.removeAttribute('src'); html5Video.load(); } catch (e) {}
      }
      vimeoPlayer = null;
      ytPlayer = null;
      html5Video = null;
      activeProvider = null;
      isPlaying = false;
      duration = 0;
      if (previewEndEl) previewEndEl.hidden = true;
      updateToggleBtn();
    }

    function mountVideo(startAtSec) {
      var parsed = parseVideo(activeUrl);
      if (!parsed || !stage) return;
      destroyActive();
      if (poster) poster.hidden = true;
      if (resumeBanner) resumeBanner.hidden = true;
      if (previewEndEl) previewEndEl.hidden = true;

      var targetStart = !isPreviewMode && typeof startAtSec === 'number' ? startAtSec : 0;

      if (parsed.provider === 'html5') {
        activeProvider = 'html5';
        if (timeEl) timeEl.textContent = 'Loading preview…';
        var video = document.createElement('video');
        video.src = parsed.embed;
        video.playsInline = true;
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');
        video.controls = true;
        video.setAttribute('controlsList', 'nodownload');
        video.preload = 'auto';
        stage.innerHTML = '';
        stage.appendChild(video);
        html5Video = video;

        video.addEventListener('loadedmetadata', function () {
          duration = isFinite(video.duration) ? video.duration : 0;
          if (video.videoWidth && video.videoHeight) {
            root.classList.toggle('is-portrait', video.videoHeight > video.videoWidth);
          }
          if (targetStart > 3 && duration && targetStart < duration - 2) {
            try { video.currentTime = targetStart; } catch (e) {}
          }
          if (timeEl && duration) {
            timeEl.textContent = fmtTime(video.currentTime || 0) + ' / ' + fmtTime(duration);
          }
        });
        video.addEventListener('play', function () {
          if (previewEndEl) previewEndEl.hidden = true;
          isPlaying = true;
          updateToggleBtn();
        });
        video.addEventListener('pause', function () {
          isPlaying = false;
          updateToggleBtn();
          if (!isPreviewMode && duration) saveTime(activeKey, video.currentTime || 0, duration);
        });
        video.addEventListener('timeupdate', function () {
          duration = isFinite(video.duration) ? video.duration : duration;
          if (timeEl) {
            timeEl.textContent = fmtTime(video.currentTime || 0) + (duration ? ' / ' + fmtTime(duration) : '');
          }
        });
        video.addEventListener('ended', function () {
          isPlaying = false;
          updateToggleBtn();
          if (isPreviewMode && previewEndEl) {
            previewEndEl.hidden = false;
          } else {
            try { window.localStorage.removeItem(storageKey(activeKey)); } catch (e) {}
          }
        });

        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {
            isPlaying = false;
            updateToggleBtn();
            if (timeEl) timeEl.textContent = 'Tap ▶ Play to start';
          });
        }
        return;
      }

      if (parsed.provider === 'vimeo') {
        activeProvider = 'vimeo';
        if (timeEl) timeEl.textContent = 'Loading video…';
        stage.innerHTML =
          '<iframe src="' + parsed.embed + '" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
        var iframe = stage.querySelector('iframe');
        // Auto-detect portrait ratio with unlisted hash preserved
        var oembedUrl = 'https://vimeo.com/' + parsed.id + (parsed.hash ? '/' + parsed.hash : '');
        fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(oembedUrl))
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            if (!d || !d.width || !d.height) return;
            var portrait = Number(d.height) > Number(d.width);
            root.classList.toggle('is-portrait', portrait);
          })
          .catch(function () {});

        var vimeoReady = false;
        loadWarnTimer = setTimeout(function () {
          if (!vimeoReady && timeEl) {
            timeEl.textContent = 'Still loading… If blocked, check VPN / third-party cookies';
          }
        }, 8000);

        function bindVimeoInstance() {
          loadVimeoSDK().then(function (VimeoPlayer) {
            if (!VimeoPlayer || !iframe || !stage.contains(iframe)) return;
            if (vimeoPlayer && typeof vimeoPlayer.off === 'function') {
              try {
                vimeoPlayer.off('play');
                vimeoPlayer.off('pause');
                vimeoPlayer.off('timeupdate');
                vimeoPlayer.off('ended');
                vimeoPlayer.off('loaded');
              } catch (e) {}
            }
            vimeoPlayer = new VimeoPlayer(iframe);
            vimeoPlayer.ready().then(function () {
              vimeoReady = true;
              clearTimeout(loadWarnTimer);
              return Promise.all([
                vimeoPlayer.getDuration().catch(function () { return 0; }),
                vimeoPlayer.getVideoWidth().catch(function () { return 0; }),
                vimeoPlayer.getVideoHeight().catch(function () { return 0; })
              ]);
            }).then(function (res) {
              if (!res) return;
              duration = res[0] || duration;
              if (res[1] && res[2]) {
                root.classList.toggle('is-portrait', Number(res[2]) > Number(res[1]));
              }
              if (targetStart > 3) {
                vimeoPlayer.setCurrentTime(targetStart).catch(function () {});
              }
              vimeoPlayer.getPaused().then(function (paused) {
                isPlaying = !paused;
                updateToggleBtn();
                if (paused) {
                  vimeoPlayer.play().catch(function () {
                    if (timeEl && !isPlaying) timeEl.textContent = 'Tap ▶ Play to start';
                  });
                }
              }).catch(function () {});
            }).catch(function () {});

            vimeoPlayer.on('play', function () {
              vimeoReady = true;
              clearTimeout(loadWarnTimer);
              isPlaying = true;
              updateToggleBtn();
            });
            vimeoPlayer.on('pause', function (ev) {
              isPlaying = false;
              updateToggleBtn();
              if (ev && typeof ev.seconds === 'number') saveTime(activeKey, ev.seconds, ev.duration || duration);
            });
            var lastSaved = 0;
            vimeoPlayer.on('timeupdate', function (ev) {
              if (!ev) return;
              vimeoReady = true;
              clearTimeout(loadWarnTimer);
              duration = ev.duration || duration;
              if (timeEl) timeEl.textContent = fmtTime(ev.seconds) + (duration ? ' / ' + fmtTime(duration) : '');
              if (Math.abs(ev.seconds - lastSaved) >= 3) {
                lastSaved = ev.seconds;
                saveTime(activeKey, ev.seconds, duration);
              }
            });
            vimeoPlayer.on('ended', function () {
              isPlaying = false;
              updateToggleBtn();
              try { window.localStorage.removeItem(storageKey(activeKey)); } catch (e) {}
            });
          }).catch(function () {});
        }

        // Re-bind after each iframe load (handles Vimeo Cloudflare Turnstile reload transparently)
        if (iframe) {
          iframe.addEventListener('load', bindVimeoInstance);
        }
        bindVimeoInstance();
      } else if (parsed.provider === 'youtube') {
        activeProvider = 'youtube';
        var slotId = 'pplYtSlot_' + Math.random().toString(36).slice(2, 9);
        stage.innerHTML = '<div id="' + slotId + '"></div>';
        loadYouTubeAPI().then(function (YT) {
          if (!YT || !YT.Player) return;
          ytPlayer = new YT.Player(slotId, {
            videoId: parsed.id,
            playerVars: { autoplay: 1, rel: 0, playsinline: 1, start: Math.floor(targetStart) },
            events: {
              onReady: function (ev) {
                duration = ev.target.getDuration() || 0;
                if (targetStart > 3) ev.target.seekTo(targetStart, true);
              },
              onStateChange: function (ev) {
                isPlaying = ev.data === YT.PlayerState.PLAYING;
                updateToggleBtn();
                if (ev.data === YT.PlayerState.PAUSED) {
                  saveTime(activeKey, ytPlayer.getCurrentTime(), ytPlayer.getDuration());
                } else if (ev.data === YT.PlayerState.ENDED) {
                  try { window.localStorage.removeItem(storageKey(activeKey)); } catch (e) {}
                }
              }
            }
          });
          ytInterval = setInterval(function () {
            if (!ytPlayer || typeof ytPlayer.getCurrentTime !== 'function') return;
            var cur = ytPlayer.getCurrentTime() || 0;
            var dur = ytPlayer.getDuration() || duration;
            duration = dur;
            if (timeEl && dur) timeEl.textContent = fmtTime(cur) + ' / ' + fmtTime(dur);
            if (isPlaying) saveTime(activeKey, cur, dur);
          }, 2000);
        });
      }
    }

    function seekDelta(delta) {
      if (activeProvider === 'html5' && html5Video) {
        if (previewEndEl) previewEndEl.hidden = true;
        var curH = html5Video.currentTime || 0;
        var durH = isFinite(html5Video.duration) ? html5Video.duration : (duration || curH + 30);
        html5Video.currentTime = Math.max(0, Math.min(durH, curH + delta));
      } else if (activeProvider === 'vimeo' && vimeoPlayer) {
        vimeoPlayer.getCurrentTime().then(function (cur) {
          var next = Math.max(0, Math.min(duration || cur + 600, cur + delta));
          vimeoPlayer.setCurrentTime(next).catch(function () {});
        });
      } else if (activeProvider === 'youtube' && ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
        var cur = ytPlayer.getCurrentTime() || 0;
        var next = Math.max(0, Math.min(duration || cur + 600, cur + delta));
        ytPlayer.seekTo(next, true);
      } else {
        var saved = isPreviewMode ? 0 : getSavedTime(activeKey);
        mountVideo(Math.max(0, saved + delta));
      }
    }

    function togglePlay() {
      if (activeProvider === 'html5' && html5Video) {
        if (previewEndEl) previewEndEl.hidden = true;
        if (isPlaying) {
          html5Video.pause();
        } else {
          if (html5Video.ended) html5Video.currentTime = 0;
          html5Video.play().catch(function () {});
        }
      } else if (activeProvider === 'vimeo' && vimeoPlayer) {
        if (isPlaying) vimeoPlayer.pause();
        else vimeoPlayer.play();
      } else if (activeProvider === 'youtube' && ytPlayer) {
        if (isPlaying) ytPlayer.pauseVideo();
        else ytPlayer.playVideo();
      } else {
        mountVideo(isPreviewMode ? 0 : getSavedTime(activeKey));
      }
    }

    if (playTrigger) {
      playTrigger.addEventListener('click', function () {
        mountVideo(isPreviewMode ? 0 : getSavedTime(activeKey));
      });
    }
    if (resumeBanner) {
      resumeBanner.addEventListener('click', function () {
        mountVideo(getSavedTime(activeKey));
      });
    }
    if (replayPreviewBtn) {
      replayPreviewBtn.addEventListener('click', function () {
        if (previewEndEl) previewEndEl.hidden = true;
        if (activeProvider === 'html5' && html5Video) {
          html5Video.currentTime = 0;
          html5Video.play().catch(function () {});
        } else {
          mountVideo(0);
        }
      });
    }
    if (btnBack) btnBack.addEventListener('click', function () { seekDelta(-10); });
    if (btnToggle) btnToggle.addEventListener('click', togglePlay);
    if (btnFwd) btnFwd.addEventListener('click', function () { seekDelta(10); });

    // Expose direct startPlay helper (used by curriculum FREE lesson / 30s preview click)
    root.pplStartPlay = function () {
      if (activeProvider && (html5Video || vimeoPlayer || ytPlayer)) {
        if (previewEndEl) previewEndEl.hidden = true;
        if (html5Video && html5Video.ended) html5Video.currentTime = 0;
        if (!isPlaying) togglePlay();
      } else {
        mountVideo(isPreviewMode ? 0 : getSavedTime(activeKey));
      }
    };

    // Public switchVideo method (used by right-hand playlist/curriculum!)
    root.pplSwitchVideo = function (url, key, coverUrl, autoplay) {
      if (!url) return;
      activeUrl = url;
      activeKey = key || url;
      root.setAttribute('data-video-url', activeUrl);
      root.setAttribute('data-video-key', activeKey);
      if (autoplay) {
        mountVideo(getSavedTime(activeKey));
      } else {
        destroyActive();
        if (stage) stage.innerHTML = '';
        if (poster) {
          var img = poster.querySelector('img');
          if (img && coverUrl) img.src = coverUrl;
          poster.hidden = false;
        }
        updateResumeUI();
      }
    };

    updateResumeUI();
  }

  function initAll() {
    document.querySelectorAll('[data-ppl-player]').forEach(initPlayer);
  }

  // Open AI Chat (Microsoft Clarity Brand Agent) with Contact fallback
  window.PPLOpenAIChat = function () {
    // 1. Try common Clarity Brand Agent launchers (light DOM & shadow roots)
    var candidates = [
      '#clarity-brand-agent-button',
      '[id*="brand-agent"] button',
      '[class*="brand-agent"] button',
      'button[aria-label*="Explore" i]',
      'button[aria-label*="Chat" i]',
      'button[aria-label*="Assistant" i]'
    ];
    for (var i = 0; i < candidates.length; i++) {
      var el = document.querySelector(candidates[i]);
      if (el && el.offsetParent !== null) {
        el.click();
        return true;
      }
    }
    // 2. Scan custom elements with open shadow roots (Clarity Brand Agent often mounts inside a shadow host)
    var all = document.querySelectorAll('body > div, body > [id*="clarity"], body > [class*="clarity"]');
    for (var j = 0; j < all.length; j++) {
      var host = all[j];
      if (host.shadowRoot) {
        var btn = host.shadowRoot.querySelector('button, [role="button"]');
        if (btn) {
          btn.click();
          return true;
        }
      }
    }
    // 3. Fallback to Contact page
    window.location.href = '/pages/contact';
    return false;
  };

  document.addEventListener('click', function (e) {
    var playPreviewBtn = e.target.closest('[data-ppl-play-preview]');
    if (playPreviewBtn) {
      e.preventDefault();
      var playerRoot = document.querySelector('#PplFreeLessonPreview [data-ppl-player]') || document.querySelector('[data-ppl-player]');
      if (playerRoot) {
        playerRoot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        if (typeof playerRoot.pplStartPlay === 'function') playerRoot.pplStartPlay();
      }
      return;
    }
    var chatBtn = e.target.closest('[data-ppl-ai-chat]');
    if (chatBtn) {
      e.preventDefault();
      window.PPLOpenAIChat();
    }
  });

  document.addEventListener('DOMContentLoaded', initAll);
  document.addEventListener('shopify:section:load', initAll);
  window.PPLCoursePlayerInit = initAll;
})();
