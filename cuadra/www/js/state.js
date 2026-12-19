// Estado global de la UI y tema
const DEF={accent:'lima',tc:'auto',scope:'todo',theme:'sistema',size:100,dens:'normal',snd:1,rep:1,loc:1,name:'',rem:[],trash:[],notes:[],fb:[],zones:[],session:{provider:'guest'}};
let S=JSON.parse(JSON.stringify(DEF));try{Object.assign(S,JSON.parse(localStorage.getItem('cuadra')||'{}'))}catch(e){}
let FILES=[],AR=0,REC=null,V='avisos',SUB=null,F='todo',SORT='pri',C=new Date(),M=null,E=null,TM='t',FBT='rec',FBX='',CI='',RI=null,AC=null;
let AM=[{t:'Hola. Cuéntame qué quieres hacer en Cuadra y te lo explico paso a paso.'}];
const T={h:0,m:5,total:300,left:300,end:0,run:false,pause:false},A={t:'',on:false,at:0};
function apply(){const r=document.documentElement,st=r.style;st.setProperty('--acc',COL[S.accent][1]);
 S.theme==='sistema'?r.removeAttribute('data-theme'):r.setAttribute('data-theme',S.theme==='claro'?'light':'dark');
 st.fontSize=15*S.size/100+'px';st.setProperty('--pad',{compacto:10,normal:14,amplio:19}[S.dens]+'px');
 ['ct','cx','cs'].forEach(k=>st.removeProperty('--'+k));
 if(S.tc!=='auto'){const c=COL[S.tc][1],sc=S.scope;if(sc=='todo'||sc=='titulos')st.setProperty('--ct',c);if(sc=='todo'||sc=='textos')st.setProperty('--cx',c);if(sc=='todo'||sc=='secundario')st.setProperty('--cs',c)}}
