(function(){
  'use strict';
  var url;
  try { url = new URL(window.SAI_PORTAL.url); } catch (_) { return; }
  if (url.protocol !== 'https:' || !['sites.google.com','script.google.com'].includes(url.hostname)) return;
  document.querySelectorAll('[data-portal-link]').forEach(function(a){ a.href=url.href; a.target='_blank'; a.rel='noopener noreferrer'; a.hidden=false; });
  document.querySelectorAll('[data-portal-status]').forEach(function(p){ p.textContent='Sign in with the Google account invited by Sai’s parents.'; });
})();
