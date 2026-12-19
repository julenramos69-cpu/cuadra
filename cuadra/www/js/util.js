// Utilidades, constantes y fechas
const $=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const COL={lima:['Lima','#dcff4a'],cian:['Cian','#5eead4'],magenta:['Magenta','#f0449a'],ambar:['Ámbar','#f5b942'],violeta:['Violeta','#b497f5'],hielo:['Hielo','#e4e2dc']};
const DAYS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],MON=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const ANT=[0,60,1440,2880,4320,10080,20160,43200],ANTL=['Sin aviso previo','1 hora antes','1 día antes','2 días antes','3 días antes','1 semana antes','2 semanas antes','1 mes antes'];
const p2=n=>String(n).padStart(2,'0'),key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),lts=d=>key(d)+'T'+p2(d.getHours())+':'+p2(d.getMinutes());
const doy=d=>Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(d.getFullYear(),0,0))/864e5),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const fdt=s=>{const d=new Date(s);if(isNaN(d))return'—';return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' '+p2(d.getHours())+':'+p2(d.getMinutes())},hms=s=>p2(Math.floor(s/3600))+':'+p2(Math.floor(s/60)%60)+':'+p2(s%60);
const OR={urgente:0,alta:1,media:2,baja:3};
const crt=r=>r.created?+new Date(r.created):parseInt(String(r.id).slice(0,-3),36),ago=r=>Math.floor((Date.now()-crt(r))/864e5),okM=()=>M.t.trim()&&(!M.loc||M.zone),dm=(a,b,c,d)=>Math.hypot((d-b)*Math.cos(a*Math.PI/180)*111320,(c-a)*111320);
let TT=0;function toast(m){const t=$('#toast');if(!t)return;t.textContent=m;t.hidden=false;clearTimeout(TT);TT=setTimeout(()=>t.hidden=true,4500)}
