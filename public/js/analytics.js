/* GA4 and Matomo (cookieless), the same two the previous jurisbranded.com used. Real domain only, after the page has loaded. */
(() => {
  if (!/^(www\.)?jurisbranded\.com$/.test(location.hostname)) return;
  const add = src => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); };
  window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date()); window.gtag('config', 'G-1RMT2P6LYM');
  window._paq = window._paq || [];
  window._paq.push(['disableCookies'], ['trackPageView'], ['enableLinkTracking'], ['setTrackerUrl', 'https://matomo.jurisbranded.com/matomo.php'], ['setSiteId', '9']);
  const go = () => { add('https://www.googletagmanager.com/gtag/js?id=G-1RMT2P6LYM'); add('https://matomo.jurisbranded.com/matomo.js'); };
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 3000 }) : setTimeout(go, 1500));
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
})();
