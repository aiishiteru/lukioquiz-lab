/* Shared mock content: Finnish lukio (LOPS 2021 style) subjects, courses, chapters, questions.
   Question format: [question, [answers...], correctIndex, difficulty 1-3, explanation] */
window.OP = window.OP || {};
OP.DATA = {
subjects: [
{ id:'maa', code:'MAA', name:'Matematiikka, pitkä', short:'Pitkä matikka', color:'#3b5bfd', courses:[
 { code:'MAA2', name:'Polynomifunktiot ja -yhtälöt', chapters:[
  { name:'Polynomit', qs:[
   ['Sievennä (x + 3)².',['x² + 6x + 9','x² + 9','x² + 3x + 9','2x + 6'],0,1,'Binomin neliö: (a + b)² = a² + 2ab + b², joten (x + 3)² = x² + 6x + 9.'],
   ['Mikä on polynomin 4x³ − 2x + 7 asteluku?',['1','3','4','7'],1,1,'Asteluku on muuttujan korkein potenssi, tässä 3.'],
   ['Jaa tekijöihin: x² − 16',['(x − 4)²','(x − 4)(x + 4)','(x − 8)(x + 2)','x(x − 16)'],1,2,'Neliöiden erotus: a² − b² = (a − b)(a + b).']]},
  { name:'Toisen asteen yhtälö', qs:[
   ['Ratkaise x² − 5x + 6 = 0.',['x = 2 tai x = 3','x = −2 tai x = −3','x = 1 tai x = 6','x = 5'],0,1,'(x − 2)(x − 3) = 0, joten x = 2 tai x = 3. Tarkistus: 2 + 3 = 5 ja 2 · 3 = 6.'],
   ['Kuinka monta reaaliratkaisua on yhtälöllä x² + 2x + 5 = 0?',['0','1','2','Äärettömän monta'],0,2,'Diskriminantti D = 2² − 4 · 1 · 5 = −16 < 0, joten reaaliratkaisuja ei ole.'],
   ['Paraabelin y = x² − 4x + 1 huipun x-koordinaatti on',['−4','−2','2','4'],2,2,'Huippu on kohdassa x = −b / (2a) = 4 / 2 = 2.']]}]},
 { code:'MAA6', name:'Derivaatta', chapters:[
  { name:'Derivointisäännöt', qs:[
   ['Derivoi f(x) = 3x⁴.',['12x³','3x³','12x⁴','4x³'],0,1,'D xⁿ = n · xⁿ⁻¹, joten D 3x⁴ = 3 · 4x³ = 12x³.'],
   ['Mikä on funktion f(x) = sin x derivaatta?',['−cos x','cos x','−sin x','tan x'],1,2,'D sin x = cos x.'],
   ['Derivoi f(x) = (2x + 1)³.',['3(2x + 1)²','6(2x + 1)²','(2x + 1)²','6x(2x + 1)²'],1,3,'Ketjusääntö: ulkofunktion derivaatta 3(2x + 1)² kerrotaan sisäfunktion derivaatalla 2.']]},
  { name:'Funktion kulku', qs:[
   ['Jos f′(x) > 0 välillä ]a, b[, funktio f on tällä välillä',['vähenevä','kasvava','vakio','jaksollinen'],1,1,'Positiivinen derivaatta tarkoittaa, että funktio on aidosti kasvava.'],
   ['Funktion f(x) = x³ − 3x derivaatan nollakohdat ovat',['x = 0','x = ±1','x = ±3','x = 3'],1,2,'f′(x) = 3x² − 3 = 0, josta x² = 1 eli x = ±1.'],
   ['Mikä on funktion f(x) = x² − 6x suurin arvo välillä [0, 2]?',['0','−8','−9','4'],0,3,'Huippu x = 3 on välin ulkopuolella, joten f on välillä vähenevä. Suurin arvo on f(0) = 0.']]}]}]},
{ id:'mab', code:'MAB', name:'Matematiikka, lyhyt', short:'Lyhyt matikka', color:'#0e9f8e', courses:[
 { code:'MAB2', name:'Lausekkeet ja yhtälöt', chapters:[
  { name:'Prosenttilaskenta', qs:[
   ['Takin hinta 80 € alennetaan 25 %. Mikä on uusi hinta?',['55 €','60 €','64 €','20 €'],1,1,'Alennus on 0,25 · 80 € = 20 €, joten uusi hinta on 60 €.'],
   ['Hinta nousee ensin 10 % ja sitten vielä 10 %. Kuinka monta prosenttia hinta nousi yhteensä?',['20 %','21 %','19 %','11 %'],1,2,'Kertoimet kerrotaan: 1,10 · 1,10 = 1,21 eli nousu on 21 %.'],
   ['Kuinka monta prosenttia 45 on luvusta 60?',['75 %','45 %','133 %','25 %'],0,1,'45 / 60 = 0,75 = 75 %.']]},
  { name:'Yhtälöt', qs:[
   ['Ratkaise 3x − 7 = 11.',['x = 6','x = 4/3','x = 18','x = 3'],0,1,'3x = 18, joten x = 6.'],
   ['Ratkaise 2(x + 4) = x − 1.',['x = −9','x = 9','x = −3','x = −5'],0,2,'2x + 8 = x − 1, josta x = −9.'],
   ['Liittymä maksaa 8 € kuukaudessa ja 0,05 € minuutilta. Lasku on 14 €. Montako minuuttia puhuttiin?',['60','120','280','300'],1,2,'8 + 0,05x = 14, joten 0,05x = 6 ja x = 120.']]}]},
 { code:'MAB5', name:'Tilastot ja todennäköisyys', chapters:[
  { name:'Tilastolliset tunnusluvut', qs:[
   ['Mikä on aineiston 2, 4, 4, 5, 10 mediaani?',['4','5','4,5','10'],0,1,'Järjestetyn aineiston keskimmäinen arvo on 4.'],
   ['Mikä on aineiston 2, 4, 4, 5, 10 keskiarvo?',['4','5','5,5','25'],1,1,'Summa on 25 ja havaintoja on 5, joten keskiarvo on 5.'],
   ['Mitä keskihajonta kuvaa?',['aineiston yleisintä arvoa','havaintojen vaihtelua keskiarvon ympärillä','suurimman ja pienimmän arvon summaa','havaintojen lukumäärää'],1,2,'Keskihajonta kertoo, kuinka paljon havainnot keskimäärin poikkeavat keskiarvosta.']]},
  { name:'Todennäköisyys', qs:[
   ['Millä todennäköisyydellä nopanheitossa saadaan parillinen luku?',['1/6','1/3','1/2','2/3'],2,1,'Suotuisia tuloksia on 3 (2, 4 ja 6) kuudesta.'],
   ['Kolikkoa heitetään kahdesti. Millä todennäköisyydellä saadaan kaksi kruunaa?',['1/2','1/3','1/4','1/8'],2,2,'Heitot ovat riippumattomia: 1/2 · 1/2 = 1/4.'],
   ['Pussissa on 3 punaista ja 2 sinistä palloa. Nostetaan kaksi palauttamatta. Millä todennäköisyydellä molemmat ovat punaisia?',['9/25','3/10','3/5','6/25'],1,3,'3/5 · 2/4 = 6/20 = 3/10.']]}]}]},
{ id:'ai', code:'ÄI', name:'Äidinkieli ja kirjallisuus', short:'Äidinkieli', color:'#d9480f', courses:[
 { code:'ÄI1', name:'Tekstit ja vuorovaikutus', chapters:[
  { name:'Tekstilajit', qs:[
   ['Mikä tekstilaji pyrkii ensisijaisesti vaikuttamaan lukijan mielipiteeseen?',['uutinen','pääkirjoitus','raportti','käyttöohje'],1,1,'Pääkirjoitus on lehden kantaa ottava mielipideteksti.'],
   ['Mikä on uutisen tyypillinen rakenne?',['kronologinen kertomus alusta loppuun','kärjellään seisova kolmio: tärkein ensin','dialogi','kysymys–vastaus-parit'],1,2,'Uutinen etenee tärkeimmästä tiedosta yksityiskohtiin.'],
   ['Mitä tarkoittaa intertekstuaalisuus?',['tekstin kirjoitusvirheitä','tekstien välisiä viittauksia ja suhteita','tekstin pituutta','kirjoittajan elämäkertaa'],1,2,'Teksti viittaa toisiin teksteihin tai rakentuu niiden varaan.']]},
  { name:'Argumentointi', qs:[
   ['Mikä virhe: "Hänen mielipiteensä on väärä, koska hän on vasta 17-vuotias."',['olkiukko','henkilöön meneminen (ad hominem)','kaltevan pinnan argumentti','auktoriteettiin vetoaminen'],1,2,'Väitettä ei kumota perustein vaan arvostelemalla sen esittäjää.'],
   ['Mitä retoriikassa tarkoittaa paatos?',['vetoamista tunteisiin','vetoamista puhujan uskottavuuteen','loogista päättelyä','tekstin rakennetta'],0,1,'Aristoteleen jaossa paatos vetoaa tunteisiin, eetos uskottavuuteen ja logos järkeen.'],
   ['Olkiukko-argumentissa',['vedotaan enemmistöön','vastapuolen kantaa vääristellään ja kumotaan vääristelty versio','esitetään vain kaksi vaihtoehtoa','toistetaan väitettä'],1,2,'Olkiukossa kumotaan kanta, jota vastapuoli ei oikeasti esittänyt.']]}]},
 { code:'ÄI3', name:'Kirjallisuuden keinoja ja tulkintaa', chapters:[
  { name:'Kirjallisuuden lajit', qs:[
   ['Mikä seuraavista EI ole kirjallisuuden päälaji?',['epiikka','lyriikka','draama','retoriikka'],3,1,'Päälajit ovat epiikka, lyriikka ja draama.'],
   ['Kertoja on tarinan henkilö, joka kertoo omista kokemuksistaan. Mikä kertojaratkaisu on kyseessä?',['kaikkitietävä kertoja','minäkertoja','hän-kertoja','dialogi'],1,1,'Minäkertoja kertoo tapahtumat omasta näkökulmastaan.'],
   ['Mikä on metafora?',['vertaus kuin-sanalla','kielikuva, jossa asia esitetään toisena ilman vertaussanaa','sanan toisto säkeen alussa','äänteiden jäljittely'],1,2,'Metafora: "elämä on matka". Vertauksessa käytetään kuin-sanaa.']]},
  { name:'Suomalaisen kirjallisuuden historia', qs:[
   ['Kuka kirjoitti romaanin Seitsemän veljestä (1870)?',['J. L. Runeberg','Aleksis Kivi','Minna Canth','Juhani Aho'],1,1,'Seitsemän veljestä on ensimmäinen suomenkielinen romaani.'],
   ['Minna Canth on tunnettu erityisesti mistä suuntauksesta?',['romantiikka','realismi','modernismi','postmodernismi'],1,2,'Canth oli realismin keskeinen edustaja, joka käsitteli yhteiskunnan epäkohtia.'],
   ['Väinö Linnan Täällä Pohjantähden alla -trilogia kuvaa',['Suomen historiaa torpparisuvun kautta','Lapin sotaa','1900-luvun kaupunkinuoria','Kalevalan sankareita'],0,2,'Trilogia seuraa Koskelan sukua 1880-luvulta 1950-luvulle.']]}]}]},
{ id:'en', code:'ENA', name:'Englanti', short:'Englanti', color:'#c2255c', courses:[
 { code:'ENA1', name:'Englannin kieli ja maailmani', chapters:[
  { name:'Tenses', qs:[
   ['Choose the correct form: She ___ in Helsinki since 2019.',['lives','has lived','is living','lived'],1,1,'Since + ajankohta vaatii perfektin: has lived.'],
   ['When I arrived, the film ___ already ___.',['has / started','had / started','was / starting','did / start'],1,2,'Pluskvamperfekti kuvaa tapahtumaa ennen toista mennyttä tapahtumaa.'],
   ['Which sentence is correct?',['I am knowing the answer.','I know the answer.','I knowing the answer.','I does know the answer.'],1,1,'Tilaverbiä know ei yleensä käytetä kestomuodossa.']]},
  { name:'Vocabulary', qs:[
   ['What does "reliable" mean?',['luotettava','riippuvainen','helpottunut','merkityksellinen'],0,1,'Reliable = luotettava, toimintavarma.'],
   ['The new law will have a significant ___ on schools.',['affect','effect','effort','efficient'],1,2,'Effect on substantiivi (vaikutus); affect on yleensä verbi.'],
   ['"To take something for granted" means',['pitää jotain itsestäänselvänä','ottaa jotain lainaksi','antaa lupa','myöntää apuraha'],0,2,'Idiomi tarkoittaa, ettei arvosta jotain, koska pitää sitä itsestäänselvänä.']]}]},
 { code:'ENA5', name:'Tiede ja tulevaisuus', chapters:[
  { name:'Conditionals', qs:[
   ['If I ___ more time, I would learn Japanese.',['have','had','would have','will have'],1,1,'Toinen konditionaali: if + imperfekti, would + perusmuoto.'],
   ['If she had studied, she ___ the exam.',['would pass','would have passed','will pass','passed'],1,2,'Kolmas konditionaali: if + pluskvamperfekti, would have + 3. muoto.'],
   ['Unless you hurry, you ___ the bus.',['miss','will miss','would miss','missed'],1,2,'Unless = if not. Ensimmäinen konditionaali: will + perusmuoto.']]},
  { name:'Phrasal verbs', qs:[
   ['"Put off" means',['lykätä','sammuttaa','pukea päälle','sietää'],0,2,'Put off = postpone, lykätä.'],
   ['I can\'t ___ with this noise any longer.',['put up','put off','put on','put out'],0,2,'Put up with = sietää.'],
   ['"Look forward to" is followed by',['perusmuoto: to see','ing-muoto: to seeing','to-infinitiivi: to to see','imperfekti: to saw'],1,3,'To on tässä prepositio, joten sitä seuraa ing-muoto.']]}]}]},
{ id:'sv', code:'RUB1', name:'Ruotsi, keskipitkä', short:'Ruotsi', color:'#1c7ed6', courses:[
 { code:'RUB11', name:'Elämän tärkeitä asioita', chapters:[
  { name:'Substantiivit', qs:[
   ['Mikä on sanan "en bil" määräinen muoto?',['bilen','bilet','bilarna','bilar'],0,1,'En-sanoissa määräinen muoto saadaan päätteellä -en: bilen.'],
   ['Mikä on sanan "ett hus" monikko?',['husar','huser','hus','husen'],2,2,'Konsonanttiin päättyvät ett-sanat ovat monikossa muuttumattomia: två hus.'],
   ['Valitse oikea: Jag har två ___ (syster).',['systrar','systerar','syster','systern'],0,2,'en syster – två systrar.']]},
  { name:'Verbit', qs:[
   ['Mikä on verbin "att läsa" preesens?',['läsa','läser','läste','läst'],1,1,'Preesensin pääte on usein -r tai -er: läser.'],
   ['Valitse oikea: Igår ___ jag fotboll.',['spelar','spelade','spela','spelat'],1,1,'Igår (eilen) vaatii imperfektin: spelade.'],
   ['Mikä on verbin "att gå" imperfekti?',['gådde','gick','gått','går'],1,2,'Gå on vahva verbi: gå – gick – gått.']]}]},
 { code:'RUB12', name:'Hyvinvointi ja ihmissuhteet', chapters:[
  { name:'Sanajärjestys', qs:[
   ['Valitse oikea sanajärjestys:',['Idag jag går till skolan.','Idag går jag till skolan.','Går idag jag till skolan.','Jag idag går till skolan.'],1,2,'Kun lause alkaa muulla kuin subjektilla, verbi on toisena (käänteinen sanajärjestys).'],
   ['Täydennä sivulause: "...eftersom jag ___ tid."',['inte har','har inte','tid inte har','inte tid har'],0,3,'Sivulauseessa kieltosana tulee ennen finiittiverbiä: eftersom jag inte har tid.'],
   ['Mikä kysymyssana tarkoittaa "miksi"?',['var','när','varför','hur'],2,1,'varför = miksi, var = missä, när = milloin, hur = miten.']]},
  { name:'Vapaa-aika', qs:[
   ['Mitä "en fritidsaktivitet" tarkoittaa?',['vapaa-ajan harrastus','vapaapäivä','urheiluseura','loma-asunto'],0,1,'fritid = vapaa-aika, aktivitet = toiminta.'],
   ['Mitä tarkoittaa "jag är intresserad av musik"?',['olen kiinnostunut musiikista','inhoan musiikkia','soitan musiikkia','kuuntelen musiikkia'],0,1,'vara intresserad av = olla kiinnostunut jostakin.'],
   ['Mitä "att träna" tarkoittaa?',['kouluttaa','harjoitella, treenata','matkustaa junalla','opettaa'],1,1,'att träna = harjoitella, treenata.']]}]}]},
{ id:'fy', code:'FY', name:'Fysiikka', short:'Fysiikka', color:'#5f3dc4', courses:[
 { code:'FY1', name:'Fysiikka luonnontieteenä', chapters:[
  { name:'Suureet ja yksiköt', qs:[
   ['Mikä on voiman SI-yksikkö?',['joule','newton','watti','pascal'],1,1,'1 N = 1 kg · m/s².'],
   ['Mikä on 72 km/h metreinä sekunnissa?',['7,2 m/s','20 m/s','36 m/s','259 m/s'],1,2,'Jaetaan luvulla 3,6: 72 / 3,6 = 20 m/s.'],
   ['Kuinka monta merkitsevää numeroa on luvussa 0,00340?',['2','3','5','6'],1,3,'Etunollat eivät ole merkitseviä, mutta desimaalien lopussa oleva nolla on: 3, 4 ja 0.']]},
  { name:'Liike', qs:[
   ['Auto kiihtyy levosta tasaisesti 3,0 m/s² viiden sekunnin ajan. Mikä on sen nopeus?',['0,6 m/s','8 m/s','15 m/s','45 m/s'],2,1,'v = at = 3,0 m/s² · 5 s = 15 m/s.'],
   ['Mikä Newtonin laki sanoo, että jokaista voimaa vastaa yhtä suuri vastakkaissuuntainen voima?',['I laki','II laki','III laki','gravitaatiolaki'],2,1,'Newtonin III laki eli voiman ja vastavoiman laki.'],
   ['Kappale putoaa vapaasti 2,0 s. Kuinka pitkän matkan se putoaa? (g = 9,81 m/s²)',['9,8 m','19,6 m','39 m','4,9 m'],1,2,'s = ½gt² = 0,5 · 9,81 · 2,0² ≈ 19,6 m.']]}]},
 { code:'FY4', name:'Energia ja lämpö', chapters:[
  { name:'Energia', qs:[
   ['Mikä on 2,0 kg kappaleen liike-energia nopeudella 3,0 m/s?',['3 J','6 J','9 J','18 J'],2,2,'Eₖ = ½mv² = 0,5 · 2,0 · 3,0² = 9,0 J.'],
   ['Energian säilymislaki tarkoittaa, että',['energiaa syntyy liikkeessä','energiaa ei synny eikä häviä, se vain muuttaa muotoaan','energia häviää aina lämpönä','energia on aina liike-energiaa'],1,1,'Eristetyn systeemin kokonaisenergia säilyy.'],
   ['60 W lamppu palaa 5 tuntia. Paljonko se kuluttaa energiaa?',['0,3 kWh','12 kWh','300 kWh','3 kWh'],0,2,'E = Pt = 0,060 kW · 5 h = 0,30 kWh.']]},
  { name:'Lämpö', qs:[
   ['Mikä on 0 °C kelvineinä?',['0 K','100 K','273,15 K','−273,15 K'],2,1,'T (K) = t (°C) + 273,15.'],
   ['Mikä lämmönsiirtymistapa EI tarvitse väliainetta?',['johtuminen','konvektio','säteily','höyrystyminen'],2,2,'Lämpösäteily on sähkömagneettista säteilyä ja etenee tyhjiössäkin.'],
   ['Paljonko energiaa tarvitaan 2,0 kg veden lämmittämiseen 10 °C? (c = 4,19 kJ/(kg · °C))',['8,4 kJ','42 kJ','84 kJ','419 kJ'],2,3,'Q = cmΔT = 4,19 · 2,0 · 10 ≈ 84 kJ.']]}]}]},
{ id:'ke', code:'KE', name:'Kemia', short:'Kemia', color:'#2b8a3e', courses:[
 { code:'KE1', name:'Kemia ja minä', chapters:[
  { name:'Atomin rakenne', qs:[
   ['Mitä atomin ytimessä on?',['elektroneja ja protoneja','protoneja ja neutroneja','vain neutroneja','elektroneja ja neutroneja'],1,1,'Ydin koostuu protoneista ja neutroneista; elektronit ovat elektroniverhossa.'],
   ['Mikä määrää alkuaineen järjestysluvun?',['neutronien määrä','protonien määrä','massaluku','elektronegatiivisuus'],1,1,'Järjestysluku on ytimen protonien lukumäärä.'],
   ['Kuinka monta valenssielektronia on hapella?',['2','4','6','8'],2,2,'Happi on ryhmässä 16, joten valenssielektroneja on 6.']]},
  { name:'Kemialliset sidokset', qs:[
   ['Millainen sidos on natriumkloridissa (NaCl)?',['kovalenttinen','ionisidos','metallisidos','vetysidos'],1,1,'Metalli ja epämetalli muodostavat ionisidoksen: Na⁺ ja Cl⁻.'],
   ['Miksi vedellä on korkea kiehumispiste moolimassaansa nähden?',['ionisidosten takia','vetysidosten takia','metallisidosten takia','koska se on jalokaasu'],1,2,'Vesimolekyylit muodostavat keskenään vahvoja vetysidoksia.'],
   ['Mikä molekyyleistä on poolinen?',['CH₄','CO₂','H₂O','O₂'],2,3,'Vesimolekyyli on kulmikas, joten dipolit eivät kumoa toisiaan. CO₂ on lineaarinen ja pooliton.']]}]},
 { code:'KE2', name:'Kemia ja kestävä tulevaisuus', chapters:[
  { name:'Ainemäärä', qs:[
   ['Mikä on veden moolimassa? (H = 1,008 ja O = 16,00 g/mol)',['17,0 g/mol','18,0 g/mol','34,0 g/mol','10,0 g/mol'],1,1,'2 · 1,008 + 16,00 ≈ 18,0 g/mol.'],
   ['Montako moolia on 36 grammassa vettä?',['0,5 mol','1 mol','2 mol','36 mol'],2,2,'n = m / M = 36 g / 18 g/mol = 2 mol.'],
   ['0,50 mol ainetta liuotetaan 250 ml:aan. Mikä on konsentraatio?',['0,125 mol/l','2,0 mol/l','0,50 mol/l','1,25 mol/l'],1,2,'c = n / V = 0,50 mol / 0,250 l = 2,0 mol/l.']]},
  { name:'Reaktioyhtälöt', qs:[
   ['Tasapainota: _H₂ + O₂ → _H₂O. Mitkä kertoimet puuttuvat?',['1 ja 1','2 ja 2','2 ja 1','1 ja 2'],1,1,'2H₂ + O₂ → 2H₂O: kummallakin puolella on 4 H ja 2 O.'],
   ['Mitä hapettuminen tarkoittaa?',['elektronien vastaanottamista','elektronien luovuttamista','protonien luovuttamista','neutronien lisääntymistä'],1,2,'Hapettuessaan aine luovuttaa elektroneja; pelkistyessään se vastaanottaa niitä.'],
   ['Mikä on liuoksen pH, kun [H₃O⁺] = 1,0 · 10⁻³ mol/l?',['3','−3','11','7'],0,3,'pH = −lg[H₃O⁺] = 3.']]}]}]},
{ id:'bi', code:'BI', name:'Biologia', short:'Biologia', color:'#5c940d', courses:[
 { code:'BI1', name:'Elämä ja evoluutio', chapters:[
  { name:'Solu', qs:[
   ['Missä soluelimessä tapahtuu soluhengitys?',['ribosomissa','mitokondriossa','tumassa','Golgin laitteessa'],1,1,'Mitokondrio tuottaa solulle energiaa (ATP) soluhengityksessä.'],
   ['Mikä erottaa kasvisolun eläinsolusta?',['tuma','soluseinä ja viherhiukkaset','solukalvo','ribosomit'],1,1,'Kasvisolulla on selluloosasta koostuva soluseinä ja yhteyttävät viherhiukkaset.'],
   ['Mikä DNA:n emäs pariutuu adeniinin kanssa?',['sytosiini','guaniini','tymiini','urasiili'],2,2,'DNA:ssa A–T ja G–C. RNA:ssa tymiinin korvaa urasiili.']]},
  { name:'Evoluutio', qs:[
   ['Kuka esitti luonnonvalinnan teorian teoksessa Lajien synty (1859)?',['Gregor Mendel','Charles Darwin','J.-B. Lamarck','Carl von Linné'],1,1,'Charles Darwin julkaisi teoksen On the Origin of Species vuonna 1859.'],
   ['Mitä tarkoittaa geneettinen ajautuminen?',['sattumanvaraista alleelifrekvenssien muutosta','mutaatioiden syntymistä','lajien risteytymistä','sopeutumista ympäristöön'],0,2,'Ajautuminen on satunnaista ja korostuu pienissä populaatioissa.'],
   ['Mikä on homologinen rakenne?',['eri alkuperää oleva, samaan tehtävään sopeutunut rakenne','yhteistä alkuperää oleva rakenne, jonka tehtävä voi vaihdella','surkastunut elin','mutaation tuottama rakenne'],1,3,'Ihmisen käsi ja lepakon siipi ovat homologisia; linnun ja hyönteisen siivet ovat analogisia.']]}]},
 { code:'BI2', name:'Ekologia ja ympäristö', chapters:[
  { name:'Ekosysteemit', qs:[
   ['Mitä ovat tuottajat ravintoverkossa?',['kasveja syövät eläimet','yhteyttävät eliöt, kuten kasvit','hajottajat','huippupedot'],1,1,'Tuottajat sitovat auringon energiaa yhteyttämällä.'],
   ['Kuinka suuri osa energiasta siirtyy tyypillisesti ravintoketjun seuraavalle tasolle?',['noin 10 %','noin 50 %','noin 90 %','kaikki'],0,2,'Suurin osa energiasta kuluu elintoimintoihin ja vapautuu lämpönä.'],
   ['Mikä on Suomen yleisin metsätyyppi?',['tuore kangas','lehto','sademetsä','savanni'],0,2,'Tuoreet kankaat ovat Suomen yleisin metsätyyppi.']]},
  { name:'Ympäristön muutos', qs:[
   ['Mikä on merkittävin ihmisen lisäämä kasvihuonekaasu?',['happi','typpi','hiilidioksidi','argon'],2,1,'Fossiilisten polttoaineiden käyttö lisää ilmakehän hiilidioksidia.'],
   ['Mitä luonnon monimuotoisuus tarkoittaa?',['vain lajien määrää','geenien, lajien ja ekosysteemien monimuotoisuutta','metsien pinta-alaa','eläinten kokoa'],1,2,'Monimuotoisuudella on kolme tasoa: geneettinen, lajien ja ekosysteemien.'],
   ['Mitä rehevöityminen aiheuttaa järvessä?',['veden kirkastumista','levien runsastumista ja happikatoa','aina kalojen lisääntymistä','pH:n laskua nollaan'],1,2,'Ravinteet kasvattavat levien määrää, ja niiden hajoaminen kuluttaa happea.']]}]}]},
{ id:'ge', code:'GE', name:'Maantiede', short:'Maantiede', color:'#e8590c', courses:[
 { code:'GE1', name:'Maailma muutoksessa', chapters:[
  { name:'Väestö', qs:[
   ['Mitä kaupungistuminen tarkoittaa?',['muuttoa kaupungeista maalle','kaupunkiväestön osuuden kasvua','kaupunkien autioitumista','maatalouden tehostumista'],1,1,'Kaupungistuminen on kaupungeissa asuvan väestön osuuden kasvua.'],
   ['Missä väestönkehitysmallin vaiheessa sekä syntyvyys että kuolleisuus ovat alhaisia?',['1. vaihe','2. vaihe','3. vaihe','4. vaihe'],3,2,'Neljännessä vaiheessa väestönkasvu on hidasta, kuten Suomessa.'],
   ['Mikä maa on väkiluvultaan maailman suurin 2020-luvulla?',['Kiina','Intia','Yhdysvallat','Indonesia'],1,2,'Intia ohitti Kiinan väkiluvussa vuonna 2023.']]},
  { name:'Luonnonriskit', qs:[
   ['Mikä aiheuttaa useimmat maanjäristykset?',['tuulet','litosfäärilaattojen liikkeet','merivirrat','sateet'],1,1,'Laattojen saumakohdissa jännitys purkautuu maanjäristyksinä.'],
   ['Mikä on tsunami?',['hirmumyrsky','merenpohjan liikkeiden synnyttämä hyökyaalto','tulivuoren tuhkapilvi','jokitulva'],1,1,'Tsunamin aiheuttaa yleensä merenalainen maanjäristys.'],
   ['Missä niin sanottu Tulirengas sijaitsee?',['Atlantin ympärillä','Tyynenmeren ympärillä','Intian valtameressä','Välimerellä'],1,2,'Tyynenmeren tulirenkaalla on paljon tulivuoria ja maanjäristyksiä.']]}]},
 { code:'GE2', name:'Sininen planeetta', chapters:[
  { name:'Ilmakehä ja ilmasto', qs:[
   ['Mikä ilmakehän kerros on lähimpänä maanpintaa?',['stratosfääri','troposfääri','mesosfääri','termosfääri'],1,1,'Sääilmiöt tapahtuvat troposfäärissä.'],
   ['Mikä merivirta lämmittää erityisesti Pohjois-Euroopan ilmastoa?',['Humboldtin virta','Golfvirta','Kuroshio','Labradorin virta'],1,2,'Golfvirta ja sen jatke Pohjois-Atlantin virta tuovat lämpöä.'],
   ['Mihin kasvillisuusvyöhykkeeseen Suomi pääosin kuuluu?',['subtrooppinen','boreaalinen havumetsävyöhyke','trooppinen','aavikko'],1,1,'Suomi kuuluu pääosin boreaaliseen havumetsävyöhykkeeseen.']]},
  { name:'Kallioperä ja jääkausi', qs:[
   ['Mikä kivilaji on yleinen Suomen kallioperässä?',['graniitti','basaltti','kalkkikivi','hiekkakivi'],0,1,'Suomen kallioperä on vanhaa; graniitti ja gneissi ovat yleisiä.'],
   ['Mikä muodosti Suomen harjut?',['tulivuoret','mannerjäätikön sulamisvedet','tuuli','meri'],1,2,'Harjut kerrostuivat jäätikköjokien tunneleihin jääkauden lopussa.'],
   ['Mitä maankohoaminen on?',['maanjäristyksen aiheuttamaa nousua','jäätikön painon poistumisen jälkeistä maankuoren kohoamista','tulivuoren kasvua','merenpinnan laskua'],1,2,'Pohjanmaan rannikolla maa kohoaa noin 8 mm vuodessa.']]}]}]},
{ id:'hi', code:'HI', name:'Historia', short:'Historia', color:'#a61e4d', courses:[
 { code:'HI2', name:'Kansainväliset suhteet', chapters:[
  { name:'Maailmansodat', qs:[
   ['Minä vuonna ensimmäinen maailmansota alkoi?',['1905','1914','1918','1939'],1,1,'Sota alkoi vuonna 1914 Sarajevon laukausten jälkeen.'],
   ['Mikä sopimus päätti ensimmäisen maailmansodan Saksan osalta?',['Versailles\'n rauha','Westfalenin rauha','Pariisin rauha 1947','Münchenin sopimus'],0,2,'Versailles\'n rauhansopimus solmittiin vuonna 1919.'],
   ['Mikä tapahtuma aloitti toisen maailmansodan Euroopassa?',['Saksan hyökkäys Puolaan','Pearl Harbor','Münchenin sopimus','Barbarossa-operaatio'],0,1,'Saksa hyökkäsi Puolaan 1.9.1939.']]},
  { name:'Kylmä sota', qs:[
   ['Minä vuonna Berliinin muuri rakennettiin?',['1945','1953','1961','1989'],2,2,'Muuri rakennettiin 1961 ja se murtui 1989.'],
   ['Mikä oli Kuuban ohjuskriisin (1962) ydin?',['Neuvostoliiton ohjukset Kuubassa','Yhdysvaltain hyökkäys Neuvostoliittoon','Kuuban vallankumous','Korean sota'],0,2,'Yhdysvallat havaitsi Kuubaan sijoitettuja Neuvostoliiton ohjuksia.'],
   ['Mikä oli Naton vastine itäblokissa?',['Varsovan liitto','SEV','Kominform','EFTA'],0,1,'Varsovan liitto perustettiin vuonna 1955.']]}]},
 { code:'HI3', name:'Itsenäisen Suomen historia', chapters:[
  { name:'Itsenäistyminen ja sisällissota', qs:[
   ['Milloin eduskunta hyväksyi Suomen itsenäisyysjulistuksen?',['6.12.1917','27.1.1918','16.5.1918','6.12.1918'],0,1,'Eduskunta hyväksyi itsenäisyysjulistuksen 6. joulukuuta 1917.'],
   ['Ketkä olivat vuoden 1918 sisällissodan osapuolet?',['valkoiset ja punaiset','Suomi ja Ruotsi','jääkärit ja kasakat','kokoomus ja keskusta'],0,1,'Sisällissota käytiin punaisten ja valkoisten välillä.'],
   ['Kuka oli Suomen ensimmäinen presidentti?',['P. E. Svinhufvud','K. J. Ståhlberg','C. G. E. Mannerheim','L. K. Relander'],1,2,'K. J. Ståhlberg valittiin presidentiksi vuonna 1919.']]},
  { name:'Sotavuodet 1939–1945', qs:[
   ['Minä vuonna talvisota alkoi?',['1938','1939','1941','1944'],1,1,'Neuvostoliitto hyökkäsi Suomeen 30.11.1939.'],
   ['Mikä rauhansopimus päätti talvisodan?',['Tarton rauha','Moskovan rauha','Pariisin rauha','Turun rauha'],1,2,'Moskovan rauha solmittiin 13.3.1940.'],
   ['Mitä Lapin sodassa tapahtui?',['Suomi taisteli Saksaa vastaan','Suomi taisteli Ruotsia vastaan','Neuvostoliitto miehitti Lapin','Norja hyökkäsi Suomeen'],0,2,'Välirauhan ehtojen mukaan Suomen piti karkottaa saksalaiset joukot (1944–1945).']]}]}]},
{ id:'yh', code:'YH', name:'Yhteiskuntaoppi', short:'Yhteiskuntaoppi', color:'#1864ab', courses:[
 { code:'YH1', name:'Suomalainen yhteiskunta', chapters:[
  { name:'Demokratia ja vaalit', qs:[
   ['Kuinka monta kansanedustajaa eduskunnassa on?',['150','200','250','300'],1,1,'Eduskunnassa on 200 kansanedustajaa.'],
   ['Mitä vaalitapaa eduskuntavaaleissa käytetään?',['enemmistövaali','suhteellinen vaalitapa (d\'Hondt)','presidentin nimitys','arvonta'],1,2,'Paikat jaetaan vaalipiireittäin d\'Hondtin menetelmällä.'],
   ['Miten pääministeri valitaan?',['eduskunta valitsee, presidentti nimittää','kansa valitsee suoraan','puhemies nimittää','korkein oikeus valitsee'],0,2,'Eduskunta valitsee pääministerin, jonka presidentti nimittää.']]},
  { name:'Oikeusvaltio', qs:[
   ['Mitä vallan kolmijako tarkoittaa?',['valta jaetaan lainsäädäntö-, toimeenpano- ja tuomiovaltaan','kolme puoluetta hallitsee','maalla on kolme presidenttiä','ministeriöitä on kolme'],0,1,'Montesquieun ajatus estää vallan keskittymistä.'],
   ['Mikä on Suomen ylin laki?',['rikoslaki','perustuslaki','kuntalaki','EU:n peruskirja'],1,1,'Perustuslaki määrittelee valtiojärjestyksen ja perusoikeudet.'],
   ['Minkä ikäisenä tulee Suomessa rikosoikeudellisesti vastuulliseksi?',['12','15','18','21'],1,2,'Rikosoikeudellinen vastuuikä on 15 vuotta.']]}]},
 { code:'YH2', name:'Taloustieto', chapters:[
  { name:'Kansantalous', qs:[
   ['Mitä BKT mittaa?',['valtion velkaa','maassa vuodessa tuotettujen tuotteiden ja palvelujen arvoa','inflaatiota','työttömyyttä'],1,1,'Bruttokansantuote kuvaa talouden kokoa.'],
   ['Mitä inflaatio tarkoittaa?',['yleisen hintatason nousua','hintojen laskua','korkojen nousua','verojen alentamista'],0,1,'Inflaatio heikentää rahan ostovoimaa.'],
   ['Mikä päättää euroalueen rahapolitiikasta?',['Suomen Pankki yksin','Euroopan keskuspankki','Euroopan parlamentti','valtiovarainministeriö'],1,2,'EKP:n neuvosto päättää ohjauskoroista.']]},
  { name:'Oma talous', qs:[
   ['Mitä todellinen vuosikorko kertoo?',['pelkän nimelliskoron','lainan kokonaiskustannuksen kuluineen vuositasolla','talletuskoron','inflaation'],1,2,'Todellinen vuosikorko sisältää korkojen lisäksi lainan kulut.'],
   ['Mikä on verokortin tarkoitus?',['kertoa työnantajalle ennakonpidätyksen määrä','antaa luottoa','toimia henkilöllisyystodistuksena','toimia pankkikorttina'],0,1,'Verokortin perusteella työnantaja pidättää palkasta veroa.'],
   ['Mikä on hajauttamisen idea sijoittamisessa?',['sijoittaa kaikki yhteen kohteeseen','jakaa sijoitukset eri kohteisiin riskin pienentämiseksi','myydä kaikki','lainata sijoittamiseen'],1,2,'Hajauttaminen pienentää yksittäisen kohteen vaikutusta.']]}]}]},
{ id:'ps', code:'PS', name:'Psykologia', short:'Psykologia', color:'#9c36b5', courses:[
 { code:'PS1', name:'Toimiva ihminen', chapters:[
  { name:'Tutkimusmenetelmät', qs:[
   ['Mikä on kokeellisen tutkimuksen ominaispiirre?',['muuttujaa manipuloidaan ja vaikutusta mitataan','haastatellaan yhtä henkilöä','kuvaillaan havaintoja','luetaan kirjallisuutta'],0,2,'Kokeessa riippumatonta muuttujaa muutetaan ja mitataan vaikutus riippuvaan muuttujaan.'],
   ['Mitä korrelaatio kertoo?',['syy-seuraussuhteen','muuttujien välisen yhteyden','otoksen koon','tutkimuksen eettisyyden'],1,2,'Korrelaatio ei yksin todista kausaalisuutta.'],
   ['Mitä tarkoittaa plasebovaikutus?',['lääkkeen sivuvaikutusta','tehottoman hoidon vaikutusta odotusten vuoksi','geneettistä vaikutusta','oppimisvaikeutta'],1,1,'Usko hoidon tehoon voi tuottaa todellisia muutoksia.']]},
  { name:'Muisti ja oppiminen', qs:[
   ['Mikä muistijärjestelmä on kapasiteetiltaan rajallinen ja lyhytkestoinen?',['työmuisti','säiliömuisti','proseduraalinen muisti','semanttinen muisti'],0,1,'Työmuisti pitää mielessä vain muutamia asioita kerrallaan.'],
   ['Mikä opiskelutapa parantaa muistamista tutkimusten mukaan tehokkaimmin?',['uudelleenlukeminen','itsensä testaaminen ja hajautettu kertaus','alleviivaus','yhden illan pänttäys'],1,2,'Testausvaikutus ja hajautettu harjoittelu vahvistavat pitkäkestoista muistia.'],
   ['Pavlovin koirat oppivat klassisessa ehdollistumisessa yhdistämään',['kellon äänen ja ruoan','palkkion ja käytöksen','rangaistuksen ja virheen','valon ja kivun'],0,1,'Neutraali ärsyke alkoi ennakoida ruokaa ja laukaista syljenerityksen.']]}]},
 { code:'PS2', name:'Kehittyvä ihminen', chapters:[
  { name:'Lapsuus ja nuoruus', qs:[
   ['Kuka kehitti kognitiivisen kehityksen vaiheteorian?',['Jean Piaget','Sigmund Freud','B. F. Skinner','Erik Erikson'],0,1,'Piaget jakoi kognitiivisen kehityksen neljään vaiheeseen.'],
   ['Mitä tarkoittaa kiintymyssuhde?',['lapsen ja hoivaajan välistä tunnesidettä','koulumenestystä','aikuisiän ystävyyttä','geeniperimää'],0,1,'Bowlbyn ja Ainsworthin tutkima varhainen tunneside.'],
   ['Mikä aivojen osa kypsyy viimeisenä, jopa noin 25 ikävuoteen asti?',['aivorunko','otsalohkon etuosa','pikkuaivot','näköaivokuori'],1,2,'Otsalohkon etuosa vastaa toiminnanohjauksesta ja impulssien säätelystä.']]},
  { name:'Identiteetti', qs:[
   ['Kenen teoriassa nuoruuden kehitystehtävä on identiteetti vastaan roolihajaannus?',['Erik Erikson','Jean Piaget','Lev Vygotski','Ivan Pavlov'],0,2,'Eriksonin psykososiaalisen kehityksen teoria.'],
   ['Mitä Marcian teoriassa tarkoittaa saavutettu identiteetti?',['ei etsintää eikä sitoutumista','etsinnän jälkeen syntynyttä sitoutumista','sitoutumista ilman etsintää','jatkuvaa etsintää'],1,3,'Marcian identiteettiasemat: hajanainen, omaksuttu, moratorio ja saavutettu.'],
   ['Mitä tarkoittaa minäpystyvyys (self-efficacy)?',['uskoa omiin kykyihin suoriutua tehtävästä','itsekkyyttä','älykkyysosamäärää','muiden arvostusta'],0,2,'Banduran käsite, joka vaikuttaa motivaatioon ja sinnikkyyteen.']]}]}]},
{ id:'fi', code:'FI', name:'Filosofia', short:'Filosofia', color:'#495057', courses:[
 { code:'FI1', name:'Johdatus filosofiseen ajatteluun', chapters:[
  { name:'Logiikka ja argumentaatio', qs:[
   ['Mikä on deduktiivisen päättelyn tunnusmerkki?',['johtopäätös seuraa välttämättä premisseistä','johtopäätös on todennäköinen','päättely perustuu havaintoihin','päättely perustuu tunteisiin'],0,2,'Pätevässä deduktiossa tosista premisseistä seuraa välttämättä tosi johtopäätös.'],
   ['"Kaikki ihmiset ovat kuolevaisia. Sokrates on ihminen. Siis Sokrates on kuolevainen." Mikä tämä on?',['induktio','syllogismi','kehäpäätelmä','analogia'],1,1,'Klassinen aristoteelinen syllogismi.'],
   ['Mikä on kehäpäätelmä?',['johtopäätös oletetaan jo premisseissä','esitetään kaksi vaihtoehtoa','vedotaan auktoriteettiin','yleistetään yhdestä tapauksesta'],0,2,'Väite perustellaan itsellään.']]},
  { name:'Tieto-oppi', qs:[
   ['Mikä on Platonilta periytyvä tiedon määritelmä?',['tosi, perusteltu uskomus','mikä tahansa mielipide','havainto','tunne'],0,1,'Tieto on hyvin perusteltu tosi uskomus. Gettier kyseenalaisti määritelmän 1963.'],
   ['Kuka esitti lauseen "Ajattelen, siis olen"?',['John Locke','René Descartes','David Hume','Immanuel Kant'],1,1,'Descartes: cogito, ergo sum.'],
   ['Empirismin mukaan tieto perustuu ensisijaisesti',['järkeen','aistikokemukseen','ilmestykseen','intuitioon'],1,2,'Esimerkiksi Locke ja Hume. Rationalismi korostaa järkeä.']]}]},
 { code:'FI2', name:'Etiikka', chapters:[
  { name:'Etiikan teoriat', qs:[
   ['Mikä etiikan teoria arvioi tekoa sen seurausten perusteella?',['velvollisuusetiikka','seurausetiikka (utilitarismi)','hyve-etiikka','sopimusetiikka'],1,1,'Utilitarismi tavoittelee suurinta hyvää suurimmalle määrälle.'],
   ['Kantin kategorinen imperatiivi kehottaa toimimaan',['hyödyn maksimoimiseksi','sellaisen maksiimin mukaan, jonka voisit tahtoa yleiseksi laiksi','tunteiden mukaan','aina lain mukaan'],1,2,'Kantin velvollisuusetiikan perusperiaate.'],
   ['Kuka on hyve-etiikan klassinen edustaja?',['Aristoteles','Jeremy Bentham','Immanuel Kant','Thomas Hobbes'],0,2,'Aristoteleen Nikomakhoksen etiikka korostaa kohtuullisuutta hyveenä.']]},
  { name:'Soveltava etiikka', qs:[
   ['Mitä spesismi tarkoittaa eläinetiikassa?',['lajien tasa-arvoa','oman lajin moraalista suosimista','kasvissyöntiä','eläinten luokittelua'],1,2,'Peter Singerin käsite, jota hän vertaa rasismiin.'],
   ['Mitä tietämättömyyden verho tarkoittaa Rawlsin teoriassa?',['oikeudenmukaisuuden periaatteet valitaan tietämättä omaa asemaa','tieteen rajoja','uskonnon käsitettä','yksityisyyden suojaa'],0,3,'Rawls: oikeudenmukaisuus reiluutena.'],
   ['Mikä on bioetiikan keskeinen periaate?',['autonomian kunnioittaminen','voiton maksimointi','kaiken salassapito','perinteen noudattaminen'],0,1,'Periaatteita ovat autonomia, hyvän tekeminen, vahingon välttäminen ja oikeudenmukaisuus.']]}]}]},
{ id:'ue', code:'UE/ET', name:'Uskonto ja elämänkatsomustieto', short:'Uskonto / ET', color:'#e67700', courses:[
 { code:'UE1', name:'Uskonto ilmiönä', chapters:[
  { name:'Maailmanuskonnot', qs:[
   ['Mikä on islamin pyhä kirja?',['Toora','Koraani','Veda','Tripitaka'],1,1,'Koraani on islamin pyhä kirja.'],
   ['Mikä uskonto perustuu Siddhartha Gautaman opetuksiin?',['hindulaisuus','buddhalaisuus','jainalaisuus','sikhiläisyys'],1,1,'Siddhartha Gautama tunnetaan Buddhana.'],
   ['Mitkä ovat niin sanotut abrahamilaiset uskonnot?',['juutalaisuus, kristinusko ja islam','hindulaisuus ja buddhalaisuus','shinto ja taolaisuus','kaikki uskonnot'],0,2,'Ne jäljittävät perinteensä Abrahamiin.']]},
  { name:'Uskonnot Suomessa', qs:[
   ['Mikä on Suomen suurin uskonnollinen yhdyskunta?',['ortodoksinen kirkko','evankelis-luterilainen kirkko','katolinen kirkko','helluntaiseurakunta'],1,1,'Noin kaksi kolmasosaa suomalaisista kuuluu evankelis-luterilaiseen kirkkoon.'],
   ['Minä vuonna Suomessa tuli voimaan ensimmäinen uskonnonvapauslaki?',['1809','1923','1995','2003'],1,3,'Ensimmäinen uskonnonvapauslaki tuli voimaan 1923, nykyinen 2003.'],
   ['Kuka käänsi Uuden testamentin suomeksi 1548?',['Mikael Agricola','Martti Luther','H. G. Porthan','Elias Lönnrot'],0,1,'Agricolan Se Wsi Testamenti ilmestyi vuonna 1548.']]}]},
 { code:'ET1', name:'Minä ja hyvä elämä', chapters:[
  { name:'Hyvä elämä', qs:[
   ['Mitä tarkoittaa eudaimonia?',['hyvää ja kukoistavaa elämää','rikkautta','nautintoa hetkessä','uskonnollista pelastusta'],0,2,'Aristoteleen käsite elämästä, jossa ihminen toteuttaa parhaita kykyjään.'],
   ['Mitä hedonismi pitää hyvänä?',['nautintoa ja kärsimyksen välttämistä','velvollisuutta','velvollisuuden täyttämistä sääntöjen mukaan','yhteisön etua'],0,1,'Hedonismin mukaan nautinto on itseisarvoista.'],
   ['Mitä tarkoittaa sekulaari?',['uskonnollista','maallista, uskonnosta riippumatonta','uskonnollista, perinteistä ja kirkollista','perinteistä'],1,1,'Sekularisaatio on uskonnon vaikutuksen vähenemistä yhteiskunnassa.']]},
  { name:'Katsomukset ja ihmisoikeudet', qs:[
   ['Mikä on agnostikon kanta jumalan olemassaoloon?',['uskoa yhteen jumalaan','näkemystä, ettei jumalan olemassaoloa voi tietää','jumalan kieltämistä','jumalan olemassaolon kieltämistä varmana tietona'],1,2,'Agnostikko pitää kysymystä tiedollisesti ratkaisemattomana.'],
   ['Mitä sekulaari humanismi painottaa?',['ihmisarvoa ja järkeä','yliluonnollista ilmoitusta','valtion etua','perinteiden muuttumattomuutta'],0,1,'Humanismi korostaa ihmisen arvoa ja kriittistä ajattelua.'],
   ['Minä vuonna YK hyväksyi ihmisoikeuksien yleismaailmallisen julistuksen?',['1918','1945','1948','1989'],2,2,'Julistus hyväksyttiin 10.12.1948.']]}]}]},
{ id:'te', code:'TE', name:'Terveystieto', short:'Terveystieto', color:'#0b7285', courses:[
 { code:'TE1', name:'Terveyden perusteet', chapters:[
  { name:'Uni ja palautuminen', qs:[
   ['Kuinka paljon unta nuori tarvitsee suositusten mukaan yössä?',['5–6 h','8–10 h','11–12 h','4 h'],1,1,'Nuorille suositellaan noin 8–10 tuntia unta.'],
   ['Missä univaiheessa nähdään tyypillisesti eläviä unia?',['REM-unessa','nukahtamisvaiheessa','syvässä unessa','valveilla'],0,1,'REM-unessa aivot ovat aktiivisia ja unet eläviä.'],
   ['Mikä hormoni säätelee unirytmiä ja erittyy pimeässä?',['adrenaliini','melatoniini','insuliini','kortisoli'],1,2,'Illan sininen valo voi vähentää melatoniinin eritystä.']]},
  { name:'Ravitsemus', qs:[
   ['Mikä ravintoaine on elimistön ensisijainen energianlähde?',['proteiini','hiilihydraatti','vesi','kivennäisaine'],1,1,'Hiilihydraatit, erityisesti glukoosi.'],
   ['Mitä lautasmallissa on puolet lautasesta?',['perunaa','kasviksia','lihaa','leipää'],1,1,'Puolet kasviksia, neljännes hiilihydraatteja ja neljännes proteiinia.'],
   ['Mistä D-vitamiinia saadaan erityisesti?',['auringonvalosta ja kalasta','sokerista','kahvista','vedestä'],0,2,'Suomessa D-vitamiiniin kiinnitetään huomiota pimeän ajan vuoksi.']]}]},
 { code:'TE2', name:'Terveys, yhteisöt ja yhteiskunta', chapters:[
  { name:'Mielenterveys', qs:[
   ['Mitä tarkoittaa resilienssi?',['kykyä selviytyä vastoinkäymisistä','sairautta','lääkitystä','perinnöllisyyttä'],0,2,'Psyykkinen kestävyys ja palautumiskyky.'],
   ['Mikä on hyvä keino stressin hallintaan?',['univaje','säännöllinen liikunta ja lepo','energiajuomat','eristäytyminen'],1,1,'Liikunta, uni ja sosiaaliset suhteet tukevat palautumista.'],
   ['Keneen lukiolainen voi ottaa yhteyttä jatkuvan ahdistuksen vuoksi?',['opiskeluhuollon kuraattoriin tai psykologiin','vain kavereihin','ei kehenkään','pelkästään rehtoriin'],0,1,'Lukioissa on maksuttomia opiskeluhuollon palveluja.']]},
  { name:'Terveydenhuolto', qs:[
   ['Mikä on Suomen yleinen hätänumero?',['100','112','911','999'],1,1,'112 on yleinen hätänumero koko EU:ssa.'],
   ['Mitä rokotekattavuus tarkoittaa?',['rokotettujen osuutta väestöstä','rokotteen hintaa','rokotteen vaikutusaikaa','sivuvaikutusten määrää'],0,2,'Korkea kattavuus luo laumasuojaa.'],
   ['Mikä on hyvinvointialue?',['alue, joka järjestää sosiaali- ja terveyspalvelut','yksityinen sairaala','kuntosali','lääkeyhtiö'],0,2,'Hyvinvointialueet aloittivat toimintansa vuonna 2023.']]}]}]}
],
players: [
 ['Aleksi Korhonen','Tampere'],['Emma Nieminen','Espoo'],['Onni Mäkinen','Oulu'],['Aino Hämäläinen','Turku'],['Leo Laine','Helsinki'],
 ['Sofia Heikkinen','Jyväskylä'],['Eino Koskinen','Lahti'],['Helmi Järvinen','Kuopio'],['Väinö Lehtonen','Vaasa'],['Ella Lehtinen','Pori'],
 ['Elias Saarinen','Joensuu'],['Olivia Salminen','Rovaniemi'],['Oliver Heinonen','Hämeenlinna'],['Lilja Niemi','Kotka'],['Toivo Heikkilä','Seinäjoki'],
 ['Isla Kinnunen','Mikkeli'],['Leevi Salonen','Porvoo'],['Veera Turunen','Kokkola'],['Niilo Rantanen','Lappeenranta'],['Siiri Laaksonen','Kajaani'],
 ['Eetu Karjalainen','Savonlinna'],['Pihla Jokinen','Rauma'],['Joel Mattila','Salo'],['Kerttu Savolainen','Iisalmi'],['Aaro Lahtinen','Kerava'],
 ['Hilla Ahonen','Vantaa'],['Kasper Ojala','Tornio'],['Enni Leinonen','Raahe'],['Veeti Hiltunen','Forssa'],['Iida Miettinen','Imatra'],
 ['Rasmus Peltonen','Kemi'],['Nella Vainio','Loviisa'],['Lenni Hirvonen','Kouvola'],['Aada Toivonen','Nokia'],['Daniel Koivisto','Kangasala']
],
friends: ['Emma Nieminen','Helmi Järvinen','Elias Saarinen','Pihla Jokinen','Joel Mattila','Siiri Laaksonen','Leevi Salonen'],
shop: [
 { id:'frame-copper', type:'frame', name:'Kuparikehys', price:150, rarity:'Tavallinen', color:'#c4703c', desc:'Lämmin metallikehys profiilikuvalle.' },
 { id:'frame-aurora', type:'frame', name:'Revontulikehys', price:450, rarity:'Harvinainen', color:'#2fe3b5', desc:'Vihreä–violetti liukuvärikehys.' },
 { id:'frame-gold', type:'frame', name:'Kultakehys', price:900, rarity:'Eeppinen', color:'#f2b705', desc:'Kiiltävä kehys kymmenen parhaan pelaajille.' },
 { id:'title-pi', type:'title', name:'Piin ystävä', price:200, rarity:'Tavallinen', desc:'Titteli nimesi alle tulostaululla.' },
 { id:'title-chem', type:'title', name:'Kemian velho', price:350, rarity:'Harvinainen', desc:'Titteli nimesi alle tulostaululla.' },
 { id:'title-yo', type:'title', name:'Tuleva ylioppilas', price:600, rarity:'Eeppinen', desc:'Titteli nimesi alle tulostaululla.' },
 { id:'color-blueberry', type:'color', name:'Mustikka', price:120, rarity:'Tavallinen', color:'#4b4fd1', desc:'Avatarin väriteema.' },
 { id:'color-cloudberry', type:'color', name:'Lakka', price:120, rarity:'Tavallinen', color:'#f59f00', desc:'Avatarin väriteema.' },
 { id:'color-spruce', type:'color', name:'Kuusi', price:180, rarity:'Harvinainen', color:'#2b8a3e', desc:'Avatarin väriteema.' },
 { id:'color-lake', type:'color', name:'Järvi', price:180, rarity:'Harvinainen', color:'#1c7ed6', desc:'Avatarin väriteema.' },
 { id:'boost-xp', type:'boost', name:'Tupla-XP', price:300, rarity:'Tehoste', desc:'Kaksinkertainen XP seuraaviin 3 visaan.' },
 { id:'hint-5050', type:'hint', name:'50/50-vihje ×3', price:150, rarity:'Tehoste', desc:'Poistaa kaksi väärää vaihtoehtoa. Käytä visan aikana.' }
]
};
