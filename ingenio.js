// Saca n elementos procurando no repetir los ya vistos
function saca(clave,l,n){let v=lee('v_'+clave,[]).filter(i=>i<l.length);if(l.length-v.length<n)v=[];const ids=mezcla([...l.keys()].filter(i=>!v.includes(i))).slice(0,n);guarda('v_'+clave,[...v,...ids]);return ids.map(i=>l[i])}
const boton=(id,f)=>$('#'+id).onclick=f;
function cierre(juego,pts,max){const r=Math.max(pts,lee('r_'+juego,0));guarda('r_'+juego,r);h(`<p class="big">${pts} / ${max}</p><p>${pts>=max*.8?'Máquina 🧠':pts>=max*.5?'Nada mal 😏':'Esto no se lo cuentes a nadie 🙈'}</p><p class="nota">Récord: ${r}</p><button class="g" id="o">Otra partida</button>`);boton('o',()=>ir(juego))}

/* ---- Cuatro grupos ---- */
const GRUPOS=[
[["Barrios de Málaga","Pedregalejo,El Palo,Huelin,La Trinidad"],["Ríos de España","Ebro,Tajo,Duero,Miño"],["Piezas de ajedrez","Torre,Alfil,Caballo,Reina"],["___ de mar","Estrella,Erizo,León,Lobo"]],
[["Frutas","Pera,Kiwi,Mango,Higo"],["Planetas","Marte,Venus,Júpiter,Saturno"],["Con dientes, pero no comen","Peine,Sierra,Ajo,Cremallera"],["Palos de la baraja","Oros,Copas,Espadas,Bastos"]],
[["Capitales europeas","Roma,Viena,Oslo,Praga"],["Se leen igual al revés","Ana,Oso,Radar,Reconocer"],["Instrumentos","Arpa,Tuba,Oboe,Gaita"],["Tienen ojo","Aguja,Huracán,Cerradura,Puente"]],
[["Signos del zodiaco","Leo,Libra,Aries,Virgo"],["Monedas","Euro,Yen,Dólar,Rupia"],["Pescados","Boquerón,Atún,Merluza,Lubina"],["Unidades de medida","Metro,Vatio,Julio,Hercio"]],
[["Lenguajes de programación","Java,Python,Ruby,Swift"],["Reptiles","Cobra,Iguana,Camaleón,Caimán"],["Tipos de café en Málaga","Nube,Sombra,Mitad,Largo"],["Partes de un barco","Proa,Popa,Babor,Ancla"]],
[["Evangelistas","Mateo,Marcos,Lucas,Juan"],["Gases","Helio,Neón,Argón,Oxígeno"],["Bailes","Vals,Tango,Salsa,Sevillanas"],["___ de gallo","Pico,Pata,Misa,Cresta"]],
[["Deportes con raqueta o pala","Tenis,Pádel,Squash,Bádminton"],["Metales","Hierro,Cobre,Plata,Zinc"],["Partes de un árbol","Raíz,Tronco,Rama,Copa"],["Tienen teclas","Piano,Ordenador,Acordeón,Calculadora"]]];
function grupos(){const [p]=saca('grupos',GRUPOS,1);let quedan=mezcla(p.flatMap(([t,w])=>w.split(','))),sel=[],vidas=4,hechos=[],aviso='';
 const de=w=>p.find(g=>g[1].split(',').includes(w));
 function pinta(){h(`<p class="nota">Forma 4 grupos de 4. Cuidado con las trampas.</p>${hechos.map(g=>`<div class="hecho"><b>${g[0]}</b><br>${g[1].replaceAll(',',', ')}</div>`).join('')}<div class="g4">${quedan.map(w=>`<button data-w="${w}" class="${sel.includes(w)?'sel':''}">${w}</button>`).join('')}</div><p>${aviso} ${'❤️'.repeat(vidas)}</p>${quedan.length&&vidas?'<button class="g" id="ok">Comprobar</button>':'<button class="g" id="o">Otro tablero</button>'}`);
  app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=b.dataset.w;if(!vidas)return;sel=sel.includes(w)?sel.filter(x=>x!==w):sel.length<4?[...sel,w]:sel;aviso='';pinta()});
  if($('#o'))boton('o',()=>ir('grupos'));if($('#ok'))boton('ok',comprueba)}
 function comprueba(){if(sel.length<4){aviso='Elige cuatro.';return pinta()}const g=de(sel[0]),n=Math.max(...p.map(x=>sel.filter(w=>de(w)===x).length));
  if(n===4){hechos.push(g);quedan=quedan.filter(w=>!sel.includes(w));sel=[];aviso=quedan.length?'¡Bien!':'🎉 ¡Completado!'}else{vidas--;aviso=n===3?'¡Te falta una!':'No.';if(!vidas){hechos=p;quedan=[];aviso='Se acabó.';sel=[]}}pinta()}
 pinta()}

/* ---- Juegos de respuesta escrita ---- */
const PISTAS=[
["Jirafa","Duermo muy poco|Mi lengua es oscura|Tengo siete vértebras en el cuello, como tú|Soy el animal más alto"],
["Venecia","Me fundaron gentes que huían|Tengo carnaval de máscaras|Mis taxis flotan|Góndolas"],
["Pingüino","Los machos de algunos de los míos incuban con las patas|Visto de etiqueta|Soy ave y no vuelo|Vivo sobre todo en el hemisferio sur, con mucho hielo"],
["Picasso","Mi nombre completo es larguísimo|Nací en la plaza de la Merced|Pinté el Guernica|Cubismo"],
["Ajedrez","Llegué a Europa a través de los árabes|Tengo 64 casillas|En mí se puede enrocar|Jaque mate"],
["Paraguas","Antes me usaban para el sol|Tengo varillas|Me olvidan en los bares|Me abren cuando llueve"],
["Roma","Según la leyenda me fundaron en el 753 a. C.|Tengo siete colinas|Dentro de mí hay otro país|El Coliseo"],
["Pulpo","Tengo tres corazones|Mi sangre es azul|Cambio de color|Ocho brazos"],
["Colón","Hice cuatro viajes|Salí de Palos|Iba buscando las Indias|1492"],
["Volcán","Puedo estar dormido siglos|Di nombre a un dios romano del fuego|Tengo cráter|Escupo lava"],
["Reloj","Los hubo de agua|Tengo manecillas, o no|Me miran cuando llegan tarde|Doy la hora"],
["Sevilla","Celebré una Expo en 1992|Tengo un río navegable|Mi torre fue alminar|La Giralda"]];
const EMOJIS=[["🦁👑","El rey león"],["🚢🧊💔","Titanic"],["🕷️🧑","Spiderman|Spider-Man"],["👻🔫","Cazafantasmas|Los cazafantasmas"],["🧙‍♂️💍🌋","El señor de los anillos"],["🐠🔍","Buscando a Nemo"],["🦖🏞️","Parque Jurásico|Jurassic Park"],["⚡👓🧹","Harry Potter"],["🎈🏠👴","Up"],["🐀👨‍🍳","Ratatouille"],["❄️👭⛄","Frozen"],["🏃‍♂️🍫🪶","Forrest Gump"],["🦇🌃","Batman"],["👽🚲🌕","E.T.|ET"],["🤠🚀🧸","Toy Story"],["⚔️🏛️🦁","Gladiator"],["🕶️💊💻","Matrix"],["🏴‍☠️🌊💀","Piratas del Caribe"],["🦈🏖️","Tiburón"],["🥊🇺🇸🏃","Rocky"],["🐒🏝️👑","King Kong"],["👨‍🚀🌽🕳️","Interstellar"]];
function compara(txt,sol){return busca(txt,[sol])===0}
function pistas(){const l=saca('pistas',PISTAS,5);let r=0,pts=0;
 function turno(){const [sol,ps]=l[r],p=ps.split('|');let k=1;
  h(`<div class="fila"><span>${r+1}/5</span><span>${pts} puntos</span></div><h2>¿Qué o quién es?</h2><ol id="ps"></ol><form id="f"><input id="in" autocomplete="off" placeholder="Tu respuesta"><button class="g">Responder</button></form><button class="g sec" id="mas">Otra pista</button><button class="g sec" id="paso">Me rindo</button><p id="m"></p>`);
  const pinta=()=>{$('#ps').innerHTML=p.slice(0,k).map(x=>`<li>${x}</li>`).join('');$('#m').textContent=`Vale ${5-k} puntos`;if(k===4)$('#mas').disabled=true};pinta();
  boton('mas',()=>{k++;pinta()});boton('paso',()=>fin(0));
  $('#f').onsubmit=e=>{e.preventDefault();if(compara($('#in').value,sol))fin(5-k);else{$('#m').textContent=`No es. Vale ${5-k} puntos`;$('#in').select()}};
  function fin(x){pts+=x;r++;h(`<h2>${sol}</h2><p class="big">+${x}</p><button class="g" id="s">Seguir</button>`);boton('s',r<5?turno:()=>cierre('pistas',pts,20))}}
 turno()}
function emojis(){const l=saca('emojis',EMOJIS,8);let r=0,pts=0;
 function turno(){const [e,sol]=l[r];h(`<div class="fila"><span>${r+1}/8</span><span>${pts} aciertos</span></div><p class="nota">¿Qué película es?</p><p class="big">${e}</p><form id="f"><input id="in" autocomplete="off" placeholder="Título"><button class="g">Responder</button></form><button class="g sec" id="paso">Paso</button><p id="m"></p>`);
  const fin=ok=>{pts+=ok;r++;h(`<p class="big">${e}</p><h2>${ok?'✅':'❌'} ${sol.split('|')[0]}</h2><button class="g" id="s">Seguir</button>`);boton('s',r<8?turno:()=>cierre('emojis',pts,8))};
  boton('paso',()=>fin(0));$('#f').onsubmit=ev=>{ev.preventDefault();if(compara($('#in').value,sol))fin(1);else{$('#m').textContent='No. Prueba otra vez.';$('#in').select()}}}
 turno()}

/* ---- El intruso: la primera opción es la que sobra ---- */
const INTRUSO=[
["Ballena,Tiburón,Atún,Merluza","La ballena es un mamífero."],["Murciélago,Águila,Gorrión,Pingüino","El murciélago no es un ave."],["Tomate,Zanahoria,Cebolla,Lechuga","Botánicamente, el tomate es un fruto."],
["Sídney,París,Tokio,Lima","Sídney no es la capital de su país."],["Plutón,Marte,Neptuno,Mercurio","Plutón es un planeta enano desde 2006."],["Bronce,Oro,Hierro,Cobre","El bronce es una aleación."],
["Araña,Hormiga,Abeja,Mariposa","La araña no es un insecto."],["Portugal,Suiza,Austria,Hungría","Portugal es el único con mar."],["Violín,Flauta,Clarinete,Trompeta","El violín no es de viento."],
["Delfín,Rana,Salamandra,Sapo","El delfín no es un anfibio."],["Córdoba,Cádiz,Huelva,Almería","Córdoba no tiene costa."],["Febrero,Enero,Marzo,Mayo","Febrero es el único sin 31 días."],
["Diamante,Perla,Coral,Ámbar","Las otras tres vienen de seres vivos."],["9,7,11,13","El 9 no es primo."],["HTML,Java,C,Python","HTML es de marcado, no de programación."],
["Nilo,Everest,Teide,Mulhacén","El Nilo es un río."],["Seta,Helecho,Pino,Rosal","La seta no es una planta."],["Koala,León,Tigre,Gato","El koala no es un felino."]];
function intruso(){const l=saca('intruso',INTRUSO,8);let r=0,pts=0;
 function turno(){const [o,por]=l[r],ops=o.split(',');h(`<div class="fila"><span>${r+1}/8</span><span>${pts} aciertos</span></div><h2>¿Cuál sobra?</h2>${mezcla(ops).map(x=>`<button class="g sec" data-o="${x}">${x}</button>`).join('')}`);
  app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const ok=b.dataset.o===ops[0];pts+=ok;r++;h(`<p class="big">${ok?'✅':'❌'}</p><h2>${ops[0]}</h2><p>${por}</p><button class="g" id="s">Seguir</button>`);boton('s',r<8?turno:()=>cierre('intruso',pts,8))})}
 turno()}

/* ---- ¿Qué fue antes? ---- */
const HITOS=[["Erupción que sepultó Pompeya",79],["Caída del Imperio romano de Occidente",476],["Coronación de Carlomagno",800],["Caída de Constantinopla",1453],["Toma de Granada",1492],["Primera vuelta al mundo completada",1522],["Batalla de Lepanto",1571],["Primera parte del Quijote",1605],["Independencia de Estados Unidos",1776],["Revolución Francesa",1789],["Batalla de Trafalgar",1805],["Patente del teléfono",1876],["Primer vuelo de los hermanos Wright",1903],["Hundimiento del Titanic",1912],["Descubrimiento de la penicilina",1928],["Llegada del hombre a la Luna",1969],["Constitución española",1978],["Caída del muro de Berlín",1989],["Euros en el bolsillo",2002],["Primer iPhone",2007],["España gana el Mundial de fútbol masculino",2010]];
function antes(){let r=0,pts=0;
 function turno(){const l=saca('antes',HITOS,4),orden=[...l].sort((a,b)=>a[1]-b[1]);let sel=[];
  const pinta=()=>{h(`<div class="fila"><span>${r+1}/5</span><span>${pts} puntos</span></div><h2>Toca del más antiguo al más reciente</h2>${l.map((x,i)=>`<button class="g sec" data-i="${i}">${sel.includes(i)?sel.indexOf(i)+1+'. ':''}${x[0]}</button>`).join('')}`);
   app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(sel.includes(i))return;sel.push(i);if(sel.length<4)return pinta();const ok=sel.filter((s,k)=>l[s]===orden[k]).length;pts+=ok;r++;h(`<p class="big">+${ok}</p>${orden.map(x=>`<p>${x[1]} · ${x[0]}</p>`).join('')}<button class="g" id="s">Seguir</button>`);boton('s',r<5?turno:()=>cierre('antes',pts,20))})};
  pinta()}
 turno()}

/* ---- A ojo ---- */
const CIFRAS=[["¿Cuántos huesos tiene un adulto?",206],["¿Cuántas teclas tiene un piano estándar?",88],["Altura del Teide en metros",3715],["Altura del Everest en metros",8849],["Altura del Mulhacén en metros",3479],["Distancia media a la Luna en km",384400],["Metros de una maratón",42195],["¿En qué año se encendió por primera vez La Farola de Málaga?",1817],["¿Cuántos Estados miembros tiene la ONU?",193],["Altura actual de la Torre Eiffel en metros",330],["Longitud del Guadalquivir en km",657],["¿Cuántos dientes tiene un adulto, con las muelas del juicio?",32],["¿En qué año cayó Constantinopla?",1453],["¿Cuántos minutos tiene una semana?",10080],["¿Cuántas casillas negras tiene un tablero de ajedrez?",32],["Puntos que suman todas las caras de un dado",21]];
function ojo(){const l=saca('ojo',CIFRAS,6);let r=0,pts=0;
 function turno(){const [q,v]=l[r];h(`<div class="fila"><span>${r+1}/6</span><span>${pts} puntos</span></div><h2>${q}</h2><form id="f"><input id="in" inputmode="numeric" placeholder="Un número, sin puntos"><button class="g">Me la juego</button></form>`);
  $('#f').onsubmit=e=>{e.preventDefault();const t=$('#in').value.replace(/[.\s]/g,'');if(!/^\d+$/.test(t))return;const err=Math.abs(+t-v)/v,esAno=/año/.test(q),x=esAno?Math.max(0,100-Math.abs(+t-v)):Math.max(0,Math.round(100-err*200));pts+=x;r++;
   h(`<h2>${+t===v?'🎯 ¡Clavado!':'Era '+v.toLocaleString('es-ES')}</h2><p class="big">+${x}</p><button class="g" id="s">Seguir</button>`);boton('s',r<6?turno:()=>cierre('ojo',pts,600))}}
 turno()}

/* ---- La bomba ---- */
const BOMBA=["Cosas que hay en una playa","Excusas para llegar tarde","Marcas de coches","Cosas que se pierden siempre","Comidas de tu abuela","Equipos de fútbol","Cosas que no dirías en misa","Pueblos de Málaga","Cosas que huelen mal","Profesiones","Películas de dibujos","Cosas que metes en la maleta","Nombres que empiecen por M","Motivos para suspender","Animales con cuernos","Cosas redondas"];
function bomba(){h('<p>Para jugar entre varios. Di una respuesta y pasa el móvil. No vale repetir. A quien le explote, pierde. 💣</p><button class="g" id="ya">Encender la mecha</button>');
 boton('ya',()=>{const [c]=saca('bomba',BOMBA,1),fin=Date.now()+(20+azar(26))*1000;h(`<p class="big">💣</p><h2>${c}</h2><p>Responde y pásalo...</p>`);
  const t=cada(()=>{if(Date.now()<fin)return;clearInterval(t);h(`<p class="big">💥</p><h2>¡Ha explotado!</h2><p>El que tenga el móvil, pierde.</p><button class="g" id="o">Otra</button>`);boton('o',()=>ir('bomba'))},200)})}

/* ---- ¿Cuál tiene más visitas? Similarweb, agosto 2026 (vía hostinger.com), millones al mes ---- */
const WEBS="google.com 86600,youtube.com 30400,facebook.com 11500,instagram.com 7600,chatgpt.com 5600,x.com 4600,reddit.com 4200,bing.com 3800,tiktok.com 3800,whatsapp.com 3700,wikipedia.org 3500,yahoo.co.jp 2900,amazon.com 2800,yahoo.com 2700,yandex.ru 2700,gemini.google.com 2600,linkedin.com 2000,baidu.com 1800,netflix.com 1600,pinterest.com 1600,naver.com 1600,cloud.microsoft 1500,live.com 1300,bilibili.com 1300,temu.com 1200,twitch.tv 1200,dzen.ru 1200,microsoft.com 1100,weather.com 1100,vk.ru 1000,claude.ai 950.2,canva.com 863.7,samsung.com 816.9,fandom.com 814.6,news.yahoo.co.jp 793.9,duckduckgo.com 699.1,mail.ru 697.5,globo.com 694.6,booking.com 693.9,t.me 674.3,ebay.com 670,brave.com 666.3,discord.com 665.6,imdb.com 664.3,github.com 649.3,nytimes.com 618.9,aliexpress.com 601.7,ozon.ru 600.7,apple.com 597.6,roblox.com 591".split(',').map(x=>{const[n,v]=x.split(' ');return[n,+v]});
const millones=v=>v.toLocaleString('es-ES',{maximumFractionDigits:0})+' millones';
function visitas(){let racha=0,a=WEBS[azar(WEBS.length)],vistas=[a];
 function otra(){let l=WEBS.filter(w=>!vistas.includes(w)&&Math.max(w[1],a[1])/Math.min(w[1],a[1])>1.05);if(!l.length){vistas=[a];return otra()}const b=l[azar(l.length)];vistas.push(b);return b}
 function turno(){const b=otra();h(`<p>Racha: ${racha} · Récord: ${lee('r_visitas',0)}</p><div class="hecho azul"><h2>${a[0]}</h2><p>${millones(a[1])} de visitas al mes</p></div><h2>${b[0]}</h2><p>¿Tiene más o menos?</p><button class="g" data-r="1">▲ Más</button><button class="g sec" data-r="0">▼ Menos</button><p class="nota">Estimaciones de Similarweb, agosto 2026. Solo web, sin contar apps.</p>`);
  app.querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>{const ok=(b[1]>a[1])===(x.dataset.r==='1');if(ok){racha++;guarda('r_visitas',Math.max(racha,lee('r_visitas',0)))}
   h(`<p class="big">${ok?'✅':'❌'}</p><h2>${b[0]}</h2><p>${millones(b[1])} al mes</p><button class="g" id="s">${ok?'Seguir':'Fin: racha de '+racha+'. Otra vez'}</button>`);boton('s',ok?()=>{a=b;turno()}:()=>ir('visitas'))})}
 turno()}
