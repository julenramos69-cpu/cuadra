// Persistencia: localStorage, IndexedDB, copia de seguridad
let LSERR=0,IDBERR=0;
function save(){try{localStorage.setItem('cuadra',JSON.stringify(S));LSERR=0}catch(e){if(!LSERR)toast('No se pudo guardar: almacenamiento lleno o bloqueado. Exporta una copia en Ajustes.');LSERR=1}}
const idbErr=e=>{if(!IDBERR){IDBERR=1;toast('Los adjuntos no se pueden guardar en este navegador (modo privado o sin espacio).')}};
function norm(){const a=x=>Array.isArray(x)?x:[];
 S.rem=a(S.rem).filter(r=>r&&r.id&&typeof r.t=='string').map(r=>({type:'tarea',pri:'media',alarm:1,loc:0,ant:0,notes:'',date:lts(new Date()),...r}));
 S.notes=a(S.notes).filter(n=>n&&n.id&&n.ts).map(n=>({t:'',body:'',...n}));S.trash=a(S.trash).filter(r=>r&&r.id);
 S.zones=a(S.zones).filter(z=>z&&isFinite(z.lat)&&isFinite(z.lng)&&z.r>0).map(z=>({name:'Zona',uses:1,days:[],...z}));S.fb=a(S.fb);
 if(!COL[S.accent])S.accent='lima';S.size=Math.min(130,Math.max(80,+S.size||100));
 if(S.user){S.session={provider:S.user.via||'email',email:S.user.email||''};delete S.user}
 if(S.out)S.session=null;delete S.out;if(S.session===undefined)S.session={provider:'guest'}}
function loadFiles(){return dbop('readonly',s=>s.getAll()).then(r=>{FILES=(r||[]).filter(f=>f&&f.id&&f.blob);render()}).catch(idbErr)}
const b2d=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(b)}),d2b=d=>fetch(d).then(r=>r.blob());
async function saveBlob(blob,name){const P=window.Capacitor&&Capacitor.Plugins;if(NAT.native&&P&&P.Filesystem&&P.Share){try{const r=await P.Filesystem.writeFile({path:name,data:(await b2d(blob)).split(',')[1],directory:'CACHE'});await P.Share.share({title:name,url:r.uri,dialogTitle:'Guardar o compartir'})}catch(e){toast('No se pudo guardar: '+(e.message||e))}return}try{const f=new File([blob],name,{type:blob.type||'application/octet-stream'});if(NAT.ios&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}
async function exportBackup(withFiles){try{const{session,...d}=S,out={app:'cuadra',v:2,at:new Date().toISOString(),data:d,files:[]};
 if(withFiles)for(const f of FILES){const{u,blob,...m}=f;out.files.push({...m,data:await b2d(blob)})}
 await saveBlob(new Blob([JSON.stringify(out)],{type:'application/json'}),'cuadra-copia-'+key(new Date())+'.json');toast('Copia creada: '+S.rem.length+' avisos, '+S.notes.length+' notas'+(withFiles?', '+FILES.length+' archivos':''))}catch(e){toast('No se pudo crear la copia: '+(e.message||e))}}
async function importBackup(file){if(!file)return;try{const j=JSON.parse(await file.text());if(j.app!=='cuadra'||!j.data||typeof j.data!='object')throw new Error('no es una copia de Cuadra');
 const ses=S.session;S=Object.assign(JSON.parse(JSON.stringify(DEF)),j.data);S.session=ses;norm();
 for(const m of j.files||[]){const{data,...r}=m;if(!data||!r.id||FILES.some(f=>f.id==r.id))continue;r.blob=await d2b(data);FILES.push(r);await dbop('readwrite',s=>s.put(r))}
 save();apply();render();toast('Copia restaurada: '+S.rem.length+' avisos, '+S.notes.length+' notas')}catch(e){toast('No se pudo importar: '+(e.message||e))}}
async function fillInfo(){const el=$('#sti');if(!el)return;const tot=FILES.reduce((a,f)=>a+(f.size||0),0);let q='';try{const e=await navigator.storage.estimate();q=' · navegador: '+sz(e.usage||0)+' de ~'+sz(e.quota||0)}catch(x){}el.textContent=FILES.length+' adjuntos ('+sz(tot)+')'+q}
function cleanFiles(){const o=FILES.filter(f=>f.note&&!S.notes.some(n=>n.id==f.note)&&!(E&&E.id==f.note));o.forEach(f=>rmF(f.id));toast(o.length?'Eliminados '+o.length+' adjuntos huérfanos ('+sz(o.reduce((a,f)=>a+(f.size||0),0))+')':'No hay adjuntos huérfanos.')}
let DB=null;const idb=()=>DB||(DB=new Promise((ok,no)=>{try{const r=indexedDB.open('cuadra',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}));
const dbop=(m,f)=>idb().then(d=>new Promise((ok,no)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error)}));
