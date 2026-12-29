// Açılımlar, doğum kartı, haftalık kart, SSS. Sıra: tr|en|de|es|fr|it
const M=s=>s.split('|')[DIL?DI+1:0];
const ACILIM=[
['Evet / Hayır|Yes / No|Ja / Nein|Sí / No|Oui / Non|Sì / No',['Cevap|Answer|Antwort|Respuesta|Réponse|Risposta']],
['İlişki falı|Love spread|Liebeslegung|Tirada del amor|Tirage amour|Stesa d’amore',['Sen|You|Du|Tú|Toi|Tu','Karşındaki|The other person|Die andere Person|La otra persona|L’autre|L’altra persona','Aranızdaki bağ|The bond|Das Band|El vínculo|Le lien|Il legame']],
['İki yol arasında|Two choices|Zwei Wege|Dos caminos|Deux chemins|Due strade',['A yolu|Path A|Weg A|Camino A|Voie A|Strada A','B yolu|Path B|Weg B|Camino B|Voie B|Strada B','Tavsiye|Advice|Rat|Consejo|Conseil|Consiglio']],
['Kelt Haçı (10 kart)|Celtic Cross (10 cards)|Keltisches Kreuz (10 Karten)|Cruz celta (10 cartas)|Croix celtique (10 cartes)|Croce celtica (10 carte)',['Durum|Situation|Lage|Situación|Situation|Situazione','Engel|Challenge|Hindernis|Obstáculo|Obstacle|Ostacolo','Hedef|Goal|Ziel|Meta|But|Meta','Kök|Root|Wurzel|Raíz|Racine|Radice','Geçmiş|Past|Vergangenheit|Pasado|Passé|Passato','Yakın gelecek|Near future|Nahe Zukunft|Futuro cercano|Futur proche|Futuro prossimo','Sen|You|Du|Tú|Toi|Tu','Çevren|Surroundings|Umfeld|Entorno|Entourage|Ambiente','Umut ve korku|Hopes and fears|Hoffnung und Angst|Esperanzas y miedos|Espoirs et peurs|Speranze e timori','Olası sonuç|Likely outcome|Möglicher Ausgang|Resultado posible|Issue probable|Esito possibile']],
['Haftalık kart|Card of the week|Wochenkarte|Carta de la semana|Carte de la semaine|Carta della settimana',['Bu hafta|This week|Diese Woche|Esta semana|Cette semaine|Questa settimana']]];
const sekmeler=document.querySelector('nav');
const bolum=(id,ad)=>{const b=document.createElement('button');b.className='sekme';b.dataset.s=id;b.setAttribute('aria-pressed','false');b.textContent=M(ad);sekmeler.append(b);
  const s=document.createElement('section');s.id=id;s.hidden=true;$('fal').before(s);return s};
const acs=bolum('acilim','Açılımlar|Spreads|Legesysteme|Tiradas|Tirages|Stese'),dog=bolum('dogum','Doğum kartın|Birth card|Geburtskarte|Carta natal|Carte de naissance|Carta di nascita'),sss=bolum('sss','Nasıl bakılır?|How it works|So geht’s|Cómo funciona|Mode d’emploi|Come funziona');
document.querySelectorAll('.sekme').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.sekme').forEach(x=>{x.setAttribute('aria-pressed',x===b);$(x.dataset.s).hidden=x!==b});
  if(b.dataset.s==='defter')defter();
});
const el=(p,t,m,c)=>{const e=document.createElement(t);if(m)e.textContent=m;if(c)e.className=c;p.append(e);return e};
const kartKutu=(p,no,ters,baslik)=>{const a=el(p,'article');el(a,'h3',baslik);const i=el(a,'img');i.src=resim(no);i.alt=K[no][0];i.style.cssText='width:100%;border-radius:10px'+(ters?';rotate:180deg':'');
  el(a,'h2',K[no][0]);el(a,'div',T(ters?'Ters':'Düz'),'yon');el(a,'p',K[no][ters?4:3])};
const dugmeler=el(acs,'div'),sonuc=el(acs,'div');sonuc.style.cssText='display:flex;flex-wrap:wrap;gap:20px;justify-content:center;margin-top:20px';
ACILIM.forEach(([ad,yerler],n)=>{el(dugmeler,'button',M(ad)).onclick=()=>{
  sonuc.innerHTML='';kartSesi();
  const deste=[...K.keys()];let c;
  if(n===4){ // aynı hafta boyunca aynı kart
    const hafta=Math.floor((Date.now()/864e5+3)/7),eski=oku('kk-hafta',null);
    c=eski&&eski.h===hafta?eski.c:[[sec(deste),tersMi()]];yaz('kk-hafta',{h:hafta,c});
  }else c=yerler.map(()=>[sec(deste),tersMi()]);
  if(n===0){const [k,t]=c[0],arti=![9,12,13,15,16,18].includes(k),i=[12,9,18].includes(k)?1:(arti!==t?0:2);
    el(sonuc,'h2',M(['EVET|YES|JA|SÍ|OUI|SÌ','BELKİ|MAYBE|VIELLEICHT|QUIZÁS|PEUT-ÊTRE|FORSE','HAYIR|NO|NEIN|NO|NON|NO'][i])).style.width='100%'}
  c.forEach(([k,t],i)=>kartKutu(sonuc,k,t,M(yerler[i])));
  if(c.length>2){const ters=c.filter(x=>x[1]).length;el(sonuc,'p',M(ters>c.length/2?'Ters kartlar çoğunlukta: acele etme, önce düğümü çöz.|Mostly reversed: slow down and untie the knot first.|Meist umgekehrt: erst den Knoten lösen.|Mayoría invertidas: primero deshaz el nudo.|Surtout renversées : dénoue d’abord.|Perlopiù rovesciate: prima sciogli il nodo.':'Düz kartlar ağır basıyor: akış senden yana.|Mostly upright: the flow is with you.|Meist aufrecht: der Fluss ist mit dir.|Mayoría derechas: la corriente te acompaña.|Surtout à l’endroit : le courant te porte.|Perlopiù dritte: la corrente è con te.'),'liste').style.width='100%'}
}});
/* doğum kartı */
el(dog,'p',M('Doğum tarihindeki rakamları toplayarak sana eşlik eden kartı bul.|Add the digits of your birth date to find your companion card.|Die Quersumme deines Geburtsdatums zeigt deine Begleitkarte.|Suma las cifras de tu nacimiento y halla tu carta.|Additionne les chiffres de ta naissance pour trouver ta carte.|Somma le cifre della nascita e trova la tua carta.'),'liste');
const tarih=el(dog,'input');tarih.type='date';tarih.style.cssText='max-width:260px;margin:8px auto';const dk=el(dog,'div');dk.style.cssText='max-width:280px;margin:auto';
tarih.onchange=()=>{dk.innerHTML='';if(!tarih.value)return;let q=[...tarih.value.replace(/-/g,'')].reduce((a,b)=>a+ +b,0);while(q>21)q=[...String(q)].reduce((a,b)=>a+ +b,0);kartKutu(dk,q,false,M('Doğum kartın|Your birth card|Deine Geburtskarte|Tu carta natal|Ta carte de naissance|La tua carta di nascita'))};
/* SSS */
[['Fal nasıl açılır?|How do I start?|Wie beginne ich?|¿Cómo empiezo?|Comment commencer ?|Come inizio?','Sorunu net ve açık uçlu düşün, sakince nefes al, sonra kartını çek.|Think of a clear, open question, breathe, then draw.|Stell eine klare, offene Frage, atme und zieh.|Piensa una pregunta abierta, respira y saca carta.|Pose une question ouverte, respire et tire.|Pensa una domanda aperta, respira e pesca.'],
['Ters kart kötü mü?|Is a reversed card bad?|Ist umgekehrt schlecht?|¿Es mala una carta invertida?|Une carte renversée est-elle mauvaise ?|La carta rovesciata è negativa?','Hayır. O enerjinin içe döndüğünü ya da beklediğini anlatır.|No. It means the energy is inward or waiting.|Nein. Die Energie wirkt nach innen oder wartet.|No. La energía está hacia dentro o en espera.|Non. L’énergie est intérieure ou en attente.|No. L’energia è interiore o in attesa.'],
['Kartlar geleceği bilir mi?|Do cards predict the future?|Sagen Karten die Zukunft voraus?|¿Predicen el futuro?|Les cartes prédisent-elles l’avenir ?|Le carte predicono il futuro?','Hayır. Bu site eğlence ve düşünme amaçlıdır; sağlık, hukuk ve para kararlarında uzmana danış.|No. This is for fun and reflection; ask a professional about health, law or money.|Nein. Zur Unterhaltung; bei Gesundheit, Recht und Geld frag Fachleute.|No. Es entretenimiento; en salud, leyes o dinero consulta a un profesional.|Non. C’est un divertissement ; pour santé, droit ou argent, vois un professionnel.|No. È per svago; per salute, legge o denaro chiedi a un esperto.']].forEach(([s,c])=>{const d=el(sss,'details','', 'liste');el(d,'summary',M(s));el(d,'p',M(c))});
