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
document.querySelectorAll(".dd-b").forEach(function(b){b.addEventListener("click",function(e){var d=b.parentNode,o=!d.classList.contains("open");document.querySelectorAll(".dd.open").forEach(function(x){x.classList.remove("open");x.firstChild.setAttribute("aria-expanded","false")});if(o){d.classList.add("open");b.setAttribute("aria-expanded","true")}e.stopPropagation()})});
document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest(".dd"))document.querySelectorAll(".dd.open").forEach(function(x){x.classList.remove("open")})});
document.querySelectorAll(".book[data-slug]").forEach(function(box){
 var T=JSON.parse(box.getAttribute("data-i18n")),slug=box.getAttribute("data-slug"),body=box.querySelector(".bk-body"),I=null,ci="",co="",mode="in",view=null,started=Date.now();
 function esc(x){return String(x==null?"":x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
 function add(d,n){var t=new Date(d+"T00:00:00Z");t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)}
 function nights(a,b){return Math.round((Date.parse(b+"T00:00:00Z")-Date.parse(a+"T00:00:00Z"))/864e5)}
 function money(n){return (I.currency==="USD"?"US$":I.currency+" ")+Number(n).toLocaleString("en-US",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
 function fmt(d){return d?new Date(d+"T12:00:00Z").toLocaleDateString(es?"es-DO":"en-US",{day:"numeric",month:"short",timeZone:"UTC"}):T.choose}
 var B={};function blocked(d){return !!B[d]}
 function freeRange(a,b){for(var d=a;d<b;d=add(d,1))if(B[d])return false;return true}
 function fail(){body.innerHTML='<p class="bk-msg err">'+esc(T.loadErr)+'</p>'}
 fetch(S.stays+encodeURIComponent(slug)+"?lang="+(es?"es":"en")).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)return fail();I=j;(j.blocked||[]).forEach(function(d){B[d]=1});view=j.from.slice(0,7);render()}).catch(fail);
 function render(){
  var q=ci&&co?{n:nights(ci,co)}:null,h='';
  h+='<div class="bk-dates"><button type="button" data-k="in" class="'+(mode==="in"?"act":"")+'"><small>'+esc(T.checkIn)+'</small><span>'+esc(fmt(ci))+'</span></button><button type="button" data-k="out" class="'+(mode==="out"?"act":"")+'"><small>'+esc(T.checkOut)+'</small><span>'+esc(fmt(co))+'</span></button></div>';
  if(mode)h+=cal();
  h+='<div class="bk-gg"><label class="bk-g">'+esc(T.adults)+'<select name="ad">';for(var g=1;g<=I.maxGuests;g++)h+='<option value="'+g+'">'+g+'</option>';h+='</select></label><label class="bk-g">'+esc(T.children)+'<select name="kd">';for(g=0;g<I.maxGuests;g++)h+='<option value="'+g+'">'+g+'</option>';h+='</select></label></div>';
  if(q){var st=Math.round(q.n*I.rate*100)/100,tax=Math.round((st+I.cleaning)*I.taxPct)/100,tot=st+I.cleaning+tax;
   h+='<div class="bk-sum"><div><span>'+money(I.rate)+' × '+q.n+' '+esc(q.n===1?T.night:T.nights)+'</span><span>'+money(st)+'</span></div>'+(I.cleaning?'<div><span>'+esc(T.cleaning)+'</span><span>'+money(I.cleaning)+'</span></div>':'')+(tax?'<div><span>'+esc(T.taxes)+' ('+I.taxPct+'%)</span><span>'+money(tax)+'</span></div>':'')+'<div class="tot"><span>'+esc(T.total)+'</span><span>'+money(tot)+'</span></div></div>';
   h+='<form class="bk-form" novalidate><div class="hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div><label>'+esc(T.name)+'<input name="name" autocomplete="name" maxlength="100" required></label><label>'+esc(T.email)+'<input name="email" type="email" autocomplete="email" maxlength="160" required></label><label>'+esc(T.phone)+'<input name="phone" type="tel" autocomplete="tel" maxlength="40" required></label><label>'+esc(T.residence)+'<select name="residence" required><option value="">'+esc(T.resPick)+'</option><option value="do">'+esc(T.resDO)+'</option><option value="us">'+esc(T.resUS)+'</option><option value="other">'+esc(T.resOther)+'</option></select></label><label>'+esc(T.purpose)+'<select name="purpose" required><option value="">'+esc(T.resPick)+'</option>'+T.purposes.map(function(o){return '<option value="'+o[0]+'">'+esc(o[1])+'</option>'}).join("")+'</select></label><label>'+esc(T.arrival)+'<select name="arrival" required><option value="">'+esc(T.resPick)+'</option>'+T.arrivals.map(function(o){return '<option value="'+o[0]+'">'+esc(o[1])+'</option>'}).join("")+'</select></label><label>'+esc(T.profile)+'<input name="profile" type="url" inputmode="url" maxlength="300" placeholder="https://"><small class="bk-hint">'+esc(T.profileHint)+'</small></label><label>'+esc(T.notes)+'<textarea name="notes" rows="2" maxlength="1000"></textarea></label>'
    +(I.rules?'<details><summary>'+esc(T.rules)+'</summary><p>'+esc(I.rules)+'</p></details>':'')+(I.cancel?'<details><summary>'+esc(T.cancel)+'</summary><p>'+esc(I.cancel)+'</p></details>':'')
    +'<label class="chk"><input type="checkbox" name="adultOk"> '+esc(T.adultOk)+'</label><label class="chk"><input type="checkbox" name="accept"> '+esc(T.accept)+'</label><button class="btn wide" type="submit">'+esc(T.send)+'</button><p class="bk-msg" role="status" aria-live="polite"></p><p class="bk-note">'+esc(T.noCharge)+'</p></form>';
  }else h+='<p class="bk-note">'+esc(I.minNights>1?T.minN.replace("{n}",I.minNights):"")+(I.checkInTime?" · "+esc(T.checkInT.replace("{t}",I.checkInTime)):"")+(I.checkOutTime?" · "+esc(T.checkOutT.replace("{t}",I.checkOutTime)):"")+'</p>';
  var av=box.querySelector("select[name=ad]"),kv=box.querySelector("select[name=kd]");av=av?av.value:"1";kv=kv?kv.value:"0";
  var keep={};box.querySelectorAll(".bk-form input,.bk-form textarea,.bk-form select").forEach(function(x){keep[x.name]=x.type==="checkbox"?x.checked:x.value});
  body.innerHTML=h;var sel=body.querySelector("select[name=ad]");if(sel)sel.value=av;sel=body.querySelector("select[name=kd]");if(sel)sel.value=kv;
  body.querySelectorAll(".bk-form input,.bk-form textarea,.bk-form select").forEach(function(x){if(keep[x.name]!=null){if(x.type==="checkbox")x.checked=keep[x.name];else x.value=keep[x.name]}});
  var f=body.querySelector(".bk-form");if(f)f.addEventListener("submit",send);
 }
 function cal(){
  var y=+view.slice(0,4),m=+view.slice(5,7),first=view+"-01",dow=(new Date(first+"T00:00:00Z").getUTCDay()+6)%7,days=new Date(Date.UTC(y,m,0)).getUTCDate();
  var name=new Date(first+"T12:00:00Z").toLocaleDateString(es?"es-DO":"en-US",{month:"long",year:"numeric",timeZone:"UTC"});name=name.charAt(0).toUpperCase()+name.slice(1);
  var h='<div class="cal"><div class="cal-h"><button type="button" data-nav="-1" aria-label="'+esc(T.prev)+'"'+(view<=I.from.slice(0,7)?" disabled":"")+'>‹</button><b>'+esc(name)+'</b><button type="button" data-nav="1" aria-label="'+esc(T.nextM)+'"'+(view>=I.to.slice(0,7)?" disabled":"")+'>›</button></div><div class="cal-g">';
  (es?["lu","ma","mi","ju","vi","sá","do"]:["Mo","Tu","We","Th","Fr","Sa","Su"]).forEach(function(w){h+='<span class="dw">'+w+'</span>'});
  for(var i=0;i<dow;i++)h+='<span></span>';
  for(var d=1;d<=days;d++){var ds=view+"-"+(d<10?"0":"")+d,dis;
   if(mode==="out"&&ci){dis=ds<=ci||!freeRange(ci,ds)||ds>I.to||nights(ci,ds)<I.minNights}else dis=ds<I.from||ds>=I.to||blocked(ds);
   var cls=(ds===ci||ds===co)?"sel":(ci&&co&&ds>ci&&ds<co)?"in":"";
   h+='<button type="button" data-d="'+ds+'" class="'+cls+'"'+(dis?" disabled":"")+' aria-label="'+ds+(dis&&blocked(ds)?" "+esc(T.unavailable):"")+'">'+d+'</button>'}
  return h+'</div><div class="cal-foot"><span>'+esc(mode==="out"&&ci&&!co?T.pickOut:(I.minNights>1?T.minN.replace("{n}",I.minNights):""))+'</span>'+(ci?'<button type="button" data-clear>'+esc(T.clear)+'</button>':'')+'</div></div>';
 }
 function shift(n){var y=+view.slice(0,4),m=+view.slice(5,7)-1+n;var t=new Date(Date.UTC(y,m,1));view=t.toISOString().slice(0,7);render()}
 box.addEventListener("click",function(e){var t=e.target.closest("button");if(!t||!box.contains(t))return;
  if(t.dataset.k){mode=t.dataset.k==="out"&&!ci?"in":t.dataset.k;if(mode==="out"&&ci)view=ci.slice(0,7);render();return}
  if(t.dataset.nav){shift(+t.dataset.nav);return}
  if(t.hasAttribute("data-clear")){ci=co="";mode="in";render();return}
  if(t.dataset.d){var d=t.dataset.d;if(mode==="in"||!ci||d<=ci){ci=d;co="";mode="out"}else{co=d;mode=""}render()}});
 function send(e){e.preventDefault();var f=e.target,msg=f.querySelector(".bk-msg"),btn=f.querySelector("button[type=submit]");
  function say(t,c){msg.className="bk-msg "+(c||"");msg.textContent=t}
  var ad=+body.querySelector("select[name=ad]").value,kd=+body.querySelector("select[name=kd]").value;
  if(ad+kd>I.maxGuests){say(T.tooMany.replace("{n}",I.maxGuests),"err");return}
  var d={checkIn:ci,checkOut:co,adults:ad,children:kd,guests:ad+kd,lang:S.lang,t:started,page:location.href.slice(0,200)};
  new FormData(f).forEach(function(v,k){d[k]=String(v).trim()});d.accept=!!f.elements.accept.checked;d.adultOk=!!f.elements.adultOk.checked;
  btn.disabled=true;say(T.sending);
  fetch(S.stays+encodeURIComponent(slug)+"/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)})
  .then(function(r){return r.json().catch(function(){return{ok:false}}).then(function(j){return{r:r,j:j}})})
  .then(function(x){if(x.r.ok&&x.j.ok){body.innerHTML='<p class="bk-msg ok">'+esc(T.ok.replace("{h}",x.j.holdHours||24))+'</p>'+(x.j.idLink&&x.j.idLink.indexOf("https://")===0?'<p class="bk-note" style="text-align:left">'+esc(T.idWhy)+'</p><a class="btn wide" href="'+esc(x.j.idLink)+'" target="_blank" rel="noopener">'+esc(T.idBtn)+'</a>':'');if(window.gtag)gtag("event","generate_lead")}
   else{say(String(x.j.error||T.loadErr),"err");if(x.r.status===409){fetch(S.stays+encodeURIComponent(slug)+"?lang="+(es?"es":"en")).then(function(r){return r.json()}).then(function(j){if(j&&j.ok){B={};(j.blocked||[]).forEach(function(z){B[z]=1})}})}}})
  .catch(function(){say(T.loadErr,"err")}).then(function(){btn.disabled=false})}
});
var dlg=document.querySelector(".lightbox"),gd=document.querySelector(".gallery-data");
if(dlg&&gd){var ph=JSON.parse(gd.textContent),i=0,im=dlg.querySelector("img"),cap=dlg.querySelector(".lb-cap");
 function show(k){i=(k+ph.length)%ph.length;im.src=ph[i].src;im.alt=ph[i].alt||"";cap.textContent=(i+1)+" / "+ph.length+(ph[i].alt?" · "+ph[i].alt:"")}
 document.querySelectorAll(".gph").forEach(function(g){g.addEventListener("click",function(){show(+g.dataset.i);dlg.showModal()})});
 dlg.querySelector(".lb-x").onclick=function(){dlg.close()};dlg.querySelector(".lb-prev").onclick=function(){show(i-1)};dlg.querySelector(".lb-next").onclick=function(){show(i+1)};
 dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});document.addEventListener("keydown",function(e){if(!dlg.open)return;if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1)})}
})();
