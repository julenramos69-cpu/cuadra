norm();apply();
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const k=(e.target.dataset&&e.target.dataset.i)||'';if(k.startsWith('l.'))act('lsub');else if(k=='z.q')geocode()});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
if('serviceWorker' in navigator&&!NAT.native&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
watch();render();loadFiles();
