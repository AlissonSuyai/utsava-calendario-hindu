/* ==========================================================================
   Utsava · Página de detalle de un día
   Lee ?fecha=AAAA-MM-DD y muestra todas las festividades de ese día con
   su ilustración, historia, celebración, datos curiosos y reflexión ética.
   ========================================================================== */
(function (U) {
  'use strict';

  function escapar(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  function urlMes(fecha) {
    var f = U.parseFecha(fecha);
    return 'index.html#mes-' + f.getFullYear() + '-' + f.getMonth();
  }

  /* Fechas con festividad, en orden, para ir al día anterior o siguiente. */
  function fechasConFiesta() {
    var vistas = {};
    return U.FESTIVIDADES.map(function (f) { return f.fecha; }).filter(function (d) {
      if (vistas[d]) return false;
      vistas[d] = true;
      return true;
    }).sort();
  }

  function htmlFestividad(f, i, luna, volver) {
    var d = U.detalleDe(f);
    var cat = U.CATEGORIAS[f.categoria];
    var chips = '';
    if (f.deidad) chips += '<li>' + U.icono('om') + 'Se honra a <b>' + escapar(f.deidad) + '</b></li>';
    if (luna) chips += '<li><span class="luna luna--' + luna.tipo + '"></span>' + (luna.tipo === 'purnima' ? 'Luna llena · <b>Purnima</b>' : 'Luna nueva · <b>Amavasya</b>') + '</li>';
    if (d) chips += '<li>' + U.icono('loto') + 'Valor: <b>' + escapar(d.valor) + '</b></li>';

    var cabecera =
      '<section class="fest__hero">' +
        '<div class="fest__deva-fondo" lang="hi" aria-hidden="true">' + f.devanagari.split(' ')[0] + '</div>' +
        '<div class="fest__hero-in">' +
          '<div class="fest__arte entra">' +
            '<div class="fest__mandala" aria-hidden="true">' + U.arte.mandala() + '</div>' +
            U.escena(d ? d.escena : 'diwali', d ? d.variante : '', 'Ilustración de ' + f.nombre) +
          '</div>' +
          '<div class="fest__cab">' +
            (i === 0 ? '<a class="volver entra" style="--i:0" href="' + volver + '">← Volver al calendario</a>' : '') +
            '<p class="fest__kicker entra" style="--i:1"><span class="fest__cat">' + cat.corto + '</span><span class="fest__fecha">' + U.fechaLarga(f.fecha, true) + '</span></p>' +
            '<h1 class="fest__nombre entra" style="--i:2">' + escapar(f.nombre) + '</h1>' +
            '<p class="fest__deva entra" style="--i:3" lang="hi">' + f.devanagari + '</p>' +
            '<p class="fest__resumen entra" style="--i:4">' + escapar(f.resumen) + '</p>' +
            '<ul class="fest__chips entra" style="--i:5">' + chips + '</ul>' +
          '</div>' +
        '</div>' +
      '</section>';

    if (!d) return '<article class="fest fest--' + f.categoria + '" id="f-' + f.id + '">' + cabecera + '</article>';

    var historia = d.historia.map(function (p) { return '<p>' + escapar(p) + '</p>'; }).join('');
    var celebra = d.celebracion.map(function (c) {
      return '<li><span class="celebra__icono">' + U.icono(c.icono) + '</span><div><h3>' + escapar(c.titulo) + '</h3><p>' + escapar(c.texto) + '</p></div></li>';
    }).join('');
    var curiosos = d.curiosos.map(function (c, k) {
      return '<li class="reveal" style="transition-delay:' + k * 90 + 'ms"><span class="curiosos__num" aria-hidden="true">' + U.aDevanagari('0' + (k + 1)) + '</span>' +
        '<span class="curiosos__sabias">¿Sabías que…?</span><p>' + escapar(c) + '</p></li>';
    }).join('');

    var fecha = U.parseFecha(f.fecha);
    var periodo = U.PERIODO.filter(function (p) { return p.año === fecha.getFullYear() && p.mes === fecha.getMonth(); })[0];
    var ficha = '<dl class="ficha">' +
      '<div><dt>Fecha</dt><dd>' + U.fechaLarga(f.fecha, true) + '</dd></div>' +
      (periodo ? '<div><dt>Meses lunares</dt><dd>' + periodo.lunar + ' <span lang="hi">' + periodo.devanagari + '</span></dd></div>' : '') +
      '<div><dt>Tipo</dt><dd>' + cat.nombre + '</dd></div>' +
      '<div><dt>Luna</dt><dd>' + (luna ? (luna.tipo === 'purnima' ? 'Luna llena (Purnima)' : 'Luna nueva (Amavasya)') : 'Sin luna especial') + '</dd></div>' +
    '</dl>';

    var a = U.ampliadoDe(f);
    var fotos = U.fotosDe(f);
    var n = 0;
    var num = function () { n++; return '<span class="num" aria-hidden="true">' + U.aDevanagari('0' + n) + '</span>'; };
    var sec = function (nombre) { return f.id + '-' + nombre; };
    var indice = [];

    var galeria = '';
    if (fotos.length) {
      indice.push(['fotos', 'Fotos']);
      galeria = '<section class="galeria" id="' + sec('fotos') + '" aria-label="Fotografías de ' + escapar(f.nombre) + '">' +
        '<div class="galeria__cab reveal"><p class="kicker kicker--oscuro">Fotografías reales <span class="rombo"></span> Wikimedia Commons</p>' +
        '<h2>Así se vive ' + escapar(f.nombre) + '</h2></div>' +
        '<div class="galeria__rejilla galeria--' + Math.min(fotos.length, 4) + '">' +
        fotos.slice(0, 4).map(function (ft, k) {
          return '<figure class="foto reveal" style="transition-delay:' + k * 80 + 'ms">' +
            '<button type="button" class="foto__btn" data-fest="' + f.id + '" data-i="' + k + '" aria-label="Ampliar foto: ' + escapar(ft.pie) + '">' +
              '<img src="' + ft.src + '" alt="' + escapar(ft.pie) + '" loading="' + (k < 2 ? 'eager' : 'lazy') + '" decoding="async" width="' + ft.w + '" height="' + ft.h + '">' +
            '</button>' +
            '<figcaption><span class="foto__pie">' + escapar(ft.pie) + '</span>' +
            '<span class="foto__credito">Foto: ' + escapar(ft.autor) + ' · ' + escapar(ft.lic) + '</span></figcaption></figure>';
        }).join('') + '</div></section>';
    }

    indice.push(['historia', 'Historia']);
    var bloques =
      '<div class="bloque bloque--historia reveal" id="' + sec('historia') + '"><h2>' + num() + 'La historia</h2>' + historia + ficha + '</div>' +
      '<div class="bloque bloque--celebra reveal"><h2>' + num() + 'En pocas palabras</h2><ul class="celebra">' + celebra + '</ul></div>';

    if (a) {
      indice.push(['leyenda', 'Leyenda'], ['simbolos', 'Símbolos'], ['rituales', 'Rituales'], ['comida', 'Comida y ropa']);
      bloques +=
        '<section class="bloque bloque--leyenda reveal" id="' + sec('leyenda') + '">' +
          '<div class="leyenda__cab"><h2>' + num() + 'La leyenda</h2><p class="leyenda__titulo">' + escapar(a.leyenda.titulo) + '</p></div>' +
          '<div class="leyenda__texto">' + a.leyenda.texto.map(function (p) { return '<p>' + escapar(p) + '</p>'; }).join('') + '</div>' +
          '<aside class="origen"><h3>' + U.icono('libro') + '¿De dónde viene?</h3>' + a.origen.map(function (p) { return '<p>' + escapar(p) + '</p>'; }).join('') + '</aside>' +
        '</section>' +

        '<section class="bloque bloque--simbolos" id="' + sec('simbolos') + '"><h2 class="reveal">' + num() + 'Símbolos y su significado</h2>' +
          '<ul class="simbolos">' + a.simbolos.map(function (s, k) {
            return '<li class="reveal" style="transition-delay:' + k * 70 + 'ms"><span class="simbolos__orn" aria-hidden="true"></span><h3>' + escapar(s[0]) + '</h3><p>' + escapar(s[1]) + '</p></li>';
          }).join('') + '</ul></section>' +

        '<section class="bloque bloque--rituales" id="' + sec('rituales') + '"><h2 class="reveal">' + num() + 'Los rituales, paso a paso</h2>' +
          '<ol class="rituales">' + a.rituales.map(function (r, k) {
            return '<li class="reveal" style="transition-delay:' + k * 90 + 'ms"><span class="rituales__paso">Paso ' + (k + 1) + '</span><h3>' + escapar(r[0]) + '</h3><p>' + escapar(r[1]) + '</p></li>';
          }).join('') + '</ol></section>' +

        '<section class="bloque bloque--comida reveal" id="' + sec('comida') + '"><h2>' + num() + 'Comida típica</h2>' +
          '<ul class="comida">' + a.comida.map(function (c) {
            return '<li><span class="comida__icono">' + U.icono('dulce') + '</span><div><h3>' + escapar(c[0]) + '</h3><p>' + escapar(c[1]) + '</p></div></li>';
          }).join('') + '</ul></section>' +
        '<section class="bloque bloque--ropa reveal"><h2>' + num() + '¿Cómo se visten?</h2>' +
          '<div class="ropa"><span class="ropa__orn" aria-hidden="true">' + U.arte.mandala() + '</span><p>' + escapar(a.ropa) + '</p></div></section>';
    }

    indice.push(['curiosos', 'Curiosidades'], ['reflexion', 'Reflexión']);
    bloques +=
      '<div class="bloque bloque--curiosos" id="' + sec('curiosos') + '"><h2 class="reveal">' + num() + 'Datos curiosos</h2><ol class="curiosos">' + curiosos + '</ol></div>' +
      '<aside class="reflexion reveal" id="' + sec('reflexion') + '" aria-label="Reflexión ética">' +
        '<div class="reflexion__mandala" aria-hidden="true">' + U.arte.mandala() + '</div>' +
        '<div><p class="kicker">Reflexión ética <span class="rombo"></span> ' + escapar(f.nombre) + '</p><p class="reflexion__valor">' + escapar(d.valor) + '</p></div>' +
        '<div><p class="reflexion__texto">' + escapar(d.reflexion) + '</p>' +
          '<div class="reflexion__pregunta"><span>Para reflexionar en clase</span><p>' + escapar(d.pregunta) + '</p></div></div>' +
      '</aside>';

    var nav = '<nav class="indice" aria-label="Contenido de ' + escapar(f.nombre) + '"><span>En esta página</span>' +
      indice.map(function (x) { return '<a href="#' + sec(x[0]) + '">' + x[1] + '</a>'; }).join('') + '</nav>';

    var cuerpo = nav + galeria + '<section class="fest__cuerpo">' + bloques + '</section>';

    return '<article class="fest fest--' + f.categoria + '" id="f-' + f.id + '">' + cabecera + cuerpo + '</article>';
  }

  function navegacionDias(fecha) {
    var lista = fechasConFiesta(), i = lista.indexOf(fecha);
    var enlace = function (d, clase, etiqueta) {
      if (!d) return '<span class="dia-nav__vacio"></span>';
      var nombres = U.FESTIVIDADES.filter(function (f) { return f.fecha === d; }).map(function (f) { return f.nombre; }).join(' · ');
      return '<a class="' + clase + '" href="' + U.urlDia(d) + '"><small>' + etiqueta + '</small><b>' + escapar(nombres) + '</b><span>' + U.fechaLarga(d, true) + '</span></a>';
    };
    return '<nav class="dia-nav" aria-label="Otras festividades">' +
      enlace(lista[i - 1], 'dia-nav__ant', '‹ Festividad anterior') +
      '<a class="dia-nav__centro" href="' + urlMes(fecha) + '">Volver al calendario</a>' +
      enlace(lista[i + 1], 'dia-nav__sig', 'Siguiente festividad ›') +
    '</nav>';
  }

  function sinFestividad() {
    document.getElementById('dia').innerHTML =
      '<section class="sin-fest"><div>' + U.arte.mandala('reflexion__mandala') +
        '<h1>Este día no tiene festividad</h1><p>Elige en el calendario un día marcado con color.</p>' +
        '<a class="boton boton--claro" href="index.html#calendario">Ir al calendario</a></div></section>';
  }

  function apariciones() {
    var nodos = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

  /* ---------- Visor de fotos ---------- */
  function visor() {
    var dlg = document.getElementById('visor');
    if (!dlg) return;
    var lista = [], i = 0;
    var img = dlg.querySelector('img'), pie = dlg.querySelector('.visor__pie'), cred = dlg.querySelector('.visor__credito'), cont = dlg.querySelector('.visor__n');
    function mostrar() {
      var ft = lista[i];
      img.src = ft.src; img.alt = ft.pie;
      pie.textContent = ft.pie;
      cred.innerHTML = 'Foto: ' + escapar(ft.autor) + ' · <a href="' + ft.licUrl + '" target="_blank" rel="noopener">' + escapar(ft.lic) + '</a> · <a href="' + ft.url + '" target="_blank" rel="noopener">Ver original en Wikimedia Commons</a>';
      cont.textContent = (i + 1) + ' / ' + lista.length;
    }
    document.getElementById('dia').addEventListener('click', function (e) {
      var b = e.target.closest('.foto__btn');
      if (!b) return;
      var f = U.FESTIVIDADES.filter(function (x) { return x.id === b.dataset.fest; })[0];
      lista = U.fotosDe(f); i = +b.dataset.i;
      mostrar();
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-cerrar]')) dlg.close();
      else if (e.target.closest('[data-mover]')) { i = (i + +e.target.closest('[data-mover]').dataset.mover + lista.length) % lista.length; mostrar(); }
    });
    document.addEventListener('keydown', function (e) {
      if (!dlg.open) return;
      if (e.key === 'ArrowRight') { i = (i + 1) % lista.length; mostrar(); }
      if (e.key === 'ArrowLeft') { i = (i - 1 + lista.length) % lista.length; mostrar(); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var fecha = new URLSearchParams(window.location.search).get('fecha') || '';
    var fiestas = /^\d{4}-\d{2}-\d{2}$/.test(fecha) ? U.FESTIVIDADES.filter(function (f) { return f.fecha === fecha; }) : [];
    if (!fiestas.length) { sinFestividad(); return; }

    var volver = urlMes(fecha);
    document.getElementById('nav-volver').href = volver;
    document.title = fiestas.map(function (f) { return f.nombre; }).join(' · ') + ' · Utsava';

    var luna = (U.LUNAS.filter(function (l) { return l.fecha === fecha; })[0]) || null;
    var html = '';
    if (fiestas.length > 1) {
      html += '<nav class="varias" aria-label="Festividades de este día"><p>Este día se celebran ' + fiestas.length + ' festividades</p>' +
        fiestas.map(function (f) {
          return '<a href="#f-' + f.id + '" style="--c:' + U.CATEGORIAS[f.categoria].color + '"><span></span>' + escapar(f.nombre) + '</a>';
        }).join('') + '</nav>';
    }
    html += fiestas.map(function (f, i) { return htmlFestividad(f, i, luna, volver); }).join('');
    html += navegacionDias(fecha);

    document.getElementById('dia').innerHTML = html;
    apariciones();
    visor();
  });
})(window.Utsava = window.Utsava || {});
