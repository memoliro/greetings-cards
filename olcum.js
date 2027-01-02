/* Google Analytics. Card links carry names after the #, so Google is only ever given the page address without it.
   Not counted: the card inside the tool (?g) and copies of the site on other addresses. Ads features are off. */
(()=>{if(!/(^|\.)(tebrikdavet\.com|jsm-tools\.com)$/.test(location.hostname)||/[?&]g\b/.test(location.search))return;
const ID='G-532Y3XYMSJ',page=()=>location.origin+location.pathname;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('set',{page_location:page(),page_referrer:document.referrer.split(/[?#]/)[0],allow_google_signals:false,allow_ad_personalization_signals:false});
gtag('js',new Date());gtag('config',ID,{page_location:page()});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s)})();
