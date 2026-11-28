/* Gestion des cookies : tarteaucitron.js (https://tarteaucitron.io) */
(function () {
  var en = document.documentElement.lang === 'en';
  var privacy = en ? 'legal-notice.html' : 'mentions-legales.html';
  if (!window.tarteaucitron) return;

  tarteaucitron.init({
    privacyUrl: privacy,
    readmoreLink: privacy,
    hashtag: '#tarteaucitron',
    cookieName: 'tarteaucitron',
    orientation: 'bottom',
    groupServices: false,
    showAlertSmall: false,
    cookieslist: false,
    showIcon: true,
    iconPosition: 'BottomLeft',
    removeCredit: false,
    moreInfoLink: true,
    mandatory: false
  });

  /* ---- Mesure d'audience ----
     Service déclaré pour que la bannière s'affiche sur toutes les pages.
     Pour activer réellement Google Analytics 4, collez votre identifiant (G-XXXXXXXXXX) ci-dessous.
     Tant que GA_ID est vide, accepter ne déclenche aucun suivi. */
  var GA_ID = '';
  tarteaucitron.services.audience = {
    key: 'audience',
    type: 'analytic',
    name: en ? 'Audience measurement' : 'Mesure d’audience',
    needConsent: true,
    cookies: ['_ga', '_gid'],
    uri: 'https://policies.google.com/privacy',
    js: function () {
      if (!GA_ID) return;
      var s = document.createElement('script');
      s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', GA_ID, { anonymize_ip: true });
    },
    fallback: function () {}
  };
  (tarteaucitron.job = tarteaucitron.job || []).push('audience');

  /* Lien « Gérer les cookies » en bas de page */
  var lg = document.querySelector('.legal');
  if (lg) {
    var a = document.createElement('a');
    a.href = '#tarteaucitron'; a.className = 'ccm';
    a.textContent = en ? 'Manage cookies' : 'Gérer les cookies';
    lg.insertBefore(a, lg.children[1] || null);
  }
})();
