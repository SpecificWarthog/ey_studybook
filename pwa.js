/* Offline readiness means the installed service worker controls this page. */
(()=>{
  let status='Preparing offline access…';
  const set=s=>{status=s;window.paintOfflineStatus();};
  window.paintOfflineStatus=()=>{
    const target=document.getElementById('pwa-status');
    if(target)target.textContent=navigator.serviceWorker?.controller?(navigator.onLine?'Ready offline ✓':'Offline · stored studybook ✓'):status;
  };
  addEventListener('online',window.paintOfflineStatus);addEventListener('offline',window.paintOfflineStatus);
  if(!('serviceWorker' in navigator)){set('Offline installation needs a supported browser and HTTPS.');return;}
  navigator.serviceWorker.addEventListener('controllerchange',window.paintOfflineStatus);
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(async reg=>{
    await navigator.serviceWorker.ready;
    set(navigator.serviceWorker.controller?'Ready offline ✓':'Offline files downloaded. Reload once to enable offline access.');
  }).catch(err=>{console.warn(err);set('Offline files could not be prepared. Connect to the internet and reload.');});
  window.paintOfflineStatus();
})();
