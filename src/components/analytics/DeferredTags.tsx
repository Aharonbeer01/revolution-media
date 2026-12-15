/*
 * Google Tag Manager (Google Ads and the GTM tags) and Microsoft Clarity load on
 * the visitor's first scroll, tap, click or key press, or after 8 seconds,
 * whichever comes first. They set third-party cookies (the GA4 tag is linked
 * to Google Ads, so gtag.js sets them too), so all of them load after the page
 * is usable. The gtag() calls in RootHeadTags queue until gtag.js arrives.
 * Visitors who leave within 8 seconds without touching the page are not counted.
 */
// Google Tag Manager, then GA4 gtag.js, then Clarity.
const GTM_ID = "GTM-PBJB87C6";
const CLARITY_ID = "yidnqamvoe";

const loader = `(function(){var done=0,ev=["scroll","pointerdown","keydown","touchstart"];
function go(){if(done)return;done=1;ev.forEach(function(e){removeEventListener(e,go,{passive:true})});
var g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id=G-0E82RYW396";document.head.appendChild(g);
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");}
ev.forEach(function(e){addEventListener(e,go,{passive:true})});setTimeout(go,8000);})();`;

export function DeferredTags() {
  return <script id="deferred-tags" dangerouslySetInnerHTML={{ __html: loader }} />;
}
