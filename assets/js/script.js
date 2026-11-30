/* ============================================================
   Juan Calle Marketing — comportamiento de la página

   Este archivo no depende de ninguna librería externa: el portafolio,
   el visor, las pestañas, los testimonios, el menú y el formulario
   funcionan aunque GSAP no cargue. Las animaciones viven aparte,
   en assets/js/animaciones.js.

   Para agregar o cambiar videos y piezas, edita las listas
   "PRINCIPALES", "MIS_MARCAS" y "CB_STUDIO" de más abajo.
   Cada trabajo necesita su portada en la carpeta assets/images/portadas/
   con el código de la publicación como nombre: por ejemplo, el reel
   instagram.com/reel/DgOWsICoCYD/ usa DgOWsICoCYD.jpg y el TikTok
   vt.tiktok.com/ZSsUHcfL2/ usa ZSsUHcfL2.jpg.
   Si falta la portada, la tarjeta muestra "Portada pendiente".
   ============================================================ */

(function () {
  'use strict';

  var WHATSAPP = '573053247075';
  var CARPETA_PORTADAS = 'assets/images/portadas/';
  var movimientoReducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Formas de enlazar cada red ---------- */

  // Instagram: reel o publicación. "codigo" es lo que va después de /reel/ o /p/
  function instagram(codigo, tipo) {
    var ruta = tipo === 'Publicación' ? 'p' : 'reel';
    var base = 'https://www.instagram.com/' + ruta + '/' + codigo + '/';
    return { red: 'instagram', tipo: tipo || 'Reel', codigo: codigo, enlace: base, embed: base + 'embed/' };
  }

  // TikTok: "corto" es el código del enlace vt.tiktok.com.
  // "id" es el número largo del video (tiktok.com/@usuario/video/NUMERO);
  // con él el reproductor carga directo. Si falta, se busca automáticamente.
  function tiktok(corto, id) {
    return { red: 'tiktok', tipo: 'Video', codigo: corto, enlace: 'https://vt.tiktok.com/' + corto + '/', tiktokId: id || '' };
  }

  // "portada" es opcional: por defecto se usa el código de la publicación
  function trabajo(datos, red) {
    var t = {
      marca: datos.marca,
      grupo: datos.grupo || datos.marca,
      portada: CARPETA_PORTADAS + (datos.portada || red.codigo) + '.jpg',
      credito: datos.credito || '',
      bloque: datos.bloque || '',
      vistas: datos.vistas || 0,
      vistasNota: datos.vistasNota || ''
    };
    for (var k in red) t[k] = red[k];
    return t;
  }

  var CB = '© CB Studio';

  /* ---------- Los 3 videos principales (parte de arriba) ----------
     "vistas" es la cifra que se anima en la tarjeta y "vistasNota" el
     texto corto que la acompaña. */

  var PRINCIPALES = [
    trabajo({ marca: 'Perfumes Montana', vistas: 2000000, vistasNota: 'en menos de 2 días' }, instagram('DgOWsICoCYD')),
    trabajo({ marca: 'Malawy', credito: CB, vistas: 1700000 }, instagram('DflKGV4hw70')),
    trabajo({ marca: 'Perfumes Montana', vistas: 350000, vistasNota: 'en menos de 24 horas' }, instagram('DgJKPbnxiBW'))
  ];

  /* ---------- Portafolio ----------
     Dos bloques: las marcas de Juan Calle Marketing y los videos de
     CB Studio (agencia de la que Juan es socio). */

  var MIS_MARCAS = [
    // Vamos Travel
    trabajo({ marca: 'Vamos Travel' }, tiktok('ZSsU9h58t', '7699649689301306632')),
    trabajo({ marca: 'Vamos Travel' }, tiktok('ZSsU9rBqS', '7701509042325163282')),
    trabajo({ marca: 'Vamos Travel' }, instagram('Df3KLEOvzgV')),
    // Perfumes Montana
    trabajo({ marca: 'Perfumes Montana' }, instagram('DgOWsICoCYD')),
    trabajo({ marca: 'Perfumes Montana' }, instagram('DgJKPbnxiBW')),
    // Celu Antioquia
    trabajo({ marca: 'Celu Antioquia' }, instagram('DeLHVFtu_hG')),
    // Abogado Sergio Rivas
    trabajo({ marca: 'Abogado Sergio Rivas' }, instagram('DfGMtZrtM-X')),
    trabajo({ marca: 'Abogado Sergio Rivas' }, instagram('DdU76rrtBrV')),
    trabajo({ marca: 'Abogado Sergio Rivas' }, instagram('DdaIfQgtaXP'))
  ];

  var CB_STUDIO = [
    // Magno
    trabajo({ marca: 'Magno', credito: CB }, tiktok('ZSsUHcfL2', '7686668132349447432')),
    trabajo({ marca: 'Magno', credito: CB }, instagram('Ddm95IwzETk')),
    trabajo({ marca: 'Magno', credito: CB }, instagram('DfGabawzO1R')),
    // Íntimas
    trabajo({ marca: 'Íntimas', credito: CB }, tiktok('ZSsUHcDog', '7696304216268147975')),
    trabajo({ marca: 'Íntimas', credito: CB }, instagram('DcMxCK3NSjl')),
    trabajo({ marca: 'Íntimas', credito: CB }, instagram('Df3JVbiNDFo')),
    // Malawy
    trabajo({ marca: 'Malawy', credito: CB }, instagram('DflKGV4hw70')),
    trabajo({ marca: 'Malawy', credito: CB }, instagram('DfGMY2lhGc1')),
    trabajo({ marca: 'Malawy', credito: CB }, instagram('Dc2HU3zNzDo')),
    // Renuevo
    trabajo({ marca: 'Renuevo', credito: CB }, instagram('DfqVpwHNSEq')),
    trabajo({ marca: 'Renuevo', credito: CB }, instagram('DdFoZbbNaXs'))
  ];

  var BLOQUES = [
    { id: 'propias', titulo: 'Marcas de Juan Calle Marketing', texto: 'Estrategia, contenido y pauta para las marcas que acompaño directamente.' },
    { id: 'cb', titulo: '© CB Studio', texto: 'Soy socio de CB Studio. Estos videos fueron grabados o editados por mí; los derechos de autor son de CB Studio.' }
  ];
  MIS_MARCAS.forEach(function (t) { t.bloque = 'propias'; });
  CB_STUDIO.forEach(function (t) { t.bloque = 'cb'; });
  var PORTAFOLIO = MIS_MARCAS.concat(CB_STUDIO);

  /* ---------- Utilidades ---------- */

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }

  // Avisa a animaciones.js (si cargó) de que hay contenido nuevo
  function avisar(nombre, detalle) {
    var ev;
    try { ev = new CustomEvent(nombre, { detail: detalle }); }
    catch (e) { ev = document.createEvent('CustomEvent'); ev.initCustomEvent(nombre, false, false, detalle); }
    document.dispatchEvent(ev);
  }

  var ICONO_IG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>';
  var ICONO_TT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3v11a4 4 0 1 1-4-4"/><path d="M15 3c.3 2.6 2.2 4.6 5 4.8"/></svg>';
  var ICONO_PLAY = '<span class="trabajo-play" aria-hidden="true"><svg viewBox="0 0 24 24"><polygon points="7 3 20 12 7 21 7 3"/></svg></span>';
  var ICONO_FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';

  function nombreRed(t) { return t.red === 'instagram' ? 'Instagram' : 'TikTok'; }

  // 2000000 → "2M" · 1700000 → "1,7M" · 350000 → "350 mil"
  // (completo: "2 millones", "1,7 millones", "350 mil")
  function formatoVistas(n, completo) {
    if (n >= 1e6) {
      var m = (Math.floor(n / 1e5) / 10).toFixed(1).replace(/\.0$/, '').replace('.', ',');
      if (!completo) return m + 'M';
      return m + (m === '1' ? ' millón' : ' millones');
    }
    if (n >= 1000) return Math.floor(n / 1000) + ' mil';
    return String(Math.floor(n));
  }

  // Pone "Reel 1", "Reel 2"... cuando una marca tiene varios trabajos
  function numerar(lista) {
    var totales = {};
    var vistos = {};
    lista.forEach(function (t) { totales[t.grupo] = (totales[t.grupo] || 0) + 1; });
    lista.forEach(function (t) {
      vistos[t.grupo] = (vistos[t.grupo] || 0) + 1;
      t.sub = t.tipo + (totales[t.grupo] > 1 ? ' ' + vistos[t.grupo] : '');
    });
  }
  numerar(PRINCIPALES);
  numerar(PORTAFOLIO);

  /* ---------- Tarjeta de video (inicio y portafolio) ---------- */

  function crearTarjeta(item, lista, inmediata) {
    var art = el('article', 'trabajo');
    art.setAttribute('data-red', item.red);

    // Respaldo honesto si la portada no existe todavía
    var ph = el('span', 'trabajo-ph');
    ph.setAttribute('aria-hidden', 'true');
    ph.appendChild(el('span', 'trabajo-ph-marca', item.marca));
    ph.appendChild(el('span', 'trabajo-ph-nota', 'Portada pendiente'));
    art.appendChild(ph);

    // Fondo desenfocado: solo se ve si la portada no es vertical 9:16
    var fondo = document.createElement('img');
    fondo.className = 'trabajo-fondo';
    fondo.alt = '';
    fondo.setAttribute('aria-hidden', 'true');
    fondo.loading = 'lazy';
    fondo.decoding = 'async';

    var img = document.createElement('img');
    img.className = 'trabajo-portada';
    img.alt = '';
    img.loading = inmediata ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.width = 720;
    img.height = 1280;
    img.addEventListener('load', function () {
      // Portadas cuadradas o 4:5 se muestran completas en vez de recortarlas
      if (img.naturalWidth / img.naturalHeight > 0.62) {
        fondo.src = item.portada;
        art.insertBefore(fondo, img);
        art.classList.add('trabajo--contener');
      }
    });
    img.addEventListener('error', function () {
      art.classList.add('sin-portada');
      img.remove();
    });
    img.src = item.portada;
    art.appendChild(img);

    art.appendChild(el('span', 'trabajo-sombra'));

    var red = el('span', 'trabajo-red');
    red.innerHTML = item.red === 'instagram' ? ICONO_IG : ICONO_TT;
    red.appendChild(document.createTextNode(nombreRed(item)));
    art.appendChild(red);

    var abrir = el('button', 'trabajo-abrir');
    abrir.type = 'button';
    abrir.setAttribute('aria-label', 'Reproducir ' + item.marca + ', ' + item.sub + ' de ' + nombreRed(item));
    abrir.innerHTML = ICONO_PLAY;
    abrir.addEventListener('click', function () {
      abrirVisor(lista, lista.indexOf(item));
    });
    art.appendChild(abrir);

    var info = el('div', 'trabajo-info');
    info.appendChild(el('p', 'trabajo-marca', item.marca));
    info.appendChild(el('p', 'trabajo-sub', item.sub));
    if (item.credito) info.appendChild(el('p', 'trabajo-credito', item.credito));
    var enlace = el('a', 'trabajo-enlace');
    enlace.href = item.enlace;
    enlace.target = '_blank';
    enlace.rel = 'noopener';
    enlace.appendChild(document.createTextNode('Ver publicación'));
    enlace.insertAdjacentHTML('beforeend', ICONO_FLECHA);
    enlace.setAttribute('aria-label', 'Ver publicación original de ' + item.marca + ', ' + item.sub + ', en ' + nombreRed(item));
    info.appendChild(enlace);
    art.appendChild(info);

    return art;
  }

  /* ---------- Inicio: videos principales ---------- */

  var heroVideos = document.getElementById('hero-videos');
  if (heroVideos) {
    // Cada video va con su cifra de visualizaciones debajo
    PRINCIPALES.forEach(function (t) {
      var envoltura = el('div', 'hero-video');
      envoltura.appendChild(crearTarjeta(t, PRINCIPALES, true));
      if (t.vistas) envoltura.appendChild(crearVistas(t));
      heroVideos.appendChild(envoltura);
    });
    animarVistas(heroVideos);
  }

  // La cifra se anima en pantalla; el lector de pantalla oye la frase completa
  function crearVistas(item) {
    var vistas = el('p', 'hero-vistas');
    vistas.setAttribute('aria-label', item.marca + ': más de ' + formatoVistas(item.vistas, true) + (item.vistas >= 1e6 ? ' de' : '') + ' visualizaciones' + (item.vistasNota ? ' ' + item.vistasNota : ''));
    var cifra = el('strong', 'hero-vistas-cifra', '+' + formatoVistas(item.vistas));
    cifra.setAttribute('aria-hidden', 'true');
    cifra.setAttribute('data-hasta', String(item.vistas));
    vistas.appendChild(cifra);
    var texto = el('span', 'hero-vistas-texto', 'visualizaciones' + (item.vistasNota ? ' ' + item.vistasNota : ''));
    texto.setAttribute('aria-hidden', 'true');
    vistas.appendChild(texto);
    return vistas;
  }

  // Cuenta de 0 a la cifra de visualizaciones cuando las tarjetas se ven
  // (espera a que se cierre el loader; con movimiento reducido no anima)
  function animarVistas(zona) {
    var cifras = [].slice.call(zona.querySelectorAll('.hero-vistas-cifra'));
    if (!cifras.length || movimientoReducido || !('IntersectionObserver' in window)) return;
    cifras.forEach(function (c) { c.textContent = '+0'; });

    function contar() {
      var inicio = performance.now();
      var duracion = 2200;
      (function cuadro(ahora) {
        var p = Math.min(1, (ahora - inicio) / duracion);
        var suave = 1 - Math.pow(1 - p, 4);
        cifras.forEach(function (c) {
          c.textContent = '+' + formatoVistas(Number(c.getAttribute('data-hasta')) * suave);
        });
        if (p < 1) requestAnimationFrame(cuadro);
      })(inicio);
    }

    function cuandoCargue() {
      if (document.documentElement.classList.contains('cargando')) { setTimeout(cuandoCargue, 150); return; }
      setTimeout(contar, 500);
    }

    var obs = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      obs.disconnect();
      cuandoCargue();
    }, { threshold: 0.3 });
    obs.observe(zona);
  }

  /* ---------- Portafolio: filtros y galería ---------- */

  var galeria = document.getElementById('galeria');
  var filtros = document.getElementById('filtros');
  var conteo = document.getElementById('conteo');
  var grupoActivo = 'Todos';

  function gruposUnicos() {
    var g = [];
    PORTAFOLIO.forEach(function (t) { if (g.indexOf(t.grupo) === -1) g.push(t.grupo); });
    return g;
  }

  function contar(grupo) {
    return grupo === 'Todos' ? PORTAFOLIO.length : PORTAFOLIO.filter(function (t) { return t.grupo === grupo; }).length;
  }

  function pintarFiltros() {
    if (!filtros) return;
    filtros.textContent = '';
    var bloquePrevio = null;
    ['Todos'].concat(gruposUnicos()).forEach(function (g) {
      // Separador antes de las marcas de CB Studio
      var primero = g === 'Todos' ? null : PORTAFOLIO.filter(function (t) { return t.grupo === g; })[0];
      if (primero && bloquePrevio && primero.bloque !== bloquePrevio) {
        var sep = el('span', 'filtros-separador', 'CB Studio');
        sep.setAttribute('aria-hidden', 'true');
        filtros.appendChild(sep);
      }
      if (primero) bloquePrevio = primero.bloque;
      var b = el('button', 'filtro', g);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(g === grupoActivo));
      b.appendChild(el('span', 'filtro-n', String(contar(g))));
      b.addEventListener('click', function () {
        if (g === grupoActivo) return;
        grupoActivo = g;
        [].forEach.call(filtros.querySelectorAll('.filtro'), function (otro) {
          otro.setAttribute('aria-pressed', String(otro === b));
        });
        cambiarGaleria();
      });
      filtros.appendChild(b);
    });
  }

  function listaActual() {
    return PORTAFOLIO.filter(function (t) { return grupoActivo === 'Todos' || t.grupo === grupoActivo; });
  }

  // Cada bloque (marcas propias / CB Studio) lleva su título y su propia
  // grilla; el visor recorre la lista filtrada completa
  function pintarGaleria() {
    if (!galeria) return;
    galeria.textContent = '';
    var lista = listaActual();
    BLOQUES.forEach(function (bq, n) {
      var piezas = lista.filter(function (t) { return t.bloque === bq.id; });
      if (!piezas.length) return;
      var seccion = el('section', 'galeria-bloque galeria-bloque--' + bq.id);
      seccion.setAttribute('aria-labelledby', 'bloque-' + bq.id);
      var cab = el('div', 'galeria-bloque-cabeza');
      var h = el('h3', '', bq.titulo);
      h.id = 'bloque-' + bq.id;
      cab.appendChild(h);
      cab.appendChild(el('p', '', bq.texto));
      seccion.appendChild(cab);
      var grilla = el('div', 'galeria');
      piezas.forEach(function (t, i) {
        var tarjeta = crearTarjeta(t, lista, false);
        // Ritmo editorial: la primera pieza de cada bloque va en grande
        // (en el segundo bloque, a la derecha)
        if (i === 0 && piezas.length > 2) {
          tarjeta.classList.add('trabajo--destacada');
          if (n % 2) tarjeta.classList.add('trabajo--derecha');
        }
        grilla.appendChild(tarjeta);
      });
      seccion.appendChild(grilla);
      galeria.appendChild(seccion);
    });
    conteo.textContent = lista.length + (lista.length === 1 ? ' trabajo' : ' trabajos') + (grupoActivo === 'Todos' ? '' : ' de ' + grupoActivo);
  }

  // Cambio breve: se desvanece, se repinta y animaciones.js hace la entrada
  var temporizadorGaleria = null;
  function cambiarGaleria() {
    if (!galeria) return;
    if (movimientoReducido) { pintarGaleria(); avisar('galeria:pintada'); return; }
    clearTimeout(temporizadorGaleria);
    galeria.style.minHeight = galeria.offsetHeight + 'px';
    galeria.classList.add('galeria--cambiando');
    temporizadorGaleria = setTimeout(function () {
      pintarGaleria();
      galeria.classList.remove('galeria--cambiando');
      avisar('galeria:pintada');
      // Se suelta la altura después de la entrada para que el scroll no salte
      setTimeout(function () { galeria.style.minHeight = ''; avisar('pagina:medidas'); }, 450);
    }, 170);
  }

  pintarFiltros();
  pintarGaleria();

  /* ---------- Visor: reproduce el video dentro de la página ---------- */

  var visor = document.getElementById('visor');
  var visorMedia = document.getElementById('visor-media');
  var visorMarca = document.getElementById('visor-marca');
  var visorSub = document.getElementById('visor-sub');
  var visorEnlace = document.getElementById('visor-enlace');
  var vLista = [];
  var vIdx = 0;
  var vOrigen = null;

  function mostrarMensaje(texto) {
    visorMedia.textContent = '';
    visorMedia.appendChild(el('p', 'visor-mensaje', texto));
  }

  function mostrarMarco(src, clase, titulo) {
    visorMedia.textContent = '';
    var f = document.createElement('iframe');
    f.className = 'visor-iframe visor-iframe--' + clase;
    f.src = src;
    f.title = titulo;
    f.allow = 'encrypted-media; picture-in-picture; fullscreen';
    f.setAttribute('scrolling', 'no');
    visorMedia.appendChild(f);
  }

  // TikTok: si no tenemos el número largo del video, se intenta obtener automáticamente
  function buscarIdTikTok(item, listo) {
    if (item.tiktokId) { listo(item.tiktokId); return; }
    if (!window.fetch) { listo(''); return; }
    fetch('https://www.tiktok.com/oembed?url=' + encodeURIComponent(item.enlace))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var m = /data-video-id="(\d+)"/.exec((d && d.html) || '') || /player\/v1\/(\d+)/.exec((d && d.html) || '');
        item.tiktokId = (d && d.embed_product_id) || (m ? m[1] : '');
        listo(item.tiktokId);
      })
      .catch(function () { listo(''); });
  }

  function pintarVisor() {
    var it = vLista[vIdx];
    if (!it) return;
    visorMarca.textContent = it.marca;
    visorSub.textContent = it.sub + ' en ' + nombreRed(it) + (it.credito ? '. ' + it.credito : '');
    visorEnlace.href = it.enlace;
    visorEnlace.textContent = 'Ver en ' + nombreRed(it);

    if (it.red === 'instagram') {
      mostrarMarco(it.embed, 'instagram', it.marca + ', ' + it.sub);
    } else {
      mostrarMensaje('Cargando video…');
      buscarIdTikTok(it, function (id) {
        if (vLista[vIdx] !== it) return; // ya cambió de video
        if (id) {
          mostrarMarco('https://www.tiktok.com/player/v1/' + id + '?rel=0', 'tiktok', it.marca + ', ' + it.sub);
        } else {
          mostrarMensaje('Este video se ve mejor en TikTok. Usa el botón para abrirlo.');
        }
      });
    }
  }

  function abrirVisor(lista, idx) {
    if (!visor || typeof visor.showModal !== 'function') {
      window.open(lista[idx].enlace, '_blank', 'noopener');
      return;
    }
    vOrigen = document.activeElement;
    vLista = lista;
    vIdx = idx;
    pintarVisor();
    if (!visor.open) {
      visor.showModal();
      document.documentElement.classList.add('visor-abierto');
    }
  }

  function moverVisor(paso) {
    if (!vLista.length) return;
    vIdx = (vIdx + paso + vLista.length) % vLista.length;
    pintarVisor();
  }

  // Vacía el visor (detiene el video) y devuelve el foco a la tarjeta.
  // Se llama justo al cerrar, sin esperar al evento 'close', que puede
  // llegar tarde y borrar un video abierto después.
  var temporizadorVisor = null;
  function limpiarVisor() {
    clearTimeout(temporizadorVisor);
    temporizadorVisor = null;
    visor.classList.remove('visor--cerrando');
    visorMedia.textContent = '';
    vLista = [];
    document.documentElement.classList.remove('visor-abierto');
    if (vOrigen && document.contains(vOrigen)) vOrigen.focus({ preventScroll: true });
    vOrigen = null;
  }

  // Cierre con una salida breve; con movimiento reducido cierra al instante
  function cerrarVisor() {
    if (!visor.open || temporizadorVisor) return;
    if (movimientoReducido) { visor.close(); limpiarVisor(); return; }
    visor.classList.add('visor--cerrando');
    temporizadorVisor = setTimeout(function () {
      visor.close();
      limpiarVisor();
    }, 220);
  }

  if (visor) {
    document.getElementById('visor-cerrar').addEventListener('click', cerrarVisor);
    document.getElementById('visor-ant').addEventListener('click', function () { moverVisor(-1); });
    document.getElementById('visor-sig').addEventListener('click', function () { moverVisor(1); });
    visor.addEventListener('click', function (e) { if (e.target === visor) cerrarVisor(); });
    // Escape: misma salida animada (si el navegador fuerza el cierre, 'close' limpia igual)
    visor.addEventListener('cancel', function (e) { e.preventDefault(); cerrarVisor(); });
    visor.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') moverVisor(-1);
      if (e.key === 'ArrowRight') moverVisor(1);
    });
    // Cierres que no pasan por cerrarVisor (p. ej. Escape forzado por el navegador).
    // Si para entonces se abrió otro video, no se toca.
    visor.addEventListener('close', function () {
      if (!visor.open) limpiarVisor();
    });
  }

  /* ---------- Cambio automático (servicios y testimonios) ----------
     Avanza solo cada cierto tiempo mientras el bloque está en pantalla y
     dibuja el tiempo restante en una barra (--avance de 0 a 1).
     También se detiene con la pestaña del navegador oculta, con el
     reproductor abierto o durante el loader.
     Cada bloque decide sus propias pausas con pausar(motivo, activa):
     - Servicios: en PC un clic pausa y otro reanuda; en celular se pausa
       mientras el dedo está sobre el bloque y sigue al soltarlo.
     - Testimonios: sin pausas, siempre cambia.
     Con movimiento reducido no cambia solo (preferencia del sistema). */

  function crearRotador(cfg) {
    var transcurrido = 0;
    var previo = 0;
    var raf = 0;
    var visible = false;
    var pausas = { reducido: movimientoReducido };

    function enPausa() {
      if (document.hidden) return true;
      if (/(^|\s)(visor-abierto|cargando)(\s|$)/.test(document.documentElement.className)) return true;
      return Object.keys(pausas).some(function (k) { return pausas[k]; });
    }

    function actualizar() {
      if (cfg.zona) cfg.zona.setAttribute('data-estado', enPausa() ? 'pausa' : 'corriendo');
    }

    function pintar() { cfg.pintar(Math.min(1, transcurrido / cfg.duracion)); }

    function cuadro(t) {
      raf = 0;
      if (!visible) return;
      if (!enPausa()) {
        transcurrido += Math.min(100, t - previo);
        if (transcurrido >= cfg.duracion) {
          transcurrido = 0;
          cfg.avanzar();
        }
      }
      previo = t;
      pintar();
      raf = requestAnimationFrame(cuadro);
    }

    function arrancar() {
      if (raf || !visible) return;
      previo = performance.now();
      raf = requestAnimationFrame(cuadro);
    }

    document.addEventListener('visibilitychange', actualizar);
    // El reproductor y el loader cambian clases de <html>
    new MutationObserver(actualizar).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // Solo corre mientras el bloque se ve en pantalla
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entradas) {
        var e = entradas[0];
        visible = e.isIntersecting && e.intersectionRatio >= cfg.umbral;
        if (visible) arrancar();
      }, { threshold: [0, cfg.umbral] }).observe(cfg.observado);
    }

    actualizar();
    pintar();
    return {
      pausar: function (motivo, activa) { pausas[motivo] = activa; actualizar(); },
      alternar: function (motivo) { pausas[motivo] = !pausas[motivo]; actualizar(); },
      reiniciar: function () { transcurrido = 0; pintar(); }
    };
  }

  /* ---------- Mi sistema de trabajo (pestañas) ---------- */

  var tabs = [].slice.call(document.querySelectorAll('.tab'));
  var listaTabs = document.querySelector('.tabs');
  var zonaSistema = document.getElementById('sistema-zona');
  var rotadorServicios = null;
  var ultimoToque = 0; // para ignorar el clic que el celular genera tras un toque

  function seleccionarTab(i, enfocar) {
    tabs.forEach(function (t, j) {
      var activa = j === i;
      t.setAttribute('aria-selected', String(activa));
      t.tabIndex = activa ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !activa;
    });
    if (enfocar) tabs[i].focus();
    avisar('pagina:medidas');
  }

  function tabActiva() {
    for (var i = 0; i < tabs.length; i++) if (tabs[i].getAttribute('aria-selected') === 'true') return i;
    return 0;
  }

  function vieneDeToque() { return Date.now() - ultimoToque < 800; }

  // Elegir un servicio con mouse o teclado lo deja en pausa para leerlo;
  // en celular solo lo muestra y el tiempo vuelve a empezar
  function elegirTab(i, enfocar) {
    seleccionarTab(i, enfocar);
    if (!rotadorServicios) return;
    rotadorServicios.reiniciar();
    if (!vieneDeToque()) rotadorServicios.pausar('usuario', true);
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      // Clic en la pestaña que ya está activa: pausa / reanuda
      if (i === tabActiva() && rotadorServicios && !vieneDeToque()) {
        rotadorServicios.alternar('usuario');
        return;
      }
      elegirTab(i, false);
    });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length;
      var destino = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') destino = (i + 1) % n;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') destino = (i - 1 + n) % n;
      else if (e.key === 'Home') destino = 0;
      else if (e.key === 'End') destino = n - 1;
      if (destino >= 0) {
        e.preventDefault();
        elegirTab(destino, true);
      }
    });
  });

  if (zonaSistema && listaTabs && tabs.length > 1) {
    rotadorServicios = crearRotador({
      // Cada panel tiene entre 75 y 115 palabras: 25 s alcanzan para leerlo
      duracion: 25000,
      zona: zonaSistema,
      // En celular el panel queda debajo de las pestañas: si ya no se ven,
      // la persona está leyendo el panel y no se cambia
      observado: listaTabs,
      umbral: 0.6,
      avanzar: function () { seleccionarTab((tabActiva() + 1) % tabs.length, false); },
      pintar: function (v) { listaTabs.style.setProperty('--avance', v.toFixed(4)); }
    });

    // Celular: pausa mientras el dedo está sobre el bloque y sigue al soltarlo
    zonaSistema.addEventListener('touchstart', function () {
      ultimoToque = Date.now();
      rotadorServicios.pausar('dedo', true);
    }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (tipo) {
      zonaSistema.addEventListener(tipo, function (e) {
        ultimoToque = Date.now();
        if (!e.touches.length) rotadorServicios.pausar('dedo', false);
      }, { passive: true });
    });

    // PC: un clic en el panel pausa y otro reanuda (sin contar enlaces y botones)
    zonaSistema.querySelector('.paneles').addEventListener('click', function (e) {
      if (vieneDeToque() || e.target.closest('a, button')) return;
      // Seleccionar texto no cuenta como clic
      if (window.getSelection && String(window.getSelection()).length) return;
      rotadorServicios.alternar('usuario');
    });
  }

  /* ---------- Testimonios (pila deslizable) ---------- */

  var pila = document.getElementById('pila');
  if (pila) {
    var tarjetas = [].slice.call(pila.querySelectorAll('.tarjeta'));
    var total = tarjetas.length;
    var actual = 0;
    var contador = document.getElementById('pila-contador');
    var contPuntos = document.getElementById('pila-puntos');
    var puntos = [];
    var rotadorTestimonios = null;

    tarjetas.forEach(function (t, i) {
      var p = el('button', 'punto-pila');
      p.type = 'button';
      p.setAttribute('aria-label', 'Ir al testimonio ' + (i + 1) + ' de ' + total);
      p.addEventListener('click', function () { irManual(i); });
      contPuntos.appendChild(p);
      puntos.push(p);
    });

    var pintarPila = function () {
      tarjetas.forEach(function (t, i) {
        var pos = (i - actual + total) % total;
        t.setAttribute('data-pos', String(Math.min(pos, 3)));
        t.setAttribute('aria-hidden', pos === 0 ? 'false' : 'true');
        if (pos === 0) t.removeAttribute('inert'); else t.setAttribute('inert', '');
      });
      puntos.forEach(function (p, i) { p.setAttribute('aria-current', String(i === actual)); });
      contador.textContent = (actual + 1) + ' de ' + total;
    };

    // El cambio automático no se anuncia a lectores de pantalla cada 7 s;
    // el cambio hecho a mano sí
    var irA = function (i, automatico) {
      contador.setAttribute('aria-live', automatico ? 'off' : 'polite');
      actual = (i + total) % total;
      pintarPila();
    };
    // Elegir a mano no detiene el cambio: el tiempo vuelve a empezar
    var irManual = function (i) {
      irA(i, false);
      if (rotadorTestimonios) rotadorTestimonios.reiniciar();
    };

    document.getElementById('pila-ant').addEventListener('click', function () { irManual(actual - 1); });
    document.getElementById('pila-sig').addEventListener('click', function () { irManual(actual + 1); });

    // Flechas del teclado mientras el foco está en la sección de testimonios
    var zonaTestimonios = document.getElementById('testimonios');
    zonaTestimonios.addEventListener('keydown', function (e) {
      if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); irManual(actual - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); irManual(actual + 1); }
    });

    if (total > 1) {
      rotadorTestimonios = crearRotador({
        // Testimonios cortos (14 a 28 palabras)
        duracion: 5000,
        observado: pila,
        umbral: 0.5,
        avanzar: function () { irA(actual + 1, true); },
        pintar: function (v) { contPuntos.style.setProperty('--avance', v.toFixed(4)); }
      });
    }

    // Deslizar con el dedo o arrastrar con el mouse
    var inicioX = null;
    pila.addEventListener('pointerdown', function (e) { inicioX = e.clientX; });
    var terminar = function (e) {
      if (inicioX === null) return;
      var dx = e.clientX - inicioX;
      inicioX = null;
      if (dx < -40) irManual(actual + 1);
      else if (dx > 40) irManual(actual - 1);
    };
    pila.addEventListener('pointerup', terminar);
    pila.addEventListener('pointercancel', function () { inicioX = null; });

    pintarPila();
  }

  /* ---------- Testimonios en audio ----------
     Al llegar al bloque los audios suenan solos, uno tras otro, y se
     pausan al salir de él. El botón de sonido los silencia (y se
     recuerda en este navegador).
     Los navegadores no dejan sonar audio hasta que la persona toca o
     hace clic en la página: si se bloquea, empieza en su primer toque
     o clic mientras el bloque esté en pantalla. Con movimiento
     reducido no hay reproducción automática. */

  var zonaAudios = document.getElementById('audios');
  if (zonaAudios) {
    var tarjetasAudio = [].slice.call(zonaAudios.querySelectorAll('.audio'));
    var audios = tarjetasAudio.map(function (t) { return t.querySelector('audio'); });
    var botonSonido = document.getElementById('audios-sonido');
    var aviso = document.getElementById('audios-aviso');
    var actualAudio = 0;
    var enPantalla = false;
    var autoTerminado = false; // ya sonaron los 3 o la persona tomó el control
    var esperandoGesto = false;
    var silenciado = false;
    try { silenciado = localStorage.getItem('jcm-audios-silencio') === '1'; } catch (e) {}

    function tiempo(s) {
      if (!isFinite(s)) return '0:00';
      s = Math.max(0, Math.round(s));
      return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
    }

    function pintarSonido() {
      audios.forEach(function (a) { a.muted = silenciado; });
      botonSonido.setAttribute('aria-pressed', String(silenciado));
      botonSonido.querySelector('.audios-sonido-texto').textContent = silenciado ? 'Activar sonido' : 'Silenciar';
      zonaAudios.classList.toggle('audios--silencio', silenciado);
    }

    function pintarAudio(i) {
      var a = audios[i];
      var t = tarjetasAudio[i];
      var sonando = !a.paused && !a.ended;
      t.classList.toggle('audio--sonando', sonando);
      var b = t.querySelector('.audio-play');
      b.setAttribute('aria-pressed', String(sonando));
      b.setAttribute('aria-label', (sonando ? 'Pausar' : 'Escuchar') + ' ' + t.getAttribute('data-nombre'));
      var p = a.duration ? a.currentTime / a.duration : 0;
      t.style.setProperty('--progreso', p.toFixed(4));
      t.querySelector('.audio-tiempo').textContent = sonando || a.currentTime ? tiempo(a.currentTime) + ' / ' + tiempo(a.duration) : tiempo(a.duration);
    }

    function pausarTodos(excepto) {
      audios.forEach(function (a) { if (a !== excepto && !a.paused) a.pause(); });
    }

    function reproducir(i) {
      actualAudio = i;
      var a = audios[i];
      pausarTodos(a);
      var promesa = a.play();
      if (promesa && promesa.catch) {
        promesa.then(function () {
          esperandoGesto = false;
          aviso.hidden = true;
        }).catch(function () {
          // Bloqueado por el navegador: se intenta en el primer gesto
          esperandoGesto = true;
          aviso.hidden = false;
        });
      }
    }

    function autoplay() {
      if (autoTerminado || movimientoReducido || !enPantalla) return;
      // En el inicio: espera a que se cierre el loader
      if (document.documentElement.classList.contains('cargando')) { setTimeout(autoplay, 300); return; }
      if (!audios[actualAudio].paused) return;
      reproducir(actualAudio);
    }

    audios.forEach(function (a, i) {
      ['play', 'pause', 'loadedmetadata', 'timeupdate'].forEach(function (ev) {
        a.addEventListener(ev, function () { pintarAudio(i); });
      });
      a.addEventListener('ended', function () {
        a.currentTime = 0;
        pintarAudio(i);
        if (i + 1 < audios.length && !autoTerminado) reproducir(i + 1);
        else { autoTerminado = true; actualAudio = 0; }
      });
      tarjetasAudio[i].querySelector('.audio-play').addEventListener('click', function () {
        autoTerminado = true; // desde aquí manda la persona
        esperandoGesto = false;
        aviso.hidden = true;
        if (a.paused) reproducir(i);
        else a.pause();
      });
      // Clic en la barra: salta a ese punto
      tarjetasAudio[i].querySelector('.audio-barra').addEventListener('click', function (e) {
        if (!a.duration) return;
        var r = this.getBoundingClientRect();
        a.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * a.duration;
        pintarAudio(i);
      });
      pintarAudio(i);
    });

    botonSonido.addEventListener('click', function () {
      silenciado = !silenciado;
      try { localStorage.setItem('jcm-audios-silencio', silenciado ? '1' : '0'); } catch (e) {}
      pintarSonido();
    });

    // Primer toque, clic o tecla en la página: si el navegador bloqueó el audio, arranca
    ['pointerdown', 'keydown'].forEach(function (tipo) {
      document.addEventListener(tipo, function (e) {
        if (!esperandoGesto || !enPantalla) return;
        if (e.target.closest && e.target.closest('#audios button')) return; // los botones ya actúan
        esperandoGesto = false;
        autoplay();
      }, true);
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entradas) {
        var e = entradas[0];
        enPantalla = e.isIntersecting && e.intersectionRatio >= 0.5;
        if (enPantalla) autoplay();
        else pausarTodos(null);
      }, { threshold: [0, 0.5] }).observe(zonaAudios);
    }

    // Con el video abierto o la pestaña oculta, los audios callan
    document.addEventListener('visibilitychange', function () { if (document.hidden) pausarTodos(null); });
    new MutationObserver(function () {
      if (document.documentElement.classList.contains('visor-abierto')) pausarTodos(null);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    pintarSonido();
  }

  /* ---------- Menú en celular ---------- */

  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('menu');

  function cerrarMenu() {
    if (!menu.classList.contains('abierto')) return;
    menu.classList.remove('abierto');
    toggle.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-abierto');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      toggle.setAttribute('aria-expanded', String(abierto));
      document.documentElement.classList.toggle('menu-abierto', abierto);
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) cerrarMenu(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('abierto')) { cerrarMenu(); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1000) cerrarMenu(); });
  }

  /* ---------- Enlaces internos con desplazamiento suave ----------
     Se hace aquí y no con scroll-behavior: smooth en el CSS, porque esa
     regla también suaviza los saltos internos de ScrollTrigger al
     recalcular y deja las escenas fijas en el lugar equivocado. */

  function posicionDe(destino) {
    var margen = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    var maximo = document.documentElement.scrollHeight - window.innerHeight;
    return Math.min(maximo, Math.max(0, destino.getBoundingClientRect().top + window.pageYOffset - margen));
  }
  function irASeccion(destino, comportamiento) {
    window.scrollTo({ top: posicionDe(destino), behavior: comportamiento });
  }
  var soltarRevision = null; // revisión del último enlace pulsado

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var destino = id && document.getElementById(id);
    if (!destino) return;
    e.preventDefault();
    if (soltarRevision) soltarRevision();
    irASeccion(destino, movimientoReducido ? 'auto' : 'smooth');
    // Si algo corta el recorrido (la página recalcula sus medidas a mitad
    // de camino), se termina de llegar cuando el scroll se detiene
    // (si la persona mueve la rueda o el dedo, manda ella y no se corrige)
    var soltar = function () {
      clearTimeout(revisar.t);
      window.removeEventListener('scroll', revisar);
      ['wheel', 'touchstart', 'keydown'].forEach(function (t) { window.removeEventListener(t, soltar); });
    };
    var revisar = function () {
      clearTimeout(revisar.t);
      revisar.t = setTimeout(function () {
        soltar();
        if (Math.abs(posicionDe(destino) - window.pageYOffset) > 4) irASeccion(destino, 'auto');
      }, 220);
    };
    window.addEventListener('scroll', revisar, { passive: true });
    ['wheel', 'touchstart', 'keydown'].forEach(function (t) { window.addEventListener(t, soltar, { passive: true }); });
    soltarRevision = soltar;
    revisar();
    if (history.pushState) history.pushState(null, '', '#' + id);
    // "Saltar al portafolio": el foco del teclado también pasa al destino
    if (a.classList.contains('saltar')) {
      if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
      destino.focus({ preventScroll: true });
    }
  });

  /* ---------- Encabezado: fondo al bajar, tema claro/oscuro y sección activa ---------- */

  var cabecera = document.getElementById('cabecera');
  if (cabecera && 'IntersectionObserver' in window) {
    // Fondo sólido cuando la página ya no está arriba del todo
    var centinela = el('div', 'centinela');
    centinela.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(centinela, document.body.firstChild);
    new IntersectionObserver(function (e) {
      cabecera.classList.toggle('cabecera--scroll', !e[0].isIntersecting);
    }).observe(centinela);

    // Tema oscuro cuando la franja del encabezado pasa sobre una sección oscura
    var oscuras = [].slice.call(document.querySelectorAll('[data-tema="oscuro"]'));
    var encima = {};
    var obsTema = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { encima[en.target.id] = en.isIntersecting; });
      var hayOscura = Object.keys(encima).some(function (k) { return encima[k]; });
      cabecera.classList.toggle('cabecera--oscura', hayOscura);
    }, { rootMargin: '-56px 0px -90% 0px' });
    oscuras.forEach(function (s) { obsTema.observe(s); });

    // Enlace activo según la sección que ocupa el centro de la pantalla
    var enlaces = [].slice.call(document.querySelectorAll('.menu a[href^="#"]'));
    var porId = {};
    enlaces.forEach(function (a) { porId[a.getAttribute('href').slice(1)] = a; });
    var obsSeccion = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        var a = porId[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          enlaces.forEach(function (x) { x.removeAttribute('aria-current'); });
          a.setAttribute('aria-current', 'true');
        } else if (a.getAttribute('aria-current')) {
          a.removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(porId).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) obsSeccion.observe(s);
    });
  }

  /* ---------- Formulario: abre WhatsApp con el mensaje listo ---------- */

  var formulario = document.getElementById('formulario');
  if (formulario) {
    var error = document.getElementById('formulario-error');
    var estado = document.getElementById('formulario-estado');
    var campos = [formulario.elements.nombre, formulario.elements.mensaje];

    campos.forEach(function (c) {
      c.addEventListener('input', function () {
        if (c.value.trim()) c.removeAttribute('aria-invalid');
      });
    });

    formulario.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = formulario.elements.nombre.value.trim();
      var negocio = formulario.elements.negocio.value.trim();
      var mensaje = formulario.elements.mensaje.value.trim();

      estado.textContent = '';
      var faltan = campos.filter(function (c) { return !c.value.trim(); });
      campos.forEach(function (c) {
        if (faltan.indexOf(c) === -1) c.removeAttribute('aria-invalid');
        else c.setAttribute('aria-invalid', 'true');
      });
      if (faltan.length) {
        error.hidden = false;
        faltan[0].focus();
        return;
      }
      error.hidden = true;

      var texto = 'Hola Juan, soy ' + nombre + (negocio ? ' de ' + negocio : '') + '. ' + mensaje;
      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
      window.open(url, '_blank', 'noopener');

      // No se confirma un envío: el mensaje se envía desde WhatsApp
      estado.appendChild(document.createTextNode('Abrimos WhatsApp con tu mensaje listo: solo falta presionar enviar allí. '));
      var alterno = el('a', '', 'Si no se abrió, toca aquí.');
      alterno.href = url;
      alterno.target = '_blank';
      alterno.rel = 'noopener';
      estado.appendChild(alterno);
    });
  }

  /* ---------- Año del pie de página ---------- */

  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
