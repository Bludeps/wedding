/* ============================================================
   Emil & Shannen — renders every section from content.js
   ============================================================ */
(function () {
  var W = window.WEDDING;
  if (!W) return;

  var $ = function (id) { return document.getElementById(id); };
  var setText = function (id, value) { var el = $(id); if (el && value != null) el.textContent = value; };
  var fill = function (id, items) {
    var el = $(id);
    if (!el) return;
    el.innerHTML = '';
    (items || []).forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      el.appendChild(li);
    });
  };

  /* ---------- cover + invitation ---------- */
  setText('coverGroom', W.couple.groomShort);
  setText('coverBride', W.couple.brideShort);
  var coverWelcome = $('coverWelcome');
  if (coverWelcome) {
    var wl = W.welcome || {};
    var wlHeading = wl.heading || '', wlBody = wl.body || '';
    setText('coverWelcomeTitle', wlHeading);
    setText('coverWelcomeBody', wlBody);
    var t = $('coverWelcomeTitle'), b = $('coverWelcomeBody');
    if (t) t.hidden = !wlHeading;
    if (b) b.hidden = !wlBody;
    coverWelcome.hidden = !(wlHeading || wlBody);
  }
  setText('coverDate', W.wedding.dateLong);
  setText('invGroom', W.couple.groomShort);
  setText('invBride', W.couple.brideShort);
  setText('dbMonth', W.wedding.monthShort);
  setText('dbDay', W.wedding.day);
  setText('dbYear', W.wedding.year);
  setText('dbTimeWords', W.wedding.timeWords);
  setText('dbTimeShort', W.wedding.timeShort);
  setText('dbTimezone', W.wedding.timezone);
  setText('ceremonyName', W.ceremony.name);
  setText('ceremonyAddr', W.ceremony.address);
  setText('receptionLabel', W.reception.label);
  setText('receptionName', W.reception.name);
  setText('receptionAddr', W.reception.address);

  /* ---------- countdown labels ---------- */
  setText('cdTime', W.wedding.timeShort);
  setText('cdDate', W.wedding.dateLong);

  /* ---------- parents + sponsors ---------- */
  setText('groomParentsLabel', W.parents.groomLabel);
  setText('brideParentsLabel', W.parents.brideLabel);
  fill('groomParents', W.parents.groom);
  fill('brideParents', W.parents.bride);
  /* Principal sponsors render as pairs, row for row, exactly as the printed
     invitation sets them: each gentleman beside his partner. Two columns on
     wide screens; on phones each pair stacks so the pairing never breaks. */
  var pairsEl = $('principalPairs');
  if (pairsEl) {
    pairsEl.innerHTML = '';
    var pL = W.principalSponsors.left || [];
    var pR = W.principalSponsors.right || [];
    for (var pi = 0; pi < Math.max(pL.length, pR.length); pi++) {
      var row = document.createElement('div');
      row.className = 'pairs__row';
      var left = document.createElement('span');
      left.className = 'pairs__l';
      left.textContent = pL[pi] || '';
      var right = document.createElement('span');
      right.className = 'pairs__r';
      right.textContent = pR[pi] || '';
      row.appendChild(left);
      row.appendChild(right);
      pairsEl.appendChild(row);
    }
  }

  var secondary = $('secondary');
  if (secondary) {
    secondary.innerHTML = '';
    W.secondarySponsors.forEach(function (group) {
      var wrap = document.createElement('div');
      wrap.className = 'secondary__group';
      var label = document.createElement('p');
      label.className = 'label';
      label.textContent = group.group;
      var ul = document.createElement('ul');
      ul.className = 'names';
      group.names.forEach(function (name) {
        var li = document.createElement('li');
        li.textContent = name;
        ul.appendChild(li);
      });
      wrap.appendChild(label);
      wrap.appendChild(ul);
      secondary.appendChild(wrap);
    });
  }

  /* ---------- entourage ---------- */
  setText('bestManLabel', W.entourage.bestMan.label);
  setText('bestManName', W.entourage.bestMan.name);
  setText('maidLabel', W.entourage.maidOfHonor.label);
  setText('maidName', W.entourage.maidOfHonor.name);
  setText('groomsmenLabel', W.entourage.groomsmenLabel);
  setText('bridesmaidsLabel', W.entourage.bridesmaidsLabel);
  fill('groomsmen', W.entourage.groomsmen);
  fill('bridesmaids', W.entourage.bridesmaids);
  setText('flowerGirlsLabel', W.entourage.flowerGirlsLabel);
  fill('flowerGirls', W.entourage.flowerGirls);

  var bearers = $('bearers');
  if (bearers) {
    bearers.innerHTML = '';
    W.entourage.bearers.forEach(function (bearer) {
      var div = document.createElement('div');
      var label = document.createElement('p');
      label.className = 'label';
      label.textContent = bearer.label;
      var name = document.createElement('p');
      name.className = 'name-lg';
      name.textContent = bearer.name;
      div.appendChild(label);
      div.appendChild(name);
      bearers.appendChild(div);
    });
  }

  /* ---------- details ---------- */
  setText('detailsHeading', W.details.heading);
  setText('detailsSub', W.details.headingSub);
  setText('detailsIntro', W.details.intro);
  setText('motifLabel', W.details.motifLabel);
  setText('motifValue', W.details.motif);

  var swatches = $('swatches');
  if (swatches) {
    swatches.innerHTML = '';
    W.details.swatches.forEach(function (color) {
      var chip = document.createElement('span');
      chip.style.background = color;
      swatches.appendChild(chip);
    });
  }

  setText('dressTitle', W.details.dressCode.title);
  setText('dressFormality', W.details.dressCode.formality);
  setText('dressNote', W.details.dressCode.note);
  var dressGroups = $('dressGroups');
  if (dressGroups) {
    dressGroups.innerHTML = '';
    (W.details.dressCode.groups || []).forEach(function (group) {
      var box = document.createElement('div');
      box.className = 'dress__group';
      var title = document.createElement('p');
      title.className = 'dress__gtitle';
      title.textContent = group.title;
      box.appendChild(title);
      var body = document.createElement('div');
      body.className = 'dress__gbody';
      if (group.figure) {
        var fig = document.createElement('img');
        fig.className = 'dress__figure';
        fig.src = group.figure;
        fig.width = group.figureW;
        fig.height = group.figureH;
        fig.alt = group.figureAlt || '';
        fig.loading = 'lazy';
        fig.decoding = 'async';
        body.appendChild(fig);
      }
      var dl = document.createElement('dl');
      dl.className = 'dress__lines';
      (group.lines || []).forEach(function (line) {
        var row = document.createElement('div');
        var dt = document.createElement('dt');
        dt.textContent = line.label;
        var dd = document.createElement('dd');
        dd.textContent = line.text;
        row.appendChild(dt);
        row.appendChild(dd);
        dl.appendChild(row);
      });
      body.appendChild(dl);
      box.appendChild(body);
      dressGroups.appendChild(box);
    });
  }
  setText('giftsTitle', W.details.gifts.title);
  setText('giftsText', W.details.gifts.text);

  var giftQrs = $('giftQrs');
  if (giftQrs && W.details.giftQrs) {
    giftQrs.innerHTML = '';
    W.details.giftQrs.forEach(function (g) {
      var fig = document.createElement('figure');
      fig.className = 'gift-qr';
      var img = document.createElement('img');
      img.src = g.src;
      img.alt = g.alt;
      img.width = g.w;
      img.height = g.h;
      img.loading = 'lazy';
      img.decoding = 'async';
      var cap = document.createElement('figcaption');
      var label = document.createElement('span');
      label.className = 'gift-qr__label';
      label.textContent = g.label;
      cap.appendChild(label);
      if (g.saveName) {
        var save = document.createElement('a');
        save.className = 'gift-qr__save';
        save.href = g.src;
        save.setAttribute('download', g.saveName);
        save.textContent = 'Save image';
        cap.appendChild(save);
      }
      fig.appendChild(img);
      fig.appendChild(cap);
      giftQrs.appendChild(fig);
    });
  }
  setText('timelineLabel', W.details.timelineLabel);

  var ICONS = {
    rings: '<svg viewBox="0 0 24 24"><circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M9 9l2-3 2 3"/></svg>',
    camera: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-2.5h5L16 7"/></svg>',
    snack: '<svg viewBox="0 0 24 24"><path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M8 7c0-1.5 1-2 2-2M13 7c0-1.5 1-2 2-2"/></svg>',
    plate: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/></svg>',
    music: '<svg viewBox="0 0 24 24"><circle cx="7" cy="17" r="3"/><circle cx="17" cy="15" r="3"/><path d="M10 17V7l10-2v10"/></svg>'
  };
  var timeline = $('timeline');
  if (timeline) {
    timeline.innerHTML = '';
    W.details.timeline.forEach(function (item) {
      var li = document.createElement('li');
      var icon = document.createElement('span');
      icon.className = 'timeline__icon';
      icon.innerHTML = ICONS[item.icon] || ICONS.rings;
      var label = document.createElement('span');
      label.className = 'timeline__label';
      label.textContent = item.label;
      li.appendChild(icon);
      li.appendChild(label);
      if (item.time) {
        var time = document.createElement('span');
        time.className = 'timeline__time';
        time.textContent = item.time;
        li.appendChild(time);
      }
      timeline.appendChild(li);
    });
  }

  /* ---------- rsvp ---------- */
  setText('closingLine', W.closing.line);
  setText('closingNote', W.closing.note);
  setText('rsvpDeadline', W.rsvp.deadline);
  setText('rsvpSubNote', W.rsvp.note);
  setText('closingSubNote', W.closing.subNote);

  var rsvpBtn = $('rsvpBtn');
  if (rsvpBtn) {
    rsvpBtn.href = W.rsvp.url;
    rsvpBtn.textContent = W.rsvp.label;
  }

  var seatLine = $('seatLine');
  if (seatLine) {
    if (W.seatLine.enabled && W.seatLine.seats) {
      seatLine.textContent = 'We have reserved ' + W.seatLine.seats + ' seat/s for you.';
      seatLine.hidden = false;
    } else {
      seatLine.hidden = true;
    }
  }

  var phone = $('phoneLink');
  if (phone) phone.href = W.contact.phoneHref;
  setText('phoneText', W.contact.phoneDisplay);

  var messenger = $('messengerLink');
  if (messenger) {
    if (W.contact.messengerUrl) {
      messenger.href = W.contact.messengerUrl;
      messenger.hidden = false;
    } else {
      messenger.hidden = true;
    }
  }

  var ceremonyDir = $('ceremonyDir');
  if (ceremonyDir) ceremonyDir.href = W.ceremony.mapsUrl;
  var receptionDir = $('receptionDir');
  if (receptionDir) receptionDir.href = W.reception.mapsUrl;
  setText('dirCeremonyName', 'San Carlos Borromeo Cathedral Parish');
  setText('dirReceptionName', '10.9 Restobar');
  setText('footerNames', W.couple.groomShort + ' & ' + W.couple.brideShort);
  setText('footerDate', W.wedding.dateLong);

  /* ---------- countdown ---------- */
  var target = new Date(W.wedding.iso).getTime();
  var dayEnd = target + (15 * 60 * 60 * 1000);
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function stopCountdown(state) {
    var grid = $('cdGrid');
    if (grid) grid.hidden = true;
    var done = $('cdDone');
    if (done) {
      done.hidden = false;
      done.textContent = state === 'day'
        ? 'Today is the day. We are so glad you are here.'
        : 'We are married. Thank you for celebrating with us on January 9, 2027.';
    }
    var label = document.querySelector('.countdown__label');
    if (label) label.textContent = state === 'day' ? 'TODAY' : 'MARRIED';
  }
  function tick() {
    if (isNaN(target)) return;
    var diff = target - Date.now();
    if (diff <= 0) {
      stopCountdown(Date.now() < dayEnd ? 'day' : 'after');
      clearInterval(timer);
      return;
    }
    var secs = Math.floor(diff / 1000);
    setText('cdDays', String(Math.floor(secs / 86400)));
    setText('cdHours', pad(Math.floor(secs % 86400 / 3600)));
    setText('cdMins', pad(Math.floor(secs % 3600 / 60)));
    setText('cdSecs', pad(secs % 60));
  }
  var timer = setInterval(tick, 1000);
  tick();

  /* ---------- FAQ ---------- */
  var faqList = $('faqList');
  if (faqList && W.faq) {
    faqList.innerHTML = '';
    W.faq.forEach(function (item) {
      var d = document.createElement('details');
      d.className = 'faq__item';
      var q = document.createElement('summary');
      q.className = 'faq__q';
      q.textContent = item.q;
      var a = document.createElement('p');
      a.className = 'faq__a';
      a.textContent = item.a;
      d.appendChild(q);
      d.appendChild(a);
      faqList.appendChild(d);
    });
    /* Wide screens read as an open two-column list; a phone collapses the same
       items into an accordion so eighteen questions stay a short scroll. */
    var faqWide = window.matchMedia('(min-width: 768px)');
    function syncFaqOpen() {
      if (!faqWide.matches) return;
      Array.prototype.forEach.call(faqList.querySelectorAll('details.faq__item'), function (d) { d.open = true; });
    }
    syncFaqOpen();
    if (faqWide.addEventListener) faqWide.addEventListener('change', syncFaqOpen);
    else if (faqWide.addListener) faqWide.addListener(syncFaqOpen);
  }

  /* ---------- Our Story ---------- */
  /* ---- prenup film: poster until the guest chooses to play ---- */
  var film = W.film;
  if (film) {
    setText('filmHeading', film.heading);
    setText('filmLede', film.lede);
    var filmPlay = $('filmPlay'), filmPoster = $('filmPoster'), filmFrame = $('filmFrame');
    var filmHint = $('filmHint'), filmLink = $('filmLink');
    if (filmPoster && film.poster) {
      filmPoster.src = film.poster.src;
      if (film.poster.srcset) filmPoster.srcset = film.poster.srcset;
      if (film.poster.w) filmPoster.width = film.poster.w;
      if (film.poster.h) filmPoster.height = film.poster.h;
      filmPoster.alt = film.poster.alt || '';
    }
    if (filmHint) filmHint.textContent = film.playLabel + ' \u00b7 ' + film.runtime;
    if (filmPlay) filmPlay.setAttribute('aria-label', film.playLabel + ' (' + film.runtime + ')');
    if (filmLink && film.fallbackUrl) filmLink.href = film.fallbackUrl;
    /* the silent loop behind the play button: never a tap target, never sound */
    var filmTeaser = $('filmTeaser');
    if (filmTeaser && filmFrame) {
      var reduceMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      var holdPoster = function () {
        filmFrame.classList.remove('has-teaser');
        try { filmTeaser.pause(); } catch (e) {}
        filmTeaser.style.display = 'none';
      };
      var startTeaser = function () {
        if (reduceMQ && reduceMQ.matches) { holdPoster(); return; }
        filmTeaser.style.display = '';
        filmTeaser.muted = true;
        filmTeaser.setAttribute('muted', '');
        var pr = filmTeaser.play();
        if (pr && pr.catch) pr.catch(function () { holdPoster(); });
      };
      filmTeaser.addEventListener('playing', function () { filmFrame.classList.add('has-teaser'); });
      filmTeaser.addEventListener('error', holdPoster);
      filmTeaser.addEventListener('stalled', function () { /* keep the last frame, no action */ });
      if (reduceMQ && reduceMQ.addEventListener) {
        reduceMQ.addEventListener('change', function (e) { if (e.matches) holdPoster(); else startTeaser(); });
      }
      startTeaser();
    }
    /* the film plays in a pop-up over the page, from the copy hosted with the
       site; the Google Drive link stays as the fallback under the poster and
       inside the pop-up */
    var filmModal = $('filmModal'), filmVideo = $('filmModalVideo');
    var filmModalClose = $('filmModalClose'), filmModalFs = $('filmModalFs');
    var filmModalLink = $('filmModalLink');
    var filmReturnFocus = null;
    if (filmModalLink && film.fallbackUrl) filmModalLink.href = film.fallbackUrl;
    function openFilm() {
      if (!filmModal || !filmVideo) return;
      filmReturnFocus = document.activeElement;
      if (!filmVideo.getAttribute('src')) {
        filmVideo.setAttribute('src', filmVideo.getAttribute('data-src') || 'film-720.mp4');
        filmVideo.load();
      }
      filmModal.hidden = false;
      document.body.style.overflow = 'hidden';
      var pr = filmVideo.play();
      if (pr && pr.catch) pr.catch(function () { /* the controls are there if the browser blocks autoplay */ });
      if (filmModalClose) filmModalClose.focus();
    }
    function closeFilm() {
      if (!filmModal) return;
      try { filmVideo.pause(); } catch (e) {}
      filmModal.hidden = true;
      document.body.style.overflow = '';
      if (filmReturnFocus && filmReturnFocus.focus) filmReturnFocus.focus();
    }
    if (filmPlay) filmPlay.addEventListener('click', openFilm);
    if (filmModalClose) filmModalClose.addEventListener('click', closeFilm);
    if (filmModal) filmModal.addEventListener('click', function (e) { if (e.target === filmModal) closeFilm(); });
    document.addEventListener('keydown', function (e) {
      if (!filmModal || filmModal.hidden) return;
      if (e.key === 'Escape' || e.key === 'Esc') closeFilm();
    });
    if (filmModalFs) filmModalFs.addEventListener('click', function () {
      try {
        if (document.fullscreenElement) { document.exitFullscreen(); return; }
        if (filmVideo.requestFullscreen) filmVideo.requestFullscreen();
        else if (filmVideo.webkitEnterFullscreen) filmVideo.webkitEnterFullscreen();
        else if (filmVideo.webkitRequestFullscreen) filmVideo.webkitRequestFullscreen();
      } catch (err) { /* the video's own full-screen control still works */ }
    });
  }

  var storyBody = $('storyBody');
  if (storyBody && W.story) {
    setText('storyKicker', W.story.kicker);
    setText('storyHeading', W.story.heading);
    var storyPhoto = $('storyPhoto');
    if (storyPhoto && W.story.photo) {
      storyPhoto.src = W.story.photo.small;
      storyPhoto.alt = W.story.photo.alt;
    }
    storyBody.innerHTML = '';
    (W.story.body || []).forEach(function (para) {
      var p = document.createElement('p');
      p.textContent = para;
      storyBody.appendChild(p);
    });
  }

  /* ---------- The album, with a lightbox ---------- */
  var galleryGrid = $('galleryGrid');
  var lightbox = $('lightbox');
  var lbImg = $('lbImg');
  var lbCap = $('lbCap');
  var lbClose = $('lbClose');
  var lbPrev = $('lbPrev');
  var lbNext = $('lbNext');
  var photos = (W.gallery && W.gallery.photos) || [];
  var lbIndex = 0;
  function lbShow(i) {
    if (!photos.length || !lightbox) return;
    lbIndex = (i + photos.length) % photos.length;
    var p = photos[lbIndex];
    lbImg.src = 'album/' + p.id + '-1600.webp';
    lbImg.alt = p.alt;
    lbCap.textContent = (lbIndex + 1) + ' / ' + photos.length;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }
  function lbHide() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
  }
  if (galleryGrid && photos.length) {
    setText('galleryKicker', W.gallery.kicker);
    setText('galleryHeading', W.gallery.heading);
    setText('galleryLede', W.gallery.lede);
    var quoteAt = W.gallery.quoteAfter || 0;
    photos.forEach(function (p, i) {
      if (i === quoteAt && W.gallery.quote) {
        var q = document.createElement('figure');
        q.className = 'gallery__quote';
        var qLine = document.createElement('p');
        qLine.textContent = W.gallery.quote.line;
        var qLabel = document.createElement('span');
        qLabel.textContent = W.gallery.quote.label;
        q.appendChild(qLine);
        q.appendChild(qLabel);
        galleryGrid.appendChild(q);
      }
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery__item';
      btn.setAttribute('aria-label', 'Open photograph ' + (i + 1) + ' of ' + photos.length);
      var img = document.createElement('img');
      img.src = 'album/' + p.id + '-800.webp';
      img.width = p.w;
      img.height = p.h;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = p.alt;
      btn.appendChild(img);
      btn.addEventListener('click', function () { lbShow(i); });
      galleryGrid.appendChild(btn);
    });
    if (lbClose) lbClose.addEventListener('click', lbHide);
    if (lbPrev) lbPrev.addEventListener('click', function () { lbShow(lbIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { lbShow(lbIndex + 1); });
    if (lightbox) {
      lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lbHide(); });
      document.addEventListener('keydown', function (e) {
        if (lightbox.hidden) return;
        if (e.key === 'Escape') lbHide();
        else if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
        else if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
      });
    }
  }

  /* ---------- reveal on scroll ---------- */
  var revealTargets = document.querySelectorAll(
    '.invite__panel, .story__text, .story__photo, .gallery__head, .countdown__grid, .section-title, .parents__col, .pairs__row, .secondary__group, .faq__item, .duo__col, .bearers > div, .photo-strip img, .card, .timeline li, .rsvp .wrap > *'
  );
  var staticPreview = /[?&]static=1/.test(location.search);
  if (!staticPreview) Array.prototype.forEach.call(revealTargets, function (el) { el.classList.add('reveal'); });

  if (!staticPreview && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(revealTargets, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealTargets, function (el) { el.classList.add('is-in'); });
  }

  /* ---------- open the invitation ---------- */
  var cover = $('cover');
  var main = $('main');
  var openBtn = $('openBtn');
  function openInvitation() {
    if (!cover || !main) return;
    main.hidden = false;
    cover.classList.add('is-open');
    var nav = document.getElementById('nav');
    if (nav) nav.hidden = false;
    document.body.classList.add('is-open');
    setTimeout(function () {
      cover.style.display = 'none';
      var invite = document.getElementById('invitation');
      if (invite) invite.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 950);
    window.scrollTo({ top: 0, behavior: 'auto' });
    var heading = main.querySelector('.invite__panel');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      setTimeout(function () { heading.focus({ preventScroll: true }); }, 1000);
    }
  }
  if (openBtn) openBtn.addEventListener('click', openInvitation);

  /* preview helper: ?open=1 renders the invitation without the cover */
  if (/[?&]open=1/.test(location.search) && cover && main) {
    main.hidden = false;
    cover.style.display = 'none';
    var nav0 = document.getElementById('nav');
    if (nav0) nav0.hidden = false;
  }

  /* ---------- Our Wedding Invitation: the printed pages ---------- */
  (function () {
    var PAGES = [
      { src: 'invitation-1-save-the-date-front.webp', w: 905, h: 607, name: 'Save the Date',
        alt: 'Save the Date, front: Emil and Shannen sitting by a fire at night under the words Save the Date' },
      { src: 'invitation-2-save-the-date-back.webp', w: 905, h: 672, name: 'Save the Date, back',
        alt: 'Save the Date, back: the verse I have found the one whom my soul loves, beside a photograph of the couple in the pines' },
      { src: 'invitation-3-invitation.webp', w: 1280, h: 896, name: 'The Invitation',
        alt: 'The invitation: Emil and Shannen request the pleasure of your company, January 9, 2027 at nine in the morning, San Carlos Borromeo Cathedral Parish, reception at 10.9 Restobar' },
      { src: 'invitation-4-parents-and-sponsors.webp?v=10', w: 1280, h: 896, name: 'Parents & Principal Sponsors',
        alt: 'Our parents, the thirteen pairs of principal sponsors, and the secondary sponsors for the candles, the veil and the cord' },
      { src: 'invitation-5-entourage.webp', w: 1280, h: 896, name: 'Bridal Entourage',
        alt: 'The bridal entourage: best man and maid of honor, groomsmen and bridesmaids, flower girls, coin bearer, ring bearer and bible bearer' },
      { src: 'invitation-6-details-of-the-day.webp', w: 1280, h: 896, name: 'Details of the Day',
        alt: 'Details of the day: the attire guide, the navy blue and blush pink motif, a note on gifts and the timeline' }
    ];
    var viewer = $('iv'), stage = $('ivStage'), img = $('ivImg'),
        btnPrev = $('ivPrev'), btnNext = $('ivNext'), btnClose = $('ivClose'),
        btnFull = $('ivFull'), countEl = $('ivCount'), nameEl = $('ivName'),
        list = $('artworkPages');
    if (!viewer || !stage || !img || !list) return;

    var index = 0, lastFocus = null, zoomed = false;

    function unzoom() {
      zoomed = false;
      img.classList.remove('iv__img--zoom');
      img.style.width = '';
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }
    function toggleZoom(ev) {
      if (!zoomed) {
        var box = img.getBoundingClientRect();
        var target = Math.min(img.naturalWidth || 1280, Math.round(box.width * 2));
        if (target <= box.width + 8) return;
        var fx = ev && ev.clientX ? (ev.clientX - box.left) / box.width : 0.5;
        var fy = ev && ev.clientY ? (ev.clientY - box.top) / box.height : 0.5;
        img.style.width = target + 'px';
        img.classList.add('iv__img--zoom');
        zoomed = true;
        var nb = img.getBoundingClientRect();
        stage.scrollLeft = Math.max(0, nb.width * fx - stage.clientWidth / 2);
        stage.scrollTop = Math.max(0, nb.height * fy - stage.clientHeight / 2);
      } else {
        unzoom();
      }
    }

    function warm(i) {
      var p = PAGES[(i + PAGES.length) % PAGES.length];
      if (p) { var pre = new Image(); pre.src = p.src; }
    }
    function show(i) {
      unzoom();
      index = (i + PAGES.length) % PAGES.length;
      var p = PAGES[index];
      img.src = p.src;
      img.width = p.w;
      img.height = p.h;
      img.alt = p.alt;
      countEl.textContent = (index + 1) + ' / ' + PAGES.length;
      nameEl.textContent = p.name;
      warm(index + 1); warm(index - 1);
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      viewer.hidden = false;
      document.body.classList.add('iv-open');
      if (btnClose) btnClose.focus({ preventScroll: true });
    }
    function close() {
      viewer.hidden = true;
      unzoom();
      document.body.classList.remove('iv-open');
      img.removeAttribute('src');
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    list.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-page]') : null;
      if (!btn) return;
      open(parseInt(btn.getAttribute('data-page'), 10) || 0);
    });
    btnPrev.addEventListener('click', function () { show(index - 1); });
    btnNext.addEventListener('click', function () { show(index + 1); });
    btnClose.addEventListener('click', close);
    img.addEventListener('click', function (e) { e.stopPropagation(); toggleZoom(e); });
    viewer.addEventListener('click', function (e) {
      if (e.target === viewer || e.target === stage) close();
    });
    btnFull.addEventListener('click', function () {
      if (document.fullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
      } else if (viewer.requestFullscreen) {
        viewer.requestFullscreen().catch(function () {});
      } else if (viewer.webkitRequestFullscreen) {
        viewer.webkitRequestFullscreen();
      }
    });
    document.addEventListener('fullscreenchange', function () {
      var on = document.fullscreenElement === viewer;
      btnFull.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
      btnFull.title = on ? 'Exit full screen' : 'Full screen';
    });
    document.addEventListener('keydown', function (e) {
      if (viewer.hidden) return;
      if (e.key === 'Escape') { close(); }
      else if (e.key === 'ArrowLeft') { show(index - 1); }
      else if (e.key === 'ArrowRight') { show(index + 1); }
    });

    var sx = 0, sy = 0, tracking = false;
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      if (zoomed) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        show(index + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  })();

})();
