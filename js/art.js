/* ==========================================================================
   Utsava · Arte generativo en SVG
   Mandalas, arcos polilobulados (mughal) y la escena de portada se dibujan
   con código: se ven nítidos a cualquier tamaño y funcionan sin internet.
   ========================================================================== */
(function (U) {
  'use strict';

  var arte = U.arte = {};
  var r2 = function (n) { return Math.round(n * 100) / 100; };

  /* Pétalo apuntando hacia arriba, entre los radios r1 y r2. */
  function petalo(r1, r2v, w) {
    var h = r2v - r1;
    return 'M0 ' + r2(-r1) +
      ' C' + r2(w) + ' ' + r2(-(r1 + h * 0.35)) + ' ' + r2(w * 0.55) + ' ' + r2(-(r2v - h * 0.12)) + ' 0 ' + r2(-r2v) +
      ' C' + r2(-w * 0.55) + ' ' + r2(-(r2v - h * 0.12)) + ' ' + r2(-w) + ' ' + r2(-(r1 + h * 0.35)) + ' 0 ' + r2(-r1) + 'Z';
  }

  function anilloDePetalos(n, r1, r2v, w, desfase) {
    var d = petalo(r1, r2v, w), out = '';
    for (var i = 0; i < n; i++) {
      out += '<path d="' + d + '" transform="rotate(' + r2((360 / n) * i + (desfase || 0)) + ')"/>';
    }
    return out;
  }

  function anilloDePuntos(n, r, radio) {
    var out = '';
    for (var i = 0; i < n; i++) {
      var a = (Math.PI * 2 * i) / n;
      out += '<circle cx="' + r2(Math.cos(a) * r) + '" cy="' + r2(Math.sin(a) * r) + '" r="' + radio + '"/>';
    }
    return out;
  }

  /* Mandala de lotos concéntricos (centrado en 0,0, radio ≈ 290). */
  arte.mandalaGrupo = function () {
    return '' +
      '<g fill="none" stroke="currentColor" stroke-width="1">' +
        anilloDePetalos(8, 18, 72, 24) +
        anilloDePetalos(8, 30, 66, 12, 22.5) +
        '<circle r="76"/>' +
        anilloDePetalos(16, 78, 126, 17) +
        anilloDePetalos(16, 86, 118, 7, 11.25) +
        '<circle r="130"/><circle r="136"/>' +
        anilloDePetalos(24, 138, 182, 13) +
        '<circle r="186"/>' +
        anilloDePetalos(36, 188, 226, 9, 5) +
        '<circle r="230"/><circle r="236"/>' +
        anilloDePetalos(48, 238, 266, 6) +
        '<circle r="270"/>' +
        anilloDePetalos(72, 272, 290, 3.4, 2.5) +
      '</g>' +
      '<g fill="currentColor">' + anilloDePuntos(24, 133, 1.6) + anilloDePuntos(48, 233, 1.2) + '<circle r="6"/></g>';
  };

  arte.mandala = function (clase) {
    return '<svg class="' + (clase || '') + '" viewBox="-300 -300 600 600" aria-hidden="true">' + arte.mandalaGrupo() + '</svg>';
  };

  /* Arco apuntado simple. */
  arte.arcoApuntado = function (L, R, ys, yb, k) {
    var half = (R - L) / 2, mid = L + half, r = half + k;
    var apex = ys - Math.sqrt(r * r - k * k);
    return 'M' + L + ' ' + yb + ' L' + L + ' ' + ys +
      ' A' + r + ' ' + r + ' 0 0 1 ' + mid + ' ' + r2(apex) +
      ' A' + r + ' ' + r + ' 0 0 1 ' + R + ' ' + ys + ' L' + R + ' ' + yb + 'Z';
  };

  /* Arco polilobulado: el contorno apuntado se festonea con n lóbulos por lado. */
  arte.arcoPolilobulado = function (L, R, ys, yb, k, n) {
    var half = (R - L) / 2, mid = L + half, r = half + k, cx = L + r;
    var thA = Math.acos((mid - cx) / r), pts = [], i;
    for (i = 0; i <= n; i++) {
      var th = Math.PI - (Math.PI - thA) * (i / n);
      pts.push([cx + r * Math.cos(th), ys - r * Math.sin(th)]);
    }
    var der = pts.slice(0, -1).reverse().map(function (p) { return [2 * mid - p[0], p[1]]; });
    var todos = pts.concat(der);
    var d = 'M' + L + ' ' + yb + ' L' + L + ' ' + ys;
    for (i = 1; i < todos.length; i++) {
      var a = todos[i - 1], b = todos[i];
      var rr = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.6;
      d += ' A' + r2(rr) + ' ' + r2(rr) + ' 0 0 1 ' + r2(b[0]) + ' ' + r2(b[1]);
    }
    return d + ' L' + R + ' ' + yb + 'Z';
  };

  /* Pequeña roseta para las enjutas del arco. */
  function roseta(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="none" stroke="currentColor" stroke-width="1.6">' +
      anilloDePetalos(8, 6, 30, 10) + '<circle r="34"/><circle r="5" fill="currentColor"/></g>';
  }

  /* ------------------------------------------------------------------------
     Escena de portada: ventana con arco polilobulado al atardecer sobre un río
     sagrado, con templos hindúes en silueta y diyas flotando (como en Dev Deepawali).
     ------------------------------------------------------------------------ */
  arte.escenaPortada = function () {
    var vano = arte.arcoPolilobulado(40, 360, 250, 520, 40, 7);
    var moldura = arte.arcoApuntado(26, 374, 250, 520, 44);

    var estrellas = '';
    var semilla = 7;
    function azar() { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; }
    for (var i = 0; i < 38; i++) {
      estrellas += '<circle class="estrella" style="--d:' + r2(azar() * 4) + 's" cx="' + r2(60 + azar() * 280) +
        '" cy="' + r2(60 + azar() * 160) + '" r="' + r2(0.5 + azar() * 1.1) + '"/>';
    }

    var diyas = [[72, 468], [134, 490], [200, 460], [264, 494], [330, 472], [168, 510], [302, 510], [100, 506], [236, 476]];
    var diyasSvg = diyas.map(function (p, i) {
      return '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><g class="diya-flotante" style="--d:' + r2(i * 0.37) + 's">' +
        '<circle class="diya-halo" r="11" fill="url(#halo)"/>' +
        '<path d="M-7 0 Q0 7 7 0Z" fill="#C9883A"/>' +
        '<path class="diya-llama" d="M0 -8 C2.4 -4.6 2.2 -2 0 -0.4 C-2.2 -2 -2.4 -4.6 0 -8Z" fill="#FFD983"/>' +
        '</g></g>';
    }).join('');

    var reflejos = '';
    [[446, 70], [456, 54], [466, 40], [478, 28], [490, 18], [502, 10]].forEach(function (l, i) {
      reflejos += '<rect class="reflejo" style="--d:' + i * 0.5 + 's" x="' + (200 - l[1]) + '" y="' + l[0] + '" width="' + l[1] * 2 + '" height="2" rx="1"/>';
    });

    return '' +
    '<svg class="escena" viewBox="0 0 400 520" role="img" aria-label="Ventana con arco polilobulado al atardecer: templos hindúes y diyas flotando en el río">' +
      '<defs>' +
        '<linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#1E0710"/><stop offset=".32" stop-color="#5E1426"/>' +
          '<stop offset=".58" stop-color="#B8245A"/><stop offset=".76" stop-color="#C8705F"/><stop offset=".86" stop-color="#E2B66A"/>' +
        '</linearGradient>' +
        '<radialGradient id="sol"><stop offset="0" stop-color="#FFF0C2"/><stop offset=".35" stop-color="#F3D27F" stop-opacity=".95"/><stop offset="1" stop-color="#E9B95E" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="halo"><stop offset="0" stop-color="#FFD983" stop-opacity=".9"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A1222"/><stop offset="1" stop-color="#14060A"/></linearGradient>' +
        '<pattern id="jali" width="22" height="22" patternUnits="userSpaceOnUse">' +
          '<g fill="none" stroke="#B89B4C" stroke-width=".8"><circle cx="0" cy="0" r="11"/><circle cx="22" cy="0" r="11"/><circle cx="0" cy="22" r="11"/><circle cx="22" cy="22" r="11"/><circle cx="11" cy="11" r="11"/></g>' +
        '</pattern>' +
        '<clipPath id="vano"><path d="' + vano + '"/></clipPath>' +
      '</defs>' +

      /* Muro con celosía (jali) */
      '<rect width="400" height="520" fill="#2A0B14"/>' +
      '<rect width="400" height="520" fill="url(#jali)" opacity=".42"/>' +
      '<g color="#B89B4C" opacity=".85">' + roseta(46, 46, 0.62) + roseta(354, 46, 0.62) + '</g>' +
      '<rect x="7" y="7" width="386" height="506" fill="none" stroke="#B89B4C" stroke-width="1.4"/>' +
      '<rect x="13" y="13" width="374" height="494" fill="none" stroke="#B89B4C" stroke-width=".6" opacity=".7"/>' +

      /* Vano del arco */
      '<g clip-path="url(#vano)">' +
        '<rect width="400" height="520" fill="url(#cielo)"/>' +
        '<g fill="#F7E7C2">' + estrellas + '</g>' +
        '<circle cx="200" cy="396" r="120" fill="url(#sol)" class="sol-halo"/>' +
        '<circle cx="200" cy="396" r="48" fill="#F6D88E"/>' +
        '<path d="M96 160q6-6 12 0q6-6 12 0M300 128q5-5 10 0q5-5 10 0M262 176q4-4 8 0q4-4 8 0" fill="none" stroke="#2A0B14" stroke-width="1.6" stroke-linecap="round"/>' +

        /* Siluetas: templos de estilo nagara y deepastambhas (torres de lámparas) */
        '<g fill="#2A0912">' +
          '<path d="M44 434V398C44 378 54 354 70 324C86 354 96 378 96 398V434Z"/><ellipse cx="70" cy="322" rx="7" ry="3"/><path d="M70 319V302L83 307L70 312Z"/>' +
          '<path d="M318 434V404C318 390 326 372 338 350C350 372 358 390 358 404V434Z"/><ellipse cx="338" cy="348" rx="5" ry="2.4"/><path d="M338 346V334"/>' +
          '<rect x="106" y="304" width="9" height="130"/><path d="M103 304L110.5 293L118 304Z"/>' +
          '<rect x="285" y="304" width="9" height="130"/><path d="M282 304L289.5 293L297 304Z"/>' +
          '<path d="M122 434V418H278V434Z"/><path d="M138 418V392H262V418Z"/>' +
          '<path d="M138 392L160 368L182 392Z"/><ellipse cx="160" cy="367" rx="5" ry="2.2"/>' +
          '<path d="M218 392L240 368L262 392Z"/><ellipse cx="240" cy="367" rx="5" ry="2.2"/>' +
          '<path d="M166 418V380C166 368 172 357 179 346C186 357 191 368 191 380V418Z"/>' +
          '<path d="M209 418V380C209 368 214 357 221 346C228 357 234 368 234 380V418Z"/>' +
          '<path d="M176 418V360C176 330 187 300 200 268C213 300 224 330 224 360V418Z"/>' +
          '<ellipse cx="200" cy="266" rx="10" ry="4"/><circle cx="200" cy="258" r="3.4"/>' +
          '<path d="M199.2 256V242h1.6V256Z"/><path d="M200.8 243L215 248L200.8 253Z"/>' +
        '</g>' +
        '<g fill="#FFD983" class="lamparas">' +
          [318, 340, 362, 384, 406].map(function (y, i) {
            return '<circle style="--d:' + i * 0.3 + 's" cx="103.5" cy="' + y + '" r="1.6"/><circle style="--d:' + (i * 0.3 + 0.15) + 's" cx="117.5" cy="' + y + '" r="1.6"/>' +
              '<circle style="--d:' + (i * 0.3 + 0.1) + 's" cx="282.5" cy="' + y + '" r="1.6"/><circle style="--d:' + (i * 0.3 + 0.2) + 's" cx="296.5" cy="' + y + '" r="1.6"/>';
          }).join('') +
        '</g>' +
        '<path d="' + arte.arcoApuntado(190, 210, 402, 418, 3) + '" fill="#E9A65E" opacity=".8"/>' +
        '<path d="' + arte.arcoApuntado(152, 168, 404, 418, 2) + '" fill="#E9A65E" opacity=".45"/>' +
        '<path d="' + arte.arcoApuntado(232, 248, 404, 418, 2) + '" fill="#E9A65E" opacity=".45"/>' +

        /* Río */
        '<rect y="434" width="400" height="90" fill="url(#agua)"/>' +
        '<g fill="#F3D27F" opacity=".55">' + reflejos + '</g>' +
        diyasSvg +
      '</g>' +

      /* Molduras doradas del arco */
      '<path d="' + moldura + '" fill="none" stroke="#B89B4C" stroke-width="1.2" opacity=".8"/>' +
      '<path d="' + vano + '" fill="none" stroke="#D8C27E" stroke-width="2.4"/>' +
      '<g transform="translate(200 30)" fill="#D8C27E"><circle r="4"/><path d="M0 -14 C4 -9 4 -5 0 -1 C-4 -5 -4 -9 0 -14Z"/></g>' +
    '</svg>';
  };

  /* Sector de corona circular (para la rueda de meses). */
  function sector(cx, cy, ri, re, a0, a1) {
    var rad = function (a) { return (a * Math.PI) / 180; };
    var p = function (r, a) { return r2(cx + r * Math.cos(rad(a))) + ' ' + r2(cy + r * Math.sin(rad(a))); };
    var grande = a1 - a0 > 180 ? 1 : 0;
    return 'M' + p(re, a0) + ' A' + re + ' ' + re + ' 0 ' + grande + ' 1 ' + p(re, a1) +
      ' L' + p(ri, a1) + ' A' + ri + ' ' + ri + ' 0 ' + grande + ' 0 ' + p(ri, a0) + 'Z';
  }

  /* Rueda del año lunar: 6 estaciones (ritu) y 12 meses (māsa). */
  arte.ruedaLunar = function (meses, ritus) {
    var c = 260, out = '';
    var coloresRitu = ['#B4675E', '#B8245A', '#6A6F61', '#B89B4C', '#7B1B2D', '#8A5A4E'];
    var punto = function (r, a) { var t = (a * Math.PI) / 180; return [r2(c + r * Math.cos(t)), r2(c + r * Math.sin(t))]; };

    ritus.forEach(function (ritu, j) {
      var a0 = -90 + j * 60, a1 = a0 + 60, medio = a0 + 30;
      /* En la mitad inferior el arco va al revés para que el texto quede derecho. */
      var abajo = Math.sin((medio * Math.PI) / 180) > 0.01;
      var r = abajo ? 233 : 225, ini = punto(r, abajo ? a1 : a0), fin = punto(r, abajo ? a0 : a1);
      var guia = 'M' + ini[0] + ' ' + ini[1] + ' A' + r + ' ' + r + ' 0 0 ' + (abajo ? 0 : 1) + ' ' + fin[0] + ' ' + fin[1];
      out += '<path class="rueda-ritu" d="' + sector(c, c, 206, 252, a0 + 0.4, a1 - 0.4) + '" fill="' + coloresRitu[j] + '"/>' +
        '<path id="ritu-' + j + '" d="' + guia + '" fill="none"/>' +
        '<text class="rueda-ritu-nombre"><textPath href="#ritu-' + j + '" startOffset="50%">' + ritu.nombre +
        '<tspan class="rueda-ritu-sig" dx="6">' + ritu.significado + '</tspan></textPath></text>';
    });

    meses.forEach(function (mes, i) {
      var a0 = -90 + i * 30, a1 = a0 + 30, m = punto(166, a0 + 15);
      out += '<path class="rueda-mes ' + (i % 2 ? 'par' : '') + '" d="' + sector(c, c, 128, 202, a0, a1) + '"/>' +
        '<text x="' + m[0] + '" y="' + (m[1] - 3) + '" class="rueda-deva">' + mes.devanagari + '</text>' +
        '<text x="' + m[0] + '" y="' + (m[1] + 13) + '" class="rueda-translit">' + mes.nombre + '</text>' +
        '<text x="' + m[0] + '" y="' + (m[1] + 24) + '" class="rueda-aprox">' + mes.aprox + '</text>';
    });

    return '<svg class="rueda" viewBox="0 0 520 520" role="img" aria-label="Rueda de los 12 meses lunares y las 6 estaciones del calendario hindú">' +
      out +
      '<g transform="translate(260 260) scale(.42)" class="rueda-mandala">' + arte.mandalaGrupo() + '</g>' +
      '<circle cx="260" cy="260" r="52" class="rueda-centro"/>' +
      '<text x="260" y="262" class="rueda-centro-deva">मास</text>' +
      '<text x="260" y="284" class="rueda-centro-txt">12 meses</text>' +
    '</svg>';
  };
})(window.Utsava = window.Utsava || {});
