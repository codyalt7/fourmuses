// Meta (Facebook) Pixel. Paste the Pixel ID from Meta Events Manager below.
// Leave it empty and nothing loads.
var FM_META_PIXEL_ID = '1697009458811713';

(function () {
  if (!FM_META_PIXEL_ID) { window.fmTrack = function () {}; return; }
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', FM_META_PIXEL_ID);
  fbq('track', 'PageView');
  window.fmTrack = function (event, data) { fbq('track', event, data || {}); };
})();
