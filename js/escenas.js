/* ==========================================================================
   Utsava · Ilustraciones de cada festividad
   --------------------------------------------------------------------------
   Cada escena se dibuja en SVG dentro de una ventana con arco polilobulado
   (el mismo marco de la portada). Lienzo: 400 × 500.
   Uso: Utsava.escena('diwali', 'variante')
   Las animaciones (clases e-*) están en css/dia.css.
   ========================================================================== */
(function (U) {
  'use strict';

  var contador = 0;
  var r2 = function (n) { return Math.round(n * 10) / 10; };

  /* Generador pseudoaleatorio con semilla: las escenas se ven siempre igual. */
  function azar(semilla) {
    var s = semilla || 7;
    return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }

  /* ---------------- Cielos ---------------- */
  var CIELOS = {
    noche:      [[0, '#08061A'], [0.5, '#1C1236'], [0.85, '#3E1A40'], [1, '#5A1E44']],
    nocheAzul:  [[0, '#060A24'], [0.55, '#15204A'], [1, '#2E2E66']],
    atardecer:  [[0, '#1E0710'], [0.32, '#5E1426'], [0.58, '#B8245A'], [0.76, '#C8705F'], [0.9, '#E2B66A']],
    amanecer:   [[0, '#2B1840'], [0.35, '#7A2E5A'], [0.6, '#E0705A'], [0.8, '#F4B36A'], [1, '#FBE3A6']],
    dia:        [[0, '#DE8A34'], [0.42, '#F2C46B'], [1, '#FBEBC4']],
    primavera:  [[0, '#E3A12C'], [0.5, '#F5D266'], [1, '#FCF0BE']],
    monzon:     [[0, '#26332F'], [0.5, '#4E6658'], [1, '#93AB82']],
    holi:       [[0, '#F4A9C6'], [0.5, '#FBD3BE'], [1, '#FFF1D6']],
    carmesi:    [[0, '#3A0510'], [0.5, '#7E1124'], [1, '#B8242E']],
    pandal:     [[0, '#3A0612'], [0.5, '#7E1428'], [1, '#B83A30']],
    tormenta:   [[0, '#14161F'], [0.5, '#323A4C'], [1, '#5E6478']],
    bruma:      [[0, '#28323C'], [0.5, '#66767A'], [1, '#D6B88C']],
    fuego:      [[0, '#5A1626'], [0.4, '#C8482E'], [0.75, '#F2A33A'], [1, '#FBD78A']]
  };

  /* ---------------- Piezas reutilizables ---------------- */
  function estrellas(n, y0, y1, semilla) {
    var a = azar(semilla), out = '';
    for (var i = 0; i < n; i++) {
      out += '<circle class="e-titila" style="--d:' + r2(a() * 4) + 's" cx="' + r2(48 + a() * 304) + '" cy="' + r2(y0 + a() * (y1 - y0)) + '" r="' + r2(0.5 + a() * 1.2) + '"/>';
    }
    return '<g fill="#FFF4DC">' + out + '</g>';
  }

  function sol(h, cx, cy, r, color) {
    return '<circle class="e-pulso" cx="' + cx + '" cy="' + cy + '" r="' + r * 2.6 + '" fill="' + h.u('glow') + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (color || '#FFE29A') + '"/>';
  }

  function rayos(cx, cy, r1, rr, n, color, ancho) {
    var out = '';
    for (var i = 0; i < n; i++) {
      var t = (Math.PI * 2 * i) / n;
      out += '<line x1="' + r2(cx + Math.cos(t) * r1) + '" y1="' + r2(cy + Math.sin(t) * r1) + '" x2="' + r2(cx + Math.cos(t) * rr) + '" y2="' + r2(cy + Math.sin(t) * rr) + '"/>';
    }
    return '<g class="e-gira" style="transform-origin:' + cx + 'px ' + cy + 'px" stroke="' + color + '" stroke-width="' + (ancho || 2) + '" stroke-linecap="round">' + out + '</g>';
  }

  function lunaLlena(h, cx, cy, r) {
    return '<circle class="e-pulso" cx="' + cx + '" cy="' + cy + '" r="' + r * 2.4 + '" fill="' + h.u('luz') + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#F8EFD4"/>' +
      '<g fill="#D9C9A0" opacity=".45"><circle cx="' + (cx - r * 0.3) + '" cy="' + (cy - r * 0.2) + '" r="' + r * 0.18 + '"/>' +
      '<circle cx="' + (cx + r * 0.25) + '" cy="' + (cy + r * 0.3) + '" r="' + r * 0.24 + '"/><circle cx="' + (cx + r * 0.35) + '" cy="' + (cy - r * 0.35) + '" r="' + r * 0.1 + '"/></g>';
  }

  function lunaCreciente(cx, cy, r, color) {
    return '<path d="M' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 1 0 ' + cx + ' ' + (cy + r) +
      ' A' + r * 0.72 + ' ' + r + ' 0 1 1 ' + cx + ' ' + (cy - r) + 'Z" fill="' + (color || '#F8EFD4') + '"/>';
  }

  function agua(h, y, reflejoX, semilla) {
    var a = azar(semilla || 3), lineas = '';
    for (var i = 0; i < 9; i++) {
      var yy = y + 10 + i * 9, w = 60 - i * 5 + a() * 10;
      lineas += '<rect class="e-titila" style="--d:' + r2(a() * 3) + 's" x="' + r2((reflejoX || 200) - w / 2 + (a() - 0.5) * 12) + '" y="' + yy + '" width="' + r2(w) + '" height="2" rx="1"/>';
    }
    return '<rect y="' + y + '" width="400" height="' + (500 - y) + '" fill="' + h.u('agua') + '"/>' +
      '<g fill="#F6D88E" opacity=".5">' + lineas + '</g>';
  }

  function diya(x, y, s, d) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><g class="e-mece" style="--d:' + (d || 0) + 's">' +
      '<circle class="e-halo" r="13" fill="url(#__halo)"/>' +
      '<path d="M-8 0 Q0 8 8 0Z" fill="#C9883A"/><path d="M-8 0 H8" stroke="#8E5A1E" stroke-width="1"/>' +
      '<path class="e-llama" d="M0 -9 C2.6 -5 2.4 -2 0 -0.5 C-2.4 -2 -2.6 -5 0 -9Z" fill="#FFD983"/>' +
      '</g></g>';
  }

  function hileraDiyas(x0, x1, y, n, s) {
    var out = '';
    for (var i = 0; i < n; i++) out += diya(r2(x0 + ((x1 - x0) * i) / Math.max(n - 1, 1)), y, s || 0.9, r2(i * 0.23));
    return out;
  }

  function cempasuchil(x, y, r, color) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (color || '#F29B2B') + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r2(r * 0.5) + '" fill="#D9731C" opacity=".7"/>';
  }

  function hoja(x, y, ang, largo, color) {
    var w = largo * 0.28;
    return '<path transform="translate(' + x + ' ' + y + ') rotate(' + ang + ')" d="M0 0 C' + w + ' ' + largo * 0.3 + ' ' + w + ' ' + largo * 0.7 + ' 0 ' + largo +
      ' C' + -w + ' ' + largo * 0.7 + ' ' + -w + ' ' + largo * 0.3 + ' 0 0Z" fill="' + (color || '#4E7A3A') + '"/>';
  }

  /* Guirnalda de cempasúchil con hojas de mango (toran). */
  function toran(y, x0, x1, tramos) {
    var out = '', paso = (x1 - x0) / tramos;
    for (var t = 0; t < tramos; t++) {
      var a = x0 + t * paso, b = a + paso;
      for (var i = 0; i <= 8; i++) {
        var k = i / 8, x = a + paso * k, yy = y + Math.sin(Math.PI * k) * 18;
        out += cempasuchil(r2(x), r2(yy), 5.2, i % 2 ? '#F2B33D' : '#EE8A22');
      }
      out += hoja(b, y + 2, 10, 22, '#3E6B34') + hoja(b, y + 2, -10, 22, '#5E8A3A');
    }
    return '<g class="e-mece-lento">' + out + '</g>';
  }

  function cana(x1, y1, x2, y2, color) {
    var c = color || '#6E8B3D', out = '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>';
    var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    for (var d = 24; d < L - 10; d += 26) {
      var px = x1 + ux * d, py = y1 + uy * d;
      out += '<line x1="' + r2(px - uy * 4) + '" y1="' + r2(py + ux * 4) + '" x2="' + r2(px + uy * 4) + '" y2="' + r2(py - ux * 4) + '" stroke="#3E5A22" stroke-width="1.6"/>';
    }
    out += '<path d="M' + x2 + ' ' + y2 + ' c-20 6 -34 22 -40 42 M' + x2 + ' ' + y2 + ' c18 4 32 20 38 40 M' + x2 + ' ' + y2 + ' c-4 -16 -14 -28 -28 -34" fill="none" stroke="#7FA64A" stroke-width="3.2" stroke-linecap="round"/>';
    return out;
  }

  function petalosCayendo(n, colores, semilla) {
    var a = azar(semilla || 11), out = '';
    for (var i = 0; i < n; i++) {
      out += '<ellipse class="e-cae" style="--d:-' + r2(a() * 9) + 's;--t:' + r2(7 + a() * 6) + 's;--x:' + r2(a() * 60 - 30) + 'px" cx="' + r2(50 + a() * 300) + '" cy="-10" rx="3.2" ry="2" fill="' + colores[i % colores.length] + '"/>';
    }
    return out;
  }

  function chispas(n, cx, cy, ancho, semilla) {
    var a = azar(semilla || 5), out = '';
    for (var i = 0; i < n; i++) {
      out += '<circle class="e-chispa" style="--d:-' + r2(a() * 3) + 's;--x:' + r2(a() * 40 - 20) + 'px" cx="' + r2(cx + (a() - 0.5) * ancho) + '" cy="' + cy + '" r="' + r2(1 + a() * 1.6) + '" fill="' + (i % 3 ? '#FFD36A' : '#FF8A3A') + '"/>';
    }
    return out;
  }

  function lluvia(n, x0, x1, semilla) {
    var a = azar(semilla || 9), out = '';
    for (var i = 0; i < n; i++) {
      var x = r2(x0 + a() * (x1 - x0)), y = r2(a() * 500);
      out += '<line class="e-lluvia" style="--d:-' + r2(a() * 1.2) + 's" x1="' + x + '" y1="' + y + '" x2="' + r2(x - 4) + '" y2="' + r2(y + 16) + '"/>';
    }
    return '<g stroke="#CFE0E8" stroke-width="1.2" stroke-linecap="round" opacity=".55">' + out + '</g>';
  }

  function estallido(cx, cy, r, color, d) {
    var out = '';
    for (var i = 0; i < 16; i++) {
      var t = (Math.PI * 2 * i) / 16;
      out += '<line x1="' + r2(Math.cos(t) * r * 0.25) + '" y1="' + r2(Math.sin(t) * r * 0.25) + '" x2="' + r2(Math.cos(t) * r) + '" y2="' + r2(Math.sin(t) * r) + '"/>' +
        '<circle cx="' + r2(Math.cos(t) * r * 1.1) + '" cy="' + r2(Math.sin(t) * r * 1.1) + '" r="1.6" fill="' + color + '" stroke="none"/>';
    }
    return '<g transform="translate(' + cx + ' ' + cy + ')"><g class="e-estalla" style="--d:' + d + 's" stroke="' + color + '" stroke-width="1.6" stroke-linecap="round">' + out + '</g></g>';
  }

  function nubes(lista, color, opacidad) {
    return '<g fill="' + color + '" opacity="' + (opacidad || 1) + '" class="e-deriva">' + lista.map(function (n) {
      return '<ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="' + n[2] + '" ry="' + r2(n[2] * 0.45) + '"/>' +
        '<circle cx="' + (n[0] - n[2] * 0.35) + '" cy="' + (n[1] - n[2] * 0.25) + '" r="' + r2(n[2] * 0.42) + '"/>' +
        '<circle cx="' + (n[0] + n[2] * 0.2) + '" cy="' + (n[1] - n[2] * 0.35) + '" r="' + r2(n[2] * 0.5) + '"/>';
    }).join('') + '</g>';
  }

  function loto(x, y, s, c1, c2) {
    var p = 'M0 0 C9 -10 9 -28 0 -40 C-9 -28 -9 -10 0 0Z', out = '';
    [-62, -32, 32, 62].forEach(function (a) { out += '<path d="' + p + '" transform="rotate(' + a + ')" fill="' + c2 + '"/>'; });
    [-30, 0, 30].forEach(function (a) { out += '<path d="' + p + '" transform="rotate(' + a + ') scale(1.05)" fill="' + c1 + '"/>'; });
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="4" rx="42" ry="8" fill="#3E6B34"/>' + out + '<circle cy="-6" r="5" fill="#F2C23A"/></g>';
  }

  function rangoli(cx, cy, r, aplastar) {
    var colores = ['#B8245A', '#F2A33A', '#2E7D6B', '#F6D88E', '#7B1B2D', '#E36A3A'], out = '';
    for (var k = 0; k < 5; k++) {
      var rr = r * (1 - k * 0.19), n = 16 - k * 2, p = 'M0 0 C' + rr * 0.12 + ' ' + -rr * 0.3 + ' ' + rr * 0.08 + ' ' + -rr * 0.8 + ' 0 ' + -rr + ' C' + -rr * 0.08 + ' ' + -rr * 0.8 + ' ' + -rr * 0.12 + ' ' + -rr * 0.3 + ' 0 0Z';
      for (var i = 0; i < n; i++) out += '<path d="' + p + '" transform="rotate(' + r2((360 / n) * i + k * 7) + ')" fill="' + colores[(k + i) % colores.length] + '"/>';
    }
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(1 ' + (aplastar || 1) + ')">' +
      '<circle r="' + (r + 6) + '" fill="#FBF4E4" opacity=".2"/>' + out + '<circle r="' + r * 0.12 + '" fill="#FFF4DC"/></g>';
  }

  function vaca(x, y, s, color, espejo) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (espejo ? -s : s) + ' ' + s + ')" fill="' + color + '">' +
      '<path d="M0 -30 C6 -42 24 -42 44 -41 C52 -41 56 -47 62 -48 C66 -48 68 -45 68 -42 L74 -48 C80 -48 86 -44 86 -38 C86 -33 82 -31 78 -31 L72 -30 C68 -24 64 -20 62 -16 L62 0 H56 L55 -12 H20 L18 0 H12 L11 -14 C5 -16 1 -21 0 -25Z"/>' +
      '<path d="M0 -26 C-6 -22 -9 -14 -8 -4" fill="none" stroke="' + color + '" stroke-width="2"/>' +
      '<path d="M73 -48 L70 -58 M79 -48 L83 -57" stroke="' + color + '" stroke-width="2.4" stroke-linecap="round"/></g>';
  }

  function perro(x, y, s, color, espejo) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (espejo ? -s : s) + ' ' + s + ')" fill="' + color + '">' +
      '<ellipse cx="10" cy="-12" rx="13" ry="12"/><path d="M6 -20 C8 -34 18 -42 25 -42 L30 -35 C28 -26 28 -14 30 0 H19 C17 -8 14 -11 9 -12Z"/>' +
      '<ellipse cx="28" cy="-44" rx="8.5" ry="6.5"/><path d="M31 -47 L42 -44 L41 -39 L31 -38Z"/><path d="M23 -48 L25 -58 L30 -49Z"/>' +
      '<path d="M-2 -4 C-11 -6 -13 -14 -8 -19" fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="13" cy="0" rx="17" ry="2.5"/></g>';
  }

  function cuervo(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#141014">' +
      '<ellipse cx="0" cy="-11" rx="15" ry="9" transform="rotate(-14 0 -11)"/><circle cx="-13" cy="-21" r="6.5"/>' +
      '<path d="M-18 -23 L-29 -20 L-18 -17Z"/><path d="M12 -8 L28 -3 L26 2 L10 -2Z"/>' +
      '<path d="M-2 -3 L-3 5 M4 -3 L5 5" stroke="#141014" stroke-width="1.6"/><circle cx="-15" cy="-22" r="1.2" fill="#F6D88E"/></g>';
  }

  function personaEspalda(x, y, s, color) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + color + '">' +
      '<circle cy="-34" r="8.5"/><path d="M-14 0 C-14 -18 -8 -25 0 -25 C8 -25 14 -18 14 0Z"/></g>';
  }

  function meditador(x, y, s, color, ushnisha) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + color + '">' +
      '<circle cy="-60" r="13"/>' + (ushnisha ? '<circle cy="-76" r="6"/>' : '') +
      '<path d="M-27 -10 C-27 -34 -15 -45 0 -45 C15 -45 27 -34 27 -10Z"/><ellipse cy="-8" rx="40" ry="11"/></g>';
  }

  function palmera(x, y, alto, inclina, color) {
    var tx = x + inclina, ty = y - alto, out = '<path d="M' + x + ' ' + y + ' Q' + (x + inclina * 0.2) + ' ' + (y - alto * 0.5) + ' ' + tx + ' ' + ty + '" stroke="' + color + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    [[-60, 0.9], [-30, 1], [0, 0.8], [35, 1], [65, 0.9], [-95, 0.6], [95, 0.6]].forEach(function (f) {
      var a = (f[0] - 90) * Math.PI / 180, L = 52 * f[1];
      var ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L + 22;
      out += '<path d="M' + tx + ' ' + ty + ' Q' + r2(tx + Math.cos(a) * L * 0.5) + ' ' + r2(ty + Math.sin(a) * L * 0.6 - 10) + ' ' + r2(ex) + ' ' + r2(ey) + '" stroke="' + color + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    });
    return out;
  }

  function templo(x, y, alto, ancho, color) {
    var w = ancho / 2;
    return '<path d="M' + (x - w) + ' ' + y + ' V' + (y - alto * 0.35) + ' C' + (x - w) + ' ' + (y - alto * 0.62) + ' ' + (x - w * 0.5) + ' ' + (y - alto * 0.85) + ' ' + x + ' ' + (y - alto) +
      ' C' + (x + w * 0.5) + ' ' + (y - alto * 0.85) + ' ' + (x + w) + ' ' + (y - alto * 0.62) + ' ' + (x + w) + ' ' + (y - alto * 0.35) + ' V' + y + 'Z" fill="' + color + '"/>' +
      '<ellipse cx="' + x + '" cy="' + (y - alto - 2) + '" rx="' + r2(w * 0.32) + '" ry="' + r2(w * 0.13) + '" fill="' + color + '"/>' +
      '<path d="M' + x + ' ' + (y - alto - 4) + ' V' + (y - alto - 18) + ' L' + (x + 11) + ' ' + (y - alto - 14) + ' L' + x + ' ' + (y - alto - 10) + '" fill="' + color + '" stroke="' + color + '" stroke-width="1.4"/>';
  }

  function kalasha(x, y, s, coco) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-30 -8 C-46 -30 -36 -62 -14 -70 H14 C36 -62 46 -30 30 -8 C22 2 -22 2 -30 -8Z" fill="' + '#D9A62E' + '"/>' +
      '<path d="M-30 -8 C-46 -30 -36 -62 -14 -70 H-4 C-22 -60 -28 -30 -18 -6Z" fill="#F2CF6A" opacity=".6"/>' +
      '<path d="M-36 -40 H36" stroke="#8E5A1E" stroke-width="2"/><path d="M-34 -32 H34" stroke="#B8245A" stroke-width="3"/>' +
      '<rect x="-16" y="-80" width="32" height="12" rx="3" fill="#C9902A"/>' +
      hoja(-6, -82, 150, 34, '#3E6B34') + hoja(6, -82, -150, 34, '#5E8A3A') + hoja(-2, -82, 175, 30, '#4E7A3A') + hoja(2, -82, -175, 30, '#3E6B34') +
      (coco !== false ? '<ellipse cy="-96" rx="17" ry="19" fill="#7A4A2A"/><path d="M-6 -112 C-2 -120 4 -120 8 -114" stroke="#A86A3A" stroke-width="3" fill="none"/>' : '') +
      '</g>';
  }

  function concha(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-60 10 C-62 -24 -30 -52 10 -50 C44 -48 66 -24 62 0 C60 22 40 34 10 36 L-40 30 C-52 28 -60 22 -60 10Z" fill="#FBF4E4"/>' +
      '<path d="M62 0 C70 4 76 12 74 20 C66 22 58 18 54 12" fill="#F3E3C4"/>' +
      '<path d="M10 -50 C0 -62 -14 -66 -24 -60 C-16 -54 -6 -50 10 -50Z" fill="#F3E3C4"/>' +
      '<path d="M-40 30 C-48 34 -60 34 -68 28 C-62 20 -52 18 -44 20Z" fill="#E9D3A8"/>' +
      '<g fill="none" stroke="#D9B98A" stroke-width="2"><path d="M-30 -30 C-10 -8 30 -10 50 -26"/><path d="M-44 -10 C-20 12 30 12 58 -6"/><path d="M-50 12 C-20 28 30 28 56 14"/></g>' +
      '<g fill="#E9D3A8"><path d="M-24 -48 l4 -12 l4 12z"/><path d="M-6 -54 l4 -12 l4 12z"/><path d="M14 -54 l4 -11 l4 11z"/><path d="M32 -48 l5 -10 l3 12z"/></g>' +
      '<path d="M-40 30 C-20 34 10 36 10 36" stroke="#B8245A" stroke-width="3" fill="none"/></g>';
  }

  function libroAbierto(x, y, s, texto) {
    var lineas = '';
    for (var i = 0; i < 4; i++) {
      lineas += '<path d="M' + (-72 + i * 1) + ' ' + (-14 + i * 9) + ' C-50 ' + (-20 + i * 9) + ' -24 ' + (-18 + i * 9) + ' -10 ' + (-12 + i * 9) + '" />' +
        '<path d="M10 ' + (-12 + i * 9) + ' C24 ' + (-18 + i * 9) + ' 50 ' + (-20 + i * 9) + ' ' + (72 - i) + ' ' + (-14 + i * 9) + '" />';
    }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-90 -26 C-56 -40 -18 -38 0 -22 C18 -38 56 -40 90 -26 L90 30 C56 18 18 20 0 34 C-18 20 -56 18 -90 30Z" fill="#7B1B2D"/>' +
      '<path d="M-84 -30 C-52 -42 -18 -40 0 -26 C18 -40 52 -42 84 -30 L84 24 C52 14 18 16 0 28 C-18 16 -52 14 -84 24Z" fill="#FBF4E4"/>' +
      '<path d="M0 -26 V28" stroke="#D9B98A" stroke-width="1.5"/>' +
      '<g fill="none" stroke="#B89B4C" stroke-width="1.6" stroke-linecap="round" opacity=".8">' + lineas + '</g>' +
      (texto ? '<text x="-40" y="-20" text-anchor="middle" font-family="Tiro Devanagari Hindi, serif" font-size="15" fill="#7B1B2D">' + texto + '</text>' : '') +
      '</g>';
  }

  function nilavilakku(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-18 0 H18 L12 -8 H-12Z" fill="#B8862E"/><rect x="-3" y="-120" width="6" height="112" fill="#C9902A"/>' +
      '<circle cy="-70" r="7" fill="#D9A62E"/><circle cy="-40" r="5" fill="#D9A62E"/><path d="M-20 -122 Q0 -110 20 -122Z" fill="#D9A62E"/>' +
      [-14, -5, 5, 14].map(function (dx, i) { return diya(dx, -124, 0.55, i * 0.25); }).join('') + '<path d="M-4 -138 L0 -150 L4 -138Z" fill="#D9A62E"/></g>';
  }

  /* ---------------- Escenas ---------------- */
  var E = {};

  E.cometas = function (v, h) {
    var cometas = [[118, 165, '#B8245A', '#F2A33A', -14], [252, 112, '#2E7D6B', '#F6D88E', 10], [300, 232, '#E9B949', '#7B1B2D', 16], [168, 262, '#F2A33A', '#FFF4DC', -6], [85, 250, '#FFF4DC', '#B8245A', 8]];
    var out = cometas.map(function (c, i) {
      return '<path d="M' + c[0] + ' ' + (c[1] + 28) + ' Q' + (c[0] + 26) + ' ' + r2((c[1] + 470) / 2) + ' ' + (150 + i * 30) + ' 450" fill="none" stroke="#FFF4DC" stroke-width=".7" opacity=".55"/>' +
        '<g transform="translate(' + c[0] + ' ' + c[1] + ') rotate(' + c[4] + ')"><g class="e-oscila-c" style="--d:' + i * 0.6 + 's">' +
        '<path d="M0 -24 L19 0 L0 28 L-19 0Z" fill="' + c[2] + '"/><path d="M0 -24 L19 0 L0 28Z" fill="' + c[3] + '"/>' +
        '<path d="M0 -24 V28 M-19 0 H19" stroke="#2A0912" stroke-opacity=".3" stroke-width=".8"/>' +
        '<path d="M0 28 l-6 9 h12z" fill="' + c[3] + '"/><path d="M0 37 c-4 6 4 8 0 14" stroke="' + c[2] + '" stroke-width="1.4" fill="none"/></g></g>';
    }).join('');
    var a = azar(4), lejanas = '';
    for (var i = 0; i < 9; i++) lejanas += '<path transform="translate(' + r2(70 + a() * 260) + ' ' + r2(80 + a() * 200) + ') rotate(' + r2(a() * 30 - 15) + ')" d="M0 -5 L4 0 L0 6 L-4 0Z" fill="' + ['#B8245A', '#2E7D6B', '#F2A33A', '#FFF4DC'][i % 4] + '" opacity=".7"/>';
    return {
      cielo: [[0, '#5C2A6E'], [0.3, '#B8245A'], [0.55, '#EE7F4F'], [0.78, '#F6C26B'], [1, '#FCE7B0']],
      arte: sol(h, 200, 410, 62, '#FFE29A') + lejanas +
        '<path d="M40 420 C90 396 130 404 170 392 C220 378 260 398 300 388 C330 380 350 392 360 396 V500 H40Z" fill="#C46A5A" opacity=".55"/>' +
        '<path d="M40 444 H88 V428 H118 V446 H158 V420 H184 V410 H202 V420 H232 V438 H270 V424 H300 V432 H330 V416 H360 V500 H40Z" fill="#3A1020"/>' +
        '<g fill="#F6D88E" opacity=".7"><rect x="96" y="436" width="5" height="6"/><rect x="190" y="428" width="5" height="6"/><rect x="278" y="434" width="5" height="6"/><rect x="340" y="426" width="5" height="6"/></g>' +
        out + '<path d="M88 120q5-5 10 0q5-5 10 0M306 168q4-4 8 0q4-4 8 0" fill="none" stroke="#3A1020" stroke-width="1.5" stroke-linecap="round"/>'
    };
  };

  E.pongal = function (v, h) {
    var espuma = '';
    [[176, 300, 11], [196, 293, 13], [218, 298, 11], [236, 308, 8], [162, 310, 7], [207, 286, 8]].forEach(function (b, i) {
      espuma += '<circle class="e-hierve" style="--d:' + i * 0.25 + 's" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '"/>';
    });
    return {
      cielo: [[0, '#E58A2E'], [0.45, '#F4C062'], [1, '#FCEFC6']],
      arte: rayos(200, 128, 52, 74, 24, '#FFF1C2', 3) + sol(h, 200, 128, 40, '#FFE29A') +
        '<path d="M40 432 H360 V500 H40Z" fill="#E6C48A"/>' +
        '<g fill="none" stroke="#FFFDF5" stroke-width="2" opacity=".9"><ellipse cx="200" cy="468" rx="132" ry="22" stroke-dasharray="2 6" stroke-linecap="round"/><ellipse cx="200" cy="468" rx="96" ry="15"/><path d="M110 468 C140 452 160 486 200 468 C240 452 260 486 290 468"/></g>' +
        cana(70, 500, 128, 200) + cana(330, 500, 272, 200) +
        '<g fill="#7A5A48"><ellipse cx="148" cy="430" rx="16" ry="10"/><ellipse cx="252" cy="430" rx="16" ry="10"/><ellipse cx="200" cy="438" rx="16" ry="9"/></g>' +
        '<g class="e-llama-g"><path class="e-llama" d="M160 432 C158 412 172 410 170 396 C182 408 186 420 184 432Z" fill="#F2833A"/><path class="e-llama" style="--d:.3s" d="M214 432 C212 410 228 406 228 392 C240 406 242 420 238 432Z" fill="#F2833A"/><path class="e-llama" style="--d:.15s" d="M186 434 C186 420 196 414 198 404 C206 416 210 424 208 434Z" fill="#FFD36A"/></g>' +
        '<path d="M150 330 C118 360 128 422 200 426 C272 422 282 360 250 330Z" fill="#B4552F"/>' +
        '<path d="M150 330 C126 356 132 400 170 418 C150 392 148 360 162 336Z" fill="#D27A4A" opacity=".55"/>' +
        '<path d="M140 366 Q200 384 260 366" fill="none" stroke="#FFFDF5" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>' +
        '<path d="M144 380 Q200 398 256 380" fill="none" stroke="#C8323C" stroke-width="2.4"/>' +
        '<path d="M164 330 C164 318 172 312 175 305 H225 C228 312 236 318 236 330Z" fill="#A04A2A"/>' +
        '<ellipse cx="200" cy="305" rx="31" ry="7" fill="#7A3A22"/>' +
        hoja(170, 322, -150, 34, '#3E6B34') + hoja(230, 322, 150, 34, '#5E8A3A') + hoja(176, 320, -175, 28, '#5E8A3A') +
        '<g fill="#FFFDF5">' + espuma + '<path class="e-gotea" d="M236 312 C240 324 238 336 242 344 C246 336 244 324 240 312Z"/><path class="e-gotea" style="--d:.8s" d="M164 314 C160 326 162 334 158 342 C154 334 156 324 160 314Z"/></g>' +
        '<g fill="none" stroke="#FFFDF5" stroke-width="2.4" stroke-linecap="round" opacity=".7"><path class="e-vapor" d="M186 278 c-8 -12 8 -18 0 -32"/><path class="e-vapor" style="--d:1.2s" d="M212 276 c8 -12 -8 -20 2 -34"/></g>'
    };
  };

  E.luna = function (v, h) {
    if (v === 'nueva') {
      var a = azar(21), via = '';
      for (var i = 0; i < 140; i++) {
        var t = a();
        via += '<circle cx="' + r2(60 + t * 300 + (a() - 0.5) * 50) + '" cy="' + r2(320 - t * 260 + (a() - 0.5) * 50) + '" r="' + r2(0.4 + a() * 0.9) + '"/>';
      }
      return {
        cielo: [[0, '#04040F'], [0.55, '#0E1030'], [0.85, '#1E1A40'], [1, '#2E2448']],
        arte: '<path d="M40 380 C120 300 240 120 380 60 L380 120 C260 170 150 330 60 420Z" fill="#FFF4DC" opacity=".06" filter="' + h.u('desenfoque') + '"/>' +
          '<g fill="#FFF4DC" opacity=".55">' + via + '</g>' + estrellas(70, 50, 360, 4) +
          '<circle cx="282" cy="132" r="30" fill="#0B0A1E"/><circle cx="282" cy="132" r="30" fill="none" stroke="#F6D88E" stroke-width="1.2" opacity=".55"/>' +
          '<rect y="404" width="400" height="96" fill="#1A2E3A"/>' +
          '<path d="M200 404 C240 430 260 470 250 500 H400 V404Z" fill="#3A2E28" opacity=".85"/>' +
          '<path d="M200 404 C240 430 260 470 250 500" fill="none" stroke="#F6D88E" stroke-width="1" opacity=".35"/>' +
          '<path d="M40 398 H360 V410 H40Z" fill="#241016"/><path d="M40 390 H360 V398 H40Z" fill="#2E1420"/>' +
          meditador(200, 392, 0.72, '#0A0408') + diya(156, 452, 1, 0) + diya(262, 470, 0.8, 0.5)
      };
    }
    return {
      cielo: CIELOS.nocheAzul,
      arte: estrellas(46, 50, 300, 8) + lunaLlena(h, 200, 168, 62) +
        templo(78, 372, 64, 34, '#0E0A22') + templo(324, 372, 52, 30, '#0E0A22') +
        '<path d="M40 372 H360 V384 H40Z" fill="#160E28"/>' + agua(h, 384, 200, 6) +
        '<path d="M100 470 H300 V500 H100Z" fill="#1E1230"/><path d="M92 462 H308 V472 H92Z" fill="#2A1A3A"/>' +
        '<ellipse cx="200" cy="452" rx="40" ry="10" fill="#C9C2B0"/><path d="M160 452 C162 470 238 470 240 452Z" fill="#E7E1D2"/>' +
        '<ellipse cx="200" cy="452" rx="34" ry="7" fill="#FFF4DC"/><g fill="#C9902A"><circle cx="190" cy="451" r="1.6"/><circle cx="204" cy="453" r="1.6"/><circle cx="212" cy="450" r="1.4"/></g>' +
        diya(130, 458, 0.9, 0.2) + diya(270, 458, 0.9, 0.6)
    };
  };

  E.karwa = function (v, h) {
    var malla = '';
    for (var i = -66; i <= 66; i += 9) malla += '<path d="M' + (200 + i) + ' 96 V236 M132 ' + (166 + i) + ' H268"/>';
    return {
      cielo: [[0, '#0E0B26'], [0.6, '#2A1A4A'], [1, '#5A1E44']],
      arte: estrellas(40, 50, 380, 12) + lunaLlena(h, 200, 166, 50) +
        '<clipPath id="' + h.id + '-malla"><circle cx="200" cy="166" r="66"/></clipPath>' +
        '<g clip-path="url(#' + h.id + '-malla)" stroke="#D8C27E" stroke-width=".8" opacity=".6">' + malla + '</g>' +
        '<circle cx="200" cy="166" r="70" fill="none" stroke="#C9A44A" stroke-width="8"/>' +
        '<circle cx="200" cy="166" r="70" fill="none" stroke="#F2CF6A" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/>' +
        '<ellipse cx="200" cy="452" rx="130" ry="28" fill="#B8862E"/><ellipse cx="200" cy="448" rx="122" ry="23" fill="#E2B85A"/>' +
        '<ellipse cx="200" cy="448" rx="100" ry="17" fill="none" stroke="#B8862E" stroke-width="1.5" stroke-dasharray="3 4"/>' +
        '<path d="M120 440 C106 410 120 382 148 380 C176 382 188 410 176 440Z" fill="#B4552F"/>' +
        '<path d="M172 404 L196 394 L198 400 L176 412Z" fill="#9A4A2A"/>' +
        '<path d="M126 412 Q148 422 172 412" fill="none" stroke="#FFF4DC" stroke-width="2.4" stroke-dasharray="1 5" stroke-linecap="round"/>' +
        '<ellipse cx="148" cy="381" rx="16" ry="5" fill="#7A3A22"/>' +
        diya(258, 440, 1.6, 0) + '<circle cx="222" cy="452" r="8" fill="#C8323C"/><g fill="#F6D88E"><circle cx="292" cy="452" r="7"/><circle cx="302" cy="446" r="7"/><circle cx="297" cy="440" r="7"/></g>'
    };
  };

  E.saraswati = function (v, h) {
    var a = azar(31), flores = '';
    for (var i = 0; i < 120; i++) flores += '<circle cx="' + r2(40 + a() * 320) + '" cy="' + r2(398 + a() * 70) + '" r="' + r2(1.6 + a() * 2) + '"/>';
    var trastes = '';
    for (var k = 1; k < 9; k++) {
      var x = 112 + k * 19, y = 222 + k * 17.2;
      trastes += '<path d="M' + r2(x - 6) + ' ' + r2(y + 6.5) + ' L' + r2(x + 6) + ' ' + r2(y - 6.5) + '"/>';
    }
    return {
      cielo: CIELOS.primavera,
      arte: sol(h, 300, 140, 32, '#FFF4C8') +
        '<path d="M40 404 C120 392 280 394 360 404 V500 H40Z" fill="#7E9A3A"/><path d="M40 430 C140 420 260 424 360 432 V500 H40Z" fill="#6A8A2E"/>' +
        '<g fill="#F5D21E" class="e-mece-lento">' + flores + '</g>' +
        '<ellipse cx="200" cy="472" rx="110" ry="17" fill="#4E8A8A"/>' +
        '<line x1="112" y1="222" x2="292" y2="384" stroke="#6A3418" stroke-width="12" stroke-linecap="round"/>' +
        '<g stroke="#E9C27A" stroke-width="2.4">' + trastes + '</g>' +
        '<line x1="104" y1="226" x2="290" y2="392" stroke="#FFF4DC" stroke-width=".8" opacity=".85"/><line x1="110" y1="218" x2="296" y2="386" stroke="#FFF4DC" stroke-width=".8" opacity=".85"/>' +
        '<circle cx="104" cy="214" r="28" fill="#C77B3A"/><circle cx="104" cy="214" r="20" fill="none" stroke="#7A3E1E" stroke-width="2"/>' +
        '<circle cx="298" cy="392" r="46" fill="#B3652F"/><circle cx="298" cy="392" r="34" fill="none" stroke="#F2CF6A" stroke-width="2"/><circle cx="298" cy="392" r="10" fill="#F2CF6A"/>' +
        '<path d="M90 196 L76 184 M98 192 L90 176 M108 190 L106 174" stroke="#6A3418" stroke-width="3" stroke-linecap="round"/>' +
        loto(176, 470, 0.8, '#FFFDF5', '#F3E3D0') + loto(240, 476, 0.5, '#FFFDF5', '#F3E3D0') +
        petalosCayendo(14, ['#F5D21E', '#FFFDF5', '#F2A33A'], 3)
    };
  };

  E.surya = function (v, h) {
    var colores = ['#6B3FA0', '#3F51B5', '#2E86C1', '#4E9A5A', '#E9C23B', '#EE8A2E', '#D8343C'], cunas = '';
    colores.forEach(function (c, i) {
      var a0 = (-168 + i * 22) * Math.PI / 180, a1 = a0 + 16 * Math.PI / 180;
      cunas += '<path d="M200 300 L' + r2(200 + Math.cos(a0) * 260) + ' ' + r2(300 + Math.sin(a0) * 260) + ' L' + r2(200 + Math.cos(a1) * 260) + ' ' + r2(300 + Math.sin(a1) * 260) + 'Z" fill="' + c + '"/>';
    });
    var radios = '', perlas = '';
    for (var i = 0; i < 16; i++) {
      var t = (Math.PI * 2 * i) / 16, grueso = i % 2 === 0;
      radios += '<line x1="' + r2(200 + Math.cos(t) * 22) + '" y1="' + r2(300 + Math.sin(t) * 22) + '" x2="' + r2(200 + Math.cos(t) * 92) + '" y2="' + r2(300 + Math.sin(t) * 92) + '" stroke-width="' + (grueso ? 10 : 4) + '"/>';
    }
    for (var j = 0; j < 32; j++) {
      var u = (Math.PI * 2 * j) / 32;
      perlas += '<circle cx="' + r2(200 + Math.cos(u) * 102) + '" cy="' + r2(300 + Math.sin(u) * 102) + '" r="2.4"/>';
    }
    return {
      cielo: CIELOS.amanecer,
      arte: '<g opacity=".5" class="e-pulso-suave">' + cunas + '</g>' + sol(h, 200, 300, 118, '#F6C66A') +
        '<g class="e-gira-lento" style="transform-origin:200px 300px">' +
          '<circle cx="200" cy="300" r="108" fill="none" stroke="#6A3A22" stroke-width="16"/>' +
          '<circle cx="200" cy="300" r="92" fill="none" stroke="#8E5A3C" stroke-width="4"/>' +
          '<g stroke="#6A3A22" stroke-linecap="round">' + radios + '</g>' +
          '<g fill="#F2CF6A">' + perlas + '</g>' +
          '<circle cx="200" cy="300" r="24" fill="#8E5A3C"/><circle cx="200" cy="300" r="14" fill="#F2CF6A"/><circle cx="200" cy="300" r="6" fill="#6A3A22"/>' +
        '</g>' +
        '<path d="M40 436 H360 V500 H40Z" fill="#4A2418"/><path d="M40 436 H360" stroke="#C9902A" stroke-width="2"/>' +
        '<g fill="none" stroke="#7A4A30" stroke-width="2"><path d="M60 456 h40 v20 h-40z M130 456 h40 v20 h-40z M230 456 h40 v20 h-40z M300 456 h40 v20 h-40z"/></g>'
    };
  };

  E.chhath = function (v, h) {
    var reflejo = '';
    for (var i = 0; i < 8; i++) reflejo += '<rect class="e-titila" style="--d:' + i * 0.3 + 's" x="' + (200 - (50 - i * 5)) + '" y="' + (410 + i * 10) + '" width="' + (100 - i * 10) + '" height="3" rx="1.5"/>';
    return {
      cielo: [[0, '#3A0E2A'], [0.35, '#9E2A44'], [0.6, '#E2643A'], [0.8, '#F6A548'], [1, '#F9D27A']],
      arte: sol(h, 200, 372, 58, '#FFC66A') +
        '<rect y="400" width="400" height="100" fill="#5A1A24"/><g fill="#FFC66A" opacity=".75">' + reflejo + '</g>' +
        cana(70, 500, 186, 168, '#5E7A2E') + cana(330, 500, 214, 168, '#5E7A2E') + cana(96, 500, 190, 200) + cana(304, 500, 210, 200) +
        '<path d="M120 470 C120 440 150 426 200 426 C250 426 280 440 280 470 C250 482 150 482 120 470Z" fill="#C99A4E"/>' +
        '<g fill="none" stroke="#9A6A2A" stroke-width="1"><path d="M130 466 C150 440 250 440 270 466"/><path d="M140 470 C160 448 240 448 260 470"/><path d="M200 428 V478 M170 430 V478 M230 430 V478"/></g>' +
        '<path d="M150 444 C156 424 172 418 182 424" stroke="#F2C23A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M156 448 C162 428 178 422 188 428" stroke="#E9B12A" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="216" cy="436" r="13" fill="#7A4A2A"/><circle cx="244" cy="440" r="8" fill="#C8323C"/><circle cx="258" cy="446" r="7" fill="#E36A3A"/><g fill="#9A5A2A"><circle cx="190" cy="448" r="6"/><circle cx="202" cy="452" r="6"/></g>' +
        diya(200, 420, 1.3, 0) + diya(90, 440, 0.8, 0.4) + diya(310, 448, 0.8, 0.8)
    };
  };

  E.shiva = function (v, h) {
    var bilva = '';
    [[132, 412], [160, 424], [240, 424], [268, 412]].forEach(function (p, i) {
      bilva += hoja(p[0], p[1], 200 + i * 10, 16, '#4E8A3A') + hoja(p[0], p[1], 150 + i * 10, 16, '#5E9A42') + hoja(p[0], p[1], 175 + i * 10, 20, '#3E7A34');
    });
    return {
      cielo: [[0, '#05061A'], [0.5, '#141A3D'], [1, '#2B2457']],
      arte: estrellas(60, 50, 260, 15) + lunaCreciente(282, 104, 20, '#F8EFD4') +
        '<path d="M40 330 L96 256 L130 300 L178 220 L226 292 L262 246 L318 316 L360 278 V500 H40Z" fill="#2E3A64"/>' +
        '<path d="M96 256 L110 274 L102 272 L94 280 L86 270Z M178 220 L196 246 L186 242 L178 254 L168 240Z M262 246 L278 266 L268 262 L260 270Z" fill="#E8ECF6"/>' +
        '<path d="M40 360 C120 340 280 344 360 362 V500 H40Z" fill="#1C2246"/>' +
        '<path d="M200 40 V176 M188 40 L196 176 M212 40 L204 176" stroke="#8E7431" stroke-width="1.4"/>' +
        '<path d="M178 186 C176 204 190 214 200 214 C210 214 224 204 222 186Z" fill="#B8703A"/><ellipse cx="200" cy="184" rx="24" ry="6" fill="#D28A4A"/>' +
        '<path class="e-gota" d="M200 216 C203 222 203 226 200 228 C197 226 197 222 200 216Z" fill="#CFE6F2"/>' +
        '<path d="M108 420 C108 404 150 398 200 398 C250 398 292 404 292 420 C292 436 250 444 200 444 C150 444 108 436 108 420Z" fill="#3A3F58"/>' +
        '<path d="M286 416 L334 424 L334 434 L288 434Z" fill="#3A3F58"/>' +
        '<ellipse cx="200" cy="414" rx="84" ry="14" fill="#4A5070"/>' +
        '<path d="M166 412 V330 C166 290 234 290 234 330 V412Z" fill="#2C3148"/>' +
        '<path d="M176 410 V332 C176 304 192 296 204 296 C188 304 184 318 184 334 V410Z" fill="#4A5070" opacity=".6"/>' +
        '<g stroke="#F3EBDD" stroke-width="4" stroke-linecap="round" fill="none"><path d="M176 330 Q200 324 224 330"/><path d="M176 342 Q200 336 224 342"/><path d="M176 354 Q200 348 224 354"/></g>' +
        '<circle cx="200" cy="342" r="4.5" fill="#C8323C"/>' + bilva +
        '<g fill="#FFFDF5"><circle cx="182" cy="420" r="4"/><circle cx="218" cy="422" r="4"/><circle cx="200" cy="426" r="4"/></g>' +
        '<g transform="translate(88 0)"><line x1="0" y1="168" x2="0" y2="470" stroke="#D8C27E" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M-20 178 C-20 200 -8 212 0 212 C8 212 20 200 20 178" fill="none" stroke="#D8C27E" stroke-width="4"/>' +
        '<path d="M0 150 L-6 168 H6Z M-20 178 l-4 -16 l8 8z M20 178 l4 -16 l-8 8z" fill="#D8C27E"/>' +
        '<path d="M-14 236 L14 236 L4 250 L14 264 L-14 264 L-4 250Z" fill="#B8245A"/><path d="M-14 236 H14 M-14 264 H14" stroke="#D8C27E" stroke-width="2"/>' +
        '<path d="M0 250 C18 256 22 272 14 286" stroke="#F2A33A" stroke-width="2" fill="none" class="e-oscila-tl"/></g>'
    };
  };

  E.hoguera = function (v, h) {
    return {
      cielo: CIELOS.noche,
      arte: estrellas(40, 50, 260, 18) + lunaLlena(h, 292, 112, 28) +
        '<ellipse class="e-pulso" cx="200" cy="380" rx="170" ry="140" fill="' + h.u('fuego') + '"/>' +
        '<rect y="440" width="400" height="60" fill="#1A0710"/><ellipse cx="200" cy="446" rx="150" ry="16" fill="#E2643A" opacity=".35"/>' +
        '<line x1="200" y1="190" x2="200" y2="440" stroke="#2A0912" stroke-width="5"/>' +
        '<g class="e-fuego" style="transform-origin:200px 440px"><path d="M130 440 C118 384 152 360 142 318 C170 344 176 300 200 236 C218 298 232 330 254 306 C252 360 284 384 270 440Z" fill="#C8323C"/></g>' +
        '<g class="e-fuego" style="--d:.2s;transform-origin:200px 440px"><path d="M150 440 C142 400 168 382 162 350 C182 368 188 330 202 282 C214 330 224 352 240 340 C240 384 260 404 250 440Z" fill="#F2833A"/></g>' +
        '<g class="e-fuego" style="--d:.4s;transform-origin:200px 440px"><path d="M170 440 C166 410 184 396 182 374 C196 388 198 360 204 336 C212 364 218 380 228 374 C228 404 238 420 232 440Z" fill="#FFD36A"/></g>' +
        '<path d="M120 444 L280 428 M120 428 L280 444" stroke="#3A1A12" stroke-width="10" stroke-linecap="round"/>' +
        chispas(28, 200, 300, 90) +
        personaEspalda(70, 470, 1, '#0E0408') + personaEspalda(102, 480, 0.9, '#0E0408') + personaEspalda(300, 478, 0.95, '#0E0408') + personaEspalda(334, 470, 1, '#0E0408')
    };
  };

  E.holi = function (v, h) {
    var nubesColor = [[128, 196, '#E8478B'], [272, 166, '#F5C518'], [202, 300, '#3BAA5C'], [104, 330, '#3A6FD8'], [298, 318, '#F27B2A'], [208, 140, '#8E44AD']];
    var out = nubesColor.map(function (n, i) {
      return '<g class="e-nube" style="--d:' + i * 0.5 + 's;transform-origin:' + n[0] + 'px ' + n[1] + 'px" fill="' + n[2] + '" opacity=".82" filter="' + h.u('desenfoque') + '">' +
        '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="46"/><circle cx="' + (n[0] - 30) + '" cy="' + (n[1] + 14) + '" r="30"/><circle cx="' + (n[0] + 32) + '" cy="' + (n[1] + 10) + '" r="34"/><circle cx="' + (n[0] + 8) + '" cy="' + (n[1] - 30) + '" r="28"/></g>';
    }).join('');
    var a = azar(41), polvo = '', cols = ['#E8478B', '#F5C518', '#3BAA5C', '#3A6FD8', '#F27B2A', '#8E44AD'];
    for (var i = 0; i < 70; i++) polvo += '<circle class="e-flota" style="--d:-' + r2(a() * 4) + 's" cx="' + r2(50 + a() * 300) + '" cy="' + r2(70 + a() * 340) + '" r="' + r2(1 + a() * 3) + '" fill="' + cols[i % 6] + '"/>';
    var platos = [[110, '#E8478B'], [200, '#F5C518'], [290, '#3BAA5C']].map(function (p) {
      return '<ellipse cx="' + p[0] + '" cy="' + 462 + '" rx="44" ry="11" fill="#C9902A"/><ellipse cx="' + p[0] + '" cy="458" rx="40" ry="8" fill="#E2B85A"/>' +
        '<path d="M' + (p[0] - 30) + ' 458 C' + (p[0] - 22) + ' 430 ' + (p[0] + 22) + ' 430 ' + (p[0] + 30) + ' 458Z" fill="' + p[1] + '"/>';
    }).join('');
    return {
      cielo: CIELOS.holi,
      arte: out + polvo + '<path d="M40 440 H360 V500 H40Z" fill="#F3D9C4"/>' + platos
    };
  };

  E.navratri = function (v, h) {
    var hoyos = '', a = azar(51);
    for (var f = 0; f < 4; f++) {
      for (var c = -4; c <= 4; c++) {
        var x = 200 + c * 11 * (1 - Math.abs(f - 1.5) * 0.12), y = 324 + f * 16;
        if (Math.abs(c) < 4 - (f === 0 ? 1 : 0)) hoyos += '<circle class="e-titila" style="--d:' + r2(a() * 2) + 's" cx="' + r2(x) + '" cy="' + y + '" r="2.6"/>';
      }
    }
    var anillos = [['#B8245A', '18 26', 0], ['#E9B949', '10 30', 0.6], ['#2E7D6B', '14 22', 1.2], ['#F2A33A', '6 20', 1.8]].map(function (r, i) {
      return '<ellipse class="e-giro-dash" style="--d:' + r[2] + 's" cx="200" cy="432" rx="' + (150 - i * 18) + '" ry="' + (36 - i * 5) + '" fill="none" stroke="' + r[0] + '" stroke-width="7" stroke-dasharray="' + r[1] + '" stroke-linecap="round"/>';
    }).join('');
    var banderines = '';
    for (var b = 0; b < 12; b++) {
      var bx = 86 + b * 20, by = 122 + Math.sin((b / 11) * Math.PI) * 16;
      banderines += '<path d="M' + bx + ' ' + r2(by) + ' l20 0 l-10 18z" fill="' + ['#B8245A', '#F2A33A', '#2E7D6B', '#E9B949'][b % 4] + '"/><circle cx="' + (bx + 10) + '" cy="' + r2(by + 6) + '" r="2" fill="#FFF4DC"/>';
    }
    var centro = v === 'primavera'
      ? '<circle class="e-pulso" cx="200" cy="330" r="80" fill="' + h.u('glow') + '"/>' + kalasha(200, 424, 1.45) + '<g fill="#7FB04A">' + [-70, -62, -54, -46, 46, 54, 62, 70].map(function (dx) { return '<path d="M' + (200 + dx) + ' 432 q-3 -24 2 -40 q2 18 2 40z"/>'; }).join('') + '</g>'
      : '<path d="M150 410 C136 360 156 312 200 306 C244 312 264 360 250 410 C240 424 160 424 150 410Z" fill="#B4552F"/>' +
        '<path d="M150 410 C140 370 152 330 178 314 C166 340 164 380 172 414Z" fill="#D27A4A" opacity=".5"/>' +
        '<g fill="#FFD983">' + hoyos + '</g><ellipse cx="200" cy="306" rx="26" ry="7" fill="#7A3A22"/>' + diya(200, 300, 1.4, 0);
    return {
      cielo: v === 'primavera' ? [[0, '#3A1440'], [0.5, '#8E2A5A'], [1, '#E88A5A']] : CIELOS.noche,
      arte: (v === 'primavera' ? '' : estrellas(36, 50, 240, 22)) + '<circle class="e-pulso" cx="200" cy="360" r="130" fill="' + h.u('glow') + '"/>' + banderines + anillos + centro +
        '<g class="e-oscila" style="transform-origin:96px 220px"><line x1="70" y1="270" x2="122" y2="170" stroke="#E9B949" stroke-width="6" stroke-linecap="round"/><line x1="122" y1="270" x2="70" y2="170" stroke="#B8245A" stroke-width="6" stroke-linecap="round"/></g>' +
        '<g class="e-oscila" style="--d:.7s;transform-origin:304px 220px"><line x1="278" y1="270" x2="330" y2="170" stroke="#2E7D6B" stroke-width="6" stroke-linecap="round"/><line x1="330" y1="270" x2="278" y2="170" stroke="#F2A33A" stroke-width="6" stroke-linecap="round"/></g>'
    };
  };

  E.durga = function (v, h) {
    var halo = '';
    for (var i = 0; i < 28; i++) {
      var t = Math.PI + (Math.PI * i) / 27;
      halo += '<path transform="translate(' + r2(200 + Math.cos(t) * 150) + ' ' + r2(320 + Math.sin(t) * 150) + ') rotate(' + r2((t * 180) / Math.PI + 90) + ')" d="M0 0 C8 -8 8 -22 0 -30 C-8 -22 -8 -8 0 0Z" fill="#F2CF6A"/>';
    }
    return {
      cielo: CIELOS.carmesi,
      arte: '<path d="M30 330 A170 170 0 0 1 370 330 Z" fill="#F3EBDD"/>' +
        '<path d="M48 330 A152 152 0 0 1 352 330 Z" fill="none" stroke="#C9902A" stroke-width="3"/><path d="M70 330 A130 130 0 0 1 330 330" fill="none" stroke="#B8245A" stroke-width="2" stroke-dasharray="4 6"/>' +
        '<g opacity=".9">' + halo + '</g>' +
        '<path d="M138 300 C128 230 160 186 200 184 C240 186 272 230 262 300 C264 344 252 384 232 404 L168 404 C148 384 136 344 138 300Z" fill="#140A0C"/>' +
        '<path d="M148 216 C148 172 168 124 200 84 C232 124 252 172 252 216Z" fill="#D9A62E"/>' +
        '<path d="M164 214 C166 180 180 146 200 118 C220 146 234 180 236 214" fill="none" stroke="#8E5A1E" stroke-width="2"/>' +
        '<path d="M176 214 C178 190 188 166 200 150 C212 166 222 190 224 214" fill="none" stroke="#F6E2A0" stroke-width="2"/>' +
        '<circle cx="200" cy="172" r="7" fill="#C8323C"/><circle cx="200" cy="130" r="5" fill="#2E7D6B"/><circle cx="178" cy="200" r="4" fill="#2E7D6B"/><circle cx="222" cy="200" r="4" fill="#2E7D6B"/>' +
        '<path d="M148 216 C130 214 120 200 122 188 C134 198 142 202 154 202Z M252 216 C270 214 280 200 278 188 C266 198 258 202 246 202Z" fill="#D9A62E"/>' +
        '<path d="M200 206 C163 206 152 246 154 286 C156 330 176 368 200 372 C224 368 244 330 246 286 C248 246 237 206 200 206Z" fill="#E9B44C"/>' +
        '<path d="M200 206 V218" stroke="#C8323C" stroke-width="4"/>' +
        '<path d="M200 228 C206 234 206 246 200 252 C194 246 194 234 200 228Z" fill="#FFFDF5" stroke="#140A0C" stroke-width="1.6"/><circle cx="200" cy="240" r="3" fill="#140A0C"/>' +
        '<g fill="none" stroke="#140A0C" stroke-width="3.4" stroke-linecap="round"><path d="M160 264 C172 252 188 254 196 260"/><path d="M240 264 C228 252 212 254 204 260"/></g>' +
        '<path d="M156 284 C168 268 190 268 197 282 C186 292 168 294 156 284Z" fill="#FFFDF5" stroke="#140A0C" stroke-width="2"/>' +
        '<path d="M244 284 C232 268 210 268 203 282 C214 292 232 294 244 284Z" fill="#FFFDF5" stroke="#140A0C" stroke-width="2"/>' +
        '<circle cx="182" cy="281" r="7" fill="#140A0C"/><circle cx="218" cy="281" r="7" fill="#140A0C"/><circle cx="184" cy="279" r="2" fill="#FFF"/><circle cx="220" cy="279" r="2" fill="#FFF"/>' +
        '<path d="M156 284 L140 276 M244 284 L260 276" stroke="#140A0C" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M200 288 C198 306 194 318 196 322 C200 326 206 323 204 318" fill="none" stroke="#9A6A2A" stroke-width="1.8"/>' +
        '<circle cx="210" cy="324" r="9" fill="none" stroke="#D9A62E" stroke-width="2"/><circle cx="210" cy="333" r="2.4" fill="#C8323C"/>' +
        '<path d="M186 342 C193 337 207 337 214 342 C207 350 193 350 186 342Z" fill="#B3202E"/>' +
        '<circle cx="200" cy="262" r="4" fill="#C8323C"/>' +
        '<g fill="#D9A62E"><path d="M144 310 C136 312 134 324 140 330 L148 330 C154 324 152 312 144 310Z"/><path d="M256 310 C264 312 266 324 260 330 L252 330 C246 324 248 312 256 310Z"/><circle cx="144" cy="338" r="5"/><circle cx="256" cy="338" r="5"/></g>' +
        '<path d="M168 388 C180 404 220 404 232 388" fill="none" stroke="#D9A62E" stroke-width="6"/><path d="M160 398 C176 420 224 420 240 398" fill="none" stroke="#D9A62E" stroke-width="3"/>' +
        '<circle cx="200" cy="414" r="6" fill="#C8323C"/>' +
        '<path d="M40 440 H360 V500 H40Z" fill="#3A0510"/>' + hileraDiyas(70, 330, 456, 7, 1)
    };
  };

  E.gudi = function (v, h) {
    var azucar = '';
    for (var i = 0; i < 14; i++) {
      var t = Math.PI * (0.15 + 0.7 * (i / 13));
      azucar += '<circle cx="' + r2(264 + Math.cos(t) * 30) + '" cy="' + r2(150 + Math.sin(t) * 34) + '" r="3.6" fill="' + (i % 2 ? '#FFFDF5' : '#F3B6C8') + '"/>';
    }
    var nudos = '';
    for (var y = 190; y < 470; y += 34) nudos += '<path d="M260 ' + y + ' H268" stroke="#6A4A1E" stroke-width="2"/>';
    return {
      cielo: CIELOS.amanecer,
      arte: sol(h, 316, 200, 34, '#FFE6A0') +
        '<path d="M40 210 H180 V470 H40Z" fill="#B4552F"/><path d="M30 214 L110 168 L190 214Z" fill="#7A3A22"/>' +
        '<g stroke="#5A2A18" stroke-width="1.4" opacity=".6"><path d="M50 202 L110 168 L170 202 M64 194 H156 M78 186 H142"/></g>' +
        '<path d="M70 470 V352 C70 322 150 322 150 352 V470Z" fill="#3A1414"/><path d="M78 470 V354 C78 332 142 332 142 354 V470" fill="none" stroke="#D9A62E" stroke-width="2"/>' +
        '<path d="M60 250 H160 V300 H60Z" fill="#E8C890"/><path d="M110 250 V300 M60 275 H160" stroke="#7A3A22" stroke-width="3"/>' +
        toran(330, 66, 154, 1) +
        '<path d="M40 470 H360 V500 H40Z" fill="#6A3A22"/>' +
        '<line x1="264" y1="152" x2="264" y2="476" stroke="#9A7A3A" stroke-width="7" stroke-linecap="round"/>' + nudos +
        '<g class="e-bandera" style="transform-origin:264px 156px">' +
          '<path d="M264 156 C240 176 230 214 236 262 L264 250 L292 262 C298 214 288 176 264 156Z" fill="#B8245A"/>' +
          '<path d="M236 262 L264 250 L292 262" fill="none" stroke="#F2CF6A" stroke-width="4"/>' +
          '<path d="M264 160 V250 M252 172 C246 200 246 230 248 256 M276 172 C282 200 282 230 280 256" stroke="#7B1B2D" stroke-width="1.4" fill="none" opacity=".6"/>' +
        '</g>' +
        azucar + cempasuchil(236, 156, 6) + cempasuchil(292, 156, 6, '#F2B33D') +
        hoja(248, 150, 140, 26, '#3E6B34') + hoja(280, 150, -140, 26, '#5E8A3A') + hoja(256, 148, 170, 22, '#4E7A3A') +
        '<path d="M244 140 C240 116 252 98 264 96 C276 98 288 116 284 140Z" fill="' + h.u('oro') + '"/>' +
        '<ellipse cx="264" cy="142" rx="14" ry="4" fill="#9A6A1E"/><circle cx="264" cy="94" r="4" fill="#D9A62E"/>' +
        rangoli(264, 476, 36, 0.4) + kalasha(330, 476, 0.55) + diya(196, 470, 1, 0)
    };
  };

  E.vishu = function (v, h) {
    var konna = '';
    for (var x = 62; x <= 340; x += 23) {
      var largo = 5 + ((x * 7) % 4);
      var racimo = '';
      for (var j = 0; j < largo; j++) racimo += '<circle cx="' + r2(x + Math.sin(j) * 2) + '" cy="' + (64 + j * 9) + '" r="' + r2(4.6 - j * 0.35) + '"/>';
      konna += '<g class="e-oscila" style="--d:' + r2((x % 5) * 0.3) + 's;transform-origin:' + x + 'px 60px"><line x1="' + x + '" y1="50" x2="' + x + '" y2="' + (60 + largo * 9) + '" stroke="#6E8B3D" stroke-width="1"/>' + racimo + '</g>';
    }
    var a = azar(161), espinas = '';
    for (var k = 0; k < 40; k++) espinas += '<circle cx="' + r2(150 + (a() - 0.5) * 48) + '" cy="' + r2(396 + (a() - 0.5) * 30) + '" r=".9"/>';
    return {
      cielo: [[0, '#1E0A10'], [0.6, '#4A1A16'], [1, '#7A3418']],
      arte: '<g fill="#F5C518">' + konna + '</g>' +
        '<circle class="e-pulso" cx="200" cy="380" r="160" fill="' + h.u('glow') + '"/>' +
        '<path d="M40 440 H360 V500 H40Z" fill="#2A100C"/>' +
        '<path d="M232 410 V330" stroke="#B8862E" stroke-width="4"/><ellipse cx="232" cy="330" rx="22" ry="30" fill="#D9A62E"/><ellipse cx="232" cy="330" rx="16" ry="23" fill="' + h.u('luz') + '"/><ellipse cx="232" cy="330" rx="16" ry="23" fill="#E8ECF2" opacity=".55"/>' +
        '<ellipse cx="150" cy="396" rx="30" ry="21" fill="#7A9A3A"/><g fill="#4E6A22">' + espinas + '</g>' +
        '<ellipse cx="200" cy="404" rx="44" ry="14" fill="#F2C23A" transform="rotate(-8 200 404)"/><path d="M160 408 C180 400 220 396 242 398" stroke="#D9A21E" stroke-width="2" fill="none"/>' +
        '<g fill="#F29B2B"><circle cx="258" cy="402" r="13"/><circle cx="278" cy="408" r="11"/></g><circle cx="298" cy="414" r="11" fill="#7A4A2A"/><circle cx="298" cy="414" r="7" fill="#FFFDF5"/>' +
        '<ellipse cx="120" cy="414" rx="22" ry="8" fill="#FFFDF5"/>' +
        '<g fill="#F5C518"><circle cx="186" cy="388" r="4"/><circle cx="194" cy="382" r="4"/><circle cx="202" cy="386" r="4"/><circle cx="190" cy="392" r="3.4"/></g>' +
        '<path d="M86 418 C96 470 304 470 314 418Z" fill="' + h.u('oro') + '"/><ellipse cx="200" cy="418" rx="114" ry="14" fill="none" stroke="#E2B85A" stroke-width="5"/>' +
        '<g fill="#F2CF6A" stroke="#B8862E" stroke-width="1"><ellipse cx="170" cy="446" rx="7" ry="5"/><ellipse cx="186" cy="450" rx="7" ry="5"/><ellipse cx="226" cy="448" rx="7" ry="5"/></g>' +
        nilavilakku(62, 470) + nilavilakku(338, 470)
    };
  };

  E.rama = function (v, h) {
    function bandera(x, y, d) {
      return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 40) + '" stroke="#4A1018" stroke-width="2"/><path class="e-bandera" style="--d:' + d + 's;transform-origin:' + x + 'px ' + y + 'px" d="M' + x + ' ' + y + ' L' + (x + 26) + ' ' + (y + 8) + ' L' + x + ' ' + (y + 16) + 'Z" fill="#F2A33A"/>';
    }
    return {
      cielo: [[0, '#D9772E'], [0.4, '#F0B44E'], [1, '#FBE6B0']],
      arte: rayos(200, 112, 56, 82, 28, '#FFF1C2', 3) + sol(h, 200, 112, 42, '#FFF0B8') +
        '<g fill="#7B1B2D">' + templo(80, 470, 120, 50, '#7B1B2D') + templo(320, 470, 110, 46, '#7B1B2D') + templo(130, 470, 80, 40, '#8A3A4A') + templo(270, 470, 84, 40, '#8A3A4A') +
        '<path d="M40 470 V440 H360 V470Z"/><path d="M40 440 h320 v6 h-320z" fill="#C9902A"/></g>' +
        bandera(80, 316, 0) + bandera(320, 326, 0.4) + bandera(130, 360, 0.8) +
        '<path d="M200 170 C122 222 122 378 200 430" fill="none" stroke="#6A3418" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M141 280 C138 292 138 308 141 320" stroke="#D9A62E" stroke-width="12" fill="none"/>' +
        '<path d="M200 170 L218 300 L200 430" fill="none" stroke="#FFF4DC" stroke-width="1.6"/>' +
        '<line x1="218" y1="300" x2="336" y2="300" stroke="#6A3418" stroke-width="4"/><path d="M336 290 L358 300 L336 310Z" fill="#C9902A"/>' +
        '<path d="M218 300 L232 290 M224 300 L238 290 M218 300 L232 310 M224 300 L238 310" stroke="#C8323C" stroke-width="3"/>' +
        '<circle cx="200" cy="170" r="5" fill="#D9A62E"/><circle cx="200" cy="430" r="5" fill="#D9A62E"/>'
    };
  };

  E.dussehra = function (v, h) {
    var cabezas = '', xs = [-108, -81, -54, -27, 0, 27, 54, 81, 108];
    xs.forEach(function (dx) {
      var x = 200 + dx, y = 254 + Math.abs(dx) * 0.12, r = dx === 0 ? 17 : 12;
      cabezas += '<path d="M' + (x - r) + ' ' + (y - r * 0.6) + ' L' + x + ' ' + (y - r * 1.9) + ' L' + (x + r) + ' ' + (y - r * 0.6) + 'Z" fill="#D9A62E"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#E2B66A"/>' +
        '<circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.1) + '" r="' + r * 0.13 + '" fill="#140A0C"/><circle cx="' + (x + r * 0.35) + '" cy="' + (y - r * 0.1) + '" r="' + r * 0.13 + '" fill="#140A0C"/>' +
        '<path d="M' + (x - r * 0.5) + ' ' + (y + r * 0.35) + ' Q' + x + ' ' + (y + r * 0.1) + ' ' + (x + r * 0.5) + ' ' + (y + r * 0.35) + '" stroke="#140A0C" stroke-width="1.6" fill="none"/>';
    });
    cabezas += '<circle cx="200" cy="214" r="11" fill="#E2B66A"/><path d="M189 208 L200 186 L211 208Z" fill="#D9A62E"/>';
    var gente = '';
    for (var i = 0; i < 11; i++) gente += personaEspalda(52 + i * 30, 500, 0.8 + (i % 3) * 0.08, '#0A0408');
    return {
      cielo: [[0, '#120A24'], [0.45, '#3A1640'], [0.75, '#8E2A44'], [1, '#E2763A']],
      arte: estrellas(24, 50, 180, 27) + estallido(116, 122, 34, '#F6D88E', 0) + estallido(296, 150, 40, '#E8478B', 1.1) + estallido(232, 86, 26, '#7FD0A0', 2.1) +
        '<path d="M148 470 L164 298 H236 L252 470Z" fill="#5A1A3A"/>' +
        '<g fill="none" stroke="#D9A62E" stroke-width="2"><path d="M160 340 H240 M156 380 H244 M152 420 H248"/><path d="M200 298 V470"/></g>' +
        '<path d="M166 306 L118 376 L128 384 L172 330Z M234 306 L282 376 L272 384 L228 330Z" fill="#5A1A3A"/>' +
        '<line x1="122" y1="380" x2="104" y2="296" stroke="#C9C2B0" stroke-width="4"/><line x1="278" y1="380" x2="296" y2="296" stroke="#C9C2B0" stroke-width="4"/>' +
        '<path d="M164 296 H236 V282 H164Z" fill="#7B1B2D"/>' + cabezas +
        '<g class="e-fuego" style="transform-origin:200px 470px"><path d="M140 470 C136 440 156 430 150 404 C168 420 172 400 180 380 C186 410 196 420 206 400 C214 424 232 420 236 396 C246 420 266 440 260 470Z" fill="#F2833A"/></g>' +
        '<g class="e-fuego" style="--d:.3s;transform-origin:200px 470px"><path d="M156 470 C154 448 170 440 168 422 C182 436 190 424 198 410 C204 430 220 432 226 418 C236 440 248 452 244 470Z" fill="#FFD36A"/></g>' +
        chispas(20, 200, 410, 110, 8) +
        '<line class="e-flecha" x1="44" y1="78" x2="140" y2="190" stroke="#FFD36A" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="140" cy="190" r="6" fill="#F2833A" class="e-pulso"/>' + gente
    };
  };

  E.hanuman = function (v, h) {
    var a = azar(61), hierbas = '';
    for (var i = 0; i < 14; i++) hierbas += '<circle class="e-titila" style="--d:' + r2(a() * 3) + 's" cx="' + r2(214 + a() * 92) + '" cy="' + r2(134 + a() * 22) + '" r="' + r2(1.6 + a() * 1.8) + '" fill="#C8FF9A"/>';
    var olas = '';
    for (var k = 0; k < 4; k++) olas += '<path class="e-ola" style="--d:' + k * 0.6 + 's" d="M0 ' + (430 + k * 18) + ' q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#A8D8DA" stroke-width="2" opacity=".6"/>';
    return {
      cielo: CIELOS.fuego,
      arte: sol(h, 110, 220, 30, '#FFE6A0') +
        '<rect y="420" width="400" height="80" fill="#2E5E6A"/>' + olas +
        '<g class="e-flota-lento">' + nubes([[262, 214, 60], [320, 222, 40]], '#FBE6C4', 0.9) +
        '<path d="M196 196 C200 160 228 126 262 120 C290 116 316 140 324 170 C330 190 318 204 300 206 C270 214 226 212 196 196Z" fill="#6A4A3A"/>' +
        '<path d="M206 168 C222 140 250 126 274 128 C298 130 316 148 318 166 C296 160 252 160 206 168Z" fill="#4E7A3A"/>' +
        '<path d="M222 150 l6 -18 l6 18z M250 138 l6 -20 l6 20z M286 142 l5 -16 l5 16z" fill="#2E5A2A"/>' + hierbas + '</g>' +
        '<g transform="rotate(-38 200 330)">' +
          '<rect x="192" y="300" width="16" height="190" rx="6" fill="#C9902A"/>' +
          '<g fill="#8E5A1E"><rect x="188" y="360" width="24" height="8" rx="3"/><rect x="188" y="400" width="24" height="8" rx="3"/><rect x="188" y="440" width="24" height="8" rx="3"/></g>' +
          '<circle cx="200" cy="494" r="12" fill="#D9A62E"/>' +
          '<ellipse cx="200" cy="250" rx="62" ry="64" fill="' + h.u('oro') + '"/>' +
          '<g fill="none" stroke="#8E5A1E" stroke-width="2.4" opacity=".7"><ellipse cx="200" cy="250" rx="40" ry="64"/><ellipse cx="200" cy="250" rx="18" ry="64"/><path d="M138 250 H262"/></g>' +
          '<path d="M174 300 H226 L218 314 H182Z" fill="#B8862E"/><path d="M186 190 L200 160 L214 190Z" fill="#D9A62E"/><circle cx="200" cy="156" r="6" fill="#C8323C"/>' +
        '</g>'
    };
  };

  E.oro = function (v, h) {
    var a = azar(71), cayendo = '';
    for (var i = 0; i < 10; i++) cayendo += '<ellipse class="e-moneda" style="--d:-' + r2(a() * 4) + 's" cx="' + r2(170 + a() * 60) + '" cy="60" rx="6" ry="6" fill="#F2CF6A" stroke="#B8862E" stroke-width="1.2"/>';
    var montones = '';
    [[120, 470], [280, 470], [150, 482], [250, 482]].forEach(function (m) {
      for (var j = 0; j < 5; j++) montones += '<ellipse cx="' + m[0] + '" cy="' + (m[1] - j * 5) + '" rx="16" ry="5" fill="#E2B85A" stroke="#B8862E" stroke-width="1"/>';
    });
    var desborde = '';
    [[160, 318], [176, 304], [196, 300], [216, 302], [236, 312], [150, 336], [248, 330], [142, 356], [256, 352]].forEach(function (c) {
      desborde += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="9" ry="7" fill="#F2CF6A" stroke="#B8862E" stroke-width="1.2"/>';
    });
    return {
      cielo: [[0, '#2A0C10'], [0.5, '#6A1E1E'], [1, '#B8642E']],
      arte: '<circle class="e-pulso" cx="200" cy="360" r="170" fill="' + h.u('glow') + '"/>' + cayendo +
        '<path d="M40 450 H360 V500 H40Z" fill="#3A1414"/>' +
        '<path d="M140 446 C110 400 124 350 160 334 H240 C276 350 290 400 260 446 C240 466 160 466 140 446Z" fill="' + h.u('oro') + '"/>' +
        '<path d="M126 392 H274" stroke="#8E5A1E" stroke-width="2"/><path d="M130 404 H270" stroke="#B8245A" stroke-width="3"/>' +
        '<path d="M160 334 C160 322 170 316 176 310 H224 C230 316 240 322 240 334Z" fill="#C9902A"/>' + desborde + montones +
        (v === 'diyas' ? hileraDiyas(64, 336, 432, 9, 0.9) + '<path d="M300 446 C292 420 300 404 318 402 C336 404 344 420 336 446Z" fill="#B87A3A"/><rect x="310" y="392" width="16" height="12" rx="3" fill="#9A6A2A"/>' : diya(96, 440, 1.2, 0) + diya(304, 440, 1.2, 0.4))
    };
  };

  E.pilar = function (v, h) {
    var rayosLuz = '', melena = '';
    for (var i = 0; i < 18; i++) {
      var t = (Math.PI * 2 * i) / 18;
      rayosLuz += '<line x1="200" y1="290" x2="' + r2(200 + Math.cos(t) * 170) + '" y2="' + r2(290 + Math.sin(t) * 170) + '"/>';
      melena += '<path transform="translate(200 290) rotate(' + r2((t * 180) / Math.PI) + ')" d="M30 -8 C50 -14 66 -4 72 0 C66 4 50 14 30 8Z" fill="' + (i % 2 ? '#F2A33A' : '#E9B949') + '"/>';
    }
    var estrellasIzq = '';
    var a = azar(81);
    for (var k = 0; k < 30; k++) estrellasIzq += '<circle class="e-titila" style="--d:' + r2(a() * 3) + 's" cx="' + r2(48 + a() * 130) + '" cy="' + r2(60 + a() * 300) + '" r="' + r2(0.5 + a()) + '"/>';
    return {
      cielo: [[0, '#0E1230'], [0.42, '#3A2050'], [0.58, '#9E3A4A'], [1, '#F2A848']],
      horizontal: true,
      arte: '<g fill="#FFF4DC">' + estrellasIzq + '</g>' +
        '<g stroke="#FFE9A8" stroke-width="3" opacity=".35" class="e-pulso-suave">' + rayosLuz + '</g>' +
        '<path d="M96 470 V150 H304 V470 H276 V178 H124 V470Z" fill="#5A3A3A"/>' +
        '<path d="M84 150 H316 V132 H84Z M84 132 H316 L300 116 H100Z" fill="#6A4A42"/>' +
        '<g fill="none" stroke="#3A2228" stroke-width="2"><path d="M110 200 V450 M290 200 V450"/><path d="M96 230 h28 M96 300 h28 M96 370 h28 M276 230 h28 M276 300 h28 M276 370 h28"/></g>' +
        '<g class="e-pulso">' + melena + '</g>' +
        '<path d="M176 440 V200 H224 V440Z" fill="#7A5A50"/>' +
        '<path d="M166 200 H234 V186 H166Z M170 186 H230 L222 176 H178Z M166 440 H234 V456 H166Z" fill="#8A6A5E"/>' +
        '<g fill="none" stroke="#5A3A36" stroke-width="2"><path d="M176 240 H224 M176 330 H224 M176 400 H224"/></g>' +
        '<path d="M202 204 L194 240 L208 268 L192 302 L206 336 L196 372 L204 404 L198 438" fill="none" stroke="#FFF2C2" stroke-width="5" class="e-pulso-suave" filter="' + h.u('brillo') + '"/>' +
        '<path d="M202 204 L194 240 L208 268 L192 302 L206 336 L196 372 L204 404 L198 438" fill="none" stroke="#FFFFFF" stroke-width="2"/>' +
        '<path d="M60 470 H340 V486 H60Z" fill="#4A2A2A"/><path d="M40 486 H360 V500 H40Z" fill="#2A1418"/>'
    };
  };

  E.bodhi = function (v, h) {
    var a = azar(91), hojas = '';
    var cor = 'M0 0 C-6 -4 -9 -10 -6 -14 C-3 -17 0 -15 0 -12 C0 -15 3 -17 6 -14 C9 -10 6 -4 0 0Z';
    for (var i = 0; i < 90; i++) {
      var t = a() * Math.PI * 2, rr = Math.sqrt(a());
      var x = 200 + Math.cos(t) * rr * 150, y = 180 + Math.sin(t) * rr * 92;
      hojas += '<path transform="translate(' + r2(x) + ' ' + r2(y) + ') rotate(' + r2(180 + a() * 60 - 30) + ') scale(' + r2(1 + a() * 0.6) + ')" d="' + cor + '" fill="' + ['#3E6B34', '#4E7A3A', '#5E8A3A', '#2E5A2A'][i % 4] + '"/>';
    }
    return {
      cielo: CIELOS.nocheAzul,
      arte: estrellas(30, 50, 140, 33) + lunaLlena(h, 300, 104, 30) +
        '<path d="M188 470 C192 400 186 330 196 262 L204 262 C212 330 208 400 214 470Z" fill="#3E2A20"/>' +
        '<path d="M198 300 C170 270 140 250 110 240 M202 290 C230 262 262 246 292 238 M200 270 C196 240 190 220 182 200" stroke="#3E2A20" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<g class="e-mece-lento">' + hojas + '</g>' +
        '<path d="M40 444 H360 V500 H40Z" fill="#14182E"/>' +
        '<circle class="e-pulso" cx="200" cy="378" r="44" fill="' + h.u('glow') + '"/>' +
        meditador(200, 452, 1.1, '#0B0A18', true) +
        hileraDiyas(70, 130, 470, 3, 0.8) + hileraDiyas(270, 330, 470, 3, 0.8) +
        petalosCayendo(8, ['#5E8A3A', '#4E7A3A'], 6)
    };
  };

  E.banyan = function (v, h) {
    var a = azar(101), raices = '';
    for (var i = 0; i < 26; i++) {
      var x = r2(52 + a() * 296);
      if (Math.abs(x - 200) < 34) continue;
      raices += '<line x1="' + x + '" y1="' + r2(200 + a() * 40) + '" x2="' + r2(x + (a() - 0.5) * 6) + '" y2="' + r2(320 + a() * 150) + '"/>';
    }
    var hilos = '';
    for (var k = 0; k < 6; k++) hilos += '<path d="M168 ' + (330 + k * 9) + ' Q200 ' + (340 + k * 9) + ' 232 ' + (330 + k * 9) + '" stroke="' + (k % 2 ? '#E9B949' : '#C8323C') + '" stroke-width="3" fill="none"/>';
    return {
      cielo: [[0, '#C98A3A'], [0.5, '#EBC27A'], [1, '#F8E6BC']],
      arte: '<path d="M40 444 H360 V500 H40Z" fill="#B88A4A"/>' +
        '<g stroke="#6A4A2E" stroke-width="2" opacity=".9">' + raices + '</g>' +
        '<path d="M166 448 C172 400 170 300 182 230 H218 C230 300 228 400 234 448Z" fill="#5A3A28"/>' +
        '<path d="M150 448 C160 440 166 430 168 420 M250 448 C240 440 234 430 232 420" stroke="#5A3A28" stroke-width="8" fill="none"/>' +
        hilos +
        nubes([[96, 170, 70], [170, 130, 84], [250, 136, 82], [318, 176, 62], [200, 196, 80], [120, 220, 52], [290, 222, 56]], '#4E7A3A') +
        nubes([[130, 150, 46], [226, 112, 50], [300, 150, 40]], '#6E9A4A') +
        '<path d="M196 230 C176 210 150 200 120 196 M204 230 C224 210 254 200 290 196" stroke="#5A3A28" stroke-width="6" fill="none"/>' +
        '<ellipse cx="200" cy="462" rx="56" ry="10" fill="#C9902A"/>' + diya(176, 456, 1, 0) + '<circle cx="204" cy="456" r="7" fill="#C8323C"/><circle cx="220" cy="458" r="6" fill="#F2A33A"/>' +
        kalasha(110, 470, 0.6) +
        '<path d="M300 110q4-4 8 0q4-4 8 0M90 96q4-4 8 0q4-4 8 0" fill="none" stroke="#3A1A12" stroke-width="1.4" stroke-linecap="round"/>'
    };
  };

  E.ganga = function (v, h) {
    return {
      cielo: CIELOS.amanecer,
      arte: lunaCreciente(200, 84, 16, '#FFF4DC') +
        '<path d="M40 250 L100 160 L140 210 L200 120 L260 210 L300 164 L360 240 V500 H40Z" fill="#5A4A7A"/>' +
        '<path d="M100 160 L114 182 L104 178 L96 186 L88 176Z M200 120 L218 146 L206 142 L198 152 L188 140Z M300 164 L314 184 L304 180 L296 188Z" fill="#F3F0FA"/>' +
        '<path d="M40 300 C120 270 280 270 360 300 V500 H40Z" fill="#3E3A5E"/>' +
        '<path d="M190 100 C186 160 222 200 196 250 C176 290 220 330 200 380 C188 410 150 430 120 500 H300 C260 440 226 410 228 380 C246 330 206 290 222 250 C244 200 212 160 210 100Z" fill="#9AD0E0"/>' +
        '<g fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="12 18" stroke-linecap="round" opacity=".85">' +
          '<path class="e-fluye" d="M200 100 C196 160 222 200 204 250 C188 290 222 330 210 380 C200 420 170 450 150 500"/>' +
          '<path class="e-fluye" style="--d:.7s" d="M206 110 C204 170 228 210 214 260 C200 300 230 340 220 390 C214 430 240 460 260 500"/></g>' +
        '<path d="M290 500 V440 H360 V500Z M276 470 H360 V476 H276Z" fill="#6A3A3A"/>' +
        '<g transform="translate(318 410)"><line x1="0" y1="0" x2="0" y2="32" stroke="#C9902A" stroke-width="4"/>' +
        '<g class="e-pulso"><circle cy="-10" r="22" fill="' + h.u('glow') + '"/></g>' +
        '<path d="M-20 -4 H20 M-14 -14 H14 M-8 -24 H8" stroke="#D9A62E" stroke-width="3"/>' +
        [[-20, -6], [-10, -6], [0, -6], [10, -6], [20, -6], [-14, -16], [0, -16], [14, -16], [-8, -26], [8, -26], [0, -34]].map(function (p, i) {
          return '<path class="e-llama" style="--d:' + i * 0.1 + 's" d="M' + p[0] + ' ' + (p[1] - 7) + ' c2 3 2 5 0 6 c-2 -1 -2 -3 0 -6z" fill="#FFD983"/>';
        }).join('') + '</g>' +
        diya(130, 470, 1, 0) + diya(170, 486, 0.8, 0.5) + diya(250, 478, 0.9, 0.9) + loto(96, 488, 0.4, '#F3B6C8', '#E88AA8')
    };
  };

  E.vishnu = function (v, h) {
    var capuchas = '';
    [-44, 44, -22, 22, 0].forEach(function (a) {
      var s = a === 0 ? 1.12 : 1;
      capuchas += '<g transform="translate(200 360) rotate(' + a + ') scale(' + s + ')">' +
        '<path d="M-9 0 C-12 -30 -30 -56 -30 -84 C-30 -108 -14 -122 0 -122 C14 -122 30 -108 30 -84 C30 -56 12 -30 9 0Z" fill="#2E6E6A" stroke="#1E4E4A" stroke-width="2"/>' +
        '<path d="M-5 -6 C-8 -34 -18 -56 -18 -80 C-18 -96 -9 -104 0 -104 C9 -104 18 -96 18 -80 C18 -56 8 -34 5 -6Z" fill="#9AC8B4"/>' +
        '<path d="M-10 -84 a5 5 0 1 0 10 0 a5 5 0 1 0 10 0" fill="none" stroke="#2E6E6A" stroke-width="2"/>' +
        '<ellipse cy="-124" rx="11" ry="8" fill="#2E6E6A"/><circle cx="-5" cy="-126" r="2" fill="#F6D88E"/><circle cx="5" cy="-126" r="2" fill="#F6D88E"/></g>';
    });
    var olas = '';
    for (var k = 0; k < 5; k++) olas += '<path class="e-ola" style="--d:' + k * 0.5 + 's" d="M0 ' + (404 + k * 18) + ' q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity=".7"/>';
    var amanecer = v === 'amanecer';
    var chakra = '';
    for (var i = 0; i < 12; i++) {
      var t = (Math.PI * 2 * i) / 12;
      chakra += '<line x1="0" y1="0" x2="' + r2(Math.cos(t) * 20) + '" y2="' + r2(Math.sin(t) * 20) + '"/>';
    }
    return {
      cielo: amanecer ? [[0, '#3A2A5A'], [0.4, '#B85A6A'], [0.75, '#F2A86A'], [1, '#FCE2A8']] : [[0, '#0A0F2A'], [0.6, '#1E2A5A'], [1, '#3A4A80']],
      arte: (amanecer ? sol(h, 200, 390, 54, '#FFE29A') : estrellas(50, 50, 300, 44) + lunaCreciente(300, 104, 18, '#F8EFD4')) +
        '<rect y="390" width="400" height="110" fill="#D8E2E8"/><rect y="390" width="400" height="110" fill="' + h.u('leche') + '"/>' + olas +
        capuchas +
        '<g fill="none" stroke="#2E6E6A" stroke-width="16"><ellipse cx="200" cy="396" rx="120" ry="24"/><ellipse cx="200" cy="384" rx="96" ry="18"/></g>' +
        '<g fill="none" stroke="#7FB8A8" stroke-width="3" stroke-dasharray="3 7"><ellipse cx="200" cy="396" rx="120" ry="24"/><ellipse cx="200" cy="384" rx="96" ry="18"/></g>' +
        '<ellipse cx="200" cy="374" rx="78" ry="13" fill="#245A56"/>' +
        loto(200, 372, 0.9, '#F3B6C8', '#E88AA8') +
        '<g class="e-flota" style="--d:0s">' + concha(86, 250, 0.42) + '</g>' +
        '<g class="e-flota" style="--d:1s"><g transform="translate(316 250)"><g class="e-gira-c"><circle r="24" fill="none" stroke="#E9B949" stroke-width="4"/><g stroke="#E9B949" stroke-width="2">' + chakra + '</g><circle r="5" fill="#E9B949"/></g></g></g>'
    };
  };

  E.nirjala = function (v, h) {
    var olla = function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-34 -10 C-46 -42 -26 -70 0 -70 C26 -70 46 -42 34 -10 C24 4 -24 4 -34 -10Z" fill="#B4552F"/>' +
        '<path d="M-14 -70 V-80 H14 V-70Z" fill="#9A4A2A"/><ellipse cy="-80" rx="17" ry="4" fill="#7A3A22"/>' +
        '<path d="M-30 -36 Q0 -26 30 -36" stroke="#FFF4DC" stroke-width="2.4" fill="none" stroke-dasharray="1 5" stroke-linecap="round"/>' +
        '<path d="M-17 -80 C-10 -88 10 -88 17 -80" fill="#C8323C"/></g>';
    };
    return {
      cielo: [[0, '#C8482E'], [0.4, '#F2A33A'], [1, '#FCE5A0']],
      arte: rayos(200, 120, 60, 92, 36, '#FFF4C8', 2.4) + sol(h, 200, 120, 46, '#FFF4C8') +
        '<path d="M40 430 H360 V500 H40Z" fill="#D9A25C"/><path d="M40 430 H360" stroke="#B8862E" stroke-width="2"/>' +
        '<g class="e-pulso"><path d="M200 210 C226 252 246 278 246 306 A46 46 0 0 1 154 306 C154 278 174 252 200 210Z" fill="#7FC8E0" opacity=".85"/>' +
        '<path d="M178 300 A24 24 0 0 0 196 330" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>' +
        olla(110, 470, 0.9) + olla(200, 486, 1) + olla(290, 470, 0.9) +
        '<g transform="translate(70 360) rotate(-20)"><path d="M0 0 C-22 -10 -24 -40 0 -54 C24 -40 22 -10 0 0Z" fill="#C9902A"/><line x1="0" y1="0" x2="0" y2="40" stroke="#6A3418" stroke-width="4"/></g>' +
        '<g transform="translate(330 360) rotate(20)"><path d="M0 0 C-22 -10 -24 -40 0 -54 C24 -40 22 -10 0 0Z" fill="#B8245A"/><line x1="0" y1="0" x2="0" y2="40" stroke="#6A3418" stroke-width="4"/></g>'
    };
  };

  E.ratha = function (v, h) {
    var rueda = function (x) {
      var rr = '';
      for (var i = 0; i < 8; i++) {
        var t = (Math.PI * 2 * i) / 8;
        rr += '<line x1="0" y1="0" x2="' + r2(Math.cos(t) * 30) + '" y2="' + r2(Math.sin(t) * 30) + '"/>';
      }
      return '<g transform="translate(' + x + ' 440)"><g class="e-gira-c"><circle r="32" fill="none" stroke="#4A1E10" stroke-width="7"/><g stroke="#4A1E10" stroke-width="3">' + rr + '</g><circle r="7" fill="#D9A62E"/></g></g>';
    };
    var franjas = '';
    for (var i = 0; i < 12; i++) franjas += '<rect x="' + (100 + i * 17) + '" y="80" width="17" height="230" fill="' + (i % 2 ? '#F2C23A' : '#C8323C') + '"/>';
    var gente = '', a = azar(111), cols = ['#C8323C', '#F2A33A', '#FFF4DC', '#2E7D6B', '#B8245A'];
    for (var k = 0; k < 46; k++) gente += '<circle cx="' + r2(40 + a() * 320) + '" cy="' + r2(478 + a() * 22) + '" r="' + r2(4 + a() * 2) + '" fill="' + cols[k % 5] + '"/>';
    return {
      cielo: [[0, '#D9772E'], [0.5, '#F2B85A'], [1, '#FBE4AE']],
      arte: sol(h, 316, 120, 28, '#FFF0C0') +
        '<clipPath id="' + h.id + '-cupula"><path d="M108 306 C108 226 160 154 200 100 C240 154 292 226 292 306Z"/></clipPath>' +
        '<g clip-path="url(#' + h.id + '-cupula)">' + franjas + '</g>' +
        '<path d="M108 306 C108 226 160 154 200 100 C240 154 292 226 292 306" fill="none" stroke="#8E1E1E" stroke-width="3"/>' +
        '<g fill="none" stroke="#FFF4DC" stroke-width="2" opacity=".7"><path d="M120 262 C160 252 240 252 280 262"/><path d="M132 216 C170 208 230 208 268 216"/><path d="M150 170 C180 164 220 164 250 170"/></g>' +
        '<ellipse cx="200" cy="100" rx="12" ry="5" fill="#D9A62E"/><circle cx="200" cy="88" r="7" fill="#D9A62E"/><line x1="200" y1="82" x2="200" y2="52" stroke="#4A1E10" stroke-width="2"/>' +
        '<path class="e-bandera" style="transform-origin:200px 52px" d="M200 52 L230 58 L200 66Z" fill="#C8323C"/>' +
        '<path d="M100 310 H300 V320 H100Z" fill="#D9A62E"/><path d="M110 320 L118 392 H282 L290 320Z" fill="#7A3A1E"/>' +
        '<g fill="#F2C23A"><rect x="126" y="330" width="10" height="56"/><rect x="160" y="330" width="10" height="56"/><rect x="230" y="330" width="10" height="56"/><rect x="264" y="330" width="10" height="56"/></g>' +
        '<path d="M184 392 V346 C184 334 216 334 216 346 V392Z" fill="#2A0912"/><circle cx="200" cy="364" r="7" fill="#F6D88E"/>' +
        '<path d="M80 392 H320 V412 H80Z" fill="#5A2A18"/><path d="M80 398 H320" stroke="#D9A62E" stroke-width="2"/>' +
        rueda(108) + rueda(168) + rueda(232) + rueda(292) +
        '<path d="M80 404 C60 430 54 456 46 490 M320 404 C340 430 346 456 354 490" stroke="#C9A44A" stroke-width="5" fill="none"/>' + gente
    };
  };

  E.guru = function (v, h) {
    return {
      cielo: CIELOS.nocheAzul,
      arte: estrellas(36, 50, 300, 55) + lunaLlena(h, 200, 128, 50) +
        '<path class="e-pulso-suave" d="M200 384 L110 220 H290Z" fill="' + h.u('rayo') + '"/>' +
        '<path d="M40 450 H360 V500 H40Z" fill="#1A1430"/>' +
        '<path d="M140 470 L250 400 M260 470 L150 400" stroke="#6A3418" stroke-width="10" stroke-linecap="round"/>' +
        libroAbierto(200, 392, 0.95, 'ॐ') +
        '<g transform="translate(318 446)"><path d="M-20 4 H20 L14 -4 H-14Z" fill="#B8862E"/><rect x="-3" y="-60" width="6" height="56" fill="#C9902A"/><path d="M-22 -60 Q0 -48 22 -60Z" fill="#D9A62E"/>' +
        [-14, -5, 5, 14].map(function (x, i) { return diya(x, -62, 0.6, i * 0.2); }).join('') + '</g>' +
        loto(86, 462, 0.6, '#F3B6C8', '#E88AA8')
    };
  };

  E.teej = function (v, h) {
    var noche = v === 'noche';
    var flores = '';
    for (var i = 0; i < 9; i++) {
      flores += cempasuchil(152 - i * 0.3, 140 + i * 26, 4, i % 2 ? '#F2B33D' : '#E8478B') + cempasuchil(248 + i * 0.3, 140 + i * 26, 4, i % 2 ? '#E8478B' : '#F2B33D');
    }
    var hojas = '', a = azar(121);
    for (var k = 0; k < 40; k++) hojas += hoja(r2(60 + a() * 280), r2(104 + a() * 30), r2(a() * 360), r2(14 + a() * 10), ['#3E6B34', '#5E8A3A', '#7FA64A'][k % 3]);
    return {
      cielo: noche ? [[0, '#0E1A1A'], [0.6, '#22403A'], [1, '#3A5A4A']] : CIELOS.monzon,
      arte: (noche ? lunaLlena(h, 290, 90, 22) : '') +
        nubes([[90, 72, 60], [200, 60, 70], [310, 76, 58]], noche ? '#2A3A3A' : '#5A6A66', 0.95) +
        lluvia(60, 40, 360) +
        '<path d="M40 470 C120 456 280 456 360 470 V500 H40Z" fill="#3E6B34"/><ellipse cx="270" cy="484" rx="40" ry="5" fill="#9DB8C0" opacity=".6"/>' +
        '<path d="M40 118 C120 104 260 104 360 126" stroke="#3A2A1E" stroke-width="12" fill="none" stroke-linecap="round"/>' + hojas +
        '<g class="e-columpio" style="transform-origin:200px 118px">' +
          '<line x1="152" y1="118" x2="146" y2="380" stroke="#C9A44A" stroke-width="3"/><line x1="248" y1="118" x2="254" y2="380" stroke="#C9A44A" stroke-width="3"/>' + flores +
          '<path d="M132 378 H268 V392 H132Z" fill="#7A3A1E"/><path d="M140 370 C160 360 240 360 260 370 V378 H140Z" fill="#B8245A"/>' +
          '<g fill="#F2B33D"><circle cx="140" cy="396" r="3"/><circle cx="170" cy="397" r="3"/><circle cx="200" cy="397" r="3"/><circle cx="230" cy="397" r="3"/><circle cx="260" cy="396" r="3"/></g>' +
        '</g>' +
        (noche ? hileraDiyas(80, 320, 468, 5, 0.9) : '')
    };
  };

  E.naga = function (v, h) {
    var escamas = '';
    for (var i = 0; i < 6; i++) escamas += '<path d="M' + (186 + (i % 2) * 6) + ' ' + (232 + i * 10) + ' q8 5 16 0" stroke="#7FB8A8" stroke-width="1.6" fill="none"/>';
    return {
      cielo: [[0, '#1A1030'], [0.5, '#3A2A4A'], [1, '#8E4A4A']],
      arte: estrellas(28, 50, 200, 66) + '<circle class="e-pulso" cx="200" cy="300" r="140" fill="' + h.u('glow') + '"/>' +
        '<path d="M60 470 C80 380 120 330 150 320 C170 300 190 330 210 312 C240 300 280 360 300 380 C320 400 340 440 344 470Z" fill="#7A4A2A"/>' +
        '<g fill="#4A2A1A"><ellipse cx="130" cy="420" rx="9" ry="6"/><ellipse cx="290" cy="426" rx="8" ry="5"/><ellipse cx="250" cy="370" rx="6" ry="4"/></g>' +
        '<path d="M40 460 H360 V500 H40Z" fill="#3A1E1A"/>' +
        '<g class="e-oscila-lento" style="transform-origin:200px 440px">' +
          '<ellipse cx="200" cy="436" rx="66" ry="15" fill="none" stroke="#2E5E3A" stroke-width="16"/>' +
          '<path d="M240 434 C262 410 250 380 222 370 C196 360 188 330 200 300" fill="none" stroke="#2E5E3A" stroke-width="18" stroke-linecap="round"/>' +
          '<path d="M240 434 C262 410 250 380 222 370 C196 360 188 330 200 300" fill="none" stroke="#C9C26A" stroke-width="5" stroke-dasharray="2 8" stroke-linecap="round" opacity=".7"/>' +
          '<path d="M200 206 C232 210 248 244 240 284 C234 302 216 308 200 304 C184 308 166 302 160 284 C152 244 168 210 200 206Z" fill="#3E7A4A"/>' +
          '<path d="M200 226 C214 230 220 252 214 276 C210 288 190 288 186 276 C180 252 186 230 200 226Z" fill="#9AC8A0"/>' + escamas +
          '<path d="M188 252 a6 6 0 1 0 12 0 a6 6 0 1 0 12 0" stroke="#2A4A2E" stroke-width="2.4" fill="none"/>' +
          '<ellipse cx="200" cy="200" rx="14" ry="11" fill="#3E7A4A"/><circle cx="194" cy="197" r="2.2" fill="#C8323C"/><circle cx="206" cy="197" r="2.2" fill="#C8323C"/>' +
          '<path class="e-lengua" d="M200 210 V224 M200 224 l-4 5 M200 224 l4 5" stroke="#C8323C" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '</g>' +
        '<path d="M108 470 C110 488 150 488 152 470Z" fill="#C9C2B0"/><ellipse cx="130" cy="470" rx="22" ry="5" fill="#FFFDF5"/>' +
        cempasuchil(268, 474, 7) + cempasuchil(284, 468, 6, '#F2B33D') + cempasuchil(298, 476, 6) + diya(320, 470, 1, 0)
    };
  };

  E.rakhi = function (v, h) {
    if (v === 'thali') {
      return {
        cielo: [[0, '#5A0E1E'], [0.5, '#9E2A44'], [1, '#E8798A']],
        arte: toran(70, 80, 320, 4) + '<circle class="e-pulso" cx="200" cy="330" r="150" fill="' + h.u('glow') + '"/>' +
          '<path d="M40 440 H360 V500 H40Z" fill="#3A0A14"/>' +
          '<ellipse cx="200" cy="402" rx="150" ry="50" fill="#B8862E"/><ellipse cx="200" cy="396" rx="142" ry="44" fill="#E2B85A"/>' +
          '<ellipse cx="200" cy="396" rx="118" ry="34" fill="none" stroke="#B8862E" stroke-width="2" stroke-dasharray="4 5"/>' +
          diya(200, 382, 2.2, 0) +
          '<ellipse cx="124" cy="394" rx="20" ry="7" fill="#C9C2B0"/><ellipse cx="124" cy="392" rx="16" ry="5" fill="#C8323C"/>' +
          '<g fill="#FFFDF5">' + [[150, 410], [156, 414], [162, 409], [146, 416], [158, 418]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.4" ry="1.4"/>'; }).join('') + '</g>' +
          '<g fill="#F2A33A"><circle cx="262" cy="398" r="9"/><circle cx="280" cy="398" r="9"/><circle cx="271" cy="386" r="9"/></g>' +
          '<ellipse cx="236" cy="412" rx="13" ry="10" fill="#7A4A2A"/>'
      };
    }
    var petalosR = '';
    for (var i = 0; i < 16; i++) petalosR += '<path transform="rotate(' + i * 22.5 + ')" d="M0 -18 C10 -26 10 -44 0 -54 C-10 -44 -10 -26 0 -18Z" fill="' + (i % 2 ? '#F2CF6A' : '#D9A62E') + '"/>';
    var petalosI = '';
    for (var j = 0; j < 10; j++) petalosI += '<path transform="rotate(' + j * 36 + ')" d="M0 -8 C8 -14 8 -26 0 -32 C-8 -26 -8 -14 0 -8Z" fill="#C8323C"/>';
    var cuentas = '';
    for (var k = 0; k < 20; k++) {
      var t = (Math.PI * 2 * k) / 20;
      cuentas += '<circle cx="' + r2(Math.cos(t) * 60) + '" cy="' + r2(Math.sin(t) * 60) + '" r="3.2" fill="#FFFDF5"/>';
    }
    return {
      cielo: [[0, '#7B1B2D'], [0.5, '#B8245A'], [1, '#E8798A']],
      arte: '<circle class="e-pulso" cx="200" cy="250" r="150" fill="' + h.u('glow') + '"/>' +
        '<path d="M30 254 C80 240 120 270 200 254 C280 240 320 270 370 254" stroke="#C8323C" stroke-width="7" fill="none"/>' +
        '<path d="M30 254 C80 240 120 270 200 254 C280 240 320 270 370 254" stroke="#F2CF6A" stroke-width="2.4" stroke-dasharray="6 6" fill="none"/>' +
        '<path d="M70 252 C64 280 70 300 60 320 M330 256 C336 284 330 304 340 324" stroke="#F2CF6A" stroke-width="3" fill="none"/><circle cx="60" cy="324" r="6" fill="#F2CF6A"/><circle cx="340" cy="328" r="6" fill="#F2CF6A"/>' +
        '<g transform="translate(200 254)"><g class="e-gira-c">' + petalosR + cuentas + petalosI + '</g>' +
        '<circle r="12" fill="#2E7D6B"/><circle r="5" fill="#FFFDF5"/></g>' +
        '<path d="M40 448 H360 V500 H40Z" fill="#4A0A18"/>' +
        '<ellipse cx="200" cy="456" rx="120" ry="20" fill="#B8862E"/><ellipse cx="200" cy="452" rx="112" ry="16" fill="#E2B85A"/>' +
        diya(150, 446, 1.2, 0) + '<ellipse cx="196" cy="450" rx="14" ry="5" fill="#C8323C"/>' +
        '<g fill="#F2A33A"><circle cx="236" cy="446" r="8"/><circle cx="252" cy="446" r="8"/><circle cx="244" cy="436" r="8"/></g>'
    };
  };

  E.krishna = function (v, h) {
    var agujeros = '';
    for (var i = 0; i < 6; i++) agujeros += '<circle cx="' + (130 + i * 26) + '" cy="' + r2(318 - i * 5.6) + '" r="2.6" fill="#5A3A18"/>';
    return {
      cielo: [[0, '#060A24'], [0.6, '#15204A'], [1, '#2A2A60']],
      arte: estrellas(60, 50, 330, 77) +
        '<path d="M300 84 A22 22 0 0 1 300 128 Z" fill="#F8EFD4"/><circle cx="300" cy="106" r="22" fill="none" stroke="#F8EFD4" stroke-width=".8" opacity=".4"/>' +
        '<g class="e-columpio-lento" style="transform-origin:200px 40px">' +
          '<line x1="200" y1="40" x2="200" y2="140" stroke="#C9A44A" stroke-width="2.4"/>' +
          '<path d="M150 134 C170 156 230 156 250 134" stroke="#F29B2B" stroke-width="6" fill="none" stroke-dasharray="1 7" stroke-linecap="round"/>' +
          '<path d="M164 154 C150 186 166 216 200 218 C234 216 250 186 236 154Z" fill="#B4552F"/>' +
          '<path d="M168 180 Q200 192 232 180" stroke="#FFF4DC" stroke-width="2.4" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>' +
          '<ellipse cx="200" cy="152" rx="36" ry="8" fill="#7A3A22"/><path d="M174 150 C180 136 220 136 226 150Z" fill="#FFFDF5"/>' +
          '<path d="M178 156 C176 164 180 170 178 176" stroke="#FFFDF5" stroke-width="4" stroke-linecap="round"/>' +
        '</g>' +
        '<path d="M40 420 C120 404 280 404 360 420 V500 H40Z" fill="#1A2A5A"/>' +
        '<g opacity=".5" fill="none" stroke="#A8C8F0" stroke-width="1.4"><path d="M60 444 q20 -6 40 0 t40 0"/><path d="M230 460 q20 -6 40 0 t40 0"/></g>' +
        loto(100, 470, 0.5, '#F3B6C8', '#E88AA8') + loto(300, 476, 0.45, '#F3B6C8', '#E88AA8') +
        '<g class="e-flota-lento"><line x1="96" y1="330" x2="300" y2="282" stroke="#C9A44A" stroke-width="13" stroke-linecap="round"/>' +
        '<line x1="96" y1="330" x2="300" y2="282" stroke="#E9C77A" stroke-width="4" stroke-linecap="round" opacity=".6"/>' + agujeros +
        '<path d="M276 288 C270 304 274 318 266 332 M282 286 C282 304 290 316 286 330" stroke="#C8323C" stroke-width="2.4" fill="none"/>' +
        '<g transform="translate(294 284) rotate(-32)"><line x1="0" y1="0" x2="0" y2="-120" stroke="#2E7D6B" stroke-width="2"/>' +
          '<path d="M0 -30 C26 -50 30 -100 0 -132 C-30 -100 -26 -50 0 -30Z" fill="#2E7D6B" opacity=".85"/>' +
          '<g stroke="#4EB89A" stroke-width=".8" opacity=".8">' + [-50, -60, -70, -80, -90, -100, -110].map(function (y) { return '<path d="M0 ' + y + ' L-18 ' + (y + 8) + ' M0 ' + y + ' L18 ' + (y + 8) + '"/>'; }).join('') + '</g>' +
          '<ellipse cx="0" cy="-104" rx="15" ry="19" fill="#E9B949"/><ellipse cx="0" cy="-102" rx="11" ry="14" fill="#2E8A9A"/><ellipse cx="0" cy="-100" rx="7" ry="9" fill="#1A3A8A"/><ellipse cx="0" cy="-99" rx="3.4" ry="4.4" fill="#0A1030"/>' +
        '</g></g>'
    };
  };

  E.ganesha = function (v, h) {
    var agua = v === 'agua';
    var modaks = '', pos = [[176, 446], [200, 446], [224, 446], [188, 428], [212, 428], [200, 410]];
    pos.forEach(function (p) {
      modaks += '<path d="M' + p[0] + ' ' + (p[1] - 18) + ' C' + (p[0] + 4) + ' ' + (p[1] - 10) + ' ' + (p[0] + 12) + ' ' + (p[1] - 6) + ' ' + (p[0] + 11) + ' ' + p[1] + ' H' + (p[0] - 11) + ' C' + (p[0] - 12) + ' ' + (p[1] - 6) + ' ' + (p[0] - 4) + ' ' + (p[1] - 10) + ' ' + p[0] + ' ' + (p[1] - 18) + 'Z" fill="#FFF4DC" stroke="#D9B98A" stroke-width="1"/>' +
        '<path d="M' + p[0] + ' ' + (p[1] - 16) + ' V' + p[1] + ' M' + (p[0] - 5) + ' ' + (p[1] - 8) + ' L' + (p[0] - 4) + ' ' + p[1] + ' M' + (p[0] + 5) + ' ' + (p[1] - 8) + ' L' + (p[0] + 4) + ' ' + p[1] + '" stroke="#D9B98A" stroke-width=".8"/>';
    });
    var cara = '<g transform="translate(0 ' + (agua ? -20 : 0) + ')">' +
      '<circle class="e-pulso" cx="200" cy="250" r="150" fill="' + h.u('glow') + '"/>' +
      '<circle cx="200" cy="250" r="118" fill="#5A0A18"/><circle cx="200" cy="250" r="118" fill="none" stroke="#D9A62E" stroke-width="5"/>' +
      '<circle cx="200" cy="250" r="108" fill="none" stroke="#D9A62E" stroke-width="1.6" stroke-dasharray="3 5"/>' +
      '<path d="M168 206 C128 190 104 224 112 258 C118 284 148 292 168 266Z" fill="#D9A62E"/><path d="M232 206 C272 190 296 224 288 258 C282 284 252 292 232 266Z" fill="#D9A62E"/>' +
      '<path d="M162 214 C136 210 122 232 128 254 C134 270 152 274 162 260" fill="none" stroke="#8E5A1E" stroke-width="2"/><path d="M238 214 C264 210 278 232 272 254 C266 270 248 274 238 260" fill="none" stroke="#8E5A1E" stroke-width="2"/>' +
      '<path d="M166 200 C166 186 234 186 234 200 L236 234 C234 258 220 270 200 272 C180 270 166 258 164 234Z" fill="#E9B949"/>' +
      '<path d="M174 196 L200 140 L226 196Z" fill="#D9A62E"/><path d="M168 200 H232 V190 H168Z" fill="#B8862E"/><circle cx="200" cy="172" r="6" fill="#C8323C"/><circle cx="200" cy="148" r="4" fill="#2E7D6B"/>' +
      '<path d="M200 200 V216" stroke="#C8323C" stroke-width="4"/><path d="M190 206 H210 M190 211 H210" stroke="#FFF4DC" stroke-width="1.6"/>' +
      '<path d="M180 230 C184 225 192 225 194 230 C190 234 184 234 180 230Z M206 230 C208 225 216 225 220 230 C216 234 210 234 206 230Z" fill="#2A0912"/>' +
      '<path d="M190 262 C188 290 182 312 186 332 C190 354 216 360 228 346 C236 336 232 322 222 322 C214 322 212 330 216 336 C208 338 204 330 204 318 C204 300 210 284 212 262Z" fill="#E9B949"/>' +
      '<path d="M192 280 C200 282 206 282 210 280 M190 296 C198 298 204 298 208 296" stroke="#B8862E" stroke-width="1.4" fill="none"/>' +
      '<path d="M216 266 C226 272 232 282 228 292" stroke="#FFFDF5" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '</g>';
    return {
      cielo: CIELOS.pandal,
      arte: '<path d="M40 40 C70 120 60 200 40 300 Z M360 40 C330 120 340 200 360 300 Z" fill="#9E1E36"/>' +
        '<path d="M40 40 C70 120 60 200 40 300 M360 40 C330 120 340 200 360 300" fill="none" stroke="#D9A62E" stroke-width="3"/>' +
        toran(64, 70, 330, 4) + cara +
        (agua
          ? '<rect y="380" width="400" height="120" fill="#2E5E7A"/>' +
            [0, 1, 2, 3].map(function (k) { return '<path class="e-ola" style="--d:' + k * 0.5 + 's" d="M0 ' + (394 + k * 22) + ' q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#BEE0F0" stroke-width="2.4" opacity=".7"/>'; }).join('') +
            cempasuchil(110, 436, 7) + cempasuchil(290, 450, 7, '#F2B33D') + cempasuchil(160, 470, 6) + cempasuchil(246, 420, 6, '#F2B33D') + diya(200, 440, 1.2, 0)
          : '<path d="M40 456 H360 V500 H40Z" fill="#3A0612"/>' +
            '<ellipse cx="200" cy="452" rx="62" ry="12" fill="#B8862E"/><ellipse cx="200" cy="448" rx="56" ry="9" fill="#E2B85A"/>' + modaks +
            diya(96, 452, 1.2, 0) + diya(304, 452, 1.2, 0.5))
    };
  };

  E.onam = function (v, h) {
    var anillo = function (r, n, color, largo, giro) {
      var out = '';
      for (var i = 0; i < n; i++) out += '<path transform="rotate(' + r2((360 / n) * i + (giro || 0)) + ')" d="M0 ' + -(r - largo) + ' C' + largo * 0.4 + ' ' + -(r - largo * 0.6) + ' ' + largo * 0.3 + ' ' + -(r - 2) + ' 0 ' + -r + ' C' + -largo * 0.3 + ' ' + -(r - 2) + ' ' + -largo * 0.4 + ' ' + -(r - largo * 0.6) + ' 0 ' + -(r - largo) + 'Z" fill="' + color + '"/>';
      return out;
    };
    return {
      cielo: [[0, '#B8642E'], [0.5, '#EDB860'], [1, '#F8E2A8']],
      arte: palmera(60, 250, 150, 30, '#3E5A2A') + palmera(340, 250, 150, -30, '#3E5A2A') +
        '<path d="M40 250 C120 240 280 240 360 250 V500 H40Z" fill="#6E8A3A"/>' +
        '<g transform="translate(200 360)">' +
          '<circle r="132" fill="#4E7A3A"/>' + anillo(132, 40, '#3E6B34', 16) +
          '<circle r="114" fill="#F29B2B"/>' + anillo(114, 36, '#EE7A1E', 14, 5) +
          '<circle r="96" fill="#F5C518"/>' + anillo(96, 30, '#F2B33D', 12) +
          '<circle r="80" fill="#FFFDF5"/><circle r="74" fill="none" stroke="#E8DCC0" stroke-width="2" stroke-dasharray="2 4"/>' +
          '<circle r="64" fill="#C8323C"/>' + anillo(64, 8, '#FFFDF5', 26, 22.5) +
          '<circle r="40" fill="#7B3FA0"/>' + anillo(40, 12, '#F29B2B', 14) +
          '<circle r="22" fill="#F5C518"/></g>' +
        diya(200, 362, 1.4, 0) + nilavilakku(66, 470) + nilavilakku(334, 470) +
        petalosCayendo(12, ['#F29B2B', '#F5C518', '#FFFDF5', '#C8323C'], 8)
    };
  };

  E.ancestros = function (v, h) {
    var ondas = '';
    for (var i = 0; i < 3; i++) ondas += '<ellipse class="e-onda" style="--d:' + i * 1.2 + 's" cx="268" cy="372" rx="30" ry="7" fill="none" stroke="#E8E2D0" stroke-width="1.4"/>';
    var sesamo = '';
    [[176, 438], [200, 434], [224, 438]].forEach(function (p) {
      sesamo += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#FBF4E4"/><g fill="#2A1A1A"><circle cx="' + (p[0] - 3) + '" cy="' + (p[1] - 3) + '" r=".9"/><circle cx="' + (p[0] + 4) + '" cy="' + (p[1] - 1) + '" r=".9"/><circle cx="' + p[0] + '" cy="' + (p[1] + 4) + '" r=".9"/></g>';
    });
    return {
      cielo: CIELOS.bruma,
      arte: '<circle cx="200" cy="300" r="40" fill="#F3E3C0" opacity=".6"/>' + nubes([[100, 280, 80], [300, 290, 90]], '#C8C0B0', 0.35) +
        '<rect y="330" width="400" height="80" fill="#4A5A60"/>' + ondas +
        '<path d="M40 410 H360 V430 H40Z" fill="#6A5A50"/><path d="M40 430 H360 V500 H40Z" fill="#54463E"/>' +
        '<path d="M60 466 C130 420 270 416 340 448 C270 478 130 484 60 466Z" fill="#4E8A3A"/><path d="M62 465 C150 448 250 444 338 448" stroke="#9AC86A" stroke-width="2" fill="none"/>' +
        '<g stroke="#3E6B34" stroke-width="1"><path d="M120 456 l-10 14 M160 450 l-10 18 M240 448 l-8 20 M280 450 l-8 18 M120 456 l-12 -10 M160 450 l-12 -14 M240 448 l-10 -14 M280 450 l-10 -10"/></g>' +
        sesamo + '<ellipse cx="200" cy="452" rx="34" ry="6" fill="none" stroke="#C9C26A" stroke-width="2.4"/>' +
        cempasuchil(146, 452, 4) + cempasuchil(254, 452, 4) + diya(300, 448, 0.9, 0) + cuervo(96, 410, 1.2)
    };
  };

  E.diwali = function (v, h) {
    var amanecer = v === 'amanecer';
    var linterna = function (x, largo, d, color) {
      var estrella = '';
      for (var i = 0; i < 8; i++) {
        var t = (Math.PI * 2 * i) / 8, t2 = t + Math.PI / 8;
        estrella += (i ? ' L' : 'M') + r2(Math.cos(t) * 24) + ' ' + r2(Math.sin(t) * 24) + ' L' + r2(Math.cos(t2) * 11) + ' ' + r2(Math.sin(t2) * 11);
      }
      return '<g class="e-oscila" style="--d:' + d + 's;transform-origin:' + x + 'px 40px"><line x1="' + x + '" y1="40" x2="' + x + '" y2="' + (40 + largo) + '" stroke="#C9A44A" stroke-width="1.4"/>' +
        '<g transform="translate(' + x + ' ' + (64 + largo) + ')"><circle r="30" fill="' + h.u('glow') + '"/><path d="' + estrella + 'Z" fill="' + color + '"/><circle r="9" fill="#FFE29A"/>' +
        '<path d="M-6 24 V44 M0 24 V48 M6 24 V44" stroke="' + color + '" stroke-width="2"/></g></g>';
    };
    var luces = '';
    for (var i = 0; i <= 20; i++) {
      var k = i / 20, x = 70 + 260 * k, y = 150 + Math.sin(Math.PI * k) * 40;
      luces += '<circle class="e-titila" style="--d:' + r2(i * 0.15) + 's" cx="' + r2(x) + '" cy="' + r2(y) + '" r="3" fill="' + ['#FFD983', '#F2A33A', '#FFF4DC'][i % 3] + '"/>';
    }
    var huellas = '';
    [[176, 488], [188, 478], [212, 478], [224, 488]].forEach(function (p, i) {
      huellas += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.6" ry="6" fill="#C8323C" transform="rotate(' + (i < 2 ? -12 : 12) + ' ' + p[0] + ' ' + p[1] + ')"/>';
    });
    return {
      cielo: amanecer ? [[0, '#1C1236'], [0.5, '#6A2A5A'], [1, '#E2885A']] : CIELOS.noche,
      arte: estrellas(amanecer ? 16 : 40, 50, 260, 88) +
        estallido(110, 110, 30, '#F6D88E', 0) + estallido(296, 128, 36, '#E8478B', 1.3) + (amanecer ? '' : estallido(204, 92, 24, '#7FD0E0', 2.2)) +
        '<path d="M70 150 Q200 230 330 150" fill="none" stroke="#3A2A3A" stroke-width="1"/>' + luces +
        linterna(126, 92, 0, '#E36A3A') + linterna(274, 72, 0.8, '#B8245A') +
        '<path d="M40 390 H360 V500 H40Z" fill="#2A0C18"/><path d="M40 390 H360 V402 H40Z" fill="#4A1828"/>' +
        hileraDiyas(60, 340, 396, 11, 0.9) + rangoli(200, 446, 54, 0.42) + huellas +
        hileraDiyas(70, 120, 470, 3, 1) + hileraDiyas(280, 330, 470, 3, 1)
    };
  };

  E.govardhan = function (v, h) {
    var arboles = '';
    for (var i = 0; i < 9; i++) arboles += '<path d="M' + (126 + i * 18) + ' ' + (178 - Math.sin((i / 8) * Math.PI) * 26) + ' l7 -18 l7 18z" fill="#2E5A2A"/>';
    return {
      cielo: CIELOS.tormenta,
      arte: nubes([[90, 76, 70], [200, 60, 80], [310, 80, 70]], '#262A36', 1) +
        '<path class="e-rayo" d="M318 96 L300 140 L314 140 L294 190" stroke="#FFF4C8" stroke-width="3" fill="none"/>' +
        lluvia(46, 40, 116, 3) + lluvia(46, 290, 360, 5) + lluvia(24, 110, 296, 7).replace('opacity=".55"', 'opacity=".35" clip-path="url(#' + h.id + '-sobre)"') +
        '<clipPath id="' + h.id + '-sobre"><rect x="0" y="0" width="400" height="150"/></clipPath>' +
        '<path d="M40 430 H360 V500 H40Z" fill="#3E6B34"/><path d="M110 430 H290 V500 H110Z" fill="#5E8A3A"/>' +
        '<g class="e-flota-lento">' +
          '<path d="M86 250 C108 200 150 160 190 150 C220 145 252 164 272 188 C292 210 306 234 314 250 C282 266 118 266 86 250Z" fill="#5A6A3A"/>' +
          '<path d="M86 250 C130 280 270 280 314 250 C290 262 120 262 86 250Z" fill="#3A3A2A"/>' + arboles +
          '<path d="M86 250 C130 280 270 280 314 250" fill="none" stroke="#2A2A1E" stroke-width="3"/>' +
        '</g>' +
        '<line x1="200" y1="270" x2="200" y2="380" stroke="#FFE29A" stroke-width="4" class="e-pulso-suave"/>' +
        '<circle cx="200" cy="380" r="26" fill="' + h.u('glow') + '" class="e-pulso"/>' +
        '<g transform="translate(200 382) rotate(10)"><path d="M0 0 C10 -10 12 -30 0 -42 C-12 -30 -10 -10 0 0Z" fill="#2E7D6B"/><ellipse cx="0" cy="-30" rx="6" ry="8" fill="#E9B949"/><ellipse cx="0" cy="-29" rx="3.4" ry="4.6" fill="#1A3A8A"/></g>' +
        vaca(116, 440, 0.62, '#F3EBDD') + vaca(286, 446, 0.55, '#C9B8A0', true) +
        '<path d="M232 440 V418 L250 404 L268 418 V440Z" fill="#7A4A2A"/><path d="M226 420 L250 400 L274 420" stroke="#B8862E" stroke-width="4" fill="none"/>'
    };
  };

  E.tulsi = function (v, h) {
    var a = azar(131), hojas = '';
    for (var i = 0; i < 110; i++) {
      var t = a() * Math.PI, rr = Math.sqrt(a());
      hojas += hoja(r2(200 + Math.cos(t) * rr * 58), r2(354 - Math.sin(t) * rr * 96), r2(a() * 360), r2(12 + a() * 9), ['#2E5A2A', '#4E8A3A', '#3E6B34', '#6E9A4A'][i % 4]);
    }
    return {
      cielo: CIELOS.atardecer,
      arte: '<path d="M40 440 H360 V500 H40Z" fill="#9A4A2A"/><g stroke="#7A3A22" stroke-width="1.4"><path d="M40 460 H360 M40 480 H360 M100 440 V500 M160 440 V500 M240 440 V500 M300 440 V500"/></g>' +
        cana(90, 470, 196, 150) + cana(310, 470, 204, 150) + cana(124, 470, 198, 180, '#7E9A3A') + cana(276, 470, 202, 180, '#7E9A3A') +
        '<path d="M140 230 Q200 262 260 230" fill="none" stroke="#F29B2B" stroke-width="7" stroke-dasharray="1 8" stroke-linecap="round"/>' +
        '<path d="M140 400 H260 V448 H140Z" fill="#F3EBDD"/><path d="M140 400 H260 V408 H140Z M140 440 H260 V448 H140Z" fill="#C8323C"/>' +
        '<path d="M184 448 V426 C184 416 216 416 216 426 V448Z" fill="#2A0912"/>' + diya(200, 442, 0.9, 0) +
        '<g fill="#B8862E"><circle cx="160" cy="424" r="5"/><circle cx="240" cy="424" r="5"/></g>' +
        '<path d="M152 360 H248 V400 H152Z" fill="#E8DCC4"/><path d="M146 356 H254 V364 H146Z" fill="#C8323C"/>' +
        '<g class="e-mece-lento">' + hojas + '</g>' +
        '<path d="M184 262 C194 252 206 252 216 262 L210 280 H190Z" fill="#C8323C"/><path d="M184 262 C194 252 206 252 216 262" stroke="#F2CF6A" stroke-width="2" fill="none"/>' +
        '<path d="M156 300 Q200 326 244 300" fill="none" stroke="#FFFDF5" stroke-width="5" stroke-dasharray="1 7" stroke-linecap="round"/>' +
        hileraDiyas(60, 120, 470, 3, 0.9) + hileraDiyas(280, 340, 470, 3, 0.9)
    };
  };

  E.devdeepawali = function (v, h) {
    var escalones = '', a = azar(141);
    for (var f = 0; f < 5; f++) {
      var y = 346 + f * 15;
      escalones += '<rect x="40" y="' + y + '" width="320" height="15" fill="' + (f % 2 ? '#2A1424' : '#331A2C') + '"/>';
      for (var x = 46; x < 356; x += 9 + a() * 3) escalones += '<circle class="e-titila" style="--d:' + r2(a() * 3) + 's" cx="' + r2(x) + '" cy="' + (y + 4) + '" r="1.8" fill="#FFD983"/>';
    }
    var reflejos = '';
    for (var k = 0; k < 24; k++) {
      var rx = r2(50 + a() * 300);
      reflejos += '<rect class="e-titila" style="--d:' + r2(a() * 3) + 's" x="' + rx + '" y="' + r2(428 + a() * 50) + '" width="2" height="' + r2(6 + a() * 10) + '" fill="#FFD983" opacity=".6"/>';
    }
    return {
      cielo: CIELOS.nocheAzul,
      arte: estrellas(40, 50, 220, 99) + lunaLlena(h, 200, 136, 46) +
        templo(70, 346, 70, 30, '#120C22') + templo(124, 346, 96, 40, '#120C22') + templo(186, 346, 64, 30, '#120C22') + templo(246, 346, 110, 44, '#120C22') + templo(312, 346, 80, 36, '#120C22') +
        '<g fill="#FFD983"><circle cx="124" cy="300" r="2"/><circle cx="246" cy="290" r="2"/><circle cx="312" cy="310" r="2"/></g>' +
        escalones + '<rect y="421" width="400" height="80" fill="' + h.u('agua') + '"/>' + reflejos +
        '<path d="M80 470 C100 480 150 480 170 470 L162 462 H88Z" fill="#1A0C14"/>' + diya(110, 460, 0.8, 0) + diya(140, 460, 0.8, 0.4) +
        diya(240, 450, 0.8, 0.2) + diya(290, 476, 0.8, 0.6) + diya(330, 446, 0.7, 0.9)
    };
  };

  E.bhairava = function (v, h) {
    var marcas = '';
    for (var i = 0; i < 12; i++) {
      var t = (Math.PI * 2 * i) / 12;
      marcas += '<line x1="' + r2(200 + Math.cos(t) * 104) + '" y1="' + r2(260 + Math.sin(t) * 104) + '" x2="' + r2(200 + Math.cos(t) * 118) + '" y2="' + r2(260 + Math.sin(t) * 118) + '"/>';
    }
    return {
      cielo: [[0, '#05040E'], [0.5, '#14102A'], [1, '#2A1530']],
      arte: estrellas(46, 50, 300, 111) + lunaCreciente(200, 70, 14, '#F8EFD4') +
        '<g class="e-gira-inverso" style="transform-origin:200px 260px" stroke="#B89B4C" stroke-width="2.4" opacity=".55">' +
          '<circle cx="200" cy="260" r="120" fill="none"/><circle cx="200" cy="260" r="100" fill="none" stroke-dasharray="2 6"/>' + marcas + '</g>' +
        '<line x1="200" y1="110" x2="200" y2="460" stroke="#D8D2C4" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M170 132 C170 164 184 180 200 180 C216 180 230 164 230 132" fill="none" stroke="#D8D2C4" stroke-width="5"/>' +
        '<path d="M200 88 L192 112 H208Z M170 132 l-5 -20 l10 9z M230 132 l5 -20 l-10 9z" fill="#D8D2C4"/>' +
        '<path d="M184 208 L216 208 L204 226 L216 244 L184 244 L196 226Z" fill="#7B1B2D"/><path d="M184 208 H216 M184 244 H216" stroke="#D8C27E" stroke-width="2"/>' +
        '<g class="e-oscila" style="transform-origin:200px 226px"><path d="M200 226 C222 232 230 250 222 266" stroke="#F2A33A" stroke-width="2.4" fill="none"/><circle cx="222" cy="268" r="3.4" fill="#D8C27E"/></g>' +
        '<path d="M40 460 H360 V500 H40Z" fill="#0E0A14"/>' +
        templo(306, 460, 90, 40, '#1A1424') + templo(350, 460, 60, 24, '#1A1424') +
        perro(84, 462, 1.25, '#0A0608') + '<circle cx="122" cy="406" r="1.6" fill="#F6D88E" class="e-titila"/>' +
        diya(150, 470, 0.9, 0)
    };
  };

  E.boda = function (v, h) {
    var guirnalda = function (cx, cy, color) {
      var out = '';
      for (var i = 0; i < 22; i++) {
        var t = (Math.PI * 2 * i) / 22;
        out += '<circle cx="' + r2(cx + Math.cos(t) * 34) + '" cy="' + r2(cy + Math.sin(t) * 46) + '" r="5" fill="' + (i % 3 === 0 ? '#FFFDF5' : color) + '"/>';
      }
      return out;
    };
    var colgantes = '';
    for (var k = 0; k < 9; k++) {
      var x = 96 + k * 26;
      for (var j = 0; j < 5; j++) colgantes += cempasuchil(x, 120 + j * 11, 4.2, j % 2 ? '#F2B33D' : '#EE8A22');
    }
    return {
      cielo: [[0, '#5A0E1E'], [0.5, '#A8323A'], [1, '#F0A24A']],
      arte: '<path d="M70 110 C130 90 270 90 330 110 V120 H70Z" fill="#B8245A"/><path d="M70 120 Q100 140 130 120 Q160 140 190 120 Q220 140 250 120 Q280 140 310 120 Q320 130 330 120" fill="#B8245A" stroke="#D9A62E" stroke-width="2"/>' +
        '<g class="e-mece-lento">' + colgantes + '</g>' +
        '<g fill="#C8323C"><rect x="70" y="110" width="12" height="350"/><rect x="318" y="110" width="12" height="350"/></g>' +
        '<g fill="#D9A62E"><rect x="68" y="180" width="16" height="6"/><rect x="68" y="280" width="16" height="6"/><rect x="68" y="380" width="16" height="6"/><rect x="316" y="180" width="16" height="6"/><rect x="316" y="280" width="16" height="6"/><rect x="316" y="380" width="16" height="6"/></g>' +
        '<g class="e-flota-lento">' + guirnalda(178, 262, '#C8323C') + guirnalda(222, 262, '#F29B2B') + '</g>' +
        '<path d="M40 460 H360 V500 H40Z" fill="#5A1A1A"/>' +
        '<path d="M150 460 V430 H250 V460Z" fill="#B4552F"/><path d="M162 430 V412 H238 V430Z" fill="#C86A3A"/>' +
        '<g class="e-fuego" style="transform-origin:200px 412px"><path d="M174 412 C170 390 186 380 184 362 C198 374 202 350 206 336 C214 356 222 370 228 364 C230 384 232 398 226 412Z" fill="#F2833A"/></g>' +
        '<g class="e-fuego" style="--d:.3s;transform-origin:200px 412px"><path d="M186 412 C184 396 194 390 194 378 C204 386 206 372 210 364 C214 378 220 388 216 412Z" fill="#FFD36A"/></g>' +
        chispas(12, 200, 380, 40, 4) +
        '<path d="M70 486 C90 470 120 466 150 470" stroke="#6A3418" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M250 474 C280 466 310 470 330 486" stroke="#6A3418" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        petalosCayendo(14, ['#C8323C', '#F29B2B', '#FFFDF5'], 10)
    };
  };

  E.gita = function (v, h) {
    var flechas = '';
    [[90, 474, -24], [118, 480, -14], [292, 476, 18], [318, 470, 28], [338, 484, 12]].forEach(function (f) {
      flechas += '<g transform="translate(' + f[0] + ' ' + f[1] + ') rotate(' + f[2] + ')"><line x1="0" y1="0" x2="0" y2="-46" stroke="#3A1A12" stroke-width="2"/><path d="M0 -46 l-4 -8 M0 -46 l4 -8 M0 -40 l-4 -8 M0 -40 l4 -8" stroke="#3A1A12" stroke-width="1.6"/></g>';
    });
    var rueda = '';
    for (var i = 0; i < 10; i++) {
      var t = (Math.PI * 2 * i) / 10;
      rueda += '<line x1="78" y1="420" x2="' + r2(78 + Math.cos(t) * 56) + '" y2="' + r2(420 + Math.sin(t) * 56) + '"/>';
    }
    return {
      cielo: [[0, '#2A1A3A'], [0.4, '#8E3A4A'], [0.7, '#E58A4A'], [1, '#F8D08A']],
      arte: sol(h, 200, 420, 60, '#FFE29A') +
        '<path d="M40 440 C120 430 280 430 360 440 V500 H40Z" fill="#5A2A22"/>' +
        '<g stroke="#3A1A12" stroke-width="4"><circle cx="78" cy="420" r="58" fill="none" stroke-width="8"/>' + rueda + '</g>' +
        '<line x1="120" y1="420" x2="120" y2="120" stroke="#3A1A12" stroke-width="4"/>' +
        '<path class="e-bandera" style="transform-origin:120px 124px" d="M120 124 L172 134 L120 152Z" fill="#F2A33A"/><circle cx="136" cy="137" r="5" fill="#C8323C"/>' +
        flechas +
        '<circle class="e-pulso" cx="216" cy="240" r="110" fill="' + h.u('glow') + '"/>' +
        '<g class="e-flota">' + concha(216, 236, 0.95) + '</g>' +
        libroAbierto(222, 392, 0.8, 'गीता')
    };
  };

  E.datta = function (v, h) {
    var a = azar(151), higos = '';
    for (var i = 0; i < 18; i++) higos += '<circle cx="' + r2(250 + a() * 100) + '" cy="' + r2(150 + a() * 110) + '" r="3.2" fill="#C8483A"/>';
    return {
      cielo: [[0, '#2A3A3A'], [0.5, '#7A8A6A'], [1, '#E8D29A']],
      arte: sol(h, 120, 250, 30, '#FFF0C0') +
        '<path d="M40 430 C120 420 280 420 360 430 V500 H40Z" fill="#5E7A3A"/>' +
        '<path d="M290 440 C296 380 290 320 298 250 H316 C324 320 318 380 326 440Z" fill="#4A3426"/>' +
        nubes([[300, 190, 70], [340, 230, 50], [262, 230, 46]], '#3E6B34') + higos +
        '<g transform="translate(200 410)"><path d="M-22 22 H22 L14 10 H-14Z" fill="#B8862E"/><rect x="-4" y="-40" width="8" height="52" fill="#C9902A"/>' +
        '<path d="M-30 -42 Q0 -26 30 -42Z" fill="#D9A62E"/><circle class="e-pulso" cy="-58" r="40" fill="' + h.u('glow') + '"/>' +
        diya(-16, -44, 0.8, 0) + diya(0, -48, 0.9, 0.3) + diya(16, -44, 0.8, 0.6) + '</g>' +
        vaca(70, 456, 0.75, '#F3EBDD') +
        perro(150, 476, 0.55, '#3A2A22') + perro(232, 478, 0.5, '#5A4A3A', true) + perro(258, 470, 0.45, '#2A1E1A') + perro(340, 484, 0.55, '#6A5040', true)
    };
  };

  /* ---------------- Marco con arco polilobulado ---------------- */
  function marco(e, id, titulo) {
    var vano = U.arte.arcoPolilobulado(40, 360, 240, 500, 40, 7);
    var moldura = U.arte.arcoApuntado(26, 374, 240, 500, 44);
    var paradas = e.cielo.map(function (p) { return '<stop offset="' + p[0] + '" stop-color="' + p[1] + '"/>'; }).join('');
    var arte = e.arte.replace(/url\(#__halo\)/g, 'url(#' + id + '-halo)');
    return '<svg class="escena-fest" viewBox="0 0 400 500" role="img" aria-label="' + titulo + '">' +
      '<defs>' +
        '<linearGradient id="' + id + '-cielo" x1="0" y1="0" x2="' + (e.horizontal ? 1 : 0) + '" y2="' + (e.horizontal ? 0 : 1) + '">' + paradas + '</linearGradient>' +
        '<radialGradient id="' + id + '-glow"><stop offset="0" stop-color="#FFF0C2" stop-opacity=".9"/><stop offset=".4" stop-color="#F3C25F" stop-opacity=".45"/><stop offset="1" stop-color="#E9B95E" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="' + id + '-luz"><stop offset="0" stop-color="#FFF8E0" stop-opacity=".75"/><stop offset=".5" stop-color="#F6EBC8" stop-opacity=".18"/><stop offset="1" stop-color="#F6EBC8" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="' + id + '-halo"><stop offset="0" stop-color="#FFD983" stop-opacity=".9"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="' + id + '-fuego"><stop offset="0" stop-color="#FF9A3A" stop-opacity=".75"/><stop offset=".6" stop-color="#C8323C" stop-opacity=".25"/><stop offset="1" stop-color="#C8323C" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="' + id + '-oro" cx=".38" cy=".35"><stop offset="0" stop-color="#FFF0B0"/><stop offset=".45" stop-color="#E2B242"/><stop offset="1" stop-color="#9A6A1E"/></radialGradient>' +
        '<linearGradient id="' + id + '-agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A1A3A"/><stop offset="1" stop-color="#12060E"/></linearGradient>' +
        '<linearGradient id="' + id + '-leche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".7"/><stop offset="1" stop-color="#A8C8E0" stop-opacity=".6"/></linearGradient>' +
        '<linearGradient id="' + id + '-rayo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFF0C2" stop-opacity=".7"/><stop offset="1" stop-color="#FFF0C2" stop-opacity="0"/></linearGradient>' +
        '<filter id="' + id + '-desenfoque" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>' +
        '<filter id="' + id + '-brillo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>' +
        '<pattern id="' + id + '-jali" width="22" height="22" patternUnits="userSpaceOnUse"><g fill="none" stroke="#B89B4C" stroke-width=".8"><circle cx="0" cy="0" r="11"/><circle cx="22" cy="0" r="11"/><circle cx="0" cy="22" r="11"/><circle cx="22" cy="22" r="11"/><circle cx="11" cy="11" r="11"/></g></pattern>' +
        '<clipPath id="' + id + '-vano"><path d="' + vano + '"/></clipPath>' +
      '</defs>' +
      '<rect width="400" height="500" fill="#2A0B14"/><rect width="400" height="500" fill="url(#' + id + '-jali)" opacity=".42"/>' +
      '<rect x="7" y="7" width="386" height="486" fill="none" stroke="#B89B4C" stroke-width="1.4"/>' +
      '<g clip-path="url(#' + id + '-vano)"><rect width="400" height="500" fill="url(#' + id + '-cielo)"/>' + arte + '</g>' +
      '<path d="' + moldura + '" fill="none" stroke="#B89B4C" stroke-width="1.2" opacity=".8"/>' +
      '<path d="' + vano + '" fill="none" stroke="#D8C27E" stroke-width="2.6"/>' +
      '<g transform="translate(200 24)" fill="#D8C27E"><circle r="4"/><path d="M0 -14 C4 -9 4 -5 0 -1 C-4 -5 -4 -9 0 -14Z"/></g>' +
    '</svg>';
  }

  U.escena = function (nombre, variante, titulo) {
    var id = 'esc' + (++contador);
    var h = { id: id, u: function (n) { return 'url(#' + id + '-' + n + ')'; } };
    var fn = E[nombre] || E.diwali;
    return marco(fn(variante || '', h), id, titulo || 'Ilustración de la festividad');
  };

  U.ESCENAS_DISPONIBLES = Object.keys(E);
})(window.Utsava = window.Utsava || {});
