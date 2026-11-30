/* ==========================================================================
   Utsava · Iconografía
   Iconos de línea (24×24) dibujados a mano para cada festividad.
   Uso: Utsava.icono('diya', 'clase-extra')
   ========================================================================== */
(function (U) {
  'use strict';

  var ICONOS = {
    diya:      '<path d="M3 13.5h18c-1 4-4.6 6-9 6s-8-2-9-6z"/><path d="M12 3.5c2 2.4 2.6 4.4 0 7-2.6-2.6-2-4.6 0-7z"/><path d="M8.5 21.5h7"/>',
    cometa:    '<path d="M12 2.5l6 7.5-6 7.5-6-7.5z"/><path d="M12 2.5v15M6 10h12"/><path d="M12 17.5c-1.2 1.2 1.2 1.8 0 3.2"/><path d="M10.5 21.5l1.5-.8 1.5.8"/>',
    olla:      '<path d="M6 11.5h12c0 5-2.6 9-6 9s-6-4-6-9z"/><path d="M4.5 11.5h15"/><path d="M9 8.5c0-1.6 1.6-1.6 1.6-3.3M13.4 8.5c0-1.6 1.6-1.6 1.6-3.3"/>',
    trishula:  '<path d="M12 5v16.5"/><path d="M6 4.5c0 4.2 2.2 6.5 6 6.5s6-2.3 6-6.5"/><path d="M12 2l-1.6 3.2h3.2z"/><path d="M6 4.5L5 2.5M18 4.5l1-2"/><path d="M10 15.5h4"/>',
    colores:   '<circle cx="8.5" cy="9" r="4.2"/><circle cx="15.5" cy="9" r="4.2"/><circle cx="12" cy="15" r="4.2"/><path d="M3.5 20.5l1.2-1.2M20.5 20.5l-1.2-1.2M12 22.5v-1.2"/>',
    fuego:     '<path d="M12 2.5c3 4 6 6.2 6 10.2a6 6 0 0 1-12 0c0-2.6 1.5-4.2 3-5.2 0 2.1 1 3.2 2 3.2 0-3-1-5.2 1-8.2z"/><path d="M8 21.5h8"/>',
    kalasha:   '<path d="M8 10.5h8l1 2c1 3.2-1 7.5-5 7.5s-6-4.3-5-7.5z"/><path d="M9 10.5V8.5h6v2"/><circle cx="12" cy="5.4" r="2.2"/><path d="M9.6 7.8L6 5.8M14.4 7.8L18 5.8"/>',
    arco:      '<path d="M6.5 3c6 3 6 15 0 18"/><path d="M6.5 3v18"/><path d="M3.5 12h17M17.5 9l3 3-3 3"/>',
    gada:      '<circle cx="15" cy="9" r="5"/><path d="M11.5 12.5L4 20"/><path d="M15 4V2.5M20 9h1.5M15 14v1"/><path d="M3 21l1.6-1.6"/>',
    sol:       '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    luna:      '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    loto:      '<path d="M12 19.5c-3-2-4.2-6.5 0-12.5 4.2 6 3 10.5 0 12.5z"/><path d="M12 19.5c-4 0-8-3-9-8 4 0 7 2.2 9 8z"/><path d="M12 19.5c4 0 8-3 9-8-4 0-7 2.2-9 8z"/><path d="M5 21.5h14"/>',
    flauta:    '<path d="M3.5 19.5l13-10.5" stroke-width="2.2"/><circle cx="8.6" cy="15.4" r=".5"/><circle cx="11" cy="13.5" r=".5"/><circle cx="13.4" cy="11.5" r=".5"/><path d="M18.4 2.6c2.6.6 3.6 3.2 2 5.2s-4.2 1.4-4.6-.6.6-5 2.6-4.6z"/><circle cx="18.6" cy="5.4" r="1"/>',
    rakhi:     '<path d="M2 13c3-2 4 2 7 0M15 13c3-2 4 2 7 0"/><circle cx="12" cy="12.5" r="3"/><circle cx="12" cy="12.5" r=".8"/><path d="M12 7.5v2M12 15.5v2M7 12.5h2M15 12.5h2"/>',
    rueda:     '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M12 14v7M3 12h7M14 12h7M5.6 5.6l5 5M13.4 13.4l5 5M5.6 18.4l5-5M13.4 10.6l5-5"/>',
    modak:     '<path d="M12 2.5c-1 3-6.5 7-6.5 12a6.5 4.5 0 0 0 13 0c0-5-5.5-9-6.5-12z"/><path d="M12 2.5c-.8 5-1.5 10-1.6 16M12 2.5c.8 5 1.5 10 1.6 16M12 2.5c-2 5-4.2 8-5.6 12.5M12 2.5c2 5 4.2 8 5.6 12.5"/>',
    flor:      '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="9"/><path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M5.6 5.6l2.5 2.5M15.9 15.9l2.5 2.5M5.6 18.4l2.5-2.5M15.9 8.1l2.5-2.5"/>',
    libro:     '<path d="M12 6c-2-1.5-5-2-8.5-1.5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>',
    olas:      '<path d="M2 8c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5 0"/><path d="M2 13c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5 0"/><path d="M2 18c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5 0"/>',
    serpiente: '<path d="M4 20.5c4 0 4.5-4 8.5-4s4.5-4 .5-5-4.2-4-.2-5.2 4.6-.3 5.4-2.3"/><circle cx="19" cy="3.6" r="1.4"/>',
    arbol:     '<path d="M12 21.5v-8.5"/><path d="M12 13c-4 0-7-2.2-7-5.2S8 2.5 12 2.5s7 2.3 7 5.3-3 5.2-7 5.2z"/><path d="M9 13l-1.8 8.5M15 13l1.8 8.5"/>',
    gota:      '<path d="M12 2.5c3 4.5 6 7.6 6 11.2a6 6 0 0 1-12 0c0-3.6 3-6.7 6-11.2z"/><path d="M9.2 14.5a3 3 0 0 0 2.8 2.8"/>',
    monedas:   '<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/><path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
    dandiya:   '<path d="M5 21L15 4.5M19 21L9 4.5"/><circle cx="15.4" cy="3.8" r="1.2"/><circle cx="8.6" cy="3.8" r="1.2"/><path d="M7.6 16.5l1.6 1M16.4 16.5l-1.6 1"/>',
    planta:    '<path d="M12 20V9"/><path d="M12 13.5c-3 0-5-2-5-5 3 0 5 2 5 5zM12 11c3 0 5-2 5-5-3 0-5 2-5 5z"/><path d="M7.5 21.5h9l-1.2-3.5H8.7z"/>',
    monte:     '<path d="M2 20.5l7-11 4 6 3-4 6 9z"/><path d="M9 9.5V3.5M6.5 3.5h5"/>',
    anillos:   '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10 6.5l2-3 2 3"/>',
    dulce:     '<circle cx="8" cy="15.5" r="3.6"/><circle cx="16" cy="15.5" r="3.6"/><circle cx="12" cy="9" r="3.6"/><path d="M3 20.5h18"/><path d="M10.6 7.6l.8.8M6.6 14.1l.8.8M14.6 14.1l.8.8"/>',
    manos:     '<path d="M11.4 21V9.5C11.4 7 10.6 4.6 9.4 3c-1.3 1.6-2.2 4-2.4 6.5l-.6 5.2L3.5 18v3"/><path d="M12.6 21V9.5c0-2.5.8-4.9 2-6.5 1.3 1.6 2.2 4 2.4 6.5l.6 5.2 2.9 3.3v3"/>',
    musica:    '<path d="M9 18V5.5l11-2.5v13"/><path d="M9 9.5l11-2.5"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    campana:   '<path d="M6 17v-5.5a6 6 0 0 1 12 0V17l1.6 2H4.4z"/><path d="M10 21.5a2 2 0 0 0 4 0"/><path d="M12 3v2.5"/>',
    om:        '<text x="12" y="18" text-anchor="middle" font-size="17" fill="currentColor" stroke="none" font-family="Tiro Devanagari Hindi, serif">ॐ</text>'
  };

  U.icono = function (nombre, clase) {
    var cuerpo = ICONOS[nombre] || ICONOS.om;
    return '<svg class="icon ' + (clase || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + cuerpo + '</svg>';
  };
})(window.Utsava = window.Utsava || {});
