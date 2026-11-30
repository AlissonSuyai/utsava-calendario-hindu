/* ==========================================================================
   Utsava · Arranque de la aplicación
   Portada, instructivo ¿Cómo leer?, destacados, créditos y navegación.
   ========================================================================== */
(function (U) {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };
  var reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Portada ---------- */
  function portada() {
    $('#escena').innerHTML = U.arte.escenaPortada();
    $('#mandala-portada').innerHTML = U.arte.mandala('mandala-svg');

    var mayores = U.FESTIVIDADES.filter(function (f) { return f.categoria === 'mayor'; }).length;
    $('#stat-fest').textContent = U.FESTIVIDADES.length;
    $('#stat-mayores').textContent = mayores;
    $('#stat-lunas').textContent = U.LUNAS.length;

    cuentaRegresiva();
    if (!reducirMovimiento) petalos();
  }

  function cuentaRegresiva() {
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    var proxima = U.FESTIVIDADES.find(function (f) { return U.parseFecha(f.fecha) >= hoy; });
    var caja = $('#proxima');
    if (!proxima) {
      caja.innerHTML = '<p class="proxima__titulo">El calendario ' + U.RANGO.toLowerCase() + ' ha concluido</p><p class="proxima__fecha">Gracias por recorrerlo con nosotros.</p>';
      return;
    }
    var dias = Math.round((U.parseFecha(proxima.fecha) - hoy) / 864e5);
    caja.dataset.id = proxima.id;
    caja.innerHTML =
      '<span class="proxima__icono">' + U.icono(proxima.icono) + '</span>' +
      '<span class="proxima__txt">' +
        '<span class="proxima__kicker">' + (dias === 0 ? 'Hoy se celebra' : 'Próxima festividad') + '</span>' +
        '<span class="proxima__titulo">' + proxima.nombre + ' <span lang="hi">' + proxima.devanagari + '</span></span>' +
        '<span class="proxima__fecha">' + U.fechaLarga(proxima.fecha, true) + '</span>' +
      '</span>' +
      (dias > 0 ? '<span class="proxima__dias"><b>' + dias + '</b>' + (dias === 1 ? 'día' : 'días') + '</span>' : '');
    caja.addEventListener('click', function () { U.Calendario.enfocar(proxima.id); });
  }

  function petalos() {
    var capa = $('#petalos'), colores = ['#E8902A', '#F2B33D', '#D8C27E', '#B8245A', '#E36A3A'];
    var html = '';
    for (var i = 0; i < 22; i++) {
      var tam = 7 + Math.random() * 9;
      html += '<span class="petalo" style="' +
        'left:' + (Math.random() * 100).toFixed(1) + '%;' +
        'width:' + tam.toFixed(1) + 'px;height:' + (tam * 0.62).toFixed(1) + 'px;' +
        'background:' + colores[i % colores.length] + ';' +
        'animation-duration:' + (11 + Math.random() * 10).toFixed(1) + 's,' + (2.4 + Math.random() * 2).toFixed(1) + 's;' +
        'animation-delay:-' + (Math.random() * 20).toFixed(1) + 's,0s;' +
        '--deriva:' + (Math.random() * 120 - 60).toFixed(0) + 'px"></span>';
    }
    capa.innerHTML = html;
  }

  /* ---------- Grandes festivales ---------- */
  function destacados() {
    var lista = U.FESTIVIDADES.filter(function (f) { return f.categoria === 'mayor'; });
    $('#destacados-lista').innerHTML = lista.map(function (f, i) {
      var fecha = U.parseFecha(f.fecha);
      return '<li class="destacado reveal" style="--tono: var(--tono-' + (i % 6) + '); --i:' + i + '">' +
        '<button type="button" class="destacado__btn" data-id="' + f.id + '" aria-label="' + f.nombre + ', ' + U.fechaLarga(f.fecha) + '. Ver en el calendario">' +
          '<span class="destacado__arco"><span class="destacado__icono">' + U.icono(f.icono) + '</span></span>' +
          '<span class="destacado__fecha"><b>' + fecha.getDate() + '</b>' + U.MESES[fecha.getMonth()].nombre +
            (fecha.getFullYear() !== U.AÑO ? ' ' + fecha.getFullYear() : '') + '</span>' +
          '<span class="destacado__nombre">' + f.nombre + '</span>' +
          '<span class="destacado__deva" lang="hi">' + f.devanagari + '</span>' +
          (f.deidad ? '<span class="destacado__deidad">' + f.deidad + '</span>' : '') +
        '</button></li>';
    }).join('');

    $('#destacados-lista').addEventListener('click', function (e) {
      var b = e.target.closest('.destacado__btn');
      if (b) U.Calendario.enfocar(b.dataset.id);
    });

    var pista = $('#destacados-lista');
    document.querySelectorAll('[data-desplazar]').forEach(function (b) {
      b.addEventListener('click', function () {
        pista.scrollBy({ left: +b.dataset.desplazar * pista.clientWidth * 0.8, behavior: 'smooth' });
      });
    });
  }

  /* ---------- ¿Cómo leer? (rueda del Panchang) ---------- */
  function comoLeer() {
    $('#rueda').innerHTML = U.arte.ruedaLunar(U.MESES_LUNARES, U.RITUS);
  }

  /* ---------- Créditos de las fotografías ---------- */
  function creditos() {
    var caja = $('#creditos-fotos');
    if (!caja || !U.FOTOS) return;
    var vistos = {}, total = 0;
    var html = U.FESTIVIDADES.map(function (f) {
      var clave = U.FOTOS[f.id] ? f.id : f.base;
      var fotos = U.FOTOS[clave];
      if (!fotos || vistos[clave]) return '';
      vistos[clave] = true;
      total += fotos.length;
      return '<details class="credito"><summary>' + f.nombre + ' <span>' + fotos.length + ' fotos</span></summary><ol>' +
        fotos.map(function (ft) {
          return '<li><span class="credito__pie">' + ft.pie + '</span> · ' + ft.autor + ' · ' +
            '<a href="' + ft.licUrl + '" target="_blank" rel="noopener">' + ft.lic + '</a> · ' +
            '<a href="' + ft.url + '" target="_blank" rel="noopener">Original</a></li>';
        }).join('') + '</ol></details>';
    }).join('');
    caja.innerHTML = html;
    $('#fotos-total').textContent = '(' + total + ')';
  }

  /* ---------- Navegación y apariciones ---------- */
  function navegacion() {
    var nav = $('.nav');
    var alScroll = function () { nav.classList.toggle('nav--solida', window.scrollY > 40); };
    alScroll();
    window.addEventListener('scroll', alScroll, { passive: true });
  }

  function apariciones() {
    var nodos = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || reducirMovimiento) {
      nodos.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    nodos.forEach(function (n) { obs.observe(n); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    portada();
    destacados();
    U.Calendario.iniciar({
      seccion: $('#calendario'),
      grid: $('#meses'),
      filtros: $('#filtros'),
      nav: $('#nav-meses'),
      linea: $('#linea-año'),
      tooltip: $('#tooltip')
    });
    comoLeer();
    creditos();
    navegacion();
    apariciones();
    $('#anio-pie').textContent = '2026 – 2027';
  });
})(window.Utsava = window.Utsava || {});
