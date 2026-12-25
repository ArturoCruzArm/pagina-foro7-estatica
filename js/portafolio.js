// portafolio.js — Fichas de eventos cubiertos por Foro 7, leídas de Supabase (rpc portafolio_publico).
// Uso: <ul class="eventos" id="portafolio" data-tipo="xv|boda|graduacion"></ul>, con los estilos de portada.css
(function () {
  var SB = 'https://nzpujmlienzfetqcgsxz.supabase.co';
  var K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56cHVqbWxpZW56ZmV0cWNnc3h6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2ODYzMzYsImV4cCI6MjA5MDI2MjMzNn0.xl3lsb-KYj5tVLKTnzpbsdEGoV9ySnswH4eyRuyEH1s';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var hoy = new Date().toLocaleDateString('en-CA');
  function fecha(d) { return d ? new Date(d + 'T12:00:00').toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }) : ''; }
  function videos(e) { return Array.isArray(e.videos) ? e.videos : []; }
  function enlace(url, texto, nombre) {
    return /^https?:/.test(url || '') ? '<a class="enlace" target="_blank" rel="noopener" href="' + esc(url) + '" aria-label="' + esc(texto + ' de ' + nombre) + '">' + esc(texto) + '</a>' : '';
  }
  function ficha(e) {
    var nombre = String(e.nombre || 'Evento').replace(/^(XV( Años)?|Boda|Invitación)\s+(de\s+)?/i, '');
    return '<li>' + (e.portada_url ? '<img loading="lazy" decoding="async" width="400" height="500" src="' + esc(e.portada_url) + '" alt="' + esc(e.nombre) + '">' : '<div class="sin-foto"></div>') +
      '<h3>' + esc(nombre) + '</h3><p class="fecha">' + esc(fecha(e.fecha)) + '</p><p>' +
      enlace(e.url_album || e.url_selector, 'Fotos', nombre) + enlace(e.url_invitacion, 'Invitación', nombre) +
      videos(e).map(function (v, i) { return enlace(v.url, v.titulo || 'Video ' + (i + 1), nombre); }).join('') + '</p></li>';
  }
  // El mismo evento a veces está capturado dos veces: misma fecha e invitación. Se queda el que tiene más videos.
  function sinRepetir(lista) {
    var vistos = {}, l = [];
    lista.forEach(function (e) {
      var k = e.fecha && e.url_invitacion ? e.fecha + e.url_invitacion : '';
      if (k && k in vistos) { if (videos(e).length > videos(l[vistos[k]]).length) l[vistos[k]] = e; return; }
      if (k) vistos[k] = l.length;
      l.push(e);
    });
    return l;
  }
  function iniciar(el) {
    var aviso = function (t) { el.innerHTML = '<li class="estado">' + t + '</li>'; };
    fetch(SB + '/rest/v1/rpc/portafolio_publico', { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_tipo: el.getAttribute('data-tipo') || null }) })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (lista) {
        // Solo eventos ya realizados (sin fecha = ya realizado); los futuros no se muestran.
        var l = sinRepetir(lista.filter(function (e) { return !e.fecha || e.fecha <= hoy; }));
        if (!l.length) return aviso('Aún no hay eventos aquí.');
        el.innerHTML = l.map(ficha).join('');
        // Si una portada ya no existe, queda el recuadro de color en vez del ícono roto
        el.querySelectorAll('img').forEach(function (i) { i.addEventListener('error', function () { var d = document.createElement('div'); d.className = 'sin-foto'; i.replaceWith(d); }); });
      })
      .catch(function () { aviso('No pudimos cargar la lista. Recarga la página o pídenos ejemplos por WhatsApp.'); });
  }
  document.querySelectorAll('#portafolio[data-tipo]').forEach(iniciar);
})();
