/**
 * Cookie consent for Google Analytics and the Meta Pixel. Must load BEFORE the Google tag.
 * - Visitors in the UK, Europe and Canada (by device time zone) are asked first. Until they accept,
 *   Google gets consent mode "denied" (no cookies) and the Meta Pixel does not load.
 * - Elsewhere tracking is on by default. Everyone can change their choice with any [data-cookie-settings] button.
 */
(function () {
  var KEY = 'pw-consent', root = document.documentElement, bar = null, queue = [];
  var read = function () { try { var v = JSON.parse(localStorage.getItem(KEY)); return v && Date.now() - v.t < 15552e6 ? v.v : null; } catch (e) { return null; } };
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var ask = !tz || /^(Europe\/|Canada\/|GB$|Eire$|UTC$|Etc\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)|Asia\/Nicosia|Asia\/Famagusta|Africa\/Ceuta|America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Whitehorse|Yellowknife|Iqaluit|Goose_Bay|Glace_Bay|Thunder_Bay|Nipigon|Rainy_River|Swift_Current|Dawson|Dawson_Creek|Fort_Nelson|Creston|Inuvik|Cambridge_Bay|Rankin_Inlet|Resolute|Atikokan|Blanc-Sablon|Pangnirtung))/.test(tz);
  var choice = read(), on = choice ? choice === 'yes' : !ask;
  var modes = function (v) { return { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v }; };

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', modes(on ? 'granted' : 'denied'));
  if (!on) window.gtag('set', 'ads_data_redaction', true);

  /** Run fn now if tracking is allowed, otherwise as soon as the visitor accepts. */
  window.pwConsent = { granted: function () { return on; }, whenGranted: function (fn) { if (on) fn(); else queue.push(fn); } };

  function clearCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gcl|_fbp|_fbc)/.test(n)) ['', ';domain=' + host, ';domain=.' + host].forEach(function (d) { document.cookie = n + '=;path=/;max-age=0' + d; });
    });
  }
  function decide(v) {
    var was = on; on = v === 'yes';
    try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
    window.gtag('consent', 'update', modes(on ? 'granted' : 'denied'));
    close();
    if (on) { window.gtag('set', 'ads_data_redaction', false); queue.splice(0).forEach(function (fn) { fn(); }); }
    else { clearCookies(); if (was) location.reload(); }
  }
  function close() { if (bar) { bar.remove(); bar = null; root.classList.remove('pw-asking'); } }
  function open(focus) {
    if (bar) return;
    bar = document.createElement('section');
    bar.className = 'pw-cc'; bar.setAttribute('aria-label', 'Cookie choices'); bar.tabIndex = -1;
    bar.innerHTML = '<p><strong>Can we use cookies?</strong> We use Google Analytics and the Meta Pixel to see which pages and ads work, and to show our ads to people who visited. The site works either way. <a href="/privacy-policy/#cookies">Read more</a></p><div><button type="button" data-v="no">Reject</button><button type="button" data-v="yes">Accept</button></div>';
    bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) decide(b.dataset.v); });
    document.body.appendChild(bar); root.classList.add('pw-asking');
    if (focus) bar.focus();
  }
  var css = document.createElement('style');
  css.textContent = '.pw-cc{position:fixed;z-index:200;left:16px;bottom:16px;width:min(370px,calc(100vw - 32px));padding:18px 20px;border-radius:18px;background:#fff;color:#142010;border:1px solid #cfd9c7;box-shadow:0 18px 50px -12px rgba(20,32,16,.4);font-size:15px;line-height:1.5;text-align:left;box-sizing:border-box}.pw-cc:focus{outline:none}.pw-cc p{margin:0 0 14px;max-width:none}.pw-cc a{color:#2f7a12;text-decoration:underline}.pw-cc div{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pw-cc button{min-height:46px;border-radius:999px;border:0;background:#142010;color:#fff;font-family:inherit;font-weight:600;font-size:15px;cursor:pointer}.pw-cc button:hover{background:#2c4023}.pw-cc button:focus-visible{outline:3px solid #ff9a1a;outline-offset:2px}.pw-asking .dock,.pw-asking .whatsapp-widget{display:none!important}@media(max-width:600px){.pw-cc{left:0;bottom:0;width:100%;border-radius:18px 18px 0 0;padding:16px 18px calc(16px + env(safe-area-inset-bottom));font-size:14.5px}}[data-cookie-settings]{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}';
  document.head.appendChild(css);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-cookie-settings]')) open(true); });
  var start = function () { if (ask && !choice) open(false); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
