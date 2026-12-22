/* ============================================================
   Emil & Shannen — photos shared by guests
   The gallery reads its list from the upload web app's doGet
   (?action=list) and opens each photo in the same lightbox the
   album uses. Nothing else on the site is touched.
   ============================================================ */
(function () {
  var W = window.WEDDING || {};
  var CFG = W.guestPhotos;
  var grid = document.getElementById('gpGrid');
  if (!CFG || !grid) return;

  var uploadUrl = String(CFG.uploadUrl || '').trim();
  var listUrl = String(CFG.listUrl || uploadUrl).trim();
  var refreshSeconds = Math.max(20, parseInt(CFG.refreshSeconds, 10) || 60);
  var maxPhotos = parseInt(CFG.max, 10) || 600;

  var items = [];
  var lastSignature = '';

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
  }
  function withAction(url, extra) {
    if (!url) return '';
    return url + (url.indexOf('?') < 0 ? '?' : '&') + extra;
  }

  /* No endpoint configured yet: keep the whole section out of the page. */
  if (!listUrl) {
    var shell = document.getElementById('photos');
    if (shell) shell.hidden = true;
    return;
  }

  setText('gpKicker', CFG.kicker);
  setText('gpHeading', CFG.heading);
  setText('gpLede', CFG.lede);

  var uploadBtn = document.getElementById('gpUpload');
  if (uploadBtn) {
    if (uploadUrl) uploadBtn.href = uploadUrl;
    else uploadBtn.hidden = true;
  }

  /* ---------- fetching the list ---------- */
  /* JSONP first: it works whatever the browser makes of cross-site
     headers. Plain fetch is the fallback. */
  function loadJson(done) {
    var base = withAction(listUrl, 'action=list&limit=' + maxPhotos);
    var finished = false;
    var script = null;
    var timer = null;
    var name = 'gpCb' + Date.now().toString(36) + Math.floor(Math.random() * 10000);

    function cleanup() {
      if (script && script.parentNode) script.parentNode.removeChild(script);
      try { delete window[name]; } catch (err) { window[name] = undefined; }
      if (timer) clearTimeout(timer);
    }
    function fallback() {
      if (finished) return;
      finished = true;
      cleanup();
      fetchJson(done);
    }

    window[name] = function (data) {
      if (finished) return;
      finished = true;
      cleanup();
      done(null, data);
    };

    script = document.createElement('script');
    script.src = base + '&callback=' + name + '&_=' + Date.now();
    script.onerror = fallback;
    timer = setTimeout(fallback, 9000);
    document.head.appendChild(script);
  }

  function fetchJson(done) {
    if (!window.fetch) { done(new Error('offline')); return; }
    fetch(withAction(listUrl, 'action=list&limit=' + maxPhotos), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) { done(null, data); })
      .catch(function (err) { done(err); });
  }

  /* ---------- drawing ---------- */
  function render() {
    grid.innerHTML = '';
    items.forEach(function (p, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery__item';
      btn.setAttribute('aria-label', 'Open photo ' + (i + 1) + ' of ' + items.length);

      var img = document.createElement('img');
      img.src = p.thumb;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = 'A photograph shared by one of our guests';
      btn.appendChild(img);

      btn.addEventListener('click', function () { lbShow(i); });
      grid.appendChild(btn);
    });

    var count = document.getElementById('gpCount');
    if (count) {
      count.hidden = items.length === 0;
      count.textContent = items.length === 1 ? '1 photo' : items.length + ' photos';
    }
    var empty = document.getElementById('gpEmpty');
    if (empty) {
      empty.textContent = 'No photos yet. If you were with us, be the first to share one.';
      empty.hidden = items.length > 0;
    }
  }

  function apply(data) {
    if (!data || !data.photos || !data.photos.length) {
      if (items.length === 0) { lastSignature = 'empty'; render(); }
      return;
    }
    var signature = data.photos.length + ':' + data.photos[0].id;
    if (signature === lastSignature) return;
    lastSignature = signature;

    items = data.photos.slice(0, maxPhotos).map(function (p) {
      return {
        id: p.id,
        thumb: p.thumb,
        full: p.full || p.thumb
      };
    });
    render();
  }

  function refresh(cb) {
    loadJson(function (err, data) {
      if (!err) {
        apply(data);
      } else if (items.length === 0) {
        var empty = document.getElementById('gpEmpty');
        if (empty) {
          empty.textContent = 'The photos are on their way. Tap Refresh in a moment.';
          empty.hidden = false;
        }
      }
      if (cb) cb(err);
    });
  }

  /* ---------- lightbox (reuses the album's .lb styles) ---------- */
  var lb = document.getElementById('gpLb');
  var lbImg = document.getElementById('gpLbImg');
  var lbCap = document.getElementById('gpLbCap');
  var index = 0;

  function lbShow(i) {
    if (!items.length || !lb) return;
    index = (i + items.length) % items.length;
    var p = items[index];
    lbImg.src = p.full;
    lbImg.alt = 'A photograph shared by one of our guests';
    if (lbCap) lbCap.textContent = (index + 1) + ' / ' + items.length;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    var close = document.getElementById('gpLbClose');
    if (close) close.focus();
  }
  function lbHide() {
    if (!lb) return;
    lb.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  if (lb) {
    var closeBtn = document.getElementById('gpLbClose');
    var prevBtn = document.getElementById('gpLbPrev');
    var nextBtn = document.getElementById('gpLbNext');
    if (closeBtn) closeBtn.addEventListener('click', lbHide);
    if (prevBtn) prevBtn.addEventListener('click', function () { lbShow(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { lbShow(index + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lbHide(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') lbHide();
      else if (e.key === 'ArrowLeft') lbShow(index - 1);
      else if (e.key === 'ArrowRight') lbShow(index + 1);
    });
  }

  /* ---------- go ---------- */
  refresh();

  var refreshBtn = document.getElementById('gpRefresh');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', function () {
      refreshBtn.disabled = true;
      refresh(function () { refreshBtn.disabled = false; });
    });
  }

  /* Keep it current while the section is on screen, so photos added
     during the reception appear without a reload. */
  var section = document.getElementById('photos');
  var onScreen = !('IntersectionObserver' in window);
  if (section && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
    }, { threshold: 0.05 }).observe(section);
  }
  setInterval(function () {
    if (onScreen && !document.hidden) refresh();
  }, refreshSeconds * 1000);
})();
