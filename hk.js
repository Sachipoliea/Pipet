// hayvan elçileri: 22-27 (ayı, ak geyik, tilki, tavşan, kurt, baykuş)
const HK=(`Ayı|Meşe palamudu ve mantar|güç biriktirmek|Gücün sakin ve derin. Dinlen, sonra sağlam adım at.|Kabuğuna fazla çekildin. Uyanma vakti.
Ak Geyik|Ak zambak|zarif rehberlik|Bir işaret yolunu aydınlatıyor. Nazikçe ilerle.|İşaretleri kaçırıyorsun. Dur ve bak.
Tilki|Böğürtlen ve kristal|kıvrak zekâ|Akıllıca bir yol var. Ayrıntıyı fırsata çevir.|Kurnazlık ters tepebilir. Dürüst kal.
Tavşan|Ay çiçeği|bereket ve sezgi|Hızlı bir gelişme kapıda. Hislerine güven.|Ürkeklik seni tutuyor. Küçük bir cesaret yeter.
Kurt|Böğürtlen ve çam|sadakat|Sürünü ve içgüdünü dinle. Yalnız değilsin.|Güvensizlik seni ayırıyor. Elini uzat.
Baykuş|Meşe dalı|karanlıkta görmek|Gerçeği herkesten önce seziyorsun.|Fazla düşünmek görüşünü bulandırıyor.
`+'');
const HKD={en:`Bear|Acorn and mushroom|gathering strength|Your strength is calm and deep. Rest, then step firmly.|You have hidden too long. Wake up.
White Stag|White lily|graceful guidance|A sign lights your way.|You are missing the signs.
Fox|Bramble and crystal|quick wit|There is a clever way through.|Cunning may backfire. Stay honest.
Hare|Moonflower|fertility and instinct|Something moves fast. Trust your senses.|Shyness holds you back.
Wolf|Bramble and pine|loyalty|Listen to your pack and instinct.|Distrust isolates you.
Owl|Oak branch|seeing in the dark|You sense the truth early.|Overthinking clouds your sight.`,
de:`Bär|Eichel und Pilz|Kraft sammeln|Deine Kraft ist ruhig und tief.|Du hast dich zu lange verkrochen.
Weißer Hirsch|Weiße Lilie|sanfte Führung|Ein Zeichen erhellt den Weg.|Du übersiehst die Zeichen.
Fuchs|Brombeere und Kristall|wacher Verstand|Es gibt einen klugen Weg.|List kann sich rächen.
Hase|Mondblume|Fülle und Instinkt|Etwas bewegt sich schnell.|Scheu hält dich zurück.
Wolf|Brombeere und Kiefer|Treue|Hör auf dein Rudel und deinen Instinkt.|Misstrauen trennt dich.
Eule|Eichenzweig|im Dunkeln sehen|Du spürst die Wahrheit früh.|Grübeln trübt den Blick.`,
es:`Oso|Bellota y seta|reunir fuerza|Tu fuerza es serena.|Llevas demasiado tiempo oculto.
Ciervo Blanco|Lirio blanco|guía suave|Una señal ilumina el camino.|No ves las señales.
Zorro|Zarzamora y cristal|ingenio|Hay un camino astuto.|La astucia puede volverse contra ti.
Liebre|Flor de luna|instinto|Algo avanza deprisa.|La timidez te frena.
Lobo|Zarzamora y pino|lealtad|Escucha a los tuyos.|La desconfianza te aísla.
Búho|Rama de roble|ver en la oscuridad|Intuyes la verdad.|Pensar de más nubla.`,
fr:`Ours|Gland et champignon|rassembler ses forces|Ta force est calme.|Tu te caches depuis trop longtemps.
Cerf Blanc|Lys blanc|guide délicat|Un signe éclaire la voie.|Les signes t’échappent.
Renard|Mûre et cristal|esprit vif|Il existe une voie habile.|La ruse peut se retourner.
Lièvre|Fleur de lune|instinct|Tout avance vite.|La timidité te retient.
Loup|Mûre et pin|loyauté|Écoute les tiens.|La méfiance t’isole.
Hibou|Branche de chêne|voir dans la nuit|Tu pressens le vrai.|Trop penser brouille la vue.`,
it:`Orso|Ghianda e fungo|raccogliere forza|La tua forza è calma.|Ti nascondi da troppo.
Cervo Bianco|Giglio bianco|guida gentile|Un segno illumina la via.|Ti sfuggono i segni.
Volpe|Mora e cristallo|ingegno|C’è una via astuta.|L’astuzia può ritorcersi.
Lepre|Fiore di luna|istinto|Qualcosa corre veloce.|La timidezza ti frena.
Lupo|Mora e pino|lealtà|Ascolta il tuo branco.|La diffidenza ti isola.
Gufo|Ramo di quercia|vedere nel buio|Intuisci la verità.|Pensare troppo confonde.`};
