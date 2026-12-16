// Shared "Opening Night" effects for the v2 pages.
(function () {
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Grain, vignette and (optionally) velvet curtains that sweep open.
  function stage(opts) {
    opts = opts || {};
    document.body.insertAdjacentHTML('beforeend', '<div class="grain"></div>');
    if (!opts.curtains || REDUCED) return Promise.resolve();
    var c = document.createElement('div');
    c.className = 'curtains';
    c.innerHTML = '<div class="valance"></div><div class="curtain l"></div><div class="curtain r"></div>';
    document.body.appendChild(c);
    return new Promise(function (resolve) {
      var go = function () {
        setTimeout(function () {
          c.classList.add('open');
          setTimeout(resolve, 700);
          setTimeout(function () { c.classList.add('gone'); }, 2000);
        }, opts.delay || 350);
      };
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go, go);
    });
  }

  // Puts light bulbs around a .marquee and makes them chase.
  function marquee(el, spacing) {
    var holder = document.createElement('div');
    holder.className = 'bulbs';
    el.appendChild(holder);
    var timer = null;
    function layout() {
      var w = holder.clientWidth, h = holder.clientHeight, s = spacing || 18;
      var nx = Math.max(2, Math.round(w / s)), ny = Math.max(1, Math.round(h / s)), pts = [];
      for (var i = 0; i < nx; i++) pts.push([w * i / nx, 0]);
      for (i = 0; i < ny; i++) pts.push([w, h * i / ny]);
      for (i = 0; i < nx; i++) pts.push([w - w * i / nx, h]);
      for (i = 0; i < ny; i++) pts.push([0, h - h * i / ny]);
      holder.innerHTML = pts.map(function (p) { return '<i style="left:' + p[0] + 'px;top:' + p[1] + 'px"></i>'; }).join('');
    }
    layout();
    var bulbs = function () { return holder.children; }, step = 0;
    function tick() {
      var b = bulbs();
      for (var i = 0; i < b.length; i++) b[i].className = (i + step) % 3 === 0 ? '' : 'on';
      step++;
    }
    tick();
    if (!REDUCED) timer = setInterval(function () { if (!document.hidden) tick(); }, 260);
    var relayout = function () { layout(); tick(); };
    if (window.ResizeObserver) new ResizeObserver(relayout).observe(holder);
    else window.addEventListener('resize', relayout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    return function () { clearInterval(timer); };
  }

  function toast(msg, ms) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, ms || 3200);
  }

  function hop(el) {
    if (!el || REDUCED) return;
    el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
  }

  // Counts a number up (or down) inside an element.
  function countUp(el, from, to, ms) {
    if (REDUCED || from === to) { el.textContent = to; return; }
    var t0 = performance.now(); ms = ms || 900;
    (function frame(t) {
      var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(frame);
    })(t0);
  }

  // Press-and-hold button. --p goes 0 to 1 while held; onDone fires at 1.
  function holdButton(el, ms, onDone, onTap) {
    var start = 0, raf = 0, done = false;
    function set(p) { el.style.setProperty('--p', p.toFixed(3)); }
    function frame(t) {
      var p = Math.min(1, (t - start) / ms);
      set(p);
      if (p >= 1) { done = true; el.classList.remove('holding'); onDone(); return; }
      raf = requestAnimationFrame(frame);
    }
    function down(e) {
      if (el.disabled) return;
      e.preventDefault();
      done = false; start = performance.now(); el.classList.add('holding');
      if (el.setPointerCapture && e.pointerId != null) try { el.setPointerCapture(e.pointerId); } catch (x) {}
      raf = requestAnimationFrame(frame);
      Sound.sizzle(ms);
    }
    function up() {
      if (!start) return;
      cancelAnimationFrame(raf);
      var held = performance.now() - start;
      start = 0; el.classList.remove('holding'); Sound.stop();
      if (!done) {
        set(0);
        if (held < 300 && onTap) onTap();
      }
    }
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', up);
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    // Keyboard: hold Space or Enter.
    el.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) down(e); });
    el.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') up(); });
  }

  // ---------- Sound: made on the fly, no audio files. Off until turned on. ----------
  var Sound = (function () {
    var ctx = null, on = false, live = [];
    function ac() {
      if (!ctx) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    function noise(sec) {
      var c = ac(), b = c.createBuffer(1, Math.ceil(c.sampleRate * sec), c.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      var s = c.createBufferSource(); s.buffer = b; return s;
    }
    function hit(t, gain, freq, decay, type) {
      var c = ac(), s = noise(decay + .05), f = c.createBiquadFilter(), g = c.createGain();
      f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = .8;
      g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.001, t + decay);
      s.connect(f); f.connect(g); g.connect(c.destination); s.start(t); s.stop(t + decay + .05);
      live.push(s);
    }
    return {
      get on() { return on; },
      set on(v) { on = !!v; if (on) ac(); },
      drumroll: function (sec) {
        if (!on || !ac()) return;
        var t = ctx.currentTime, n = Math.floor(sec * 22);
        for (var i = 0; i < n; i++) hit(t + i / 22, .12 + .25 * (i / n), 900, .07);
      },
      crash: function () {
        if (!on || !ac()) return;
        var t = ctx.currentTime;
        hit(t, .9, 180, .25, 'lowpass');
        hit(t, .35, 6000, 1.6, 'highpass');
      },
      pop: function () {
        if (!on || !ac()) return;
        var t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.setValueAtTime(700 + Math.random() * 500, t); o.frequency.exponentialRampToValueAtTime(140, t + .08);
        g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .1);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + .12);
      },
      sizzle: function (ms) {
        if (!on || !ac()) return;
        var t = ctx.currentTime, n = Math.floor(ms / 60);
        for (var i = 0; i < n; i++) hit(t + i * .06 + Math.random() * .03, .03 + .12 * i / n, 3000 + Math.random() * 2000, .03);
      },
      stop: function () { live.forEach(function (s) { try { s.stop(); } catch (e) {} }); live = []; }
    };
  })();

  window.V2 = {
    REDUCED: REDUCED, stage: stage, marquee: marquee, toast: toast, hop: hop,
    countUp: countUp, holdButton: holdButton, Sound: Sound
  };
})();
