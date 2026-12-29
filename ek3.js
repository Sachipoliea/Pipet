/* müzik: siteye girer girmez; tarayıcı engellerse ilk dokunuşta */
const ipucu=document.createElement('p');ipucu.textContent=D('🔈 Müzik için ekrana bir kez dokun|🔈 Tap once to start the music|🔈 Einmal tippen für Musik|🔈 Toca una vez para la música|🔈 Touche une fois pour la musique|🔈 Tocca una volta per la musica');ipucu.style.visibility='hidden';$('nefes').closest('section').prepend(ipucu);
$('ses').hidden=false;
const sesDegeri=+oku('kk-ses',0.6);orman.volume=sesDegeri;
const cal=()=>orman.play().then(()=>ipucu.style.visibility='hidden');
cal().catch(()=>ipucu.style.visibility='visible');
const ilk=e=>{if(e.target===$('ses'))return;if(acik&&orman.paused)cal().catch(()=>{})};
['pointerdown','keydown','touchend'].forEach(o=>document.addEventListener(o,ilk,true));
$('ses').onclick=()=>{
  if(acik&&orman.paused){cal().catch(()=>{});return}
  acik=!acik;acik?cal().catch(()=>{}):orman.pause();$('ses').textContent=T(acik?'Sesi kapat':'Sesi aç');
};
const kaydirac=document.createElement('input');kaydirac.type='range';kaydirac.min=0;kaydirac.max=1;kaydirac.step=.05;kaydirac.value=sesDegeri;kaydirac.setAttribute('aria-label','Volume');
kaydirac.style.cssText='position:fixed;top:62px;right:14px;width:110px;margin:0;padding:0;z-index:20';document.body.append(kaydirac);
kaydirac.oninput=()=>{orman.volume=+kaydirac.value;yaz('kk-ses',+kaydirac.value)};
/* nefes: basılı tutarken nefes sesi */
const nd=$('nefes'),etiket=D('Basılı tut, derin nefes al|Hold and breathe deeply|Halten und tief einatmen|Mantén y respira hondo|Maintiens et respire profondément|Tieni premuto e respira a fondo'),alirken=D('Nefes al…|Breathe in…|Atme ein…|Inspira…|Inspire…|Inspira…');
nd.textContent=etiket;nd.style.minWidth='min(100%,340px)';
let soluk=null;
function nefesSesi(sure,veris){
  if(!acik)return null;
  ses2=ses2||new (window.AudioContext||window.webkitAudioContext)();ses2.resume();
  const t=ses2.currentTime,buf=ses2.createBuffer(1,ses2.sampleRate*2,ses2.sampleRate),v=buf.getChannelData(0);
  for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1;
  const s=ses2.createBufferSource(),f=ses2.createBiquadFilter(),g=ses2.createGain();s.buffer=buf;s.loop=true;f.type='bandpass';f.Q.value=.8;
  f.frequency.setValueAtTime(veris?1100:350,t);f.frequency.linearRampToValueAtTime(veris?300:1300,t+sure);
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.6,t+sure*(veris?.25:.8));g.gain.linearRampToValueAtTime(.001,t+sure);
  s.connect(f).connect(g).connect(ses2.destination);s.start(t);s.stop(t+sure+.1);return s;
}
function nefesBasla(){
  if(soluk||!$('isim').value.trim()||!$('ruh').value||!$('ot').value)return;
  orman.volume=+kaydirac.value*.35;nd.textContent=alirken;soluk=nefesSesi(3.1,false)||true;
}
function nefesBitir(){
  if(!soluk)return;if(soluk.stop)try{soluk.stop()}catch(e){}
  soluk=null;orman.volume=+kaydirac.value;nd.textContent=etiket;
}
nd.addEventListener('pointerdown',nefesBasla);
nd.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)nefesBasla()});
['pointerup','pointerleave','pointercancel','keyup'].forEach(o=>nd.addEventListener(o,nefesBitir));
nd.oncontextmenu=e=>e.preventDefault();
new MutationObserver(()=>{if($('giris').hidden){nefesBitir();nefesSesi(2.5,true)}}).observe($('giris'),{attributeFilter:['hidden']});
/* ters kart ayarı */
const ayar=document.createElement('label');ayar.style.display='block';
ayar.innerHTML='<input type="checkbox" style="display:inline;width:auto;margin-right:8px">';
ayar.append(D('Ters kartlar da çıksın|Include reversed cards|Mit umgekehrten Karten|Incluir cartas invertidas|Avec cartes renversées|Con carte rovesciate'));
const kutucuk=ayar.firstChild;kutucuk.checked=oku('kk-ters',true);kutucuk.onchange=()=>yaz('kk-ters',kutucuk.checked);$('yontem').after(ayar);
/* günlük seri */
const gunNo=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),seriYaz=document.createElement('p');$('neden').append(seriYaz);
function seriGoster(){const s=oku('kk-seri',null);seriYaz.textContent=s&&gunNo-s.g<2?`🌱 ${D('Gün serisi|Day streak|Tage in Folge|Días seguidos|Jours d’affilée|Giorni di fila')}: ${s.n}`:''}
const bitirOnce=bitir;
bitir=function(c){bitirOnce(c);
  if(c.length===1){const s=oku('kk-seri',null);if(!s||s.g!==gunNo)yaz('kk-seri',{g:gunNo,n:s&&gunNo-s.g===1?s.n+1:1});seriGoster()}};
seriGoster();
