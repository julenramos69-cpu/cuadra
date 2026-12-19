// Adjuntos y grabación de audio
const MAXF=25*1048576;
function addFiles(l,day,note){const bad=[];[...l].forEach(x=>{if(x.size>MAXF){bad.push(x.name);return}const r={id:uid(),name:x.name,type:x.type||'application/octet-stream',size:x.size,day,note:note||'',blob:x};FILES.push(r);dbop('readwrite',s=>s.put(r)).catch(idbErr)});if(bad.length)toast('Demasiado grande (máx. 25 MB): '+bad.join(', '));render()}
async function dl(id){const f=FILES.find(x=>x.id==id);if(f)await saveBlob(f.blob,f.name)}
async function rec(){if(REC){REC.stop();return}
 if(!(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){toast('Este navegador no puede grabar audio. Adjunta un audio ya grabado.');return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t)),ch=[],r=new MediaRecorder(st,mt?{mimeType:mt}:undefined);REC=r;
  r.ondataavailable=e=>e.data.size&&ch.push(e.data);
  r.onstop=()=>{st.getTracks().forEach(t=>t.stop());REC=null;const b=new Blob(ch,{type:r.mimeType||mt||'audio/webm'}),d=new Date();if(E&&b.size)addFiles([new File([b],'Audio '+p2(d.getHours())+'.'+p2(d.getMinutes())+'.'+p2(d.getSeconds())+(b.type.includes('mp4')?'.m4a':'.webm'),{type:b.type})],E.ts.slice(0,10),E.id);else render()};
  r.start();toast('Grabando… pulsa Parar para terminar.');render()}
 catch(e){REC=null;toast(e&&e.name=='NotAllowedError'?'Permiso de micrófono denegado: actívalo en los ajustes del navegador o adjunta un audio.':'No se pudo usar el micrófono ('+(e&&e.name||'error')+'). Adjunta un audio ya grabado.')}}
const url=f=>f.u||(f.u=URL.createObjectURL(f.blob)),ico=t=>t.startsWith('image')?'🖼':t.startsWith('video')?'🎞':t.startsWith('audio')?'🎵':t=='application/pdf'?'📕':'📄',sz=n=>n>1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,Math.round(n/1e3))+' KB',okE=()=>E.t.trim()||E.body.trim()||FILES.some(f=>f.note==E.id);
const rmF=id=>{FILES=FILES.filter(f=>f.id!=id);dbop('readwrite',s=>s.delete(id)).catch(idbErr)};
