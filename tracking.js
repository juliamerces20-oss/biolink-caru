/* ─────────────────────────────────────────────────────────────
   tracking.js — Dra. Caru Moreno · Biolink Tracking
   Meta Pixel + GA4 (when available)
   ───────────────────────────────────────────────────────────── */

/* ── Meta Pixel ──────────────────────────────────────────────── */
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');

fbq('init', '1123501681491774');
fbq('track', 'PageView');

/* ── WhatsApp Click Tracking ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
  var waLinks = document.querySelectorAll('a[href*="wa.me"]');

  waLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      /* Identifica a página e o serviço de interesse */
      var pageName = document.title || 'biolink';
      var service  = 'geral';

      if (pageName.indexOf('Lips')     !== -1) service = 'lips_signature';
      if (pageName.indexOf('Skin')     !== -1) service = 'skin_signature';
      if (pageName.indexOf('Botoclub') !== -1) service = 'botoclub';
      if (pageName.indexOf('Tempo')    !== -1) service = 'campanha_o_tempo_e_agora';

      /* Meta Pixel — Contact event */
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Contact', {
          content_name: service,
          content_category: 'whatsapp_click'
        });
      }

      /* GA4 — custom event (dispara se gtag existir) */
      if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
          event_category: 'engagement',
          event_label: service,
          page_title: pageName
        });
      }

      /* Pequeno delay para garantir que o evento dispare antes do redirect */
      if (!link.getAttribute('target') || link.getAttribute('target') === '_self') {
        e.preventDefault();
        setTimeout(function () {
          window.location.href = link.href;
        }, 300);
      }
    });
  });
});
