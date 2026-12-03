import { TappaGuida, VoceGlossario } from '../types/guide';

export const REGIO_META: Record<string, { label: string; color: string }> = {
  I: { label: 'Regio I', color: '#9E1B32' },
  II: { label: 'Regio II', color: '#A17E1E' },
  III: { label: 'Regio III', color: '#786658' },
  V: { label: 'Regio V', color: '#587833' },
  VI: { label: 'Regio VI', color: '#1F5C8B' },
  VII: { label: 'Regio VII', color: '#6E1E59' },
  VIII: { label: 'Regio VIII', color: '#B55B1E' },
  IX: { label: 'Regio IX', color: '#1F6F6D' },
  ALTRO: { label: 'Guida', color: '#575048' },
};

export const TAPPE_PRINCIPALI_NUMERI = [34, 60, 19, 55, 44, 71, 73, 37, 86, 14];

export const TAPPE_POMPEI_UFFICIALI: TappaGuida[] = [
  // REGIO I (1 - 14)
  {
    numero: 1,
    numeroMappa: '1',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 14,
    titolo: 'Casa del Citarista',
    sottotitoloLat: 'DOMUS POPIDI SECUNDI AUGUSTANI',
    testo_spiegazione:
      "La casa, una delle più grandi della città con un'estensione di 2700 mq, occupa quasi un isolato e raggiunse tale estensione grazie al progressivo inglobamento di varie proprietà. Questa complessa vicenda edilizia ha determinato lo sviluppo di una pianta irregolare, con due atri* e tre peristili*, che costituiscono la parte più ricca e sontuosa della dimora. Il peristilio centrale presenta una piscina intorno alla quale vi erano sculture in bronzo di un cinghiale assalito da due cani, un leone, un cervo e un serpente tutti dotati di getti di fontana che creavano scenografici giochi d'acqua, secondo i modelli in voga nelle più ricche ville vesuviane.",
    curiosita:
      "La casa raggiunse l'estensione oggi visibile nel I sec. a.C. e deve il suo nome al ritrovamento di una statua in bronzo di Apollo che suona la cetra. Apparteneva a membri della potentissima famiglia dei Popidii, come suggerito dai graffiti e dalle iscrizioni elettorali nella casa.",
    dataScavo: '1853-1861; 1872; 1929; 1933',
  },
  {
    numero: 2,
    numeroMappa: '2',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 15,
    titolo: 'Casa di Casca Longus o dei Quadretti teatrali',
    testo_spiegazione:
      "Il complesso è formato dall'unione di due case adiacenti databili al II sec. a.C., che ora fungono da atrio* principale e secondario. Di alto livello sono le pitture dell'atrio più importante che sostituirono in età augustea le precedenti decorazioni e raffiguranti scene teatrali ispirate alle commedie di Menandro. Tutto l'ambiente è molto raffinato, la vasca dell'impluvio* è ricoperta da marmi colorati e il compluvio* per lo scolo dell'acqua piovana, interamente ricostruito, è decorato con gocciolatoi figurati in terracotta.",
    curiosita:
      "Su un lato dell'impluvio è posto il caratteristico tavolo sorretto da tre sostegni marmorei a zampa leonina che recano inciso il nome dell'originario proprietario, Publius Servilius Casca Longus, uno dei congiurati che uccisero Cesare nel 44 a.C. Il pregevole pezzo apparteneva ai beni confiscati del cesaricida.",
    dataScavo: '1912; 1926-1927',
  },
  {
    numero: 3,
    numeroMappa: '3',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 16,
    titolo: 'Fullonica di Stephanus',
    testo_spiegazione:
      "Questo impianto produttivo destinato al lavaggio dei panni sporchi e alla sgrassatura dei tessuti appena filati, venne costruito nell'ultima fase di vita della città trasformando la struttura di un'originaria casa ad atrio*. Al centro dell'atrio, al posto dell'impluvio*, venne impiantata una grande vasca, al posto del precedente compluvio* venne posto un lucernaio per sfruttare la parte superiore come terrazza per l'asciugatura dei panni, altre vasche furono collocate nel giardino nella parte retrostante della casa.",
    curiosita:
      "Presso l'ingresso si rinvenne uno scheletro con un gruzzolo di monete, forse Stephanus che tentava di fuggire con gli ultimi incassi. I suoi collaboratori, quasi tutti schiavi, calpestavano per ore i tessuti immersi in un liquido contenente urina animale e umana raccolta in vasi lungo le strade.",
    dataScavo: '1912-1913',
  },
  {
    numero: 4,
    numeroMappa: '4',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 17,
    titolo: 'Casa del Larario di Achille',
    testo_spiegazione:
      "La casa presenta una ricchissima e raffinata decorazione pittorica con colti riferimenti letterari. Deve il suo nome alla decorazione in stucco di un ambiente che si apre presso l'atrio*, probabilmente un piccolo sacello domestico, con scene della guerra di Troia. La scelta di questo tema, che si ricollega anche ad alcuni affreschi della Casa del Criptoportico, suggerisce la probabile volontà del proprietario della casa di esaltare le origini della sua famiglia, ricollegandole anche alla storia di Roma.",
    curiosita:
      "Uno degli ambienti rivolti verso il giardino era decorato da un grande affresco con due enormi elefanti guidati da amorini che usano come redini rami di mirto, la pianta sacra a Venere, a celebrazione della potenza della dea.",
    dataScavo: '1911-1929',
  },
  {
    numero: 5,
    numeroMappa: '5',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 18,
    titolo: 'Casa del Criptoportico',
    testo_spiegazione:
      "La casa, dalla raffinata decorazione parietale, fu interessata da complesse vicende edilizie e per più di tre secoli venne frequentemente separata o unificata con l'adiacente Casa del Larario di Achille. In fondo al cortile, dove si trova il larario*, due scale portano ai due diversi piani della casa; la rampa in salita conduce al triclinio* per i banchetti e la cucina posti sotto il loggiato, che accoglie anche calchi delle vittime dell'eruzione. La rampa in discesa porta ad un ampio corridoio coperto, il criptoportico, ornato da affreschi di Satiri e Menadi e da un fregio con scene della guerra di Troia svolto come un rotolo illustrato, tema molto in voga dopo la pubblicazione dell'Eneide di Virgilio.",
    curiosita:
      "Il criptoportico assunse la funzione di cantina nell'ultimo periodo di vita della casa. Di fronte alla scala si apre uno dei pochi esempi di terme private documentati a Pompei, con quattro ambienti riccamente decorati a stucco.",
    dataScavo: '1911-1929',
  },
  {
    numero: 6,
    numeroMappa: '6',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 19,
    titolo: 'Casa dei Ceii',
    testo_spiegazione:
      "La severa facciata della casa, caratterizzata da riquadri in stucco bianco e da capitelli di forma cubica posti al di sopra degli stipiti della porta, permette di apprezzare uno dei rari esempi di dimora antica di età tardo-sannitica (II sec. a.C.). Entrati nella casa, si nota la vasca dell'impluvio* realizzata da frammenti di anfore posti di taglio, una tecnica diffusa in Grecia e attestata a Pompei anche nella Casa della Caccia Antica. Nel piccolo giardino la parete di fondo è decorata con animali selvaggi, mentre nelle pareti laterali sono raffigurati paesaggi egittizzanti con animali del Delta del Nilo.",
    curiosita:
      "I paesaggi del Nilo indicavano probabilmente un legame del proprietario, il magistrato Lucius Ceius Secundus noto da un'iscrizione elettorale sulla facciata, con il culto di Iside.",
    dataScavo: '1913-1914',
  },
  {
    numero: 7,
    numeroMappa: '7',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 20,
    titolo: 'Casa del Menandro',
    testo_spiegazione:
      "Questa grande casa fu interessata da complesse vicende edilizie e rappresenta il tipico esempio di dimora di una famiglia di alto rango. L'atrio* è affrescato con scene dell'Iliade e Odissea. Il peristilio* è di tipo rodio, con il lato settentrionale più alto. La casa deve il suo nome a un ritratto di Menandro, un commediografo ateniese, posto nel portico. La casa è dotata di un piccolo quartiere termale e, sul lato meridionale, di un quartiere rustico dove è esposta la ricostruzione di un carro.",
    curiosita:
      "In un ambiente interrato sotto le terme fu rinvenuta una cassa con 118 pezzi di argenteria da banchetto (ora al Museo Archeologico Nazionale di Napoli), nascosta prima dei lavori di restauro. Apparteneva a Quinto Poppeo Sabino, imparentato con l'imperatrice Poppea Sabina, seconda moglie di Nerone.",
    dataScavo: '1928; 1930; 1932',
  },
  {
    numero: 8,
    numeroMappa: '8',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 21,
    titolo: 'Casa di Paquius Proculus',
    testo_spiegazione:
      "Il primo impianto dell'abitazione risale all'età Sannitica* (II sec. a.C.) come testimoniato dai capitelli cubici del portale di ingresso, dove è conservato il mosaico pavimentale raffigurante un cane alla catena accucciato davanti ad una porta socchiusa, simbolo della custodia della dimora. L'atrio* è interamente ricoperto da un pregevole tappeto musivo a cassettoni con animali policromi allusivi alla prosperità e due ritratti, uno maschile e l'altro femminile. Di livello elevato sono anche i mosaici figurati degli ambienti aperti sul peristilio*.",
    curiosita:
      "Il mosaico del triclinio raffigura una buffa scena di pesca di sei pigmei; un altro quadretto conservato a Napoli mostra un asino che cede sotto il peso di un Sileno ebbro. La casa è attribuita a Publius Paquius Proculus o a Caius Cuspius Pansa.",
    dataScavo: '1911; 1912; 1923-1926',
  },
  {
    numero: 9,
    numeroMappa: '9',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 22,
    titolo: "Casa dell'Efebo",
    testo_spiegazione:
      "Tipica dimora del ceto medio mercantile, arricchitosi alla fine del I sec. d.C. grazie ai traffici commerciali, composta dall'aggregato di più case. La zona più sontuosa dell'abitazione si organizza intorno al giardino, sul cui porticato si affaccia un grande triclinio* con un riquadro centrale del pavimento decorato da un intarsio marmoreo, opus sectile*, con rosette e fiori di loto, unico nel panorama pompeiano. Nel giardino è un piccolo sacello dedicato al culto domestico decorato da un gran dipinto di Marte e Venere.",
    curiosita:
      "Al momento dell'eruzione una serie di statue del giardino erano state spostate al riparo dai restauri in corso: tra queste spicca la celebre statua bronzea di Efebo adattata a portalampada, oggi al Museo di Napoli, che ha dato il nome alla dimora del mercante di vino Publius Cornelius Tages.",
    dataScavo: '1912; 1925',
  },
  {
    numero: 10,
    numeroMappa: '10',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 23,
    titolo: 'Casa e Thermopolium di Vetutius Placidus',
    testo_spiegazione:
      "Il thermopolium di Vetutius Placidus aperto su via dell'Abbondanza è un esempio della mobilità sociale di Pompei in età romana, dove anche commercianti ed artigiani godevano di uno status sociale elevato. In questo locale si servivano bevande e cibi caldi, conservati in grandi giare incassate nel bancone di mescita in muratura, riccamente decorato. Sul muro di fondo si conserva un larario* a edicola* dedicato ai Lari, al Genio del proprietario, a Mercurio dio del commercio e a Dioniso dio del vino. Sul retro si sviluppa l'abitazione con un triclinio* all'aperto.",
    curiosita:
      "In una delle grandi giare di terracotta inserite nel bancone è stato trovato un tesoretto di quasi tre chili di monete: probabilmente gli ultimi incassi dell'oste, a conferma di quanto fosse redditizia l'attività dell'osteria.",
    dataScavo: '1912; 1939',
  },
  {
    numero: 11,
    numeroMappa: '11',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 24,
    titolo: 'Casa del Frutteto o dei Cubicoli Floreali',
    testo_spiegazione:
      "La casa presenta un impianto ad atrio* con uno spazio verde nella parte posteriore e conserva il più bell'esempio di pittura di giardino della città. A differenza di quanto attestato in altre case dove la pittura di giardino era riservata ad ambienti di rappresentanza, qui è impiegata nella zona privata della casa in due piccoli e raffinati cubicoli*, gli spazi utilizzati per il riposo. Le raffigurazioni sono arricchite da motivi egittizzanti legati a Iside.",
    curiosita:
      "Le piante ornamentali e da frutto sono dipinte con tale precisione botanica da permettere il riconoscimento di limoni e corbezzoli. Nel secondo cubicolo campeggia un grande fico avvolto da un serpente, simbolo di prosperità.",
    dataScavo: '1913; 1951',
  },
  {
    numero: 12,
    numeroMappa: '12',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 25,
    titolo: 'Casa della Nave Europa',
    testo_spiegazione:
      "Un'originaria abitazione signorile venne trasformata adattando le stanze e l'ampio giardino ad attività produttive e commerciali di tipo agricolo, con la coltivazione di fave, cipolle, cavoli e piante da frutto e una stalla per animali. Lo splendore precedente è testimoniato dalle monumentali colonne del peristilio* e dalle rare semicolonne nella parte superiore delle pareti derivate da modelli greci di III e II sec. a.C.",
    curiosita:
      "Il nome moderno della casa deriva da un graffito inciso sulla parete nord del peristilio, dove è raffigurata una grande nave da carico chiamata 'Europa' affiancata da imbarcazioni più piccole.",
    dataScavo: '1951-1961; 1972-1973; 1975',
  },
  {
    numero: 13,
    numeroMappa: '13',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 26,
    titolo: 'Osteria del Gladiatore',
    testo_spiegazione:
      "Il complesso formato dall'unione di diverse unità abitative abbattute o ristrutturate dopo il terremoto del 62 d.C. si apre su Via di Nocera. L'ingresso dà accesso ad una vigna provvista di cantina coperta, di un ambiente per la pigiatura dell'uva e di un grande triclinio* estivo protetto da una pergola. In altri ambienti venne ricavata una fornace per la produzione di piccoli vasi e di lucerne.",
    curiosita:
      "Una piccola statua in tufo di un gladiatore (esposta all'Antiquarium) ha dato il nome al locale, molto frequentato durante i giochi del vicino Anfiteatro. Dal 2005 la vigna è stata ripiantata secondo l'impianto originale del 79 d.C.",
    dataScavo: '1954-1955; 1958-1959',
  },
  {
    numero: 14,
    numeroMappa: '14',
    regio: 'Regio I',
    regioKey: 'I',
    paginaGuida: 27,
    titolo: 'Orto dei Fuggiaschi',
    testo_spiegazione:
      "Quest'area, in passato occupata da abitazioni, era stata trasformata negli anni precedenti all'eruzione in un vigneto, con un triclinio* per banchetti all'aperto coperto da una pergola. All'interno del recinto vennero rinvenute 13 vittime, adulti e bambini, colte dalla morte mentre tentavano di trovare una via di fuga fuori da Porta Nocera, correndo sopra una coltre di pomici alta già 3,5 metri.",
    curiosita:
      "La fuga fu interrotta dal sopraggiungere di un flusso piroclastico* che ne causò la morte per asfissia e per le alte temperature. I calchi delle 13 vittime sono oggi visibili all'interno di una teca presso il muro di fondo dell'orto.",
    dataScavo: '1961-1962; 1973-1974',
  },

  // REGIO II (15 - 24)
  {
    numero: 15,
    numeroMappa: '1',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 30,
    titolo: 'Casa di Octavius Quartio',
    testo_spiegazione:
      "La casa, che si presenta come la 'versione in miniatura' delle grandi ville aristocratiche extraurbane, conserva all'ingresso l'atrio* tradizionale mentre il giardino si articola su due quote differenti attraversate da due corsi d'acqua artificiali (euripi*) perpendicolari, animati da cascatelle e fontane. Sui due estremi dell'euripo superiore si aprono un piccolo sacello dedicato a Iside e un biclinio (letto doppio) con una grotta affrescata con temi mitologici.",
    curiosita:
      "Il pittore dei quadri ha lasciato la propria firma: 'Lucius'. Il proprietario, Decimus Octavius Quartio, era membro del collegio degli Augustali. La dimora è nota anche come Casa di Loreio Tiburtino.",
    dataScavo: '1916; 1918; 1921; 1933-1935; 1973',
  },
  {
    numero: 16,
    numeroMappa: '2',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 31,
    titolo: 'Casa della Venere in conchiglia',
    testo_spiegazione:
      "La casa fu eretta nel I sec. a.C. e trasformata sacrificando il tablino* a vantaggio del giardino con peristilio*, attorno al quale si dispongono ambienti affrescati tra cui un gigantesco oecus* secondo per dimensioni solo a quello della Casa del Menandro. La parete di fondo del peristilio è decorata dal grande e scenografico affresco con Venere, protettrice di Pompei, distesa su una conchiglia e accompagnata da due amorini.",
    curiosita:
      "La dea, completamente nuda, indossa solo un diadema sul capo e gioielli al collo, sui polsi e sulle caviglie, affiancata da pannelli con una fontana e una statua di Marte. Apparteneva alla famiglia dei Satrii.",
    dataScavo: '1933-1935; 1951-1953',
  },
  {
    numero: 17,
    numeroMappa: '3',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 32,
    titolo: 'Praedia di Giulia Felice',
    testo_spiegazione:
      "Il grande complesso sorge alla fine del I sec. a.C. organizzato come una 'villa urbana' articolata in quattro nuclei con ingressi indipendenti: una casa ad atrio*, un grande giardino con ambienti residenziali, un impianto termale e un vasto parco. Spicca il triclinio* estivo a forma di grotta con giochi d'acqua attorno ai letti conviviali, aperto su un giardino munito di euripo*.",
    curiosita:
      "Un'iscrizione dipinta sulla facciata dopo il terremoto del 62 d.C. (oggi al Museo di Napoli) riporta l'annuncio con cui Giulia Felice offriva in affitto bagni, botteghe e appartamenti della proprietà.",
    dataScavo: '1754-1757; 1912; 1933-1934; 1951-1952',
  },
  {
    numero: 18,
    numeroMappa: '4',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 33,
    titolo: 'Foro Boario',
    testo_spiegazione:
      "Questo ampio isolato era stato interpretato nell'Ottocento come un mercato per la vendita dei buoi (Foro Boario) per il rinvenimento di molte ossa bovine. Le indagini successive hanno invece rivelato un grande vigneto coltivato secondo il sistema antico della vitis compluviata, con i tralci disposti a formare quattro festoni. Accanto all'ingresso due triclini* in muratura accoglievano gli avventori durante gli spettacoli dell'anfiteatro.",
    curiosita:
      "Qui si trovavano il torchio e 10 grandi dolii in terracotta interrati per una produzione stimata in circa 120 ettolitri di vino. Oggi ospita una vigna sperimentale con vitigni autoctoni.",
    dataScavo: '1813-1814; 1933-1935; 1954-1955; 1968-1972',
  },
  {
    numero: 19,
    numeroMappa: '5',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 34,
    titolo: 'Anfiteatro',
    testo_spiegazione:
      "Questo anfiteatro è il più antico tra quelli noti nel mondo romano. Costruito nel 70 a.C. per iniziativa dei magistrati Caius Quinctius Valgus e Marcus Porcius, poteva accogliere fino a 20.000 spettatori provenienti da Pompei e dalle città limitrofe. Scalinate esterne a doppia rampa portano alle gradinate superiori, mentre un corridoio in discesa conduce a quelle inferiori; il parapetto dell'arena era affrescato con scene gladiatorie.",
    curiosita:
      "Nel 59 d.C. il tifo sfociò in una sanguinosa rissa fra Pompeiani e Nucerini: il Senato di Roma chiuse l'arena per dieci anni, ma il divieto fu revocato nel 62 d.C. dopo il terremoto.",
    dataScavo: '1748; 1813-1814',
  },
  {
    numero: 20,
    numeroMappa: '6',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 35,
    titolo: 'Palestra Grande',
    testo_spiegazione:
      "Costituita da una grande piazza quadrata scoperta di circa 140 x 140 metri, circondata da portici e chiusa da un muro merlato con 10 porte, fu costruita in età augustea per la formazione fisica e intellettuale dei giovani cittadini. Sui tre lati erano piantati platani centenari, di cui restano i calchi delle radici, mentre al centro si apre una piscina di 23 x 35 metri.",
    curiosita:
      "Durante lo scavo si rinvennero numerose vittime in cerca di riparo. Sulle colonne sono leggibili graffiti erotici e poetici; oggi ospita la mostra permanente degli affreschi del Complesso dei Triclini di Moregine.",
    dataScavo: '1935-1939',
  },
  {
    numero: 21,
    numeroMappa: '7',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 36,
    titolo: "Casa del Triclinio all'aperto o estivo",
    testo_spiegazione:
      "Affacciata lungo Via di Nocera alle spalle della Palestra Grande, la casa presenta un impianto condizionato dallo spazio modesto e dall'aggregazione di più nuclei indipendenti. Il grande giardino racchiude un vigneto di moderno impianto che riproduce fedelmente quello del 79 d.C., con vitigni collocati accanto ai calchi delle radici antiche.",
    curiosita:
      "Lo spazio è nobilitato dal triclinio* estivo che dà il nome alla casa, formato da due fontane gemelle a nicchia rivestite di mosaici in pasta vitrea, pietre pomici e conchiglie.",
    dataScavo: '1933; 1954-1955',
  },
  {
    numero: 22,
    numeroMappa: '8',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 37,
    titolo: 'Casa del Giardino di Ercole',
    testo_spiegazione:
      "Appartiene al tipo delle case 'a schiera', case ad atrio* senza ambienti laterali caratteristiche di quest'area, databile al III sec. a.C. L'ingresso conduce al cortile e al grande giardino sul fondo dotato di canali per l'irrigazione. Le analisi dei pollini hanno rivelato che il giardino era sede di una coltivazione intensiva di fiori come rose, viole e gigli.",
    curiosita:
      "Le essenze floreali servivano per produrre unguenti e profumi commercializzati nei numerosi contenitori in terracotta e vetro ritrovati sul posto. Deve il nome alla statuetta in marmo di Ercole rinvenuta in una piccola edicola*.",
    dataScavo: '1953-1954; 1971-1973; 1984',
  },
  {
    numero: 23,
    numeroMappa: '9',
    regio: 'Regio II',
    regioKey: 'II',
    paginaGuida: 38,
    titolo: 'Porta Nocera e cinta muraria',
    testo_spiegazione:
      "L'impianto originario della porta, che consentiva l'accesso dalla strada per Nocera alla parte sud-orientale della città, risale all'epoca Sannitica* (IV sec. a.C.). Presenta un vano con volta a botte dove era posta la porta vera e propria, seguito da un corridoio munito di due bastioni alle estremità. Le mura adiacenti sono formate da una doppia cortina in blocchi di calcare con cammino di ronda e terrapieno.",
    curiosita:
      "Edificata in blocchi di calcare, la porta appare oggi molto alta per effetto di un successivo abbassamento del piano stradale antico.",
    dataScavo: '1799; 1814; 1952; 1954; 1984',
  },
  {
    numero: 24,
    numeroMappa: '10',
    regio: 'Regio II · Suburbio',
    regioKey: 'II',
    paginaGuida: 39,
    titolo: 'Necropoli di Porta Nocera',
    testo_spiegazione:
      "La necropoli si sviluppa lungo la strada parallela alle mura e documenta i monumenti funerari diffusi tra il I secolo a.C. e il 79 d.C. Spicca la tomba monumentale di Eumachia, con alto podio* e struttura semicircolare a esedra*, affiancata da tombe con edicola* ospitanti statue dei defunti. Le tombe più semplici sono recinti con urne cinerarie o modesti busti in pietra detti 'columelle'.",
    curiosita:
      "All'incrocio davanti a Porta Nocera è visibile il cippo di Titus Suedius Clemens, il magistrato inviato dall'imperatore Vespasiano per sanare gli abusi edilizi compiuti dopo il terremoto del 62 d.C.",
    dataScavo: '1954-1956; 1996-1997',
  },

  // REGIO III (25 - 28)
  {
    numero: 25,
    numeroMappa: '1',
    regio: 'Regio III',
    regioKey: 'III',
    paginaGuida: 42,
    titolo: 'Casa di Trebio Valente',
    testo_spiegazione:
      "La casa, articolata in atrio* e peristilio*, è considerata il modello tipico della casa romana di età repubblicana. La sua facciata, distrutta dai bombardamenti anglo-americani del 1943, presentava il più imponente esempio di pubblicità murale del mondo antico, ricoperta di iscrizioni dipinte in nero oggi conservate solo in minima parte sul lato orientale. Il giardino ospita un triclinio* estivo a riquadri colorati sotto una pergola a quattro colonne.",
    curiosita:
      "I manifesti dipinti sulla facciata offrono un quadro vivace della vita cittadina con programmi elettorali e annunci dei giochi gladiatori nell'anfiteatro. Apparteneva alla potente famiglia dei Trebii.",
    dataScavo: '1913; 1915-1918',
  },
  {
    numero: 26,
    numeroMappa: '2',
    regio: 'Regio III',
    regioKey: 'III',
    paginaGuida: 43,
    titolo: 'Casa del Moralista',
    testo_spiegazione:
      "La casa deriva dall'accorpamento di due abitazioni e dedica quasi un terzo della superficie a un vasto giardino con triclinio* estivo, affrescato con uccelli che beccano frutti e bacche. Sulle pareti sono dipinte le iscrizioni morali che danno il nome alla casa, con i precetti di comportamento da osservare durante i banchetti: evitare i litigi, allontanare gli sguardi dalle mogli altrui e lavarsi i piedi.",
    curiosita:
      "Dal triclinio si ammirava un piccolo sacello nel giardino dedicato a Diana. La dimora apparteneva probabilmente a commercianti di vino i cui nomi compaiono in cinque manifesti elettorali sulla facciata.",
    dataScavo: '1916-1917',
  },
  {
    numero: 27,
    numeroMappa: '3',
    regio: 'Regio III',
    regioKey: 'III',
    paginaGuida: 44,
    titolo: 'Porta Nola e cinta muraria',
    testo_spiegazione:
      "Porta Nola deve il nome alla strada che conduceva all'antica Nola. Costruita in piena epoca Sannitica* (III sec. a.C.), presenta paramenti in blocchi di tufo sovrapposti e volta a botte in opera cementizia. Sul lato esterno è preceduta da due bastioni collegati alle mura, progettati per costringere gli eventuali assalitori a esporre il fianco non protetto dallo scudo in una stretta gola.",
    curiosita:
      "Un'iscrizione in lingua osca* (oggi al British Museum) attribuisce la costruzione al magistrato Vibius Popidius; nella chiave di volta dell'arcata interna è scolpita la testa della dea Minerva a protezione della città.",
    dataScavo: '1813',
  },
  {
    numero: 28,
    numeroMappa: '4',
    regio: 'Regio III · Suburbio',
    regioKey: 'III',
    paginaGuida: 45,
    titolo: 'Necropoli di Porta Nola',
    testo_spiegazione:
      "Sono note quattro tombe monumentali: due a sedile semicircolare e due recinti funerari. La tomba a sedile meglio conservata, con colonna sormontata da un vaso marmoreo, fu eretta per Aesquilia Pollia, morta a 22 anni; l'altra apparteneva a una sacerdotessa di Cerere. Ad ovest si erge la tomba a recinto del magistrato Marcus Obellius Firmus.",
    curiosita:
      "Qui furono rinvenute 15 vittime dell'eruzione, di cui è stato realizzato il calco, oltre alle sepolture di quattro pretoriani, le guardie del corpo dell'imperatore, ricordati su stele di marmo.",
    dataScavo: '1907-1908; 1978',
  },

  // REGIO V (29 - 33)
  {
    numero: 29,
    numeroMappa: '1',
    regio: 'Regio V',
    regioKey: 'V',
    paginaGuida: 48,
    titolo: 'Caserma dei Gladiatori',
    testo_spiegazione:
      "Costruito intorno alla metà del I sec. a.C., l'edificio era la sede della corporazione dei gladiatori e ospitava i loro allenamenti, come attestato da oltre 120 iscrizioni gladiatorie. Vi si accede tramite due rampe che portano a un grande peristilio* con 24 colonne, i cui intercolumni furono chiusi da bassi muretti decorati con scene di caccia ed Europa sul toro. Sul peristilio si aprono triclini*, esedre* e ambienti di soggiorno.",
    curiosita:
      "Dopo il terremoto del 62 d.C. divenne un'abitazione privata, probabilmente in seguito allo scioglimento delle associazioni gladiatorie deciso dal Senato romano dopo la rissa all'Anfiteatro del 59 d.C.",
    dataScavo: '1842; 1890-1899; 1905; 1947; 2004-2005',
  },
  {
    numero: 30,
    numeroMappa: '2',
    regio: 'Regio V',
    regioKey: 'V',
    paginaGuida: 49,
    titolo: 'Casa di Marco Lucrezio Frontone',
    sottotitoloLat: 'DOMUS M. LUCRETI FRONTONIS',
    testo_spiegazione:
      "Dietro una semplice facciata si apre una delle più eleganti case pompeiane, celebre per la raffinatissima decorazione pittorica ricca di rimandi letterari. Nell'atrio* spiccano l'impluvio* in marmo e un tavolo a zampe leonine; il tablino* presenta affreschi con il trionfo di Bacco e Arianna, gli amori di Venere e Marte, ville marittime e nature morte. Le pareti del giardino mostrano scene di caccia con leoni, pantere e orsi.",
    curiosita:
      "La casa era abitata dal magistrato Marcus Lucretius Fronto, noto dalle iscrizioni elettorali dipinte sulla facciata che ne celebravano l'alto profilo culturale.",
    dataScavo: '1899-1900; 1972-1974',
  },
  {
    numero: 31,
    numeroMappa: '3',
    regio: 'Regio V',
    regioKey: 'V',
    paginaGuida: 50,
    titolo: "Casa delle Nozze d'Argento",
    testo_spiegazione:
      "Uno degli esempi più solenni e maestosi di dimora aristocratica pompeiana, caratterizzata da imponenti soluzioni architettoniche come le altissime colonne corinzie in tufo dell'atrio*. Presenta un peristilio* di tipo rodio, con il lato settentrionale più alto degli altri. L'aspetto attuale risale al restauro eseguito tra il 40 e il 30 a.C., mentre l'ultimo proprietario individuato fu Lucius Albucius Celsus.",
    curiosita:
      "La casa deve il nome alla visita dei reali Umberto I e Margherita di Savoia avvenuta nel 1893, nel giorno in cui celebravano le loro nozze d'argento.",
    dataScavo: '1883; 1891-1893; 1907-1908',
  },
  {
    numero: 32,
    numeroMappa: '4',
    regio: 'Regio V',
    regioKey: 'V',
    paginaGuida: 51,
    titolo: 'Casa di Cecilio Giocondo',
    sottotitoloLat: 'DOMUS L. CAECILI IUCUNDI',
    testo_spiegazione:
      "Edificata nel II secolo a.C. con un severo portale in tufo, subì una profonda ristrutturazione e ridecorazione quando passò alla famiglia dei Caecilii. Davanti al tablino* fu rinvenuto il celebre ritratto in bronzo del banchiere Lucius Caecilius Iucundus (oggi al Museo di Napoli). L'atrio* ospitava un larario* decorato da due rilievi marmorei che rappresentavano gli effetti del terremoto del 62 d.C. sugli edifici pubblici di Pompei.",
    curiosita:
      "Nella casa fu scoperto l'eccezionale archivio del banchiere: 154 tavolette cerate con le ricevute di vendite e affitti tra il 52 e il 62 d.C., su cui tratteneva una provvigione tra l'1 e il 4%.",
    dataScavo: '1844; 1875-1876',
  },
  {
    numero: 33,
    numeroMappa: '5',
    regio: 'Regio V · Suburbio',
    regioKey: 'V',
    paginaGuida: 52,
    titolo: 'Necropoli di Porta Vesuvio',
    testo_spiegazione:
      "Gli scavi hanno messo in luce quattro tombe monumentali. La più imponente è quella del magistrato Caius Vestorius Priscus (75-76 d.C.), costruita su un alto podio* sormontato da un altare e riccamente decorata ad affresco e stucco con scene pubbliche e domestiche: una mensa con argenteria, un banchetto sul Nilo, gladiatori e scene di caccia. Seguono la tomba a sedile di Arellia Tertullia, la colonna di Septumia e il recinto di Marcus Veius Marcellus.",
    curiosita:
      "Gli affreschi della tomba di Vestorius Priscus fondono episodi reali della vita pubblica del magistrato con simboli allegorici legati al viaggio nell'oltretomba.",
    dataScavo: '1907-1910',
  },

  // REGIO VI (34 - 55)
  {
    numero: 34,
    numeroMappa: '1',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 56,
    titolo: 'Casa del Fauno',
    testo_spiegazione:
      "È una delle case più grandi di Pompei, estesa per un intero isolato di circa 3000 mq e risalente al II secolo a.C. Già sul marciapiede spicca il saluto latino HAVE; il pavimento d'ingresso è un intarsio di marmi policromi (opus sectile*) e la dimora si articola intorno a due atri* e due peristili*. Al centro dell'impluvio* principale campeggia la copia della famosa statua bronzea del Satiro danzante (o Fauno), mentre nell'esedra* tra i due peristili si trova la copia del grande mosaico della battaglia di Isso tra Alessandro Magno e Dario.",
    curiosita:
      "Gli originali del Fauno e del mosaico di Alessandro (composto da milioni di minutissime tessere) sono conservati al Museo Archeologico Nazionale di Napoli. La statua allude forse al nome dei proprietari, i Satrii.",
    dataScavo: '1829-1833; 1900; 1960-1962',
  },
  {
    numero: 35,
    numeroMappa: '2',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 57,
    titolo: "Casa dell'Ancora",
    testo_spiegazione:
      "Aperta su Via di Mercurio, presenta una planimetria assolutamente originale nel panorama pompeiano. La parte posteriore è organizzata su due livelli posti a quote differenti: il piano superiore gravita intorno a un'ampia terrazza su cui affacciavano tre grandi sale da ricevimento, mentre quello inferiore ospita un giardino ribassato circondato da un portico a pilastri con un'edicola* dedicata a Venere ornata da due timoni.",
    curiosita:
      "Prende il nome dall'ancora raffigurata nel mosaico d'ingresso, simbolo della tranquillità e della sicurezza che la casa offriva ai suoi abitanti.",
    dataScavo: '1826-1827; 1828-1829',
  },
  {
    numero: 36,
    numeroMappa: '3',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 58,
    titolo: 'Casa della Fontana Piccola',
    testo_spiegazione:
      "Collocata lungo Via di Mercurio, è progettata affinché già dall'ingresso si possa scorgere la preziosa fontana del giardino posteriore, rivestita di mosaici colorati e conchiglie e ornata dalle statue bronzee di un pescatore e di un Amorino (oggi esposte in copia). Le pareti del peristilio* sono affrescate con grandi vedute di paesaggi e di una città marittima eseguite pochi anni prima dell'eruzione.",
    curiosita:
      "Le coperture in cemento dei due atri*, riposizionate all'altezza originaria con il restauro del 1971, permettono ancora oggi di percepire l'esatta volumetria interna della dimora antica.",
    dataScavo: '1826-1827',
  },
  {
    numero: 37,
    numeroMappa: '4',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 59,
    titolo: 'Casa del Poeta Tragico',
    testo_spiegazione:
      "Conserva la forma tradizionale della casa ad atrio* ed è celebre per il mosaico pavimentale all'ingresso con la scritta CAVE CANEM ('attenti al cane'), oggi protetto da un vetro. Atrio e tablino* possedevano raffinati mosaici, tra cui la scena di attori che si preparano per la recita che ha dato il nome alla dimora. Nel soggiorno spiccavano grandi quadri mitologici dall'Iliade, Arianna abbandonata e la 'Vendita degli Amorini', mentre nel peristilio* sorge il larario*.",
    curiosita:
      "In questa casa è ambientata una parte del celebre romanzo 'Gli ultimi giorni di Pompei' di Edward Bulwer-Lytton (1838). Gli originali dei mosaici sono al Museo di Napoli.",
    dataScavo: '1824-1825',
  },
  {
    numero: 38,
    numeroMappa: '5',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 60,
    titolo: 'Thermopolium',
    testo_spiegazione:
      "Nella parte scavata di Pompei si contano ben 89 thermopolia, piccole osterie affacciate sulla strada per la vendita di cibi e bevande calde pronte da servire. Non erano frequentati dai ricchi proprietari delle grandi case ad atrio*, bensì dai ceti popolari, artigiani e commercianti che vivevano in botteghe o piccoli ambienti ai piani superiori quasi sempre privi di cucina domestica.",
    curiosita:
      "I thermopolia rappresentavano l'equivalente antico del moderno street food e delle tavole calde: i clienti potevano consumare rapidamente pasti caldi attingendo dalle grandi giare incassate nei banconi in muratura.",
    dataScavo: "anni '20 dell'Ottocento",
  },
  {
    numero: 39,
    numeroMappa: '6',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 61,
    titolo: 'Casa di Pansa',
    sottotitoloLat: 'INSULA ARRIANA POLLIANA',
    testo_spiegazione:
      "Occupa un intero isolato ed è uno degli esempi più rappresentativi di dimora aristocratica dalla simmetria assiale perfetta tra atrio* e peristilio*. Sulla severa facciata in tufo della metà del II secolo a.C. si apre il monumentale ingresso, mentre al centro del grande peristilio scandito da 16 colonne si trova una vasta piscina originariamente decorata con una pittura raffigurante pesci.",
    curiosita:
      "Sulla facciata è protetta da un vetro una delle sette iscrizioni in lingua osca* note in città, che indicavano alle truppe i punti di difesa. L'ultimo proprietario, Cnaeus Alleius Nigidius Maius, affittava parte dei locali dell'insula.",
    dataScavo: '1810; 1813-1815; 1824-1825; 1827; 1898; 1901; 1943',
  },
  {
    numero: 40,
    numeroMappa: '7',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 62,
    titolo: 'Casa del Forno',
    testo_spiegazione:
      "L'impianto originario risale al II secolo a.C., ma dopo il terremoto del 62 d.C. la casa fu trasformata al pianterreno in un redditizio panificio, uno degli oltre 30 noti a Pompei. Nella parte posteriore venne installato un grande forno per la cottura del pane e il peristilio* fu lastricato per ospitare quattro grandi macine in pietra lavica azionate da schiavi o asini e i bacini per lavare il grano.",
    curiosita:
      "Nella stalla attigua al peristilio gli archeologi rinvennero l'intero scheletro di uno dei muli impiegati per far ruotare le pesanti macine.",
    dataScavo: '1809-1810',
  },
  {
    numero: 41,
    numeroMappa: '8',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 63,
    titolo: 'Casa di Sallustio',
    testo_spiegazione:
      "Uno dei più rilevanti esempi di abitazione di età Sannitica* (circa 180 a.C.), di cui conserva la severa facciata in blocchi di tufo, l'atrio* con impluvio* e le rare decorazioni parietali originarie che imitano lastre marmoree. Dopo il terremoto del 62 d.C. fu probabilmente trasformata in albergo, aggiungendo un secondo piano e rinnovando il giardino con la grande pittura di Atteone assalito dai cani di Diana.",
    curiosita:
      "Sul bordo dell'impluvio era posto il gruppo bronzeo di Eracle e la cerva (oggi al Museo Archeologico di Palermo). L'attribuzione ad Aulus Cossius Libanus deriva da un anello-sigillo.",
    dataScavo: '1806-1808; 1969-1971; 2005-2006',
  },
  {
    numero: 42,
    numeroMappa: '9',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 64,
    titolo: 'Casa di Adone ferito',
    testo_spiegazione:
      "Unita nel II secolo a.C. alla casa adiacente, fu ristrutturata e ridipinta nell'ultima fase di vita della città. Nel giardino spicca il grande affresco con Adone morente soccorso da Afrodite, soggetto mitologico che dà il nome alla dimora: secondo il mito, dai fiotti di sangue del giovane ucciso da un cinghiale nacquero gli anemoni. Sulla parete est di un grande ambiente aperto sul giardino si notano i resti della 'Toeletta di Ermafrodito'.",
    curiosita:
      "I due grandi quadri affrontano il tema dell'amore inadempiuto e impossibile, un motivo molto ricorrente nella letteratura e nell'arte antica.",
    dataScavo: '1835-1838',
  },
  {
    numero: 43,
    numeroMappa: '10',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 65,
    titolo: 'Casa dei Dioscuri',
    sottotitoloLat: 'DOMUS CN. CAETRONI EUTYCHI',
    testo_spiegazione:
      "Tra le dimore più sontuose e vaste dell'ultimo periodo pompeiano, presenta due atri* collegati da un elegante peristilio* di tipo rodio prospiciente una profonda vasca per giochi d'acqua e un'esedra* originariamente rivestita in marmo. L'atrio principale conta 12 colonne in tufo e si apre su sale di rappresentanza e convivio, mentre l'atrio secondario ospitava gli ambienti di servizio.",
    curiosita:
      "La decorazione parietale è opera della stessa bottega attiva nella vicina Casa dei Vettii. I quadretti all'ingresso con i Dioscuri Castore e Polluce sono esposti al Museo di Napoli e ricollocati in situ in copia.",
    dataScavo: '1826; 1828-1829; 1837',
  },
  {
    numero: 44,
    numeroMappa: '11',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 66,
    titolo: 'Casa dei Vettii',
    sottotitoloLat: 'DOMUS VETTIORUM',
    testo_spiegazione:
      "Tra le più ricche e famose di Pompei, apparteneva ai fratelli Aulus Vettius Restitutus e Aulus Vettius Conviva, liberti* arricchiti grazie al commercio. Nella ristrutturazione di età augustea fu eliminato il tablinum per ampliare il grande giardino ricco di statue con zampilli d'acqua. Le sale sul peristilio* ospitano splendidi affreschi, tra cui il celebre fregio degli Amorini impegnati nelle attività produttive dell'epoca: vendita del vino, oreficeria, profumeria, vendemmia e lavanderia.",
    curiosita:
      "All'ingresso è dipinto Priapo, dio della prosperità economica, mentre nella cucina si trova un larario* dipinto. Un graffito in una stanzetta adiacente ricorda la schiava Eutychis, che vi si offriva per due assi.",
    dataScavo: '1894-1895',
  },
  {
    numero: 45,
    numeroMappa: '12',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 67,
    titolo: 'Casa degli Amorini Dorati',
    testo_spiegazione:
      "Elegante abitazione imperiale organizzata intorno a uno scenografico peristilio* di tipo rodio, con un lato a colonne più alte sormontate da frontone che conferivano sacralità agli ambienti. Il grande salone di rappresentanza sfoggia pitture mitologiche e un mosaico con rosone centrale. Nel portico coesistono due luoghi di culto: il larario* romano tradizionale e un sacello dedicato alle divinità egizie Anubi, Arpocrate, Iside e Serapide.",
    curiosita:
      "Il nome deriva dagli Amorini incisi su due medaglioni d'oro in un cubicolo*. Graffiti e un anello-sigillo indicano come proprietario Cnaeus Poppaeus Habitus, parente dell'imperatrice Poppea.",
    dataScavo: '1903-1905',
  },
  {
    numero: 46,
    numeroMappa: '13',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 68,
    titolo: "Casa dell'Ara Massima",
    testo_spiegazione:
      "Condizionata dallo spazio edificabile ristretto, la casa ha come perno l'atrio* ed è priva di giardino. In asse con l'ingresso si apre un piccolo vano decorato con il mito di Narciso e una nicchia con il larario* raffigurante il Genio familiare e due serpenti benauguranti. Il nome deriva dal quadretto affrescato di Ercole presso un altare (identificato con l'Ara Massima di Roma o con la scena di Ercole e Admeto).",
    curiosita:
      "Nell'abitazione furono ritrovati un raro tavolo sorretto da una sfinge egiziana in bronzo (oggi a Napoli) e numerosissimi strumenti bronzei, tra cui 120 ami da pesca.",
    dataScavo: '1903',
  },
  {
    numero: 47,
    numeroMappa: '14',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 69,
    titolo: 'Castellum Aquae',
    testo_spiegazione:
      "Questo ripartitore idrico sorge nel punto più alto di Pompei (42 metri) e, collegato all'acquedotto augusteo del Serino, garantiva l'approvvigionamento d'acqua all'intera città. All'interno ospitava un grande bacino circolare dotato di saracinesche e muretti frangiacqua che, sfruttando la pressione di caduta, convogliavano l'acqua verso tre condotte principali poste a diverse altezze e regolabili con cunei di legno.",
    curiosita:
      "La struttura fu seriamente danneggiata dal terremoto del 62 d.C. e al momento dell'eruzione nel 79 d.C. non sembra essere stata più in funzione, così come le circa quaranta fontane pubbliche cittadine.",
    dataScavo: '1902',
  },
  {
    numero: 48,
    numeroMappa: '15',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 70,
    titolo: 'Casa del Principe di Napoli',
    testo_spiegazione:
      "Nata dall'aggregazione di due unità modeste, conserva quasi intatta nella zona dell'atrio* la decorazione dell'ultimo periodo pompeiano a filari di blocchi dipinti, con un tavolo marmoreo su gambe a forma di leoni alati accanto all'impluvio*. Il settore posteriore gravita attorno al portico e al giardino centrale, dove spiccano le pitture a grandezza naturale di Bacco e Venere nell'esedra* e il pavimento intarsiato del triclinio*.",
    curiosita:
      "Sulla parete di fondo del giardino si trova un'edicola* particolarmente ben conservata che ospitava il larario* per il culto domestico della famiglia.",
    dataScavo: '1896-1897',
  },
  {
    numero: 49,
    numeroMappa: '16',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 71,
    titolo: 'Casa di Meleagro',
    testo_spiegazione:
      "Prende il nome dalla pittura di Meleagro e Atalanta presso l'ingresso lungo Via di Mercurio. L'atrio* conserva un prezioso arredo marmoreo con vasca a fontana e tavolo sorretto da zampe di grifo*. Il grande peristilio* posteriore dà accesso agli ambienti di rappresentanza, tra cui spicca un oecus* corinzio scandito da colonne interne e affacciato su una vasca dipinta di azzurro con fontana a gradini per giochi d'acqua.",
    curiosita:
      "L'oecus corinzio della Casa di Meleagro, insieme a quello più antico della Casa del Labirinto, è uno dei soli due esempi di questa tipologia architettonica documentati a Pompei.",
    dataScavo: '1829-1830; 1837; 1962',
  },
  {
    numero: 50,
    numeroMappa: '17',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 72,
    titolo: 'Casa di Apollo',
    sottotitoloLat: 'DOMUS HERENNULEI COMMUNIS',
    testo_spiegazione:
      "Nell'ultimo periodo di vita della città la casa occupò il settore vicino alle mura per creare un grande giardino su due livelli. Sul giardino inferiore, ornato da una fontana marmorea a cascatella, si affaccia un triclinio* estivo accanto a un ambiente rivestito in calcare a imitazione di una grotta e decorato da tre mosaici mitologici in conchiglie e paste vitree colorate.",
    curiosita:
      "In sito resta il mosaico con Ulisse che riconosce Achille travestito tra le figlie del re di Sciro (gli altri due sono a Napoli). Scene del mito di Apollo danno il nome alla casa, forse appartenuta ad Aulus Herennuleius Communis.",
    dataScavo: '1830-1839; 2004',
  },
  {
    numero: 51,
    numeroMappa: '18',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 73,
    titolo: 'Casa del Chirurgo',
    testo_spiegazione:
      "Tra le abitazioni più antiche di Pompei (metà del III sec. a.C.), mostra una facciata in grandi blocchi squadrati di calcare e muri interni in opera a telaio. Conserva l'impianto originario attorno all'atrio* con impluvio* in tufo e un piccolo viridario* posteriore su cui si apre un ambiente finestrato che conservava il raro quadretto raffigurante l'atelier di una pittrice (oggi al Museo di Napoli).",
    curiosita:
      "Deve il nome al ritrovamento di oltre quaranta strumenti chirurgici, tra cui sonde e bisturi. Fu tra le prime case scavate: il graffito di un visitatore di nome Tullio attesta che nel 1799 era già visitabile.",
    dataScavo: '1770-1771; 1777; 1926',
  },
  {
    numero: 52,
    numeroMappa: '19',
    regio: 'Regio VI',
    regioKey: 'VI',
    paginaGuida: 74,
    titolo: 'Porta Ercolano e cinta muraria',
    testo_spiegazione:
      "Costruita dopo la conquista sillana dell'89 a.C. in un'epoca in cui le mura avevano perso funzione difensiva, presenta tre fòrnici* (quelli laterali pedonali più piccoli) e immetteva sulla strada verso Ercolano. All'interno le mura adiacenti appartengono a una fase Sannitica* (II sec. a.C.) con una grande scalinata di tufo per accedere al cammino di ronda.",
    curiosita:
      "Sul tratto esterno di mura in grossi blocchi di tufo a sinistra della porta sono tuttora visibili i segni d'impatto dei proiettili in pietra lanciati durante l'assedio di Silla.",
    dataScavo: 'dal XVIII secolo',
  },
  {
    numero: 53,
    numeroMappa: '20',
    regio: 'Regio VI · Suburbio',
    regioKey: 'VI',
    paginaGuida: 75,
    titolo: 'Necropoli di Porta Ercolano',
    testo_spiegazione:
      "Estesa lungo la strada verso Napoli, mostra i monumenti funerari dal I sec. a.C. in poi. Uscendo a sinistra si incontrano due tombe a sedile semicircolare in tufo chiamate schola, dedicate dall'assemblea cittadina a cittadini illustri come la sacerdotessa Mamia, morta intorno al 29 d.C. Altre tombe sorgono su alto podio* a forma di altare, come quella di Naevoleia Tyche e Munatius Faustus decorata con un doppio sedile e una nave che entra in porto.",
    curiosita:
      "Più avanti lungo la Via delle Tombe inizia il suburbio* di Pompei, un tempo punteggiato da lussuose ville panoramiche rivolte verso il mare.",
    dataScavo: '1763-1838',
  },
  {
    numero: 54,
    numeroMappa: '21',
    regio: 'Regio VI · Suburbio',
    regioKey: 'VI',
    paginaGuida: 76,
    titolo: 'Villa di Diomede',
    testo_spiegazione:
      "Estesa per circa 3500 mq, si sviluppa scenograficamente su tre livelli aprendosi con giardini e piscine verso l'antica linea di costa. Entrando si accede al peristilio* circondato dagli ambienti residenziali e dal triclinio*; nel grande giardino sottostante sorgono una piscina e un triclinio estivo coperto da pergola.",
    curiosita:
      "Presso la porta di servizio furono trovate due vittime, una con anello d'oro, chiave d'argento e 1356 sesterzi. Meta prediletta dei viaggiatori ottocenteschi (vi lasciò un graffito anche il Conte di Cavour), ispirò la novella 'Marcella' di Théophile Gautier.",
    dataScavo: '1771-1774',
  },
  {
    numero: 55,
    numeroMappa: '22',
    regio: 'Regio VI · Suburbio',
    regioKey: 'VI',
    paginaGuida: 77,
    titolo: 'Villa dei Misteri',
    testo_spiegazione:
      "Risale al II secolo a.C. e assunse la forma attuale negli anni 80-70 a.C., comprendendo anche un quartiere rustico con torchio ligneo ricostruito. Deve la fama alla sala dei misteri, affacciata verso il mare, dove un grande affresco continuo su tre pareti (uno dei meglio conservati dell'antichità) raffigura un rito misterico legato a Dioniso e Arianna, tra danze, consumo del vino, fauni, menadi e la flagellazione rituale di una fanciulla.",
    curiosita:
      "Nel tablino* si conservano rare pitture miniaturistiche di ispirazione egiziana, mentre gli altri ambienti mostrano splendidi esempi di pittura di secondo stile con finte architetture prospettiche.",
    dataScavo: '1909-1910; 1929-1930',
  },

  // REGIO VII (56 - 76)
  {
    numero: 56,
    numeroMappa: '1',
    regio: 'Regio VII · Suburbio',
    regioKey: 'VII',
    paginaGuida: 80,
    titolo: 'Terme Suburbane',
    testo_spiegazione:
      "Ubicate immediatamente sotto Porta Marina e costruite a cavallo delle mura nel I sec. a.C., erano terme private dotate di una sontuosa decorazione. Nella piscina fredda l'acqua sgorgava a cascata da una finta grotta in mosaico con Amorini che consegnano le armi a Marte, tra pareti dipinte con battaglie navali. Il settore riscaldato includeva una grande piscina scaldata da un braciere bronzeo sul fondo.",
    curiosita:
      "Nello spogliatoio (apodyterium) si trovano celebri quadretti di soggetto erotico che pubblicizzavano le attività svolte illegalmente nelle sale del piano superiore.",
    dataScavo: '1960; 1985-1988',
  },
  {
    numero: 57,
    numeroMappa: '2',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 81,
    titolo: 'Porta Marina e cinta muraria',
    testo_spiegazione:
      "Arroccata sul bordo occidentale del pianoro verso la strada per il mare, è la più imponente delle sette porte di Pompei. L'impianto attuale con volta a botte in opera cementizia risale alla colonia sillana (80 a.C.) ed è diviso in due fòrnici: uno principale più alto per cavalli e animali da soma e uno minore pedonale. Il circuito murario, lungo oltre 3200 metri e difeso da dodici torri, fu impostato già nel VI secolo a.C.",
    curiosita:
      "Con l'ingresso definitivo di Pompei nell'orbita romana le mura persero valore strategico e vennero spesso inglobate o demolite per costruire terrazze e abitazioni panoramiche.",
    dataScavo: '1862-1863',
  },
  {
    numero: 58,
    numeroMappa: '3',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 82,
    titolo: 'Casa del Marinaio',
    testo_spiegazione:
      "Risalente alla fine del II secolo a.C., richiese la costruzione di ambienti voltati semi-ipogei* usati come magazzino per colmare il forte dislivello del terreno, creando un vasto quartiere commerciale e produttivo all'interno di un'elegante dimora urbana. I principali ambienti si aprono su un imponente atrio* ridecorato con mosaici in bianco e nero e affiancato da un piccolo complesso termale.",
    curiosita:
      "Deve il nome al mosaico d'ingresso raffigurante sei prore di navi entro arsenali, probabile allusione al sereno rifugio domestico e forse all'attività armatoriale del proprietario.",
    dataScavo: '1859; 1871; 2014',
  },
  {
    numero: 59,
    numeroMappa: '4',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 83,
    titolo: 'Santuario di Apollo',
    testo_spiegazione:
      "È tra i più antichi luoghi di culto pompeiani (VI sec. a.C.), costruito in posizione strategica lungo la salita da Porta Marina al Foro. Rinnovato tra III e II secolo a.C., si presenta come un tempio su podio* al centro di una corte porticata con altare. Un colonnato monumentale lo collegava alla piazza forense, dove si tenevano i giochi e le rappresentazioni dei ludi Apollinares.",
    curiosita:
      "Nel santuario erano esposte le celebri statue bronzee ellenistiche di Apollo e della gemella Diana (oggi custodite al Museo Archeologico Nazionale di Napoli ed esposte qui in copia).",
    dataScavo: '1816-1817; 1931-1932; 1942-1943; 1997; 2015',
  },
  {
    numero: 60,
    numeroMappa: '5',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 84,
    titolo: 'Foro',
    testo_spiegazione:
      "Il Foro Civile era il cuore della vita politica, giudiziaria, commerciale e religiosa di Pompei. In origine semplice piazza in terra battuta fiancheggiata da botteghe e dal Santuario di Apollo, tra il III e il II sec. a.C. fu regolarizzato, circondato da portici e orientato sull'asse del Tempio di Giove con il Vesuvio sullo sfondo. All'inizio dell'età imperiale fu ripavimentato in lastre di travertino.",
    curiosita:
      "Alcune lastre conservano l'incavo per lettere in bronzo di una grande iscrizione. Gli scavi ottocenteschi voluti da Maria Carolina Bonaparte rivelarono che l'area era già stata esplorata e spogliata in antico.",
    dataScavo: '1813',
  },
  {
    numero: 61,
    numeroMappa: '6',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 85,
    titolo: 'Mensa Ponderaria',
    testo_spiegazione:
      "Collocata in una nicchia del muro occidentale del Santuario di Apollo (qui visibile in copia, l'originale è a Napoli), era il banco ufficiale utilizzato per verificare le misure di capacità di merci liquide e solide come i cereali negli scambi commerciali. Le derrate venivano versate negli appositi incavi chiusi da tappi e poi svuotate a controllo avvenuto.",
    curiosita:
      "Già presente in epoca preromana, conserva le tracce di tre iscrizioni in lingua osca* cancellate nell'80 a.C. quando il banco fu adeguato al sistema romano di pesi e misure.",
    dataScavo: '1816-1817',
  },
  {
    numero: 62,
    numeroMappa: '7',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 86,
    titolo: 'Granai del Foro',
    testo_spiegazione:
      "Estesi lungo il lato occidentale del Foro con otto aperture tra pilastri in laterizio, svolgevano la funzione di mercato della frutta e verdura (Foro Olitorio). L'edificio fu costruito dopo il terremoto del 62 d.C. e forse non era ancora terminato nel 79 d.C. Oggi costituiscono il principale deposito archeologico della città.",
    curiosita:
      "Custodiscono oltre novemila reperti dagli scavi pompeiani: vasellame quotidiano, anfore mediterranee per olio, vino e salse di pesce, tavole marmoree e calchi di vittime, di un cane e di un albero.",
    dataScavo: '1816-1822',
  },
  {
    numero: 63,
    numeroMappa: '8',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 87,
    titolo: 'Tempio di Giove',
    testo_spiegazione:
      "Domina il lato settentrionale del Foro con il profilo del Vesuvio alle spalle. Con la deduzione della colonia romana nell'80 a.C. fu radicalmente trasformato in Capitolium dedicato alla triade di Giove, Giunone e Minerva, le cui statue erano collocate su un'alta base visibile dalla piazza. Nel podio* si aprono ambienti sotterranei (favissae) destinati alle offerte e forse al tesoro cittadino.",
    curiosita:
      "Ai lati del podio sorgevano due statue equestri, come documenta con precisione il celebre rilievo sul terremoto del 62 d.C. rinvenuto nel larario* della Casa di Cecilio Giocondo.",
    dataScavo: '1810; 1816; 1820',
  },
  {
    numero: 64,
    numeroMappa: '9',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 88,
    titolo: 'Archi onorari',
    testo_spiegazione:
      "Ai lati del Tempio di Giove sorgevano due archi onorari rivestiti di marmo: quello orientale, forse dedicato a Caligola, fu demolito dopo la sua morte; quello occidentale era dedicato a Druso, figlio di Tiberio, e fu ricostruito dopo i danni del sisma del 62 d.C. A nord del portico orientale si erge un altro arco a doppio fòrnice*, probabilmente dedicato a Germanico, con cisterna superiore per una fontana.",
    curiosita:
      "Un quarto arco di epoca tiberiana sorgeva a cavallo di Via di Mercurio presso il Tempio della Fortuna Augusta, completando la sequenza monumentale dedicata al culto imperiale.",
    dataScavo: '1816',
  },
  {
    numero: 65,
    numeroMappa: '10',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 89,
    titolo: 'Terme del Foro',
    testo_spiegazione:
      "Situate alle spalle del Tempio di Giove e risalenti agli anni successivi all'80 a.C., disponevano di ingressi separati per la sezione maschile e quella femminile (in ristrutturazione nel 79 d.C.). Il percorso maschile si snoda attraverso apodyterium-tepidarium, frigidarium e calidarium, con elaborate volte in stucco a rilievo, nicchie sorrette da telamoni* in terracotta e un grande braciere bronzeo per il riscaldamento.",
    curiosita:
      "Nella zona d'ingresso della sezione maschile furono rinvenute oltre 500 lucerne, utilizzate per garantire l'illuminazione durante le aperture serali delle terme.",
    dataScavo: '1823-1824',
  },
  {
    numero: 66,
    numeroMappa: '11',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 90,
    titolo: 'Tempio della Fortuna Augusta',
    testo_spiegazione:
      "Piccolo tempio su podio* con colonne e capitelli corinzi in marmo eretto per celebrare il culto dell'imperatore Augusto (31 a.C. - 14 d.C.). Un'iscrizione rivela che fu costruito a proprie spese e su un terreno privato dal duoviro* Marco Tullio, come gesto di lealtà politica verso la casa imperiale. Il culto era amministrato da un collegio di servi e liberti*.",
    curiosita:
      "I rivestimenti marmorei dell'edificio furono asportati già pochi anni dopo l'eruzione del 79 d.C.; nella cella era ospitata la statua della Fortuna e nelle nicchie laterali quelle della famiglia imperiale.",
    dataScavo: '1823-1824; 1826; 1859',
  },
  {
    numero: 67,
    numeroMappa: '12',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 91,
    titolo: 'Macellum',
    testo_spiegazione:
      "Costruito tra il 130 e il 120 a.C., è il grande mercato alimentare coperto composto da un quadriportico in tufo. Sul lato orientale sorge una sala sopraelevata per il culto imperiale affiancata da una sala per banchetti sacri e da un ambiente con bancone probabilmente destinato alla vendita del pesce. Al centro del cortile sorgeva una struttura circolare (tholos) usata anch'essa per la pulitura e la vendita ittica.",
    curiosita:
      "Le pareti dei portici erano vivacemente affrescate sia con scene mitologiche sia con nature morte di pesci, pollame e cacciagione legate all'attività del mercato.",
    dataScavo: '1818; 1821; 1888',
  },
  {
    numero: 68,
    numeroMappa: '13',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 92,
    titolo: 'Santuario dei Lari Pubblici',
    testo_spiegazione:
      "Costruito nei primi decenni del I sec. d.C. in un'area prima occupata da botteghe, era completamente aperto sulla piazza del Foro. Dotato di un altare centrale per i sacrifici in onore dei Lari protettori della città e dell'imperatore, presentava ai lati dell'abside due grandi esedre* e numerose nicchie destinate ad ospitare le statue della famiglia imperiale.",
    curiosita:
      "Del ricchissimo rivestimento in marmi policromi dell'edificio restano oggi pochissimi frammenti, poiché venne sistematicamente saccheggiato già subito dopo l'eruzione del 79 d.C.",
    dataScavo: '1817',
  },
  {
    numero: 69,
    numeroMappa: '14',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 93,
    titolo: 'Tempio del Genius Augusti (Tempio di Vespasiano)',
    testo_spiegazione:
      "Eretto in età augustea per volere di Mamia, sacerdotessa di Cerere e del Genio di Augusto, seguì lo stesso progetto architettonico dell'adiacente Portico di Eumachia. Comprendeva un piccolo cortile, un altare marmoreo completato dopo il terremoto del 62 d.C. e un tempietto tetrastilo su alto podio* accessibile da due scalette laterali.",
    curiosita:
      "La splendida cornice marmorea con girali floreali e fauna ispirata all'Ara Pacis di Roma, oggi visibile all'ingresso dell'Edificio di Eumachia, apparteneva probabilmente proprio a questo tempio.",
    dataScavo: '1817',
  },
  {
    numero: 70,
    numeroMappa: '15',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 94,
    titolo: 'Portico della Concordia Augusta (Edificio di Eumachia)',
    testo_spiegazione:
      "È l'edificio più imponente del lato orientale del Foro, fatto costruire dalla facoltosa sacerdotessa Eumachia per il culto imperiale. Sotto il portico antistante erano esposte statue di cittadini illustri e gli elogia di Romolo ed Enea. L'interno era formato da un vasto portico a tre ali con tre esedre* sul fondo (quella centrale ospitava la Concordia Augusta) e un corridoio coperto posteriore con la statua di Eumachia.",
    curiosita:
      "Le statue originali della Concordia e di Eumachia sono custodite al Museo Archeologico Nazionale di Napoli (in sito si ammira una copia); anche questo edificio fu spogliato dei suoi marmi subito dopo l'eruzione.",
    dataScavo: '1814; 1817; 1836',
  },
  {
    numero: 71,
    numeroMappa: '16',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 95,
    titolo: 'Terme Stabiane',
    testo_spiegazione:
      "Risalenti al II secolo a.C., sono tra le terme più antiche conosciute nel mondo romano. Dall'ingresso su via dell'Abbondanza si accede a un ampio cortile porticato con piscina sul lato sinistro. La sezione maschile e quella femminile (più piccola e sobria) erano separate e articolate secondo la sequenza di spogliatoio (apodyterium), bagno freddo (frigidarium), bagno tiepido (tepidarium) e bagno caldo (calidarium), riscaldati da aria calda nelle pareti e sotto i pavimenti.",
    curiosita:
      "Le donne entravano da una porta separata su via del Lupanare contrassegnata dall'iscrizione 'Mulier' (donna), secondo la rigorosa separazione dei sessi in vigore nei bagni romani.",
    dataScavo: '1853-1857; 1865',
  },
  {
    numero: 72,
    numeroMappa: '17',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 96,
    titolo: 'Casa di Sirico',
    sottotitoloLat: 'DOMUS SIRICI',
    testo_spiegazione:
      "Frutto dell'unione nel I secolo a.C. di due dimore con ingressi su via Stabiana e vicolo del Lupanare, era interessata nel 79 d.C. da un radicale rinnovamento decorativo. Tra gli ambienti completati spicca l'esedra* con pavimento in lastre marmoree e raffinati affreschi ispirati alla guerra di Troia.",
    curiosita:
      "Identificata grazie a un sigillo bronzeo di Publius Vedius Siricus, la casa accoglieva i visitatori sul pavimento dell'ingresso con il celebre motto augurale 'SALVE LUCRU' (Benvenuto guadagno!).",
    dataScavo: '1851-1852; 1857-1859; 1862; 1872-1873',
  },
  {
    numero: 73,
    numeroMappa: '18',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 97,
    titolo: 'Lupanare',
    testo_spiegazione:
      "Nel lupanare le prostitute, per lo più schiave greche e orientali, esercitavano la loro professione a tariffe comprese tra i due e gli otto assi (quando una coppa di vino costava un asse). L'edificio è a due piani: al superiore erano le stanze del proprietario e delle donne, al pianterreno cinque piccole camere con letto in muratura si aprono ai lati del corridoio centrale dotato di latrina sottoscala.",
    curiosita:
      "Sulle pareti del corridoio centrale sono dipinti i celebri quadretti erotici che illustravano ai clienti le prestazioni disponibili. Il nome deriva dal latino 'lupa', termine usato per indicare la prostituta.",
    dataScavo: '1862',
  },
  {
    numero: 74,
    numeroMappa: '19',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 98,
    titolo: 'Panificio di Popidio Prisco',
    testo_spiegazione:
      "Qui mulino e forno facevano parte dello stesso ciclo produttivo. Nel panificio si conservano cinque grandi macine in pietra lavica formate da un elemento inferiore conico (meta) e uno superiore a clessidra (catillus) fatto ruotare da schiavi o animali per macinare il grano. Il pane veniva poi cotto nel grande forno al centro dell'edificio.",
    curiosita:
      "A differenza di altri panifici, qui manca il bancone per la vendita al dettaglio: il pane era quindi prodotto su commissione o distribuito all'ingrosso tramite venditori ambulanti detti 'libani'.",
    dataScavo: "anni '20 dell'Ottocento",
  },
  {
    numero: 75,
    numeroMappa: '20',
    regio: 'Regio VII',
    regioKey: 'VII',
    paginaGuida: 99,
    titolo: 'Casa della Caccia Antica',
    testo_spiegazione:
      "Risalente al II sec. a.C., rispetta nella parte anteriore la disposizione assiale classica di ingresso, atrio* e tablinum, mentre il peristilio* posteriore è irregolare con soli due colonnati ad angolo acuto. L'ambiente centrale aperto sul giardino conserva affreschi mitologici con Apollo e una Ninfa e Diana e Atteone trasformato in cervo.",
    curiosita:
      "La grande scena di caccia nel peristilio che ha dato il nome moderno alla casa è purtroppo oggi quasi del tutto scolorita a causa dell'esposizione agli agenti atmosferici.",
    dataScavo: '1823; 1833-1834',
  },
  {
    numero: 76,
    numeroMappa: '21',
    regio: 'Regio VII · Insula Occidentalis',
    regioKey: 'VII',
    paginaGuida: 100,
    titolo: "Casa di Marco Fabio Rufo e Bracciale d'Oro",
    testo_spiegazione:
      "Questo grandioso complesso si sviluppa su almeno quattro livelli abitativi con terrazze panoramiche digradanti costruite sopra le antiche mura occidentali verso il mare. Gli ambienti presentano una lussuosa decorazione pavimentale in opus sectile* e affreschi parietali di tema mitologico, vedute di giardini e riproduzioni di originali greci del IV secolo.",
    curiosita:
      "Le case erano ancora abitate nel 79 d.C., come provano le numerose vittime ritrovate: la Casa del Bracciale d'Oro deve il nome a un pesante bracciale in oro indossato da una delle vittime.",
    dataScavo: '1759; 1910; 1940; 1958-1980',
  },

  // REGIO VIII (77 - 91)
  {
    numero: 77,
    numeroMappa: '1',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 104,
    titolo: 'Santuario di Venere',
    testo_spiegazione:
      "Occupa una scenografica terrazza artificiale con splendida vista sul Golfo di Napoli e sull'antico porto fluviale. Venere era la dea protettrice di Pompei, cui fu intitolata la colonia nell'80 a.C., nonché protettrice della navigazione. Il primo santuario (II sec. a.C.) era circondato da portici; distrutto dal sisma del 62 d.C., era ancora in corso di ricostruzione al momento dell'eruzione.",
    curiosita:
      "In un piccolo sacello provvisorio addossato al fondo della cella fu rinvenuta una preziosa lucerna d'oro del peso di 896 grammi, dono dell'imperatore Nerone (oggi al Museo Archeologico Nazionale di Napoli).",
    dataScavo: '1852; 1869; 1872; 1898; 1937; 1952-1953; 1984-1985; 2004-2005',
  },
  {
    numero: 78,
    numeroMappa: '2',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 105,
    titolo: 'Basilica',
    testo_spiegazione:
      "Con i suoi 1500 mq era l'edificio più sontuoso del Foro e ospitava la gestione degli affari e l'amministrazione della giustizia. Accessibile dal Foro attraverso cinque ingressi, l'interno era diviso in tre navate da due file di colonne ioniche in mattoni, con pareti in stucco imitanti blocchi di marmo e una tribuna* sopraelevata sul lato occidentale dove sedevano i magistrati.",
    curiosita:
      "Databile tra il 130 e il 120 a.C., la Basilica di Pompei rappresenta uno degli esempi più antichi e meglio conservati di questo tipo di edificio in tutto il mondo romano.",
    dataScavo: '1806; 1813; 1820; 1928; 1942; 1950',
  },
  {
    numero: 79,
    numeroMappa: '3',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 106,
    titolo: 'Comitium ed edifici municipali',
    testo_spiegazione:
      "Posto nell'angolo sud-est del Foro e costruito nel II sec. a.C., il Comitium era il luogo destinato allo spoglio delle schede elettorali e alla proclamazione dei magistrati eletti (Diribitorium). Lungo il lato sud si allineano i tre edifici dell'amministrazione pubblica: il Tabularium (archivio isolato da un'intercapedine antincendio), la Curia (sede del senato locale) e l'Edificio dei Duoviri*.",
    curiosita:
      "I pilastri dell'ingresso del Comitium su Via dell'Abbondanza erano letteralmente ricoperti di manifesti elettorali dipinti a testimonianza dell'intensa vita politica cittadina.",
    dataScavo: '1814; 1826',
  },
  {
    numero: 80,
    numeroMappa: '4',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 107,
    titolo: 'Casa di Championnet',
    testo_spiegazione:
      "Una delle dimore più sontuose di Pompei, sviluppata su almeno quattro livelli degradanti scenograficamente verso il mare. È caratterizzata da un ricco atrio* con quattro colonne, pavimenti a mosaico policromo e motivi geometrici. Nei piani inferiori fu installato un complesso termale privato attivo già in età tardo-repubblicana (II-I sec. a.C.).",
    curiosita:
      "Le eleganti decorazioni parietali suscitarono tale ammirazione alla scoperta da essere riprodotte in numerosi disegni tra la fine del Settecento e gli inizi dell'Ottocento.",
    dataScavo: '1799; 1812; 1828',
  },
  {
    numero: 81,
    numeroMappa: '5',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 108,
    titolo: 'Casa dei Mosaici Geometrici',
    testo_spiegazione:
      "Tra le case più grandi di Pompei con oltre 60 ambienti su 3000 mq, sfrutta il pendio naturale con terrazze su due livelli affacciate sulla valle del Sarno. Nata dall'unione di due abitazioni ad atrio*, presenta un grande atrio seguito dal tablino*, dal portico e dall'ampio peristilio*, con una ricca pavimentazione a mosaico bianco e nero a motivi di labirinto e scacchiera.",
    curiosita:
      "L'aspetto attuale della facciata e degli spazi è frutto dei restauri effettuati dopo il terremoto del 62 d.C., quando la dimora si estese fino a raggiungere l'area del Foro.",
    dataScavo: '1826; 1889-1899; 1928-1929; 1932',
  },
  {
    numero: 82,
    numeroMappa: '6',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 109,
    titolo: 'Casa delle pareti rosse',
    testo_spiegazione:
      "L'edificio, di impianto repubblicano, subì notevoli modifiche dopo il terremoto del 62 d.C. e al momento dell'eruzione nel 79 d.C. era ancora interessato da lavori di ristrutturazione, come dimostra l'intonaco grezzo non ancora dipinto in diversi locali. In due ambienti era già stata completata la caratteristica decorazione parietale rosso vivo che ha dato il nome alla casa.",
    curiosita:
      "Nell'atrio* si conserva il larario* a piccola edicola* dove gli scavatori ritrovarono ancora al loro posto sei statuette in bronzo delle divinità protettrici della famiglia.",
    dataScavo: '1832; 1882',
  },
  {
    numero: 83,
    numeroMappa: '7',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 110,
    titolo: 'Foro Triangolare',
    testo_spiegazione:
      "Sorge su uno sperone di roccia lavica a picco sulla valle del Sarno e conserva una delle aree sacre più antiche di Pompei (VI sec. a.C.). Accessibile da Via dei Teatri tramite un propileo a sei colonne con fontana pubblica, presenta un porticato interno in tufo del II secolo a.C. che incornicia il Tempio Dorico. Davanti alla scalinata del tempio un doppio recinto è stato interpretato come la tomba del mitico fondatore Eracle.",
    curiosita:
      "Alle spalle del recinto sorge un pozzo circondato da un elegante edificio circolare (tholos) a colonne doriche fatto costruire dal magistrato sannitico Numerius Trebius.",
    dataScavo: '1765; 1767-1768; 1813; 1899; 1905; 1931; 1981-1996',
  },
  {
    numero: 84,
    numeroMappa: '8',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 111,
    titolo: 'Tempio Dorico - Santuario di Atena ed Eracle',
    testo_spiegazione:
      "Sullo sperone panoramico che dominava il porto si ergeva il tempio dorico interamente costruito in calcare nel VI sec. a.C., con tetto in terracotta policroma continuamente rinnovato nei secoli (alcuni elementi sono all'Antiquarium). La pianta e le colonne uniscono lo stile dorico greco a influenze campane, e con il Santuario di Apollo formava uno dei due poli sacri originari della città.",
    curiosita:
      "Un'iscrizione in lingua osca* ha permesso di attribuire il santuario ad Atena, spesso associata a Eracle nelle terrecotte architettoniche e nelle antefisse.",
    dataScavo: 'dal XVIII secolo',
  },
  {
    numero: 85,
    numeroMappa: '9',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 112,
    titolo: 'Palestra Sannitica',
    testo_spiegazione:
      "Costruita in epoca pre-romana (II sec. a.C.) quando Pompei era abitata dai Sanniti*, era destinata secondo il modello greco all'allenamento fisico di uomini e ragazzi ed era collegata tramite una porta alla pista per le corse nel Foro Triangolare. Il porticato in tufo circondava originariamente tutto il cortile, prima che il lato orientale fosse demolito per ampliare il vicino Tempio di Iside.",
    curiosita:
      "Nel cortile i Pompeiani collocarono una copia marmorea fedele del celebre 'Doriforo' (portatore di lancia) dello scultore greco Policleto, oggi conservata al Museo Archeologico Nazionale di Napoli.",
    dataScavo: '1768; 1796-1798',
  },
  {
    numero: 86,
    numeroMappa: '10',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 113,
    titolo: 'Teatro Grande',
    testo_spiegazione:
      "Realizzato intorno alla metà del II secolo a.C. sfruttando il declivio naturale della collina, aveva la cavea divisa in tre zone e cinque settori per rappresentazioni di commedie e tragedie greco-romane. In età augustea fu profondamente rinnovato dall'architetto Marcus Artorius Primus, che intervenne su scena, numerazione dei sedili e sul velarium, il grande telo usato per proteggere il pubblico dal sole.",
    curiosita:
      "L'iscrizione all'ingresso est è una delle pochissime testimonianze note che riportano il nome dell'architectus romano. Fu il primo grande edificio pubblico interamente liberato dai depositi dell'eruzione.",
    dataScavo: '1764-1765; 1767-1769; 1773; 1789; 1791-1794; 1902; 1951',
  },
  {
    numero: 87,
    numeroMappa: '11',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 114,
    titolo: 'Quadriportico dei teatri o Caserma dei Gladiatori',
    testo_spiegazione:
      "Posto dietro la scena del Teatro Grande, questo vasto quadriportico circondato da 74 colonne doriche in tufo di Nocera fungeva in origine da foyer per gli spettatori durante gli intervalli. Dopo il terremoto del 62 d.C. mutò funzione diventando una caserma per i gladiatori, con gli alloggi dei combattenti sui lati e forse l'appartamento dell'impresario al piano superiore.",
    curiosita:
      "In due casse lignee furono rinvenute ricche armi da parata (oggi a Napoli), mentre in varie stanze giacevano molte vittime, tra cui quattro schiavi in ceppi e una donna con un ricco corredo di gioielli.",
    dataScavo: '1766-1769; 1771; 1792-1795',
  },
  {
    numero: 88,
    numeroMappa: '12',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 115,
    titolo: 'Teatro Piccolo - Odeion',
    testo_spiegazione:
      "Chiamato dai Romani theatrum tectum, fu costruito attorno al 79 a.C. dai magistrati Marcus Porcius e Caius Quinctius Valgus (gli stessi dell'Anfiteatro). Era interamente coperto da un tetto per esaltare l'acustica durante gli spettacoli di mimo, musica e canto, e presentava marmi policromi e grandi telamoni* in tufo a sostegno delle gradinate.",
    curiosita:
      "Sull'intonaco dei muri esterni si conservano moltissimi graffiti incisi dagli spettatori, provenienti talvolta anche da regioni molto lontane.",
    dataScavo: '1769; 1792-1795',
  },
  {
    numero: 89,
    numeroMappa: '13',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 116,
    titolo: 'Tempio di Esculapio o di Giove Meilichio',
    testo_spiegazione:
      "Eretto probabilmente tra il III e il II sec. a.C., è il più piccolo degli edifici di culto pompeiani. Accessibile da una ripida scalinata oltre l'altare in tufo nel cortile, presenta quattro colonne in facciata con capitelli corinzi ornati da una testa maschile barbata. Nella cella erano collocate le statue di culto di Asclepio (patrono della medicina) e di Igea.",
    curiosita:
      "Un'iscrizione osca lo collegava a Giove Meilichio ('dolce come il miele'), ma il ritrovamento di una statua in terracotta e di una cassetta medica fa propendere per il culto di Esculapio.",
    dataScavo: '1766-1798; 1869; 1940',
  },
  {
    numero: 90,
    numeroMappa: '14',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 117,
    titolo: 'Tempio di Iside',
    testo_spiegazione:
      "Ritrovato quasi intatto negli arredi e nelle decorazioni (oggi esposti al Museo Archeologico di Napoli), rese celebre Pompei nel mondo. Dedicato al culto misterico egizio della dea Iside, molto popolare tra i ceti umili per il messaggio di speranza oltre la morte, sorge su alto podio* in un cortile porticato con altare, purgatorium per l'acqua sacra ritenuta proveniente dal Nilo, sala degli iniziati (ekklesiasterion) e sacrarium.",
    curiosita:
      "Wolfgang Amadeus Mozart visitò questo tempio nel 1770 con il padre Leopold e ne rimase così colpito da trarne ispirazione per le scenografie della prima del 'Flauto Magico' a Vienna nel 1791.",
    dataScavo: '1764; 1958-1959; 1988-1991',
  },
  {
    numero: 91,
    numeroMappa: '15',
    regio: 'Regio VIII',
    regioKey: 'VIII',
    paginaGuida: 118,
    titolo: 'Casa dei Cornelii',
    sottotitoloLat: 'DOMUS CORNELIA',
    testo_spiegazione:
      "Aperta su Via Stabiana, presenta un impianto regolare con impluvio* in marmo al centro dell'atrio* (su cui poggiava un elegante tavolo a zampe feline oggi noto dai dipinti ottocenteschi) e un peristilio* posteriore con colonne doriche. Nell'Ottocento era tappa fissa di visita perché vi era esposto il più completo arredo scultoreo allora noto, poi trasferito nei Granai del Foro.",
    curiosita:
      "Presso le ante dell'atrio era collocato il busto-ritratto in marmo del proprietario Caius Cornelius Rufus, oggi conservato all'Antiquarium di Pompei.",
    dataScavo: '1766; 1855-1856; 1861-1863; 1893',
  },

  // REGIO IX (92 - 96)
  {
    numero: 92,
    numeroMappa: '1',
    regio: 'Regio IX',
    regioKey: 'IX',
    paginaGuida: 122,
    titolo: 'Casa di Marco Lucrezio su via Stabiana',
    sottotitoloLat: 'DOMUS M. LUCRETI',
    testo_spiegazione:
      "Frutto dell'unificazione di due case indipendenti, presenta un impianto irregolare con due atri* disposti ad angolo retto su livelli diversi e pitture mitologiche dell'ultimo periodo pompeiano. Il piccolo giardino sopraelevato ospita una raffinata fontana marmorea a cascatella alimentata da una statua di Sileno, circondata da erme e statuette marmoree di Eroti e Sileni.",
    curiosita:
      "Prende il nome da un quadretto con strumenti da scrittura che raffigura una lettera indirizzata a Marco Lucrezio, decurione di Pompei e sacerdote di Marte.",
    dataScavo: '1846-1847; 1851; 2002-2005',
  },
  {
    numero: 93,
    numeroMappa: '2',
    regio: 'Regio IX',
    regioKey: 'IX',
    paginaGuida: 123,
    titolo: 'Terme Centrali',
    testo_spiegazione:
      "Il più grande impianto termale di Pompei, esteso su un intero isolato, era ancora un cantiere aperto al momento dell'eruzione del 79 d.C. Seguiva le innovazioni architettoniche delle grandi terme imperiali di Roma (come quelle di Nerone), con sale da bagno molto più spaziose e luminose rispetto agli altri stabilimenti cittadini e privo della tradizionale divisione in settori maschile e femminile.",
    curiosita:
      "L'assenza di due sezioni separate fa supporre agli studiosi che per uomini e donne fossero previste fasce orarie di accesso differenziate.",
    dataScavo: '1817; 1836; 1877-1878',
  },
  {
    numero: 94,
    numeroMappa: '3',
    regio: 'Regio IX',
    regioKey: 'IX',
    paginaGuida: 124,
    titolo: 'Casa di Obellio Firmo',
    testo_spiegazione:
      "Una delle abitazioni più grandi e complesse della città, articolata su due atri* e un peristilio*. Il primo atrio monumentale con colonne corinzie in tufo conservava un raffinato arredo marmoreo con tavola a zampe di leone, statua di Satiro e vasca di fontana; il secondo atrio con colonne doriche dava accesso agli ambienti residenziali e di servizio.",
    curiosita:
      "Sul lato destro dell'atrio principale è ancora esposta la grande cassaforte in legno rivestita da una lamina di ferro rinvenuta durante gli scavi. Fu abitata dalla potente famiglia politica degli Obellii.",
    dataScavo: '1888; 1903; 1910-1911',
  },
  {
    numero: 95,
    numeroMappa: '4',
    regio: 'Regio IX',
    regioKey: 'IX',
    paginaGuida: 125,
    titolo: 'Casa di Giulio Polibio',
    testo_spiegazione:
      "Uno dei rari esempi di dimora di età medio-sannitica (III-II sec. a.C.), con facciata severa e planimetria inusuale: l'atrio* conduce a un ambiente con una finta porta dipinta e un cumulo di calce a testimonianza dei lavori in corso nel 79 d.C. Nel triclinio* si conserva un grande affresco con il supplizio di Dirce legata al toro.",
    curiosita:
      "Tra i reperti di pregio rinvenuti per stupire gli ospiti spiccavano una statua bronzea di Apollo e una grande brocca in bronzo del V secolo a.C., già all'epoca un raro pezzo d'antiquariato.",
    dataScavo: '1912-1913; 1964-1970',
  },
  {
    numero: 96,
    numeroMappa: '5',
    regio: 'Regio IX',
    regioKey: 'IX',
    paginaGuida: 126,
    titolo: 'Insula dei Casti Amanti',
    testo_spiegazione:
      "Composta da più abitazioni e da un panificio, era interessata al momento dell'eruzione da lavori di ristrutturazione forse dovuti a un sisma avvenuto pochi giorni prima: nella Casa dei Pittori al Lavoro sono stati ritrovati i disegni preparatori degli affreschi interrotti all'improvviso dalla catastrofe. Nella stalla del panificio giacevano gli scheletri dei muli usati per azionare le macine.",
    curiosita:
      "L'insula deve il nome alla decorazione di un triclinio* con tre scene di banchetto stagionali, in cui quella estiva mostra il tenero e casto bacio scambiato tra due amanti.",
    dataScavo: '1912; 1982-2010',
  },
];

export const GLOSSARIO_POMPEI: VoceGlossario[] = [
  {
    termine: 'Atrio',
    definizione:
      "Vasto ambiente su cui si aprivano le stanze più importanti della casa romana, accessibile dalla strada tramite un corridoio. In origine cuore domestico, divenne poi spazio di rappresentanza.",
  },
  {
    termine: 'Compluvio',
    definizione:
      "Apertura nel tetto dell'atrio, fonte di luce e aria. Le falde inclinate convogliavano l'acqua piovana nel sottostante impluvio.",
  },
  {
    termine: 'Cubicolo',
    definizione:
      'Dal latino cubiculum, camera da letto. Generalmente di piccole dimensioni per facilitarne il riscaldamento nei mesi invernali.',
  },
  {
    termine: 'Duoviro',
    definizione:
      'Il magistrato di rango più alto delle colonie romane e dei municipi: una coppia di magistrati eletti per un anno con compiti politici e amministrativi.',
  },
  {
    termine: 'Edicola',
    definizione:
      'Diminutivo di aedes (casa del dio): nicchia architettonica con timpano e colonne destinata al culto pubblico o domestico (detta anche larario).',
  },
  {
    termine: 'Esedra',
    definizione:
      "Sala posta vicino all'atrio o aperta sul peristilio, munita di sedili e spesso dotata di abside, destinata al soggiorno e alla conversazione.",
  },
  {
    termine: 'Euripo',
    definizione:
      'Lungo canale artificiale nei giardini romani fiancheggiato da costruzioni architettoniche, cascatelle e statue.',
  },
  {
    termine: 'Flusso piroclastico',
    definizione:
      "Nube ardente tipica dell'eruzione pliniana del Vesuvio (fino a 500 gradi e 80 km/h), composta da ceneri, lapilli, pomici e gas ad altissima temperatura.",
  },
  {
    termine: 'Fòrnice',
    definizione:
      'Grande apertura ad arco destinata al pubblico transito in porte urbiche, archi onorari, acquedotti e accessi agli anfiteatri.',
  },
  {
    termine: 'Grifo',
    definizione:
      "Animale leggendario con corpo di leone e testa d'aquila, compagno e servo del dio Apollo.",
  },
  {
    termine: 'Impluvio',
    definizione:
      "Bacino quadrangolare posto al centro dell'atrio per raccogliere l'acqua piovana dal compluvio e convogliarla nella cisterna sottostante.",
  },
  {
    termine: 'Ipogeo',
    definizione:
      'Vano sotterraneo naturale o costruito, adibito ad abitazione, magazzino, sepoltura o luogo di culto.',
  },
  {
    termine: 'Larario',
    definizione:
      'Edicola domestica dedicata ai Lari, divinità protettrici della casa e degli antenati familiari.',
  },
  {
    termine: 'Liberto',
    definizione:
      "Schiavo liberato tramite la manomissione; assumeva il gentilizio e il prenome dell'ex padrone.",
  },
  {
    termine: 'Oecus',
    definizione:
      'La sala di rappresentanza più importante della casa romana, spesso usata per i banchetti e talvolta arricchita da colonnati interni.',
  },
  {
    termine: 'Opus sectile',
    definizione:
      'Raffinata tecnica decorativa per pavimenti e pareti realizzata con sottili lastre di marmi policromi tagliate a intarsio geometrico o figurato.',
  },
  {
    termine: 'Osco',
    definizione:
      "Antica lingua parlata dai Sanniti e da altre popolazioni italiche dell'Appennino centro-meridionale, attestata a Pompei fino al I sec. a.C.",
  },
  {
    termine: 'Peristilio',
    definizione:
      "Cortile interno con giardino circondato da porticati colonnati; nel tipo 'rodio' il lato settentrionale è più alto e profondo.",
  },
  {
    termine: 'Podio',
    definizione:
      'Basamento rialzato sul quale sorgeva il tempio romano per isolarlo e accentuarne la monumentalità.',
  },
  {
    termine: 'Sanniti',
    definizione:
      'Popolo italico che abitò Pompei in età pre-romana prima della conquista di Roma e della deduzione della colonia sillana.',
  },
  {
    termine: 'Suburbio',
    definizione:
      'Dal latino sub urbs: lo spazio immediatamente esterno alle mura cittadine, sede di necropoli e ville panoramiche.',
  },
  {
    termine: 'Tablino',
    definizione:
      "Stanza di rappresentanza aperta sull'atrio opposta all'ingresso, ufficio del padrone di casa e luogo di ricevimento dei clienti.",
  },
  {
    termine: 'Telamoni',
    definizione:
      'Figure maschili scolpite a tutto tondo o altorilievo usate come sostegno architettonico al posto delle colonne.',
  },
  {
    termine: 'Tribuna',
    definizione:
      'Palco rialzato (tribunal) riservato al magistrato che presiedeva le udienze nella basilica romana.',
  },
  {
    termine: 'Triclinio',
    definizione:
      'Sala da pranzo della casa romana dotata di tre letti conviviali disposti sui tre lati della stanza, spesso aperta sul giardino.',
  },
  {
    termine: 'Viridario',
    definizione:
      'Giardino interno della casa romana, frequentemente ornato con statue, fontane e piante ornamentali.',
  },
];
