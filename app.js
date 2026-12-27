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
/* afspraak: open dagen zijn dinsdag tot en met zaterdag, 9 tot 16 uur, Nederlandse tijd */
var nl=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Amsterdam'})),box=$('#days'),d=new Date(nl),n=0;
if(nl.getHours()>=15)d.setDate(d.getDate()+1);
while(n<6){var md=(d.getMonth()+1)+'-'+d.getDate();if(d.getDay()>1&&['1-1','12-25','12-26'].indexOf(md)<0){var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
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
if(nl.getDay()>1&&nl.getHours()>=9&&nl.getHours()<16)$('#open').textContent='Nu open tot 16.00';
/* logo wordt klein zodra je scrolt, zodat hij geen tekst bedekt */
var top=$('.top');new IntersectionObserver(function(e){top.classList.toggle('small',!e[0].isIntersecting)},{rootMargin:'-90px 0px 0px'}).observe($('h1'));
/* mening van de eigenaar: hoort bij het concept, mag weg als de site live gaat */
var fd=$('#mening'),wens=$('#wens'),KEY='wendy-mening';
if(fd){
 var fb=function(){var y=[],x=[];$$('.rate li').forEach(function(l){var b=$('[aria-pressed=true]',l);if(b)(b.dataset.v==='1'?y:x).push(l.dataset.k)});
  var m='Mijn mening over de website van Wendy’s Hair';if(y.length)m+='\n\nMooi zo: '+y.join(', ');if(x.length)m+='\n\nMag anders: '+x.join(', ');if(wens.value.trim())m+='\n\nWensen: '+wens.value.trim();
  $('#fbsend').href='https://wa.me/?text='+encodeURIComponent(m);$('#fbcopy').textContent='Kopieer tekst';
  try{localStorage.setItem(KEY,JSON.stringify({y:y,x:x,w:wens.value}))}catch(e){}
  return m};
 try{var o=JSON.parse(localStorage.getItem(KEY));if(o){wens.value=o.w||'';$$('.rate li').forEach(function(l){$$('button',l).forEach(function(b){b.setAttribute('aria-pressed',String((b.dataset.v==='1'?o.y:o.x).indexOf(l.dataset.k)>-1))})})}}catch(e){}
 $$('.rate li').forEach(function(l){$$('button',l).forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')==='true';$$('button',l).forEach(function(z){z.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed',String(!on));fb()}})});
 wens.oninput=fb;fb();
 $('#fb').onclick=function(){fd.showModal()};
 $('#fbcopy').onclick=function(){var b=this,m=fb();function no(){b.textContent='Kopiëren lukt niet, gebruik WhatsApp'}try{navigator.clipboard.writeText(m).then(function(){b.textContent='Gekopieerd'},no)}catch(e){no()}}
}
})();
