const svg=(d,t=26)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const AVION='<path d="M12 2.5c1 0 1.600 1 1.600 2.500v4.500l7.400 4.500v2.200l-7.400-2.300v4.600l2.400 1.800v1.700L12 21l-4 1v-1.700l2.400-1.800v-4.600L3 16.200V14l7.400-4.500V5c0-1.500.6-2.5 1.600-2.500z" fill="currentColor" stroke="none"/>';
const ICONOS={
visitas:['#35c99a','<path d="M4 19V11M10 19V5M16 19v-5M21 19H3"/>'],
grupos:['#ffc629','<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5" fill="currentColor"/>'],
pistas:['#7cc4ff','<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>'],
intruso:['#ff6b57','<circle cx="6" cy="6" r="2.500"/><circle cx="18" cy="6" r="2.500"/><circle cx="6" cy="18" r="2.500"/><path d="M15 15l6 6M21 15l-6 6"/>'],
antes:['#c9a7ff','<path d="M6 3h12M6 21h12M7 3c0 6 10 6 10 9s-10 3-10 9M17 3c0 6-10 6-10 9s10 3 10 9"/>'],
ojo:['#35c99a','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>'],
emojis:['#ffc629','<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 9l17-5M8 7.500l3 2.500M13.500 6l3 2.500"/>'],
bomba:['#ff6b57','<circle cx="10" cy="14" r="7"/><path d="M15 9l3-3M18 6c0-2 2-2 3-1"/>'],
dosmil:['#ffc629','<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 9.500c1-2 4-1.500 4 .5S8 14 8 15h4M15 9v6"/>'],
sudoku:['#7cc4ff','<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>'],
minas:['#c9a7ff','<path d="M6 21V4M6 5h11l-3 4 3 4H6"/>'],
palabra:['#35c99a','<path d="M4 19l5-14 5 14M6 14.500h6M17 12v7M17 7v.5"/>'],
serpiente:['#35c99a','<path d="M4 18h8a3 3 0 000-6H9a3 3 0 010-6h9"/><circle cx="20" cy="6" r="1" fill="currentColor"/>'],
cuatro:['#ff6b57','<circle cx="7" cy="17" r="3" fill="currentColor"/><circle cx="17" cy="17" r="3"/><circle cx="12" cy="8" r="3" fill="currentColor"/>'],
impostor:['#7cc4ff','<path d="M4 9h16M7 9l1.500-5h7L17 9"/><circle cx="8" cy="16" r="3"/><circle cx="16" cy="16" r="3"/><path d="M11 16h2"/>']};
let pestana=0,listo=false;
function marcaEstado(){const e=$('#estado');if(e){e.textContent=listo?'✓ Guardado en el móvil. Ya funciona sin conexión.':'Descargando para usarlo sin conexión…';e.className=listo?'ok':''}}
function portada(){
 const juegos=pestana?JUEGOS.slice(9):JUEGOS.slice(1,9);
 h(`<button class="billete" data-j="luna"><div class="ruta"><span class="destino">Málaga</span><span class="linea">${svg(AVION)}</span><span class="destino">Luna</span></div><p>Cuanto más rara sea tu respuesta, más subes. 7 preguntas.</p><div class="talon"><span>Rumbo a la Luna</span><span>${lee('luna',0)?'Récord '+lee('luna',0)+' m':'Jugar'}</span></div></button>
 <div class="pestanas"><button data-p="0" class="${pestana?'':'activa'}">De pensar</button><button data-p="1" class="${pestana?'activa':''}">Clásicos</button></div>
 <div class="lista">${juegos.map(x=>`<button data-j="${x[0]}"><span class="icono" style="background:${ICONOS[x[0]][0]}">${svg(ICONOS[x[0]][1])}</span><span><b>${x[2]}</b><small>${x[3]}</small></span></button>`).join('')}</div><p id="estado"></p>`);
 app.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>ir(b.dataset.j));
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pestana=+b.dataset.p;portada()});
 marcaEstado()}
// Comprueba que todos los archivos están guardados antes de decirlo
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js');navigator.serviceWorker.ready.then(async()=>{const r=await Promise.all(['index.html','estilo.css','datos.js','ingenio.js','menu.js','juegos.js'].map(f=>caches.match(f,{ignoreSearch:true,ignoreVary:true})));listo=r.every(Boolean);marcaEstado()})}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
