// portafolio.js — Fichas de eventos cubiertos por Foro 7, leídas de Supabase (rpc portafolio_publico).
// Uso: <div id="portafolio" data-tipo="xv|boda|graduacion"></div> + <script src="js/portafolio.js" defer></script>
(function () {
  var SB = 'https://nzpujmlienzfetqcgsxz.supabase.co';
  var K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56cHVqbWxpZW56ZmV0cWNnc3h6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2ODYzMzYsImV4cCI6MjA5MDI2MjMzNn0.xl3lsb-KYj5tVLKTnzpbsdEGoV9ySnswH4eyRuyEH1s';
  var NOMBRE = { xv: 'XV Años', boda: 'Boda', graduacion: 'Graduación', cumpleanos: 'Cumpleaños', otro: 'Evento' };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var hoy = new Date().toISOString().slice(0, 10);
  var css = '' +
    '.pf-bar{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:0 0 28px}' +
    '.pf-bar button{background:transparent;border:1px solid #d4af37;color:#d4af37;padding:9px 22px;border-radius:30px;font:600 .85rem Montserrat,sans-serif;cursor:pointer}' +
    '.pf-bar button.on{background:#d4af37;color:#0a0a0f}' +
    '.pf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:22px}' +
    '.pf-card{background:#14141c;border:1px solid #2a2a35;border-radius:14px;overflow:hidden;display:flex;flex-direction:column}' +
    '.pf-cover{aspect-ratio:4/5;background:linear-gradient(150deg,#2a2233,#0a0a0f);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}' +
    '.pf-cover img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.pf-cover .ini{font:500 4rem "Cormorant Garamond",serif;color:#d4af37;opacity:.8}' +
    '.pf-cover .tag{position:absolute;top:12px;left:12px;background:rgba(10,10,15,.75);color:#d4af37;font:600 .7rem Montserrat,sans-serif;padding:4px 10px;border-radius:20px;letter-spacing:.05em;text-transform:uppercase}' +
    '.pf-body{padding:16px 16px 18px;display:flex;flex-direction:column;gap:6px;flex:1}' +
    '.pf-body h3{font:600 1.35rem "Cormorant Garamond",serif;color:#fff;margin:0}' +
    '.pf-body .f{font:400 .8rem Montserrat,sans-serif;color:#9a9aa8}' +
    '.pf-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:10px}' +
    '.pf-links a{flex:1 1 auto;text-align:center;text-decoration:none;font:600 .78rem Montserrat,sans-serif;padding:9px 10px;border-radius:8px;border:1px solid #d4af37;color:#d4af37;white-space:nowrap}' +
    '.pf-links a.p{background:#d4af37;color:#0a0a0f}' +
    '.pf-links a.yt{border-color:#e33;color:#f66}' +
    '.pf-vacio{text-align:center;color:#9a9aa8;font:400 .95rem Montserrat,sans-serif;padding:30px}';

  function fecha(d) { return d ? new Date(d + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; }

  function ficha(e) {
    var ini = (e.nombre || '?').replace(/^(XV( Años)?|Boda( de)?|Graduación)\s*/i, '').trim().charAt(0).toUpperCase();
    var fotos = e.url_album || e.url_selector;
    var vids = Array.isArray(e.videos) ? e.videos : [];
    return '<article class="pf-card">' +
      '<div class="pf-cover">' + (e.portada_url ? '<img loading="lazy" src="' + esc(e.portada_url) + '" alt="' + esc(e.nombre) + '">' : '<span class="ini">' + esc(ini) + '</span>') +
      '<span class="tag">' + esc(NOMBRE[e.tipo] || 'Evento') + '</span></div>' +
      '<div class="pf-body"><h3>' + esc(e.nombre) + '</h3><div class="f">' + esc(fecha(e.fecha)) + '</div>' +
      '<div class="pf-links">' +
      (fotos ? '<a class="p" target="_blank" rel="noopener" href="' + esc(fotos) + '">Ver fotos</a>' : '') +
      (e.url_invitacion ? '<a target="_blank" rel="noopener" href="' + esc(e.url_invitacion) + '">Invitación</a>' : '') +
      vids.map(function (v, i) { return '<a class="yt" target="_blank" rel="noopener" href="' + esc(v.url) + '">▶ ' + esc(v.titulo || ('Video ' + (i + 1))) + '</a>'; }).join('') +
      '</div></div></article>';
  }

  function iniciar(el) {
    var tipo = el.getAttribute('data-tipo');
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    el.innerHTML = '<div class="pf-vacio">Cargando eventos…</div>';
    fetch(SB + '/rest/v1/rpc/portafolio_publico', { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_tipo: tipo || null }) })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (lista) {
        var pasados = lista.filter(function (e) { return e.fecha && e.fecha < hoy; });
        var proximos = lista.filter(function (e) { return !e.fecha || e.fecha >= hoy; }).reverse();
        var ver = pasados.length ? 'pasados' : 'proximos';
        function pintar() {
          var l = ver === 'pasados' ? pasados : proximos;
          el.innerHTML = '<div class="pf-bar"><button data-v="pasados" class="' + (ver === 'pasados' ? 'on' : '') + '">Eventos pasados (' + pasados.length + ')</button>' +
            '<button data-v="proximos" class="' + (ver === 'proximos' ? 'on' : '') + '">Próximos (' + proximos.length + ')</button></div>' +
            (l.length ? '<div class="pf-grid">' + l.map(ficha).join('') + '</div>' : '<div class="pf-vacio">Aún no hay eventos aquí.</div>');
          el.querySelectorAll('.pf-bar button').forEach(function (b) { b.onclick = function () { ver = b.getAttribute('data-v'); pintar(); }; });
        }
        pintar();
      })
      .catch(function () { el.innerHTML = '<div class="pf-vacio">No se pudieron cargar los eventos.</div>'; });
  }
  function go() { document.querySelectorAll('[data-tipo]#portafolio, .portafolio[data-tipo]').forEach(iniciar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
