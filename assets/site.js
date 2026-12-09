(function(){
var S=window.SITE||{},es=S.lang!=="en";
var b=document.querySelector(".burger"),n=document.getElementById("nav");
if(b&&n)b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)});
var WA='<a href="https://wa.me/'+S.wa+'" target="_blank" rel="noopener">WhatsApp '+S.waDisplay+'</a>';
var shown=Date.now();
document.querySelectorAll("form.leadform").forEach(function(f){
 var msg=f.querySelector(".lf-msg"),btn=f.querySelector("button[type=submit]");
 function say(t,c,h){msg.className="lf-msg "+(c||"");if(h)msg.innerHTML=t;else msg.textContent=t}
 f.addEventListener("submit",function(e){e.preventDefault();
  var d={};new FormData(f).forEach(function(v,k){d[k]=String(v).trim()});
  if((d.name||"").length<2)return say(es?"Escribe tu nombre.":"Please enter your name.","err");
  if(!d.phone&&!d.email)return say(es?"Déjame un WhatsApp/teléfono o un email.":"Please leave a WhatsApp/phone or an email.","err");
  if(d.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email))return say(es?"Revisa tu email.":"Please check your email.","err");
  if(!d.purpose)return say(es?"Elige qué te interesa.":"Please choose what you're interested in.","err");
  d.t=shown;d.page=location.href.slice(0,200);d.lang=S.lang;btn.disabled=true;say(es?"Enviando…":"Sending…");
  fetch(S.api,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)})
  .then(function(r){return r.json().catch(function(){return{ok:false}}).then(function(j){return{r:r,j:j}})})
  .then(function(x){if(x.r.ok&&x.j.ok){f.reset();say((es?"¡Gracias! Recibí tus datos y te escribo pronto. Si es urgente, escríbeme por ":"Thank you! I got your details and will be in touch soon. If it's urgent, message me on ")+WA+".","ok",true);if(window.gtag)gtag("event","generate_lead")}
   else{var em=String(x.j.error||(es?"No se pudo enviar.":"Could not send.")).replace(/[<>&]/g,"");say(em+(/WhatsApp/.test(em)?"":(es?" Escríbeme por ":" Message me on ")+WA+"."),"err",true)}})
  .catch(function(){say((es?"No se pudo enviar desde aquí. Escríbeme por ":"Could not send from here. Message me on ")+WA+".","err",true)})
  .then(function(){btn.disabled=false})});
});
document.querySelectorAll("form.search").forEach(function(S){var mx=S.elements.max;if(!mx||!mx.dataset.rent)return;
 function sw(){var r=S.querySelector('input[name="op"]:checked');r=r&&r.value==="rent";var first=mx.options[0].outerHTML;mx.innerHTML=first+(r?mx.dataset.rent:mx.dataset.sale)}
 S.addEventListener("change",function(e){if(e.target.name==="op")sw()})});
var F=document.getElementById("filters");
if(F){var R=document.getElementById("results"),cards=[].slice.call(R.children),cnt=document.getElementById("count"),emp=document.getElementById("empty");
 var q=new URLSearchParams(location.search);["op","zona","tipo","min","max","hab","orden"].forEach(function(k){if(q.get(k)&&F.elements[k])F.elements[k].value=q.get(k)});
 function run(push){var v={};["op","zona","tipo","min","max","hab","orden"].forEach(function(k){v[k]=F.elements[k]?F.elements[k].value:""});
  var shownN=0;cards.forEach(function(c){var p=+c.dataset.price,ok=(!v.op||c.dataset.op===v.op)&&(!(v.min||v.max)||c.dataset.op!=="rent"||v.op==="rent")&&(!v.zona||c.dataset.zone===v.zona)&&(!v.tipo||c.dataset.type===v.tipo)&&(!v.min||p>=+v.min)&&(!v.max||p<=+v.max)&&(!v.hab||+c.dataset.beds>=+v.hab);c.hidden=!ok;if(ok)shownN++});
  var s=cards.slice().sort(function(a,b){return v.orden==="low"?a.dataset.price-b.dataset.price:v.orden==="high"?b.dataset.price-a.dataset.price:String(b.dataset.date).localeCompare(a.dataset.date)});s.forEach(function(c){R.appendChild(c)});
  cnt.textContent=cnt.dataset[shownN===1?"one":"many"].replace(/^\d+/,shownN);emp.hidden=shownN>0;
  if(push){var p=new URLSearchParams();Object.keys(v).forEach(function(k){if(v[k]&&!(k==="orden"&&v[k]==="new"))p.set(k,v[k])});history.replaceState(null,"",location.pathname+(p.toString()?"?"+p:""))}}
 F.addEventListener("change",function(){run(true)});F.addEventListener("input",function(e){if(e.target.type==="number")run(true)});
 F.addEventListener("submit",function(e){e.preventDefault();run(true);document.getElementById("res").scrollIntoView({behavior:"smooth",block:"start"})});
 document.getElementById("clear").addEventListener("click",function(){F.reset();run(true)});run(false)}
document.querySelectorAll(".calc").forEach(function(c){var out=c.parentNode.querySelector("[data-out]");
 function calc(){var P=+c.p.value,d=+c.d.value/100,r=+c.r.value/1200,n=+c.y.value*12,L=P*(1-d);var m=r?L*r/(1-Math.pow(1+r,-n)):L/n;out.textContent=isFinite(m)&&m>0?"US$"+Math.round(m).toLocaleString("en-US"):"—"}
 c.addEventListener("input",calc);calc()});
var dlg=document.querySelector(".lightbox"),gd=document.querySelector(".gallery-data");
if(dlg&&gd){var ph=JSON.parse(gd.textContent),i=0,im=dlg.querySelector("img"),cap=dlg.querySelector(".lb-cap");
 function show(k){i=(k+ph.length)%ph.length;im.src=ph[i].src;im.alt=ph[i].alt||"";cap.textContent=(i+1)+" / "+ph.length+(ph[i].alt?" · "+ph[i].alt:"")}
 document.querySelectorAll(".gph").forEach(function(g){g.addEventListener("click",function(){show(+g.dataset.i);dlg.showModal()})});
 dlg.querySelector(".lb-x").onclick=function(){dlg.close()};dlg.querySelector(".lb-prev").onclick=function(){show(i-1)};dlg.querySelector(".lb-next").onclick=function(){show(i+1)};
 dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});document.addEventListener("keydown",function(e){if(!dlg.open)return;if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1)})}
})();
