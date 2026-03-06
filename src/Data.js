export const MATURITNI_DATA = [
  {
    id: "starsi-a-svetova",
    obdobi: "Světová lit. do konce 19. stol. a klasika",
    popis: "Základy literatury od klasicismu po moderní dekadenci.",
    color: "#f59e0b",
    knihy: [
      { 
        titul: "Lakomec", autor: "Molière", 
        druh: "Drama (literární druh postavený na ději skrze dialogy, určený pro divadlo)",
        zanr: "Komedie (žánr dramatu, který zesměšňuje negativní vlastnosti a končí smírem)",
        smer: "Klasicismus (umělecký směr 17.–18. stol. sázející na rozum, řád a přísná pravidla)",
        kontext: "Molière byl mistr komedie, ale měl obrovské spory s církví. Ta ho nenáviděla za hru Tartuffe, kde kritizoval náboženské pokrytectví. V Lakomci zase útočí na měšťáky, pro které jsou peníze víc než rodina. Církev mu dokonce chtěla zakázat křesťanský pohřeb.",
        inspirace: "Antické drama Komedie o hrnci od Plauta.", 
        dalsi_dila: "Tartuffe, Misantrop, Zdravý nemocný, Don Juan.",
        charakteristika: "Nadčasová kritika lakoty, která deformuje lidský charakter.", 
        rozbor: { tema: "Chamtivost Harpagonova, intriky dětí.", jazyk: "Komika, monology, živé dialogy.", kompozice: "5 dějství, jednota místa a času." },
        soucasnici: "Corneille, Racine, La Fontaine" 
      },
      { 
        titul: "Obraz Doriana Graye", autor: "Oscar Wilde", 
        druh: "Epika (druh literatury založený na vyprávění děje a příběhu)",
        zanr: "Filozofický román (rozsáhlé dílo s hlubším zamyšlením nad morálkou a uměním)",
        smer: "Dekadence (směr konce 19. stol. oslavující úpadek, neklid a kult krásy)",
        kontext: "Wilde byl ve své době módní ikonou, ale doplatil na puritánskou morálku Anglie. Za svou homosexualitu byl odsouzen k nuceným pracím. Román byl kritizován jako nemorální, protože ukazuje hřích bez okamžitého trestu.",
        inspirace: "Faustovský motiv a dobový estetismus.", 
        dalsi_dila: "Jak je důležité míti Filipa, Strašidlo cantervillské, Šťastný princ.",
        charakteristika: "Mystický příběh o portrétu, který stárne místo svého majitele.", 
        rozbor: { tema: "Narcismus, hřích, maska vs. realita.", jazyk: "Aforismy, ironie, bohaté popisy.", kompozice: "Chronologická." },
        soucasnici: "Baudelaire, Rimbaud, Verlaine" 
      },
      { 
        titul: "Malý princ", autor: "Antoine de Saint-Exupéry", 
        druh: "Epika (prozaické vyprávění o putování mezi planetami)",
        zanr: "Filozofická pohádka (využívá pohádkové motivy k vyjádření hlubokých pravd)",
        smer: "Humanismus (proudy zdůrazňující hodnotu lidskosti v době 2. světové války)",
        kontext: "Exupéry byl letec, který psal v exilu v USA, zatímco jeho Francie trpěla pod nacisty. Kniha je reakcí na odlidštění světa. Krátce po vydání zmizel autor beze stopy při průzkumném letu.",
        inspirace: "Autorova havárie v poušti a samota letce.", 
        dalsi_dila: "Země lidí, Noční let, Citadela.",
        charakteristika: "Střet dětské čistoty s dospělým světem plným nesmyslných priorit.", 
        rozbor: { tema: "Odpovědnost, přátelství, láska.", jazyk: "Symbolika (liška, růže, baobaby).", kompozice: "Rámcová a retrospektivní." },
        soucasnici: "Hemingway, Rolland, Remarque" 
      }
    ]
  },
  {
    id: "mezivalecna",
    obdobi: "Meziválečná literatura",
    popis: "Od demokratických hodnot Čapka po traumata ztracené generace.",
    color: "#ef4444",
    knihy: [
      { 
        titul: "R.U.R.", autor: "Karel Čapek", 
        druh: "Drama (divadelní hra postavená na dialozích)",
        zanr: "Utopické drama (varovná hra o technologické budoucnosti)",
        smer: "Demokratický proud (autoři loajální k první republice a prezidentu Masarykovi)",
        kontext: "Čapek byl morální autoritou ČSR. Varoval před fašismem i komunismem. Gestapo ho plánovalo zatknout jako nepřítele č. 1, ale zemřel dřív na zápal plic. Robot je slovo, které díky němu zná celý svět.",
        inspirace: "Prudký rozvoj techniky a strach z odlidštění.", 
        dalsi_dila: "Válka s Mloky, Krakatit, Matka, Bílá nemoc.",
        charakteristika: "Vzpoura umělých bytostí, které zničí lidstvo, ale najdou cit.", 
        rozbor: { tema: "Zodpovědnost vědce, definice člověka.", jazyk: "Srozumitelný, neologismus Robot.", kompozice: "Předehra a 3 dějství." },
        soucasnici: "Poláček, Vančura, Langer" 
      },
      { 
        titul: "Na západní frontě klid", autor: "E. M. Remarque", 
        druh: "Epika (vyprávění prožitků vojáka v ich-formě)",
        zanr: "Válečný román (středně rozsáhlé dílo o realitě první světové války)",
        smer: "Realismus / Ztracená generace (autoři zničení válkou, neschopní se zařadit zpět)",
        kontext: "Remarque psal o válce bez příkras, což nacisté nesnesli. Pálili jeho knihy a zbavili ho občanství. Jeho sestra byla nacisty popravena 'za bratra'. Kniha ukazuje, že ve válce není vítězů.",
        inspirace: "Vlastní traumata z bojů ve Francii.", 
        dalsi_dila: "Tři kamarádi, Vítězný oblouk, Černý obelisk.",
        charakteristika: "Příběh Pavla Bäumera a jeho kamarádů, které válka připravila o vše.", 
        rozbor: { tema: "Absurdita umírání, ztráta iluzí.", jazyk: "Syrový, věcný, naturalismus.", kompozice: "Chronologická." },
        soucasnici: "Hemingway, Rolland, Barbusse" 
      },
      { 
        titul: "Krysař", autor: "Viktor Dyk", 
        druh: "Epika (prozaická skladba s baladickými prvky)",
        zanr: "Novela (střední rozsah, jedna dějová linie, šokující závěr)",
        smer: "Anarchističtí buřiči (odpor k měšťácké morálce, touha po svobodě)",
        kontext: "Dyk byl politik a buřič. Krysař ztělesňuje jeho odpor k lhostejnosti a hlouposti davu. Dílo kombinuje starou legendu s moderními pocity osamělosti.",
        inspirace: "Staroněmecká saská lidová pověst.", 
        dalsi_dila: "Zmrtvýchvstání Doriana Graye, Milá sedmi loupežníků.",
        charakteristika: "Postava Krysaře jako mementa pomsty za nesplněný slib.", 
        rozbor: { tema: "Rozpor mezi snem a realitou, lhostejnost.", jazyk: "Symboly, úsečnost, opakování motivů.", kompozice: "Baladická, 26 kapitol." },
        soucasnici: "Gellner, Bezruč, Šrámek" 
      },
      { 
        titul: "Stařec a moře", autor: "Ernest Hemingway", 
        druh: "Epika (prozaické vyprávění v er-formě)",
        zanr: "Novela (příběh soustředěný na jeden silný konflikt)",
        smer: "Realismus / Ztracená generace (důraz na odvahu a hrdinství v mezní situaci)",
        kontext: "Hemingway miloval nebezpečí a dobrodružství. Nobelovu cenu dostal právě za tuto knihu. Kniha je oslavou lidské síly: 'Člověka je možno zničit, ale ne porazit.'",
        inspirace: "Život rybářů na Kubě, kde autor dlouho žil.", 
        dalsi_dila: "Sbohem, armádo!, Komu zvoní hrana, Fiesta.",
        charakteristika: "Santiagův osamělý souboj s obrovským marlinem a žraloky.", 
        rozbor: { tema: "Nezdolnost, důstojnost, souboj s přírodou.", jazyk: "Metoda ledovce (úsečnost).", kompozice: "Chronologická." },
        soucasnici: "Steinbeck, Faulkner, Fitzgerald" 
      },
      { 
        titul: "Bylo nás pět", autor: "Karel Poláček", 
        druh: "Epika (vtipné vyprávění v ich-formě)",
        zanr: "Humoristický román (dílo zaměřené na komiku a satiru)",
        smer: "Demokratický proud (autor zaměřený na každodenní život a humor)",
        kontext: "Poláček byl židovský autor. Knihu napsal před transportem do koncentračního tábora jako únik k radostným vzpomínkám. Kniha vyšla až po jeho smrti.",
        inspirace: "Dětství v Rychnově nad Kněžnou.", 
        dalsi_dila: "Muži v ofsajdu, Hostinec U kamenného stolu, Michelup a motocykl.",
        charakteristika: "Kukátkový pohled kluka Péti Bajzy na svět maloměšťáků.", 
        rozbor: { tema: "Dětství, maloměsto, klukovské party.", jazyk: "Mix knižní mluvy a nářečí.", kompozice: "Mozaika příhod." },
        soucasnici: "Čapek, Bass, Hašek" 
      },
      { 
        titul: "Bílá nemoc", autor: "Karel Čapek", 
        druh: "Drama (tragédie o třech dějstvích)",
        zanr: "Drama (v užším smyslu hra se závažným celospolečenským konfliktem)",
        smer: "Demokratický proud (protifašistické varování)",
        kontext: "Napsáno v roce 1937 jako bezprostřední varování před Hitlerem a válkou. Čapek zde kritizuje fanatismus a neochotu mocných k míru.",
        inspirace: "Hrozba nacismu a blížící se 2. světová válka.", 
        dalsi_dila: "Matka, R.U.R., Válka s Mloky.",
        charakteristika: "Střet ušlechtilého lékaře Galéna s diktátorem Maršálem.", 
        rozbor: { tema: "Mír vs. válka, svědomí jednotlivce vs. moc.", jazyk: "Řečnické otázky, dialogy.", kompozice: "Gradace, tragický závěr." },
        soucasnici: "Nezval, Olbracht, Bass" 
      },
      { 
        titul: "Král Lávra", autor: "K. H. Borovský", 
        druh: "Lyricko-epika (veršovaný příběh s dějem)",
        zanr: "Satira (dílo vysmívající se společenským či politickým nešvarům)",
        smer: "Realismus / Národní obrození (boj za českou identitu a proti absolutismu)",
        kontext: "Borovský byl zakladatelem moderní novinařiny. Za svou kritiku rakouského režimu byl poslán do vyhnanství v Brixenu, kde tato skladba vznikla. Útočí na hloupost mocných.",
        inspirace: "Irská lidová pověst o králi s oslíma ušima.", 
        dalsi_dila: "Tirolské elegie, Křest svatého Vladimíra, Obrazy z Rus.",
        charakteristika: "Alegorická kritika panovníka, který skrývá vadu a vraždí holiče.", 
        rozbor: { tema: "Moc pravdy, hloupost panovníka.", jazyk: "Lidový tón, prosté rýmy.", kompozice: "Strofická." },
        soucasnici: "Němcová, Erben, Mácha" 
      },
      { 
        titul: "Petr a Lucie", autor: "Romain Rolland", 
        druh: "Epika (milostný příběh v próze)",
        zanr: "Novela (střední prozaický žánr s tragickým vyvrcholením)",
        smer: "Humanismus / Pacifismus (odpor k válce a násilí)",
        kontext: "Rolland dostal Nobelovu cenu. Kniha je protestem proti nesmyslnosti války, která ničí nevinné životy. Autor věřil, že láska je jedinou záchranou světa.",
        inspirace: "Bombardování Paříže na Velký pátek 1918.", 
        dalsi_dila: "Jan Kryštof, Dobrý člověk ještě žije.",
        charakteristika: "Romeo a Julie v kulisách první světové války.", 
        rozbor: { tema: "Láska vs. válka, smrt v troskách kostela.", jazyk: "Lyrický, básnické prostředky.", kompozice: "Chronologická." },
        soucasnici: "Proust, Gide, Barbusse" 
      }
    ]
  },
  {
    id: "moderni",
    obdobi: "Poválečná a moderní lit.",
    popis: "Analýza totality, nesvobody a lidské psychiky po roce 1945.",
    color: "#22c55e",
    knihy: [
      { 
        titul: "1984", autor: "George Orwell", 
        druh: "Epika (prozaická vize budoucnosti)",
        zanr: "Antiutopický román (líčí fiktivní totalitní společnost, která ničí člověka)",
        smer: "Poválečná anglická literatura (reakce na diktatury fašismu a komunismu)",
        kontext: "Orwell (Eric Blair) bojoval ve Španělsku a viděl zrůdnost komunismu. 1984 napsal jako varování před tím, co se dělo v SSSR pod Stalinem. Zemřel krátce po vydání na tuberkulózu.",
        inspirace: "Metody stalinismu a nacistické propagandy.", 
        dalsi_dila: "Farma zvířat, Hold Katalánsku, Na dně v Paříži a Londýně.",
        charakteristika: "Svět, kde Velký bratr sleduje každý tvůj krok a mění pravdu.", 
        rozbor: { tema: "Absolutní moc, manipulace s pamětí.", jazyk: "Analytický, newspeak.", kompozice: "3 části." },
        soucasnici: "Huxley, Bradbury, Golding" 
      },
      { 
        titul: "Farma zvířat", autor: "George Orwell", 
        druh: "Epika (příběh v próze s jinotajným významem)",
        zanr: "Alegorická bajka (zvířata mají lidské vlastnosti a kritizují lidi)",
        smer: "Poválečná anglická literatura (politická satira)",
        kontext: "Reakce na vývoj v Sovětském svazu po říjnové revoluci. Ukazuje, jak se revolucionáři (prasata) mění v horší tyrany než byli ti původní (lidé).",
        inspirace: "Historie ruské revoluce a vzestup Stalina.", 
        dalsi_dila: "1984, Nadechnout se.",
        charakteristika: "Postupná přeměna rovnosti v diktaturu prasat.", 
        rozbor: { tema: "Zneužití moci, manipulace s davy.", jazyk: "Hesla, srozumitelný styl.", kompozice: "Chronologická." },
        soucasnici: "Solženicyn, Nabokov" 
      },
      { 
        titul: "Zelená míle", autor: "Stephen King", 
        druh: "Epika (napínavý příběh v próze)",
        zanr: "Psychologický román s prvky magického realismu",
        smer: "Moderní americká literatura (kombinace žánrů hororu a dramatu)",
        kontext: "King zkoumá temnotu v lidech, ale i zázraky. Kniha se odehrává v době hospodářské krize na jihu USA, kde panoval silný rasismus, což odnáší nevinný obr John Coffey.",
        inspirace: "Skutečné příběhy vězňů v USA a historický rasismus.", 
        dalsi_dila: "To, Vykoupení z věznice Shawshank, Osvícení.",
        charakteristika: "Příběh o soucitu a nespravedlnosti na bloku smrti.", 
        rozbor: { tema: "Vina a trest, nadpřirozené schopnosti.", jazyk: "Ich-forma, retrospektiva.", kompozice: "Rámcová." },
        soucasnici: "Gaiman, Barker, Rowling" 
      },
      { 
        titul: "Tankový prapor", autor: "Josef Škvorecký", 
        druh: "Epika (humorný román se společenskou kritikou)",
        zanr: "Humoristický román (založený na satiře a lidové komice)",
        smer: "Česká exilová literatura (autoři tvořící v zahraničí po srpnu 1968)",
        kontext: "Škvorecký utekl do Kanady, kde založil 68 Publishers. Tankový prapor zesměšňuje socialistickou armádu 50. let, kde vládla hloupost a strach z režimu.",
        inspirace: "Vlastní zážitky autora z vojny.", 
        dalsi_dila: "Zbabělci, Prima sezóna, Inženýr lidských duší.",
        charakteristika: "Danny Smiřický se snaží přežít vojenskou absurditu.", 
        rozbor: { tema: "Vojna, socialismus, absurdita.", jazyk: "Vojenský slang, vulgarismy.", kompozice: "Epizodická." },
        soucasnici: "Hrabal, Kundera, Vaculík" 
      }
    ]
  }
];