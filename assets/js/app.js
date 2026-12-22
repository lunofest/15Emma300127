
if ('serviceWorker' in navigator) {
  if (location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('service-worker.js')
        .then(function (reg) {
          console.log('[SW] Registrado con éxito:', reg.scope);
        })
        .catch(function (err) {
          console.warn('[SW] Error al registrar:', err);
        });
    });
  } else {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (r) { r.unregister(); });
      console.log('[SW] Modo local: service worker desactivado y caché limpia.');
    });
    if (window.caches) {
      caches.keys().then(function (keys) {
        keys.forEach(function (k) { caches.delete(k); });
      });
    }
  }
}


/* ============================================================
   INVITACIÓN XV AÑOS · LÓGICA DE LA APLICACIÓN
   Módulos: configuración, intro, fondo animado, cascadas,
   cuenta regresiva, QR, playlist y confirmación.
   ============================================================ */

(function () {
  'use strict';

  var C = window.INVITACION || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Utilidades ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function escapeHTML(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }
  };

  function setText(sel, value) {
    if (value === undefined || value === null) return;
    var el = $(sel);
    if (el) el.textContent = value;
  }
  function setHTML(sel, value) {
    if (value === undefined || value === null) return;
    var el = $(sel);
    if (el) el.innerHTML = value;
  }

  var TAU = Math.PI * 2;
  function rand(min, max) { return min + Math.random() * (max - min); }

  var targetDate = new Date((C.event && C.event.dateISO) || Date.now());
  var timezone = (C.event && C.event.timezone) || 'America/Caracas';
  var musicController = null;

  function weekdayName(date) {
    if (isNaN(date.getTime())) return '';
    try {
      var s = new Intl.DateTimeFormat('es-VE', { weekday: 'long', timeZone: timezone }).format(date);
      return s.charAt(0).toUpperCase() + s.slice(1);
    } catch (e) { return ''; }
  }

  /* ============================================================
     1. APLICAR CONFIGURACIÓN AL HTML
     ============================================================ */
  function applyConfig() {
    var q = C.quinceanera || {};
    var ev = C.event || {};
    var intro = C.intro || {};

    if (C.meta && C.meta.title) document.title = C.meta.title;

    // Sobre de entrada
    setText('.envelope__sig', intro.envelopeTitle);
    setText('.envelope__script', intro.envelopeName || q.firstName);
    setText('.btn--open .btn__label', intro.button);
    setText('.intro__hint', intro.hint);

    // Portada principal (video de fondo del hero)
    var portada = C.portada || {};
    var heroVideo = $('#heroVideo');
    if (heroVideo) {
      if (portada.poster) heroVideo.setAttribute('poster', portada.poster);
      if (portada.video) {
        var heroSource = heroVideo.querySelector('source');
        if (heroSource) heroSource.src = portada.video;
        heroVideo.load();
      }
      if (reduceMotion) {
        heroVideo.removeAttribute('autoplay');
        try { heroVideo.pause(); } catch (e) { /* se queda el poster */ }
      }
    }

    // Hero
    setText('#heroFirstName', q.firstName);
    setText('#heroLastName', q.lastName);

    // Mensaje
    var inv = C.invitation || {};
    setText('#inviteText1', inv.text1);
    setText('#inviteText2', inv.text2);

    // Fecha
    setText('#dateMonth', ev.month);
    setText('#dateDay', ev.day);
    setText('#dateYear', ev.year || (!isNaN(targetDate.getTime()) ? String(targetDate.getFullYear()) : ''));
    var wd = weekdayName(targetDate);
    if (wd) setText('#dateWeekday', wd);
    setText('#dateTime', ev.time);

    // Lugar
    var v = C.venue || {};
    setText('#venueLine1', v.line1);
    setText('#venueLine2', v.line2);
    var addressEl = $('#venueAddress');
    if (addressEl) {
      addressEl.innerHTML = v.addressHTML || '';
      if (!v.addressHTML) addressEl.hidden = true;
    }
    var maps = $('#mapsLink');
    if (maps) {
      if (v.mapsUrl) maps.href = v.mapsUrl; else maps.hidden = true;
      if (v.button) maps.textContent = v.button;
    }
    var cal = $('#calendarLink');
    if (cal) cal.href = ev.calendarUrl || buildCalendarUrl();

    // Dress code
    var d = C.dressCode || {};
    setText('#dressTitle', d.title);
    setText('#dressScript', d.script);
    setText('#dressText', d.text);
    setText('#paletteTitle', d.paletteTitle);
    setText('#dressNote', d.note);
    var swatch = $('#swatch');
    var legend = $('#swatchLegend');
    if (swatch && Array.isArray(d.colors)) {
      swatch.innerHTML = '';
      var names = [];
      d.colors.forEach(function (col) {
        var seg = document.createElement('span');
        seg.style.setProperty('--c', col.hex);
        seg.style.background = col.hex;
        swatch.appendChild(seg);
        names.push(col.name);
      });
      swatch.setAttribute('aria-label', (d.paletteTitle || 'Colores reservados') + ': ' + names.join(', '));
      if (legend) {
        legend.innerHTML = '';
        d.colors.forEach(function (col) {
          var li = document.createElement('li');
          li.style.setProperty('--c', col.hex);
          li.textContent = col.name;
          legend.appendChild(li);
        });
      }
    }

    // Regalos
    var g = C.gifts || {};
    setText('#giftsTitle', g.title);
    setHTML('#giftsText', g.text);
    setText('#giftAliasLabel', g.aliasLabel || 'Alias');
    setText('#giftAlias', g.alias);
    setText('#copyAliasText', g.copyButton || 'Copiar alias');
    var aliasBox = $('#giftAliasBox');
    if (aliasBox) aliasBox.hidden = !g.alias;
    var copyBtn = $('#copyAlias');
    if (copyBtn) copyBtn.hidden = !g.alias;

    // Recuerdos
    var m = C.memories || {};
    setText('#memoriesTitle', m.title);
    setText('#memoriesSub', m.subtitle);
    setText('#memoriesText', m.text);
    setText('#memoriesCaption', m.caption);
    var albumLink = $('#albumLink');
    if (albumLink) {
      if (m.url) albumLink.href = m.url; else albumLink.hidden = true;
      if (m.button) albumLink.textContent = m.button;
    }

    // Playlist
    var p = C.playlist || {};
    setText('#playlistTitle', p.title);
    setHTML('#playlistSub', p.subtitle);
    var themeEl = $('#playlistTheme');
    if (themeEl) {
      if (p.theme) {
        themeEl.innerHTML = 'Tema musical <span aria-hidden="true">✦</span> <strong>' + escapeHTML(p.theme) + '</strong>';
        themeEl.hidden = false;
      } else {
        themeEl.hidden = true;
      }
    }
    setText('#playlistCta', p.cta);
    setText('#playlistSubmit', p.button);
    setText('#playlistThanksTitle', p.thanksTitle);
    setText('#playlistThanksText', p.thanksText);
    setText('#playlistAgain', p.again);
    var pInput = $('#playlistUrl');
    if (pInput && p.placeholder) pInput.setAttribute('placeholder', p.placeholder);

    // Trivia
    var t = C.trivia || {};
    setText('#triviaTitle', t.title);
    setText('#triviaSub', t.subtitle);

    // Asistencia
    var r = C.rsvp || {};
    setText('#rsvpTitle', r.title);
    setText('#rsvpSub', rsvpDeadlineText(r, r.deadlineText || 'Confirma tu presencia hasta el {fecha}'));
    setText('#rsvpText', r.text);
    setText('#rsvpOpen', r.button);

    // Footer
    var f = C.footer || {};
    setText('#footerMeta', f.meta);
    setText('#footerCredit', f.credit);
  }

  function buildCalendarUrl() {
    var ev = C.event || {};
    var start = new Date(ev.dateISO);
    if (isNaN(start.getTime())) return '#';
    var end = new Date(start.getTime() + (Number(ev.durationHours) || 3) * 3600000);
    var fmt = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z'); };
    var v = C.venue || {};
    var address = [
      [v.line1, v.line2].filter(Boolean).join(' '),
      String(v.addressHTML || '').replace(/<br\s*\/?>/gi, ', ').replace(/<[^>]+>/g, '').trim()
    ].filter(Boolean).join(', ');
    var params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ev.calendarTitle || 'Mis XV Años',
      dates: fmt(start) + '/' + fmt(end),
      details: ev.calendarDetails || '',
      location: address
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  }

  function rsvpDeadlineText(R, template) {
    return String(template || '').replace(/\{fecha\}/g, (R && R.deadlineLabel) || '');
  }

  /* ============================================================
     2. REVELADO AL HACER SCROLL
     ============================================================ */
  var revealsStarted = false;

  function initReveals() {
    if (revealsStarted) return;
    revealsStarted = true;
    var items = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ============================================================
     3. PORTADA / SOBRE
     ============================================================ */
  function initIntro() {
    var intro = $('#intro');
    var envelope = $('#envelope');
    var btn = $('#openInvitation');

    function open() {
      if (!intro || intro.classList.contains('is-opening')) return;
      intro.classList.add('is-opening');
      if (envelope) envelope.classList.add('is-open');
      if (btn) btn.disabled = true;
      document.body.classList.remove('is-locked');
      document.body.classList.add('is-ready');
      initReveals();
      if (musicController) musicController.playFromGesture();
      setTimeout(function () { intro.classList.add('is-done'); }, reduceMotion ? 100 : 2000);
    }

    if (!intro) {
      document.body.classList.remove('is-locked');
      document.body.classList.add('is-ready');
      initReveals();
      return;
    }

    if (reduceMotion) initReveals();
    if (btn) btn.addEventListener('click', open);
  }

  /* ============================================================
     4. FONDO ANIMADO (estrellas, bokeh, polvo y estrella fugaz)
     ============================================================ */
  function initFx() {
    var canvas = $('#fx');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var w = 0, h = 0, dpr = 1;
    var stars = [], bokeh = [], dust = [];
    var shooting = null, nextShot = 0, last = 0, rafId = null, running = false;

    function makeBokeh(x, y, r, alpha, hue) {
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, 'rgba(' + hue + ',' + alpha + ')');
      g.addColorStop(0.55, 'rgba(' + hue + ',' + (alpha * 0.55) + ')');
      g.addColorStop(1, 'rgba(' + hue + ',0)');
      return {
        x: x, y: y, r: r, grad: g, baseAlpha: alpha,
        vx: rand(-0.07, 0.07), vy: -rand(0.05, 0.2),
        phase: rand(0, TAU), speed: rand(0.3, 0.8)
      };
    }

    function seed() {
      var area = w * h;
      var nStars = Math.round(Math.min(95, Math.max(35, area / 15000)));
      stars = [];
      for (var i = 0; i < nStars; i++) {
        var big = Math.random() < 0.1;
        stars.push({
          x: rand(0, w), y: rand(0, h),
          r: big ? rand(1.9, 2.9) : rand(0.4, 1.3),
          big: big, base: rand(0.28, 0.72), amp: rand(0.15, 0.32),
          speed: rand(0.5, 2.1), phase: rand(0, TAU)
        });
      }
      var nBokeh = Math.round(Math.min(22, Math.max(7, area / 65000)));
      var hues = ['226,228,233', '198,201,208', '242,243,246', '178,181,189'];
      bokeh = [];
      for (var j = 0; j < nBokeh; j++) {
        bokeh.push(makeBokeh(rand(0, w), rand(0, h), rand(5, 22), rand(0.03, 0.075), hues[Math.floor(Math.random() * hues.length)]));
      }
      var nDust = Math.round(Math.min(40, Math.max(12, area / 36000)));
      dust = [];
      for (var k = 0; k < nDust; k++) {
        dust.push({ x: rand(0, w), y: rand(0, h), r: rand(0.5, 1.1), vx: rand(-0.03, 0.03), vy: -rand(0.04, 0.14), phase: rand(0, TAU), speed: rand(0.4, 1) });
      }
    }

    function drawFlare(x, y, size, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#e3e4e6';
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.quadraticCurveTo(0, -size * 0.11, size, 0);
      ctx.quadraticCurveTo(0, size * 0.11, -size, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.11, 0, 0, size);
      ctx.quadraticCurveTo(-size * 0.11, 0, 0, -size);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.1, size * 0.14), 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    function draw(now, dt) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      // Bokeh (luces desenfocadas que suben lentamente)
      for (var i = 0; i < bokeh.length; i++) {
        var b = bokeh[i];
        b.x += b.vx * dt * 60;
        b.y += b.vy * dt * 60;
        if (b.y < -b.r * 1.3) { b.y = h + b.r; b.x = rand(0, w); }
        if (b.x < -b.r) b.x = w + b.r; else if (b.x > w + b.r) b.x = -b.r;
        var pulse = 0.65 + 0.35 * Math.sin(now / 1000 * b.speed + b.phase);
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.globalAlpha = pulse;
        ctx.fillStyle = b.grad;
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, TAU);
        ctx.fill();
        ctx.restore();
      }

      // Polvo brillante
      for (var d = 0; d < dust.length; d++) {
        var p = dust[d];
        p.x += p.vx * dt * 60;
        p.y += p.vy * dt * 60;
        if (p.y < -4) { p.y = h + 4; p.x = rand(0, w); }
        var pa = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(now / 1000 * p.speed + p.phase));
        ctx.globalAlpha = pa;
        ctx.fillStyle = '#dfe0e2';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fill();
      }

      // Estrellas
      for (var s = 0; s < stars.length; s++) {
        var st = stars[s];
        var tw = 0.55 + 0.45 * Math.sin(now / 1000 * st.speed + st.phase);
        var a = st.base * tw + 0.06;
        if (st.big) {
          drawFlare(st.x, st.y, st.r * 4.4, Math.min(1, a * 1.3));
        } else {
          ctx.globalAlpha = a;
          ctx.fillStyle = '#dbdcde';
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, TAU);
          ctx.fill();
        }
      }

      // Estrella fugaz ocasional
      if (!shooting && dt > 0) {
        if (!nextShot) nextShot = now + rand(3500, 7000);
        if (now > nextShot) {
          shooting = { x: rand(w * 0.15, w * 0.85), y: rand(0, h * 0.32), vx: rand(-760, -560), vy: rand(300, 430), life: 0, dur: rand(750, 1050) };
        }
      }
      if (shooting) {
        shooting.x += shooting.vx * dt;
        shooting.y += shooting.vy * dt;
        shooting.life += dt * 1000;
        var prog = shooting.life / shooting.dur;
        var sa = Math.sin(Math.min(1, prog) * Math.PI) * 0.85;
        var tx = shooting.x - shooting.vx * 0.13;
        var ty = shooting.y - shooting.vy * 0.13;
        var grad = ctx.createLinearGradient(shooting.x, shooting.y, tx, ty);
        grad.addColorStop(0, 'rgba(242,244,248,' + sa + ')');
        grad.addColorStop(1, 'rgba(242,244,248,0)');
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shooting.x, shooting.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        if (prog >= 1) {
          shooting = null;
          nextShot = now + rand(6500, 13000);
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    function frame(now) {
      if (!running) return;
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(now, dt);
      rafId = window.requestAnimationFrame(frame);
    }

    function start() {
      if (running || reduceMotion) return;
      running = true;
      last = performance.now();
      rafId = window.requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = null;
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      shooting = null;
      nextShot = 0;
      seed();
      draw(performance.now(), 0);
    }

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    resize();
    start();
  }

  /* ============================================================
     5. CASCADAS DE CRISTAL A LOS LADOS
     ============================================================ */
  function initCascades() {
    $$('.cascade').forEach(function (side) {
      for (var s = 0; s < 2; s++) {
        var strand = document.createElement('div');
        strand.className = 'strand';
        var baseX = s === 0 ? rand(8, 14) : rand(30, 40);
        strand.style.left = baseX + 'px';

        var top = rand(2.5, 6.5);
        var count = 0;
        while (top < 96 && count < 22) {
          var size = count % 6 === 3 ? rand(8, 15) : rand(3.2, 9);
          var bead = document.createElement('span');
          var kind = Math.random();
          bead.className = 'bead' + (kind < 0.2 ? ' bead--drop' : kind < 0.36 ? ' bead--ring' : '');
          bead.style.top = top.toFixed(2) + '%';
          bead.style.left = rand(-4, 4).toFixed(1) + 'px';
          bead.style.setProperty('--s', size.toFixed(1) + 'px');
          bead.style.setProperty('--dur', rand(2.8, 6).toFixed(2) + 's');
          bead.style.setProperty('--delay', (-Math.random() * 4).toFixed(2) + 's');
          strand.appendChild(bead);
          top += rand(3.4, 6.4);
          count++;
        }
        side.appendChild(strand);
      }
    });
  }

  /* ============================================================
     6. CUENTA REGRESIVA
     ============================================================ */
  function initCountdown() {
    var root = $('#countdown');
    if (!root) return;
    var note = $('#countdownNote');
    var daysEl = $('[data-unit="days"]', root);
    var hoursEl = $('[data-unit="hours"]', root);
    var minutesEl = $('[data-unit="minutes"]', root);
    var secondsEl = $('[data-unit="seconds"]', root);
    var target = targetDate.getTime();

    function pad(n) { return String(n).padStart(2, '0'); }

    function tick() {
      var diff = target - Date.now();
      var left = Math.max(0, diff);
      var days = Math.floor(left / 86400000);
      left -= days * 86400000;
      var hours = Math.floor(left / 3600000);
      left -= hours * 3600000;
      var minutes = Math.floor(left / 60000);
      left -= minutes * 60000;
      var seconds = Math.floor(left / 1000);

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minutesEl) minutesEl.textContent = pad(minutes);
      if (secondsEl) secondsEl.textContent = pad(seconds);
      if (note) note.hidden = !(diff <= 0 && !isNaN(target));
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ============================================================
     7. CÓDIGO QR DE RECUERDOS
     ============================================================ */
  function initQR() {
    var frame = $('#qrFrame');
    var M = C.memories || {};
    if (!frame) return;
    var caption = $('#memoriesCaption');
    var from = M.availableFrom ? new Date(M.availableFrom) : null;
    var url = M.url || window.location.href;
    var unlockTimer = null;

    function renderLocked() {
      frame.classList.add('is-locked');
      frame.innerHTML = '<span>' + escapeHTML(M.lockedText || 'Disponible pronto') + '</span>';
      if (caption) caption.hidden = true;
    }

    function renderImage(src) {
      frame.classList.remove('is-locked');
      frame.classList.add('has-image');
      frame.style.removeProperty('filter');
      var img = document.createElement('img');
      img.alt = 'Código QR para compartir tus fotos de la fiesta';
      img.width = 748;
      img.height = 744;
      img.addEventListener('error', function () {
        frame.classList.remove('has-image');
        renderGenerated();
      });
      frame.innerHTML = '';
      frame.appendChild(img);
      img.src = src;
      if (caption) caption.hidden = false;
    }

    function renderGenerated() {
      frame.classList.remove('is-locked', 'has-image');
      frame.style.removeProperty('filter');
      try {
        if (typeof window.qrcode !== 'function') throw new Error('Librería QR no cargada');
        var qr = null;
        function tryMake(type) {
          var q = window.qrcode(type, 'M');
          q.addData(url);
          q.make();
          return q;
        }
        try { qr = tryMake(0); } catch (e0) {
          for (var type = 3; type <= 14; type++) {
            try { qr = tryMake(type); break; } catch (e1) { /* probar siguiente tipo */ }
          }
        }
        if (!qr) throw new Error('No se pudo generar el QR');

        var n = qr.getModuleCount();
        var d = '';
        for (var r = 0; r < n; r++) {
          for (var c = 0; c < n; c++) {
            if (qr.isDark(r, c)) d += 'M' + c + ' ' + r + 'h1v1h-1z';
          }
        }
        var pad = 2;
        frame.innerHTML = '<svg viewBox="' + (-pad) + ' ' + (-pad) + ' ' + (n + pad * 2) + ' ' + (n + pad * 2) + '" role="img" aria-label="Código QR para compartir tus fotos de la fiesta" shape-rendering="crispEdges"><path d="' + d + '" fill="#e3e4e6"/></svg>';
        if (caption) caption.hidden = false;
        frame.setAttribute('title', url);
      } catch (err) {
        frame.classList.add('is-locked');
        frame.innerHTML = '<span>No se pudo generar el código QR.</span>';
      }
    }

    function renderQR() {
      if (M.qrImage) {
        renderImage(M.qrImage);
        return;
      }
      renderGenerated();
    }

    function refresh() {
      if (from && !isNaN(from.getTime()) && Date.now() < from.getTime()) {
        renderLocked();
        if (!reduceMotion && !unlockTimer) {
          unlockTimer = setInterval(function () {
            if (Date.now() >= from.getTime()) {
              clearInterval(unlockTimer);
              unlockTimer = null;
              renderQR();
            }
          }, 30000);
        }
        return;
      }
      if (unlockTimer) { clearInterval(unlockTimer); unlockTimer = null; }
      renderQR();
    }

    refresh();
  }

  /* ============================================================
     8. PLAYLIST COLABORATIVA
     ============================================================ */
  function initPlaylist() {
    var P = C.playlist || {};
    var form = $('#playlistForm');
    var thanks = $('#playlistThanks');
    var input = $('#playlistUrl');
    var error = $('#playlistError');
    var submit = $('#playlistSubmit');
    var again = $('#playlistAgain');
    if (!form || !input) return;

    var KEY = 'xv_playlist_v1';
    var waNumber = String(P.whatsapp || P.whatsapp2 || '').replace(/\D/g, '');
    var thanksTextEl = $('#playlistThanksText');

    function showError(msg) {
      if (!error) return;
      error.textContent = msg;
      error.hidden = false;
      input.classList.add('is-error');
    }

    input.addEventListener('input', function () {
      input.classList.remove('is-error');
      if (error) error.hidden = true;
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = (input.value || '').trim();
      var normalized = raw;
      if (raw && !/^[a-z][a-z0-9+.-]*:/i.test(raw)) normalized = 'https://' + raw;
      var valid = false;
      try {
        var u = new URL(normalized);
        valid = /^https?:$/.test(u.protocol) && u.hostname.indexOf('.') !== -1 && !/\s/.test(raw);
      } catch (err) { valid = false; }

      if (!raw || !valid) {
        showError('Escribe un enlace válido (Spotify, YouTube, etc.).');
        input.focus();
        return;
      }

      var record = { url: normalized, date: new Date().toISOString() };
      var all = store.get(KEY, []);
      all.push(record);
      store.set(KEY, all.slice(-100));

      if (P.endpoint) {
        try {
          fetch(P.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(record)
          }).catch(function () {});
        } catch (errFetch) { /* guardado localmente */ }
      }

      if (waNumber) {
        var q = C.quinceanera || {};
        var shortName = q.shortName || q.firstName || '';
        var waMsg = '¡Hola! Para la playlist de los XV Años de ' + shortName + ' quiero recomendar este tema: ' + normalized;
        window.open('https://wa.me/' + waNumber + '?text=' + encodeURIComponent(waMsg), '_blank', 'noopener');
        if (thanksTextEl) thanksTextEl.textContent = 'Se abrió WhatsApp con tu recomendación';
      } else if (thanksTextEl) {
        thanksTextEl.textContent = P.thanksText || 'Tu recomendación ha sido guardada';
      }

      if (submit) { submit.disabled = true; submit.textContent = 'Enviando…'; }
      setTimeout(function () {
        if (submit) { submit.disabled = false; submit.textContent = P.button || 'Recomendar'; }
        form.hidden = true;
        if (thanks) thanks.hidden = false;
      }, P.endpoint || waNumber ? 650 : 420);
    });

    if (again) {
      again.addEventListener('click', function () {
        if (thanks) thanks.hidden = true;
        form.hidden = false;
        input.value = '';
        input.classList.remove('is-error');
        if (error) error.hidden = true;
        input.focus({ preventScroll: true });
      });
    }
  }

  /* ============================================================
     9. CONFIRMACIÓN DE ASISTENCIA (RSVP)
     ============================================================ */
  function initRsvp() {
    var R = C.rsvp || {};
    var dialog = $('#rsvpDialog');
    var body = $('#rsvpModalBody');
    var openBtn = $('#rsvpOpen');
    var closeBtn = $('#rsvpClose');
    var saved = $('#rsvpSaved');
    if (!dialog || !body || typeof dialog.showModal !== 'function') {
      if (openBtn) openBtn.hidden = true;
      return;
    }

    var KEY = 'xv_rsvp_v1';
    var current = store.get(KEY, null);
    var deadline = R.deadlineISO ? new Date(R.deadlineISO) : null;
    var hasDeadline = deadline && !isNaN(deadline.getTime());
    var closed = hasDeadline && Date.now() > deadline.getTime();
    var closedMessage = rsvpDeadlineText(R, R.closedText || 'El plazo para confirmar asistencia finalizó el {fecha}.');

    function updateMain() {
      if (current) {
        if (saved) {
          saved.textContent = current.attend === 'yes'
            ? '¡Gracias, ' + current.name + '! Ya confirmaste tu asistencia.'
            : 'Gracias por avisarnos, ' + current.name + '.';
          saved.hidden = false;
        }
        if (openBtn) {
          openBtn.textContent = closed ? 'Confirmación registrada' : 'Editar confirmación';
          openBtn.disabled = closed;
        }
      } else if (closed) {
        if (saved) { saved.textContent = closedMessage; saved.hidden = false; }
        if (openBtn) { openBtn.textContent = R.button || 'Confirmar'; openBtn.disabled = true; }
      } else {
        if (saved) saved.hidden = true;
        if (openBtn) { openBtn.textContent = R.button || 'Confirmar'; openBtn.disabled = false; }
      }
    }

    function buildWaLink(rec) {
      if (!R.whatsapp) return '';
      var digits = String(R.whatsapp).replace(/\D/g, '');
      if (!digits) return '';
      var q = C.quinceanera || {};
      var shortName = q.shortName || q.firstName || '';
      var msg = rec.attend === 'yes'
        ? '¡Hola! Confirmo mi asistencia a los XV Años de ' + shortName + '. Soy ' + rec.name + '.'
        : '¡Hola! Soy ' + rec.name + '. Lamentablemente no podré asistir a los XV Años de ' + shortName + '. ¡Les deseo una noche increíble!';
      return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(msg);
    }

    function renderForm() {
      if (closed) { updateMain(); return; }
      var c = current || {};
      body.innerHTML =
        '<h3 class="modal-title" id="rsvpDialogTitle">Confirma tu asistencia</h3>' +
        '<p class="modal-sub">' + escapeHTML(rsvpDeadlineText(R, R.deadlineText || 'Confirma tu presencia hasta el {fecha}')) + (R.text ? '<br>' + escapeHTML(R.text) : '') + '</p>' +
        '<form class="modal-form" id="rsvpForm" novalidate>' +
          '<div class="field">' +
            '<label for="rsvpName">Nombre y apellido</label>' +
            '<input class="input-pill" id="rsvpName" name="name" type="text" maxlength="60" autocomplete="name" placeholder="Tu nombre" value="' + escapeHTML(c.name || '') + '" aria-describedby="rsvpError">' +
          '</div>' +
          '<fieldset class="field">' +
            '<legend>¿Podrás acompañarme?</legend>' +
            '<div class="choice-row">' +
              '<label class="choice"><input type="radio" name="attend" value="yes"' + (c.attend !== 'no' ? ' checked' : '') + '><span>Sí, asistiré</span></label>' +
              '<label class="choice"><input type="radio" name="attend" value="no"' + (c.attend === 'no' ? ' checked' : '') + '><span>No podré</span></label>' +
            '</div>' +
          '</fieldset>' +
          '<p class="form-error" id="rsvpError" role="alert" hidden></p>' +
          '<button class="btn btn--pill btn--solid btn--sm" type="submit" id="rsvpSubmit">Enviar confirmación</button>' +
        '</form>';

      var form = $('#rsvpForm', body);
      var nameInput = $('#rsvpName', form);
      var err = $('#rsvpError', form);

      nameInput.addEventListener('input', function () {
        nameInput.classList.remove('is-error');
        err.hidden = true;
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = (nameInput.value || '').trim().replace(/\s+/g, ' ');
        if (name.length < 2) {
          nameInput.classList.add('is-error');
          err.textContent = 'Escribe tu nombre para confirmar.';
          err.hidden = false;
          nameInput.focus();
          return;
        }
        var attend = ($('input[name="attend"]:checked', form) || {}).value === 'no' ? 'no' : 'yes';
        current = { name: name, attend: attend, date: new Date().toISOString() };
        store.set(KEY, current);

        if (R.endpoint) {
          try {
            fetch(R.endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
              body: JSON.stringify({ name: name, attend: attend, event: (C.meta && C.meta.title) || '', date: current.date })
            }).catch(function () {});
          } catch (errFetch) { /* guardado localmente */ }
        }

        updateMain();
        renderSuccess();
      });
    }

    function renderSuccess() {
      if (!current) { renderForm(); return; }
      var rec = current;
      var wa = buildWaLink(rec);
      var configured = Boolean(wa || R.endpoint);
      var title = rec.attend === 'yes' ? '¡Gracias, ' + escapeHTML(rec.name) + '!' : 'Gracias por avisarnos, ' + escapeHTML(rec.name);
      var detail = rec.attend === 'yes'
        ? 'Tu presencia está confirmada. ¡Nos vemos en esta noche tan especial!'
        : 'No podrás acompañarme, ¡gracias por avisar!';

      body.innerHTML =
        '<div class="thanks">' +
          '<svg class="thanks__check" viewBox="0 0 96 96" aria-hidden="true"><use href="#ico-check"/></svg>' +
          '<h3 class="thanks__title" id="rsvpDialogTitle">' + title + '</h3>' +
          '<p class="thanks__text">' + detail + '</p>' +
          '<div class="thanks__actions">' +
            (wa ? '<a class="btn btn--pill btn--solid btn--sm" href="' + wa + '" target="_blank" rel="noopener">Enviar por WhatsApp</a>' : '') +
            (!configured ? '<p class="thanks__note">Vista de demostración: todavía no hay un WhatsApp o formulario configurado para recibir la confirmación.</p>' : '') +
            '<button class="btn btn--pill btn--sm" type="button" id="rsvpEdit">Modificar respuesta</button>' +
            '<button class="btn btn--pill btn--sm" type="button" data-close-modal>Volver a la invitación</button>' +
          '</div>' +
        '</div>';

      var editBtn = $('#rsvpEdit', body);
      if (editBtn) editBtn.addEventListener('click', renderForm);
      var closeAction = $('[data-close-modal]', body);
      if (closeAction) closeAction.addEventListener('click', function () { dialog.close(); });
    }

    if (openBtn) {
      openBtn.addEventListener('click', function () {
        if (closed) return;
        if (current) renderSuccess(); else renderForm();
        dialog.showModal();
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });

    updateMain();
  }

  /* ============================================================
     9b. REGALOS · COPIAR ALIAS
     ============================================================ */
  function initGifts() {
    var G = C.gifts || {};
    var alias = String(G.alias || '').trim();
    var btn = $('#copyAlias');
    var btnText = $('#copyAliasText');
    var status = $('#copyAliasStatus');
    if (!btn || !alias) return;

    var label = G.copyButton || 'Copiar alias';
    var okText = G.copiedText || '¡Alias copiado!';
    var errorText = G.copyErrorText || 'No se pudo copiar. Seleccionalo manualmente.';
    var timer = null;

    function fallbackCopy(text) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch (e) {
        return false;
      }
    }

    function showResult(ok) {
      if (timer) { clearTimeout(timer); timer = null; }
      btn.classList.toggle('is-copied', ok);
      if (btnText) btnText.textContent = ok ? okText : label;
      if (status) {
        status.textContent = ok ? okText : errorText;
        status.classList.toggle('is-error', !ok);
      }
      timer = setTimeout(function () {
        btn.classList.remove('is-copied');
        if (btnText) btnText.textContent = label;
        if (status) { status.textContent = ''; status.classList.remove('is-error'); }
        timer = null;
      }, ok ? 2600 : 4200);
    }

    btn.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(alias).then(
          function () { showResult(true); },
          function () { showResult(fallbackCopy(alias)); }
        );
      } else {
        showResult(fallbackCopy(alias));
      }
    });
  }

  /* ============================================================
     9c. TRIVIA · ¿QUÉ TANTO ME CONOCES?
     ============================================================ */
  function initTrivia() {
    var T = C.trivia || {};
    var questions = Array.isArray(T.questions) ? T.questions : [];
    var panel = $('#triviaPanel');
    var section = $('#trivia');
    if (!panel) return;
    if (!questions.length) { if (section) section.hidden = true; return; }

    var total = questions.length;
    var letters = 'ABCDEFGH';
    var index = 0;
    var score = 0;
    var answered = false;

    function fill(template, values) {
      var out = String(template == null ? '' : template);
      Object.keys(values || {}).forEach(function (key) {
        out = out.split('{' + key + '}').join(values[key] == null ? '' : values[key]);
      });
      return out;
    }

    function renderQuestion() {
      var item = questions[index] || {};
      var options = Array.isArray(item.options) ? item.options : [];
      var correct = Number(item.correct);
      if (isNaN(correct) || correct < 0 || correct >= options.length) correct = 0;
      answered = false;

      var dots = '';
      for (var i = 0; i < total; i++) {
        dots += '<i class="' + (i < index ? 'is-done' : i === index ? 'is-on' : '') + '"></i>';
      }
      var opts = '';
      for (var j = 0; j < options.length; j++) {
        opts += '<li><button class="trivia__opt" type="button" data-i="' + j + '">' +
          '<span class="trivia__key" aria-hidden="true">' + (letters.charAt(j) || (j + 1)) + '</span>' +
          '<span class="trivia__opt-text">' + escapeHTML(options[j]) + '</span>' +
          '</button></li>';
      }

      panel.innerHTML =
        '<div class="trivia__top">' +
          '<span class="trivia__count">' + escapeHTML(fill(T.progressLabel || 'Pregunta {n} de {total}', { n: index + 1, total: total })) + '</span>' +
          '<span class="trivia__dots" aria-hidden="true">' + dots + '</span>' +
        '</div>' +
        '<h3 class="trivia__question">' + escapeHTML(item.question || '') + '</h3>' +
        '<ul class="trivia__options">' + opts + '</ul>' +
        '<p class="trivia__feedback" role="status" aria-live="polite"></p>' +
        '<button class="btn btn--pill btn--sm trivia__next" id="triviaNext" type="button" hidden>' +
          escapeHTML(index === total - 1 ? (T.resultButton || 'Ver resultado') : (T.nextButton || 'Siguiente')) +
        '</button>';

      var buttons = $$('.trivia__opt', panel);
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (answered) return;
          answered = true;
          var picked = Number(btn.getAttribute('data-i'));
          var ok = picked === correct;
          if (ok) score++;

          buttons.forEach(function (b) {
            var bi = Number(b.getAttribute('data-i'));
            b.disabled = true;
            if (bi === correct) b.classList.add('is-correct');
            else if (bi === picked) b.classList.add('is-wrong');
          });

          var fb = $('.trivia__feedback', panel);
          if (fb) {
            fb.textContent = ok
              ? (T.correctText || '¡Correcto!')
              : fill(T.wrongText || 'Casi… la respuesta correcta era «{respuesta}».', { respuesta: options[correct] });
            fb.classList.add(ok ? 'is-ok' : 'is-bad');
          }

          var next = $('#triviaNext', panel);
          if (next) {
            next.hidden = false;
            try { next.focus({ preventScroll: true }); } catch (e) { /* navegadores antiguos */ }
          }
        });
      });

      var nextBtn = $('#triviaNext', panel);
      if (nextBtn) nextBtn.addEventListener('click', function () {
        index++;
        if (index >= total) renderResult(); else renderQuestion();
      });
    }

    function renderResult() {
      var results = T.results || {};
      var message = results[String(score)] || '';
      var waNumber = String(T.whatsapp || '').replace(/\D/g, '');
      var q = C.quinceanera || {};
      var shortName = q.shortName || q.firstName || '';
      var waLink = '';
      if (waNumber) {
        var waText = fill(T.whatsappMessage || '¡Hola! Hice la trivia de los XV Años de {nombre} y obtuve {score}/{total}. {mensaje}', {
          nombre: shortName,
          score: score,
          total: total,
          mensaje: message
        });
        waLink = '<a class="btn btn--pill btn--sm btn--solid trivia__wa" id="triviaWhatsapp" href="https://wa.me/' + waNumber + '?text=' + encodeURIComponent(waText) + '" target="_blank" rel="noopener">' +
          escapeHTML(T.whatsappButton || 'Enviar resultado por WhatsApp') + '</a>';
      }

      panel.innerHTML =
        '<div class="trivia__result">' +
          '<p class="trivia__score" aria-label="' + escapeHTML(score + ' de ' + total + ' respuestas correctas') + '">' +
            '<strong>' + score + '</strong><span>/' + total + '</span>' +
          '</p>' +
          '<p class="trivia__score-label">' + escapeHTML(T.scoreLabel || 'Respuestas correctas') + '</p>' +
          '<p class="trivia__message">' + escapeHTML(message) + '</p>' +
          '<div class="trivia__result-actions">' +
            waLink +
            '<button class="btn btn--pill btn--sm" id="triviaAgain" type="button">' + escapeHTML(T.againButton || 'Intentar de nuevo') + '</button>' +
          '</div>' +
        '</div>';

      var again = $('#triviaAgain', panel);
      if (again) again.addEventListener('click', function () {
        index = 0;
        score = 0;
        renderQuestion();
      });
    }

    renderQuestion();
  }

  /* ============================================================
     10. MÚSICA DE FONDO (opcional)
     ============================================================ */
  function initMusic() {
    var cfg = C.music || {};
    var audio = $('#bgMusic');
    var btn = $('#musicBtn');
    if (!audio || !btn || !cfg.src) return;

    audio.src = cfg.src;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = Math.max(0, Math.min(1, Number(cfg.volume) || 0.65));
    btn.hidden = false;

    function sync() {
      var playing = !audio.paused && !audio.ended;
      var label = playing ? 'Pausar música' : 'Reproducir música';
      btn.classList.toggle('is-playing', playing);
      btn.setAttribute('aria-pressed', String(playing));
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
    function play() {
      var p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(function () { sync(); });
    }

    audio.addEventListener('play', sync);
    audio.addEventListener('pause', sync);
    btn.addEventListener('click', function () {
      if (audio.paused) play(); else audio.pause();
    });

    musicController = {
      playFromGesture: function () {
        if (cfg.autoplayOnOpen !== false && audio.paused) play();
      }
    };
  }

  /* ============================================================
     INICIO
     ============================================================ */
  function init() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    applyConfig();
    initCascades();
    initFx();
    initCountdown();
    initQR();
    initPlaylist();
    initRsvp();
    initGifts();
    initTrivia();
    initMusic();
    initIntro();
    if (reduceMotion) window.scrollTo(0, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
