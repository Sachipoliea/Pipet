const L=(...a)=>a[DIL?DI+1:0]??a[1];
/* sesler: kodla üretilir */
let ses2;
function hisirti(gecikme,sure,frekans,siddet){
  if(!acik)return;
  ses2=ses2||new (window.AudioContext||window.webkitAudioContext)();ses2.resume();
  const buf=ses2.createBuffer(1,Math.ceil(ses2.sampleRate*sure),ses2.sampleRate),v=buf.getChannelData(0);
  for(let i=0;i<v.length;i++)v[i]=(Math.random()*2-1)*Math.pow(1-i/v.length,2);
  const s=ses2.createBufferSource(),f=ses2.createBiquadFilter(),g=ses2.createGain(),t=ses2.currentTime+gecikme;
  s.buffer=buf;f.type='bandpass';f.frequency.setValueAtTime(frekans,t);f.frequency.exponentialRampToValueAtTime(frekans*2,t+sure);g.gain.value=siddet;
  s.connect(f).connect(g).connect(ses2.destination);s.start(t);
}
const zarSesi=()=>[0,.09,.17,.28,.37,.5,.62,.78,.92].forEach(t=>hisirti(t,.05,900+Math.random()*900,.7));
const kartSesi=()=>{hisirti(0,.35,1200,.45);hisirti(.55,.07,500,.6)};
new MutationObserver(()=>{if($('zar').classList.contains('don'))zarSesi()}).observe($('zar'),{attributeFilter:['class']});
new MutationObserver(m=>m.forEach(x=>{if(x.target.classList.contains('acik'))kartSesi()})).observe($('masa'),{subtree:true,attributeFilter:['class']});
/* ay evresi */
const yas=(((Date.now()-Date.UTC(2000,0,6,18,14))/864e5)%29.5306+29.5306)%29.5306,ev=Math.round(yas/29.5306*8)%8;
const EVRE=L('Yeni ay|Büyüyen hilal|İlk dördün|Büyüyen ay|Dolunay|Küçülen ay|Son dördün|Küçülen hilal','New moon|Waxing crescent|First quarter|Waxing gibbous|Full moon|Waning gibbous|Last quarter|Waning crescent','Neumond|Zunehmende Sichel|Erstes Viertel|Zunehmender Mond|Vollmond|Abnehmender Mond|Letztes Viertel|Abnehmende Sichel').split('|');
const ay=document.createElement('p');ay.className='liste';
ay.textContent=`${'🌑🌒🌓🌔🌕🌖🌗🌘'.match(/./gu)[ev]} ${EVRE[ev]} · `+(ev===0?L('Yeni bir niyet yaz.','Write a new intention.','Schreib einen neuen Vorsatz auf.','Escribe una intención.','Écris une intention.','Scrivi un intento.'):ev<4?L('Niyetini büyütecek küçük bir adım at.','Take a small step to grow your intention.','Mach einen kleinen Schritt für dein Vorhaben.'):ev===4?L('Sonuçlara bak ve kutla.','Look at what has ripened and celebrate.','Sieh, was gereift ist, und feiere.'):L('Artık taşımak istemediğini bırak.','Let go of what you no longer want to carry.','Lass los, was du nicht mehr tragen willst.'));
$('oyun').prepend(ay);
/* falı resim olarak indir */
const indir=document.createElement('button');indir.hidden=true;indir.textContent=L('Resim olarak indir','Save as image','Als Bild speichern');$('paylas').after(indir);
new MutationObserver(()=>indir.hidden=$('paylas').hidden).observe($('paylas'),{attributeFilter:['hidden']});
indir.onclick=()=>{
  const a=[...$('masa').querySelectorAll('article')];if(!a.length)return;
  const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1080;c.height=1350;
  x.fillStyle='#f4ead0';x.fillRect(0,0,1080,1350);x.strokeStyle='#a68a45';x.lineWidth=8;x.strokeRect(30,30,1020,1290);
  x.textAlign='center';x.fillStyle='#4c5f3c';x.font='bold 90px Metamorphous, serif';x.fillText('Kök & Kehanet',540,190);
  const w=a.length>1?310:560,h=w*1.5,y=a.length>1?420:280;
  a.forEach((k,i)=>{const px=540-(a.length*w+(a.length-1)*25)/2+i*(w+25),img=k.querySelector('.on img');
    x.save();x.translate(px+w/2,y+h/2);if(k.querySelector('.ters'))x.rotate(Math.PI);x.drawImage(img,-w/2,-h/2,w,h);x.restore();
    x.fillStyle='#3b3226';x.font='bold 32px Metamorphous, serif';x.fillText(k.querySelector('h2').textContent,px+w/2,y+h+55,w);
    x.font='28px "EB Garamond", serif';x.fillText(k.querySelector('.yon').textContent,px+w/2,y+h+95)});
  const l=document.createElement('a');l.download='falim.png';l.href=c.toDataURL('image/png');l.click();
};
/* akşam notu */
new MutationObserver(()=>{
  if($('notlar'))return;
  const d=document.createElement('div');d.id='notlar';d.className='liste';
  d.innerHTML=`<h3>${L('Akşam notu','Evening note','Abendnotiz')}</h3><textarea maxlength="500" aria-label="Note"></textarea><button>${L('Kaydet','Save','Speichern')}</button>`;
  d.querySelector('button').onclick=()=>{const m=d.querySelector('textarea').value.trim();if(!m)return;
    yaz('kk-notlar',[{t:new Date().toLocaleDateString('tr'),m},...oku('kk-notlar',[])].slice(0,60));d.remove();defter()};
  oku('kk-notlar',[]).forEach(n=>{const p=document.createElement('p');p.textContent=`${n.t}: ${n.m}`;d.append(p)});
  $('defter').prepend(d);
}).observe($('defter'),{childList:true});

/* gelişmiş yorum */
yorumDis=function(c){
  const y=$('yorum');y.innerHTML='';
  const ekle=(t,m)=>{const x=document.createElement(t);x.textContent=m;y.append(x)};
  const M={en:['what the earth tells you','Behind you','Where you stand','Ahead','Today','Its plant','Hidden card'],de:['was die Erde dir sagt','Hinter dir','Wo du stehst','Vor dir','Heute','Ihre Pflanze','Verborgene Karte'],es:['lo que dice la tierra','Detrás de ti','Donde estás','Por delante','Hoy','Su planta','Carta oculta'],fr:['ce que dit la terre','Derrière toi','Où tu en es','Devant toi','Aujourd’hui','Sa plante','Carte cachée'],it:['cosa dice la terra','Alle spalle','Dove sei','Davanti a te','Oggi','La sua pianta','Carta nascosta']}[DIL];
  ekle('h2',`${kisi.isim}, ${M[0]}`);
  ekle('p',[kisi.ruh,kisi.ot,kisi.hayvan].filter(Boolean).map(T).join(' · '));
  c.forEach(([k,t],i)=>{const [ad,bitki,dil,duz,ters]=K[k];ekle('h3',`${c.length>1?M[i+1]:M[4]}: ${ad}`);ekle('p',`${t?ters:duz} ${M[5]}: ${bitki} (${dil}).`)});
  if(c.length>1){let q=c.reduce((a,x)=>a+x[0],0);while(q>21)q=String(q).split('').reduce((a,b)=>a+ +b,0);ekle('h3',`${M[6]}: ${K[q][0]}`);ekle('p',K[q][3])}
  y.hidden=false;
};
const BAG={'6,15':'Sevgi ile bağımlılık aynı açılımda: seni besleyen bağla seni tutan bağı ayır.','13,17':'Bitişin hemen yanında umut var: kapanan şey iyileşmeye yer açıyor.','16,17':'Sarsıntı ve yıldız birlikte: yıkılanın yerine daha gerçek bir şey kurulabilir.','9,18':'Ermiş ile Ay: cevabı kalabalıkta değil, sessizlikte ayıkla.','1,7':'Büyücü ile Savaş Arabası: beceri ve irade birleşmiş, başlamak için iyi bir an.','3,4':'İmparatoriçe ile İmparator: şefkat ve düzeni birlikte kurman isteniyor.','0,21':'Deli ile Dünya: bir döngü biterken yenisi aynı kapıdan giriyor.','10,19':'Çark ile Güneş: şans dönerken görünür olmaktan çekinme.','2,6':'Azize ile Aşıklar: söylemeden bildiğin bir şey seçimini belirliyor.','8,15':'Güç ile Şeytan: alışkanlığı zorla değil, sabırla çözersin.','12,7':'Asılan Adam ile Savaş Arabası: önce bekle, sonra tek yöne sür.','14,16':'Denge ile Kule: sarsılırken ölçünü koruman seni taşır.'};
const eskiYorum=yorumla;
yorumla=function(c){
  eskiYorum(c);
  const y=$('yorum'),ekle=(t,m)=>{const x=document.createElement(t);x.textContent=m;y.append(x)};
  if(!DIL&&c.length>1){
    const bag=Object.keys(BAG).filter(a=>a.split(',').every(n=>c.some(x=>x[0]===+n)));
    const [a,b,d]=c.map(x=>x[1]);
    ekle('h3','Kartlar arasındaki bağ');
    bag.forEach(k=>ekle('p',BAG[k]));
    ekle('p',a&&!d?'Akış açılıyor: geçmişteki tıkanıklık ileride çözülmeye dönük.':!a&&d?'Akış daralıyor: bugün işleyen şeyi ihmal etme, ileride dikkat istiyor.':b?'Kilit nokta bugün: ortadaki düğüm çözülmeden gelecek netleşmez.':'Akış tutarlı: geçmişten geleceğe aynı yönde bir ip uzanıyor.');
  }
  if($('soru').value.trim()){
    const puan=c.reduce((s,[k,t])=>s+([0,1,3,6,7,8,10,14,17,19,21,22,23,24,25,26,27].includes(k)?(t?0:1):[12,15,16,18].includes(k)?(t?0:-1):0),0),i=puan>0?0:puan<0?2:1;
    ekle('h3',L('Sorunun eğilimi','Leaning for your question','Tendenz zu deiner Frage','Tendencia de tu pregunta','Tendance pour ta question','Tendenza per la tua domanda'));
    ekle('p',[L('Evete yakın.','Leaning yes.','Eher ja.','Más bien sí.','Plutôt oui.','Più sì che no.'),L('Henüz belli değil.','Not decided yet.','Noch offen.','Aún abierto.','Encore ouvert.','Ancora aperto.'),L('Şimdilik bekle.','Wait for now.','Warte vorerst.','Espera por ahora.','Attends pour l’instant.','Aspetta per ora.')][i]);
  }
};
/* parşömen */
const st=document.createElement('style');
st.textContent=`#yorum{position:relative;border:0;border-radius:4px;margin:48px auto;padding:56px clamp(24px,6vw,60px);color:#43301a;
background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.04' numOctaves='5'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .3 0 0 0 0 .1 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),#ead7a8;
box-shadow:inset 0 0 70px #8a5a1fb0,inset 0 0 14px #5c3a12,0 18px 40px #3b26104d;animation:ac 1.4s ease-out}
#yorum::before,#yorum::after{content:"";position:absolute;left:-12px;right:-12px;height:26px;border-radius:13px;background:linear-gradient(#f3e3b8,#b98d4c 70%,#7a5526);box-shadow:0 5px 10px #3b261066}
#yorum::before{top:-13px}#yorum::after{bottom:-13px}#yorum h2,#yorum h3{color:#6b3a17}
@keyframes ac{from{clip-path:inset(0 -20px 100% -20px)}to{clip-path:inset(-20px -20px -20px -20px)}}@media(prefers-reduced-motion:reduce){#yorum{animation:none}}`;
document.head.append(st);

/* hayvan elçileri */
GECMIS.push('uzun bir süre kabuğuna çekilip güç toplamışsın','bir işaretin peşinden gidip yolunu bulmuşsun','zekân sayesinde dar bir yerden sıyrılmışsın','hızlı karar vermen gereken bir an yaşamışsın','sevdiklerin için dimdik durmuşsun','kimsenin görmediği bir gerçeği sezmişsin');
OGUT.push('Bu hafta kendine gerçek bir dinlenme günü ayır.','Gözüne tekrar tekrar çarpan şeyi not et.','Sorunun etrafından dolaşan ikinci bir yol ara.','İlk hissini küçümseme, küçük bir adımla sına.','Sana iyi gelen insanlarla buluş.','Karar vermeden önce sessizce gözlemle.');
GUN.push('gücünü tek bir işe sakla','karşılaştığın güzel bir ayrıntıyı takip et','bir sorunu alışılmadık yoldan çöz','ertelediğin küçük cesareti göster','yakın bir dostunu ara','konuşmadan önce iyice dinle');
SORU.push('Bugün ne zaman gerçekten dinlendim?','Hangi işareti fark ettim?','Nerede akıllıca davrandım?','Neye hızlıca evet dedim?','Kimin yanında oldum?','Neyi ilk kez açıkça gördüm?');
const ELCI=['Ayı bir mağara bekçisidir: her şeye yetişmek zorunda değilsin. Neye enerji harcayacağını sen seçersin.','Ak geyik ormanda nadir görünür: karşına çıkan küçük tesadüfler bu dönem dikkatini hak ediyor.','Tilki kapıyı zorlamaz, yan yolu bulur: aynı meseleye bambaşka bir açıdan yaklaşmayı dene.','Tavşan ay ışığında tetiktedir: fırsat kısa sürebilir, ama korkuyla değil sezgiyle sıçra.','Kurt tek avlanmaz: bu yükü paylaşabileceğin biri var, ondan yardım istemek zayıflık değil.','Baykuş geceyi okur: söylenenlerin arasındaki boşluğa bak, cevap orada olabilir.'];
const KENDI={Ayı:22,Geyik:23,Tilki:24,Tavşan:25,Kurt:26,Baykuş:27};
const oncekiYorum=yorumla;
yorumla=function(c){
  oncekiYorum(c);
  const y=$('yorum'),ekle=(t,m)=>{const x=document.createElement(t);x.textContent=m;y.append(x)};
  c.filter(x=>x[0]>21).forEach(([k,t])=>{
    ekle('h3',L('Hayvan elçin','Your animal messenger','Dein Tierbote','Tu animal mensajero','Ton animal messager','Il tuo animale messaggero')+': '+K[k][0]);
    ekle('p',DIL?K[k][t?4:3]:ELCI[k-22]+(t?' Ters geldiği için bu gücü şimdilik kendine karşı kullanıyor olabilirsin.':''));
    if(KENDI[kisi.hayvan]===k)ekle('p',L('Girişte seçtiğin hayvan kartlardan da çıktı: bu falın en güçlü işareti bu.','The animal you chose also appeared in the cards: the strongest sign here.','Dein gewähltes Tier erschien auch in den Karten: das stärkste Zeichen.','El animal que elegiste salió en las cartas: la señal más fuerte.','L’animal choisi est sorti dans les cartes : le signe le plus fort.','L’animale scelto è uscito nelle carte: il segno più forte.'));
  });
};
