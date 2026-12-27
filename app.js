(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* galerij */
var tiles=$$('.tile'),all=$('#all'),filter='alles',open=false,FIRST=12;
function show(){var n=0;tiles.forEach(function(t){var ok=filter==='alles'||t.dataset.t.split(' ').indexOf(filter)>-1;if(ok)n++;t.hidden=!ok||(filter==='alles'&&!open&&n>FIRST);t.style.setProperty('--i',n%12);t.classList.remove('pop')});
 all.hidden=!(filter==='alles'&&!open);all.style.display=all.hidden?'none':'';
 $$('.chips button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===filter)})}
$$('.chips button').forEach(function(b){b.onclick=function(){filter=b.dataset.f;show();void tiles[0].offsetWidth;tiles.forEach(function(t){t.classList.add('pop')})}});
all.onclick=function(){open=true;show();tiles[FIRST].focus()};
$$('[data-go]').forEach(function(a){a.addEventListener('click',function(){filter=a.dataset.go;show()})});
show();
/* film en geluid */
var film=$('#film'),snd=$('#snd'),stop=$('#stop'),ac;
function halt(on){on?film.pause():film.play().catch(function(){});stop.setAttribute('aria-pressed',on);stop.textContent=on?'Speel video':'Stop video'}
snd.onclick=function(){film.muted=!film.muted;film.volume=.7;snd.setAttribute('aria-pressed',!film.muted);snd.textContent=film.muted?'Geluid aan':'Geluid uit';if(!film.muted&&film.paused)halt(false)};
stop.onclick=function(){halt(!film.paused)};
if(matchMedia('(prefers-reduced-motion:reduce)').matches){film.removeAttribute('autoplay');halt(true)}
new IntersectionObserver(function(e){if(stop.getAttribute('aria-pressed')==='true')return;e[0].isIntersecting?film.play().catch(function(){}):film.pause()}).observe(film);
/* menu volgt de pagina */
var links=$$('.top nav a'),io=new IntersectionObserver(function(es){es.forEach(function(e){var a=links.filter(function(l){return l.hash==='#'+e.target.id})[0];if(a)a.classList.toggle('on',e.isIntersecting)})},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(function(l){io.observe($(l.hash))});
/* foto groot */
var v=$('#view'),want='',cur='';
tiles.forEach(function(t){t.onclick=function(){var i=$('img',t);$('#vi').src=i.src;$('#vi').alt=i.alt;$('#vt').textContent=cur=t.dataset.n;v.showModal()}});
$('#want').onclick=function(){want=cur;v.close();write();$('#afspraak').scrollIntoView()};
$$('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d||e.target.hasAttribute('data-close'))d.close()})});
$('#pv').onclick=function(){$('#priv').showModal()};
/* officiele feestdagen: dan geen 'Nu open' en geen dag om te kiezen */
function feestdag(d){var y=d.getFullYear(),a=y%19,b=Math.floor(y/100),c=y%100,h=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451),q=h+l-7*m+114;
 var pasen=Date.UTC(y,Math.floor(q/31)-1,q%31+1),na=Math.round((Date.UTC(y,d.getMonth(),d.getDate())-pasen)/864e5),koning=new Date(y,3,27).getDay()===0?26:27;
 return ['1-1','4-'+koning,'12-25','12-26'].indexOf((d.getMonth()+1)+'-'+d.getDate())>-1||[0,1,39,49,50].indexOf(na)>-1}
/* afspraak: open dagen zijn dinsdag tot en met zaterdag, 9 tot 16 uur, Nederlandse tijd */
var nl=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Amsterdam'})),box=$('#days'),d=new Date(nl),n=0;
if(nl.getHours()>=15)d.setDate(d.getDate()+1);
while(n<6){if(d.getDay()>1&&!feestdag(d)){var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
 b.textContent=d.toLocaleDateString('nl-NL',{weekday:'short',day:'numeric',month:'short'}).replace(/\./g,'');b.dataset.v='op '+d.toLocaleDateString('nl-NL',{weekday:'long',day:'numeric',month:'long'});box.appendChild(b);n++}d.setDate(d.getDate()+1)}
function single(g){$$('button',g).forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')==='true';$$('button',g).forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed',String(!on));write()}})}
single(box);single($('#part'));
$$('.words button').forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');write()}});
$('#naam').oninput=write;
function val(g){var b=$('[aria-pressed=true]',g);return b?b.dataset.v:''}
function write(){
 var w=$$('.words [aria-pressed=true]').map(function(b){return b.dataset.w}),l=w.length>1?w.slice(0,-1).join(', ')+' en '+w[w.length-1]:w[0]||'',day=val(box),part=val($('#part')),name=$('#naam').value.trim();
 var m='Hoi Wendy! Ik wil graag een afspraak maken'+(l?' voor '+l:'')+'.';
 if(day||part)m+=' Het liefst '+[day,part].filter(Boolean).join(' ')+'.';
 if(want)m+=' Mijn voorbeeld van je website: “'+want+'”.';
 m+=name?' Groetjes, '+name:' Groetjes!';
 $('#msg').textContent=m;$('#send').href='https://wa.me/31682049606?text='+encodeURIComponent(m)}
write();
/* vandaag */
var row=$('tr[data-d="'+nl.getDay()+'"]');if(row)row.className='now';
if(nl.getDay()>1&&!feestdag(nl)&&nl.getHours()>=9&&nl.getHours()<16)$('#open').textContent='Nu open tot 16.00';
})();
