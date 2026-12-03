
const CATALOG={"Elewacja":[{"name":"Demontaż rusztowania","unit":"m²","price":15},{"name":"Docieplenie cokołu","unit":"m²","price":60},{"name":"Docieplenie fundamentów","unit":"m²","price":70},{"name":"Docieplenie ościeży","unit":"mb","price":50},{"name":"Docieplenie poddasza (wełna między krokwiami)","unit":"m²","price":70},{"name":"Docieplenie stropu","unit":"m²","price":50},{"name":"Docinanie styropianu","unit":"m²","price":10},{"name":"Dodatkowa siatka (podwójne zbrojenie)","unit":"m²","price":20},{"name":"Grunt pod tynk","unit":"m²","price":8},{"name":"Gruntowanie ścian","unit":"m²","price":8},{"name":"Hydroizolacja cokołu","unit":"m²","price":40},{"name":"Izolacja przeciwwilgociowa fundamentów","unit":"m²","price":50},{"name":"Klejenie styropianu","unit":"m²","price":50},{"name":"Klejenie styropianu grafitowego","unit":"m²","price":55},{"name":"Klejenie styropianu na sufit","unit":"m²","price":60},{"name":"Klejenie wełny mineralnej","unit":"m²","price":70},{"name":"Kołkowanie styropianu","unit":"m²","price":20},{"name":"Kołkowanie wełny","unit":"m²","price":25},{"name":"Malowanie elewacji 1x","unit":"m²","price":15},{"name":"Malowanie elewacji 2x","unit":"m²","price":25},{"name":"Montaż boni dekoracyjnych","unit":"mb","price":35},{"name":"Montaż listw przyokiennych","unit":"mb","price":20},{"name":"Montaż listwy startowej","unit":"mb","price":20},{"name":"Montaż narożników aluminiowych","unit":"mb","price":18},{"name":"Montaż okładzin elewacyjnych (np. panele)","unit":"m²","price":90},{"name":"Montaż parapetów zewnętrznych","unit":"mb","price":60},{"name":"Montaż płyt XPS","unit":"m²","price":65},{"name":"Montaż profili dylatacyjnych","unit":"mb","price":20},{"name":"Montaż rusztowania","unit":"m²","price":20},{"name":"Montaż rusztu pod elewację wentylowaną","unit":"m²","price":80},{"name":"Montaż siatki elewacyjnej","unit":"m²","price":15},{"name":"Montaż siatki przeciw gryzoniom","unit":"mb","price":15},{"name":"Montaż wełny pod elewację wentylowaną","unit":"m²","price":70},{"name":"Mycie elewacji","unit":"m²","price":12},{"name":"Obróbki blacharskie","unit":"mb","price":55},{"name":"Przygotowanie podłoża","unit":"m²","price":15},{"name":"Sprzątanie po pracach","unit":"m²","price":8},{"name":"Szlifowanie styropianu","unit":"m²","price":12},{"name":"Szlifowanie warstwy zbrojonej","unit":"m²","price":10},{"name":"Tynk akrylowy","unit":"m²","price":45},{"name":"Tynk mineralny","unit":"m²","price":40},{"name":"Tynk silikatowy","unit":"m²","price":50},{"name":"Tynk silikonowy","unit":"m²","price":55},{"name":"Wykonanie boni (cięcie w styropianie)","unit":"mb","price":25},{"name":"Wykonanie warstwy zbrojonej","unit":"m²","price":40},{"name":"Wypełnianie dylatacji","unit":"mb","price":15},{"name":"Wypełnianie szczelin pianką","unit":"mb","price":10},{"name":"Wyrównanie ścian klejem","unit":"m²","price":25},{"name":"Wzmocnienia siatką (naroża okien)","unit":"szt","price":15},{"name":"Zabezpieczenie okien i drzwi","unit":"m²","price":8}],"Malowanie":[{"name":"Gruntowanie grunt wodny warstwa 1 (same ściany tynkowane )","unit":"m2","price":3},{"name":"Gruntowanie  grunt wodny warstwa 2 ( ściany i sufity )","unit":"m2","price":3},{"name":"Gruntowanie farba-gruntująca","unit":"m2","price":10},{"name":"Impregnacja drewna 3 krotne nasycenie pędzlem","unit":"m2","price":25},{"name":"Lakierowanie (farby olejne)","unit":"m2","price":15},{"name":"Malowanie artystyczne","unit":"m2","price":312},{"name":"Malowanie balustrad lub poręczy balkonowych","unit":"m2","price":75},{"name":"Malowanie drzwi","unit":"m2","price":118},{"name":"Malowanie fantazyjne","unit":"m2","price":20},{"name":"Malowanie na biało grzejników","unit":"Żebro","price":10},{"name":"Malowanie okien","unit":"m2","price":212},{"name":"Malowanie podkładowe (wraz z zaprawkami )","unit":"m2","price":10},{"name":"Malowanie rur wod - kan, lub c.o.","unit":"m2","price":15},{"name":"Malowanie sufitu dwukrotne (farba-biała)","unit":"m2","price":15},{"name":"Malowanie sufitu dwukrotne (farba-kolor)","unit":"m2","price":15},{"name":"Malowanie sufitu jednokrotne (farba-biała)","unit":"m2","price":14},{"name":"Malowanie sufitu jednokrotne (farba-kolor)","unit":"m2","price":12},{"name":"Malowanie ścian dwukrotne (farba-biała)","unit":"m2","price":25},{"name":"Malowanie ścian dwukrotne (farba-kolor)","unit":"m2","price":25},{"name":"Malowanie ścian jednokrotne (farba-biała)","unit":"m2","price":12},{"name":"Malowanie ścian jednokrotne (farba-kolor)","unit":"m2","price":14},{"name":"Opalanie starej powłoki malarskiej na powierzchniach drewnianych","unit":"m2","price":37},{"name":"Skrobanie i mycie ścian z farby klejowej (pod malowanie)","unit":"m2","price":15},{"name":"Skrobanie starych powłok malarskich","unit":"m2","price":12},{"name":"Gruntowanie  grunt wodny","unit":"m2","price":3},{"name":"Demontaż grzejnika na czas malowania (z późniejszym montażem)","unit":"szt.","price":100},{"name":"Usuwanie tapet","unit":"m2","price":10}],"Glazurnictwo":[{"name":"Demontaż kabiny prysznicowej z brodzikiem","unit":"szt.","price":200},{"name":"Demontaż wanny","unit":"szt.","price":200},{"name":"Fugowanie","unit":"m2","price":10},{"name":"fugowanie","unit":"m2","price":40},{"name":"Gruntowanie","unit":"m2","price":5},{"name":"Montaż baterii prysznicowej  podtynkowej","unit":"szt.","price":500},{"name":"Montaż baterii prysznicowej  podtynkowej (podwójnej )","unit":"szt.","price":700},{"name":"Montaż baterii umywalkowej podtynkowej","unit":"szt.","price":300},{"name":"Montaż cokołów ciętych","unit":"m2","price":50},{"name":"Montaż cokołów gotowych","unit":"m2","price":29},{"name":"Montaż drzwiczek rewizyjnych","unit":"szt.","price":77},{"name":"Montaż drzwiczek rewizyjnych","unit":"szt.","price":77},{"name":"Montaż drzwiczek rewizyjnych","unit":"szt.","price":77},{"name":"Montaż i demontaż grzejnika","unit":"szt.","price":200},{"name":"Montaż kabiny prysznicowej","unit":"szt.","price":500},{"name":"Montaż Odpływ liniowy","unit":"szt.","price":500},{"name":"Montaż półki wnękowej gotowej","unit":"szt.","price":250},{"name":"Montaż schodów z konglomeratu","unit":"m2","price":350},{"name":"Montaż wanny","unit":"szt.","price":250},{"name":"Montażu drzwi składanych (łamanych)","unit":"szt.","price":500},{"name":"Montażu lustra wraz z podłączeniem do prądu","unit":"szt.","price":200},{"name":"Montażu miski WC","unit":"szt.","price":200},{"name":"Montażu stelaża WC z podłączeniem wody i kanalizacji","unit":"szt.","price":500},{"name":"Montażu umywalki z szafką wiszącą","unit":"szt.","price":300},{"name":"Obudowa stelażu podtynkowego","unit":"szt.","price":500},{"name":"Obudowa wanny","unit":"szt.","price":500},{"name":"Półka wnękowa","unit":"m2","price":100},{"name":"Przeróbki elektryczne","unit":"szt.","price":50},{"name":"Przeróbki hydrauliczne","unit":"szt.","price":100},{"name":"Przyklejenie cokołu na stopniach","unit":"mb.","price":60},{"name":"Remont Łazienki + (biały montaż ,wieszanie akcesorji ,oświetlenia )","unit":"szt.","price":7500},{"name":"Remont Łazienki + (biały montaż ,wieszanie akcesorji ,oświetlenia )","unit":"szt.","price":7500},{"name":"Remont WC","unit":"szt.","price":3500},{"name":"Skucie starej glazury","unit":"m2","price":35},{"name":"Szlifowanie 45 st.","unit":"mb.","price":50},{"name":"Ścianka prysznicowa Walk-in","unit":"m2","price":200},{"name":"Układanie dekorów","unit":"mb.","price":40},{"name":"Układanie dekorów wzór","unit":"m2","price":200},{"name":"Układanie glazury (60x60)","unit":"m2","price":100},{"name":"Układanie glazury ściany (120 x 40)","unit":"m2","price":150},{"name":"Układanie gresu podłoga","unit":"m2","price":120},{"name":"Układanie gresu podłoga 120x20","unit":"m2","price":120},{"name":"Układanie mozaiki","unit":"m2","price":232},{"name":"Układanie płytek","unit":"m2","price":184},{"name":"Układanie płytek klinkierowych","unit":"m2","price":108},{"name":"Układanie płytek na schodach","unit":"m2","price":150},{"name":"Układanie silikonu","unit":"mb.","price":10},{"name":"Układanie terakoty","unit":"m2","price":100},{"name":"Układnie płytek na schodach + szlif 45","unit":"mb.","price":200},{"name":"Wiercenie otworów w glazurze","unit":"szt.","price":30},{"name":"Wiercenie otworów w gresie","unit":"szt.","price":50},{"name":"Wiercenie otworów w płytkach grosowych","unit":"szt.","price":50},{"name":"Wykonanie hydroizolacji","unit":"m2","price":30},{"name":"Wykonanie pasa płytek między meblami kuchennymi","unit":"m2","price":500},{"name":"Wykonanie półki, wnęk i nietypowych powierzchni z glazury","unit":"szt.","price":434},{"name":"Wylanie wylewki samopoziomującej","unit":"m2","price":60},{"name":"Wyrównanie ścian i posadzki pod nowe płytki","unit":"m2","price":44},{"name":"Wyszlifowanie krawędzi płytek na narożnikach","unit":"m2","price":147},{"name":"xcx","unit":"mb","price":300},{"name":"xxx","unit":"mb.","price":333},{"name":"Zabudowa  stelażu podtynkowego","unit":"szt.","price":500},{"name":"Zabudowa  stelażu podtynkowego (płytą OSB)","unit":"szt.","price":200},{"name":"Zabudowa wanny","unit":"szt.","price":500},{"name":"Zamocowanie narożnych listew","unit":"m2","price":54},{"name":"Zmiana wielkości otworu drzwiowego","unit":"szt.","price":200},{"name":"Wykonanie pasa płytek w kuchni","unit":"szt.","price":500},{"name":"Montażu parapetu z płytek. (3mb)","unit":"mb.","price":300},{"name":"Łazienka parter","unit":"szt.","price":7000},{"name":"Łazienka poddasze","unit":"szt.","price":12000},{"name":"Schody","unit":"szt.","price":3000}],"Karton_gips":[{"name":"Docieplanie poddasza (wełna mineralna i folia) + płyta gipsowo-kartonowa na stelażu","unit":"m2","price":188},{"name":"Montaż narożników aluminiowych","unit":"m2","price":13},{"name":"Montaż płyt gips-karton na klej","unit":"m2","price":50},{"name":"Montaż płyt gips-karton na stelażu","unit":"m2","price":119},{"name":"Montaż sztukaterii","unit":"m2","price":44},{"name":"Szpachlowanie łączeń między płytami gipsowo-kartonowymi","unit":"m2","price":24},{"name":"Szpachlowanie siatki zbrojącej na pęknięciach i zarysowaniach","unit":"m2","price":32},{"name":"Wykonanie otworu na drzwi w ściance z płyt gips-karton","unit":"szt.","price":120},{"name":"Wykonanie wnęki na oświetlenie","unit":"m2","price":100},{"name":"Zabudowy nietypowe z kształtowników metalowych i płyt, miejscowe obniżenia sufitów, półki o zarysach elementami łukowymi","unit":"m2","price":100},{"name":"Zmiana kierunku ściany z płyty gips-karton","unit":"szt.","price":62},{"name":"Aplikacja microcemetu","unit":"m2","price":60},{"name":"Szpachlowanie ścian 2 warstwy","unit":"m2","price":35},{"name":"Montaż podwieszanego sufitu z ociepleniem wełną mineralną","unit":"m2","price":150}],"Montaż_drzwi":[{"name":"Drzwi przesuwne (naścienne)","unit":"szt.","price":400},{"name":"Montaż drzwi antywłamaniowych","unit":"szt","price":585},{"name":"Montaż drzwi rewizyjnych","unit":"szt","price":52},{"name":"Montaż drzwi wewnętrznych + (montaż szyldów)","unit":"szt","price":300},{"name":"Montaż drzwi zewnętrznych (gotowy otwór)","unit":"szt","price":325},{"name":"Montaż drzwi zewnętrznych z wycięciem starej ościeżnicy","unit":"szt","price":500},{"name":"Montaż szyldów","unit":"szt","price":30},{"name":"Obróbka otworów drzwiowych","unit":"mb","price":58},{"name":"Podcinanie drzwi","unit":"szt","price":26},{"name":"Rozbiórka starych otworów drzwiowych","unit":"m2","price":71},{"name":"Wykonanie otworu na drzwi w ściance z płyt gips-karton","unit":"m2","price":89},{"name":"Wykucie otworu drzwiowego w ściance działowej","unit":"szt","price":78},{"name":"Demontaż metalowej ościeżnicy + poszerzenie/korekta otworów drzwiowych","unit":"szt.","price":100},{"name":"Wymiana drzwi wejściowych + (demontaż)+(powiekszanie otworu żelbeton)","unit":"szt","price":1000},{"name":"Poszerzenie/korekta otworów drzwiowych","unit":"szt.","price":50}],"Usługi_stolarskie":[{"name":"Położenie wykładziny dywanowej","unit":"m2","price":40},{"name":"Układanie parkietu","unit":"m2","price":50},{"name":"Położenie wykładziny PCV","unit":"m2","price":55},{"name":"Montaż paneli podłogowych","unit":"m2","price":30},{"name":"Montaż listew przypodłogowych  PCV klejonych","unit":"mb","price":20},{"name":"Montaż listew przypodłogowych MDV","unit":"mb","price":20},{"name":"Montaż paneli ściennych","unit":"m2","price":87},{"name":"Montaż podłogi deska (Finish Parkiet)","unit":"m2","price":79},{"name":"Układanie mozaiki","unit":"m2","price":65},{"name":"Montaż deski Berlineckiej","unit":"m2","price":50},{"name":"Montaż progów","unit":"szt","price":72},{"name":"Zrywanie starych wykładzin","unit":"m2","price":29},{"name":"Zrywanie parkietu starego","unit":"m2","price":50},{"name":"Montaż cokołów","unit":"m2","price":65},{"name":"Montaż listew wykończeniowych","unit":"m2","price":21},{"name":"Podcinanie drzwi","unit":"szt","price":21},{"name":"Bejcowanie","unit":"m2","price":14},{"name":"Wykonanie rusztu z listew i montaż boazerii z drewna","unit":"m2","price":58},{"name":"Szlifowanie i lakierowanie boazerii","unit":"m2","price":14},{"name":"Układnie paneli winylowych","unit":"m2","price":50}],"Podwieszane_sufity":[{"name":"Gzyms po łuku","unit":"m2","price":312},{"name":"Gzyms prosty","unit":"m2","price":187},{"name":"Montaż halogenów nawierzchniowych","unit":"m2","price":74},{"name":"Montaż halogenów wpuszczanych","unit":"m2","price":74},{"name":"Montaż lampy rastrowej - w suficie kasetonowym","unit":"m2","price":74},{"name":"Montaż taśmy LED - jednokolorowa","unit":"m2","price":32},{"name":"Montaż taśmy LED - RGB (wielokolorowa)","unit":"m2","price":44},{"name":"Podcięcie zabudowy przy suficie","unit":"m2","price":99},{"name":"Sufit podwieszany dwupoziomowy","unit":"m2","price":150},{"name":"Sufit podwieszany jednopoziomowy","unit":"m2","price":100},{"name":"Sufit podwieszany jednopoziomowy (aneks kuchenny)","unit":"m2","price":120},{"name":"Sufit podwieszany jednopoziomowy","unit":"m2","price":100},{"name":"Sufit podwieszany kasetonowy","unit":"m2","price":94},{"name":"Wpust liniowy na oświetlenie","unit":"m2","price":174},{"name":"Wpust na karnisz","unit":"mb","price":149},{"name":"Wpust punktowy na oświetlenie","unit":"szt.","price":87},{"name":"Wykończenie sufitu","unit":"m2","price":112},{"name":"Wykończenie sufitu po łuku","unit":"m2","price":274},{"name":"Wykonania zabudowy pionów grzewczych z płyt gipsowo-kartonowych","unit":"szt.","price":150}],"Montaż_okien":[{"name":"Demontaż okien","unit":"mb.","price":130},{"name":"Demontaż ościeżnic okiennych","unit":"szt.","price":156},{"name":"Montaż okien balkonowych","unit":"mb.","price":130},{"name":"Montaż okien dachowych","unit":"mb.","price":585},{"name":"Montaż okien drewnianych","unit":"mb.","price":130},{"name":"Montaż okien plastikowych","unit":"mb.","price":130},{"name":"Montaż okien wewnętrznych","unit":"mb.","price":130},{"name":"Montaż okien zespolonych","unit":"mb.","price":130},{"name":"Montaż ościeżnic okiennych","unit":"szt.","price":156},{"name":"Montaż parapetu","unit":"mb.","price":70},{"name":"Montaż świetlików","unit":"mb.","price":585},{"name":"Obróbka otworów okiennych","unit":"mb.","price":78},{"name":"Wymiana klamek i szyldów okiennych","unit":"szt.","price":52}],"Murowanie_tynkowanie":[{"name":"Skuwanie tynku","unit":"m2","price":82},{"name":"Uzupełnienie pasów tynków po wyburzonych ścianach i otworach","unit":"m2","price":57},{"name":"Tynkowanie maszynowe tynk z agregatu","unit":"m2","price":36},{"name":"Tynki akrylowe mineralne","unit":"m2","price":106},{"name":"Tynki kwarcowe „kamyczki”","unit":"m2","price":106},{"name":"Murowanie z cegły","unit":"m2","price":179},{"name":"Wykonanie schodów murowanych betonowych","unit":"m2","price":849},{"name":"Wylewki samopoziomujące","unit":"m2","price":73},{"name":"Wylewki trudne podłoża","unit":"m2","price":93},{"name":"Gładź gipsowa nakładana wałkiem","unit":"m2","price":35},{"name":"Warstwa wyrównująca pod gładzie (przy bardzo nierównych tynkach)","unit":"m2","price":20},{"name":"Wyrównywanie krzywych naroży przed gładzią","unit":"m2","price":62},{"name":"Obsadzanie narożników aluminiowych","unit":"mb.","price":15},{"name":"Obróbka otworów okiennych","unit":"m2","price":82},{"name":"Tynki ozdobne","unit":"m2","price":80},{"name":"Montaż parapetów wewnętrznych","unit":"szt.","price":318},{"name":"Docieplanie ścian wewnątrz","unit":"m2","price":158},{"name":"Wyburzanie ścian z cegły","unit":"m2","price":253},{"name":"Wyrównanie ścian tynkiem gipsowym","unit":"m2","price":30},{"name":"Naprawa rys i pęknięć","unit":"m2","price":30},{"name":"Montaż kasetonów","unit":"m2","price":126},{"name":"Dwustronne obrobienie glifów przy drzwiach","unit":"m2","price":106},{"name":"Wymurowanie stopnia","unit":"m2","price":101},{"name":"Tynkowanie ręczne ścian","unit":"m2","price":67},{"name":"Tynkowanie ręczne sufitów","unit":"m2","price":168},{"name":"Szlifowanie gładzi","unit":"m2","price":10},{"name":"Murowanie z betonu komórkowego","unit":"m2","price":50},{"name":"Montaż tragarzu w nadprożu","unit":"mb.","price":200},{"name":"Wylewanie  posadzki betonowej","unit":"m2","price":70},{"name":"Tynk dekoracyjny (efekt betonu z pacy)","unit":"mb.","price":70}],"Inne":[{"name":"Stawka dzienna","unit":"d","price":400},{"name":"Demontaż starej instalacji centralnego ogrzewania","unit":"szt","price":1000},{"name":"Wylewka wyrównawcza pod płytki (opcjonalnie)","unit":"m2","price":20},{"name":"Przeróbki punktów elktrycznych","unit":"szt","price":30},{"name":"Przeróbki punktów  hydraulicznych","unit":"szt","price":50},{"name":"Wykonanie nowej instalacji wodno  hydraulicznej","unit":"szt.","price":2000},{"name":"Demontaż i ponowny montaż grzejnika (Ciężkie grzejniki żeliwne)","unit":"szt","price":150},{"name":"Biały montaż elektryczny (gniazdka, włącznika)","unit":"szt.","price":10},{"name":"Szlifowanie zgrubne / wyrównawcze","unit":"m2.","price":12},{"name":"Przywóz materiałów  + wniesienie","unit":"szt","price":500},{"name":"Zniesienie i wywoz gruzu","unit":"m3","price":250},{"name":"Podłączenie zmywarki, zlewozmywaka, baterii oraz kuchenki gazowej","unit":"szt.","price":300},{"name":"Zalanie  otworu po starej klatce schodowej","unit":"szt.","price":1500},{"name":"Montaż 4 belek nadprożowych typu L 2 szt. o długości 360 cm oraz 2 szt. o długości 300 cm(salon )","unit":"szt.","price":2000},{"name":"Wyburzanie ścian nośnych (salon)","unit":"szt.","price":1000},{"name":"Wyburzanie ścian nośnych (pietro)","unit":"szt","price":1000},{"name":"Zamurowanie wnęki balkonowej (360 x 220 cm) i montaż nadproża   L-120x200","unit":"szt","price":1500},{"name":"Montaż wyłazu na strych o wymiarach 100 × 70 cm wraz z wycięciem otworu w stropie żelbetowym","unit":"szt","price":1000},{"name":"Uzupełnienie otworu po klatce schodowej w konstrukcji drewnianej (strych)","unit":"szt","price":1000},{"name":"Zamurowanie okien","unit":"szt","price":100},{"name":"Wyburzenie werandy","unit":"szt","price":2000},{"name":"Schody wejsciowe","unit":"szt","price":2500},{"name":"Podmurowania schodów (skosu) pustakiem","unit":"szt","price":500},{"name":"Montaż daszku nad schodami","unit":"szt","price":800}],"brukarstwo":[{"name":"Układanie kostki","unit":"m2","price":100}],"Prace_rozbiurkowe":[{"name":"Usuwanie  boazerii","unit":"m2","price":20},{"name":"Demontaż ościeżnicy zalanej betonem","unit":"szt.","price":200},{"name":"Demontaż ościeżnicy zewnętrznej lub wewnętrznej","unit":"szt.","price":100},{"name":"Usuwanie (zrywanie) wykładziny","unit":"m2","price":15},{"name":"Skuwanie starych płytek","unit":"m2","price":50}],"Dodatkowe":[{"name":"Malowanie dwukrotne salon","unit":"m2","price":15},{"name":"Malowanie dwukrotne sypialnia","unit":"m2","price":15},{"name":"Malowanie dwukrotne kuchnia","unit":"m2","price":15},{"name":"Malowanie dwukrotne pokój 1","unit":"m2","price":15},{"name":"Malowanie dwukrotne pokój 2","unit":"m2","price":15},{"name":"Malowanie płytek łazienka","unit":"m2","price":30},{"name":"Mlaowanie dwukrotne łazienka","unit":"m2","price":15}],"Elektryka":[{"name":"Awaryjne usuwanie usterki (pierwsza godz.)","unit":"godz.","price":180},{"name":"Demontaż starej instalacji","unit":"mb","price":3},{"name":"Doradztwo techniczne/wizja lokalna","unit":"usługa","price":100},{"name":"Instalacja punktu oświetleniowego LED","unit":"szt.","price":60},{"name":"Montaż czujki alarmowej","unit":"szt.","price":70},{"name":"Montaż czujnika ruchu/zmierzchu","unit":"szt.","price":50},{"name":"Montaż dzwonka elektrycznego","unit":"szt.","price":50},{"name":"Montaż gniazda antenowego/komputerowego","unit":"szt.","price":35},{"name":"Montaż gniazda hermetycznego (zewn.)","unit":"szt.","price":50},{"name":"Montaż gniazda jednofazowego (230V)","unit":"szt.","price":30},{"name":"Montaż gniazda trójfazowego (siła)","unit":"szt.","price":55},{"name":"Montaż instalacji odgromowej","unit":"mb","price":40},{"name":"Montaż kamery monitoringu (CCTV)","unit":"szt.","price":180},{"name":"Montaż oprawy oświetleniowej (halogen)","unit":"szt.","price":45},{"name":"Montaż oświetlenia ogrodowego","unit":"szt.","price":100},{"name":"Montaż przycisku dzwonka","unit":"szt.","price":30},{"name":"Montaż rozdzielnicy (do 12 modułów)","unit":"szt.","price":300},{"name":"Montaż rozdzielnicy (powyżej 24 mod.)","unit":"szt.","price":600},{"name":"Montaż różnicowoprądowego (RCD)","unit":"szt.","price":60},{"name":"Montaż skrzynki licznikowej","unit":"szt.","price":200},{"name":"Montaż ściemniacza oświetlenia","unit":"szt.","price":35},{"name":"Montaż taśmy LED z zasilaczem","unit":"mb","price":50},{"name":"Montaż wentylatora łazienkowego","unit":"szt.","price":80},{"name":"Montaż wideodomofonu","unit":"szt.","price":250},{"name":"Montaż włącznika oświetlenia","unit":"szt.","price":25},{"name":"Montaż włącznika schodowego/krzyżowego","unit":"szt.","price":40},{"name":"Montaż zabezpieczenia nadprądowego (S)","unit":"szt.","price":25},{"name":"Osadzenie puszki instalacyjnej (beton)","unit":"szt.","price":30},{"name":"Osadzenie puszki instalacyjnej (cegła)","unit":"szt.","price":20},{"name":"Podłączenie domofonu","unit":"szt.","price":150},{"name":"Podłączenie oświetlenia (żyrandole, halogeny,lampy,plafony )","unit":"szt.","price":50},{"name":"Podłączenie płyty indukcyjnej/kuchenki","unit":"szt.","price":120},{"name":"Podłączenie silnika elektrycznego","unit":"szt.","price":150},{"name":"Podłączenie transformatora oświetlenia","unit":"szt.","price":40},{"name":"Pomiar rezystancji izolacji (obwód)","unit":"szt.","price":15},{"name":"Pomiar różnicowoprądowy (RCD)","unit":"szt.","price":30},{"name":"Pomiar skuteczności zerowania (punkt)","unit":"szt.","price":10},{"name":"Prace elektryczne - godzina pracy","unit":"godz.","price":140},{"name":"Przeniesienie punktu elektrycznego","unit":"szt.","price":150},{"name":"Punkt elektryczny (płytki - bez mat.)","unit":"szt.","price":70},{"name":"Punkt elektryczny (z kuciem - bez mat.)","unit":"szt.","price":180},{"name":"Sprawdzenie instalacji (przegląd 5-letni)","unit":"lokal","price":600},{"name":"Układanie kabla (w rurce/cegle)","unit":"mb","price":4},{"name":"Układanie kabla w betonie","unit":"mb","price":7},{"name":"Układanie peszla/rury w bruździe","unit":"mb","price":5},{"name":"Wprowadzenie kabla do rozdzielnicy","unit":"szt.","price":15},{"name":"Wykonanie bruzd w betonie","unit":"mb","price":35},{"name":"Wykonanie bruzd w cegle","unit":"mb","price":15},{"name":"Wykonanie uziemienia","unit":"kpl.","price":450},{"name":"Wymiana gniazda/włącznika","unit":"szt.","price":40},{"name":"Przedłużenie przewodu","unit":"szt.","price":30},{"name":"Przeróbki elektryczne","unit":"szt.","price":1000}],"OGÓLNOBUDOWLANE":[{"name":"Przedłużenie trasu betonowego","unit":"m2.","price":300},{"name":"Murowanie z gazobetonu ściany nośne (24 cm)","unit":"m2.","price":160},{"name":"Murowanie z gazobetonu ściany działowe (12 cm)","unit":"m2.","price":90},{"name":"Wykonanie podciągu żelbetowego (robocizna + szalowanie + zbrojenie + betonowanie)","unit":"mb.","price":400},{"name":"Montaż nadproży/podciągów prefabrykowanych","unit":"mb.","price":250},{"name":"Wylanie schodów żelbetowych (proste):","unit":"szt.","price":250}],"PODŁOGI":[{"name":"Układanie paneli","unit":"m2","price":60},{"name":"Montaż listew przypodłogowych z PCV","unit":"mb","price":15}]};
const $=id=>document.getElementById(id);let chosen=null,lines=[];
const BASE_CATALOG=JSON.parse(JSON.stringify(CATALOG));
const DEFAULT_SUB='Ogólne';
let SUBCATS={};
function loadCustomCatalog(){
 try{
  SUBCATS=JSON.parse(localStorage.getItem('budwel_subcategories')||'{}');
  const full=localStorage.getItem('budwel_catalog_full');
  if(full){const saved=JSON.parse(full);Object.keys(CATALOG).forEach(k=>delete CATALOG[k]);Object.entries(saved).forEach(([cat,items])=>{CATALOG[cat]=Array.isArray(items)?items:[];});}
  else {const saved=JSON.parse(localStorage.getItem('budwel_custom_catalog')||'{}');Object.entries(saved).forEach(([cat,items])=>{if(!CATALOG[cat])CATALOG[cat]=[];if(Array.isArray(items))CATALOG[cat].push(...items);});}
 }catch(e){console.warn('Nie udało się odczytać cennika',e);}
 Object.entries(CATALOG).forEach(([cat,items])=>items.forEach(x=>{if(!x.subcategory)x.subcategory=DEFAULT_SUB;}));
}
function saveCustomCatalog(){
 localStorage.setItem('budwel_catalog_full',JSON.stringify(CATALOG));
 localStorage.setItem('budwel_subcategories',JSON.stringify(SUBCATS));
}
function refreshCategories(selectName){
 const old=selectName||$('category').value;const names=Object.keys(CATALOG);
 $('category').innerHTML=names.map(k=>`<option value="${esc(k)}">${esc(k.replaceAll('_',' '))}</option>`).join('');
 if(names.includes(old))$('category').value=old;
 refreshSubcategories();
}
function refreshSubcategories(selectName){
 const cat=$('category').value, old=selectName||$('subcategory').value;
 const names=[...new Set([...(SUBCATS[cat]||[]),...((CATALOG[cat]||[]).map(x=>x.subcategory||DEFAULT_SUB))])];
 if(!names.length)names.push(DEFAULT_SUB);
 $('subcategory').innerHTML='<option value="">Wszystkie podkategorie</option>'+names.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('');
 if(names.includes(old))$('subcategory').value=old;
}
const money=n=>(Number(n)||0).toLocaleString('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:2})+' zł';
function init(){loadCustomCatalog();loadContractors();refreshCategories();$('date').value=new Date().toISOString().slice(0,10);renderResults();renderLines();renderCatalogTree();refreshSettingsCatalogSelectors();}
$('category').onchange=()=>{refreshSubcategories();renderResults();};
$('subcategory').onchange=()=>renderResults();
$('createCategory').onclick=()=>{
 const name=$('newCategory').value.trim();
 if(!name){alert('Wpisz nazwę nowej kategorii.');return;}
 if(Object.keys(CATALOG).some(x=>x.toLowerCase()===name.toLowerCase())){alert('Taka kategoria już istnieje — wybierz ją z listy.');return;}
 CATALOG[name]=[];SUBCATS[name]=[];saveCustomCatalog();refreshCategories(name);$('newCategory').value='';renderResults();renderCatalogTree();refreshSettingsCatalogSelectors();$('settingsCategorySelect').value=name;refreshSettingsCatalogSelectors();$('status').textContent='Dodano kategorię: '+name;
};
$('createSubcategory').onclick=()=>{
 const cat=$('settingsCategorySelect')?.value||$('category').value,name=$('newSubcategory').value.trim();
 if(!cat){alert('Najpierw wybierz kategorię.');return;}
 if(!name){alert('Wpisz nazwę podkategorii.');return;}
 SUBCATS[cat]=SUBCATS[cat]||[];
 if(SUBCATS[cat].some(x=>x.toLowerCase()===name.toLowerCase()) || (CATALOG[cat]||[]).some(x=>(x.subcategory||DEFAULT_SUB).toLowerCase()===name.toLowerCase())){alert('Taka podkategoria już istnieje.');return;}
 SUBCATS[cat].push(name);saveCustomCatalog();refreshSubcategories(name);$('newSubcategory').value='';renderResults();renderCatalogTree();refreshSettingsCatalogSelectors();$('settingsCategorySelect').value=cat;refreshSettingsCatalogSelectors();$('settingsSubcategorySelect').value=name;$('status').textContent='Dodano podkategorię „'+name+'” w kategorii '+cat+'.';
};
$('createService').onclick=()=>{
 const category=$('settingsCategorySelect')?.value||$('category').value,subcategory=$('settingsSubcategorySelect')?.value||$('subcategory').value||DEFAULT_SUB,name=$('newService').value.trim(),unit=$('newUnit').value.trim(),price=Number($('newPrice').value);
 if(!category||!name||!unit||$('newPrice').value===''||!Number.isFinite(price)||price<0){alert('Uzupełnij nazwę usługi, jednostkę i prawidłową cenę.');return;}
 if((CATALOG[category]||[]).some(x=>x.name.toLowerCase()===name.toLowerCase()&&(x.subcategory||DEFAULT_SUB)===subcategory)){alert('Taka usługa już istnieje w tej podkategorii.');return;}
 CATALOG[category].push({name,unit,price,subcategory});saveCustomCatalog();$('newService').value='';$('newUnit').value='';$('newPrice').value='';$('search').value='';renderResults();renderCatalogTree();refreshSettingsCatalogSelectors();$('settingsCategorySelect').value=category;refreshSettingsCatalogSelectors();$('settingsSubcategorySelect').value=subcategory;$('status').textContent='Dodano usługę do '+category+' → '+subcategory+'.';
};


let contractors=[];
let editingContractorId=null;
function loadContractors(){
 try{contractors=JSON.parse(localStorage.getItem('budwel_contractors')||'[]');if(!Array.isArray(contractors))contractors=[];}catch(e){contractors=[];}
 refreshContractorSelect();renderContractorList();
}
function saveContractors(){localStorage.setItem('budwel_contractors',JSON.stringify(contractors));refreshContractorSelect();renderContractorList();}
function refreshContractorSelect(){
 const sel=$('contractorSelect');if(!sel)return;
 const selected=sel.value;
 sel.innerHTML='<option value="">— wybierz kontrahenta lub wpisz dane ręcznie —</option>'+contractors.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
 if(contractors.some(c=>c.id===selected))sel.value=selected;
}
function renderContractorList(){
 const root=$('contractorList');if(!root)return;
 root.innerHTML=contractors.length?contractors.map(c=>`<div class="contractor-row"><div><b>${esc(c.name)}</b><small>${esc(c.phone||'Brak telefonu')} · ${esc(c.email||'Brak e-maila')}<br>${esc(c.address||'Brak adresu')}<br>Odległość: ${Number(c.distance)||0} km</small></div><div class="contractor-actions"><button class="secondary" type="button" data-edit-con="${esc(c.id)}">Edytuj</button><button class="danger" type="button" data-del-con="${esc(c.id)}">Usuń</button></div></div>`).join(''):'<p class="muted">Baza kontrahentów jest pusta.</p>';
 root.querySelectorAll('[data-edit-con]').forEach(btn=>btn.onclick=()=>{const c=contractors.find(x=>x.id===btn.dataset.editCon);if(!c)return;editingContractorId=c.id;$('conName').value=c.name;$('conPhone').value=c.phone||'';$('conEmail').value=c.email||'';$('conAddress').value=c.address||'';$('conDistance').value=c.distance??'';$('saveContractor').textContent='Zapisz zmiany';});
 root.querySelectorAll('[data-del-con]').forEach(btn=>btn.onclick=()=>{if(!confirm('Usunąć tego kontrahenta z bazy?'))return;contractors=contractors.filter(x=>x.id!==btn.dataset.delCon);saveContractors();if($('contractorSelect').value===btn.dataset.delCon)$('contractorSelect').value='';});
}
function clearContractorForm(){editingContractorId=null;['conName','conPhone','conEmail','conAddress','conDistance'].forEach(id=>$(id).value='');$('saveContractor').textContent='+ Zapisz kontrahenta';}
$('saveContractor').onclick=()=>{
 const name=$('conName').value.trim();if(!name){alert('Wpisz nazwę lub imię i nazwisko kontrahenta.');return;}
 const item={id:editingContractorId||('con-'+Date.now()),name,phone:$('conPhone').value.trim(),email:$('conEmail').value.trim(),address:$('conAddress').value.trim(),distance:Number($('conDistance').value)||0};
 const index=contractors.findIndex(c=>c.id===item.id);if(index>=0)contractors[index]=item;else contractors.push(item);
 saveContractors();clearContractorForm();$('status').textContent='Kontrahent zapisany w bazie.';
};
$('clearContractorForm').onclick=clearContractorForm;
$('contractorSelect').onchange=()=>{
 const c=contractors.find(x=>x.id===$('contractorSelect').value);if(!c)return;
 $('client').value=c.name;$('clientPhone').value=c.phone||'';$('clientEmail').value=c.email||'';$('clientAddress').value=c.address||'';$('jobDistance').value=Number(c.distance)||0;calcCosts();
};

function renderCatalogTree(){
 const root=$('catalogTree'); if(!root)return;
 const select=$('catalogCategorySelect');
 const categories=Object.keys(CATALOG).sort((a,b)=>a.localeCompare(b,'pl'));
 if(select){const previous=select.value;select.innerHTML=categories.map(c=>`<option value="${esc(c)}">${esc(c.replaceAll('_',' '))}</option>`).join('');if(categories.includes(previous))select.value=previous;}
 const cat=select?.value||categories[0];
 if(!cat){root.innerHTML='<p class="muted">Brak kategorii w cenniku.</p>';return;}
 const items=CATALOG[cat]||[];
 const subs=[...new Set([...(SUBCATS[cat]||[]),...items.map(x=>x.subcategory||DEFAULT_SUB)])].sort((a,b)=>a.localeCompare(b,'pl'));
 root.innerHTML=`<details class="tree-category" open><summary>▣ ${esc(cat.replaceAll('_',' '))}<small>${items.length} usług</small></summary>
 ${subs.map(sub=>{const rows=items.map((x,index)=>({x,index})).filter(o=>(o.x.subcategory||DEFAULT_SUB)===sub);
 return `<details class="tree-subcategory" open><summary>↳ ${esc(sub)}<small>${rows.length} usług</small></summary>
 <div class="catalog-price-list">${rows.map(({x,index})=>`<div class="catalog-price-row"><div><b>${esc(x.name)}</b><small>${esc(x.unit)}</small></div><label class="price-edit"><span>Cena zł</span><input type="number" min="0" step="0.01" value="${Number(x.price)||0}" data-price-index="${index}" aria-label="Cena ${esc(x.name)}"></label></div>`).join('')||'<div class="tree-empty">Brak usług</div>'}</div></details>`;
 }).join('')}</details>`;
 root.querySelectorAll('[data-price-index]').forEach(input=>input.addEventListener('change',()=>{
  const i=Number(input.dataset.priceIndex),value=Number(input.value);
  if(!Number.isFinite(value)||value<0){alert('Wpisz prawidłową cenę.');input.value=Number(CATALOG[cat][i]?.price)||0;return;}
  CATALOG[cat][i].price=value;saveCustomCatalog();renderResults();$('status').textContent='Zapisano nową cenę usługi w bazie cennika.';
 }));
}
$('catalogCategorySelect')?.addEventListener('change',renderCatalogTree);

function refreshSettingsCatalogSelectors(){
 const catSel=$('settingsCategorySelect'),subSel=$('settingsSubcategorySelect');if(!catSel||!subSel)return;
 const categories=Object.keys(CATALOG).sort((a,b)=>a.localeCompare(b,'pl'));const current=catSel.value||$('category').value;
 catSel.innerHTML=categories.map(c=>`<option value="${esc(c)}">${esc(c.replaceAll('_',' '))}</option>`).join('');
 if(categories.includes(current))catSel.value=current;
 const cat=catSel.value||categories[0];const subs=[...new Set([...(SUBCATS[cat]||[]),...(CATALOG[cat]||[]).map(x=>x.subcategory||DEFAULT_SUB)])].sort((a,b)=>a.localeCompare(b,'pl'));
 const prev=subSel.value;subSel.innerHTML=subs.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');if(subs.includes(prev))subSel.value=prev;
 $('category').value=cat;refreshSubcategories(subSel.value);$('subcategory').value=subSel.value;
}
$('settingsCategorySelect')?.addEventListener('change',()=>{refreshSettingsCatalogSelectors();$('category').value=$('settingsCategorySelect').value;renderResults();});
$('settingsSubcategorySelect')?.addEventListener('change',()=>{$('category').value=$('settingsCategorySelect').value;$('subcategory').value=$('settingsSubcategorySelect').value;renderResults();});


function switchTab(tab){
 const settings=tab==='settings', costs=tab==='costs', calendar=tab==='calendar', preview=tab==='preview', quote=!settings&&!costs&&!calendar&&!preview;
 $('quoteView').hidden=!quote;
 $('previewView').hidden=!preview;
 $('costsView').hidden=!costs;
 $('settingsView').hidden=!settings;
 $('calendarView').hidden=!calendar;
 $('tabQuote').classList.toggle('active',quote||preview);
 $('tabCosts').classList.toggle('active',costs);
 $('tabCalendar').classList.toggle('active',calendar);
 $('tabSettings').classList.toggle('active',settings);
 if(settings){renderCatalogTree();refreshCategories($('category').value);refreshSettingsCatalogSelectors();}
 if(costs){renderFixedCosts();calcCosts();}
 if(calendar){renderCalendar();renderAppointmentList();}
}
$('tabQuote').onclick=()=>switchTab('quote');
$('tabCosts').onclick=()=>switchTab('costs');
$('tabCalendar').onclick=()=>switchTab('calendar');
$('tabSettings').onclick=()=>switchTab('settings');


// Terminarz: osobna baza zleceń przechowywana lokalnie w przeglądarce.
let appointments=[];let editingAppointmentId=null;let calendarCursor=new Date();calendarCursor.setDate(1);
try{appointments=JSON.parse(localStorage.getItem('budwel_appointments')||'[]');if(!Array.isArray(appointments))appointments=[];}catch(e){appointments=[];}
const apDate=(d)=>{const x=new Date(d+'T12:00:00');return Number.isNaN(x.getTime())?'':x.toLocaleDateString('pl-PL');};
function saveAppointments(){localStorage.setItem('budwel_appointments',JSON.stringify(appointments));renderCalendar();renderAppointmentList();}
function appointmentFormClear(){editingAppointmentId=null;['apTitle','apPlace','apStart','apEnd','apQuote','apNotes'].forEach(id=>$(id).value='');$('apStatus').value='Zaplanowane';$('appointmentFormTitle').textContent='Dodaj zlecenie do terminarza';$('saveAppointment').textContent='Zapisz zlecenie';$('appointmentStatus').textContent='';}
function appointmentFormLoad(a){editingAppointmentId=a.id;$('apTitle').value=a.title||'';$('apPlace').value=a.place||'';$('apStart').value=a.start||'';$('apEnd').value=a.end||'';$('apStatus').value=a.status||'Zaplanowane';$('apQuote').value=a.quote||'';$('apNotes').value=a.notes||'';$('appointmentFormTitle').textContent='Edytuj zlecenie';$('saveAppointment').textContent='Zapisz zmiany';$('appointmentStatus').textContent='';$('calendarView').scrollIntoView({behavior:'smooth',block:'start'});}
function renderCalendar(){
 const host=$('calendarGrid');if(!host)return;
 const y=calendarCursor.getFullYear(),m=calendarCursor.getMonth();
 $('calendarMonth').textContent=new Intl.DateTimeFormat('pl-PL',{month:'long',year:'numeric'}).format(calendarCursor);
 const weekdays=['Pon','Wt','Śr','Czw','Pt','Sob','Niedz'];
 let html=weekdays.map(x=>`<div class="calendar-weekday">${x}</div>`).join('');
 const first=new Date(y,m,1),offset=(first.getDay()+6)%7,start=new Date(y,m,1-offset);
 const today=new Date();today.setHours(0,0,0,0);
 for(let i=0;i<42;i++){
  const d=new Date(start);d.setDate(start.getDate()+i);const iso=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const ev=appointments.filter(a=>a.start&&a.end&&a.start<=iso&&a.end>=iso).sort((a,b)=>(a.title||'').localeCompare(b.title||'','pl'));
  const cls=[d.getMonth()!==m?'outside':'',d.toDateString()===today.toDateString()?'today':''].filter(Boolean).join(' ');
  html+=`<div class="calendar-day ${cls}"><div class="calendar-day-number">${d.getDate()}</div>${ev.slice(0,3).map(a=>`<button type="button" class="calendar-event ${a.status==='W trakcie'?'status-w-trakcie':a.status==='Zakończone'?'status-zakończone':''}" data-ap-edit="${esc(a.id)}" title="${esc(a.title)} · ${esc(a.status||'Zaplanowane')}">${esc(a.title||'Zlecenie')}</button>`).join('')}${ev.length>3?`<small>+${ev.length-3} więcej</small>`:''}</div>`;
 }
 host.innerHTML=html;
 host.querySelectorAll('[data-ap-edit]').forEach(b=>b.onclick=()=>{const a=appointments.find(x=>x.id===b.dataset.apEdit);if(a)appointmentFormLoad(a);});
}
function renderAppointmentList(){const host=$('calendarList');if(!host)return;const y=calendarCursor.getFullYear(),m=calendarCursor.getMonth();const list=appointments.filter(a=>{if(!a.start)return false;const d=new Date(a.start+'T12:00:00');return d.getFullYear()===y&&d.getMonth()===m;}).sort((a,b)=>a.start.localeCompare(b.start));
 host.innerHTML=list.length?list.map(a=>`<div class="calendar-list-row"><div><b>${esc(a.title||'Zlecenie')}</b><small>${apDate(a.start)} – ${apDate(a.end)} · ${esc(a.place||'Brak adresu')}<br>Status: ${esc(a.status||'Zaplanowane')}${a.quote?' · Wycena: '+esc(a.quote):''}</small></div><div class="calendar-list-actions"><button type="button" class="secondary" data-ap-edit="${esc(a.id)}">Edytuj</button><button type="button" class="danger" data-ap-delete="${esc(a.id)}">Usuń</button></div></div>`).join(''):'<p class="muted">Brak zleceń w tym miesiącu.</p>';
 host.querySelectorAll('[data-ap-edit]').forEach(b=>b.onclick=()=>{const a=appointments.find(x=>x.id===b.dataset.apEdit);if(a)appointmentFormLoad(a);});
 host.querySelectorAll('[data-ap-delete]').forEach(b=>b.onclick=()=>{if(!confirm('Usunąć to zlecenie z terminarza?'))return;appointments=appointments.filter(x=>x.id!==b.dataset.apDelete);if(editingAppointmentId===b.dataset.apDelete)appointmentFormClear();saveAppointments();});
}
$('saveAppointment').onclick=()=>{const title=$('apTitle').value.trim(),start=$('apStart').value,end=$('apEnd').value;if(!title||!start||!end){alert('Wpisz nazwę zlecenia oraz datę rozpoczęcia i zakończenia.');return;}if(end<start){alert('Data zakończenia nie może być wcześniejsza niż data rozpoczęcia.');return;}const item={id:editingAppointmentId||('ap-'+Date.now()),title,place:$('apPlace').value.trim(),start,end,status:$('apStatus').value,quote:$('apQuote').value.trim(),notes:$('apNotes').value.trim()};const i=appointments.findIndex(x=>x.id===item.id);if(i>=0)appointments[i]=item;else appointments.push(item);calendarCursor=new Date(start+'T12:00:00');calendarCursor.setDate(1);saveAppointments();appointmentFormClear();$('appointmentStatus').textContent='Zlecenie zapisane w terminarzu.';};
$('cancelAppointment').onclick=appointmentFormClear;
$('newAppointment').onclick=()=>{appointmentFormClear();const d=new Date();const iso=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');$('apStart').value=iso;$('apEnd').value=iso;$('apTitle').focus();};
$('calendarPrev').onclick=()=>{calendarCursor.setMonth(calendarCursor.getMonth()-1);renderCalendar();renderAppointmentList();};
$('calendarNext').onclick=()=>{calendarCursor.setMonth(calendarCursor.getMonth()+1);renderCalendar();renderAppointmentList();};
$('calendarToday').onclick=()=>{calendarCursor=new Date();calendarCursor.setDate(1);renderCalendar();renderAppointmentList();};

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderResults(){
 let cat=$('category').value||Object.keys(CATALOG)[0],sub=$('subcategory').value,q=$('search').value.toLowerCase().trim();
 let all=Object.entries(CATALOG).flatMap(([category,items])=>items.filter(x=>(!q||x.name.toLowerCase().includes(q))&&(!sub||category!==cat||(x.subcategory||DEFAULT_SUB)===sub)).map(x=>({...x,category})));
 if(!q)all=(CATALOG[cat]||[]).filter(x=>!sub||(x.subcategory||DEFAULT_SUB)===sub).map(x=>({...x,category:cat}));
 $('results').innerHTML=all.slice(0,150).map((x,i)=>`<div class="result" data-i="${i}"><div><b>${esc(x.name)}</b><small>${esc(x.category.replaceAll('_',' '))} → ${esc(x.subcategory||DEFAULT_SUB)} · ${esc(x.unit)}</small></div><strong>${money(x.price)}</strong></div>`).join('')||'<div class="result muted">Brak usług w tej podkategorii.</div>';
 [...$('results').querySelectorAll('.result[data-i]')].forEach((el,i)=>el.onclick=()=>{$('results').querySelectorAll('.result.selected').forEach(row=>row.classList.remove('selected'));el.classList.add('selected');chosen=all[i];$('selected').textContent=`Wybrano: ${chosen.name} · ${chosen.unit} · ${money(chosen.price)}`;$('add').disabled=false;});
}
$('addManual').onclick=()=>{const name=$('manualName').value.trim(),unit=$('manualUnit').value.trim(),qty=Number($('manualQty').value),priceRaw=$('manualPrice').value,price=Number(priceRaw);if(!name||!unit||!Number.isFinite(qty)||qty<=0||priceRaw===''||!Number.isFinite(price)||price<0){alert('Uzupełnij nazwę, jednostkę, ilość i prawidłową cenę.');return;}lines.push({id:Date.now()+Math.random(),category:'Pozycje własne',name,unit,qty,price});$('manualName').value='';$('manualUnit').value='';$('manualQty').value='1';$('manualPrice').value='';renderLines();$('status').textContent='Dodano własną pozycję do wyceny.';};
function addLine(){if(!chosen)return;let qty=Number($('qty').value);if(!(qty>0)){alert('Wpisz ilość większą od zera.');return;}lines.push({id:Date.now()+Math.random(),category:chosen.category,name:chosen.name,unit:chosen.unit,qty,price:Number(chosen.price)});renderLines();}
function totals(){
 let sub=lines.reduce((s,x)=>s+x.qty*x.price,0),d=Math.min(100,Math.max(0,Number($('discount').value)||0)),dv=sub*d/100,total=sub-dv,adv=Math.max(0,Number($('advance').value)||0);
 $('subtotal').textContent=money(sub);$('discountValue').textContent=money(dv);$('total').textContent=money(total);$('advanceValue').textContent=money(adv);$('remaining').textContent=money(total-adv);$('total').dataset.value=String(total);
 $('pSubtotal').textContent=money(sub);$('pDiscount').textContent=money(dv);$('pTotal').textContent=money(total);$('pAdvance').textContent=money(adv);$('pRemaining').textContent=money(total-adv);
 $('printLines').innerHTML=lines.map(x=>`<tr><td>${esc(x.name)}</td><td class="p-value" style="text-align:right">${money(x.qty*x.price)}</td></tr>`).join('')||'<tr><td colspan="2">Nie dodano pozycji do wyceny.</td></tr>';
 $('previewSubtotal').textContent=money(sub);$('previewDiscount').textContent=money(dv);$('previewTotal').textContent=money(total);$('previewAdvance').textContent=money(adv);$('previewRemaining').textContent=money(total-adv);
 $('previewLines').innerHTML=lines.map(x=>`<tr><td>${esc(x.name)}</td><td class="p-value" style="text-align:right">${money(x.qty*x.price)}</td></tr>`).join('')||'<tr><td colspan="2">Nie dodano pozycji do wyceny.</td></tr>';
 $('pNotes').textContent='';$('previewNotes').textContent='';$('printFooter').textContent='';
 if(typeof calcCosts==='function')calcCosts();
}
function renderLines(){$('lines').innerHTML=lines.length?lines.map((x,i)=>`<tr><td><b>${esc(x.name)}</b><div class="muted">${esc(x.category.replaceAll('_',' '))}</div></td><td>${esc(x.unit)}</td><td><input aria-label="Ilość" type="number" min="0" step=".01" value="${x.qty}" data-i="${i}" data-k="qty"></td><td><input aria-label="Cena" type="number" min="0" step=".01" value="${x.price}" data-i="${i}" data-k="price"></td><td class="num"><b>${money(x.qty*x.price)}</b></td><td class="remove no-print"><button class="danger" data-del="${i}">Usuń</button></td></tr>`).join(''):'<tr><td colspan="6" class="muted">Nie dodano jeszcze żadnych usług.</td></tr>';document.querySelectorAll('[data-k]').forEach(el=>el.onchange=()=>{let i=+el.dataset.i,k=el.dataset.k;lines[i][k]=Math.max(0,Number(el.value)||0);renderLines();});document.querySelectorAll('[data-del]').forEach(el=>el.onclick=()=>{lines.splice(+el.dataset.del,1);renderLines();});totals();}
let fixedCosts=[];
try{fixedCosts=JSON.parse(localStorage.getItem('budwel_fixed_costs')||'[]');if(!Array.isArray(fixedCosts))fixedCosts=[];}catch(e){fixedCosts=[];}
function saveFixedCosts(){localStorage.setItem('budwel_fixed_costs',JSON.stringify(fixedCosts));}
function renderFixedCosts(){
 const host=$('fixedCostRows');
 host.innerHTML=fixedCosts.length?fixedCosts.map((x,i)=>`<div class="contractor-row"><div style="display:grid;grid-template-columns:minmax(130px,1fr) minmax(110px,160px);gap:8px;width:100%;align-items:center"><input aria-label="Nazwa kosztu stałego" placeholder="np. ZUS, księgowa" value="${esc(x.name||'')}" data-fixed-name="${i}"><input aria-label="Kwota miesięczna" type="number" min="0" step="0.01" placeholder="Kwota zł/miesiąc" value="${Number(x.amount)||0}" data-fixed-amount="${i}"></div><div class="contractor-actions"><button type="button" class="danger" data-fixed-del="${i}">Usuń</button></div></div>`).join(''):'<div class="muted">Nie dodano jeszcze kosztów stałych. Dodaj np. ZUS i księgową.</div>';
 host.querySelectorAll('[data-fixed-name]').forEach(el=>el.oninput=()=>{fixedCosts[+el.dataset.fixedName].name=el.value;saveFixedCosts();});
 host.querySelectorAll('[data-fixed-amount]').forEach(el=>el.oninput=()=>{fixedCosts[+el.dataset.fixedAmount].amount=Math.max(0,Number(el.value)||0);saveFixedCosts();calcCosts();});
 host.querySelectorAll('[data-fixed-del]').forEach(el=>el.onclick=()=>{fixedCosts.splice(+el.dataset.fixedDel,1);saveFixedCosts();renderFixedCosts();calcCosts();});
 const total=fixedCosts.reduce((sum,x)=>sum+Math.max(0,Number(x.amount)||0),0);$('monthlyFixed').value=total.toFixed(2);calcCosts();
}
$('addFixedCost').onclick=()=>{fixedCosts.push({name:'',amount:0});saveFixedCosts();renderFixedCosts();const fields=$('fixedCostRows').querySelectorAll('[data-fixed-name]');if(fields.length)fields[fields.length-1].focus();};
function calcCosts(){
 const days=Math.max(0,Number($('jobDays').value)||0),monthDays=Math.max(1,Number($('workDaysMonth').value)||20);
 const fixed=Math.max(0,Number($('monthlyFixed').value)||0)*days/monthDays;
 const distance=Math.max(0,Number($('jobDistance').value)||0),km=distance*2*days;
 const consumption=Math.max(0,Number($('fuelConsumption').value)||0),fuelPrice=Math.max(0,Number($('fuelPrice').value)||0);
 const fuel=km/100*consumption*fuelPrice,other=Math.max(0,Number($('otherCostAmount').value)||0),cost=fixed+fuel+other;
 const revenue=Math.max(0,Number($('total').dataset.value||0));
 $('fixedAllocated').value=money(fixed);$('totalKm').value=km.toLocaleString('pl-PL',{maximumFractionDigits:1})+' km';$('fuelCost').value=money(fuel);
 $('costFixedOut').textContent=money(fixed);$('costFuelOut').textContent=money(fuel);$('costOtherOut').textContent=money(other);$('costTotalOut').textContent=money(cost);$('profitOut').textContent=money(revenue-cost);
}
['jobDays','workDaysMonth','fuelConsumption','fuelPrice','jobDistance','otherCostAmount'].forEach(id=>$(id).addEventListener('input',calcCosts));
function getState(){return {fixedCosts:JSON.parse(JSON.stringify(fixedCosts)),contractorId:$('contractorSelect').value,client:$('client').value,place:$('place').value,clientPhone:$('clientPhone').value,clientEmail:$('clientEmail').value,clientAddress:$('clientAddress').value,number:$('number').value,date:$('date').value,discount:$('discount').value,advance:$('advance').value,notes:$('notes').value,jobDays:$('jobDays').value,workDaysMonth:$('workDaysMonth').value,monthlyFixed:$('monthlyFixed').value,vehicleName:$('vehicleName').value,fuelConsumption:$('fuelConsumption').value,fuelPrice:$('fuelPrice').value,jobDistance:$('jobDistance').value,otherCostName:$('otherCostName').value,otherCostAmount:$('otherCostAmount').value,lines};}
function setState(s){if(Array.isArray(s.fixedCosts)){fixedCosts=s.fixedCosts;saveFixedCosts();renderFixedCosts();}['client','place','clientPhone','clientEmail','clientAddress','number','date','discount','advance','notes'].forEach(k=>$(k).value=s[k]??'');$('contractorSelect').value=s.contractorId||'';['jobDays','workDaysMonth','monthlyFixed','vehicleName','fuelConsumption','fuelPrice','jobDistance','otherCostName','otherCostAmount'].forEach(k=>$(k).value=s[k]??({jobDays:1,workDaysMonth:20,fuelConsumption:8,fuelPrice:6.5,otherCostAmount:0}[k]??''));lines=Array.isArray(s.lines)?s.lines:[];renderLines();calcCosts();}
$('category').onchange=renderResults;$('search').oninput=renderResults;$('add').onclick=addLine;$('discount').oninput=totals;$('advance').oninput=totals;$('clear').onclick=()=>{if(confirm('Usunąć wszystkie pozycje?')){lines=[];renderLines();}};
$('save').onclick=()=>{let s=getState(),key=s.number||'Ostatnia wycena';let all=JSON.parse(localStorage.getItem('budwel_quotes')||'{}');all[key]=s;localStorage.setItem('budwel_quotes',JSON.stringify(all));$('status').textContent='Wycena zapisana na tym urządzeniu.';};
$('load').onclick=()=>{let all=JSON.parse(localStorage.getItem('budwel_quotes')||'{}'),keys=Object.keys(all);if(!keys.length){alert('Brak zapisanych wycen.');return;}let key=prompt('Wpisz numer wyceny do wczytania:\n'+keys.join('\n'),keys[keys.length-1]);if(key&&all[key])setState(all[key]);};
$('export').onclick=()=>{
 try{
  const storage={};
  for(let i=0;i<localStorage.length;i++){
   const key=localStorage.key(i);
   if(key && key.startsWith('budwel_')) storage[key]=localStorage.getItem(key);
  }
  // Utrwal aktualne dane terminarza i pozostałe dane robocze w kopii.
  storage.budwel_appointments=JSON.stringify(appointments);
  storage.budwel_contractors=JSON.stringify(contractors);
  storage.budwel_fixed_costs=JSON.stringify(fixedCosts);
  storage.budwel_quotes=localStorage.getItem('budwel_quotes')||'{}';
  const backup={format:'BUDWEL-BACKUP-2',app:'BUD-WEL',createdAt:new Date().toISOString(),storage,current:getState(),appointments};
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json;charset=utf-8'});
  download(blob,'BUD-WEL-kopia-zapasowa-'+new Date().toISOString().slice(0,10)+'.json');
  $('status').textContent='Kopia zapasowa została przygotowana (w tym terminarz). Sprawdź folder Pobrane lub aplikację Pliki.';
 }catch(err){alert('Nie udało się utworzyć kopii: '+err.message);}
};
function download(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name;a.style.display='none';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1500);
}
function quoteFileBaseName(state){
 const raw=(state.number||state.client||'Wycena BUD-WEL').trim();
 return raw.replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,' ').slice(0,80)||'Wycena BUD-WEL';
}
async function saveQuoteAsFile(){
 try{
  const state=getState();
  if(!state.lines.length && !state.client && !state.number){
   if(!confirm('Wycena jest pusta. Czy mimo to zapisać plik?'))return;
  }
  const name=quoteFileBaseName(state);
  const payload={format:'BUDWEL-QUOTE-FILE-1',app:'BUD-WEL',createdAt:new Date().toISOString(),name,state};
  const json=JSON.stringify(payload,null,2);
  const fileName=name+'.json';
  const blob=new Blob([json],{type:'application/json;charset=utf-8'});
  // W przeglądarkach obsługujących systemowy picker (np. Chrome/Edge) otwórz okno wyboru folderu.
  if(typeof window.showSaveFilePicker==='function'){
   try{
    const handle=await window.showSaveFilePicker({suggestedName:fileName,types:[{description:'Wycena BUD-WEL',accept:{'application/json':['.json']}}]});
    const writable=await handle.createWritable();await writable.write(blob);await writable.close();
    $('status').textContent='Wycena została zapisana w wybranym miejscu.';
    return;
   }catch(err){if(err&&err.name==='AbortError')return;throw err;}
  }
  // Na iPadzie udostępnij plik do systemowej karty udostępniania, gdzie można wybrać „Zapisz w Plikach”.
  const file=new File([blob],fileName,{type:'application/json'});
  if(navigator.canShare && navigator.share && navigator.canShare({files:[file]})){
   try{await navigator.share({title:'Wycena BUD-WEL',files:[file]});$('status').textContent='Plik wyceny został przekazany do udostępnienia. Wybierz „Zapisz w Plikach”.';return;}
   catch(err){if(err&&err.name==='AbortError')return;}
  }
  // Safari na Macu: zwykłe pobranie pliku. Miejsce ustala Safari (np. Pobrane lub „Zapytaj o każde pobranie”).
  const chosen=prompt('Nazwa zapisywanego pliku:',name);
  if(chosen===null)return;
  const clean=chosen.trim().replace(/[\\/:*?"<>|]+/g,'-').slice(0,80)||name;
  download(blob,clean.toLowerCase().endsWith('.json')?clean:clean+'.json');
  $('status').textContent='Plik wyceny został pobrany. Sprawdź folder Pobrane.';
 }catch(err){alert('Nie udało się zapisać wyceny: '+(err.message||err));}
}
$('saveQuoteFile').onclick=saveQuoteAsFile;
$('openQuoteFile').onclick=()=>$('quoteFileInput').click();
$('quoteFileInput').onchange=async e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 try{
  const obj=JSON.parse(await file.text());
  if(obj.format!=='BUDWEL-QUOTE-FILE-1'||!obj.state||!Array.isArray(obj.state.lines))throw new Error('Wybrany plik nie jest plikiem wyceny BUD-WEL.');
  if(!confirm('Otworzyć wycenę „'+(obj.name||file.name)+'”? Aktualnie otwarta wycena zostanie zastąpiona.'))return;
  setState(obj.state);
  $('status').textContent='Wczytano wycenę z pliku: '+file.name;
  switchTab('quote');
 }catch(err){alert('Nie udało się otworzyć wyceny: '+(err.message||err));}
 finally{e.target.value='';}
};
$('importBtn').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 try{
  const obj=JSON.parse(await file.text());
  if(obj.format==='BUDWEL-BACKUP-2' && obj.storage && typeof obj.storage==='object'){
   if(!confirm('Przywrócić kopię z '+(obj.createdAt||'nieznanej daty')+'? Aktualne wyceny, terminarz, kontrahenci, koszty, cennik i ustawienia zostaną zastąpione danymi z kopii.'))return;
   Object.keys(localStorage).filter(k=>k.startsWith('budwel_')).forEach(k=>localStorage.removeItem(k));
   Object.entries(obj.storage).forEach(([k,v])=>{if(k.startsWith('budwel_')&&typeof v==='string')localStorage.setItem(k,v);});
   if(Array.isArray(obj.appointments))localStorage.setItem('budwel_appointments',JSON.stringify(obj.appointments));
   if(obj.current)localStorage.setItem('budwel_current',JSON.stringify(obj.current));
   alert('Kopia została przywrócona, razem z terminarzem. Aplikacja zostanie odświeżona.');location.reload();
  }else if(obj.format==='BUDWEL-WYCENA-1'){
   if(!confirm('Przywrócić starszą kopię BUD-WEL? Dane wycen, terminarza, kontrahentów i kosztów zostaną zastąpione.'))return;
   localStorage.setItem('budwel_quotes',JSON.stringify(obj.quotes||{}));
   if(Array.isArray(obj.contractors))localStorage.setItem('budwel_contractors',JSON.stringify(obj.contractors));
   if(Array.isArray(obj.fixedCosts))localStorage.setItem('budwel_fixed_costs',JSON.stringify(obj.fixedCosts));
   if(Array.isArray(obj.appointments))localStorage.setItem('budwel_appointments',JSON.stringify(obj.appointments));
   if(obj.current)localStorage.setItem('budwel_current',JSON.stringify(obj.current));
   alert('Starsza kopia została przywrócona. Aplikacja zostanie odświeżona.');location.reload();
  }else throw Error('To nie jest rozpoznawalna kopia aplikacji BUD-WEL.');
 }catch(err){alert('Nie udało się przywrócić kopii: '+err.message);}
 finally{e.target.value='';}
};

 // --- Synchronizacja BUD-WEL 1.04: publiczna baza JSON bez szyfrowania ---
 const GH_OWNER='budwel-coder', GH_REPO='bud-wel-wycena-', GH_BRANCH='budwel-data';
 const GH_FILE='data/budwel-backup.json';
 const GH_API='https://api.github.com';
 const GH_RAW='https://raw.githubusercontent.com/'+GH_OWNER+'/'+GH_REPO+'/'+GH_BRANCH+'/'+GH_FILE;
 const GH_CREDENTIALS_KEY='budwel_github_token_v2';
 const GH_BASELINE_KEY='budwel_sync_baseline_v1';
 const GH_REMOTE_VERSION_KEY='budwel_sync_remote_version_v1';
 const bytesToB64=bytes=>{let binary='';for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(binary);};
 const utf8ToB64=value=>bytesToB64(new TextEncoder().encode(value));
 const ghStatus=(message,isError=false)=>{const el=$('ghStatus');if(el){el.textContent=message;el.style.color=isError?'#b42318':'inherit';}};
 function ghRememberToken(){
   if($('ghRemember').checked){try{localStorage.setItem(GH_CREDENTIALS_KEY,$('ghToken').value.trim());}catch(e){ghStatus('Nie udało się zapamiętać tokenu.',true);}}
   else localStorage.removeItem(GH_CREDENTIALS_KEY);
 }
 function ghLoadToken(){try{const t=localStorage.getItem(GH_CREDENTIALS_KEY);if(t){$('ghToken').value=t;$('ghRemember').checked=true;}}catch(e){}}
 ghLoadToken();
 $('ghRemember').addEventListener('change',ghRememberToken);
 $('ghToken').addEventListener('input',()=>{if($('ghRemember').checked)ghRememberToken();});
 function ghHeaders(token){const h={'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;return h;}
 async function ghRequest(path,token,options={}){
   const response=await fetch(GH_API+path,{...options,headers:{...ghHeaders(token),...(options.headers||{})}});
   const data=await response.json().catch(()=>({}));
   if(!response.ok){const error=new Error(data.message||('Błąd GitHub API: '+response.status));error.status=response.status;throw error;}
   return data;
 }
 async function ghEnsureBranch(token){
   try{await ghRequest('/repos/'+GH_OWNER+'/'+GH_REPO+'/git/ref/heads/'+GH_BRANCH,token);return;}
   catch(error){if(!String(error.message).includes('Not Found'))throw error;}
   const main=await ghRequest('/repos/'+GH_OWNER+'/'+GH_REPO+'/git/ref/heads/main',token);
   try{await ghRequest('/repos/'+GH_OWNER+'/'+GH_REPO+'/git/refs',token,{method:'POST',body:JSON.stringify({ref:'refs/heads/'+GH_BRANCH,sha:main.object.sha})});}
   catch(error){await ghRequest('/repos/'+GH_OWNER+'/'+GH_REPO+'/git/ref/heads/'+GH_BRANCH,token);}
 }
 function ghCollectBackup(){
   const storage={};
   for(let i=0;i<localStorage.length;i++){
     const key=localStorage.key(i);
     if(key&&key.startsWith('budwel_')&&key!==GH_CREDENTIALS_KEY&&key!=='budwel_github_credentials_v1'&&key!==GH_BASELINE_KEY&&key!==GH_REMOTE_VERSION_KEY)storage[key]=localStorage.getItem(key);
   }
   storage.budwel_catalog_full=JSON.stringify(CATALOG);
   storage.budwel_subcategories=JSON.stringify(SUBCATS);
   storage.budwel_contractors=JSON.stringify(contractors);
   storage.budwel_fixed_costs=JSON.stringify(fixedCosts);
   storage.budwel_appointments=JSON.stringify(appointments);
   storage.budwel_current=JSON.stringify(getState());
   return {format:'BUDWEL-PLAIN-BACKUP-1',app:'BUD-WEL',version:'1.05',updatedAt:new Date().toISOString(),storage};
 }
 async function ghFingerprintStorage(storage){
   const stable=JSON.stringify(Object.keys(storage||{}).sort().reduce((o,k)=>(o[k]=storage[k],o),{}));
   const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(stable));
   return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,'0')).join('');
 }
 async function ghFingerprint(){return ghFingerprintStorage(ghCollectBackup().storage);}
 async function ghReadRemote(){
   const url=GH_RAW+'?cachebust='+Date.now();
   const response=await fetch(url,{cache:'no-store'});
   if(response.status===404)return null;
   if(!response.ok)throw new Error('Nie można pobrać publicznej bazy (HTTP '+response.status+').');
   const data=await response.json();
   if(data.format!=='BUDWEL-PLAIN-BACKUP-1'||!data.storage||typeof data.storage!=='object')throw new Error('Plik wspólnej bazy ma nieprawidłowy format.');
   return data;
 }
 function ghApplyBackup(backup){
   Object.keys(localStorage).filter(k=>k.startsWith('budwel_')&&k!==GH_CREDENTIALS_KEY&&k!=='budwel_github_credentials_v1'&&k!==GH_BASELINE_KEY&&k!==GH_REMOTE_VERSION_KEY).forEach(k=>localStorage.removeItem(k));
   Object.entries(backup.storage).forEach(([key,value])=>{if(key.startsWith('budwel_')&&key!==GH_CREDENTIALS_KEY&&typeof value==='string')localStorage.setItem(key,value);});
   localStorage.setItem(GH_REMOTE_VERSION_KEY,backup.updatedAt||'');
 }
 async function ghSetBaseline(){localStorage.setItem(GH_BASELINE_KEY,await ghFingerprint());}
 function ghTokenRequired(){
   if($('ghRemember').checked)ghRememberToken();
   const token=$('ghToken').value.trim();
   if(!token){ghStatus('Do wysyłania danych wklej token GitHub.',true);return null;}
   return token;
 }
 $('ghTest').onclick=async()=>{
   const token=$('ghToken').value.trim();if($('ghRemember').checked)ghRememberToken();
   if(!token){ghStatus('Wklej token GitHub, aby sprawdzić uprawnienia zapisu.',true);return;}
   const button=$('ghTest');button.disabled=true;ghStatus('Sprawdzam token i dostęp do repozytorium…');
   try{const user=await ghRequest('/user',token);const repo=await ghRequest('/repos/'+GH_OWNER+'/'+GH_REPO,token);ghStatus('Połączenie działa. Konto: '+user.login+'. Repozytorium: '+repo.full_name+'.');}
   catch(e){ghStatus('Test połączenia nie powiódł się: '+e.message,true);}
   finally{button.disabled=false;}
 };
 $('ghPush').onclick=async()=>{
   const token=ghTokenRequired();if(!token)return;
   const button=$('ghPush');button.disabled=true;ghStatus('Przygotowuję nieszyfrowaną bazę danych…');
   try{
     await ghEnsureBranch(token);
     const apiPath='/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/'+GH_FILE;
     let existing=null;
     try{existing=await ghRequest(apiPath+'?ref='+encodeURIComponent(GH_BRANCH),token);}catch(e){if(!String(e.message).includes('Not Found'))throw e;}
     if(existing&&!confirm('W GitHub istnieje już wspólna baza. Zastąpić ją aktualnymi danymi z tego urządzenia?')){ghStatus('Zapis anulowany.');return;}
     const backup=ghCollectBackup();
     const content=utf8ToB64(JSON.stringify(backup));
     let saved=false, lastError=null;
     // GitHub wymaga aktualnego SHA. Przy konflikcie pobieramy go ponownie i ponawiamy zapis.
     for(let attempt=1;attempt<=3&&!saved;attempt++){
       let latest=null;
       try{latest=await ghRequest(apiPath+'?ref='+encodeURIComponent(GH_BRANCH),token);}
       catch(e){if(!String(e.message).includes('Not Found'))throw e;}
       const body={message:'BUD-WEL 1.05: aktualizacja wspólnej bazy (bez szyfrowania)',content,branch:GH_BRANCH};
       if(latest&&latest.sha)body.sha=latest.sha;
       try{
         await ghRequest(apiPath,token,{method:'PUT',body:JSON.stringify(body)});
         saved=true;
       }catch(e){
         lastError=e;
         if((e.status===409||e.status===422)&&attempt<3){
           ghStatus('GitHub zgłosił konflikt wersji. Pobieram aktualny plik i ponawiam zapis ('+attempt+'/3)…');
           await new Promise(resolve=>setTimeout(resolve,700*attempt));
           continue;
         }
         throw e;
       }
     }
     if(!saved)throw lastError||new Error('Nie udało się zapisać bazy po 3 próbach.');
     localStorage.setItem(GH_REMOTE_VERSION_KEY,backup.updatedAt);
     await ghSetBaseline();
     ghStatus('Zapisano bazę w GitHub. Pozostałe urządzenia sprawdzą aktualizację automatycznie w ciągu 30 sekund.');
   }catch(e){ghStatus('Nie udało się zapisać bazy: '+e.message,true);}
   finally{button.disabled=false;}
 };
 async function ghPull(manual=false){
   const button=$('ghPull');if(manual)button.disabled=true;
   try{
     const backup=await ghReadRemote();
     if(!backup){if(manual)ghStatus('Nie znaleziono jeszcze wspólnej bazy. Najpierw zapisz ją z Maca.');return false;}
     const remoteFingerprint=await ghFingerprintStorage(backup.storage);
     const localFingerprint=await ghFingerprint();
     const known=localStorage.getItem(GH_REMOTE_VERSION_KEY)||'';
     if(remoteFingerprint===localFingerprint){
       localStorage.setItem(GH_REMOTE_VERSION_KEY,backup.updatedAt||known);
       await ghSetBaseline();
       if(manual)ghStatus('Baza na tym urządzeniu jest zgodna z GitHub. Nie ma nowszych danych do pobrania.');
       return false;
     }
     if(manual){
       if(!confirm('Na GitHubie znajduje się inna wersja bazy ('+new Date(backup.updatedAt).toLocaleString('pl-PL')+'). Pobrać ją i zastąpić lokalne dane BUD-WEL na tym urządzeniu?')){ghStatus('Pobieranie anulowane. Lokalne dane pozostały bez zmian.');return false;}
     }else{
       const baseline=localStorage.getItem(GH_BASELINE_KEY);
       if(!baseline){ghStatus('Wspólna baza jest dostępna. To pierwsze pobranie na tym urządzeniu – kliknij „Pobierz dane z GitHub”, aby zatwierdzić.');return false;}
       if(localFingerprint!==baseline){ghStatus('Na tym urządzeniu są lokalne zmiany. Nie pobieram automatycznie, aby ich nie nadpisać. Użyj ręcznego pobrania po sprawdzeniu danych.',true);return false;}
       if(remoteFingerprint===baseline)return false;
     }
     ghApplyBackup(backup);await ghSetBaseline();
     ghStatus('Pobrano bazę z GitHub ('+new Date(backup.updatedAt).toLocaleTimeString('pl-PL')+'). Odświeżam aplikację…');
     location.reload();return true;
   }catch(e){if(manual)ghStatus('Nie udało się pobrać bazy: '+e.message,true);else console.warn('Automatyczna synchronizacja:',e);return false;}
   finally{if(manual)button.disabled=false;}
 }
 $('ghPull').onclick=()=>ghPull(true);
 let ghPolling=false;
 async function ghPoll(){
   if(ghPolling||document.hidden)return;
   ghPolling=true;
   try{await ghPull(false);}finally{ghPolling=false;}
 }
 // Na nowym urządzeniu odbiór jest publiczny; pierwsze pobranie zatwierdza użytkownik.
 setTimeout(ghPoll,5000);
 setInterval(ghPoll,30000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)ghPoll();});

$('previewQuote').onclick=()=>{totals();switchTab('preview');};$('backToQuote').onclick=()=>switchTab('quote');init();renderFixedCosts();calcCosts();
 try{const savedCurrent=localStorage.getItem('budwel_current');if(savedCurrent){const parsed=JSON.parse(savedCurrent);if(parsed&&Array.isArray(parsed.lines))setState(parsed);}}catch(e){console.warn('Nie udało się odtworzyć bieżącej wyceny',e);}
renderCalendar();renderAppointmentList();
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
