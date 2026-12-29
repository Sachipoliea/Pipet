/* Kart büyüsü. Sıra: tr|en|de|es|fr|it */
const bs=bolum('buyu','Kart büyüsü|Card spell|Kartenzauber|Hechizo de cartas|Sort des cartes|Incanto delle carte');
document.querySelectorAll('.sekme').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.sekme').forEach(x=>{x.setAttribute('aria-pressed',x===b);$(x.dataset.s).hidden=x!==b});
  if(b.dataset.s==='defter')defter();if(b.dataset.s==='buyu')dilekler();
});
const kutu=el(bs,'div','','liste');
el(kutu,'h2',D('Dileğini karta fısılda|Whisper your wish to the card|Flüstere der Karte deinen Wunsch|Susurra tu deseo a la carta|Murmure ton vœu à la carte|Sussurra il desiderio alla carta'));
const dm=el(kutu,'textarea');dm.maxLength=300;dm.placeholder=D('Dileğin|Your wish|Dein Wunsch|Tu deseo|Ton vœu|Il tuo desiderio');
el(kutu,'label',D('Ne zamana kadar gerçekleşsin?|By when should it come true?|Bis wann soll er wahr werden?|¿Para cuándo?|Pour quand ?|Entro quando?'));
const dt=el(kutu,'input');dt.type='date';dt.min=new Date().toISOString().slice(0,10);
const dh=el(kutu,'input');dh.maxLength=1;dh.placeholder=D('İstediğin şeyin ya da kişinin baş harfi|Initial of what or whom you wish for|Anfangsbuchstabe des Gewünschten|Inicial de lo que deseas|Initiale de ce que tu souhaites|Iniziale di ciò che desideri');
const dbtn=el(kutu,'button',D('🕯️ Büyüyü mühürle|🕯️ Seal the spell|🕯️ Zauber besiegeln|🕯️ Sellar el hechizo|🕯️ Sceller le sort|🕯️ Sigilla l’incanto'));
el(kutu,'p',D('Bu bir oyundur; yüzdeler gerçek bir ihtimali ölçmez.|This is a game; the percentages do not measure real chances.|Ein Spiel; die Prozente messen keine echten Chancen.|Es un juego; los porcentajes no miden probabilidades reales.|C’est un jeu ; les pourcentages ne mesurent rien de réel.|È un gioco; le percentuali non misurano probabilità reali.'));
const son2=el(bs,'div'),liste=el(bs,'div');
const ZARAR=/ölsün|gebersin|zarar gör|acı çek|hasta olsun|should die|to die|suffer|hurt (him|her|them)|soll sterben|leiden soll|que muera|que sufra|qu.il meure|qu.elle meure|souffre|che muoia|che soffra/i;
const SONUC=[
['İyi|Good|Gut|Bueno|Bon|Buono','#5d7048','Rüzgâr senden yana: dileğin şu güçle yol bulabilir|The wind is with you: your wish may find its way through|Der Wind ist mit dir: dein Wunsch kommt voran durch|El viento te ayuda: tu deseo puede abrirse paso con|Le vent te porte : ton vœu peut avancer grâce à|Il vento ti aiuta: il desiderio può farsi strada con'],
['Gri|Grey|Grau|Gris|Gris|Grigio','#8a8578','Ne evet ne hayır: beklenmedik bir biçimde ya da gecikerek gelebilir. Belirleyici tema|Neither yes nor no: it may arrive late or in another shape. The deciding theme|Weder ja noch nein: vielleicht später oder anders. Entscheidend ist|Ni sí ni no: quizá llegue tarde o distinto. El tema decisivo|Ni oui ni non : plus tard ou autrement. Le thème décisif|Né sì né no: forse tardi o in altra forma. Il tema decisivo'],
['Kötü|Bad|Schlecht|Malo|Mauvais|Cattivo','#a4533d','Önünde bir engel olabilir; dikkat etmen gereken gölge|There may be an obstacle; the shadow to watch|Es kann ein Hindernis geben; achte auf den Schatten|Puede haber un obstáculo; vigila la sombra|Un obstacle est possible ; surveille l’ombre|Può esserci un ostacolo; attento all’ombra']];
function oranlar(k,ters,tohum){
  let h=0;for(const ch of tohum)h=(h*31+ch.codePointAt(0))%9973;
  const tur=[12,9,18,10].includes(k)?1:[13,15,16].includes(k)?2:0;
  let p=[[58,27,15],[30,50,20],[22,28,50]][tur].slice();if(ters){p[0]-=14;p[2]+=14}
  const kay=h%15-7;p[0]=Math.max(5,p[0]+kay);p[2]=Math.max(5,p[2]-Math.round(kay/2));p[1]=100-p[0]-p[2];return p;
}
dbtn.onclick=()=>{
  son2.innerHTML='';const w=dm.value.trim(),alt=w.toLocaleLowerCase('tr')+' '+w.toLowerCase();
  const uyar=m=>el(son2,'p',m,'liste');
  if(KRIZ.test(alt))return uyar(DESTEK[DIL?DI+1:0]);
  if(ZARAR.test(alt))return uyar(D('Kartlar kimsenin zarar görmesi için mühürlenmez. İçindeki öfke ağırsa güvendiğin biriyle konuş, sonra kendin için bir dilek yaz.|The cards are not sealed to harm anyone. If the anger is heavy, talk to someone, then make a wish for yourself.|Die Karten werden nicht zum Schaden anderer besiegelt. Sprich mit jemandem und wünsch dir etwas für dich.|Las cartas no se sellan para dañar. Habla con alguien y pide algo para ti.|On ne scelle pas les cartes pour nuire. Parles-en, puis fais un vœu pour toi.|Le carte non si sigillano per fare del male. Parlane, poi esprimi un desiderio per te.'));
  if(!w||!dt.value||!dh.value.trim())return uyar(D('Dilek, tarih ve baş harfi doldur.|Fill in wish, date and initial.|Wunsch, Datum und Buchstabe ausfüllen.|Completa deseo, fecha e inicial.|Remplis vœu, date et initiale.|Compila desiderio, data e iniziale.'));
  const k=rast(K.length),ters=tersMi(),harf=dh.value.trim().toLocaleUpperCase(DIL||'tr'),p=oranlar(k,ters,w+dt.value+harf),gun=Math.max(0,Math.ceil((new Date(dt.value)-Date.now())/864e5));
  kartSesi();const a=el(son2,'div','','liste');a.style.textAlign='center';
  kartKutu(a,k,ters,`✦ ${harf} ✦ ${dt.value} (${gun} ${D('gün|days|Tage|días|jours|giorni')})`);
  SONUC.forEach(([ad,renk,metin],i)=>{el(a,'h3',`${D(ad)}: %${p[i]}`);const c=el(a,'div');c.style.cssText=`height:12px;border-radius:6px;width:${p[i]}%;background:${renk}`;
    el(a,'p',`${D(metin)}: ${i===1?K[k][2]:AG[k][i?1:0]}.`)});
  el(a,'p',D(`“${harf}” harfini gün içinde gördüğünde dileğin için küçük bir adım at.|When you notice the letter “${harf}”, take one small step toward your wish.|Siehst du den Buchstaben „${harf}“, mach einen kleinen Schritt.|Cuando veas la letra “${harf}”, da un pequeño paso.|Quand tu vois la lettre « ${harf} », fais un petit pas.|Quando vedi la lettera “${harf}”, fai un piccolo passo.`));
  yaz('kk-dilek',[{w,t:dt.value,h:harf,k},...oku('kk-dilek',[])].slice(0,30));dilekler();
};
function dilekler(){
  liste.innerHTML='';const d=oku('kk-dilek',[]);if(!d.length)return;
  const b=el(liste,'div','','liste');el(b,'h3',D('Mühürlü dileklerin|Your sealed wishes|Deine Wünsche|Tus deseos sellados|Tes vœux scellés|I tuoi desideri'));
  d.forEach((x,i)=>{const s=el(b,'p',`${x.t} · ${x.h} · ${x.w} (${K[x.k][0]})${x.o?' · '+x.o:''} `);
    if(!x.o&&new Date(x.t)<=new Date()){el(s,'span',D('Gerçekleşti mi?|Did it come true?|Ist er wahr geworden?|¿Se cumplió?|S’est-il réalisé ?|Si è avverato?'));
      ['✅','🌫️','❌'].forEach(o=>el(s,'button',o).onclick=()=>{d[i].o=o;yaz('kk-dilek',d);dilekler()})}});
}
/* günlük kart açıklaması her dilde */
[...$('neden').childNodes].filter(x=>x!==seriYaz).forEach(x=>x.remove());
el($('neden'),'b',D('Günün kartı ne işe yarar?|What is the card of the day for?|Wozu dient die Tageskarte?|¿Para qué sirve la carta del día?|À quoi sert la carte du jour ?|A cosa serve la carta del giorno?'));
seriYaz.before(D(' Geleceği haber vermez; güne tek bir niyetle başlamanı sağlar. Sabah kartını çek, temasını fark et, akşam bir cümle yaz.| It does not predict; it gives your day one intention. Draw in the morning, notice the theme, write a line at night.| Sie sagt nichts voraus; sie gibt dem Tag einen Vorsatz. Morgens ziehen, abends einen Satz schreiben.| No predice; da al día una intención. Saca la carta por la mañana y escribe una frase por la noche.| Elle ne prédit rien ; elle donne une intention au jour. Tire le matin, écris une phrase le soir.| Non predice; dà un intento alla giornata. Pesca al mattino, scrivi una frase la sera.'));
/* ekran okuyucu etiketleri */
[['#isim','Ad|Name|Name|Nombre|Prénom|Nome'],['#cins','Cinsiyet|Gender|Geschlecht|Género|Genre|Genere'],['#ruh','Ruh hali|Mood|Stimmung|Ánimo|Humeur|Umore'],['#ot','Bitki|Herb|Kraut|Hierba|Herbe|Erba'],['#hayvan','Hayvan|Animal|Tier|Animal|Animal|Animale'],['#konu','Konu|Topic|Thema|Tema|Thème|Tema'],['#soru','Soru|Question|Frage|Pregunta|Question|Domanda'],['#yontem','Yöntem|Method|Methode|Método|Méthode|Metodo']].forEach(([s,m])=>document.querySelector(s).setAttribute('aria-label',D(m)));
