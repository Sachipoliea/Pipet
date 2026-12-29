const DIL=(()=>{try{return localStorage.getItem('kk-dil')||''}catch(e){return ''}})();
const DI=Math.max(0,['en','de','es','fr','it'].indexOf(DIL));
const KARTLAR=[
`Fool|Dandelion|trusting the wind|A new start is at the door. Follow your curiosity.|You are rushing. Look before you leap.
Magician|Sage|turning intent into action|You have what you need. Time to act.|Your power is scattered. Focus on one thing.
High Priestess|Moonflower|quiet knowing|Your inner voice knows. Listen.|You are silencing your intuition.
Empress|Rose and wheat|abundance|Your effort is sprouting. Nurture yourself and others.|You are tired of giving. Water your own soil.
Emperor|Oak|strong roots|Set order and boundaries.|Rigidity wears you out. Bend a little.
Hierophant|Olive|inherited wisdom|Take advice from someone experienced.|Old rules feel tight. Question your path.
Lovers|Honeysuckle|embrace|A heartfelt bond and an important choice.|Your choice and values clash. Speak honestly.
Chariot|Laurel|victory|Move forward with will.|You are pulled two ways. Choose a route.
Strength|Poppy and thistle|gentle courage|Softness beats force. Be patient.|Self-doubt. Remember your past courage.
Hermit|Fern and moss|slowness|Step back; the answer clears in solitude.|You have hidden long enough. Open the door.
Wheel of Fortune|Four-season branch|cycles|The season turns. Meet the chance.|Same loop again. Notice what repeats.
Justice|White lily|clarity|Truth surfaces. Decide fairly.|The scales tilt. See your share.
Hanged Man|Willow|surrender|Wait and look from another angle.|Stalling. Stop postponing.
Death|Mushroom and sprout|transformation|One phase ends and makes room.|You cling to what is over.
Temperance|Iris|harmony|Be measured; things will blend.|Something went too far. Regain your rhythm.
Devil|Thorny ivy|entanglement|Look at a habit that binds you.|The ties are loosening.
Tower|Splitting roots|upheaval|Sudden change breaks false foundations.|You delay the unavoidable.
Star|Jasmine|hope|Healing and inspiration.|Hope has faded. Seek a small light.
Moon|Primrose|blooming at night|Not all is as it seems.|The fog is lifting.
Sun|Sunflower|joy|Success and joy are with you.|Joy is behind a cloud. Celebrate small things.
Judgement|Angel's trumpet|awakening|A calling. Forgive the past and rise.|You judge yourself too hard.
World|Flower wreath|completion|A cycle closes beautifully.|One last step is missing.`,
`Der Narr|Löwenzahn|dem Wind vertrauen|Ein Neuanfang wartet. Folge deiner Neugier.|Du überstürzt etwas. Schau vor dem Sprung.
Der Magier|Salbei|Absicht wird Tat|Du hast, was du brauchst. Handle.|Deine Kraft ist zerstreut.
Die Hohepriesterin|Mondblume|stilles Wissen|Deine innere Stimme weiß es.|Du überhörst deine Intuition.
Die Herrscherin|Rose und Weizen|Fülle|Deine Mühe keimt. Pflege dich.|Du bist vom Geben müde.
Der Herrscher|Eiche|starke Wurzeln|Schaffe Ordnung und Grenzen.|Starrheit erschöpft dich.
Der Hierophant|Olive|überlieferte Weisheit|Hol dir Rat von Erfahrenen.|Alte Regeln werden eng.
Die Liebenden|Geißblatt|Umarmung|Eine Herzensbindung und eine Wahl.|Wahl und Werte widersprechen sich.
Der Wagen|Lorbeer|Sieg|Geh mit Willenskraft voran.|Du wirst hin- und hergezogen.
Die Kraft|Mohn und Distel|sanfter Mut|Sanftheit ist stärker als Zwang.|Selbstzweifel. Erinnere dich an deinen Mut.
Der Eremit|Farn und Moos|Langsamkeit|Zieh dich kurz zurück.|Du warst lange genug allein.
Rad des Schicksals|Jahreszeitenzweig|Kreislauf|Die Zeit dreht sich. Nutze die Chance.|Dieselbe Schleife wieder.
Gerechtigkeit|Weiße Lilie|Klarheit|Die Wahrheit zeigt sich.|Die Waage hängt schief.
Der Gehängte|Weide|Hingabe|Warte und wechsle den Blick.|Schieb nicht länger auf.
Der Tod|Pilz und Keim|Wandlung|Eine Phase endet und macht Platz.|Du hältst an Vergangenem fest.
Mäßigkeit|Iris|Harmonie|Halte Maß.|Etwas wurde zu viel.
Der Teufel|Dornenefeu|Verstrickung|Prüfe eine Gewohnheit, die dich bindet.|Die Fesseln lockern sich.
Der Turm|Sprengende Wurzeln|Erschütterung|Plötzlicher Wandel bricht Falsches auf.|Du verzögerst das Unvermeidliche.
Der Stern|Jasmin|Hoffnung|Heilung und Inspiration.|Die Hoffnung ist blass.
Der Mond|Primel|Blühen bei Nacht|Nicht alles ist, wie es scheint.|Der Nebel lichtet sich.
Die Sonne|Sonnenblume|Freude|Erfolg und Freude begleiten dich.|Die Freude liegt hinter Wolken.
Das Gericht|Engelstrompete|Erwachen|Ein Ruf. Vergib und steh auf.|Du urteilst zu hart über dich.
Die Welt|Blütenkranz|Vollendung|Ein Kreis schließt sich.|Ein letzter Schritt fehlt.`];
const SOZ={};
`Fal|Reading|Legung
Defterim|My journal|Mein Tagebuch
Kart rehberi|Card guide|Kartenlexikon
Ormana girmeden önce|Before entering the forest|Bevor du den Wald betrittst
Cinsiyet (istersen)|Gender (optional)|Geschlecht (optional)
Kadın|Woman|Frau
Erkek|Man|Mann
Belirtmek istemiyorum|Prefer not to say|Keine Angabe
Bugün nasılsın?|How are you today?|Wie geht es dir heute?
Huzurlu|Peaceful|Friedlich
Kaygılı|Anxious|Besorgt
Heyecanlı|Excited|Aufgeregt
Yorgun|Tired|Müde
Kırgın|Hurt|Verletzt
Avucuna bir ot al|Pick a herb|Wähle ein Kraut
Bugün hangi hayvan gibisin? (istersen)|Which animal are you today? (optional)|Welches Tier bist du heute? (optional)
Niyetini düşün ve düğmeye basılı tutarak derin bir nefes al.|Think of your intention, hold the button and breathe deeply.|Denk an dein Anliegen, halte den Knopf und atme tief.
Basılı tut|Hold|Gedrückt halten
Adını, ruh halini ve otunu seç.|Enter your name, mood and herb.|Gib Name, Stimmung und Kraut an.
Bilgilerin hiçbir yere gönderilmez; fal defteri yalnızca bu tarayıcıda saklanır.|Nothing is sent anywhere; your journal stays in this browser.|Nichts wird gesendet; dein Tagebuch bleibt in diesem Browser.
Niyetini tut, zarı at. Toprak cevabını versin.|Hold your intention and roll. Let the earth answer.|Fass einen Vorsatz und würfle. Die Erde antwortet.
Günün kartı|Card of the day|Tageskarte
Günün kartı (bugün çekildi)|Card of the day (already drawn)|Tageskarte (schon gezogen)
Geçmiş, şimdi, gelecek|Past, present, future|Vergangenheit, Gegenwart, Zukunft
Geçmiş|Past|Vergangenheit
Şimdi|Present|Gegenwart
Gelecek|Future|Zukunft
Genel|General|Allgemein
Aşk|Love|Liebe
İş ve okul|Work and study|Arbeit und Studium
Para|Money|Geld
Zar atarak|By dice|Mit Würfel
Desteden kendim seçeyim|Let me pick from the deck|Selbst aus dem Stapel wählen
Zarı at|Roll|Würfeln
Desteyi aç|Spread the deck|Stapel auffächern
Falımı paylaş|Share my reading|Legung teilen
Kopyalandı|Copied|Kopiert
Düz|Upright|Aufrecht
Ters|Reversed|Umgekehrt
Düz:|Upright:|Aufrecht:
Ters:|Reversed:|Umgekehrt:
Sesi kapat|Mute|Ton aus
Sesi aç|Unmute|Ton an
Defteri sil|Clear journal|Tagebuch löschen
Emin misin? Tekrar bas|Sure? Press again|Sicher? Nochmal drücken
Defterin henüz boş. İlk falını açınca burada görünecek.|Your journal is empty.|Dein Tagebuch ist leer.
Eğlence amaçlıdır.|For entertainment only.|Nur zur Unterhaltung.
Her şeyi zara bırak|Leave it all to the dice|Alles dem Würfel überlassen
Aklındaki soru (istersen)|Your question (optional)|Deine Frage (optional)
Adın|Your name|Dein Name`.split('\n').forEach(s=>{const [t,...v]=s.split('|');SOZ[t]=v});
[['Lavanta Biberiye Papatya Adaçayı Nane Melisa Kekik Fesleğen Defne Yasemin Ihlamur Isırgan','Lavender Rosemary Chamomile Sage Mint Lemon-balm Thyme Basil Laurel Jasmine Linden Nettle','Lavendel Rosmarin Kamille Salbei Minze Melisse Thymian Basilikum Lorbeer Jasmin Linde Brennnessel'],
['Kurt Baykuş Geyik Kedi Tilki Ayı Kelebek Kaplumbağa At Kuzgun','Wolf Owl Deer Cat Fox Bear Butterfly Turtle Horse Raven','Wolf Eule Hirsch Katze Fuchs Bär Schmetterling Schildkröte Pferd Rabe']].forEach(([t,e,d])=>t.split(' ').forEach((x,i)=>SOZ[x]=[e.split(' ')[i],d.split(' ')[i]]));
KARTLAR.push(...[
`El Loco,Diente de león,confiar en el viento|Un nuevo comienzo.|Vas con prisa.;El Mago,Salvia,intención hecha acto|Tienes lo necesario.|Energía dispersa.;La Sacerdotisa,Flor de luna,saber callado|Tu voz interior sabe.|Callas tu intuición.;La Emperatriz,Rosa y trigo,abundancia|Tu esfuerzo brota.|Cansancio de dar.;El Emperador,Roble,raíces firmes|Pon orden y límites.|La rigidez pesa.;El Hierofante,Olivo,sabiduría heredada|Pide consejo.|Las reglas aprietan.;Los Enamorados,Madreselva,abrazo|Vínculo y elección.|Elección y valores chocan.;El Carro,Laurel,victoria|Avanza con voluntad.|Dos direcciones tiran.;La Fuerza,Amapola y cardo,valor suave|La suavidad vence.|Dudas de ti.;El Ermitaño,Helecho,lentitud|Retírate un poco.|Demasiado aislamiento.;La Rueda,Rama de estaciones,ciclos|La suerte gira.|El mismo bucle.;La Justicia,Lirio blanco,claridad|La verdad aflora.|Balanza inclinada.;El Colgado,Sauce,entrega|Espera y mira distinto.|Deja de aplazar.;La Muerte,Seta y brote,transformación|Algo acaba y abre espacio.|Te aferras al pasado.;La Templanza,Iris,armonía|Con mesura.|Hubo exceso.;El Diablo,Hiedra espinosa,enredo|Mira el hábito que te ata.|Las ataduras ceden.;La Torre,Raíces que rompen,sacudida|Cambio repentino.|Retrasas lo inevitable.;La Estrella,Jazmín,esperanza|Sanación e inspiración.|La esperanza flaquea.;La Luna,Prímula,florecer de noche|No todo es lo que parece.|La niebla se disipa.;El Sol,Girasol,alegría|Éxito y alegría.|Alegría tras las nubes.;El Juicio,Trompeta de ángel,despertar|Una llamada.|Te juzgas demasiado.;El Mundo,Corona de flores,plenitud|Un ciclo se cierra.|Falta un paso.`,
`Le Mat,Pissenlit,se fier au vent|Un nouveau départ.|Tu vas trop vite.;Le Bateleur,Sauge,passer à l’acte|Tu as ce qu’il faut.|Énergie dispersée.;La Papesse,Fleur de lune,savoir silencieux|Ta voix intérieure sait.|Tu fais taire ton intuition.;L’Impératrice,Rose et blé,abondance|Tes efforts germent.|Fatigue de donner.;L’Empereur,Chêne,racines fortes|Pose un cadre.|La rigidité pèse.;Le Pape,Olivier,sagesse transmise|Demande conseil.|Les règles serrent.;Les Amoureux,Chèvrefeuille,étreinte|Un lien et un choix.|Choix et valeurs s’opposent.;Le Chariot,Laurier,victoire|Avance avec volonté.|Tiraillement.;La Force,Coquelicot et chardon,courage doux|La douceur l’emporte.|Tu doutes de toi.;L’Ermite,Fougère,lenteur|Prends du recul.|Trop d’isolement.;La Roue,Branche des saisons,cycles|La chance tourne.|La même boucle.;La Justice,Lys blanc,clarté|La vérité apparaît.|La balance penche.;Le Pendu,Saule,abandon|Attends, change d’angle.|Cesse de différer.;La Mort,Champignon et pousse,transformation|Une phase s’achève.|Tu t’accroches au passé.;Tempérance,Iris,harmonie|Avec mesure.|Il y a eu excès.;Le Diable,Lierre épineux,entrave|Vois l’habitude qui te lie.|Les liens se relâchent.;La Tour,Racines qui fendent,secousse|Changement soudain.|Tu retardes l’inévitable.;L’Étoile,Jasmin,espoir|Guérison et inspiration.|L’espoir pâlit.;La Lune,Primevère,fleurir la nuit|Tout n’est pas clair.|La brume se lève.;Le Soleil,Tournesol,joie|Réussite et joie.|Joie voilée.;Le Jugement,Trompette des anges,éveil|Un appel.|Tu te juges durement.;Le Monde,Couronne de fleurs,accomplissement|Un cycle se ferme.|Il manque un pas.`,
`Il Matto,Tarassaco,fidarsi del vento|Un nuovo inizio.|Vai di fretta.;Il Mago,Salvia,intenzione in azione|Hai ciò che serve.|Energia dispersa.;La Papessa,Fiore di luna,sapere silenzioso|La voce interiore sa.|Zittisci l’intuito.;L’Imperatrice,Rosa e grano,abbondanza|Il tuo impegno germoglia.|Stanchezza di dare.;L’Imperatore,Quercia,radici salde|Metti ordine e confini.|La rigidità pesa.;Il Papa,Ulivo,saggezza tramandata|Chiedi consiglio.|Le regole stringono.;Gli Amanti,Caprifoglio,abbraccio|Un legame e una scelta.|Scelta e valori stridono.;Il Carro,Alloro,vittoria|Avanza con volontà.|Due direzioni.;La Forza,Papavero e cardo,coraggio gentile|La dolcezza vince.|Dubiti di te.;L’Eremita,Felce,lentezza|Fai un passo indietro.|Troppo isolamento.;La Ruota,Ramo delle stagioni,cicli|La sorte gira.|Lo stesso giro.;La Giustizia,Giglio bianco,chiarezza|La verità emerge.|Bilancia storta.;L’Appeso,Salice,resa|Aspetta e guarda altrove.|Smetti di rimandare.;La Morte,Fungo e germoglio,trasformazione|Una fase finisce.|Ti aggrappi al passato.;La Temperanza,Iris,armonia|Con misura.|C’è stato eccesso.;Il Diavolo,Edera spinosa,intreccio|Guarda l’abitudine che ti lega.|I legami si allentano.;La Torre,Radici che spaccano,scossa|Cambiamento improvviso.|Rimandi l’inevitabile.;La Stella,Gelsomino,speranza|Guarigione e ispirazione.|Speranza fioca.;La Luna,Primula,fiorire di notte|Non tutto è come sembra.|La nebbia si alza.;Il Sole,Girasole,gioia|Successo e gioia.|Gioia tra le nuvole.;Il Giudizio,Tromba d’angelo,risveglio|Una chiamata.|Ti giudichi troppo.;Il Mondo,Corona di fiori,compimento|Un ciclo si chiude.|Manca un passo.`].map(s=>s.split(';').map(k=>k.replace(/,(?=[^|]*\|)/g,'|')).join('\n')));
`Fal|Lectura|Tirage|Lettura
Defterim|Mi diario|Mon journal|Il mio diario
Kart rehberi|Guía de cartas|Guide des cartes|Guida alle carte
Ormana girmeden önce|Antes de entrar al bosque|Avant d’entrer dans la forêt|Prima di entrare nel bosco
Bugün nasılsın?|¿Cómo estás hoy?|Comment vas-tu ?|Come stai oggi?
Huzurlu|En calma|En paix|In pace
Kaygılı|Con inquietud|Dans l’inquiétude|In ansia
Heyecanlı|Con ilusión|Dans l’élan|In fermento
Yorgun|Con cansancio|Dans la fatigue|Stanchezza
Kırgın|Con dolor|Dans la peine|Con dolore
Avucuna bir ot al|Elige una hierba|Choisis une herbe|Scegli un’erba
Bugün hangi hayvan gibisin? (istersen)|¿Qué animal eres hoy? (opcional)|Quel animal es-tu ? (facultatif)|Che animale sei oggi? (facoltativo)
Basılı tut|Mantén pulsado|Maintiens|Tieni premuto
Adın|Tu nombre|Ton prénom|Il tuo nome
Cinsiyet (istersen)|Género (opcional)|Genre (facultatif)|Genere (facoltativo)
Kadın|Mujer|Femme|Donna
Erkek|Hombre|Homme|Uomo
Belirtmek istemiyorum|Prefiero no decirlo|Je préfère ne pas dire|Preferisco non dire
Niyetini düşün ve düğmeye basılı tutarak derin bir nefes al.|Piensa en tu intención, mantén el botón y respira.|Pense à ton intention, maintiens le bouton et respire.|Pensa al tuo intento, tieni premuto e respira.
Her şeyi zara bırak|Dejarlo a los dados|Laisser les dés choisir|Lascia fare ai dadi
Günün kartı|Carta del día|Carte du jour|Carta del giorno
Geçmiş, şimdi, gelecek|Pasado, presente, futuro|Passé, présent, futur|Passato, presente, futuro
Geçmiş|Pasado|Passé|Passato
Şimdi|Presente|Présent|Presente
Gelecek|Futuro|Futur|Futuro
Zarı at|Tirar|Lancer|Lancia
Genel|General|Général|Generale
Aşk|Amor|Amour|Amore
İş ve okul|Trabajo y estudios|Travail et études|Lavoro e studio
Para|Dinero|Argent|Denaro
Zar atarak|Con dado|Au dé|Col dado
Desteden kendim seçeyim|Elegir del mazo|Choisir dans le jeu|Scelgo dal mazzo
Desteyi aç|Abrir el mazo|Étaler le jeu|Apri il mazzo
Düz|Derecha|À l’endroit|Dritta
Ters|Invertida|Renversée|Rovesciata
Düz:|Derecha:|À l’endroit :|Dritta:
Ters:|Invertida:|Renversée :|Rovesciata:
Falımı paylaş|Compartir|Partager|Condividi
Sesi kapat|Silenciar|Couper le son|Silenzia
Sesi aç|Activar sonido|Activer le son|Attiva audio
Aklındaki soru (istersen)|Tu pregunta (opcional)|Ta question (facultatif)|La tua domanda (facoltativa)
Adını, ruh halini ve otunu seç.|Escribe tu nombre, ánimo y hierba.|Indique prénom, humeur et herbe.|Indica nome, umore ed erba.
Eğlence amaçlıdır.|Solo para entretenimiento.|Pour le divertissement.|Solo per divertimento.`.split('\n').forEach(s=>{const [t,...v]=s.split('|');(SOZ[t]=SOZ[t]||[t,t]).splice(2,3,...v)});
[['Lavanta Biberiye Papatya Adaçayı Nane Melisa Kekik Fesleğen Defne Yasemin Ihlamur Isırgan','Lavanda,Romero,Manzanilla,Salvia,Menta,Melisa,Tomillo,Albahaca,Laurel,Jazmín,Tila,Ortiga','Lavande,Romarin,Camomille,Sauge,Menthe,Mélisse,Thym,Basilic,Laurier,Jasmin,Tilleul,Ortie','Lavanda,Rosmarino,Camomilla,Salvia,Menta,Melissa,Timo,Basilico,Alloro,Gelsomino,Tiglio,Ortica'],
['Kurt Baykuş Geyik Kedi Tilki Ayı Kelebek Kaplumbağa At Kuzgun','Lobo,Búho,Ciervo,Gato,Zorro,Oso,Mariposa,Tortuga,Caballo,Cuervo','Loup,Hibou,Cerf,Chat,Renard,Ours,Papillon,Tortue,Cheval,Corbeau','Lupo,Gufo,Cervo,Gatto,Volpe,Orso,Farfalla,Tartaruga,Cavallo,Corvo']].forEach(([t,...v])=>t.split(' ').forEach((x,i)=>SOZ[x].splice(2,3,...v.map(s=>s.split(',')[i]))));
SOZ['Tavşan']=['Rabbit','Hase','Conejo','Lapin','Coniglio'];
const T=s=>DIL&&SOZ[s]?SOZ[s][DI]:s;
const sel=document.createElement('select');sel.style.cssText='width:auto;margin:0;position:fixed;top:8px;left:8px;z-index:20';sel.setAttribute('aria-label','Language');
sel.innerHTML='<option value="">Türkçe</option><option value="en">English</option><option value="de">Deutsch</option><option value="es">Español</option><option value="fr">Français</option><option value="it">Italiano</option>';sel.value=DIL;
sel.onchange=()=>{try{localStorage.setItem('kk-dil',sel.value)}catch(e){}location.reload()};
if(DIL){
  document.documentElement.lang=DIL;
  document.querySelectorAll('option').forEach(o=>o.value=o.getAttribute('value')??o.textContent);
  document.querySelectorAll('[placeholder]').forEach(e=>e.placeholder=T(e.placeholder));
  const cevir=n=>{if(n.nodeType===3){const s=n.data.trim();if(SOZ[s])n.data=SOZ[s][DI]}else if(n.nodeName!=='SCRIPT')n.childNodes.forEach(cevir)};
  new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(cevir))).observe(document.body,{childList:true,subtree:true});
  cevir(document.body);
}
document.body.append(sel);
