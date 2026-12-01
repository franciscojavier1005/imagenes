// Autor: Francisco Javier Cortés Cabezas · I.E. ICET. Genera la vista preliminar del diagnóstico pedagógico por áreas (HTML autónomo, datos de ejemplo).
const fs=require('fs'),vm=require('vm');
const L=fs.readFileSync('apps_script/Comisiones.html','utf8').split('\n');
const g={};vm.runInNewContext(L.find(x=>x.startsWith('var REF=')),g);
const PROP=(()=>{const c={};vm.runInNewContext(L.find(x=>x.startsWith('var PROP=')),c);return c.PROP.map(p=>p.t)})();
const R=g.REF,out={areas:{},fuentes:R.fuentes};
for(const a of Object.keys(R.areas)){out.areas[a]={};for(const gr of Object.keys(R.areas[a])){if(gr==='0')continue;out.areas[a][gr]=R.areas[a][gr].map(x=>({k:x.k,c:x.c,e:x.e,t:String(x.t||'').slice(0,170),v:x.v||undefined}))}}
let t=fs.readFileSync('scripts/diagnostico/plantilla.html','utf8').replace('__REF__',()=>JSON.stringify(out)).replace('__PROPS__',()=>JSON.stringify(PROP));
fs.mkdirSync('docs/vista_previa',{recursive:true});fs.writeFileSync('docs/vista_previa/Diagnostico_Pedagogico_Areas_PRELIMINAR.html',t);
console.log('OK',(t.length/1024).toFixed(0)+' KB');
