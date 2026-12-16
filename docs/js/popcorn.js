// Popcorn drawings and flying-kernel effects shared by every page.
(function () {
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Drawings used with <use href="#kernel"> and <use href="#seed">.
  var defs =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<symbol id="kernel" viewBox="0 0 40 40">' +
      '<g stroke="#d6b25e" stroke-width="1.3">' +
        '<circle cx="13" cy="15" r="9" fill="#fffaf0"/>' +
        '<circle cx="26" cy="12" r="9" fill="#fffdf7"/>' +
        '<circle cx="30" cy="24" r="8" fill="#fff6df"/>' +
        '<circle cx="11" cy="26" r="8" fill="#fff8e6"/>' +
        '<circle cx="20" cy="22" r="10" fill="#fffdf8"/>' +
      '</g>' +
      '<ellipse cx="21" cy="31" rx="4.5" ry="2.8" fill="#e3a234"/>' +
      '<circle cx="17" cy="17" r="2.2" fill="#f5d77d" opacity=".8"/>' +
    '</symbol>' +
    '<symbol id="seed" viewBox="0 0 40 40">' +
      '<path d="M20 6 C29 12 31 26 20 34 C9 26 11 12 20 6 Z" fill="#e8b04a" stroke="#b47a1e" stroke-width="2"/>' +
      '<path d="M17 13 C15 18 15 22 16 26" stroke="#fbe2a6" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '</symbol>' +
    '</defs></svg>';

  function ensureLayers() {
    if (!document.getElementById('kernel')) document.body.insertAdjacentHTML('afterbegin', defs);
    if (!document.getElementById('fx')) {
      var fx = document.createElement('div');
      fx.id = 'fx';
      document.body.appendChild(fx);
    }
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  // One kernel flying out of (x, y) in an arc, then falling and fading.
  function popKernel(x, y, o) {
    if (REDUCED) return;
    ensureLayers();
    var size = o.size || rand(22, 38);
    var el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    el.setAttribute('viewBox', '0 0 40 40');
    el.setAttribute('class', 'k');
    el.innerHTML = '<use href="#kernel"/>';
    el.style.width = el.style.height = size + 'px';
    el.style.left = (x - size / 2) + 'px';
    el.style.top = (y - size / 2) + 'px';
    document.getElementById('fx').appendChild(el);
    var vx = o.vx, up = o.up, fall = o.fall || 60, spin = rand(-260, 260);
    var a = el.animate([
      { transform: 'translate(0,0) scale(.2) rotate(0deg)', opacity: 0 },
      { offset: .12, transform: 'translate(' + vx * .2 + 'px,' + (-up * .5) + 'px) scale(1.1) rotate(' + spin * .2 + 'deg)', opacity: 1 },
      { offset: .45, transform: 'translate(' + vx * .6 + 'px,' + (-up) + 'px) scale(1) rotate(' + spin * .55 + 'deg)', opacity: 1 },
      { offset: .8, transform: 'translate(' + vx * .9 + 'px,' + (-up + fall * .7) + 'px) scale(.95) rotate(' + spin * .85 + 'deg)', opacity: 1 },
      { transform: 'translate(' + vx + 'px,' + (-up + fall) + 'px) scale(.9) rotate(' + spin + 'deg)', opacity: 0 }
    ], { duration: o.duration || rand(1100, 1600), easing: 'cubic-bezier(.25,.6,.4,1)' });
    a.onfinish = function () { el.remove(); };
  }

  function burst(x, y, n, spread) {
    spread = spread || 1;
    for (var i = 0; i < n; i++) {
      popKernel(x, y, {
        vx: rand(-160, 160) * spread, up: rand(80, 220) * spread, fall: rand(80, 200),
        size: rand(18, 34), duration: rand(900, 1400)
      });
    }
  }

  function burstFrom(el, n, spread) {
    var r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, n, spread);
  }

  // Striped popcorn bucket. The invisible #mouth marks where popcorn comes out.
  function bucketSvg(label) {
    var n = 7, stripes = '';
    for (var i = 0; i < n; i++) {
      var xt0 = 30 + 240 * i / n, xt1 = 30 + 240 * (i + 1) / n;
      var xb0 = 72 + 156 * i / n, xb1 = 72 + 156 * (i + 1) / n;
      stripes += '<polygon points="' + xt0 + ',150 ' + xt1 + ',150 ' + xb1 + ',380 ' + xb0 + ',380" fill="' + (i % 2 ? '#fffaf2' : '#d6302a') + '"/>';
    }
    var pile = [
      [40,112,46],[78,96,52],[120,86,56],[164,84,56],[206,94,52],[246,110,46],
      [58,70,48],[100,58,54],[146,50,58],[192,58,54],[232,74,46],
      [84,28,46],[128,18,52],[172,22,50],[212,40,44],[150,-6,46]
    ].map(function (k) {
      return '<use href="#kernel" x="' + (k[0] - k[2] / 2 + 10) + '" y="' + (k[1] + 10) + '" width="' + k[2] + '" height="' + k[2] + '"/>';
    }).join('');
    return '<svg viewBox="0 0 300 390" aria-hidden="true">' +
      '<g>' + pile + '</g>' +
      '<rect class="mouth" x="40" y="60" width="220" height="10" fill="none"/>' +
      stripes +
      '<polygon points="30,150 270,150 228,380 72,380" fill="none" stroke="#8f1d18" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="20" y="136" width="260" height="24" rx="9" fill="#b0221d" stroke="#8f1d18" stroke-width="3"/>' +
      '<rect x="88" y="222" width="124" height="78" rx="14" fill="#fff" stroke="#8f1d18" stroke-width="4"/>' +
      '<text x="150" y="276" text-anchor="middle" font-family="Roboto Slab, Georgia, serif" font-weight="900" font-size="40" fill="#c8322b">' + (label || 'POP!') + '</text>' +
      '</svg>';
  }

  // Keeps popcorn popping out of a bucket element until stopped.
  function popLoop(bucketEl, every) {
    if (REDUCED) return function () {};
    var t = setInterval(function () {
      if (document.hidden || !document.body.contains(bucketEl)) return;
      var m = bucketEl.querySelector('.mouth').getBoundingClientRect();
      if (m.bottom < 0 || m.top > window.innerHeight) return;
      popKernel(m.left + m.width / 2 + rand(-m.width * .35, m.width * .35), m.top, {
        vx: rand(-110, 110), up: rand(110, 260), fall: rand(90, 170)
      });
    }, every || 380);
    return function () { clearInterval(t); };
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  document.addEventListener('DOMContentLoaded', ensureLayers);

  window.Popcorn = {
    REDUCED: REDUCED, rand: rand, esc: esc,
    popKernel: popKernel, burst: burst, burstFrom: burstFrom,
    bucketSvg: bucketSvg, popLoop: popLoop
  };
})();
