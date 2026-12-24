(()=>{
const D=document,$=i=>D.getElementById(i),WA=D.documentElement.dataset.wa||'',quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// videos: solo se mueven cuando se ven
const oa=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&!quieto?x.target.play().catch(()=>{}):x.target.pause()),{threshold:.3});
D.querySelectorAll('video[data-a]').forEach(x=>oa.observe(x));
D.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
const chips=(caja,op,f)=>{let v=op[0];const p=()=>{for(const b of caja.children)b.setAttribute('aria-pressed',b.dataset.v===v)};caja.innerHTML=op.map(o=>`<button type="button" data-v="${o}">${o}</button>`).join('');caja.onclick=e=>{const b=e.target.closest('button');if(b){v=b.dataset.v;p();f(v)}};p();return{get v(){return v}}};
// mira tu web
if($('nom')){
 const R={Comida:['#c2321c','#ffe9d6','#2a0d05','Hoy se come rico','El menú de {n}, listo para pedir.','Pedir ahora','Menú  Pedidos  Ubicación'],Ropa:['#ff5fa2','#17121a','#fff','Llegó lo nuevo','Lo último de {n}, con envío a tu casa.','Ver la tienda','Mujer  Hombre  Ofertas'],Salud:['#13b8a6','#e4f8f5','#03302b','Agenda tu cita','En {n} te atendemos con tiempo.','Reservar mi cita','Servicios  Equipo  Citas'],Servicios:['#ffc400','#10245e','#fff','Lo resolvemos hoy','{n} va hasta donde estás.','Pedir ayuda','Servicios  Trabajos  Contacto']};
 const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');
 let c;const pinta=()=>{const n=$('nom').value.trim()||'Dulce Canela',r=R[c?c.v:'Comida'],s=$('sit');['--a','--b','--d'].forEach((k,i)=>s.style.setProperty(k,r[i]));
  $('sn').textContent=n;$('si').textContent=[...n][0];$('s1').textContent=r[3];$('s2').textContent=r[4].replace('{n}',n);$('s3').textContent=r[5];$('s4').textContent=r[6].replace(/  /g,' \u00a0 ');$('su').textContent=(slug(n)||'tunegocio')+'.com';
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
