const NAT={native:!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()),ios:/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android:/Android/i.test(navigator.userAgent),standalone:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true};
let DIP=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();DIP=e;if(V=='ajustes'&&!SUB)render()});
function feats(){const np='Notification' in window?Notification.permission:'na',mic=!!(window.MediaRecorder&&navigator.mediaDevices);return [
 ['Avisos, agenda, timer y archivos','Se guardan en este dispositivo y funcionan sin conexión.',window.indexedDB&&window.localStorage?'ok':'no'],
 ['Alarmas con la app abierta','Suenan solo mientras Cuadra está abierta y visible.','part'],
 ['Alarmas con la app cerrada',NAT.native?'Falta conectar el plugin de notificaciones locales.':'Requiere la versión nativa (notificaciones locales programadas).',NAT.native?'part':'no'],
 ['Notificaciones del sistema',NAT.ios&&!NAT.standalone?'En iPhone solo funcionan con Cuadra añadida a la pantalla de inicio (iOS 16.4 o superior).':'Permiso: '+({granted:'concedido',denied:'denegado',default:'sin pedir',na:'no disponible'}[np]),np=='granted'?'ok':np=='denied'||np=='na'?'no':'part'],
 ['GPS con la app abierta','Se comprueba tu posición solo mientras Cuadra está abierta.',navigator.geolocation?'part':'no'],
 ['Geovallas con la app cerrada','Requiere un plugin nativo de geolocalización en segundo plano.','no'],
 ['Mapa de referencia','Usa OpenStreetMap y necesita conexión.',navigator.onLine?'ok':'part'],
 ['Grabar audio',mic?'Pide permiso de micrófono la primera vez.':'Este navegador no puede grabar audio.',mic?'ok':'no'],
 ['Widgets de pantalla de inicio','Aquí solo hay vista previa; los reales son código nativo en Android e iOS.','no'],
 ['Cuenta','Modo local/demo: sin servidor, la cuenta vive solo en este dispositivo.','part']]}
function vEstado(){const P={ok:['FUNCIONA','#1f9d55','#fff'],part:['PARCIAL','#f5b942','#111'],no:['NO AQUÍ','#f0449a','#fff']};
 return back('Qué funciona aquí')+`<p class="mu">Entorno: ${NAT.native?'app nativa':NAT.standalone?'app instalada (PWA)':'navegador'} · ${NAT.ios?'iPhone/iPad':NAT.android?'Android':'otro'}</p>${feats().map(([a,b,c])=>`<div class="card"><div class="rowh"><b>${a}</b><em class="pr" style="background:${P[c][1]};color:${P[c][2]}">${P[c][0]}</em></div><small style="font-size:.75rem">${b}</small></div>`).join('')}${DIP?'<button class="big" data-a="pwa">Instalar Cuadra</button>':!NAT.standalone&&!NAT.native?`<div class="note">${NAT.ios?'Para instalarla: toca Compartir y luego Añadir a pantalla de inicio.':'Para instalarla: menú del navegador y Instalar aplicación.'}</div>`:''}`}
