/* Etiqueta de Google (GA4 + Google Ads) para todas las páginas de invitados.org.
   - Carga GA4 con modo de consentimiento si la página no la trae ya.
   - Mide cada clic a WhatsApp como evento "whatsapp_click" (marcar como evento clave en GA4 e importarlo en Google Ads).
   - Si la visita viene de un anuncio de Google (gclid), agrega "· vía Google" al mensaje de WhatsApp
     para que sepas que ese contacto vino de la publicidad y lo anotes en el panel.
   Para la conversión directa de Google Ads, pon aquí el ID AW-… y la etiqueta de conversión cuando la crees. */
(function () {
  var GA_ID = 'G-HFZH4ZTGFT';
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
