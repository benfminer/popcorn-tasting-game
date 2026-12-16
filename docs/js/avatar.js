// Popcorn character avatars: a personality (face) plus a hat and an extra.
// Saved as a short code like "f2-h3-x1".
(function () {
  var INK = '#231f1a';

  var FACES = ['Sunny', 'Cool', 'Silly', 'Shy', 'Wow', 'Grumpy', 'Sleepy', 'Lovey'];
  var HATS = ['No hat', 'Crown', 'Party hat', 'Chef hat', 'Top hat', 'Ball cap', 'Beanie', 'Cowboy hat'];
  var EXTRAS = ['Nothing', 'Shades', 'Glasses', 'Mustache', 'Bow tie', 'Monocle', 'Flower'];

  function body() {
    var puffs = [
      [50, 60, 30, '#fffdf8'], [27, 50, 18, '#fff8e6'], [73, 50, 18, '#fff6df'],
      [37, 31, 18, '#fffaf0'], [63, 31, 18, '#fffdf7'], [50, 24, 16, '#fff8e6'],
      [26, 72, 14, '#fff6df'], [74, 72, 14, '#fffaf0']
    ];
    var g = '<g stroke="#d6b25e" stroke-width="2">';
    // Draw the big face puff last so it sits in front.
    puffs.slice(1).concat([puffs[0]]).forEach(function (p) {
      g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + p[3] + '"/>';
    });
    g += '</g>';
    g += '<ellipse cx="30" cy="38" rx="4" ry="2.6" fill="#f5d77d" opacity=".8"/>';
    g += '<ellipse cx="74" cy="76" rx="3.5" ry="2.2" fill="#f5d77d" opacity=".8"/>';
    return g;
  }

  function dotEyes() {
    return '<circle cx="40" cy="55" r="4.3" fill="' + INK + '"/><circle cx="60" cy="55" r="4.3" fill="' + INK + '"/>' +
      '<circle cx="41.4" cy="53.6" r="1.4" fill="#fff"/><circle cx="61.4" cy="53.6" r="1.4" fill="#fff"/>';
  }
  function blush(op, r) {
    return '<ellipse cx="31" cy="65" rx="' + (r || 5) + '" ry="3" fill="#f4a3a0" opacity="' + (op || .7) + '"/>' +
      '<ellipse cx="69" cy="65" rx="' + (r || 5) + '" ry="3" fill="#f4a3a0" opacity="' + (op || .7) + '"/>';
  }
  function line(d, w) {
    return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w || 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function heart(cx, cy, s) {
    return '<path d="M' + cx + ' ' + (cy + s * .9) +
      ' C' + (cx - s * 1.6) + ' ' + (cy - s * .1) + ',' + (cx - s * .6) + ' ' + (cy - s * 1.3) + ',' + cx + ' ' + (cy - s * .35) +
      ' C' + (cx + s * .6) + ' ' + (cy - s * 1.3) + ',' + (cx + s * 1.6) + ' ' + (cy - s * .1) + ',' + cx + ' ' + (cy + s * .9) + ' Z" fill="#e0464b"/>';
  }

  var faces = [
    // Sunny
    function () { return dotEyes() + line('M40 65 Q50 76 60 65') + blush(); },
    // Cool
    function () {
      return line('M34 55 h11', 3.6) + line('M55 55 h11', 3.6) +
        '<circle cx="41" cy="57.5" r="2.6" fill="' + INK + '"/><circle cx="62" cy="57.5" r="2.6" fill="' + INK + '"/>' +
        line('M42 68 Q52 71 60 64');
    },
    // Silly
    function () {
      return '<circle cx="40" cy="55" r="4.3" fill="' + INK + '"/><circle cx="41.4" cy="53.6" r="1.4" fill="#fff"/>' +
        line('M55 56 Q60 50 65 56') +
        '<path d="M40 64 Q50 76 60 64 Z" fill="' + INK + '"/>' +
        '<ellipse cx="53" cy="70" rx="5" ry="4.2" fill="#e8656a"/>';
    },
    // Shy
    function () {
      return line('M35 57 Q40 51 45 57') + line('M55 57 Q60 51 65 57') +
        line('M46 66 Q50 69 54 66', 2.6) + blush(.9, 6.5);
    },
    // Wow
    function () {
      return '<circle cx="40" cy="54" r="6.5" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="60" cy="54" r="6.5" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="40.5" cy="54.5" r="3.2" fill="' + INK + '"/><circle cx="60.5" cy="54.5" r="3.2" fill="' + INK + '"/>' +
        '<ellipse cx="50" cy="69" rx="5" ry="6" fill="' + INK + '"/>';
    },
    // Grumpy
    function () {
      return dotEyes() + line('M33 46 L45 50', 3.6) + line('M67 46 L55 50', 3.6) + line('M42 70 Q50 63 58 70');
    },
    // Sleepy
    function () {
      return line('M35 55 Q40 59 45 55') + line('M55 55 Q60 59 65 55') +
        '<circle cx="50" cy="68" r="3.2" fill="' + INK + '"/>' +
        '<text x="84" y="30" font-family="Roboto Slab, Georgia, serif" font-weight="900" font-size="14" fill="#7a6a4c">z</text>' +
        '<text x="93" y="20" font-family="Roboto Slab, Georgia, serif" font-weight="900" font-size="10" fill="#7a6a4c">z</text>';
    },
    // Lovey
    function () { return heart(40, 55, 5.2) + heart(60, 55, 5.2) + line('M41 65 Q50 74 59 65') + blush(.6); }
  ];

  var hats = [
    function () { return ''; },
    // Crown
    function () {
      return '<polygon points="31,15 33,-5 42,6 50,-11 58,6 67,-5 69,15" fill="#f4c542" stroke="#a67c00" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<rect x="31" y="10" width="38" height="6" rx="2" fill="#e8b030" stroke="#a67c00" stroke-width="2"/>' +
        '<circle cx="50" cy="4" r="2.6" fill="#c8322b"/><circle cx="40" cy="7" r="1.8" fill="#3d7fd1"/><circle cx="60" cy="7" r="1.8" fill="#3d7fd1"/>';
    },
    // Party hat
    function () {
      return '<polygon points="35,15 50,-15 65,15" fill="#4aa3df" stroke="#2a6f9e" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M41 4 L58 9 M44 -3 L55 1" stroke="#f4c542" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="50" cy="-15" r="4.5" fill="#f4c542" stroke="#a67c00" stroke-width="1.5"/>';
    },
    // Chef hat
    function () {
      return '<g fill="#fff" stroke="#cfc6b8" stroke-width="2"><circle cx="39" cy="-1" r="10"/><circle cx="61" cy="-1" r="10"/><circle cx="50" cy="-6" r="12"/>' +
        '<rect x="35" y="2" width="30" height="14" rx="3"/></g>' +
        '<path d="M42 7 V14 M50 7 V14 M58 7 V14" stroke="#e5ddd0" stroke-width="2"/>';
    },
    // Top hat
    function () {
      return '<rect x="37" y="-15" width="26" height="26" rx="2" fill="' + INK + '"/>' +
        '<rect x="37" y="2" width="26" height="5" fill="#c8322b"/>' +
        '<rect x="27" y="9" width="46" height="6" rx="3" fill="' + INK + '"/>';
    },
    // Ball cap
    function () {
      return '<path d="M30 17 Q30 -3 50 -3 Q70 -3 70 17 Z" fill="#c8322b" stroke="#8f1d18" stroke-width="2"/>' +
        '<path d="M50 14 Q72 9 88 16 Q72 21 50 19 Z" fill="#8f1d18"/>' +
        '<circle cx="50" cy="-3" r="2.6" fill="#8f1d18"/>';
    },
    // Beanie
    function () {
      return '<path d="M30 18 Q30 -7 50 -7 Q70 -7 70 18 Z" fill="#2f8a4c"/>' +
        '<path d="M40 -4 V12 M50 -7 V12 M60 -4 V12" stroke="#256f3c" stroke-width="2"/>' +
        '<rect x="28" y="11" width="44" height="10" rx="4" fill="#256f3c"/>' +
        '<circle cx="50" cy="-9" r="6" fill="#fff" stroke="#cfc6b8" stroke-width="1.5"/>';
    },
    // Cowboy hat
    function () {
      return '<path d="M36 13 Q33 -6 44 -3 Q50 1 56 -3 Q67 -6 64 13 Z" fill="#b9773a" stroke="#6e4220" stroke-width="2"/>' +
        '<rect x="36" y="7" width="28" height="4" fill="#6e4220"/>' +
        '<path d="M14 14 Q50 24 86 14 Q84 20 50 21 Q16 20 14 14 Z" fill="#a0642f" stroke="#6e4220" stroke-width="2" stroke-linejoin="round"/>';
    }
  ];

  var extras = [
    function () { return ''; },
    // Shades
    function () {
      return '<rect x="30" y="48" width="18" height="12" rx="4" fill="' + INK + '"/><rect x="52" y="48" width="18" height="12" rx="4" fill="' + INK + '"/>' +
        '<path d="M48 52 Q50 50 52 52" stroke="' + INK + '" stroke-width="2.5" fill="none"/>' +
        '<path d="M33 51 L38 51 M55 51 L60 51" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>';
    },
    // Glasses
    function () {
      return '<circle cx="40" cy="55" r="9" fill="#fff" fill-opacity=".2" stroke="#5b4636" stroke-width="2.5"/>' +
        '<circle cx="60" cy="55" r="9" fill="#fff" fill-opacity=".2" stroke="#5b4636" stroke-width="2.5"/>' +
        '<path d="M49 54 Q50 51 51 54" stroke="#5b4636" stroke-width="2.5" fill="none"/>';
    },
    // Mustache
    function () {
      return '<path d="M50 62 C46 57 37 57 33 63 C38 61 43 65 50 64 C57 65 62 61 67 63 C63 57 54 57 50 62 Z" fill="#6e4220"/>';
    },
    // Bow tie
    function () {
      return '<polygon points="50,91 37,84 37,98" fill="#c8322b" stroke="#8f1d18" stroke-width="2" stroke-linejoin="round"/>' +
        '<polygon points="50,91 63,84 63,98" fill="#c8322b" stroke="#8f1d18" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="50" cy="91" r="3.8" fill="#8f1d18"/>';
    },
    // Monocle
    function () {
      return '<circle cx="60" cy="55" r="9" fill="#fff" fill-opacity=".2" stroke="#c99a2e" stroke-width="2.6"/>' +
        '<path d="M68 59 Q76 72 67 86" stroke="#c99a2e" stroke-width="1.6" fill="none"/>';
    },
    // Flower
    function () {
      var p = '';
      for (var i = 0; i < 5; i++) {
        var a = i * 72 * Math.PI / 180;
        p += '<circle cx="' + (22 + Math.cos(a) * 5.5).toFixed(1) + '" cy="' + (30 + Math.sin(a) * 5.5).toFixed(1) + '" r="4.6" fill="#f08fb0" stroke="#d0628a" stroke-width="1"/>';
      }
      return p + '<circle cx="22" cy="30" r="3.6" fill="#f4c542"/>';
    }
  ];

  function parse(code) {
    var m = /^f(\d)-h(\d)-x(\d)$/.exec(String(code || ''));
    if (!m) return null;
    var a = { f: +m[1], h: +m[2], x: +m[3] };
    if (a.f >= faces.length || a.h >= hats.length || a.x >= extras.length) return null;
    return a;
  }
  function code(a) { return 'f' + a.f + '-h' + a.h + '-x' + a.x; }
  function random() {
    return code({
      f: Math.floor(Math.random() * faces.length),
      h: Math.floor(Math.random() * hats.length),
      x: Math.floor(Math.random() * extras.length)
    });
  }

  // Returns an <svg> string. Unknown or missing codes draw a plain Sunny kernel.
  function svg(c, cls) {
    var a = parse(c) || { f: 0, h: 0, x: 0 };
    return '<svg class="avatar' + (cls ? ' ' + cls : '') + '" viewBox="-6 -18 112 120" aria-hidden="true">' +
      body() + faces[a.f]() + extras[a.x]() + hats[a.h]() + '</svg>';
  }

  window.Avatar = {
    FACES: FACES, HATS: HATS, EXTRAS: EXTRAS,
    parse: parse, code: code, random: random, svg: svg
  };
})();
