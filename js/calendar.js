/* ==========================================================================
   Utsava · Calendario anual
   Dibuja los meses del periodo (nov 2026 – dic 2027), la línea del tiempo,
   los filtros y el tooltip. Los días con festividad abren dia.html.
   ========================================================================== */
(function (U) {
  'use strict';

  var Cal = U.Calendario = {};
  var DIGITOS_DEVA = '०१२३४५६७८९';
  var TODAS = ['mayor', 'deidad', 'regional', 'vrata', 'luna'];

  var estado = { activas: new Set(TODAS) };
  var porFecha = {};
  var el = {};

  /* ---------- Utilidades de fecha ---------- */
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var clave = function (y, m, d) { return y + '-' + pad(m + 1) + '-' + pad(d); };

  U.parseFecha = function (s) {
    var p = s.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  };

  U.fechaLarga = function (s, conAño) {
    var f = U.parseFecha(s);
    return U.DIAS_SEMANA_LARGO[f.getDay()] + ' ' + f.getDate() + ' de ' + U.MESES[f.getMonth()].nombre.toLowerCase() +
      (conAño ? ' de ' + f.getFullYear() : '');
  };

  U.urlDia = function (fecha) { return 'dia.html?fecha=' + fecha; };

  U.aDevanagari = function (n) {
    return String(n).replace(/\d/g, function (d) { return DIGITOS_DEVA[d]; });
  };

  U.hoyClave = function () {
    var h = new Date();
    return clave(h.getFullYear(), h.getMonth(), h.getDate());
  };

  function escapar(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  /* ---------- Índice por fecha ---------- */
  function indexar() {
    porFecha = {};
    var celda = function (f) { return porFecha[f] || (porFecha[f] = { fest: [], luna: null }); };
    U.FESTIVIDADES.forEach(function (f) { celda(f.fecha).fest.push(f); });
    U.LUNAS.forEach(function (l) { celda(l.fecha).luna = l; });
    U.porFecha = porFecha;
  }

  function visibles(lista) {
    return lista.filter(function (f) { return estado.activas.has(f.categoria); });
  }

  function categoriaPrincipal(lista) {
    for (var i = 0; i < U.ORDEN_CATEGORIAS.length; i++) {
      for (var j = 0; j < lista.length; j++) if (lista[j].categoria === U.ORDEN_CATEGORIAS[i]) return lista[j].categoria;
    }
    return null;
  }

  function glifoLuna(luna) {
    return '<span class="luna luna--' + luna.tipo + '" aria-hidden="true"></span>';
  }

  /* ---------- Mes ---------- */
  function htmlMes(periodo, idx) {
    var año = periodo.año, m = periodo.mes, info = U.MESES[m];
    var idMes = año + '-' + m;
    var primerDia = new Date(año, m, 1).getDay();
    var totalDias = new Date(año, m + 1, 0).getDate();
    var hoy = U.hoyClave();
    var dias = '', lista = '', i;

    for (i = 0; i < primerDia; i++) dias += '<span class="dia dia--vacio" aria-hidden="true"></span>';

    for (var d = 1; d <= totalDias; d++) {
      var k = clave(año, m, d);
      var datos = porFecha[k] || { fest: [], luna: null };
      var fest = visibles(datos.fest);
      var luna = estado.activas.has('luna') ? datos.luna : null;
      var clases = 'dia';
      if ((primerDia + d - 1) % 7 === 0) clases += ' dia--dom';
      if (k === hoy) clases += ' dia--hoy';

      if (fest.length || luna) {
        var cat = categoriaPrincipal(fest);
        var nombres = fest.map(function (f) { return f.nombre; });
        if (luna) nombres.push(luna.tipo === 'purnima' ? 'Luna llena' : 'Luna nueva');
        clases += fest.length ? ' dia--fest dia--' + cat : ' dia--solo-luna dia--' + luna.tipo;
        dias += '<button type="button" class="' + clases + '" data-fecha="' + k + '" aria-label="' + d + ' de ' + info.nombre + ': ' + escapar(nombres.join(', ')) + '">' +
          '<span class="dia__n">' + d + '</span>' +
          (fest.length > 1 ? '<span class="dia__mas">' + fest.length + '</span>' : '') +
          (luna ? glifoLuna(luna) : '') +
        '</button>';
      } else {
        dias += '<span class="' + clases + '"><span class="dia__n">' + d + '</span></span>';
      }
    }

    var prefijo = año + '-' + pad(m + 1);
    var eventos = visibles(U.FESTIVIDADES.filter(function (f) { return f.fecha.indexOf(prefijo) === 0; }));
    eventos.forEach(function (f) {
      lista += '<li class="evento evento--' + f.categoria + '" id="ev-' + f.id + '">' +
        '<a class="evento__btn" href="' + U.urlDia(f.fecha) + '" data-fecha="' + f.fecha + '" data-id="' + f.id + '">' +
          '<span class="evento__fecha">' + U.parseFecha(f.fecha).getDate() + '</span>' +
          '<span class="evento__icono">' + U.icono(f.icono) + '</span>' +
          '<span class="evento__txt"><span class="evento__nombre">' + escapar(f.nombre) + '</span>' +
          '<span class="evento__deva" lang="hi">' + f.devanagari + '</span></span>' +
          '<span class="evento__ir" aria-hidden="true">›</span>' +
        '</a></li>';
    });
    if (!eventos.length) lista = '<li class="evento evento--vacio">Sin festividades en esta selección</li>';

    var semana = U.DIAS_SEMANA.map(function (s, i) { return '<span' + (i === 0 ? ' class="dom"' : '') + '>' + s + '</span>'; }).join('');

    return '<article class="mes" id="mes-' + idMes + '" style="--tono: var(--tono-' + (idx % 6) + ')" aria-labelledby="mes-t-' + idMes + '">' +
      '<header class="mes__cab">' +
        '<span class="mes__num" aria-hidden="true">' + U.aDevanagari(pad(m + 1)) + '</span>' +
        '<h3 class="mes__nombre" id="mes-t-' + idMes + '">' + info.nombre + ' <span class="mes__anio">' + año + '</span></h3>' +
        '<p class="mes__lunar"><span lang="hi">' + periodo.devanagari + '</span><span>' + periodo.lunar + '</span></p>' +
      '</header>' +
      '<div class="mes__semana" aria-hidden="true">' + semana + '</div>' +
      '<div class="mes__dias">' + dias + '</div>' +
      '<ul class="mes__lista">' + lista + '</ul>' +
    '</article>';
  }

  function render() {
    var html = '';
    U.PERIODO.forEach(function (p, i) { html += htmlMes(p, i); });
    el.grid.innerHTML = html;
    renderLinea();
  }

  /* ---------- Línea del tiempo (vista de pájaro) ---------- */
  function renderLinea() {
    if (!el.linea) return;
    var p0 = U.PERIODO[0], pN = U.PERIODO[U.PERIODO.length - 1];
    var inicio = new Date(p0.año, p0.mes, 1);
    var total = Math.round((new Date(pN.año, pN.mes + 1, 1) - inicio) / 864e5);
    var puntos = visibles(U.FESTIVIDADES).map(function (f) {
      var dia = Math.round((U.parseFecha(f.fecha) - inicio) / 864e5);
      var pct = ((dia + 0.5) / total) * 100;
      return '<button type="button" class="linea__punto linea__punto--' + f.categoria + '" style="left:' + pct.toFixed(2) + '%" data-fecha="' + f.fecha + '" data-id="' + f.id + '" aria-label="' + escapar(f.nombre) + ', ' + U.fechaLarga(f.fecha) + '"></button>';
    }).join('');
    var meses = U.PERIODO.map(function (p, i) {
      var nuevoAño = i === 0 || p.mes === 0;
      return '<a class="linea__mes' + (nuevoAño ? ' linea__mes--anio' : '') + '" href="#mes-' + p.año + '-' + p.mes + '"' +
        (nuevoAño ? ' data-anio="' + p.año + '"' : '') + '>' + U.MESES[p.mes].corto + '</a>';
    }).join('');
    el.linea.style.setProperty('--n-meses', U.PERIODO.length);
    el.linea.innerHTML = '<div class="linea__pista">' + puntos + '</div><div class="linea__meses">' + meses + '</div>';
  }

  /* ---------- Filtros (también funcionan como leyenda) ---------- */
  function renderFiltros() {
    var conteo = {};
    U.FESTIVIDADES.forEach(function (f) { conteo[f.categoria] = (conteo[f.categoria] || 0) + 1; });
    var chips = U.ORDEN_CATEGORIAS.map(function (c) {
      return '<button type="button" class="chip chip--' + c + '" data-cat="' + c + '" aria-pressed="true">' +
        '<span class="chip__punto"></span>' + U.CATEGORIAS[c].nombre + '<span class="chip__n">' + conteo[c] + '</span></button>';
    }).join('');
    chips += '<button type="button" class="chip chip--luna" data-cat="luna" aria-pressed="true">' +
      '<span class="luna luna--purnima"></span><span class="luna luna--amavasya"></span>Lunas sagradas<span class="chip__n">' + U.LUNAS.length + '</span></button>';
    el.filtros.innerHTML = chips;

    el.filtros.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      var c = b.dataset.cat;
      if (estado.activas.has(c)) estado.activas.delete(c); else estado.activas.add(c);
      b.setAttribute('aria-pressed', estado.activas.has(c));
      ocultarTooltip();
      render();
    });
  }

  /* ---------- Navegación por meses ---------- */
  function renderNav() {
    if (!el.nav) return;
    el.nav.innerHTML = U.PERIODO.map(function (p) {
      var id = p.año + '-' + p.mes;
      return '<a href="#mes-' + id + '" data-mes="' + id + '">' + U.MESES[p.mes].corto +
        (p.año !== U.AÑO ? ' <small>' + String(p.año).slice(2) + '</small>' : '') + '</a>';
    }).join('');
  }

  function observarMesActivo() {
    if (!el.nav || !('IntersectionObserver' in window)) return;
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = en.target.id.slice(4);
        el.nav.querySelectorAll('a').forEach(function (a) { a.classList.toggle('activo', a.dataset.mes === i); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    var reobservar = function () { el.grid.querySelectorAll('.mes').forEach(function (m) { obs.observe(m); }); };
    reobservar();
    var renderOriginal = render;
    render = function () { obs.disconnect(); renderOriginal(); reobservar(); };
  }

  /* ---------- Tooltip ---------- */
  function contenidoTooltip(fecha) {
    var datos = porFecha[fecha];
    if (!datos) return '';
    var fest = visibles(datos.fest);
    var luna = estado.activas.has('luna') ? datos.luna : null;
    var html = '<p class="tip__fecha">' + U.fechaLarga(fecha, true) + '</p>';
    fest.forEach(function (f) {
      html += '<div class="tip__fest tip__fest--' + f.categoria + '">' +
        '<span class="tip__icono">' + U.icono(f.icono) + '</span>' +
        '<div><p class="tip__nombre">' + escapar(f.nombre) + ' <span lang="hi">' + f.devanagari + '</span></p>' +
        '<p class="tip__resumen">' + escapar(f.resumen) + '</p></div></div>';
    });
    if (luna) {
      html += '<p class="tip__luna">' + glifoLuna(luna) +
        (luna.tipo === 'purnima' ? (luna.nombre || 'Purnima') + ' · luna llena' : 'Amavasya · luna nueva') + '</p>';
    }
    if (fest.length) html += '<p class="tip__mas">Haz clic para ver más ›</p>';
    return html;
  }

  function mostrarTooltip(objetivo) {
    var html = contenidoTooltip(objetivo.dataset.fecha);
    if (!html) return;
    var t = el.tooltip;
    t.innerHTML = html;
    t.hidden = false;
    var r = objetivo.getBoundingClientRect();
    var tw = t.offsetWidth, th = t.offsetHeight, margen = 12;
    var x = Math.min(Math.max(r.left + r.width / 2 - tw / 2, margen), window.innerWidth - tw - margen);
    var y = r.top - th - 10;
    t.classList.toggle('abajo', y < margen);
    if (y < margen) y = r.bottom + 10;
    t.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
    requestAnimationFrame(function () { t.classList.add('visible'); });
  }

  function ocultarTooltip() {
    if (!el.tooltip) return;
    el.tooltip.classList.remove('visible');
    el.tooltip.hidden = true;
  }

  /* ---------- Selección: resaltado (desde la línea y los destacados) ---------- */
  function destello(nodo) {
    if (!nodo) return;
    nodo.classList.remove('destello');
    void nodo.offsetWidth;
    nodo.classList.add('destello');
  }

  Cal.seleccionarDia = function (fecha) {
    destello(el.grid.querySelector('.dia[data-fecha="' + fecha + '"]'));
    el.grid.querySelectorAll('.evento__btn[data-fecha="' + fecha + '"]').forEach(function (b) { destello(b.parentElement); });
  };

  /* Solo los días con festividad abren la página de detalle; las lunas no abren nada. */
  Cal.abrirDia = function (fecha) {
    var datos = porFecha[fecha];
    if (datos && datos.fest.length) window.location.href = U.urlDia(fecha);
  };

  Cal.enfocar = function (id) {
    var f = U.FESTIVIDADES.find(function (x) { return x.id === id; });
    if (!f) return;
    if (!estado.activas.has(f.categoria)) {
      estado.activas.add(f.categoria);
      var chip = el.filtros.querySelector('[data-cat="' + f.categoria + '"]');
      if (chip) chip.setAttribute('aria-pressed', 'true');
      render();
    }
    var fecha = U.parseFecha(f.fecha);
    var mes = document.getElementById('mes-' + fecha.getFullYear() + '-' + fecha.getMonth());
    if (mes) mes.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { Cal.seleccionarDia(f.fecha); }, 550);
  };

  function eventos() {
    var raiz = el.seccion;
    var esTactil = window.matchMedia('(hover: none)').matches;

    raiz.addEventListener('pointerover', function (e) {
      if (esTactil) return;
      var d = e.target.closest('.dia[data-fecha], .linea__punto');
      if (d) mostrarTooltip(d);
    });
    raiz.addEventListener('pointerout', function (e) {
      var d = e.target.closest('.dia[data-fecha], .linea__punto');
      if (d && !d.contains(e.relatedTarget)) ocultarTooltip();
    });
    raiz.addEventListener('focusin', function (e) {
      var d = e.target.closest('.dia[data-fecha], .linea__punto');
      if (d) mostrarTooltip(d);
    });
    raiz.addEventListener('focusout', ocultarTooltip);
    window.addEventListener('scroll', ocultarTooltip, { passive: true });

    raiz.addEventListener('click', function (e) {
      var d = e.target.closest('.dia[data-fecha]');
      if (d) {
        if (d.classList.contains('dia--fest')) Cal.abrirDia(d.dataset.fecha);
        else if (esTactil) mostrarTooltip(d);
        return;
      }
      var p = e.target.closest('.linea__punto');
      if (p) Cal.enfocar(p.dataset.id);
    });
  }

  Cal.iniciar = function (opciones) {
    el = opciones;
    indexar();
    renderFiltros();
    renderNav();
    render();
    observarMesActivo();
    eventos();
  };
})(window.Utsava = window.Utsava || {});
