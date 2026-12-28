/* Etiqueta de Google (GA4 + Google Ads) para todas las páginas de invitados.org.
   - Carga GA4 con modo de consentimiento si la página no la trae ya.
   - Mide cada clic a WhatsApp como evento "whatsapp_click" (marcar como evento clave en GA4 e importarlo en Google Ads).
   - Si la visita viene de un anuncio de Google (gclid), agrega "· vía Google" al mensaje de WhatsApp
     para que sepas que ese contacto vino de la publicidad y lo anotes en el panel.
   Para la conversión directa de Google Ads, pon aquí el ID AW-… y la etiqueta de conversión cuando la crees. */
(function () {
  var GA_ID = 'G-E62DCG5M7D';
  var ADS_ID = '';            // p. ej. 'AW-1234567890'
  var ADS_WA_LABEL = '';      // etiqueta de la conversión "Clic a WhatsApp"

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 });
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true, cookie_flags: 'SameSite=None;Secure' });
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  if (ADS_ID) gtag('config', ADS_ID);
  if (localStorage.getItem('analytics_consent') === 'granted' || localStorage.getItem('cookie_consent') === 'accepted') {
    gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted' });
  }

  // Origen Google Ads: guardar gclid 90 días
  try {
    var gclid = new URLSearchParams(location.search).get('gclid');
    if (gclid) localStorage.setItem('f7_gclid', JSON.stringify({ v: gclid, t: Date.now() }));
    var g = JSON.parse(localStorage.getItem('f7_gclid') || 'null');
    var deGoogle = g && Date.now() - g.t < 90 * 864e5;
  } catch (e) { deGoogle = false; }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"]');
    if (!a) return;
    var pagina = (location.pathname.replace(/\/$/, '/index').split('/').pop() || 'index').replace('.html', '');
    gtag('event', 'whatsapp_click', { event_category: 'conversion', event_label: pagina, link_text: (a.textContent || '').trim().slice(0, 60), origen: deGoogle ? 'google_ads' : 'otro' });
    if (ADS_ID && ADS_WA_LABEL) gtag('event', 'conversion', { send_to: ADS_ID + '/' + ADS_WA_LABEL });
    if (deGoogle) {
      try {
        var u = new URL(a.href), t = u.searchParams.get('text') || 'Hola, me interesa cotizar';
        if (t.indexOf('vía Google') < 0) a.href = u.origin + u.pathname + '?text=' + encodeURIComponent(t + ' · vía Google');
      } catch (err) {}
    }
  }, true);
})();

/* Medidor de Meta (conjunto de datos "Foro 7 claude").
   - Solo se carga si la persona aceptó las cookies, y solo en invitados.org.
   - Registra: visita (PageView), ver la cotización (ViewContent) y clic a WhatsApp (Contact).
   - autoConfig apagado: no recoge por su cuenta botones ni datos de formularios. */
(function () {
  var META_ID = '1736960560525177', listo = false;
  if (location.hostname !== 'invitados.org') return;

  function acepto() { try { return localStorage.getItem('cookie_consent') === 'accepted'; } catch (e) { return false; } }
  function iniciar() {
    if (listo || !acepto()) return;
    listo = true;
    if (!window.fbq) {
      var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!window._fbq) window._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      var s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/es_LA/fbevents.js';
      document.head.appendChild(s);
    }
    fbq('set', 'autoConfig', false, META_ID);
    fbq('init', META_ID);
    fbq('track', 'PageView');
    if (/^\/cotizacion(\.html)?\/?$/.test(location.pathname)) fbq('track', 'ViewContent', { content_name: 'Cotización 2027', content_category: 'paquetes' });
  }

  iniciar();
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    // portada.js guarda la respuesta del aviso antes de que el clic llegue aquí
    if (e.target.closest('.cookies button')) return iniciar();
    if (listo && e.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"]')) {
      fbq('track', 'Contact', { content_name: location.pathname });
    }
  });
})();
