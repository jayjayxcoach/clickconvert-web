(()=>{
const D=document,B=new URL('..',D.currentScript.src).href,$=i=>D.getElementById(i),WA=D.documentElement.dataset.wa||'',quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// videos: solo se mueven cuando se ven
const oa=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&!quieto?x.target.play().catch(()=>{}):x.target.pause()),{threshold:.3});
D.querySelectorAll('video[data-a]').forEach(x=>oa.observe(x));
D.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
const chips=(caja,op,f)=>{let v=op[0];const p=()=>{for(const b of caja.children)b.setAttribute('aria-pressed',b.dataset.v===v)};caja.innerHTML=op.map(o=>`<button type="button" data-v="${o}">${o}</button>`).join('');caja.onclick=e=>{const b=e.target.closest('button');if(b){v=b.dataset.v;p();f(v)}};p();return{get v(){return v}}};
// webs que pasan en la laptop y el celular
D.querySelectorAll('[data-esc]').forEach(x=>{
 const pans=[...x.querySelectorAll('.pan')],bs=[...x.querySelectorAll('.tabs button')],pau=x.querySelector('.pau'),ic=pau.querySelector('path');let i=0,t,auto=!quieto,ve=false;
 const carga=n=>pans.forEach(p=>{const m=p.children[n];if(m.dataset.src){m.src=m.dataset.src;delete m.dataset.src}});
 const pinta=()=>{x.classList.toggle('qui',!auto);pau.setAttribute('aria-label',auto?'Pausar el movimiento':'Seguir el movimiento');ic.setAttribute('d',auto?'M8 5v14M16 5v14':'M8 5l11 7-11 7z')};
 const va=n=>{i=n;carga(n);carga((n+1)%bs.length);pans.forEach(p=>[...p.children].forEach((m,k)=>m.classList.toggle('on',k===n)));bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===n));const d=bs[n].dataset;x.querySelector('[data-et]').textContent=`${d.n}. ${d.e}.`;const a=x.querySelector('[data-ir]');a.textContent=d.b;a.setAttribute('href',d.u);sigue()};
 const sigue=()=>{clearTimeout(t);if(auto&&ve&&bs.length>1)t=setTimeout(()=>va((i+1)%bs.length),7600)};
 bs.forEach((b,k)=>b.onclick=()=>{auto=!quieto;pinta();va(k)});pau.onclick=()=>{auto=!auto;pinta();sigue()};pinta();
 new IntersectionObserver(e=>{ve=e[0].isIntersecting;if(ve&&!quieto)x.classList.add('va');if(bs.length>1&&ve)carga(1);sigue()},{threshold:.25}).observe(x)});
// lo que está más abajo sube un poco al aparecer
if(!quieto&&'IntersectionObserver'in window){const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ya');o.unobserve(x.target)}}),{rootMargin:'0px 0px -6% 0px'});
 D.querySelectorAll('.nav-m,.be,.tr figure,.trt .g>img,.arts .art,.fil li,.par a').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('rv');o.observe(x)}})}
// mira tu web
if($('nom')){
 const R={Comida:['#c8401c','#1b120d','#fff','comida','Hoy se come rico','El menú de {n}, listo para pedir.','Pedir ahora','Menú  Pedidos  Ubicación',['Costillas','Camarones','Choclo asado'],'Agregar'],
 Ropa:['#33211a','#e9c9b1','#33211a','ropa','Llegó lo nuevo','Lo último de {n}, con envío a tu casa.','Ver la tienda','Nuevo  Ofertas  Bolsa',['Blusa','Pantalón','Vestido'],'Comprar'],
 Belleza:['#23352b','#dfe6d3','#23352b','spa','Regálate una hora','En {n} te esperamos con calma.','Reservar mi hora','Masajes  Faciales  Reservas',['Masajes','Aromaterapia','Té de cortesía'],'Reservar'],
 Salud:['#0967d2','#d6ebfb','#0c2b4b','salud','Agenda tu cita','En {n} te atendemos con tiempo.','Reservar mi cita','Servicios  Equipo  Citas',['Estética','Tratamientos','Limpieza'],'Pedir cita'],
 Servicios:['#c77700','#10245e','#fff','serv','Lo resolvemos hoy','{n} va hasta donde estás.','Pedir ayuda','Servicios  Trabajos  Contacto',['Plomería','Electricidad','Aires'],'Pedir visita']};
 const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');
 let c,antes;const pinta=()=>{const n=$('nom').value.trim()||'Dulce Canela',k=c?c.v:'Comida',r=R[k],s=$('sit');['--a','--b','--d'].forEach((v,i)=>s.style.setProperty(v,r[i]));
  $('sn').textContent=n;$('s1').textContent=r[4];$('s2').textContent=r[5].replace('{n}',n);$('s3').textContent=r[6];$('s4').textContent=r[7].replace(/  /g,' \u00a0 ');$('su').textContent=(slug(n)||'tunegocio')+'.com';
  if(antes!==k){antes=k;$('s0').src=`${B}m2/${r[3]}-1.webp`;$('s5').innerHTML=r[8].map((t,i)=>`<div><img src="${B}m2/${r[3]}-${'abc'[i]}.webp" alt="" width="700" height="700" loading="lazy"><b>${t}</b><span>${r[9]}</span></div>`).join('')}
  if($('ne')&&$('nom').value.trim()){$('ne').value=$('nom').value;$('ne').dispatchEvent(new Event('input'))}};
 c=chips($('rub'),Object.keys(R),pinta);$('nom').oninput=pinta;pinta();
}
// armador del mensaje
if($('ti')){
 let c;const T=['Tienda en línea','Página de ventas','Web de mi negocio','Posicionamiento en Google','No sé todavía'],ini=$('ti').dataset.i;if(ini)T.sort((a,b)=>(b===ini)-(a===ini));
 const texto=()=>{const n=$('ne').value.trim(),v=c?c.v:T[0],q=v==='No sé todavía'?'Quiero una página, pero no sé cuál me conviene.':v==='Posicionamiento en Google'?'Quiero que me encuentren en Google.':`Quiero: ${v.toLowerCase()}.`;return`Hola 👋 Vi la página de ClickConvert. ${q}${n?` Mi negocio: ${n}.`:''}`};
 const pinta=()=>{$('msg').textContent=texto();if(WA)$('ir').href=`https://wa.me/${WA}?text=${encodeURIComponent(texto())}`};
 c=chips($('ti'),T,pinta);$('ne').oninput=pinta;pinta();
 if(!WA)$('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(texto()).then(()=>{$('nota').textContent='Mensaje copiado. Pégalo en el chat de Instagram.'}).catch(()=>{})});
}
// filtro del blog
if($('fi')){const op=['Todos',...new Set([...D.querySelectorAll('[data-c]')].map(x=>x.dataset.c))];chips($('fi'),op,v=>D.querySelectorAll('[data-c]').forEach(x=>x.hidden=v!=='Todos'&&x.dataset.c!==v))}
})();
