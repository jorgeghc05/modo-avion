const app=document.getElementById('app'),$=s=>document.querySelector(s);
let limpiar=()=>{};
const guarda=(k,v)=>{try{localStorage.setItem('ma_'+k,JSON.stringify(v))}catch(e){}};
const lee=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('ma_'+k));return v??d}catch(e){return d}};
const azar=n=>Math.random()*n|0, mezcla=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=azar(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const h=s=>{app.innerHTML=s};
function on(el,ev,f){el.addEventListener(ev,f);const p=limpiar;limpiar=()=>{el.removeEventListener(ev,f);p()}}
function cada(f,ms){const t=setInterval(f,ms),p=limpiar;limpiar=()=>{clearInterval(t);p()};return t}
function deslizar(el,f){let x,y;on(el,'touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY});
 on(el,'touchmove',e=>e.preventDefault());
 on(el,'touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;f(Math.abs(dx)>Math.abs(dy)?(dx>0?'d':'i'):(dy>0?'b':'a'))});
 on(document,'keydown',e=>{const k={ArrowRight:'d',ArrowLeft:'i',ArrowDown:'b',ArrowUp:'a'}[e.key];if(k)f(k)})}

const JUEGOS=[
['luna','🚀','Rumbo a la Luna','Cuanto más rara la respuesta, más subes',luna],
['visitas','📈','¿Más o menos visitas?','Encadena aciertos',()=>visitas()],
['grupos','🧩','Cuatro grupos','16 palabras y alguna trampa',()=>grupos()],
['pistas','🔎','Cuatro pistas','Acierta con las menos posibles',()=>pistas()],
['intruso','👽','El intruso','¿Cuál sobra?',()=>intruso()],
['antes','⏳','¿Qué fue antes?','Ordena la historia',()=>antes()],
['ojo','🎯','A ojo','Cuanto más cerca, mejor',()=>ojo()],
['emojis','🎬','Peli en emojis','Adivina el título',()=>emojis()],
['bomba','💣','La bomba','Responde y pasa el móvil',()=>bomba()],
['dosmil','🔢','2048','Desliza y junta números',dosmil],
['sudoku','✏️','Sudoku','Tres niveles',sudoku],
['minas','💣','Buscaminas','El de toda la vida',minas],
['palabra','🔤','Palabra oculta','Cinco letras, seis intentos',palabra],
['serpiente','🐍','Serpiente','Como en el Nokia',serpiente],
['cuatro','🔴','4 en raya','Contra el móvil o entre dos',cuatro],
['impostor','🕵️','Impostor','Para el coche, con amigos',impostor]];
function menu(){ir(null)}
function ir(id){limpiar();limpiar=()=>{};window.scrollTo(0,0);
 const j=JUEGOS.find(x=>x[0]===id);$('#titulo').textContent=j?j[2]:'Modo Avión';$('#atras').style.visibility=j?'visible':'hidden';
 if(j)return j[4]();
 const rej=l=>'<div class="menu">'+l.map(x=>`<button data-j="${x[0]}"><i>${x[1]}</i><b>${x[2]}</b><small>${x[3]}</small></button>`).join('')+'</div>';
 h('<h2>De pensar</h2>'+rej(JUEGOS.slice(0,9))+'<h2>Clásicos</h2>'+rej(JUEGOS.slice(9))+'<p class="nota">Sin internet y sin anuncios</p>');
 app.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>ir(b.dataset.j))}

/* ---- Rumbo a la Luna ---- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'').replace(/^(el|la|rio|islas?)(?=.{4,})/,'');
function dist(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]}
function busca(txt,lista){const t=norm(txt);if(!t)return -1;
 const ex=lista.findIndex(e=>e.split('|').some(a=>norm(a)===t||a.toLowerCase()===txt.trim().toLowerCase()));if(ex>=0)return ex;
 if(t.length<6)return -1;
 const c=lista.map((e,i)=>e.split('|').some(a=>dist(norm(a),t)===1)?i:-1).filter(i=>i>=0);return c.length===1?c[0]:-1}
const puntos=(i,n)=>Math.round(15+85*Math.pow(i/(n-1),.8));
function luna(){
 const rondas=mezcla(PREGUNTAS).slice(0,7);let r=0,alt=0;const rec=lee('luna',0);
 h(`<p>7 preguntas, 25 segundos cada una. Una respuesta típica sube poco; una rara, mucho. La Luna está a <b>700 m</b>.</p><p>Tu récord: ${rec} m</p><button class="g" id="ya">Despegar</button>`);
 $('#ya').onclick=turno;
 function turno(){
  const [q,l]=rondas[r];let s=25,fin=false;
  h(`<div class="fila"><span>Ronda ${r+1}/7</span><span>${alt} m</span><span id="s">25 s</span></div><h2>${q}</h2><form id="f"><input id="in" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Escribe una"><button class="g">Lanzar</button></form><p id="msg"></p>`);
  $('#in').focus();
  const limite=Date.now()+25000,t=cada(()=>{if(fin)return;s=Math.ceil((limite-Date.now())/1000);$('#s').textContent=Math.max(s,0)+' s';if(s<=0)acaba(-1)},250);
  $('#f').onsubmit=e=>{e.preventDefault();if(fin)return;const i=busca($('#in').value,l);if(i<0){$('#msg').textContent='No la tengo en mi lista. Prueba otra.';$('#in').select();return}acaba(i)};
  function acaba(i){fin=true;clearInterval(t);const p=i<0?0:puntos(i,l.length);alt+=p;r++;
   const raras=l.slice(-3).map(x=>x.split('|')[0]).join(', ');
   h(`<h2>${i<0?'Sin tiempo':l[i].split('|')[0]}</h2><p class="big">+${p} m</p><div class="barra"><div style="width:${Math.min(alt/7,100)}%"></div></div><p>${alt} de 700 m</p><p class="nota">Las más raras: ${raras}</p><button class="g" id="sig">${r<7?'Siguiente':'Ver resultado'}</button>`);
   $('#sig').onclick=r<7?turno:final}
 }
 function final(){const m=Math.max(alt,lee('luna',0));guarda('luna',m);
  h(`<p class="big">${alt>=600?'🌕':alt>=350?'🚀':'🌍'} ${alt} m</p><p>${alt>=600?'¡Casi pisas la Luna!':'Récord: '+m+' m'}</p><button class="g" id="ot">Otra partida</button>`);$('#ot').onclick=()=>ir('luna')}
}

/* ---- 2048 ---- */
function mueve(g,d){let pts=0;const n=g.map(f=>[...f]);
 for(let k=0;k<4;k++){const pos=[0,1,2,3].map(i=>d==='i'?[k,i]:d==='d'?[k,3-i]:d==='a'?[i,k]:[3-i,k]);
  let v=pos.map(([y,x])=>g[y][x]).filter(Boolean),s=[];
  for(let i=0;i<v.length;i++){if(v[i]===v[i+1]){s.push(v[i]*2);pts+=v[i]*2;i++}else s.push(v[i])}
  pos.forEach(([y,x],i)=>n[y][x]=s[i]||0)}
 return {n,pts,cambia:''+n!==''+g}}
function dosmil(){
 let e=lee('2048',null);const nueva=()=>{e={g:Array.from({length:4},()=>[0,0,0,0]),p:0};pon();pon();pinta()};
 function pon(){const v=[];e.g.forEach((f,y)=>f.forEach((c,x)=>c||v.push([y,x])));if(v.length){const[y,x]=v[azar(v.length)];e.g[y][x]=Math.random()<.9?2:4}}
 h(`<div class="fila"><span id="p"></span><button id="n">Nueva</button></div><div id="t" class="t2048"></div><p id="m" class="nota"></p>`);
 function pinta(){guarda('2048',e);$('#p').textContent=`Puntos ${e.p} · Récord ${Math.max(e.p,lee('r2048',0))}`;guarda('r2048',Math.max(e.p,lee('r2048',0)));
  $('#t').innerHTML=e.g.flat().map(c=>`<div style="background:${c?`hsl(${45-Math.log2(c)*9} 80% ${70-Math.log2(c)*3}%)`:'#24314f'}">${c||''}</div>`).join('');
  $('#m').textContent=['i','d','a','b'].some(d=>mueve(e.g,d).cambia)?'Desliza el dedo':'Fin de la partida'}
 $('#n').onclick=nueva;deslizar($('#t'),d=>{const r=mueve(e.g,d);if(r.cambia){e.g=r.n;e.p+=r.pts;pon();pinta()}});
 e?pinta():nueva();
}

/* ---- Sudoku ---- */
function cabe(g,i,v){const y=i/9|0,x=i%9;for(let k=0;k<9;k++){if(g[y*9+k]===v||g[k*9+x]===v||g[(y-y%3+(k/3|0))*9+x-x%3+k%3]===v)return false}return true}
function resuelve(g,lim,rnd){let best=-1,op=null;for(let i=0;i<81;i++)if(!g[i]){const o=[1,2,3,4,5,6,7,8,9].filter(v=>cabe(g,i,v));if(!op||o.length<op.length){best=i;op=o;if(o.length<2)break}}
 if(best<0)return 1;let n=0;for(const v of rnd?mezcla(op):op){g[best]=v;n+=resuelve(g,lim-n,rnd);if(n>=lim){if(!rnd)g[best]=0;return n}g[best]=0}return n}
function genera(pistas){const sol=Array(81).fill(0);resuelve(sol,1,true);const g=[...sol];let q=81;for(const i of mezcla([...Array(81).keys()])){if(q<=pistas)break;const v=g[i];g[i]=0;if(resuelve([...g],2,false)>1)g[i]=v;else q--}return{g,sol}}
function sudoku(){
 let e=lee('sudoku',null),sel=-1;
 function elegir(){h('<h2>Elige nivel</h2>'+[['Fácil',42],['Medio',34],['Difícil',27]].map(([n,p])=>`<button class="g" data-p="${p}">${n}</button>`).join(''));
  app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const s=genera(+b.dataset.p);e={v:[...s.g],ini:s.g,sol:s.sol};sel=-1;juego()})}
 function juego(){h(`<div class="fila"><span id="m">Toca una casilla</span><button id="n">Nuevo</button></div><div class="sud" id="t"></div><div class="nums">${[1,2,3,4,5,6,7,8,9,'⌫'].map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>`);
  $('#n').onclick=elegir;app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(sel<0||e.ini[sel])return;e.v[sel]=+b.dataset.n||0;pinta()});pinta()}
 function pinta(){guarda('sudoku',e);$('#t').innerHTML=e.v.map((v,i)=>`<button data-i="${i}" class="${e.ini[i]?'fija':v&&v!==e.sol[i]?'mal':''} ${i===sel?'sel':''} ${i%3===2&&i%9!==8?'bd':''} ${(i/9|0)%3===2&&i<72?'bb':''}">${v||''}</button>`).join('');
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;pinta()});if(''+e.v===''+e.sol)$('#m').textContent='¡Resuelto! 🎉'}
 e?juego():elegir();
}

/* ---- Buscaminas ---- */
function minas(){
 const N=9,M=12;let m,ab,ba,fin,bandera=false;
 h(`<div class="fila"><span id="m"></span><button id="b">🚩 No</button><button id="n">Nueva</button></div><div class="mina" id="t"></div><p class="nota">Activa 🚩 para marcar minas</p>`);
 const vec=i=>{const r=[],x=i%N,y=i/N|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if((a||b)&&x+a>=0&&x+a<N&&y+b>=0&&y+b<N)r.push((y+b)*N+x+a);return r};
 function nueva(){m=null;ab=new Set();ba=new Set();fin='';pinta()}
 function abre(i){if(ab.has(i)||ba.has(i))return;ab.add(i);if(!m.has(i)&&!vec(i).some(j=>m.has(j)))vec(i).forEach(abre)}
 function toca(i){if(fin)return;if(bandera){if(!ab.has(i))ba.has(i)?ba.delete(i):ba.add(i);return pinta()}if(ba.has(i))return;
  if(!m){const z=new Set([i,...vec(i)]);m=new Set(mezcla([...Array(N*N).keys()].filter(j=>!z.has(j))).slice(0,M))}
  abre(i);if(m.has(i))fin='💥 ¡Boom!';else if(ab.size===N*N-M)fin='🎉 ¡Ganaste!';pinta()}
 function pinta(){$('#m').textContent=fin||`Minas ${M-ba.size}`;$('#t').innerHTML=[...Array(N*N).keys()].map(i=>{const mm=m&&m.has(i);let c='';if(fin&&mm)c='💣';else if(ab.has(i))c=vec(i).filter(j=>m.has(j)).length||'';else if(ba.has(i))c='🚩';return`<button data-i="${i}" class="${ab.has(i)?'ab':''}">${c}</button>`}).join('');
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>toca(+b.dataset.i))}
 $('#b').onclick=()=>{bandera=!bandera;$('#b').textContent='🚩 '+(bandera?'Sí':'No')};$('#n').onclick=nueva;nueva();
}

/* ---- Palabra oculta ---- */
const PAL="PLAYA TRENES BARCO AVION COCHE MUNDO PERRO GATOS LIBRO PLAZA CAMPO MONTE NIEVE FUEGO ARENA NOCHE TARDE VERDE NEGRO BLUSA CALLE PUEBLO SILLA MESAS PLATO VASOS QUESO LECHE CARNE ARROZ FRUTA LIMON MANGO MELON PECES TIGRE CEBRA KOALA PANDA RATON CABRA OVEJA CERDO LOBOS ZORRO CIELO NUBES LLAVE PUERTA RELOJ PAPEL LAPIZ GOMAS JUEGO DADOS CARTA RUEDA MOTOR VUELO MALETA VIAJE HOTEL MAPAS FARO ISLAS RADIO MUSICA PIANO BAILE CANTO VOCES RISAS SUEÑO BESOS AMIGO PRIMO NIETO PADRE MADRE JOVEN SALUD DOLOR BRAZO DEDOS LABIO OREJA DIENTE PECHO HUESO SANGRE BOTAS GORRA FALDA TRAJE BOLSO CINTA HILOS AGUJA TIJERA HORNO COPAS JARRA TARRO SOPAS PASTA PIZZA SALSA DULCE TARTA HELADO MIELES PANES HARINA ACERA FAROL BANCO FUENTE TORRE MUSEO TEMPLO ALTAR VELAS TRONO PALIO CRUCE CURVA RUTAS PISTA META RIVAL EQUIPO BALON GOLES PEÑAS FERIA CAJAS SOBRE SELLO FOTOS VIDEO PIEZA CLAVE DATOS REDES NUBE CABLE TECLA".split(' ').filter(p=>p.length===5);
function califica(p,s){const r=Array(5).fill('gris'),q=[...s];for(let i=0;i<5;i++)if(p[i]===s[i]){r[i]='verde';q[i]=null}for(let i=0;i<5;i++)if(r[i]!=='verde'){const k=q.indexOf(p[i]);if(k>=0){r[i]='ambar';q[k]=null}}return r}
function palabra(){
 let sec=PAL[azar(PAL.length)],int=[],cur='',fin='';
 h(`<div id="t" class="wd"></div><p id="m"></p><div id="k"></div>`);
 function tecla(k){if(fin){if(k==='↵')ir('palabra');return}if(k==='⌫')cur=cur.slice(0,-1);else if(k==='↵'){if(cur.length<5)return;int.push(cur);if(cur===sec)fin='🎉 ¡Bien! ↵ para otra';else if(int.length===6)fin=`Era ${sec}. ↵ para otra`;cur=''}else if(cur.length<5)cur+=k;pinta()}
 function pinta(){const est={};let html='';for(let f=0;f<6;f++){const p=int[f]||(f===int.length?cur:''),c=int[f]?califica(int[f],sec):[];for(let i=0;i<5;i++){html+=`<div class="${c[i]||''}">${p[i]||''}</div>`;if(c[i]){const o={gris:1,ambar:2,verde:3};if(!est[p[i]]||o[c[i]]>o[est[p[i]]])est[p[i]]=c[i]}}}
  $('#t').innerHTML=html;$('#m').textContent=fin;$('#k').innerHTML=['QWERTYUIOP','ASDFGHJKLÑ','↵ZXCVBNM⌫'].map(f=>'<div class="kb">'+[...f].map(k=>`<button class="${est[k]||''}">${k}</button>`).join('')+'</div>').join('');
  app.querySelectorAll('#k button').forEach(b=>b.onclick=()=>tecla(b.textContent))}
 pinta();
}

/* ---- Serpiente ---- */
function serpiente(){
 const N=17;h(`<div class="fila"><span id="p"></span><button id="n">Empezar</button></div><canvas id="c" width="340" height="340"></canvas><p class="nota">Desliza para girar</p>`);
 const c=$('#c').getContext('2d');let s,d,sig,com,vivo=false;
 const nueva=()=>{let p;do p=[azar(N),azar(N)];while(s.some(q=>''+q===''+p));return p};
 function pinta(){c.fillStyle='#24314f';c.fillRect(0,0,340,340);c.fillStyle='#ff6b6b';c.fillRect(com[0]*20+2,com[1]*20+2,16,16);c.fillStyle='#7ee787';s.forEach(([x,y])=>c.fillRect(x*20+1,y*20+1,18,18));$('#p').textContent=`Puntos ${s.length-3} · Récord ${lee('snake',0)}`}
 function reset(){s=[[8,8],[7,8],[6,8]];d=sig='d';com=nueva();pinta()}
 $('#n').onclick=()=>{reset();vivo=true};
 deslizar($('#c'),k=>{const op={d:'i',i:'d',a:'b',b:'a'};if(k!==op[d])sig=k});
 cada(()=>{if(!vivo||document.hidden)return;d=sig;const m={d:[1,0],i:[-1,0],a:[0,-1],b:[0,1]}[d],h0=[s[0][0]+m[0],s[0][1]+m[1]];
  const come=''+h0===''+com;if(h0.some(v=>v<0||v>=N)||s.slice(0,come?s.length:-1).some(q=>''+q===''+h0)){vivo=false;$('#p').textContent=`Fin: ${s.length-3} puntos`;return}
  s.unshift(h0);if(come){guarda('snake',Math.max(lee('snake',0),s.length-3));com=nueva()}else s.pop();pinta()},150);
 reset();
}

/* ---- 4 en raya ---- */
function gana(g,j){for(let y=0;y<6;y++)for(let x=0;x<7;x++)for(const[a,b]of[[1,0],[0,1],[1,1],[1,-1]]){let k=0;while(k<4&&x+a*k<7&&y+b*k>=0&&y+b*k<6&&g[(y+b*k)*7+x+a*k]===j)k++;if(k===4)return true}return false}
const hueco=(g,x)=>{for(let y=5;y>=0;y--)if(!g[y*7+x])return y*7+x;return -1};
function negamax(g,j,p,al,be){let libre=false;for(const x of[3,2,4,1,5,0,6]){const i=hueco(g,x);if(i<0)continue;libre=true;g[i]=j;let v;if(gana(g,j))v=100+p;else v=p?-negamax(g,3-j,p-1,-be,-al):0;g[i]=0;if(v>al)al=v;if(al>=be)break}return libre?al:0}
function cuatro(){
 h('<button class="g" data-m="1">Contra el móvil</button><button class="g" data-m="0">Dos jugadores</button>');
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>juego(+b.dataset.m));
 function juego(bot){const g=Array(42).fill(0);let j=1,fin=false,esp=false;h(`<p id="m"></p><div class="c4" id="t"></div><button class="g" id="n">Otra</button>`);$('#n').onclick=()=>ir('cuatro');
  function pinta(txt){$('#m').textContent=txt||(j===1?'Turno 🔴':'Turno 🟡');$('#t').innerHTML=g.map((v,i)=>`<button data-x="${i%7}" class="j${v}"></button>`).join('');app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(!esp)echa(+b.dataset.x)})}
  function echa(x){const i=hueco(g,x);if(fin||i<0)return;g[i]=j;if(gana(g,j)){fin=true;return pinta(`¡Gana ${j===1?'🔴':'🟡'}!`)}if(g.every(Boolean)){fin=true;return pinta('Empate')}j=3-j;pinta();
   if(bot&&j===2){esp=true;const t=setTimeout(()=>{let best=-1e9,m=[];for(let x=0;x<7;x++){const i=hueco(g,x);if(i<0)continue;g[i]=2;const v=gana(g,2)?1e3:-negamax(g,1,5,-1e3,1e3);g[i]=0;if(v>best){best=v;m=[x]}else if(v===best)m.push(x)}esp=false;m.sort((a,b)=>Math.abs(a-3)-Math.abs(b-3));echa(m[azar(Math.min(2,m.length))])},200);const p=limpiar;limpiar=()=>{clearTimeout(t);p()}}}
  pinta()}
}

/* ---- Impostor ---- */
const SECRETOS={Comida:"Paella,Espeto,Tortilla,Gazpacho,Pizza,Sushi,Churros,Hamburguesa,Jamón,Torrija",Lugares:"Aeropuerto,Playa,Estadio,Iglesia,Hospital,Gimnasio,Biblioteca,Supermercado,Feria,Gasolinera",Animales:"Delfín,Camello,Pingüino,Jirafa,Burro,Águila,Pulpo,Canguro,Búho,Lince",Objetos:"Paraguas,Maleta,Cargador,Guitarra,Sombrilla,Despertador,Mochila,Linterna,Abanico,Sartén",Málaga:"La Alcazaba,Calle Larios,La Rosaleda,La Farola,El Pimpi,Gibralfaro,Pedregalejo,La Catedral,El Caminito del Rey,La Feria"};
function impostor(){
 h(`<p>Un móvil para todos. Cada uno mira su carta a escondidas. Todos conocen la palabra menos el impostor. Por turnos, decid una pista; luego votad.</p><label>Jugadores <input id="n" type="number" min="3" max="12" value="${lee('njug',4)}"></label><button class="g" id="ya">Repartir</button>`);
 $('#ya').onclick=()=>{const n=Math.min(12,Math.max(3,+$('#n').value||4));guarda('njug',n);const cats=Object.keys(SECRETOS),cat=cats[azar(cats.length)],l=SECRETOS[cat].split(','),w=l[azar(l.length)],imp=azar(n);let i=0;
  const tapa=()=>{h(`<h2>Jugador ${i+1}</h2><p>Coge el móvil sin que miren.</p><button class="g" id="v">Ver mi carta</button>`);$('#v').onclick=()=>{h(`<p>Categoría: ${cat}</p><p class="big">${i===imp?'🕵️ Eres el impostor':w}</p><button class="g" id="s">Ocultar</button>`);$('#s').onclick=()=>{++i<n?tapa():ronda()}}};
  const ronda=()=>{h(`<h2>¡A dar pistas!</h2><p>Empieza el jugador ${azar(n)+1}.</p><button class="g" id="r">Descubrir impostor</button>`);$('#r').onclick=()=>{h(`<p class="big">Jugador ${imp+1}</p><p>La palabra era <b>${w}</b></p><button class="g" id="o">Otra ronda</button>`);$('#o').onclick=()=>ir('impostor')}};
  tapa()}
}
$('#atras').onclick=menu;menu();
