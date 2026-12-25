// Portada nueva de Foro 7: menú, visor de fotos, video, formulario y cookies.
(function () {
  var $ = function (s) { return document.querySelector(s); };
  document.documentElement.classList.remove('sin-js');

  // Las secciones que antes vivían en la portada ahora tienen su propia página
  var mudadas = { '#invitaciones': 'invitaciones.html', '#referidos': 'referidos.html', '#pyme': 'empresas.html' };
  if ($('.entrada') && mudadas[location.hash]) { location.replace(mudadas[location.hash]); return; }

  // Menú en celular
  var boton = $('.menu-boton'), menu = $('.menu');
  function abrirMenu(si) {
    menu.classList.toggle('abierto', si);
    boton.setAttribute('aria-expanded', si);
    boton.textContent = document.documentElement.lang === 'en' ? (si ? 'Close' : 'Menu') : (si ? 'Cerrar' : 'Menú');
  }
  boton.addEventListener('click', function () { abrirMenu(!menu.classList.contains('abierto')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); boton.focus(); }
  });

  // En celular los paquetes se ven cerrados, para comparar precios sin tanto deslizar
  if (matchMedia('(max-width: 899px)').matches) document.querySelectorAll('.incluye').forEach(function (d) { d.open = false; });

  var imprimir = $('#imprimir');
  if (imprimir) imprimir.addEventListener('click', function () { window.print(); });

  // Visor de fotos
  var visor = $('.visor');
  if (visor) {
    var img = visor.querySelector('img'), grupo = [], actual = 0;
    var mostrar = function (i) {
      actual = (i + grupo.length) % grupo.length;
      var f = grupo[actual];
      img.src = f.dataset.grande;
      img.alt = f.querySelector('img').alt;
    };
    document.querySelectorAll('[data-grupo]').forEach(function (g) {
      var fotos = Array.prototype.slice.call(g.querySelectorAll('.foto'));
      fotos.forEach(function (f, i) {
        f.addEventListener('click', function () { grupo = fotos; mostrar(i); visor.showModal(); });
      });
    });
    visor.querySelector('.cerrar').addEventListener('click', function () { visor.close(); });
    visor.querySelector('.antes').addEventListener('click', function () { mostrar(actual - 1); });
    visor.querySelector('.despues').addEventListener('click', function () { mostrar(actual + 1); });
    visor.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') mostrar(actual - 1);
      if (e.key === 'ArrowRight') mostrar(actual + 1);
    });
    var x0 = null;
    visor.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    visor.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 50) mostrar(actual + (d < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // El video de YouTube solo se carga al tocarlo
  document.querySelectorAll('button.video').forEach(function (video) { video.addEventListener('click', function () {
    var caja = document.createElement('div');
    caja.className = 'video';
    caja.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + video.dataset.video + '?autoplay=1" title="' + video.dataset.titulo + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    video.replaceWith(caja);
  }); });

  // Formulario: arma el mensaje y abre WhatsApp
  var forma = $('#cotizar');
  if (forma) {
    var fecha = forma.elements.fecha, hoy = new Date();
    if (fecha) fecha.min = new Date(hoy - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = forma.elements, t = 'Hola, soy ' + v.nombre.value.trim();
      if (v.negocio && v.negocio.value.trim()) t += ', de ' + v.negocio.value.trim();
      t += '. Quiero cotizar: ' + v.evento.value + '.';
      if (fecha) t += '\nFecha: ' + (fecha.value ? fecha.value.split('-').reverse().join('/') : 'por definir') + '.';
      if (v.mensaje.value.trim()) t += '\n' + v.mensaje.value.trim();
      // Con un enlace real, gtag-foro7.js lo cuenta igual que los demás clics a WhatsApp
      var a = document.createElement('a');
      a.href = 'https://wa.me/5214779203776?text=' + encodeURIComponent(t);
      a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Enviar por WhatsApp'; a.hidden = true;
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  // Copiar el recado de referidos
  var copiar = $('#copiar');
  if (copiar) copiar.addEventListener('click', function () {
    navigator.clipboard.writeText($('.recado').textContent.trim()).then(function () { copiar.textContent = 'Mensaje copiado'; }, function () { copiar.textContent = 'Mantén presionado el texto para copiarlo'; });
  });

  // Cookies y botón fijo: nunca los dos a la vez
  var aviso = $('.cookies'), fijo = $('.fijo'), tapado = {};
  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function pintar() {
    var alguno = Object.keys(tapado).some(function (k) { return tapado[k]; });
    fijo.classList.toggle('ver', aviso.hidden && !alguno);
  }
  aviso.hidden = !!leer('cookie_consent');
  aviso.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var si = b.value === 'si';
    guardar('cookie_consent', si ? 'accepted' : 'declined');
    if (si) {
      guardar('analytics_consent', 'granted');
      if (window.gtag) gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted' });
    }
    aviso.hidden = true;
    pintar();
  });
  if ('IntersectionObserver' in window) {
    var ojo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { tapado[e.target.dataset.sinFijo] = e.isIntersecting; });
      pintar();
    });
    // Empieza oculto hasta saber qué hay en pantalla, para que no parpadee al abrir
    document.querySelectorAll('[data-sin-fijo]').forEach(function (e) { tapado[e.dataset.sinFijo] = true; ojo.observe(e); });
  }
  pintar();
})();
