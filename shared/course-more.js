/* More questions (2026-12-15): extra questions at the end of every chapter of the hand-written subjects, including the
   review courses (course-review.js). Upper-secondary level (LOPS 2021), a mix of recall and application, difficulty 1–3.
   Load after course-review.js and before course-math.js / engine.js. Question ids are positional (engine.js: chapter id +
   index), so questions go only at chapter ends: M(code, n, qs) appends to chapter n (1-based) of the complete course `code`
   and skips a question whose text the chapter already has. Q(question, [correct, ...distractors], difficulty, explanation
   in Finnish); Q() moves the correct answer to a position derived from the question text. Math, physics and chemistry are
   generated (tools/math, tools/phys, tools/chem), so they are not here. */
(function () {
const hash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
const Q = (q, opts, d, e) => {
  const k = hash(q) % opts.length, a = opts.slice(1);
  a.splice(k, 0, opts[0]);
  return [q, a, k, d, e];
};
const M = (code, n, qs) => {
  let c = null;
  OP.DATA.subjects.forEach(s => s.courses.forEach(x => { if (x.code === code && x.complete) c = x; }));
  const ch = c && c.chapters[n - 1];
  if (!ch || !ch.qs) { console.warn('course-more: unknown chapter', code, n); return; }
  const have = new Set(ch.qs.map(q => q[0]));
  qs.forEach(q => { if (!have.has(q[0])) { ch.qs.push(q); have.add(q[0]); } else (OP.moreSkipped = OP.moreSkipped || []).push(code + ' ' + n + ': ' + q[0]); });
};

/* ---------- Historia ---------- */
M('HI1', 1, [
  Q('Mikä seuraavista on historiantutkimuksen kannalta jäänne eikä kertova lähde?', ['keskiaikaisen kylän paikalta kaivettu saviastia', 'kronikoitsijan kirjoittama kuvaus taistelusta', 'sotilaan muistelmateos sodan tapahtumista', 'sanomalehden uutinen vaalien tuloksesta'], 1, 'Jäänne on menneisyydestä säilynyt esine tai jälki, joka ei ole syntynyt kertomaan tapahtumista. Kertova lähde kuvaa tapahtumia tarkoituksellisesti.'),
  Q('Miksi historiantutkija kysyy lähteestä, milloin ja kenelle se on laadittu?', ['ajankohta ja vastaanottaja vaikuttavat siihen, mitä lähteessä kerrotaan ja miten', 'vanhemmat lähteet ovat aina luotettavampia kuin uudemmat lähteet', 'lähteen arvo riippuu ainoastaan sen pituudesta, kielestä ja siitä, onko se painettu vai käsin kirjoitettu', 'vastaanottajan tunteminen kertoo lähteen tarkan kirjoituspäivän'], 2, 'Ulkoinen ja sisäinen lähdekritiikki selvittävät lähteen syntyolot: kirjoittajan, ajan, paikan, tarkoituksen ja yleisön.')
]);
M('HI1', 2, [
  Q('Mikä seuraavista viljelykasveista kesytettiin Amerikassa eikä Lähi-idässä?', ['maissi', 'vehnä', 'ohra', 'linssi'], 2, 'Maissi jalostettiin Meksikossa teosinte-heinästä. Vehnä, ohra ja linssi kuuluvat hedelmällisen puolikuun ensimmäisiin viljelykasveihin.'),
  Q('Mitä Stonehengen kaltaiset megaliittirakennelmat kertovat varhaisista maanviljely-yhteisöistä?', ['yhteisöt pystyivät järjestämään laajaa yhteistyötä, ja niillä oli yhteisiä rituaaleja', 'ne rakennettiin ensimmäisten kaupunkien puolustusmuureiksi, jotka suojasivat asukkaita vihollisilta', 'ne osoittavat, että rautatyökalut olivat käytössä jo varhaisella kivikaudella', 'ne olivat roomalaisten rakentamia kauppapaikkoja Britannian valloituksen jälkeen'], 2, 'Valtavien kivien kuljettaminen ja pystyttäminen vaati suunnittelua ja monen ihmisen työtä. Rakennelmat liittyivät todennäköisesti uskontoon ja kalenteriin.')
]);
M('HI1', 3, [
  Q('Mitä tarkoittaa vaihdantatalous?', ['tavaroita ja palveluja vaihdetaan suoraan toisiin ilman rahaa', 'kaikki kauppa käydään valtion keskitetysti määräämillä hinnoilla', 'raha on sidottu kultaan, ja setelit voi vaihtaa metalliin', 'ulkomaankauppa on kielletty ja tuotanto kulutetaan kotona'], 1, 'Vaihdantataloudessa esimerkiksi viljaa vaihdetaan kankaaseen. Raha helpottaa kauppaa, koska sitä voi käyttää yleisenä vaihdon välineenä.'),
  Q('Miksi Hansaliitto oli keskiajalla merkittävä Itämeren alueella?', ['saksalaisten kauppakaupunkien liitto hallitsi pitkälti Itämeren ja Pohjanmeren kauppaa', 'se oli Ruotsin kuninkaan perustama sotilasliitto, joka puolusti Itämeren rannikkoa Venäjää vastaan', 'se oli paavin johtama kirkollinen järjestö, joka keräsi kymmenyksiä', 'se oli Novgorodin ruhtinaiden liitto, joka kielsi länsimaisen kaupan'], 2, 'Hansakaupungit, kuten Lyypekki, hallitsivat Itämeren kauppaa 1200–1400-luvuilla, ja hansakauppiailla oli vaikutusvaltaa myös Tukholmassa ja Turussa.')
]);
M('HI1', 4, [
  Q('Mikä oli Kolumbuksen vuoden 1492 matkan alkuperäinen tavoite?', ['löytää läntinen merireitti Aasiaan', 'perustaa siirtokunta Pohjois-Amerikan itärannikolle', 'purjehtia Afrikan eteläkärjen ympäri Intiaan', 'kartoittaa Grönlannin ja Islannin rannikot'], 1, 'Kolumbus uskoi pääsevänsä Aasiaan purjehtimalla länteen. Afrikan kiertämisen reitin avasi Vasco da Gama 1497–1498.'),
  Q('Mitä tarkoitetaan Kolumbuksen vaihdolla?', ['kasvien, eläinten, tautien ja ihmisten leviämistä vanhan ja uuden maailman välillä', 'Espanjan ja Portugalin sopimusta maailman jakamisesta kahtia', 'Kolumbuksen ja alkuperäisasukkaiden välistä ensimmäistä kauppasopimusta', 'eurooppalaisten valuuttojen vaihtamista Amerikan kaivoksista tuotuun hopeaan Sevillan pörssissä'], 2, 'Amerikasta levisivät esimerkiksi peruna ja maissi, Euroopasta hevonen ja isorokko. Taudit tappoivat valtaosan alkuperäisväestöstä.')
]);
M('HI1', 5, [
  Q('Mitä vuoden 1879 elinkeinovapauslaki merkitsi Suomessa?', ['ammattia sai harjoittaa ja yrityksen perustaa ilman ammattikunnan tai viranomaisen lupaa', 'kaikki suuret tehtaat siirtyivät suuriruhtinaskunnan valtion omistukseen', 'lapsityö kiellettiin kokonaan kaikilla teollisuuden aloilla, ja tehtaiden työpäivä lyheni kahdeksaan tuntiin', 'Venäjän ja Suomen välinen kauppa vapautettiin kaikista tulleista'], 2, 'Elinkeinovapaus vauhditti teollistumista ja yritystoimintaa. Aiemmin kauppaa ja käsityötä säännelivät tiukasti kaupunkien porvarisoikeudet ja ammattikunnat.'),
  Q('Miksi teollistuminen kiihdytti kaupungistumista?', ['tehtaat keskittyivät kaupunkeihin ja maatalouden tehostuminen vapautti työvoimaa maaseudulta', 'kaupungeissa asuminen oli terveellisempää ja halvempaa kuin maaseudulla koko 1800-luvun ajan', 'kaupungeissa asuminen oli terveellisempää kuin maaseudulla 1800-luvulla', 'valtiot kielsivät maanviljelyn kaupunkien lähellä ja maksoivat muuttoavustuksia kaikille maalaisille'], 2, 'Työ siirtyi tehtaisiin, ja maaseudun liikaväestö muutti kaupunkeihin. Kaupungeissa asumisolot olivat aluksi usein ahtaita ja epäterveellisiä.')
]);
M('HI1', 6, [
  Q('Mitä tarkoitetaan väestöllisellä siirtymällä (demografisella transitiolla)?', ['kuolleisuus laskee ensin ja syntyvyys myöhemmin, joten väestö kasvaa välivaiheessa nopeasti', 'syntyvyys ja kuolleisuus nousevat samanaikaisesti teollistumisen myötä', 'syntyvyys laskee ensin ja kuolleisuus vasta myöhemmin, joten väestö pienenee välivaiheessa nopeasti', 'kuolleisuus nousee, kun väestö vanhenee ja syntyvyys pysyy ennallaan'], 2, 'Ravinto, hygienia ja lääketiede alensivat kuolleisuutta. Syntyvyys laski vasta myöhemmin, kun kaupungistuminen ja koulutus muuttivat perheiden tarpeita.'),
  Q('Mikä oli vuoden 1929 Wall Streetin pörssiromahduksen keskeinen seuraus?', ['maailmanlaajuinen lama, jossa työttömyys ja konkurssit lisääntyivät', 'Yhdysvaltojen talous kasvoi nopeasti seuraavan vuosikymmenen ajan', 'kansainvälinen kauppa vapautui, kun valtiot poistivat yhdessä kaikki tullinsa ja tuontikiintiönsä', 'kultakanta otettiin ensimmäistä kertaa käyttöön Euroopassa'], 1, 'Pulakausi levisi Yhdysvalloista Eurooppaan, ja valtiot nostivat tullejaan. Lama lisäsi myös poliittista radikalismia.')
]);
M('HI2', 1, [
  Q('Mitä tarkoittaa voimatasapainopolitiikka kansainvälisissä suhteissa?', ['valtiot pyrkivät estämään yhden valtion nousun ylivoimaiseksi liittoutumalla', 'kaikki valtiot luopuvat asevoimistaan yhteisellä sopimuksella', 'suurin valtio päättää yksin muiden valtioiden asioista, ja pienemmät hyväksyvät sen johtoaseman', 'valtiot pysyttelevät erillään kaikesta kansainvälisestä yhteistyöstä'], 2, 'Esimerkiksi Wienin kongressin (1815) jälkeinen järjestys perustui suurvaltojen tasapainoon.'),
  Q('Mitä kollektiivisen turvallisuuden periaate tarkoittaa?', ['järjestön jäsenet sitoutuvat toimimaan yhdessä jäsenvaltioon kohdistuvaa hyökkäystä vastaan', 'jokainen valtio huolehtii turvallisuudestaan yksin ilman liittolaisia', 'suurvallat jakavat maailman keskenään vaikutuspiireihin, joissa kukin vastaa omasta alueestaan yksin', 'pienet valtiot luopuvat omasta ulkopolitiikastaan suurvaltojen hyväksi'], 2, 'Kollektiivinen turvallisuus oli Kansainliiton ja myöhemmin YK:n perusajatus. Se toimii vain, jos jäsenet ovat valmiita yhteisiin toimiin.')
]);
M('HI2', 2, [
  Q('Mikä oli Kongon vapaavaltion erityispiirre Afrikan siirtomaiden joukossa?', ['se oli Belgian kuninkaan Leopold II:n henkilökohtaista omaisuutta', 'se oli Afrikan ainoa alue, jota ei koskaan kolonisoitu', 'se oli Saksan suurin ja väkirikkain siirtomaa Itä-Afrikan rannikolla', 'se oli brittien ja buurien yhdessä hallitsema alue'], 3, 'Leopold II hallitsi Kongoa 1885–1908 omana alueenaan. Kumintuotannon julmuudet johtivat kansainväliseen arvosteluun, ja Belgian valtio otti alueen haltuunsa.'),
  Q('Mikä seuraavista oli imperialismin taloudellinen motiivi?', ['raaka-aineiden ja markkinoiden hankkiminen teollisuudelle', 'kristinuskon levittäminen lähetystyöllä', 'kansallisen arvovallan kasvattaminen muihin suurvaltoihin nähden', 'sotilastukikohtien perustaminen tärkeille merireiteille'], 1, 'Teollisuusmaat tarvitsivat puuvillaa, kumia ja metalleja sekä uusia markkinoita. Muut vaihtoehdot ovat uskonnollisia, poliittisia ja strategisia motiiveja.')
]);
M('HI2', 3, [
  Q('Mikä oli Saksan Schlieffenin suunnitelman ajatus?', ['lyödä Ranska nopeasti Belgian kautta ennen kääntymistä Venäjää vastaan', 'hyökätä ensin Venäjälle ja puolustautua lännessä koko sodan ajan', 'saartaa Britannian satamat sukellusveneillä heti sodan alussa ja nälkiinnyttää saarivaltion', 'antaa Itävalta-Unkarin valloittaa Serbia ennen sodanjulistuksia'], 2, 'Suunnitelma pyrki välttämään kahden rintaman sodan. Belgian puolueettomuuden loukkaaminen toi Britannian sotaan, ja länsirintama juuttui asemasodaksi.'),
  Q('Mikä oli Saksan hyperinflaation (1923) keskeinen syy?', ['valtio painoi rahaa maksaakseen menojaan Ruhrin miehityksen ja sotakorvausten paineessa', 'Wall Streetin pörssiromahdus sai amerikkalaiset vetämään lainansa Saksasta', 'Saksa otti käyttöön kultakannan ja harjoitti hyvin tiukkaa rahapolitiikkaa', 'Saksa joutui maksamaan Kansainliitolle niin suuria jäsenmaksuja, että valtion kassa tyhjeni'], 3, 'Rahan arvo romahti, ja keskiluokan säästöt menettivät arvonsa. Pörssiromahdus tapahtui vasta 1929, ja Saksa liittyi Kansainliittoon 1926.')
]);
M('HI2', 4, [
  Q('Mitä Jaltan konferenssissa (helmikuu 1945) sovittiin?', ['Saksan jakamisesta miehitysvyöhykkeisiin ja sodanjälkeisen Euroopan järjestelyistä', 'Puolan jakamisesta Saksan ja Neuvostoliiton kesken salaisella lisäpöytäkirjalla etupiireihin', 'Japanin antautumisehdoista, keisarin asemasta ja Japanin miehityksen järjestämisestä vyöhykkeisiin', 'Yhdysvaltojen sodanjulistuksesta Saksalle'], 2, 'Rooseveltin, Churchillin ja Stalinin kokouksessa sovittiin myös YK:n perustamisesta ja Neuvostoliiton liittymisestä sotaan Japania vastaan.'),
  Q('Mikä oli Midwayn taistelun (1942) merkitys Tyynenmeren sodassa?', ['Japani menetti neljä lentotukialusta, ja aloite siirtyi Yhdysvalloille', 'Britannia voitti Saksan ja Italian joukot Pohjois-Afrikassa El Alameinin taistelussa', 'Japani valtasi Havaijin saaret ja pystyi uhkaamaan suoraan Yhdysvaltojen länsirannikkoa', 'Neuvostoliitto liittyi sotaan Japania vastaan Mantšuriassa'], 2, 'Kesäkuun 1942 taistelun jälkeen Japani oli enimmäkseen puolustuskannalla. Neuvostoliitto julisti sodan Japanille vasta elokuussa 1945.')
]);
M('HI2', 5, [
  Q('Mitä Brežnevin oppi tarkoitti kylmän sodan aikana?', ['Neuvostoliitto saattoi puuttua liittolaistensa asioihin, jos sosialismi oli niissä uhattuna', 'Neuvostoliitto vähentää ydinaseitaan samaan tahtiin Yhdysvaltojen kanssa', 'Itä-Euroopan maat saavat valita vapaasti oman talousjärjestelmänsä ja erota Varsovan liitosta halutessaan', 'Neuvostoliitto tukee siirtomaiden itsenäistymistä vain rauhanomaisin keinoin'], 3, 'Oppi muotoiltiin Prahan kevään kukistamisen (1968) jälkeen. Gorbatšov luopui siitä 1980-luvun lopulla.'),
  Q('Mitä Solidaarisuus-liike edusti Puolassa 1980-luvulla?', ['riippumatonta ammattiliittoa, josta kasvoi kommunistihallinnon vastainen kansanliike', 'Puolan kommunistisen puolueen virallista nuorisojärjestöä', 'Neuvostoliiton armeijan tukemaa sotilasjuntaa, joka kaappasi vallan Varsovassa', 'katolisen kirkon perustamaa puoluetta, joka johti Puolan hallitusta koko 1980-luvun ajan'], 2, 'Lech Wałęsan johtama liike syntyi Gdańskin telakoilla 1980. Puolan neuvottelut 1989 aloittivat Itä-Euroopan kommunististen hallintojen kaatumisen.')
]);
M('HI2', 6, [
  Q('Mitä Suezin kriisi (1956) osoitti?', ['Britannian ja Ranskan oli vetäydyttävä, sillä vanhojen siirtomaavaltojen asema oli heikentynyt', 'Egypti menetti kanavan pysyvästi Britannian hallintaan', 'Israel ja Egypti solmivat sotilasliiton, jolla ne torjuivat Neuvostoliiton pyrkimykset Lähi-idässä yhdessä', 'Neuvostoliitto miehitti Egyptin ja otti kanavan hallintaansa, jolloin länsimaiden laivaliikenne katkesi vuosiksi'], 3, 'Egypti kansallisti Suezin kanavan. Britannian, Ranskan ja Israelin hyökkäys keskeytyi Yhdysvaltojen ja Neuvostoliiton painostukseen.'),
  Q('Mikä oli liittoutumattomien maiden liikkeen tavoite kylmän sodan aikana?', ['pysyä erillään kummastakin supervaltablokista ja ajaa kehittyvien maiden etuja', 'liittyä yhdessä Natoon Neuvostoliiton uhkaa vastaan', 'perustaa kehittyville maille yhteinen valuutta ja sisämarkkinat Euroopan talousyhteisön mallin mukaan', 'tukea Neuvostoliittoa kaikissa YK:n äänestyksissä'], 2, 'Liike sai alkunsa Bandungin konferenssista (1955) ja Belgradista (1961); siinä olivat mukana esimerkiksi Intia, Egypti ja Jugoslavia.')
]);
M('HI3', 1, [
  Q('Missä Suomen asema autonomisena suuriruhtinaskuntana vahvistettiin vuonna 1809?', ['Porvoon valtiopäivillä', 'Haminan rauhassa Tukholmassa', 'Turun linnassa senaatin istunnossa', 'Pietarin keisarillisessa hovissa'], 1, 'Aleksanteri I lupasi Porvoossa pitää voimassa Suomen uskonnon, perustuslait ja säätyjen oikeudet. Haminan rauha solmittiin myöhemmin samana vuonna.'),
  Q('Mitä tarkoitettiin ensimmäisellä sortokaudella (1899–1905)?', ['Venäjä pyrki yhdenmukaistamaan Suomen hallintoa helmikuun manifestin kaltaisin toimin', 'Suomi sai oman eduskunnan ja yleisen äänioikeuden', 'Ruotsi yritti valloittaa Suomen takaisin Venäjältä', 'Suomen markka korvattiin ruplalla, ja kaikki suomenkieliset koulut muutettiin venäjänkielisiksi samana vuonna'], 2, 'Helmikuun manifesti (1899) antoi keisarille vallan säätää lakeja ohi Suomen säätyjen. Vastarintana kerättiin suuri adressi.')
]);
M('HI3', 2, [
  Q('Mitä heimosodilla tarkoitetaan Suomen historiassa (1918–1922)?', ['suomalaisten vapaaehtoisten retkiä Itä-Karjalaan ja Viroon sukukansojen tueksi', 'Suomen ja Ruotsin välisiä taisteluita Ahvenanmaan omistuksesta', 'punaisten ja valkoisten välisiä taisteluita, jotka jatkuivat Tampereen ympäristössä vielä 1920-luvulla', 'saamelaisten kapinoita valtion maanomistusta vastaan Lapissa'], 3, 'Heimosodissa tavoiteltiin esimerkiksi Itä-Karjalan liittämistä Suomeen. Ne päättyivät tuloksettomina, ja Itä-Karjala jäi Neuvosto-Venäjälle.'),
  Q('Mikä seuraavista oli vuoden 1918 sisällissodan taustatekijä?', ['valtatyhjiö Venäjän vallankumousten jälkeen ja jyrkät yhteiskunnalliset jännitteet', 'Ruotsin hyökkäys Ahvenanmaalle ja Länsi-Suomeen', 'Suomen liittyminen Kansainliittoon jo ennen itsenäistymistä, mikä jakoi kansan kahteen leiriin', 'Saksan vaatimus Suomen liittämisestä keisarikuntaansa'], 2, 'Järjestysvallan hajoaminen, elintarvikepula, torpparikysymys ja suojeluskuntien sekä punakaartien aseistautuminen kärjistivät tilanteen.')
]);
M('HI3', 3, [
  Q('Mitä Lapuan liike vaati 1930-luvun alussa?', ['kommunistisen toiminnan kieltämistä', 'Suomen liittymistä Neuvostoliittoon', 'monarkian palauttamista ja Saksan prinssiä kuninkaaksi', 'kieltolain säätämistä'], 1, 'Liike painosti eduskuntaa säätämään kommunistilait (1930). Sen toiminta radikalisoitui ja päättyi Mäntsälän kapinaan 1932.'),
  Q('Miksi vuoden 1919 hallitusmuoto antoi presidentille vahvan aseman?', ['kompromissina tasavallan ja monarkian kannattajien välillä', 'koska Neuvosto-Venäjä vaati sitä Tarton rauhassa', 'koska eduskunta oli lakkautettu sisällissodan jälkeen', 'koska Saksan keisari nimitti Suomen ensimmäisen presidentin'], 3, 'Monarkistit hyväksyivät tasavallan, kun presidentille annettiin laajat valtaoikeudet esimerkiksi ulkopolitiikassa ja hallituksen nimittämisessä.')
]);
M('HI3', 4, [
  Q('Mikä sopimus päätti talvisodan maaliskuussa 1940?', ['Moskovan rauha', 'Pariisin rauha', 'Tarton rauha', 'Moskovan välirauha'], 1, 'Moskovan rauhassa 13.3.1940 Suomi luovutti muun muassa Karjalan kannaksen ja Viipurin. Moskovan välirauha 1944 päätti jatkosodan.'),
  Q('Mitkä velvoitteet Suomi sai syyskuun 1944 välirauhassa?', ['saksalaisjoukkojen karkottamisen, alueluovutukset ja sotakorvaukset', 'liittymisen Varsovan liittoon ja yhteisen armeijan perustamisen', 'koko Lapin ja Pohjois-Pohjanmaan luovuttamisen Neuvostoliitolle ja yhteisen hallinnon perustamisen', 'sotilasliiton solmimisen Saksan kanssa'], 2, 'Välirauha johti Lapin sotaan saksalaisia vastaan. Lisäksi Porkkala vuokrattiin tukikohdaksi ja sotasyylliset tuomittiin.')
]);
M('HI3', 5, [
  Q('Mikä oli YYA-sopimuksen (1948) keskeinen sisältö?', ['Suomi torjuu hyökkäyksen Neuvostoliittoon alueensa kautta tarvittaessa Neuvostoliiton avulla', 'Suomi liittyy Varsovan liittoon täysjäsenenä', 'Neuvostoliitto palauttaa Karjalan Suomelle', 'Suomi sitoutuu olemaan käymättä kauppaa länsimaiden kanssa ja siirtää ulkomaankauppansa kokonaan itään'], 2, 'Sopimus oli voimassa vuoteen 1992. Se määritti Suomen idänsuhteita koko kylmän sodan ajan.'),
  Q('Mitä noottikriisi (1961) osoitti Suomen asemasta kylmässä sodassa?', ['Neuvostoliitto pystyi painostamaan Suomen sisäpolitiikkaa sotilaallisten konsultaatioiden uhalla', 'Suomi pystyi irtautumaan YYA-sopimuksesta yksipuolisesti', 'Yhdysvallat takasi Suomen puolueettomuuden sotilaallisesti', 'Suomi pystyi liittymään Euroopan talousyhteisöön ilman Neuvostoliiton vastustusta tai muita poliittisia seurauksia'], 3, 'Neuvostoliiton nootti ehdotti sotilaallisia neuvotteluja. Kriisin aikana presidentinvaalien vastaehdokas Olavi Honka vetäytyi, ja Kekkonen valittiin uudelleen.')
]);
M('HI3', 6, [
  Q('Mikä oli 1990-luvun alun laman keskeinen syy Suomessa?', ['rahoitusmarkkinoiden vapauttamisen ylikuumentama talous ja Neuvostokaupan romahdus', 'Suomen liittyminen euroon vuonna 1990', 'öljyn maailmanmarkkinahinnan romahdus, joka johtui Persianlahden sodan päättymisestä ja Opecin hajoamisesta', 'teollisuuden kansallistaminen valtion omistukseen'], 2, 'Velkaantuminen ja kuplatalous puhkesivat, idänkauppa romahti ja markka devalvoitiin. Työttömyys nousi lähes 20 prosenttiin.'),
  Q('Mitä vuonna 2000 voimaan tullut perustuslaki muutti Suomen poliittisessa järjestelmässä?', ['eduskunnan ja hallituksen asema vahvistui presidentin vallan kustannuksella', 'naiset saivat ensimmäistä kertaa äänioikeuden ja vaalikelpoisuuden valtiollisissa vaaleissa', 'Suomesta tuli tasavalta, ja monarkia lakkautettiin lopullisesti', 'kunnallinen itsehallinto lakkautettiin ja kunnat yhdistettiin'], 2, 'Uudistus jatkoi 1980–1990-luvuilla alkanutta parlamentarismin vahvistamista. Presidentti johtaa ulkopolitiikkaa yhdessä valtioneuvoston kanssa.')
]);
M('HI4', 1, [
  Q('Mikä oli Ateenan suoran demokratian keskeinen piirre?', ['täysivaltaiset kansalaiset päättivät asioista itse kansankokouksessa', 'kansa valitsi edustajat, jotka päättivät kaikista asioista', 'kaikki kaupungin asukkaat, myös naiset, orjat ja ulkomaalaiset, saivat äänestää kansankokouksessa', 'kuningas nimitti neuvoston, joka hyväksyi lait'], 1, 'Kansankokoukseen saivat osallistua vain vapaat aikuiset ateenalaismiehet. Naiset, orjat ja metoikit olivat sen ulkopuolella.'),
  Q('Mitä Sokrateen kyselevä menetelmä tavoitteli?', ['paljastaa käsitysten ristiriidat ja ohjata keskustelukumppani itse pohtimaan', 'opettaa valmiit vastaukset ulkoa opittaviksi', 'voittaa jokainen väittely tehokkaan retoriikan keinoin siitä välittämättä, mikä on totta', 'todistaa jumalien olemassaolo järjen avulla'], 2, 'Sokrates esitti kysymyksiä, jotka paljastivat oletetun tiedon puutteet. Hän piti tiedostettua tietämättömyyttä viisauden alkuna.')
]);
M('HI4', 2, [
  Q('Mikä tapahtui Rooman valtakunnassa vuonna 313 Milanon ediktin myötä?', ['kristinusko sai luvan, ja kristittyjen vainot päättyivät', 'kristinuskosta tuli ainoa sallittu uskonto', 'Rooma jaettiin itä- ja länsiosaan', 'Länsi-Rooma tuhoutui germaanien hyökkäyksissä, ja keisari pakeni Konstantinopoliin'], 2, 'Konstantinus ja Licinius sallivat kristinuskon. Valtionuskonnoksi se tuli Theodosiuksen aikana 380-luvulla.'),
  Q('Mikä oli konsulien asema Rooman tasavallassa?', ['he olivat kaksi vuodeksi kerrallaan valittua ylintä virkamiestä', 'he olivat senaatin elinikäiseksi valitsemia kuninkaita', 'he olivat plebeijien valitsemia ylimpiä pappeja', 'he olivat keisarin nimittämiä maakuntien kuvernöörejä, jotka keräsivät verot alueiltaan'], 2, 'Kaksi konsulia ja lyhyt toimikausi estivät vallan keskittymisen yhdelle henkilölle. Hätätilassa voitiin nimittää diktaattori enintään puoleksi vuodeksi.')
]);
M('HI4', 3, [
  Q('Mitä feodalismi tarkoitti keskiajan Euroopassa?', ['maa annettiin läänitykseksi uskollisuutta ja sotapalvelusta vastaan', 'kaikki maa oli kaupunkien porvarien yhteisomistuksessa', 'kuningas hallitsi yksin ilman aatelin tukea', 'talonpojat omistivat maansa itse ja valitsivat johtajansa kylänkokouksissa vuodeksi kerrallaan'], 1, 'Läänitysjärjestelmässä herra antoi vasallille maata, ja vasalli lupasi uskollisuutta ja sotapalvelusta. Maaorjat viljelivät maata.'),
  Q('Mikä oli skolastiikan tavoite keskiajan yliopistoissa?', ['sovittaa yhteen kristillinen usko ja antiikin filosofia järjen avulla', 'kumota kirkon opetukset kokeellisen luonnontieteen ja tarkkojen mittausten avulla', 'kerätä kansanrunoutta ja tallentaa se kirjalliseen muotoon', 'kääntää Raamattu latinasta kaikille kansankielille'], 2, 'Esimerkiksi Tuomas Akvinolainen yhdisti Aristoteleen filosofiaa kristilliseen teologiaan.')
]);
M('HI4', 4, [
  Q('Mitä Martti Luther arvosteli 95 teesissään (1517)?', ['anekauppaa eli syntien rangaistusten anteeksiantamista rahaa vastaan', 'kirjapainotaidon käyttöä Raamatun ja hartauskirjallisuuden levittämiseen tavallisille ihmisille', 'pappien avioliittoja ja perhe-elämää', 'kansankielistä jumalanpalvelusta'], 1, 'Luther korosti, että ihminen pelastuu armosta uskon kautta, ei tekojen tai rahan avulla.'),
  Q('Miksi Kopernikuksen aurinkokeskinen maailmankuva oli mullistava?', ['se siirsi Maan pois maailmankaikkeuden keskipisteestä', 'se todisti Maan olevan litteä', 'se osoitti Auringon kiertävän Maata ellipsiradalla', 'se perustui kokonaan kirkon hyväksymään Raamatun tulkintaan ja Ptolemaioksen laskelmiin'], 2, 'Heliosentrinen malli haastoi Ptolemaioksen ja kirkon hyväksymän geosentrisen maailmankuvan. Galilei ja Kepler kehittivät sitä edelleen.')
]);
M('HI4', 5, [
  Q('Mitä Napoleonin siviililaki (Code civil, 1804) merkitsi?', ['yhtenäistä lakia, joka vahvisti yhdenvertaisuuden lain edessä ja omistusoikeuden', 'Ranskan kuningasvallan palauttamista Bourbon-suvulle', 'katolisen kirkon julistamista ainoaksi sallituksi uskonnoksi kaikissa Ranskan hallitsemissa maissa', 'sääty-yhteiskunnan erioikeuksien palauttamista aatelistolle'], 2, 'Laki levisi Napoleonin valloitusten mukana ja vaikutti monien Euroopan maiden yksityisoikeuteen.'),
  Q('Mikä erotti liberalismin 1800-luvun konservatismista?', ['liberalismi korosti yksilön vapautta ja perustuslakia, konservatismi perinteitä ja vakaata järjestystä', 'liberalismi vastusti vapaata kauppaa, konservatismi kannatti sitä', 'liberalismi halusi palauttaa itsevaltiuden, konservatismi demokratian', 'liberalismi kannatti valtion omistamaa teollisuutta ja suunnitelmataloutta, konservatismi yksityistä yrittäjyyttä'], 2, 'Liberaalit ajoivat sanan-, uskonnon- ja elinkeinovapautta. Konservatiivit pitivät muutosta varovasti hyväksyttävänä vain vähitellen.')
]);
M('HI4', 6, [
  Q('Mitä eksistentialismi korosti 1900-luvun puolivälin ajattelussa?', ['ihmisen vapautta ja vastuuta luoda itse elämälleen merkitys', 'ihmisen kohtalon määräytymistä kokonaan perimän perusteella', 'luonnontieteiden kykyä vastata kaikkiin elämän kysymyksiin', 'yhteisön perinteiden ehdotonta noudattamista kaikissa tilanteissa'], 2, 'Esimerkiksi Jean-Paul Sartre ja Simone de Beauvoir korostivat, että ihminen on "tuomittu vapauteen".'),
  Q('Mikä on globalisaation kulttuurinen vaikutus, jota kutsutaan glokalisaatioksi?', ['maailmanlaajuiset tuotteet ja ilmiöt sovitetaan paikallisiin tapoihin ja makuihin', 'kaikki paikalliset kulttuurit katoavat ja korvautuvat yhdellä kulttuurilla', 'valtiot sulkevat rajansa ulkomaisilta vaikutteilta', 'paikallinen kulttuuri leviää maailmalle sellaisenaan, eikä sitä muokata uusien markkinoiden mukaan'], 2, 'Esimerkiksi kansainväliset ketjut muokkaavat ruokalistojaan maakohtaisesti. Globaali ja paikallinen sekoittuvat.')
]);
M('HI5', 1, [
  Q('Mitä Suomusjärven kulttuuri edustaa Suomen esihistoriassa?', ['varhaista mesoliittista eli keskikivikautista asutusta', 'pronssikauden hautaröykkiöiden rakentajia rannikolla', 'viikinkiajan kauppapaikkoja Ahvenanmaalla', 'keskiajan ensimmäisiä kirkkopitäjiä Varsinais-Suomessa'], 3, 'Suomusjärven kulttuuri (noin 8500–5000 eaa.) on Suomen vanhinta tunnettua asutusta jääkauden jälkeen. Sen ihmiset elivät metsästyksestä ja kalastuksesta.'),
  Q('Miksi rautakaudella oli suuri merkitys Suomen alueen asutukselle?', ['raudasta valmistetut työkalut tehostivat maanviljelyä ja kiinteä asutus vakiintui', 'raudan käyttö lopetti kaiken kaupan naapurialueiden kanssa', 'rautakaudella Suomen alue autioitui kokonaan', 'rautakaudella siirryttiin maanviljelystä takaisin metsästykseen, koska raudasta tehtiin ennen kaikkea aseita'], 2, 'Rautakaudella (noin 500 eaa.–1150/1300 jaa.) peltoviljely ja karjanhoito yleistyivät, ja kauppayhteydet laajenivat.')
]);
M('HI5', 2, [
  Q('Minkä oikeuden Suomen alue sai Ruotsin valtakunnassa vuonna 1362?', ['oikeuden lähettää edustajansa kuninkaanvaaliin', 'oman kuninkaan ja erillisen valtakunnan aseman', 'vapautuksen kaikista Ruotsin kruunulle maksetuista veroista', 'oikeuden solmia omat rauhansopimukset Novgorodin kanssa'], 3, 'Vuoden 1362 oikeus osoitti, että Suomi oli valtakunnan tasavertainen osa eikä alusmaa.'),
  Q('Miksi Turun asema vahvistui keskiajalla?', ['se oli piispanistuin, linnakaupunki ja kauppapaikka', 'se oli Ruotsin kuninkaan pysyvä asuinpaikka', 'se oli Hansaliiton pääkaupunki Itämerellä', 'se oli ainoa kaupunki, jossa sai harjoittaa käsityötä'], 2, 'Turun tuomiokirkko vihittiin 1300, ja Turun linna oli hallinnon keskus. Kaupunki oli Suomen tärkein kauppa- ja kirkollinen keskus.')
]);
M('HI5', 3, [
  Q('Mitä Kustaa Vaasa teki kirkolle reformaation yhteydessä?', ['siirsi kirkon omaisuutta kruunulle ja alisti kirkon kuninkaan valtaan', 'palautti kirkolle kaiken Tanskan vallan aikana menetetyn omaisuuden ja vahvisti piispojen valtaa', 'teki katolisesta kirkosta valtionkirkon', 'kielsi kaiken jumalanpalveluselämän Ruotsissa'], 2, 'Västeråsin valtiopäivillä 1527 kruunu sai kirkon omaisuutta, ja kirkko alistettiin kuninkaalle. Uudistus oli sekä uskonnollinen että taloudellinen.'),
  Q('Mitä Turun linnassa tapahtui vuonna 1563?', ['Eerik XIV:n joukot valtasivat linnan ja vangitsivat Juhana-herttuan', 'Kustaa Vaasa kruunattiin siellä Ruotsin kuninkaaksi', 'Mikael Agricola vihittiin siellä Turun piispaksi', 'venäläiset valloittivat linnan pitkän piirityksen jälkeen ja polttivat koko Turun kaupungin'], 3, 'Veljesten riita johtui Juhanan omavaltaisesta ulkopolitiikasta. Juhana nousi myöhemmin itse kuninkaaksi Juhana III:na.')
]);
M('HI5', 4, [
  Q('Mitä tarkoitetaan Ruotsin suurvalta-ajalla?', ['1600-luvun ajanjaksoa, jolloin Ruotsi hallitsi laajoja alueita Itämeren ympärillä', '1800-luvun aikaa, jolloin Ruotsi sai laajoja siirtomaita Afrikasta ja Karibianmereltä', 'viikinkiaikaa, jolloin Ruotsi valloitti Englannin', 'aikaa, jolloin Ruotsi kuului Venäjän keisarikuntaan'], 1, 'Suurvalta-aika alkoi Stolbovan rauhasta (1617) ja päättyi suureen Pohjan sotaan (1700–1721).'),
  Q('Mikä oli vuonna 1623 perustetun Turun hovioikeuden tehtävä?', ['toimia Suomen ensimmäisenä ylioikeutena ja valvoa alempia tuomioistuimia', 'toimia Suomen ensimmäisenä yliopistona ja pappien sekä virkamiesten koulutuspaikkana', 'toimia Ruotsin kuninkaan asuntona tämän vieraillessa Suomessa', 'toimia Turun kauppiaiden kiltana ja kaupankäynnin valvojana'], 3, 'Hovioikeus vahvisti oikeudenhoitoa ja valtiovallan otetta Suomessa. Turun akatemia perustettiin vasta 1640.')
]);
M('HI5', 5, [
  Q('Mitä Kustaa III:n yhdistys- ja vakuuskirja (1789) merkitsi?', ['kuninkaan valta kasvoi ja aatelin erioikeuksia kavennettiin', 'Suomi liitettiin Venäjään ja säädyt lakkautettiin', 'valtiopäivät saivat vallan valita kuninkaan uudelleen joka vuosi säätyjen äänestyksellä', 'talonpojat menettivät oikeuden ostaa kruununmaata'], 3, 'Asiakirja vahvisti kuninkaan valtaa. Muut säädyt saivat oikeuksia, esimerkiksi pääsyn moniin virkoihin, mikä heikensi aatelin asemaa.'),
  Q('Miten Kustaa III:n Venäjän sota (1788–1790) päättyi?', ['Värälän rauhaan, jossa rajat säilyivät ennallaan', 'Suomen liittämiseen Venäjään autonomisena alueena', 'Vanhan Suomen palauttamiseen Ruotsille', 'Ahvenanmaan luovuttamiseen Venäjälle'], 3, 'Sota ei muuttanut rajoja. Suomi liitettiin Venäjään vasta Suomen sodan (1808–1809) jälkeen.')
]);
M('HI5', 6, [
  Q('Milloin Helsingistä tehtiin suuriruhtinaskunnan pääkaupunki?', ['vuonna 1812', 'vuonna 1809', 'vuonna 1827', 'vuonna 1863'], 2, 'Keisari siirsi pääkaupungin Turusta Helsinkiin 1812. Yliopisto siirtyi Helsinkiin Turun palon (1827) jälkeen.'),
  Q('Minkä kaupunkien välille Suomen ensimmäinen rautatie avattiin vuonna 1862?', ['Helsingin ja Hämeenlinnan', 'Turun ja Tampereen', 'Viipurin ja Pietarin', 'Oulun ja Tornion'], 2, 'Rata yhdisti Helsingin sataman sisämaahan. Pietariin rautatie valmistui 1870.')
]);
M('HI6', 1, [
  Q('Mitä tarkoitetaan emic-näkökulmalla kulttuurintutkimuksessa?', ['kulttuurin tarkastelua sen omien jäsenten käsitteiden ja merkitysten kautta', 'kulttuurin tarkastelua ulkopuolisen tutkijan yleisillä vertailukäsitteillä', 'kulttuurien vertailua pelkästään tilastollisin menetelmin', 'kulttuurin historian tutkimista arkeologisin kaivauksin'], 3, 'Emic tarkoittaa sisäpuolista näkökulmaa, etic ulkopuolista. Molempia tarvitaan, jotta kulttuuria voi sekä ymmärtää että vertailla.'),
  Q('Mitä assimilaatio tarkoittaa kulttuurien kohtaamisessa?', ['vähemmistö sulautuu valtakulttuuriin, ja sen oma kulttuuri katoaa', 'kulttuurit säilyvät rinnakkain erillisinä ja tasa-arvoisina', 'valtakulttuuri omaksuu vähemmistön kielen omaksi kielekseen', 'kulttuurit sekoittuvat tasaisesti uudeksi hybridikulttuuriksi, jossa kumpikin on yhtä vahva'], 2, 'Assimilaatio voi olla vapaaehtoista tai pakotettua. Esimerkiksi saamelaisiin ja muihin alkuperäiskansoihin kohdistettiin pakkoassimilaatiota.')
]);
M('HI6', 2, [
  Q('Mikä oli Pekingin Kielletty kaupunki?', ['keisarin palatsialue, jonne tavallisilla ihmisillä ei ollut pääsyä', 'buddhalainen luostarikaupunki vuoristossa', 'ulkomaisille kauppiaille varattu satama-alue, jonne kiinalaisten pääsy oli kielletty', 'Kiinan muurin pohjoisin linnoituskaupunki'], 1, 'Palatsi rakennettiin Ming-dynastian aikana 1400-luvun alussa. Siellä asuivat keisarit vuoteen 1912 asti.'),
  Q('Mikä oli oopiumisotien (1839–1860) seuraus Kiinalle?', ['Kiina joutui avaamaan satamiaan ja luovuttamaan Hongkongin Britannialle', 'Kiina valloitti brittien siirtomaat Intiassa', 'Japani liitti koko Kiinan valtakuntaansa', 'Kiina sulki rajansa pysyvästi kaikelta ulkomaankaupalta ja karkotti eurooppalaiset kauppiaat'], 2, 'Epätasa-arvoiset sopimukset heikensivät Qing-dynastiaa ja lisäsivät länsimaiden vaikutusvaltaa Kiinassa.')
]);
M('HI6', 3, [
  Q('Missä syntyivät ensimmäiset kirjoitusjärjestelmät noin 3200 eaa.?', ['Mesopotamiassa', 'Kiinassa', 'Kreikassa', 'Intiassa'], 1, 'Sumerilaiset kehittivät nuolenpääkirjoituksen. Egyptin hieroglyfit syntyivät lähes samaan aikaan.'),
  Q('Mikä on Ottomaanien valtakunnan merkitys Lähi-idän historiassa?', ['se hallitsi laajoja alueita Lähi-idässä, Pohjois-Afrikassa ja Kaakkois-Euroopassa vuosisatoja', 'se oli lyhytikäinen kaupunkivaltio Arabian niemimaalla', 'se oli Britannian perustama siirtomaa Lähi-idässä', 'se oli lyhytikäinen kaupunkivaltio Arabian niemimaalla, joka hajosi jo ennen ristiretkiä ja islamin leviämistä'], 2, 'Valtakunta valloitti Konstantinopolin 1453 ja hajosi ensimmäisen maailmansodan jälkeen. Sen tilalle syntyi muun muassa Turkin tasavalta.')
]);
M('HI6', 4, [
  Q('Mikä oli Malin valtakunta Länsi-Afrikassa?', ['kultakaupalla vaurastunut islamilainen valtakunta, jonka keskuksia oli Timbuktu', 'Portugalin perustama siirtomaa 1400-luvulla', 'Egyptin faaraoiden hallitsema maakunta', 'paimentolaisheimojen löyhä liitto, jolla ei ollut kaupunkeja, kirjoitustaitoa eikä kauppayhteyksiä'], 2, 'Mali kukoisti 1200–1400-luvuilla. Hallitsija Mansa Musa tunnetaan pyhiinvaellusmatkastaan Mekkaan.'),
  Q('Mitä apartheid tarkoitti Etelä-Afrikassa?', ['laillistettua rotuerottelua, jossa valkoinen vähemmistö hallitsi', 'kaikkien kansalaisten yhtäläistä äänioikeutta ja maan jakamista tasan eri väestöryhmille', 'maan itsenäistymistä Britanniasta 1910', 'Afrikan maiden yhteistä taloussopimusta'], 1, 'Apartheid kesti 1948–1994. Nelson Mandela valittiin ensimmäisissä kaikille avoimissa vaaleissa presidentiksi.')
]);
M('HI6', 5, [
  Q('Mikä oli inkojen valtakunnan keskus?', ['Cuzco Andeilla', 'Tenochtitlan Meksikon laaksossa', 'Chichén Itzá Jukatanilla', 'Rio de Janeiro Atlantin rannalla'], 1, 'Inkojen valtakunta oli Andeilla. Tenochtitlan oli atsteekkien pääkaupunki ja Chichén Itzá mayojen kaupunki.'),
  Q('Mikä oli encomienda-järjestelmä Espanjan siirtomaissa?', ['siirtolaisille annettu oikeus alkuperäisasukkaiden työvoimaan ja veroihin', 'alkuperäiskansoille taattu oikeus omistaa esi-isiensä maat', 'Espanjan ja Portugalin välinen rajasopimus Amerikassa', 'katolisen kirkon ylläpitämä koululaitos, jossa alkuperäisasukkaiden lapset oppivat lukemaan'], 3, 'Järjestelmä johti pakkotyöhön ja väestön romahdukseen. Bartolomé de las Casas arvosteli sitä jyrkästi.')
]);
M('HI6', 6, [
  Q('Mikä on Australian alkuperäiskansojen uniajan (dreamtime) merkitys?', ['se on maailman synnyn ja maan pyhien paikkojen yhteys kertomuksin ja riitein', 'se on siirtomaavallan asettama kalenterijärjestelmä', 'se on alkuperäiskansojen vaatima maareformi', 'se on brittiläisten antropologien kehittämä menetelmä alkuperäiskansojen unien tieteelliseen tulkintaan'], 2, 'Uniajan kertomukset liittävät ihmiset, esi-isät ja maan toisiinsa. Ne ohjaavat myös sosiaalisia sääntöjä.'),
  Q('Miten inuiittien perinteinen elämäntapa sopeutui arktisiin oloihin?', ['he elivät metsästyksestä ja kalastuksesta ja liikkuivat riistan mukana', 'he viljelivät maissia lämmitetyissä kasvihuoneissa', 'he asuivat pysyvissä kivikaupungeissa ja kävivät kauppaa itse viljelemällään viljalla etelän kanssa', 'he elivät pelkästään poronhoidosta'], 1, 'Hylkeen- ja valaanpyynti antoivat ravintoa, vaatteita ja polttoainetta. Poronhoito on tyypillistä saamelaisille.')
]);
M('HI7', 1, [
  Q('Mikä yhdistää neoliittista vallankumousta ja teollista vallankumousta historian käännekohtina?', ['kumpikin muutti tuotantotapaa ja johti väestön kasvuun sekä uudenlaiseen yhteiskuntaan', 'kumpikin tapahtui samaan aikaan kaikkialla maailmassa', 'kumpikin vähensi ihmisten välistä työnjakoa', 'kumpikin perustui ensisijaisesti merenkulun kehitykseen ja uusien kauppareittien avaamiseen meren yli'], 2, 'Maanviljely ja teollinen tuotanto mullistivat kumpikin elinkeinot, asutuksen ja yhteiskuntarakenteen.'),
  Q('Miksi kaupungistuminen on historiallisesti lisännyt tartuntatautien leviämistä?', ['tiheä asutus, puutteellinen vesihuolto ja kauppayhteydet edistävät tautien leviämistä', 'kaupungeissa ilmasto on aina lämpimämpi kuin maaseudulla', 'kaupunkilaisilla ei ollut lainkaan vastustuskykyä tauteihin, koska he eivät koskaan sairastaneet lapsena', 'maaseudulla ei esiintynyt tauteja ennen 1900-lukua'], 2, 'Esimerkiksi kolera levisi 1800-luvun kaupungeissa saastuneen veden välityksellä, kunnes vesi- ja viemärijärjestelmät rakennettiin.')
]);
M('HI7', 2, [
  Q('Mikä seuraavista kuvaa sekä kylmää sotaa että imperialismin aikaa?', ['suurvallat kilpailivat vaikutusvallasta muualla maailmassa', 'Yhdysvallat ja Neuvostoliitto olivat liittolaisia', 'Euroopan valtiot pysyivät kokonaan oman maanosansa sisällä', 'kansainvälinen kauppa lakkasi kokonaan'], 2, 'Imperialismissa Euroopan valtiot kilpailivat siirtomaista, kylmässä sodassa supervallat etupiireistä ja liittolaisista.'),
  Q('Mitä YK:n perustaminen (1945) tavoitteli Kansainliiton kokemusten jälkeen?', ['vahvempaa järjestöä, jonka turvallisuusneuvostolla on valtaa päättää pakotteista', 'maailmanhallitusta, joka lakkauttaa valtioiden itsenäisyyden ja kokoaa kaikki asevoimat yhteiseen komentoon', 'sotilasliittoa Neuvostoliittoa vastaan', 'järjestöä, johon kuuluvat vain Euroopan valtiot'], 2, 'Kansainliitolta puuttuivat Yhdysvallat ja tehokkaat keinot. YK:ssa pysyvillä jäsenillä on veto-oikeus, mikä toisaalta voi lamauttaa päätöksenteon.')
]);
M('HI7', 3, [
  Q('Miten Suomen ulkopoliittinen asema muuttui kylmän sodan päättyessä?', ['YYA-sopimus purettiin, ja Suomi lähentyi länttä liittymällä EU:hun', 'Suomi liittyi Varsovan liittoon', 'Suomi luovutti Ahvenanmaan Ruotsille', 'Suomi sulki kaikki kauppasuhteet itään ja liittyi Natoon heti Neuvostoliiton hajottua 1991'], 2, 'Neuvostoliiton hajottua YYA-sopimus korvattiin naapuruussopimuksella 1992, ja Suomi liittyi EU:hun 1995.'),
  Q('Mikä yhdistää Suomen 1860-luvun ja 1990-luvun kriisejä?', ['kumpikin oli vakava taloudellinen kriisi, joka johti rakenteellisiin muutoksiin', 'kumpikin johtui Ruotsin hyökkäyksestä', 'kumpikin päättyi Suomen liittymiseen Venäjään', 'kummassakin Suomi otti käyttöön uuden kielen virkakieleksi, ja ruotsin asema heikkeni selvästi'], 3, '1860-luvun suuret nälkävuodet ja 1990-luvun lama pakottivat uudistuksiin, esimerkiksi talouden ja yhteiskunnan rakenteissa.')
]);

/* ---------- Yhteiskuntaoppi ---------- */
M('YH1', 1, [
  Q('Mitä nettomaahanmuutto tarkoittaa?', ['maahan muuttaneiden ja maasta muuttaneiden määrän erotusta', 'maahan muuttaneiden kokonaismäärää yhden vuoden aikana', 'turvapaikanhakijoiden osuutta kaikista maahanmuuttajista', 'elävänä syntyneiden ja kuolleiden määrän erotusta yhden kalenterivuoden aikana koko maassa'], 1, 'Jos maahan muuttaa enemmän ihmisiä kuin sieltä muuttaa pois, nettomaahanmuutto on positiivinen. Syntyneiden ja kuolleiden erotus on luonnollinen väestönlisäys.'),
  Q('Kunnassa syntyy vuodessa 300 lasta ja kuolee 450 ihmistä. Kuntaan muuttaa 900 ja siitä muuttaa pois 700 ihmistä. Miten väkiluku muuttuu?', ['kasvaa 50 hengellä', 'vähenee 150 hengellä', 'kasvaa 200 hengellä', 'vähenee 50 hengellä'], 2, 'Luonnollinen väestönlisäys on 300 − 450 = −150 ja muuttovoitto 900 − 700 = +200. Yhteensä väkiluku kasvaa 50 hengellä.')
]);
M('YH1', 2, [
  Q('Mikä on valtioneuvoston oikeuskanslerin keskeinen tehtävä?', ['valvoa valtioneuvoston ja presidentin virkatoimien lainmukaisuutta', 'johtaa syyttäjälaitosta ja päättää itse kaikkien vakavien rikosten syytteiden nostamisesta', 'toimia korkeimman oikeuden puheenjohtajana ja tuomarina', 'valmistella valtion talousarvio eduskunnan käsittelyyn'], 2, 'Oikeuskansleri valvoo erityisesti valtioneuvoston toimintaa. Eduskunnan oikeusasiamies valvoo laajasti viranomaisia ja käsittelee kanteluita.'),
  Q('Mitä Suomen perustuslaki takaa kansalliskielistä?', ['jokaisella on oikeus käyttää suomea tai ruotsia asioidessaan viranomaisissa', 'jokaisella on oikeus saada viranomaispalvelut millä tahansa äidinkielellä', 'kaikkien kansalaisten on osattava saamea asioidessaan Lapissa', 'englanti on suomen ja ruotsin rinnalla viranomaisasioinnissa kolmas virallinen kansalliskieli'], 1, 'Suomen kansalliskielet ovat suomi ja ruotsi. Lisäksi saamelaisilla on oikeus käyttää saamea viranomaisissa kotiseutualueellaan.')
]);
M('YH1', 3, [
  Q('Mikä on lapsilisä?', ['jokaisesta alle 17-vuotiaasta lapsesta maksettava tuki perheen tuloista riippumatta', 'pienituloisille perheille harkinnan perusteella myönnettävä toimeentulotuki', 'vanhempainvapaan ajalta maksettava ansiosidonnainen päiväraha', 'opiskelevalle nuorelle maksettava kuukausittainen opintoraha, joka riippuu vanhempien tuloista'], 1, 'Lapsilisä on universaali etuus: se maksetaan kaikille perheille tuloista riippumatta. Toimeentulotuki taas on viimesijainen ja tarveharkintainen.'),
  Q('Miten työeläke ja kansaneläke eroavat toisistaan?', ['työeläke karttuu ansiotyöstä, kansaneläke turvaa toimeentuloa, jos työeläke jää pieneksi', 'työeläke maksetaan vain yrittäjille, kansaneläke vain palkansaajille', 'kansaneläke karttuu palkasta, työeläke maksetaan verovaroista kaikille samansuuruisena', 'kansaneläke maksetaan ennen 60 vuoden ikää, työeläke vasta sen jälkeen'], 2, 'Työeläke on ansiosidonnainen ja rahoitetaan pääosin työeläkemaksuilla. Kelan maksama kansaneläke ja takuueläke turvaavat vähimmäistoimeentulon.')
]);
M('YH1', 4, [
  Q('Kuka saa äänestää eduskuntavaaleissa?', ['viimeistään vaalipäivänä 18 vuotta täyttävä Suomen kansalainen', 'viimeistään vaalipäivänä 16 vuotta täyttävä Suomen kansalainen', 'jokainen Suomessa asuva 18 vuotta täyttänyt henkilö kansalaisuudesta riippumatta', 'viimeistään vaalipäivänä 20 vuotta täyttävä Suomessa asuva kansalainen'], 1, 'Eduskunta- ja presidentinvaaleissa äänioikeus on Suomen kansalaisilla. Kunta- ja aluevaaleissa voivat äänestää tietyin edellytyksin myös Suomessa asuvat ulkomaalaiset.'),
  Q('Miten presidentinvaalin toinen kierros toimii?', ['jos kukaan ei saa yli puolta annetuista äänistä, kaksi eniten ääniä saanutta jatkaa toiselle kierrokselle', 'eduskunta valitsee presidentin kahdesta eniten ääniä saaneesta ehdokkaasta, jos kansanvaali ei ratkea', 'toiselle kierrokselle pääsevät kaikki yli 10 prosenttia ääniä saaneet ehdokkaat', 'toinen kierros järjestetään aina, vaikka joku saisi enemmistön jo ensimmäisellä'], 2, 'Presidentti valitaan suoralla kansanvaalilla. Esimerkiksi vuonna 2018 Sauli Niinistö voitti jo ensimmäisellä kierroksella, kun taas vuosina 2012 ja 2024 tarvittiin toinen kierros.')
]);
M('YH1', 5, [
  Q('Mikä on välikysymys eduskunnassa?', ['vähintään 20 kansanedustajan kysymys hallitukselle, jonka käsittely päättyy luottamusäänestykseen', 'kansanedustajan kirjallinen kysymys, johon ministeri vastaa ilman äänestystä', 'presidentin eduskunnalle esittämä kysymys hallituksen kokoonpanosta', 'kansalaisaloite, jonka eduskunta käsittelee kiireellisenä ennen muita asioita, jos siihen on kerätty 100 000 nimeä'], 2, 'Välikysymys on opposition tehokkain keino mitata hallituksen luottamusta. Kirjallinen kysymys ei johda äänestykseen.'),
  Q('Mikä on eduskunnan suuren valiokunnan erityistehtävä?', ['käsitellä EU-asioita ja muodostaa eduskunnan kanta niihin', 'käsitellä valtion talousarvio ja verolait', 'valvoa lakiehdotusten perustuslainmukaisuutta', 'valita pääministeriehdokas hallitusneuvottelujen jälkeen ja esittää hänet eduskunnan hyväksyttäväksi'], 3, 'Suuri valiokunta antaa hallitukselle eduskunnan kannan EU-asioihin. Talousarvion käsittelee valtiovarainvaliokunta ja perustuslainmukaisuuden perustuslakivaliokunta.')
]);
M('YH1', 6, [
  Q('Mitä oikaisuoikeus tarkoittaa joukkoviestinnässä?', ['oikeutta saada itseään koskeva virheellinen tieto korjatuksi samassa välineessä', 'toimittajan oikeutta muuttaa jo julkaistua juttua ilman merkintää', 'viranomaisen oikeutta tarkastaa uutinen ennen sen julkaisemista', 'lukijan oikeutta saada tilausmaksunsa takaisin, jos uutinen sisältää virheen tai harhaanjohtavan otsikon'], 2, 'Sananvapauslain mukaan virheellinen tieto on oikaistava. Ennakkotarkastus eli sensuuri on Suomessa kielletty.'),
  Q('Mitä tarkoittaa lähteen sivuttaislukeminen (lateraalinen lukeminen) verkossa?', ['sivuston luotettavuus tarkistetaan muista lähteistä sen sijaan, että luetaan vain sivustoa itseään', 'teksti luetaan rivi kerrallaan sivulta toiselle mahdollisimman nopeasti', 'sivuston kaikki alasivut luetaan ennen johtopäätösten tekemistä', 'luetaan vain otsikot ja kuvatekstit, jotta saadaan nopeasti kokonaiskuva ennen tarkempaa lukemista'], 2, 'Ammattimaiset faktantarkistajat avaavat uusia välilehtiä ja selvittävät, mitä muut kertovat lähteestä ja sen taustasta.')
]);
M('YH2', 1, [
  Q('Mitä eroa on nimellisellä ja reaalisella BKT:lla?', ['reaalisesta BKT:sta on poistettu hintojen muutoksen vaikutus, nimellisestä ei', 'nimellinen BKT lasketaan asukasta kohden, reaalinen koko maalle', 'reaalinen BKT sisältää myös kotitöiden arvon, nimellinen ei', 'nimellinen BKT on Tilastokeskuksen ennuste tulevasta vuodesta, reaalinen BKT on toteutunut luku'], 2, 'Jos hinnat nousevat, nimellinen BKT voi kasvaa, vaikka tuotannon määrä ei kasvaisi. Reaalinen kasvu kertoo tuotannon todellisesta muutoksesta.'),
  Q('Mitä harmaa talous tarkoittaa?', ['viranomaisilta salattua toimintaa, josta jätetään verot ja maksut maksamatta', 'valtion omistamien yritysten taloudellista toimintaa, jota eduskunta ei pääse valvomaan', 'kotitalouksien palkatonta kotityötä ja vapaaehtoistyötä, joka ei näy bruttokansantuotteessa', 'sijoittamista pörssiyhtiöihin ilman pankin neuvontaa'], 1, 'Harmaa talous, kuten pimeä palkka, heikentää verotuloja ja vääristää kilpailua. Palkaton kotityö ei ole laitonta, vaikka se ei näy BKT:ssa.')
]);
M('YH2', 2, [
  Q('Mitä tarkoittaa, että lainalle annetaan vakuus?', ['lainanantaja voi myydä vakuuden, jos lainaa ei makseta takaisin', 'pankki lupaa olla nostamatta lainan korkoa laina-aikana', 'lainanottaja saa lainan ilman, että hänen luottotietonsa tarkistetaan', 'valtio maksaa lainan, jos lainanottaja menettää työpaikkansa'], 1, 'Esimerkiksi asuntolainan vakuutena on usein asunto. Vakuus pienentää pankin riskiä ja voi siksi alentaa korkoa.'),
  Q('Mikä on positiivinen luottotietorekisteri, joka otettiin Suomessa käyttöön 2024?', ['rekisteri, josta lainanantaja näkee hakijan tulot ja olemassa olevat luotot', 'rekisteri, johon kirjataan ainoastaan maksuhäiriömerkinnät', 'pankkien yhteinen rekisteri asiakkaiden säästötileistä', 'verottajan rekisteri perinnöistä, lahjoista ja muista verotettavista varallisuuden siirroista'], 2, 'Rekisterin tarkoitus on ehkäistä ylivelkaantumista: lainanantaja voi arvioida hakijan maksukyvyn luotettavammin.')
]);
M('YH2', 3, [
  Q('Voin hinta nousee selvästi. Miten se todennäköisesti vaikuttaa margariinin kysyntään?', ['kysyntä kasvaa, koska margariini on voin korvaava tuote', 'kysyntä vähenee, koska margariini on voin täydentävä tuote', 'kysyntä ei muutu, koska tuotteet ovat eri markkinoilla', 'margariinin tarjonta vähenee heti samassa suhteessa'], 2, 'Korvaavan hyödykkeen hinnan nousu siirtää kysyntää toiseen tuotteeseen. Täydentävät hyödykkeet taas kulutetaan yhdessä.'),
  Q('Mitä täydentävät hyödykkeet ovat?', ['hyödykkeitä, joita käytetään yhdessä, kuten tulostin ja mustekasetti', 'hyödykkeitä, jotka voivat korvata toisensa, kuten tee ja kahvi', 'hyödykkeitä, joiden kysyntä ei riipu lainkaan hinnasta, koska ne ovat välttämättömiä jokaiselle', 'hyödykkeitä, joita valtio tarjoaa kaikille ilmaiseksi'], 1, 'Jos tulostimien hinta laskee ja niitä ostetaan enemmän, myös mustekasettien kysyntä kasvaa.')
]);
M('YH2', 4, [
  Q('Mitä työnantajan sivukulut ovat?', ['palkan lisäksi maksettavia maksuja, kuten työeläke- ja sosiaaliturvamaksuja', 'työntekijän palkasta pidätettäviä tuloveroja ja kirkollisveroja', 'yrityksen toimitilojen vuokria, sähkölaskuja ja muita kiinteitä kuluja, joita maksetaan joka kuukausi', 'työntekijän itse maksamia työmatkoja ja työvaatteita'], 2, 'Työn kokonaiskustannus työnantajalle on palkkaa suurempi. Sivukulut rahoittavat esimerkiksi eläkkeitä ja työttömyysturvaa.'),
  Q('Miten ansiotulo ja pääomatulo eroavat verotuksessa?', ['palkka on ansiotuloa, ja esimerkiksi osinko ja vuokratulo ovat pääomatuloa', 'ansiotulo on verotonta, pääomatulosta maksetaan aina 50 prosentin vero', 'pääomatulo on palkkaa, ja ansiotulo on myynnistä saatua voittoa', 'ansiotuloa verotetaan vain kunnassa, pääomatuloa vain valtiolla, joten ne ilmoitetaan eri viranomaisille'], 2, 'Ansiotuloja verotetaan progressiivisesti. Pääomatuloja verotetaan Suomessa kiinteällä 30 tai 34 prosentin verokannalla.')
]);
M('YH2', 5, [
  Q('Mitä osinko tarkoittaa?', ['osaa yrityksen voitosta, jonka yhtiö jakaa osakkeenomistajille', 'korkoa, jonka pankki maksaa säästötilille', 'lainaa, jonka yritys ottaa osakkeenomistajiltaan ja maksaa takaisin korkoineen viiden vuoden kuluessa', 'veroa, jonka yritys maksaa voitostaan valtiolle'], 1, 'Yhtiökokous päättää osingonjaosta. Osakkeen omistaja voi hyötyä sekä osingoista että osakkeen arvonnoususta.'),
  Q('Miksi luottoluokituksella on merkitystä valtiolle?', ['hyvä luokitus alentaa yleensä korkoa, jolla valtio saa lainaa', 'luokitus määrää, paljonko valtio saa periä veroja', 'luokitus ratkaisee, saako valtio liittyä EU:hun', 'luottoluokittaja päättää valtion talousarviosta yhdessä hallituksen ja valtiovarainministeriön kanssa'], 2, 'Luottoluokittajat arvioivat velallisen maksukykyä. Heikompi luokitus nostaa lainanoton hintaa.')
]);
M('YH2', 6, [
  Q('Mitä automaattiset vakauttajat ovat talouspolitiikassa?', ['tuloja ja menoja, jotka muuttuvat itsestään suhdanteen mukaan, kuten verotulot ja työttömyysturva', 'keskuspankin ennalta päätetyn kaavan mukaan automaattisesti nostamia korkoja inflaation kasvaessa yli tavoitteen', 'lakeja, jotka kieltävät valtion velanoton kokonaan laskusuhdanteessa', 'tietokoneohjelmia, jotka ennustavat pörssikurssien muutoksia'], 3, 'Laskusuhdanteessa verotulot pienenevät ja työttömyysmenot kasvavat ilman uusia päätöksiä. Tämä tasaa kotitalouksien kulutuksen vaihtelua.'),
  Q('Mitä kokonaisveroaste mittaa?', ['verojen ja pakollisten maksujen osuutta bruttokansantuotteesta', 'valtion tuloveron ylintä marginaaliveroprosenttia, jota sovelletaan suurituloisimpiin palkansaajiin', 'arvonlisäveron osuutta tuotteen hinnasta', 'kuntaveron keskimääräistä tasoa Suomessa'], 2, 'Kokonaisveroaste kertoo, kuinka suuri osa kansantaloudessa tuotetusta arvosta kerätään veroina ja maksuina julkiselle sektorille.')
]);
M('YH3', 1, [
  Q('Mitä Reilu kauppa (Fairtrade) -merkki tuotteessa kertoo?', ['tuottajille on maksettu vähimmäishinta, ja tuotannolle on asetettu työ- ja ympäristöehtoja', 'tuote on valmistettu kokonaan Euroopan unionin alueella', 'tuote on aina luomua ja vapaa kaikista torjunta-aineista, ja se on kuljetettu kuluttajalle ilman lentorahtia', 'tuotteen hinta on alhaisempi kuin vastaavissa tuotteissa'], 1, 'Fairtrade pyrkii parantamaan kehittyvien maiden viljelijöiden ja työntekijöiden asemaa. Merkki ei tarkoita automaattisesti luomua.'),
  Q('Mitä käsitteellä globaali etelä yleensä tarkoitetaan?', ['köyhempiä, usein entisiä siirtomaita olevia maita, vastakohtana vauraalle pohjoiselle', 'päiväntasaajan eteläpuolella sijaitsevia valtioita maantieteellisesti', 'Etelä-Euroopan EU-maita, joilla on suuri julkinen velka ja jotka saavat siksi EU:n tukia', 'Etelämantereen tutkimusasemien kansainvälistä yhteisöä'], 2, 'Käsite on poliittinen ja taloudellinen, ei tarkka maantieteellinen. Esimerkiksi Australia on etelässä mutta kuuluu vauraaseen pohjoiseen.')
]);
M('YH3', 2, [
  Q('Mikä on Maailmanpankin tehtävä?', ['rahoittaa kehittyvien maiden hankkeita ja köyhyyden vähentämistä', 'päättää euroalueen ohjauskorosta ja rahapolitiikasta yhdessä jäsenmaiden keskuspankkien kanssa', 'ratkaista valtioiden välisiä kauppariitoja', 'tuomita sotarikoksista epäiltyjä henkilöitä'], 1, 'Maailmanpankki myöntää lainoja ja avustuksia esimerkiksi infrastruktuuriin, koulutukseen ja terveyteen. Kauppariitoja ratkoo WTO.'),
  Q('Miten YK:n Kansainvälinen tuomioistuin (ICJ) eroaa Kansainvälisestä rikostuomioistuimesta (ICC)?', ['ICJ ratkaisee valtioiden välisiä riitoja, ICC tuomitsee yksittäisiä ihmisiä vakavista rikoksista', 'ICJ tuomitsee yksittäisiä sotarikollisia, ICC ratkaisee valtioiden rajakiistoja', 'ICJ käsittelee vain Euroopan valtioiden välisiä asioita, ICC taas kaikkia maailman valtioita koskevia riitoja', 'ICJ on EU:n tuomioistuin, ICC YK:n tuomioistuin'], 3, 'Molemmat toimivat Haagissa. ICJ on YK:n pääelin, ICC taas perustuu erilliseen Rooman perussääntöön.')
]);
M('YH3', 3, [
  Q('Mitä Euroopan talousalue (ETA) tarkoittaa?', ['sopimusta, jolla Norja, Islanti ja Liechtenstein osallistuvat EU:n sisämarkkinoihin', 'euroa käyttävien EU-maiden yhteistä rahaliittoa', 'EU:n ja Yhdysvaltojen välistä vapaakauppasopimusta', 'EU-maiden ja Norjan yhteistä puolustusliittoa, joka korvasi Länsi-Euroopan unionin vuonna 1994'], 2, 'ETA-maat noudattavat sisämarkkinoiden sääntöjä, mutta eivät osallistu EU:n päätöksentekoon. Sveitsillä on omat kahdenväliset sopimuksensa.'),
  Q('Mikä perussopimuksen kohta säätelee jäsenmaan eroamista EU:sta?', ['Lissabonin sopimuksen mukainen Euroopan unionista tehdyn sopimuksen 50 artikla', 'Rooman sopimuksen johdanto-osa, jonka mukaan jäsenmaa voi erota yksinkertaisella kansanäänestyksellä', 'Schengenin sopimuksen rajavalvontaa koskeva artikla', 'Pohjois-Atlantin sopimuksen 5 artikla'], 2, 'Iso-Britannia käytti 50 artiklaa erotessaan EU:sta (brexit 2020). Pohjois-Atlantin sopimuksen 5 artikla koskee Naton yhteistä puolustusta.')
]);
M('YH3', 4, [
  Q('Mitä Euroopan tilintarkastustuomioistuin tekee?', ['tarkastaa, että EU:n varat kerätään ja käytetään asianmukaisesti', 'ratkaisee jäsenmaiden ja komission väliset riidat', 'tuomitsee EU:n varoja kavaltaneet henkilöt vankeuteen', 'hyväksyy EU:n vuotuisen talousarvion ja jakaa varat jäsenmaille niiden väkiluvun mukaisesti'], 2, 'Nimestään huolimatta se ei ole tuomioistuin vaan tarkastuselin. Talousarvion hyväksyvät parlamentti ja neuvosto.'),
  Q('Miten Euroopan komission puheenjohtaja valitaan?', ['Eurooppa-neuvosto ehdottaa ehdokasta, ja Euroopan parlamentti valitsee hänet', 'EU-kansalaiset valitsevat hänet suoralla kansanvaalilla europarlamenttivaalien yhteydessä', 'jäsenmaat ovat puheenjohtajana vuorollaan puoli vuotta', 'EU-tuomioistuin nimittää hänet tuomareiden joukosta'], 2, 'Ehdotuksessa on otettava huomioon europarlamenttivaalien tulos. Lisäksi parlamentti hyväksyy koko komission.')
]);
M('YH3', 5, [
  Q('Mitä EU:n digipalvelusäädös (DSA) edellyttää suurilta verkkoalustoilta?', ['laittoman sisällön torjumista ja järjestelmiensä riskien arviointia', 'kaikkien käyttäjien tunnistamista passilla ennen kirjautumista', 'mainonnan kieltämistä kokonaan alle 30-vuotiailta', 'palvelinten sijoittamista jokaiseen jäsenmaahan erikseen ja kaikkien tietojen säilyttämistä paikallisesti'], 3, 'Säädöksellä pyritään turvallisempaan verkkoympäristöön. Suurimpia alustoja valvoo komissio, ja rikkomuksista voi seurata suuria sakkoja.'),
  Q('Mitä Frontex tekee?', ['tukee jäsenmaita EU:n ulkorajojen valvonnassa', 'valvoo EU:n kilpailusääntöjen noudattamista', 'jakaa EU:n maataloustukia jäsenmaille ja valvoo, että tukea saavat tilat noudattavat ehtoja', 'hoitaa euroalueen rahapolitiikkaa'], 1, 'Frontex on Euroopan raja- ja merivartioviraston nimi. Jäsenmaat vastaavat edelleen omien rajojensa valvonnasta, ja Frontex avustaa niitä.')
]);
M('YH3', 6, [
  Q('Mikä seuraavista kuuluu Puolustusvoimien lakisääteisiin tehtäviin?', ['muiden viranomaisten tukeminen esimerkiksi etsintätehtävissä', 'rikosten esitutkinta ja syytteiden nostaminen', 'rajanylityspaikkojen passintarkastus rauhan aikana', 'tullimaksujen kantaminen tuontitavaroista ja salakuljetuksen torjunta satamissa ja lentoasemilla'], 2, 'Puolustusvoimien tehtäviä ovat Suomen sotilaallinen puolustaminen, muiden viranomaisten tukeminen sekä kansainvälinen sotilaallinen apu ja kriisinhallinta. Rajatarkastukset kuuluvat Rajavartiolaitokselle.'),
  Q('Mitä siviilipalvelus tarkoittaa Suomessa?', ['asevelvollisuuden vaihtoehtoa, jossa palvelus suoritetaan aseettomana yhteiskunnan tehtävissä', 'vapaaehtoista vapaa-ajan toimintaa järjestöissä ilman lainsäädäntöä', 'ammattisotilaiden palvelusta rauhanturvaoperaatioissa', 'naisten pakollista asepalvelusta, joka suoritetaan Puolustusvoimissa samoin ehdoin kuin miesten palvelus'], 1, 'Siviilipalvelukseen voi hakeutua vakaumuksen perusteella. Naisille asepalvelus on Suomessa vapaaehtoinen.')
]);
M('YH4', 1, [
  Q('Mitä tarkoittaa, että tuomari on esteellinen?', ['hänellä on asiaan sellainen yhteys, että puolueettomuus voi vaarantua, joten hän ei saa käsitellä sitä', 'hän on sairauden vuoksi estynyt tulemasta oikeuteen, joten käsittely siirtyy', 'hänellä ei ole lainopillista koulutusta, joten hän toimii vain lautamiehenä', 'hän on jo tuominnut samaa rikosnimikettä koskevan asian aiemmin, joten hänen on jäävättävä itsensä kaikista vastaavista'], 2, 'Esimerkiksi sukulaisuus asianosaiseen tekee tuomarin esteelliseksi. Esteellisyyssäännöt turvaavat oikeudenmukaista oikeudenkäyntiä.'),
  Q('Mikä on markkinaoikeus?', ['erityistuomioistuin, joka käsittelee esimerkiksi kilpailu-, hankinta- ja tekijänoikeusasioita', 'käräjäoikeuden osasto, joka käsittelee kaikki kuluttajien valitukset', 'Kuluttajaviraston alainen lautakunta, joka antaa suosituksia', 'Euroopan unionin tuomioistuin, joka valvoo sisämarkkinoita ja ratkaisee kaikki jäsenmaiden kuluttajariidat'], 2, 'Markkinaoikeus toimii Helsingissä. Kuluttajariitalautakunta antaa vain suosituksia, eikä se ole tuomioistuin.')
]);
M('YH4', 2, [
  Q('Mitä sopimuksen sovittelu (kohtuullistaminen) tarkoittaa?', ['tuomioistuin voi muuttaa kohtuutonta sopimusehtoa tai jättää sen huomiotta', 'sopijapuolet voivat perua minkä tahansa sopimuksen ilman syytä', 'sopimus on pätevä vain, jos notaari on vahvistanut sen', 'kuluttaja saa aina puolet maksamastaan hinnasta takaisin, jos hän riitauttaa sopimuksen kuukauden kuluessa'], 3, 'Oikeustoimilain 36 pykälän mukaan kohtuutonta ehtoa voidaan sovitella. Pääsääntö on silti, että sopimukset on pidettävä.'),
  Q('Mitä tavaramerkki suojaa?', ['yrityksen tuotteiden tai palvelujen tunnusmerkkiä, kuten nimeä tai logoa', 'kirjailijan romaania ja sen käännöksiä', 'uutta teknistä keksintöä 20 vuoden ajan', 'yrityksen liikesalaisuuksia, asiakasrekistereitä ja muita julkaisemattomia tietoja kilpailijoilta'], 2, 'Tavaramerkki erottaa yrityksen tuotteet muista. Keksintöjä suojaa patentti ja teoksia tekijänoikeus.')
]);
M('YH4', 3, [
  Q('Mikä on alaikäisen edunvalvojan tehtävä?', ['hoitaa alaikäisen omaisuutta ja edustaa häntä taloudellisissa asioissa', 'päättää lapsen asuinpaikasta vanhempien erotessa', 'valvoa, että koulu noudattaa oppivelvollisuuslakia', 'periä lapsen puolesta vanhempien velat ja maksaa ne lapsen omaisuudesta ennen täysi-ikäisyyttä'], 2, 'Yleensä huoltajat ovat lapsen edunvalvojia. Holhousviranomainen valvoo erityisesti suurten omaisuuksien hoitoa.'),
  Q('Mitä tapaamisoikeus tarkoittaa?', ['lapsen oikeutta tavata vanhempaa, jonka luona hän ei asu', 'vanhemman oikeutta päättää yksin lapsen koulusta', 'isovanhempien velvollisuutta hoitaa lapsenlapsiaan', 'lastensuojelun oikeutta tarkastaa perheen koti milloin tahansa ilman ennakkoilmoitusta tai päätöstä'], 1, 'Tapaamisoikeus on ensisijaisesti lapsen oikeus. Sen tarkoitus on turvata lapsen suhde molempiin vanhempiin.')
]);
M('YH4', 4, [
  Q('Mitä työsopimuksen purkaminen tarkoittaa?', ['työsuhteen päättämistä heti ilman irtisanomisaikaa erittäin painavasta syystä', 'työsuhteen päättymistä määräaikaisen sopimuksen kauden loppuessa', 'työsuhteen päättämistä taloudellisista syistä irtisanomisaikaa noudattaen', 'työntekijän siirtämistä toiseen tehtävään samassa yrityksessä ilman, että palkka tai työehdot muuttuvat lainkaan'], 2, 'Purkaminen edellyttää esimerkiksi vakavaa velvollisuuksien rikkomista. Tavallisessa irtisanomisessa noudatetaan irtisanomisaikaa.'),
  Q('Mitä yhtiövastike tarkoittaa?', ['osakkaan taloyhtiölle maksamaa kuukausimaksua kiinteistön ylläpidosta', 'vuokralaisen vuokranantajalle maksamaa vakuutta', 'kunnalle maksettavaa kiinteistöveroa', 'pankille maksettavaa asuntolainan korkoa ja lyhennystä, jotka erääntyvät kuukauden ensimmäisenä päivänä'], 1, 'Taloyhtiön osakkaat rahoittavat vastikkeilla esimerkiksi lämmityksen, siivouksen ja korjaukset.')
]);
M('YH4', 5, [
  Q('Mitä rikoksen yritys tarkoittaa rikosoikeudessa?', ['tekijä on aloittanut rikoksen tekemisen, mutta rikos ei toteudu', 'tekijä suunnittelee rikosta mutta ei ryhdy toimiin', 'tekijä tekee rikoksen yrityksen eli osakeyhtiön nimissä', 'tekijä tunnustaa rikoksen ennen esitutkinnan alkamista, minkä vuoksi rangaistus jää aina tuomitsematta'], 3, 'Yritys on rangaistava, jos laissa niin säädetään, esimerkiksi tapon tai varkauden yritys. Pelkkä suunnittelu ei yleensä ole rangaistavaa.'),
  Q('Mitä vangitseminen tarkoittaa rikosprosessissa?', ['tuomioistuin päättää pitää rikoksesta epäillyn vapautensa menettäneenä asian käsittelyn ajan', 'poliisi ottaa ihmisen kiinni enintään vuorokaudeksi ilman syytä', 'tuomittu aloittaa lainvoimaisen vankeusrangaistuksensa suorittamisen', 'epäilty määrätään matkustuskieltoon ja ilmoittautumaan poliisiasemalle säännöllisesti koko tutkinnan ajan, mutta hän saa asua kotona'], 3, 'Vangitsemisesta päättää käräjäoikeus. Se on pakkokeino eikä rangaistus, joten epäiltyä pidetään edelleen syyttömänä.')
]);
M('YH4', 6, [
  Q('Mitä kunnallisvalitus tarkoittaa?', ['kunnan jäsenen oikeutta valittaa kunnan päätöksestä hallinto-oikeuteen sillä perusteella, että se on lainvastainen', 'kunnan oikeutta valittaa valtion päätöksistä eduskunnalle', 'kuntalaisen oikeutta vaatia kunnalta vahingonkorvausta käräjäoikeudessa', 'kunnan viranhaltijan oikeutta muuttaa valtuuston päätöksiä'], 3, 'Kunnallisvalituksen voi tehdä, vaikka päätös ei koskisi valittajaa henkilökohtaisesti. Valitusperusteena voi olla vain lainvastaisuus, ei tarkoituksenmukaisuus.'),
  Q('Mikä on Natura 2000 -verkosto?', ['EU:n luonnonsuojelualueiden verkosto, jolla suojellaan uhanalaisia lajeja ja luontotyyppejä', 'Suomen kansallispuistojen retkeilyreittien verkosto', 'YK:n ilmastosopimuksen päästöjen seurantajärjestelmä', 'Pohjoismaiden yhteinen metsänhoidon sertifikaatti, joka myönnetään vähintään sata vuotta vanhoille metsille'], 2, 'Natura-alueeseen vaikuttavista hankkeista on tehtävä luontovaikutusten arviointi ennen luvan myöntämistä.')
]);
M('YH5', 1, [
  Q('Mitä enemmistövaalitapa, kuten Ison-Britannian parlamenttivaaleissa, tarkoittaa?', ['vaalipiiristä valitaan eniten ääniä saanut ehdokas, eikä muiden ehdokkaiden äänistä jää edustusta', 'puolueet saavat paikkoja täsmälleen saamiensa äänimäärien suhteessa', 'äänestäjä asettaa kaikki ehdokkaat paremmuusjärjestykseen', 'parlamentti valitsee uudet jäsenensä itse enemmistöpäätöksellä aina, kun joku edellisistä jäsenistä luopuu paikastaan'], 2, 'Yhden hengen vaalipiireissä pienet puolueet jäävät helposti ilman edustusta. Suomessa käytetään suhteellista vaalitapaa.'),
  Q('Eduskuntavaalien suurin puolue jää oppositioon. Miten se on mahdollista?', ['muut puolueet muodostavat yhdessä enemmistöhallituksen ilman sitä', 'vaalitulos mitätöidään, jos suurin puolue ei pääse hallitukseen', 'presidentti valitsee hallituksen vaalituloksesta riippumatta ja nimittää ministerit omien näkemystensä perusteella', 'suurin puolue jää aina perustuslain mukaan oppositioon'], 2, 'Hallitus tarvitsee eduskunnan luottamuksen. Yleensä suurin puolue johtaa hallitusneuvotteluja, mutta enemmistö voi syntyä ilman sitäkin.')
]);
M('YH5', 2, [
  Q('Tuotteen verollinen hinta on 125,50 euroa, ja siihen sisältyy 25,5 %:n arvonlisävero. Mikä on veroton hinta?', ['100,00 euroa', '93,50 euroa', '74,50 euroa', '99,50 euroa'], 2, 'Verollinen hinta = veroton hinta × 1,255, joten veroton hinta = 125,50 / 1,255 = 100 euroa. Veron osuus on 25,50 euroa.'),
  Q('Yrityksen liikevaihto on 500 000 euroa ja kulut 450 000 euroa. Mikä on tulos ennen veroja?', ['50 000 euroa voittoa', '950 000 euroa voittoa', '50 000 euroa tappiota', '450 000 euroa voittoa'], 1, 'Tulos = tuotot − kulut = 500 000 − 450 000 = 50 000 euroa. Liikevaihto ei itsessään kerro kannattavuudesta.')
]);
M('YH5', 3, [
  Q('Jäsenmaan laki on ristiriidassa EU-asetuksen kanssa. Kumpaa tuomioistuimen on sovellettava?', ['EU-asetusta, koska EU-oikeudella on etusija kansalliseen lakiin nähden', 'kansallista lakia, koska eduskunta on säätänyt sen', 'kumpaakaan, vaan asia siirtyy jäsenmaassa sitovaan kansanäänestykseen, jonka tulos ratkaisee riidan', 'sitä, joka on tullut voimaan myöhemmin'], 2, 'EU-oikeuden etusija on vakiintunut periaate. Asetus on suoraan sovellettavaa oikeutta kaikissa jäsenmaissa.'),
  Q('Mikä yhdistää kuntalaisaloitetta ja eurooppalaista kansalaisaloitetta?', ['kumpikaan ei velvoita päättäjiä hyväksymään aloitteen sisältöä', 'kummankin allekirjoittajien on oltava vähintään 18-vuotiaita Suomen kansalaisia', 'kumpikin johtaa automaattisesti sitovaan kansanäänestykseen', 'kummassakin tarvitaan miljoona allekirjoitusta'], 3, 'Aloitteet velvoittavat käsittelemään asian, mutta päätösvalta säilyy kunnalla tai komissiolla. Eurooppalaisessa kansalaisaloitteessa tarvitaan miljoona allekirjoitusta usean maan kansalaisilta.')
]);

/* ---------- Biologia ---------- */
M('BI1', 1, [
  Q('Mitä tarkoittaa, että tutkimuksen tulos on tilastollisesti merkitsevä?', ['ryhmien välinen ero on niin suuri, ettei se todennäköisesti johdu sattumasta', 'tulos on varmasti tärkeä ihmisten arkielämän ja terveyden kannalta', 'tutkimuksessa on ollut mukana vähintään tuhat koehenkilöä tai näytettä', 'tulos on julkaistu arvostetussa ja vertaisarvioidussa kansainvälisessä tiedelehdessä'], 3, 'Tilastollinen merkitsevyys kertoo, kuinka todennäköisesti havaittu ero olisi syntynyt sattumalta. Se ei kerro, onko ero käytännössä suuri tai tärkeä.'),
  Q('Mikä on in vitro -koe?', ['koe, joka tehdään elävän eliön ulkopuolella esimerkiksi koeputkessa', 'koe, joka tehdään luonnossa ilman ihmisen väliintuloa tai mittalaitteita', 'koe, jossa käytetään vain tietokonemalleja ja simulaatioita', 'koe, joka tehdään kokonaisessa elävässä eliössä, kuten hiiressä tai rotassa'], 2, 'In vitro tarkoittaa "lasissa". Elävässä eliössä tehtävä koe on in vivo ja tietokoneella tehtävä in silico.')
]);
M('BI1', 2, [
  Q('Mitä stromatoliitit kertovat elämän historiasta?', ['ne ovat syanobakteerien kerrostamia rakenteita ja vanhimpia elämän jälkiä', 'ne ovat ensimmäisten maakasvien kivettyneitä juuria noin 400 miljoonan vuoden takaa', 'ne ovat dinosaurusten munankuoria, joista on onnistuttu eristämään DNA:ta', 'ne ovat meteoriittien mukana Maahan tulleita aminohappokiteitä'], 3, 'Stromatoliitteja on yli 3,5 miljardia vuotta vanhoissa kivissä. Syanobakteerien yhteyttäminen tuotti happea ilmakehään.'),
  Q('Mitä tarkoitetaan LUCA:lla (last universal common ancestor)?', ['kaikkien nykyisten eliöiden viimeistä yhteistä kantamuotoa', 'ensimmäistä monisoluista eläintä, josta kaikki eläimet polveutuvat', 'vanhinta tunnettua ihmisen esi-isää Itä-Afrikan kaivauksista', 'ensimmäistä virusta, joka infektoi bakteerin'], 2, 'LUCA oli todennäköisesti yksisoluinen esitumallinen eliö, jolla oli DNA, RNA, ribosomit ja sama geneettinen koodi kuin nykyeliöillä.')
]);
M('BI1', 3, [
  Q('Mitä kaksineuvoisuus tarkoittaa eläimillä, kuten kastemadolla?', ['samalla yksilöllä on sekä naaras- että koirassukurauhaset', 'yksilö lisääntyy vain jakautumalla kahdeksi uudeksi yksilöksi', 'lajin koiraat ja naaraat näyttävät ulkoisesti täysin erilaisilta', 'yksilö vaihtaa sukupuolta jokaisen lisääntymiskauden jälkeen'], 2, 'Kaksineuvoiset kastemadot hedelmöittävät silti yleensä toisensa ristiin, mikä lisää muuntelua.'),
  Q('Miksi puutarhuri lisää omenapuulajiketta varttamalla eikä siemenistä?', ['vartetut puut ovat emopuun kaltaisia, joten lajikkeen ominaisuudet säilyvät', 'siemenistä ei voi koskaan kasvaa omenapuuta, koska omenan siemenet ovat steriilejä', 'varttaminen lisää puun perimän muuntelua enemmän kuin suvullinen lisääntyminen', 'siemenistä kasvaneet puut kantavat aina täsmälleen saman lajikkeen omenia'], 2, 'Omenapuun siemenet syntyvät suvullisesti, joten jälkeläinen eroaa emopuusta. Varttaminen on kasvullista lisäämistä, joka tuottaa klooneja.')
]);
M('BI1', 4, [
  Q('Mitä vakauttava valinta tarkoittaa?', ['keskimääräiset yksilöt menestyvät parhaiten, ja ääripäät karsiutuvat', 'toinen ääripää menestyy parhaiten, ja populaation keskiarvo siirtyy sitä kohti', 'molemmat ääripäät menestyvät, ja populaatio jakautuu kahteen ryhmään', 'kaikki yksilöt menestyvät yhtä hyvin ominaisuuksista riippumatta'], 2, 'Esimerkiksi hyvin pienet ja hyvin suuret vastasyntyneet ovat perinteisesti selvinneet huonommin kuin keskikokoiset.'),
  Q('Mitä keinotekoinen valinta tarkoittaa?', ['ihminen valitsee lisääntymään yksilöt, joilla on toivottuja ominaisuuksia', 'luonto valitsee yksilöt satunnaisesti ilman ympäristön vaikutusta', 'eliöt valitsevat itse puolisonsa näyttävien ominaisuuksien perusteella', 'laboratoriossa muokataan geenejä suoraan ilman yksilöiden risteyttämistä'], 1, 'Darwin käytti kotieläinten ja viljelykasvien jalostusta esimerkkinä siitä, miten valinta voi muuttaa populaatioita.')
]);
M('BI1', 5, [
  Q('Mitä kambrikauden räjähdyksellä tarkoitetaan?', ['useimpien eläinpääjaksojen nopeaa ilmaantumista fossiileihin noin 540 miljoonaa vuotta sitten', 'dinosaurusten sukupuuttoa suuren meteoriitin törmäyksen jälkeen noin 66 miljoonaa vuotta sitten', 'ensimmäisten kasvien nousua maalle ja ilmakehän hapettumista', 'nisäkkäiden nopeaa monimuotoistumista viimeisen jääkauden päätyttyä'], 3, 'Kambrikaudella syntyi suhteellisen lyhyessä ajassa monimuotoisia eläinryhmiä, ja kovat kuoret säilyivät hyvin fossiileina.'),
  Q('Miksi Tiktaalik-fossiili on merkittävä?', ['se on kalan ja maaselkärankaisten välimuoto, jonka evissä on raajan kaltaisia luita', 'se on vanhin tunnettu lintu, jolla oli vielä hampaat ja pitkä luinen häntä', 'se on ensimmäinen löydetty ihmisapina, joka kulki pystyasennossa kahdella jalalla', 'se on dinosaurus, jonka fossiilista löytyi säilynyttä DNA:ta'], 3, 'Tiktaalik (noin 375 miljoonaa vuotta) etsittiin tietyn ikäisistä kerrostumista teorian ennusteen perusteella, ja löytö tuki selkärankaisten maallenousun selitystä.')
]);
M('BI1', 6, [
  Q('Mihin selkärankaisten luokkaan valaat kuuluvat?', ['nisäkkäisiin', 'kaloihin', 'matelijoihin', 'sammakkoeläimiin'], 1, 'Valaat hengittävät keuhkoilla, synnyttävät eläviä poikasia ja imettävät niitä. Ne polveutuvat maalla eläneistä nisäkkäistä.'),
  Q('Mikä osa ruskeakarhun tieteellisestä nimestä Ursus arctos ilmaisee suvun?', ['Ursus', 'arctos', 'Ursidae', 'Carnivora'], 2, 'Lajinimessä ensimmäinen osa on suku ja toinen lajiepiteetti. Ursidae on heimo (karhut) ja Carnivora lahko (petoeläimet).')
]);
M('BI2', 1, [
  Q('Mitä nitrifikaatio tarkoittaa typen kierrossa?', ['bakteerit hapettavat ammoniumin nitriitiksi ja edelleen nitraatiksi', 'bakteerit muuttavat nitraatin typpikaasuksi, joka palaa takaisin ilmakehään', 'kasvit sitovat ilmakehän typpikaasua suoraan lehtiensä ilmarakojen kautta', 'salama muuttaa ilmakehän hapen otsoniksi'], 3, 'Nitraatti on kasveille hyvin käyttökelpoinen typen muoto. Typpikaasun palauttaminen ilmaan on denitrifikaatiota.'),
  Q('Mitä denitrifikaatio tarkoittaa?', ['bakteerit muuttavat hapettomissa oloissa nitraatin typpikaasuksi', 'kasvit ottavat nitraattia juuriensa kautta proteiinien rakennusaineeksi', 'hajottajat vapauttavat kuolleesta eloperäisestä aineksesta ammoniumia maaperään', 'palkokasvien juurinystyrät sitovat ilmakehän typpeä'], 3, 'Denitrifikaatio palauttaa typpeä ilmakehään. Sitä tapahtuu esimerkiksi märässä maaperässä ja järvien pohjalla.')
]);
M('BI2', 2, [
  Q('Mikä kuvaa K-strategian lajia, kuten norsua?', ['jälkeläisiä on vähän, ja niistä huolehditaan pitkään', 'jälkeläisiä on paljon, eikä niistä huolehdita lainkaan', 'laji lisääntyy vain suvuttomasti nopeissa sukupolvissa', 'populaation koko vaihtelee jyrkästi vuodesta toiseen'], 2, 'K-strategistit elävät yleensä vakaissa ympäristöissä, joissa populaatio pysyy lähellä kantokykyä.'),
  Q('Mitä batesiaaninen mimikri tarkoittaa?', ['vaaraton laji muistuttaa vaarallista lajia, kuten kukkakärpänen ampiaista', 'kaksi myrkyllistä lajia muistuttaa toisiaan ja vahvistaa näin yhteistä varoitusväriä', 'saalistaja maastoutuu ympäristöönsä päästäkseen huomaamatta lähelle saalista', 'eläin vaihtaa väriä vuodenajan mukaan pysyäkseen huomaamattomana'], 3, 'Saalistaja oppii välttämään vaarallista mallilajia ja välttää siksi myös jäljittelijää. Kahden vaarallisen lajin samankaltaisuus on Müllerin mimikriä.')
]);
M('BI2', 3, [
  Q('Mikä on Huippuvuorten siemenholvin tehtävä?', ['säilyttää viljelykasvien siemeniä geneettisen monimuotoisuuden turvaamiseksi', 'kasvattaa arktisia kasveja kaupalliseen viljelyyn Pohjois-Euroopan oloihin', 'tutkia jäätiköiden sulamista ja merenpinnan nousua pitkillä mittaussarjoilla', 'varastoida ilmakehän hiiltä ikiroudan sisään'], 2, 'Siemenpankki on varmuusvarasto, jos lajikkeita katoaa esimerkiksi sodan, tautien tai ilmastonmuutoksen vuoksi.'),
  Q('Mitä sateenvarjolaji tarkoittaa luonnonsuojelussa?', ['lajia, jonka suojelu turvaa samalla monia muita saman elinympäristön lajeja', 'lajia, joka levittää siemeniään laajoille alueille tuulen ja veden avulla', 'lajia, joka suojaa muita lajeja saalistajilta omalla ruumiillaan', 'lajia, joka on levinnyt ihmisen mukana kaikkiin maanosiin'], 2, 'Esimerkiksi liito-oravan tai metson elinympäristöjen suojelu hyödyttää monia muitakin vanhan metsän lajeja.')
]);
M('BI3', 1, [
  Q('Miksi metaani on ilmastonmuutoksen kannalta merkittävä kaasu?', ['se on hiilidioksidia voimakkaampi kasvihuonekaasu, jota vapautuu esimerkiksi märehtijöistä', 'se hajottaa yläilmakehän otsonikerrosta ja lisää maahan tulevan UV-säteilyn määrää', 'se viilentää ilmastoa heijastamalla auringonvaloa takaisin avaruuteen', 'se on ilmakehän yleisin kaasu, joten sen määrä yksin ratkaisee lämpötilan'], 2, 'Metaanimolekyyli lämmittää ilmastoa selvästi hiilidioksidia tehokkaammin, mutta se hajoaa ilmakehässä noin kymmenessä vuodessa. Lähteitä ovat myös suot ja kaatopaikat.'),
  Q('Miksi lumen ja jään väheneminen arktisella alueella kiihdyttää lämpenemistä?', ['tummempi maa ja vesi heijastavat vähemmän auringon säteilyä kuin lumi ja jää', 'sulava jää vapauttaa ilmakehään suuria määriä siihen sitoutunutta hiilidioksidia', 'jään alta paljastuu tulivuoria, jotka lämmittävät ympäröivää ilmaa', 'sulava jää lisää pilvisyyttä, joka estää kaiken lämmön pääsyn avaruuteen'], 2, 'Ilmiötä kutsutaan albedopalautteeksi. Lisäksi ikiroudan sulaminen voi vapauttaa metaania ja hiilidioksidia.')
]);
M('BI3', 2, [
  Q('Miksi PFAS-yhdisteet ovat ympäristöongelma?', ['ne hajoavat luonnossa erittäin hitaasti ja kertyvät eliöihin', 'ne aiheuttavat järvissä nopeaa ja runsasta sinilevien kasvua', 'ne ovat radioaktiivisia ja säteilevät maaperässä vuosisatoja', 'ne hajottavat otsonikerrosta yläilmakehässä'], 2, 'PFAS-yhdisteitä on käytetty esimerkiksi sammutusvaahdoissa ja vettä hylkivissä pinnoitteissa. Niitä kutsutaan "ikuisiksi kemikaaleiksi".'),
  Q('Miksi supikoira on haitallinen vieraslaji Suomessa?', ['se saalistaa maassa pesivien lintujen munia ja poikasia ja levittää tauteja', 'se kaivaa pesäkoloja, jotka sortuttavat jokien rantapenkereet ja tulvavallit', 'se syö puiden kuorta niin paljon, että nuoret metsät kuolevat laajoilta alueilta', 'se pölyttää vain vieraita kasvilajeja, jolloin kotimaiset kasvit vähenevät'], 2, 'Supikoira on levinnyt Suomeen idästä. Se voi levittää esimerkiksi raivotautia ja heisimatoja ja verottaa kosteikkolintujen pesintää.')
]);
M('BI3', 3, [
  Q('Kuka hallinnoi Suomen kansallispuistoja?', ['Metsähallitus', 'Suomen ympäristökeskus', 'alueen kunnat', 'Luonnonvarakeskus'], 1, 'Metsähallituksen Luontopalvelut hoitaa valtion suojelualueita, kuten kansallispuistoja, ja niiden retkeilypalveluja.'),
  Q('Mitä EU:n ennallistamisasetus (2024) edellyttää jäsenmailta?', ['heikentyneiden luontotyyppien ennallistamista sovittujen tavoitteiden ja aikataulujen mukaan', 'kaikkien talousmetsien hakkuiden lopettamista vuoteen 2030 mennessä', 'vieraslajien istuttamista tuhoutuneille alueille monimuotoisuuden lisäämiseksi', 'koko maatalousmaan muuttamista luonnonsuojelualueiksi vuoteen 2050 mennessä'], 3, 'Asetuksen mukaan ennallistamistoimia on kohdistettava vuoteen 2030 mennessä ainakin 20 prosenttiin EU:n maa- ja merialueista.')
]);
M('BI4', 1, [
  Q('Mitkä neljä alkuainetta muodostavat suurimman osan biomolekyyleistä?', ['hiili, vety, happi ja typpi', 'hiili, rauta, kalsium ja natrium', 'vety, helium, happi ja kalium', 'happi, pii, alumiini ja rauta'], 1, 'Näiden lisäksi esimerkiksi fosforia on nukleiinihapoissa ja ATP:ssä, ja rikkiä on joissakin aminohapoissa.'),
  Q('Mitä tapahtuu eläinsolulle hypertonisessa liuoksessa?', ['solu menettää vettä osmoosin vuoksi ja kutistuu', 'solu ottaa vettä osmoosin vuoksi ja lopulta halkeaa', 'solun tilavuus ei muutu, koska liuos on tasapainossa solun kanssa', 'solu ottaa liuenneita aineita aktiivisesti sisäänsä ja kasvaa'], 2, 'Hypertonisessa liuoksessa liuenneiden aineiden pitoisuus on suurempi kuin solussa, joten vesi siirtyy solusta ulos.')
]);
M('BI4', 2, [
  Q('Mikä on peroksisomin tehtävä solussa?', ['hajottaa vetyperoksidia ja pitkäketjuisia rasvahappoja', 'tuottaa solun ATP:stä suurimman osan soluhengityksessä', 'kuljettaa valmiita proteiineja solukalvolle eritettäviksi', 'säilyttää solun perintöaineksen tumakotelon sisällä'], 3, 'Peroksisomeissa oleva katalaasientsyymi hajottaa solulle myrkyllisen vetyperoksidin vedeksi ja hapeksi.'),
  Q('Mitä plasmodesmit ovat?', ['kasvisolujen välisiä soluliman yhteyksiä soluseinän läpi', 'eläinsolujen pinnan liikkuvia karvamaisia ulokkeita', 'bakteerien pieniä rengasmaisia DNA-molekyylejä', 'mitokondrion sisäkalvon poimuja, joissa syntyy ATP:tä'], 3, 'Plasmodesmien kautta kasvisolut voivat siirtää aineita ja viestejä suoraan toisilleen. Bakteerien rengasmaiset DNA-molekyylit ovat plasmideja.')
]);
M('BI4', 3, [
  Q('Mikä on antikodoni?', ['tRNA:n kolmen emäksen jakso, joka pariutuu mRNA:n kodonin kanssa', 'mRNA:n kolmen emäksen jakso, joka lopettaa translaation ribosomissa', 'DNA:n jakso, johon RNA-polymeraasi kiinnittyy transkription alussa', 'entsyymi, joka liittää aminohapot toisiinsa'], 2, 'Antikodonin ansiosta tRNA tuo ribosomiin oikean aminohapon kodonin mukaisesti.'),
  Q('Mitä tarkoittaa, että geneettinen koodi on degeneroitunut (redundantti)?', ['useampi kuin yksi kodoni voi koodata samaa aminohappoa', 'koodi on muuttunut evoluution aikana jokaisella lajilla täysin erilaiseksi', 'osa kodoneista ei koodaa mitään ja jää aina lukematta translaatiossa', 'yksi kodoni voi koodata useita eri aminohappoja tilanteen mukaan'], 3, '64 kodonia koodaa 20 aminohappoa ja lopetussignaaleja. Siksi osa pistemutaatioista ei muuta proteiinin aminohappojärjestystä.')
]);
M('BI4', 4, [
  Q('Mitä tylakoidit ovat?', ['viherhiukkasen kalvorakenteita, joissa valoreaktiot tapahtuvat', 'mitokondrion sisäkalvon poimuja, joissa syntyy suurin osa solun ATP:stä', 'kasvisolun vakuoleja, joihin varastoidaan tärkkelystä talven varalle', 'lehden pinnan aukkoja, joiden kautta kaasut kulkevat'], 2, 'Tylakoidikalvoissa on klorofylliä. Calvinin sykli tapahtuu viherhiukkasen stroomassa.'),
  Q('Miksi kasvien lehdet näyttävät vihreiltä?', ['klorofylli heijastaa vihreää valoa ja absorboi erityisesti punaista ja sinistä', 'klorofylli absorboi vihreää valoa tehokkaimmin ja käyttää sen kokonaan yhteyttämiseen', 'lehdet sisältävät vihreää väriainetta, joka suojaa niitä kasvinsyöjähyönteisiltä', 'lehdet heijastavat kaikkia aallonpituuksia yhtä paljon'], 2, 'Kasvit hyödyntävät huonoiten juuri vihreää valoa, ja siksi se heijastuu silmiimme.')
]);
M('BI4', 5, [
  Q('Mikä on sentromeeri?', ['kromosomin kohta, jossa sisarkromatidit ovat kiinni toisissaan', 'solun keskellä oleva soluelin, joka tuottaa ribosomien osia', 'kromosomin pään toistojakso, joka lyhenee jokaisessa jakautumisessa', 'tumakotelon aukko, jonka kautta mRNA siirtyy solulimaan'], 2, 'Sukkularihmat kiinnittyvät sentromeerin alueelle ja vetävät kromatidit erilleen anafaasissa. Kromosomin päät ovat telomeerejä.'),
  Q('Mitä tapahtuu mitoosin telofaasissa?', ['kromosomiryhmien ympärille muodostuu uudet tumakotelot', 'kromosomit asettuvat jonoon solun keskitasoon', 'sisarkromatidit erkanevat solun vastakkaisiin päihin', 'DNA kahdentuu ennen kuin jakautuminen alkaa'], 2, 'Telofaasin aikana tai sen jälkeen solulima jakautuu (sytokineesi), ja syntyy kaksi tytärsolua.')
]);
M('BI4', 6, [
  Q('Mitä geenien kytkeytyminen tarkoittaa?', ['samassa kromosomissa lähekkäin olevat geenit periytyvät yleensä yhdessä', 'kaksi eri alleelia ilmenee heterotsygootilla yhtä aikaa ja yhtä voimakkaasti', 'geeni ilmenee vain, jos jokin ympäristötekijä laukaisee sen', 'useampi geeni vaikuttaa yhdessä samaan ominaisuuteen'], 3, 'Kytkeytyneet geenit eivät noudata Mendelin itsenäisen periytymisen sääntöä. Tekijäinvaihdunta voi silti erottaa ne toisistaan.'),
  Q('Herneen keltainen siemenväri (Y) on vallitseva vihreään (y) nähden. Risteytyksestä Yy × Yy saadaan 400 hernettä. Montako niistä odotetaan olevan vihreitä?', ['noin 100', 'noin 200', 'noin 300', 'ei yhtään'], 2, 'Vihreä siemen syntyy vain genotyypistä yy, jonka todennäköisyys on 1/4. 400 · 1/4 = 100.')
]);
M('BI5', 1, [
  Q('Mikä on nivelside?', ['sidekudosrakenne, joka yhdistää luita toisiinsa nivelessä', 'rakenne, joka kiinnittää lihaksen luuhun ja välittää sen vedon', 'luun sisällä oleva verisoluja tuottava pehmeä kudos', 'rustokerros, joka peittää luiden päitä nivelessä'], 2, 'Lihaksen luuhun kiinnittää jänne. Nivelsiteet tukevat niveltä ja rajoittavat sen liikkeitä.'),
  Q('Mikä on rasvakudoksen tehtävä elimistössä?', ['varastoida energiaa ja eristää lämpöä', 'tuottaa punasoluja ja verihiutaleita', 'supistua ja liikuttaa luita nivelissä', 'johtaa hermoimpulsseja aivoihin'], 1, 'Rasvakudos on sidekudosta. Se myös tuottaa hormoneja, kuten kylläisyyden tunteeseen vaikuttavaa leptiiniä.')
]);
M('BI5', 2, [
  Q('Mikä on parasympaattisen hermoston tehtävä?', ['rauhoittaa elimistöä ja edistää ruoansulatusta levossa', 'valmistaa elimistöä taisteluun tai pakoon vaaratilanteessa', 'ohjata luurankolihasten tahdonalaisia liikkeitä', 'välittää kipuviestejä iholta selkäytimeen'], 2, 'Parasympaattinen hermosto hidastaa sydämen sykettä. Sympaattinen hermosto toimii sille vastakkaisesti stressitilanteissa.'),
  Q('Mikä on tappisolujen tehtävä silmässä?', ['värinäkö ja tarkka näkö kirkkaassa valossa', 'hämäränäkö ja liikkeen havaitseminen pimeässä', 'silmän sisäisen nesteen tuottaminen ja paineen säätely', 'mykiön muodon muuttaminen tarkentamista varten'], 2, 'Tappisoluja on eniten verkkokalvon keskikuopassa. Sauvasolut ovat herkempiä heikolle valolle mutta eivät erottele värejä.')
]);
M('BI5', 3, [
  Q('Mikä on pepsiinin tehtävä?', ['pilkkoa proteiineja mahalaukussa', 'pilkkoa tärkkelystä suussa', 'emulgoida rasvoja ohutsuolessa', 'imeyttää vettä paksusuolessa'], 2, 'Pepsiini toimii parhaiten mahalaukun happamissa oloissa. Tärkkelystä pilkkoo amylaasi, ja sappi emulgoi rasvoja.'),
  Q('Mikä on haimanesteen bikarbonaatin tehtävä?', ['neutraloida mahalaukusta tuleva hapan ruokasula ohutsuolessa', 'pilkkoa proteiinit aminohapoiksi jo mahalaukussa ennen ohutsuolta', 'säädellä veren sokeripitoisuutta hormonin tavoin', 'tappaa ravinnon mukana tulevat bakteerit jo suussa'], 3, 'Ohutsuolen entsyymit toimivat lähes neutraaleissa oloissa, joten mahahapon vaikutus on kumottava.')
]);
M('BI5', 4, [
  Q('Mikä on keuhkoverenkierron tehtävä?', ['kuljettaa veri oikeasta kammiosta keuhkoihin hapetettavaksi ja takaisin sydämeen', 'kuljettaa hapekasta verta vasemmasta kammiosta kaikkiin elimistön kudoksiin', 'kuljettaa kudosnestettä imusolmukkeiden kautta takaisin laskimoihin', 'kuljettaa ravintoaineita suolistosta suoraan maksaan'], 2, 'Keuhkoverenkierto eli pieni verenkierto palauttaa veren vasempaan eteiseen. Iso verenkierto alkaa vasemmasta kammiosta. Suolistosta maksaan veri kulkee porttilaskimoa pitkin.'),
  Q('Mikä on anemian yleinen syy?', ['raudanpuute, jolloin hemoglobiinia muodostuu liian vähän', 'liian suuri verihiutaleiden määrä veressä ja veren hyytyminen', 'liian korkea verenpaine valtimoissa pitkän ajan kuluessa', 'valkosolujen liiallinen määrä tulehduksen aikana'], 1, 'Anemiassa veren hapenkuljetuskyky heikkenee. Oireita ovat esimerkiksi väsymys ja kalpeus.')
]);
M('BI5', 5, [
  Q('Mikä on auttaja-T-solujen tehtävä immuunipuolustuksessa?', ['aktivoida B-soluja ja tappaja-T-soluja', 'tuottaa itse vasta-aineita veriplasmaan', 'syödä bakteereja ja kuollutta solukkoa kudoksista', 'tuottaa histamiinia allergisen reaktion aikana'], 3, 'HIV tuhoaa auttaja-T-soluja, minkä vuoksi koko hankittu immuniteetti heikkenee.'),
  Q('Mitä talirauhaset tekevät?', ['erittävät ihoa ja karvoja suojaavaa rasvaa', 'erittävät hikeä, joka viilentää elimistöä', 'tuottavat melaniinia, joka suojaa UV-säteilyltä', 'aistivat kosketusta ja painetta ihossa'], 1, 'Tali pitää ihon pinnan joustavana ja vähentää veden haihtumista. Hiki tulee hikirauhasista ja melaniini melanosyyteistä.')
]);
M('BI5', 6, [
  Q('Mikä on FSH-hormonin tehtävä naisella?', ['edistää munarakkuloiden kypsymistä munasarjoissa', 'laukaista ja voimistaa synnytyksen supistukset', 'ylläpitää kohdun limakalvoa koko raskauden ajan', 'käynnistää maidoneritys imetyksen aikana'], 2, 'FSH eli follikkelia stimuloiva hormoni tulee aivolisäkkeestä. Synnytyksen supistuksia voimistaa oksitosiini ja limakalvoa ylläpitää keltarauhashormoni.'),
  Q('Mikä on kohdunulkoinen raskaus?', ['raskaus, jossa alkio kiinnittyy kohdun ulkopuolelle, yleensä munanjohtimeen', 'raskaus, jossa alkio kehittyy ensin koeputkessa ennen siirtoa kohtuun', 'raskaus, jossa kaksi alkiota kehittyy samasta munasolusta', 'raskaus, joka jatkuu yli 42 raskausviikon'], 2, 'Kohdunulkoinen raskaus ei voi kehittyä normaalisti, ja se voi aiheuttaa vaarallisen sisäisen verenvuodon.')
]);
M('BI6', 1, [
  Q('Mitä Gram-värjäyksellä selvitetään bakteereista?', ['niiden soluseinän rakenne, jonka perusteella ne jaetaan kahteen ryhmään', 'niiden perimän koko emäspareina ja geenien tarkka lukumäärä', 'niiden kyky tuottaa antibiootteja ja muita bakteereja tappavia aineita', 'niiden lisääntymisnopeus eri lämpötiloissa'], 3, 'Grampositiivisilla bakteereilla on paksu peptidoglykaaniseinä, gramnegatiivisilla ohut seinä ja ulkokalvo. Tieto auttaa valitsemaan antibiootin.'),
  Q('Mikä on prioni?', ['väärin laskostunut proteiini, joka saa muut samanlaiset proteiinit laskostumaan väärin', 'pieni virus, joka infektoi vain kasvisoluja', 'bakteerin rengasmainen DNA-molekyyli', 'sieni-itiö, joka kestää kuivuutta vuosia'], 3, 'Prionit aiheuttavat esimerkiksi hullun lehmän tautia. Niissä ei ole lainkaan perintöainesta.')
]);
M('BI6', 2, [
  Q('Mitä homejuustojen valmistuksessa käytetään?', ['homesieniä, kuten Penicillium-suvun lajeja', 'hiivasieniä, jotka tuottavat juustoon alkoholia', 'syanobakteereja, jotka yhteyttävät juuston pinnalla', 'viruksia, jotka hajottavat maidon proteiinit'], 1, 'Esimerkiksi sinihomejuuston ja valkohomejuuston aromi ja rakenne syntyvät homesienten toiminnasta.'),
  Q('Miksi hapankaali säilyy pitkään?', ['maitohappobakteerien tuottama happamuus estää haitallisten mikrobien kasvua', 'hapankaaliin lisätty alkoholi tappaa kaikki bakteerit ja homeet', 'kaali sisältää luonnostaan antibiootteja, jotka vahvistuvat säilytyksen aikana', 'happamoitumisessa kaalista poistuu kaikki vesi'], 2, 'Maitohappokäyminen on vanha säilöntämenetelmä. Sama periaate toimii esimerkiksi jogurtissa ja kimchissä.')
]);
M('BI6', 3, [
  Q('Mihin DNA-mikrosirua käytetään?', ['tutkimaan samanaikaisesti tuhansien geenien ilmenemistä tai muunnoksia', 'monistamaan yksittäistä DNA-jaksoa miljoonia kertoja lämpösyklien avulla', 'leikkaamaan DNA:ta tietyistä emäsjärjestyksistä', 'liittämään vieraan geenin bakteerin plasmidiin'], 3, 'Sirulla on tuhansia tunnettuja DNA-jaksoja, joihin näytteen leimattu DNA tai RNA tarttuu. Monistaminen tehdään PCR:llä.'),
  Q('Mitä transformaatio tarkoittaa geenitekniikassa?', ['bakteeri ottaa sisäänsä vierasta DNA:ta, esimerkiksi plasmidin', 'solu muuttuu syöpäsoluksi kertyneiden mutaatioiden vuoksi', 'mRNA käännetään proteiiniksi ribosomissa', 'DNA:n emäsjärjestys luetaan sekvensointilaitteella'], 2, 'Bakteereita voidaan käsitellä esimerkiksi lämpöshokilla, jotta ne ottavat plasmideja vastaan.')
]);
M('BI6', 4, [
  Q('Mikä on kultainen riisi?', ['geenimuunneltu riisi, joka tuottaa A-vitamiinin esiastetta beetakaroteenia', 'perinteisellä jalostuksella saatu riisi, joka kasvaa suolaisessa merivedessä', 'riisilajike, jonka jyvät on päällystetty kullalla säilyvyyden parantamiseksi', 'Aasian vanhin viljelty riisilajike, jota pidetään pyhänä'], 2, 'Kultaisella riisillä pyritään vähentämään A-vitamiinin puutetta alueilla, joilla riisi on pääravinto.'),
  Q('Mitä CAR-T-soluhoidossa tehdään?', ['potilaan omat T-solut muokataan tunnistamaan syöpäsolut ja palautetaan elimistöön', 'potilaalle siirretään luovuttajan punasoluja vaikean anemian hoitamiseksi', 'syöpäkasvain poistetaan leikkauksella ja korvataan kantasoluilla', 'potilaalle annetaan antibiootteja, jotka tuhoavat syöpäsolut'], 3, 'CAR-T on geenimuunneltu solulääke, jota käytetään esimerkiksi joidenkin leukemioiden ja lymfoomien hoidossa.')
]);
M('BI6', 5, [
  Q('Mitä FinnGen-tutkimushanke tutkii?', ['suomalaisten biopankkinäytteiden genomitietoa ja sairauksien perinnöllistä taustaa', 'Suomen metsien puulajien perimää ja niiden kasvunopeutta', 'Itämeren kalakantojen geneettistä monimuotoisuutta ja kalastuksen vaikutuksia', 'muinaisten suomalaisten luurankojen DNA:ta arkeologisista kaivauksista'], 2, 'Suomalaisten perimä on tutkimukselle arvokas, koska väestöhistorian vuoksi jotkin harvinaiset geenimuodot ovat Suomessa yleisempiä.'),
  Q('Mitä muinais-DNA:n tutkimus on tuonut ihmisen historian tutkimukseen?', ['luiden DNA:sta voidaan selvittää väestöjen sukulaisuuksia ja muuttoliikkeitä', 'muinais-DNA:sta voidaan kloonata sukupuuttoon kuolleita ihmislajeja elävinä', 'muinais-DNA osoittaa, että nykyihmisellä ei ole lainkaan neandertalilaisperimää', 'muinais-DNA:n avulla voidaan lukea suoraan esihistoriallisten ihmisten kieli'], 2, 'Esimerkiksi Svante Pääbo sai Nobelin palkinnon (2022) neandertalinihmisen genomin selvittämisestä. Nykyihmisen perimässä on pieni osuus neandertalilaisperäistä DNA:ta.')
]);
M('BI7', 1, [
  Q('Kasvilla on 2n = 14 kromosomia. Montako kromosomia on sen siitepölyhiukkasen siittiötumassa?', ['7', '14', '28', '3'], 2, 'Sukusolut ja niiden tumat ovat haploideja (n), joten niissä on puolet diploidin solun kromosomeista: 14 / 2 = 7.'),
  Q('Kalan, linnun ja ihmisen alkioilla on samankaltaiset nielukaaret. Mitä tämä havainto tukee?', ['yhteistä polveutumista, sillä alkionkehityksessä näkyy yhteisen kantamuodon piirteitä', 'sitä, että ihminen hengittää alkiona kiduksilla samalla tavalla kuin kala', 'konvergenttia evoluutiota, jossa eri lajit kehittävät samat rakenteet toisistaan riippumatta', 'sitä, että kaikki selkärankaiset ovat eläneet samassa ympäristössä'], 3, 'Nielukaarista kehittyy eri ryhmillä eri rakenteita, kalalla kidukset ja ihmisellä esimerkiksi osia korvasta ja kurkusta. Samankaltaisuus kertoo sukulaisuudesta.')
]);
M('BI7', 2, [
  Q('Järvi happamoituu. Mitkä eliöt kärsivät tyypillisesti ensimmäisinä?', ['kalojen mäti ja poikaset sekä kalkkikuoriset kotilot ja äyriäiset', 'rantojen havupuut, joiden neulaset kellastuvat ja varisevat heti', 'järven sinilevät, jotka eivät kestä lainkaan happamuutta', 'vesilinnut, joiden höyhenpeite liukenee happamaan veteen'], 2, 'Happamuus haittaa kalojen lisääntymistä ja liuottaa kalkkia, jota kotilot ja äyriäiset tarvitsevat kuoriinsa.'),
  Q('Alueelta häviävät sudet ja ilvekset. Mitä hirvikannalle ja metsän taimikoille todennäköisesti tapahtuu, jos metsästystä ei lisätä?', ['hirvikanta kasvaa, ja taimikoiden syöntivahingot lisääntyvät', 'hirvikanta pienenee, koska kilpailu ravinnosta vähenee alueella', 'hirvikanta pysyy samana, ja taimikot kasvavat aiempaa nopeammin', 'hirvet siirtyvät syömään pelkästään järvikasveja'], 2, 'Petojen väheneminen voi aiheuttaa ravintoverkossa ylhäältä alas etenevän vaikutuksen (trofinen kaskadi).')
]);
M('BI7', 3, [
  Q('Henkilön veressä on runsaasti vasta-aineita tiettyä virusta vastaan, mutta hän on terve. Mikä on todennäköisin selitys?', ['hän on saanut rokotteen tai sairastanut taudin aiemmin', 'hänellä on autoimmuunisairaus, joka tuhoaa hänen omia solujaan', 'hänen elimistössään ei ole lainkaan muistisoluja', 'hän on parhaillaan vakavasti sairas samaan virukseen'], 2, 'Muistisolut ja vasta-aineet säilyvät taudin tai rokotuksen jälkeen, ja ne suojaavat uudelta tartunnalta.'),
  Q('Juoksija hikoilee paljon kuumana päivänä eikä juo. Miksi tilanne on vaarallinen?', ['nestettä menetetään, veren tilavuus pienenee ja lämmönsäätely heikkenee', 'hikoilu nostaa verensokerin vaarallisen korkeaksi ja aiheuttaa diabeteksen', 'hiki sisältää punasoluja, joten elimistöön kehittyy nopeasti anemia', 'ihon verisuonet supistuvat pysyvästi, eikä iho enää koskaan hikoile'], 2, 'Kuivuminen vähentää hikoilua ja ihon verenkiertoa, jolloin elimistö voi ylikuumentua. Hiessä menetetään myös suoloja.')
]);

/* ---------- Psykologia ---------- */
M('PS1', 1, [
  Q('Mitä psykologian replikaatiokriisillä tarkoitetaan?', ['monien tunnettujen tutkimustulosten toistaminen uusilla otoksilla ei ole onnistunut', 'psykologit eivät enää saa tehdä kokeita ihmisillä, koska uudet eettiset säännöt kieltävät ne kokonaan', 'psykologian tutkimusten määrä on vähentynyt rahoituksen loppumisen takia', 'psykologian oppikirjat eivät ole pysyneet tutkimuksen tahdissa ajan tasalla'], 3, 'Kriisi on johtanut esimerkiksi tutkimussuunnitelmien ennakkorekisteröintiin ja suurempiin otoksiin, mikä parantaa tulosten luotettavuutta.'),
  Q('Mitä tarkoittaa, että psykologia on empiirinen tiede?', ['sen väitteet perustuvat järjestelmällisesti kerättyihin havaintoihin', 'sen tieto perustuu ennen kaikkea tutkijoiden omiin kokemuksiin, intuitioon ja itsetutkiskeluun', 'sen tulokset ovat aina lopullisia eikä niitä voi kumota', 'se tutkii vain ilmiöitä, joita voi havaita paljaalla silmällä'], 1, 'Empiirisyys tarkoittaa havaintoihin perustumista. Tieteellinen tieto on silti aina avointa uusille havainnoille ja korjauksille.')
]);
M('PS1', 2, [
  Q('Mitä ulkoinen motivaatio tarkoittaa?', ['toimintaa ohjaa palkkion tavoittelu tai rangaistuksen välttäminen', 'toimintaa ohjaa itse tekemisen tuottama ilo, uteliaisuus ja aito kiinnostus asiaan', 'toiminta tapahtuu kokonaan tiedostamatta ja automaattisesti', 'toiminta johtuu vain perimästä eikä ympäristöllä ole vaikutusta'], 1, 'Esimerkiksi arvosanan vuoksi opiskelu on ulkoisesti motivoitunutta. Sisäisessä motivaatiossa tekeminen on palkitsevaa sinänsä.'),
  Q('Mitä endorfiinit tekevät elimistössä?', ['lievittävät kipua ja voivat tuottaa hyvänolon tunnetta esimerkiksi liikunnan aikana', 'säätelevät vuorokausirytmiä sekä nukahtamista ja heräämistä valon määrän vaihtelun mukaan', 'nostavat veren sokeripitoisuutta stressitilanteessa', 'välittävät viestiä lihaksille tahdonalaisissa liikkeissä'], 2, 'Endorfiinit ovat elimistön omia opioideja. Vuorokausirytmiä säätelee melatoniini ja liikkeiden käynnistystä esimerkiksi asetyylikoliini.')
]);
M('PS1', 3, [
  Q('Mitä roolikonflikti tarkoittaa?', ['saman ihmisen eri roolien odotukset ovat ristiriidassa keskenään', 'kaksi ihmistä riitelee keskenään siitä, kumpi heistä saa ryhmän johtajan roolin', 'näyttelijä ei osaa esittää hänelle annettua roolia uskottavasti', 'ihminen ei ole omaksunut lainkaan yhteiskunnan normeja'], 2, 'Esimerkiksi työntekijän ja vanhemman roolit voivat vaatia samaan aikaan eri asioita.'),
  Q('Mitä sekundaarisosialisaatio tarkoittaa?', ['sosiaalistumista kodin ulkopuolella, esimerkiksi koulussa, kaveripiirissä ja työssä', 'sosiaalistumista, joka tapahtuu perheessä ensimmäisten elinvuosien aikana', 'tapahtumaa, jossa aikuinen luopuu kaikista aiemmin oppimistaan normeista ja arvoista kerralla', 'kahden kulttuurin sulautumista yhdeksi uudeksi kulttuuriksi'], 2, 'Primaarisosialisaatio tapahtuu yleensä perheessä. Sekundaarisosialisaatio jatkuu läpi elämän uusissa yhteisöissä.')
]);
M('PS1', 4, [
  Q('Mitä yleistyminen tarkoittaa klassisessa ehdollistumisessa?', ['ehdollistunut reaktio syntyy myös alkuperäistä ärsykettä muistuttaviin ärsykkeisiin', 'ehdollistunut reaktio heikkenee vähitellen, kun ehdollista ärsykettä ei enää seuraa ehdoton ärsyke', 'ihminen oppii erottamaan toisistaan kaksi samankaltaista ärsykettä', 'reaktio palaa hetkeksi sammumisen jälkeen ilman uutta oppimista'], 2, 'Esimerkiksi koiran pureman jälkeen voi pelätä kaikkia koiria. Erottelussa reaktio kohdistuu vain tiettyyn ärsykkeeseen.'),
  Q('Mitä rangaistus tarkoittaa operantissa ehdollistumisessa?', ['seurausta, joka vähentää käyttäytymisen toistumisen todennäköisyyttä', 'epämiellyttävän asian poistamista, mikä lisää käyttäytymistä', 'palkkiota, joka annetaan satunnaisin väliajoin', 'neutraalia ärsykettä, joka yhdistetään luonnolliseen reaktioon'], 2, 'Negatiivinen vahvistaminen poistaa epämiellyttävän asian ja lisää käyttäytymistä, joten sitä ei pidä sekoittaa rangaistukseen.')
]);
M('PS1', 5, [
  Q('Mitä elaborointi tarkoittaa opiskelussa?', ['uuden tiedon selittämistä, pohtimista ja yhdistämistä aiempaan omin sanoin', 'tekstin lukemista useaan kertaan täsmälleen samalla tavalla, kunnes se alkaa tuntua tutulta', 'kaikkien tärkeiltä näyttävien lauseiden alleviivaamista korostuskynällä', 'opiskelemista aina samassa paikassa ja samaan aikaan'], 2, 'Elaborointi syventää tiedonkäsittelyä, ja syvemmin käsitelty tieto säilyy muistissa paremmin.'),
  Q('Mitä osaamisen illuusio tarkoittaa opiskelussa?', ['tutun tekstin sujuva uudelleenlukeminen saa tuntumaan, että asia on opittu', 'opiskelija aliarvioi osaamisensa ja jättää kokeen siksi kesken, vaikka osaisi vastata hyvin', 'opiskelija muistaa asian kokeessa paremmin kuin kotona', 'opiskelija oppii asian vain kuvittelemalla sen'], 3, 'Tunne tuttuudesta ei tarkoita, että asian osaisi palauttaa mieleen. Itsensä testaaminen paljastaa todellisen osaamisen.')
]);
M('PS1', 6, [
  Q('Mitä tutkimuksen eettinen ennakkoarviointi tarkoittaa?', ['eettinen toimikunta arvioi ennen tutkimusta, onko se osallistujille hyväksyttävä', 'tutkija arvioi itse tulosten valmistuttua, oliko tutkimus toteutettu eettisesti hyväksyttävällä tavalla', 'tutkimuksen rahoittaja tarkastaa tulokset ennen niiden julkaisemista', 'osallistujat äänestävät tutkimuksen lopuksi sen hyväksymisestä'], 2, 'Ennakkoarviointi koskee erityisesti tutkimuksia, joissa puututaan osallistujan koskemattomuuteen tai tutkitaan alaikäisiä ilman huoltajan suostumusta.'),
  Q('Mitä keskiarvo ja keskihajonta kertovat aineistosta?', ['keskiarvo tyypillisestä arvosta, keskihajonta arvojen vaihtelusta sen ympärillä', 'keskiarvo suurimmasta arvosta, keskihajonta pienimmästä arvosta', 'keskiarvo otoksen koosta, keskihajonta siitä, kuinka moni vastaaja jätti kyselyn kesken', 'keskiarvo syy-yhteydestä, keskihajonta korrelaation suunnasta'], 2, 'Kahdella ryhmällä voi olla sama keskiarvo mutta hyvin erilainen hajonta.')
]);
M('PS2', 1, [
  Q('Mitä teratogeeni tarkoittaa?', ['sikiön kehitystä vaurioittavaa ympäristötekijää, kuten alkoholia', 'geeniä, joka määrää lapsen temperamentin ja tunne-elämän piirteet syntymästä alkaen', 'hormonia, joka käynnistää murrosiän', 'aivojen osaa, joka kypsyy viimeisenä'], 2, 'Teratogeeneja ovat esimerkiksi alkoholi, tupakka, jotkin lääkkeet ja vihurirokkovirus. Vaikutus riippuu ajoituksesta ja annoksesta.'),
  Q('Miten vastasyntyneen aistit ovat kehittyneet?', ['kuulo on syntyessä melko kehittynyt, mutta näön tarkkuus on vielä heikko', 'näkö on syntyessä aikuisen tasolla, mutta kuulo kehittyy vasta vuoden iässä', 'vastasyntynyt ei aisti mitään ennen kuin aivot ovat kypsyneet kuukauden ajan', 'kaikki aistit ovat syntyessä täysin aikuisen tasolla'], 2, 'Vauva tunnistaa jo äidin äänen, jota hän on kuullut kohdussa. Näöntarkkuus kehittyy nopeasti ensimmäisen vuoden aikana.')
]);
M('PS2', 2, [
  Q('Kuka kehitti kiintymyssuhdeteorian?', ['John Bowlby', 'Jean Piaget', 'Erik Erikson', 'B. F. Skinner'], 1, 'Bowlbyn mukaan lapsella on synnynnäinen taipumus kiintyä hoivaajaansa. Mary Ainsworth kehitti teoriaa ja tutki kiintymyssuhteen laatuja.'),
  Q('Mikä kuvaa ristiriitaista (ambivalenttia) kiintymyssuhdetta vieraan tilanteen kokeessa?', ['lapsi ahdistuu erossa voimakkaasti ja sekä hakee että torjuu lohtua jälleennäkemisessä', 'lapsi ei reagoi eroon ja välttelee vanhempaa tämän palatessa', 'lapsi itkee erossa ja rauhoittuu nopeasti vanhemman palatessa', 'lapsi leikkii koko ajan välittämättä vanhemman läsnäolosta'], 3, 'Ristiriitainen kiintymys liittyy usein epäjohdonmukaiseen hoivaan. Nopea rauhoittuminen viittaa turvalliseen ja välinpitämättömyys välttelevään kiintymykseen.')
]);
M('PS2', 3, [
  Q('Mitä tunteiden yhteissäätely (ko-regulaatio) tarkoittaa?', ['aikuinen auttaa lasta rauhoittumaan ja säätelemään tunteitaan yhdessä', 'lapsi säätelee tunteitaan alusta asti täysin itsenäisesti', 'kaksi lasta kilpailee siitä, kumpi saa enemmän aikuisen huomiota', 'tunteet tarttuvat ryhmässä ihmisestä toiseen tiedostamatta, esimerkiksi ilmeiden jäljittelyn kautta'], 2, 'Toistuvat yhteissäätelyn kokemukset auttavat lasta oppimaan vähitellen itsesäätelyä.'),
  Q('Mitä peilitestissä (punatäpläkoe) tutkitaan?', ['tunnistaako lapsi itsensä peilikuvasta, mikä kertoo minätietoisuudesta', 'kuinka hyvin lapsi erottaa värit toisistaan peilin avulla', 'pystyykö lapsi jäljittelemään aikuisen ilmeitä peilissä', 'ymmärtääkö lapsi, että muilla ihmisillä voi olla erilaisia uskomuksia ja tietoja kuin hänellä'], 2, 'Lapset tunnistavat itsensä peilistä tyypillisesti noin puolentoista tai kahden vuoden iässä. Muiden uskomusten ymmärtämistä tutkitaan väärän uskomuksen testillä.')
]);
M('PS2', 4, [
  Q('Mitä akkommodaatio tarkoittaa Piaget\'n teoriassa?', ['olemassa olevaa skeemaa muutetaan, kun uusi tieto ei sovi siihen', 'uusi tieto sovitetaan sellaisenaan olemassa olevaan skeemaan muuttamatta skeemaa lainkaan', 'lapsi luopuu kokonaan kaikista aiemmista skeemoistaan', 'lapsi oppii asian vain jäljittelemällä aikuista'], 3, 'Assimilaatiossa uusi tieto liitetään vanhaan skeemaan, akkommodaatiossa skeemaa muutetaan. Yhdessä ne pitävät ajattelun tasapainossa.'),
  Q('Mitä lapselle suunnattu puhe ("vauvapuhe") tarkoittaa, ja miksi se on hyödyllistä?', ['aikuisen hidasta, korkeaäänistä ja selkeärytmistä puhetta, joka auttaa erottamaan sanoja', 'puhetta, jossa aikuinen jäljittelee lapsen virheitä, jotta lapsi tuntee itsensä ymmärretyksi', 'puhetta, jossa käytetään vain yksitavuisia sanoja, koska lapsi ei ymmärrä muita', 'puhetta, joka hidastaa kielen kehitystä ja jota tulisi siksi välttää'], 2, 'Lapselle suunnattu puhe herättää vauvan tarkkaavaisuuden ja korostaa kielen rakenteita, mikä tukee kielen oppimista.')
]);
M('PS2', 5, [
  Q('Mitä hajanainen identiteetti tarkoittaa Marcian mallissa?', ['nuori ei ole etsinyt vaihtoehtoja eikä sitoutunut arvoihin tai tavoitteisiin', 'nuori on etsinyt vaihtoehtoja ja sitoutunut omiin valintoihinsa', 'nuori etsii aktiivisesti vaihtoehtoja mutta ei ole vielä sitoutunut', 'nuori on sitoutunut vanhempiensa arvoihin ja tavoitteisiin ilman omaa pohdintaa tai vaihtoehtojen etsimistä'], 2, 'Marcian neljä identiteettiasemaa ovat hajanainen, omaksuttu, moratorio ja saavutettu identiteetti.'),
  Q('Mitä henkilökohtainen tarina (personal fable) tarkoittaa nuoruuden ajattelussa?', ['nuoren uskomusta, että hänen kokemuksensa ovat ainutlaatuisia eivätkä riskit koske häntä', 'nuoren tapaa kirjoittaa päiväkirjaa identiteetin rakentamiseksi', 'nuoren kykyä kertoa elämästään johdonmukainen tarina', 'nuoren pelkoa siitä, että kaikki muut tarkkailevat ja arvostelevat jatkuvasti hänen ulkonäköään ja tekemisiään'], 3, 'Henkilökohtainen tarina voi selittää osaltaan riskinottoa. Ajatus siitä, että muut tarkkailevat jatkuvasti, on kuvitteellinen yleisö.')
]);
M('PS2', 6, [
  Q('Mikä on yhdistetty eli sekventiaalinen tutkimusasetelma kehityspsykologiassa?', ['useita ikäryhmiä seurataan samanaikaisesti usean vuoden ajan', 'yhtä ihmistä tutkitaan erittäin tarkasti eri menetelmin', 'eri-ikäisiä ihmisiä verrataan toisiinsa yhden kerran samana päivänä samoilla tehtävillä', 'kaksosia verrataan adoptiolapsiin samassa perheessä'], 3, 'Asetelma yhdistää pitkittäis- ja poikittaistutkimuksen vahvuudet ja auttaa erottamaan iän ja syntymäkohortin vaikutukset.'),
  Q('Mitä interventiotutkimus tarkoittaa kehityspsykologiassa?', ['tutkitaan, muuttaako tukitoimi, kuten vanhemmuusohjelma, lasten kehitystä', 'tutkija havainnoi lapsia vaikuttamatta millään tavalla heidän ympäristöönsä', 'lapsia haastatellaan kerran heidän muistoistaan', 'tutkitaan yhtä poikkeuksellista lasta pitkän ajan kuluessa'], 2, 'Interventiotutkimuksessa on usein vertailuryhmä, jolloin tukitoimen vaikutusta voidaan arvioida luotettavasti.')
]);
M('PS3', 1, [
  Q('Mitä havaintokynnys tarkoittaa?', ['pienintä ärsykkeen voimakkuutta, jonka ihminen pystyy havaitsemaan', 'suurinta äänenvoimakkuutta, jonka korva kestää vaurioitumatta', 'aikaa, joka kuluu ärsykkeestä reaktioon', 'ärsykkeen voimakkuutta, joka herättää aina tunnereaktion kaikissa ihmisissä'], 2, 'Absoluuttinen kynnys määritellään usein voimakkuudeksi, jonka ihminen havaitsee puolessa yrityksistä.'),
  Q('Mitä synestesia tarkoittaa?', ['aistimusten yhdistymistä, esimerkiksi kirjainten kokemista värillisinä', 'kyvyttömyyttä tunnistaa tuttuja kasvoja', 'näköhavainnon katoamista toisesta näkökentän puoliskosta aivovaurion jälkeen', 'kahden samanaikaisen ärsykkeen havaitsemista yhdeksi'], 2, 'Synestesiaa esiintyy pienellä osalla ihmisistä. Kasvojen tunnistamisen vaikeus on prosopagnosia.')
]);
M('PS3', 2, [
  Q('Mitä tarkkaavaisuuden räpäys (attentional blink) tarkoittaa?', ['kun ihminen havaitsee yhden kohteen, hän ei hetkeen huomaa nopeasti perään tulevaa toista kohdetta', 'silmänräpäys estää näkemästä nopeaa liikettä', 'tarkkaavaisuus herpaantuu aina noin 20 minuutin välein', 'ihminen huomaa oman nimensä, vaikka hän keskittyy toiseen keskusteluun meluisassa ympäristössä, eikä huomaa muuta ympäriltään'], 3, 'Räpäys kestää noin puoli sekuntia, ja se osoittaa tarkkaavaisuuden kapasiteetin rajallisuuden myös ajassa.'),
  Q('Miten ahdistuneisuus vaikuttaa tarkkaavaisuuteen?', ['tarkkaavaisuus suuntautuu herkemmin uhkaa viestiviin ärsykkeisiin', 'tarkkaavaisuus kohdistuu lähinnä myönteisiin ja palkitseviin ärsykkeisiin', 'tarkkaavaisuus paranee kaikissa tehtävissä ahdistuksen lisääntyessä', 'tarkkaavaisuus ei liity tunnetiloihin lainkaan'], 2, 'Uhkaan kohdistuva tarkkaavaisuuden vinouma voi ylläpitää ahdistusta. Sitä pyritään joskus muuttamaan harjoittelulla.')
]);
M('PS3', 3, [
  Q('Mikä on aistimuisti?', ['muisti, joka säilyttää aistitiedon hyvin lyhyen hetken ennen sen käsittelyä', 'muisti, joka säilyttää taidot, kuten pyöräilyn, vuosikymmeniä', 'muisti, johon tallentuvat merkittävät henkilökohtaiset tapahtumat', 'muisti, jossa käsitellään ja muokataan tietoa tietoisesti esimerkiksi päässälaskun aikana'], 2, 'Esimerkiksi näköaistimuisti kestää alle sekunnin. Tarkkaavaisuus valitsee, mikä siirtyy työmuistiin.'),
  Q('Mitä prospektiivinen muisti tarkoittaa?', ['aikomusten muistamista, kuten muistamista ottaa lääke illalla', 'menneiden tapahtumien muistamista aikajärjestyksessä', 'faktatiedon muistamista ilman, että muistaa, missä ja milloin asian on oppinut', 'muistin heikkenemistä vanhetessa'], 2, 'Prospektiivinen muisti suuntautuu tulevaan. Muistilaput ja puhelimen muistutukset tukevat sitä.')
]);
M('PS3', 4, [
  Q('Mitä edustavuusheuristiikka tarkoittaa?', ['todennäköisyyttä arvioidaan sen mukaan, kuinka hyvin tapaus vastaa mielikuvaa tyypillisestä', 'todennäköisyyttä arvioidaan sen mukaan, kuinka helposti ja nopeasti esimerkkejä tapauksista tulee mieleen', 'arvio jää kiinni ensimmäiseksi kuultuun lukuun', 'päätökseen vaikuttaa vaihtoehtojen muotoilutapa'], 3, 'Edustavuusheuristiikka voi saada unohtamaan perustodennäköisyydet. Helposti mieleen tuleviin esimerkkeihin perustuu saatavuusheuristiikka.'),
  Q('Mitä pelaajan harha tarkoittaa?', ['uskomusta, että satunnainen tapahtuma on "vuorossa", kun sitä ei ole hetkeen sattunut', 'taipumusta jatkaa pelaamista, koska siihen on jo käytetty paljon rahaa', 'taipumusta yliarvioida omia taitojaan uhkapeleissä', 'harhaa, jossa muistetaan vain voitot ja unohdetaan tappiot'], 2, 'Rulettikierrokset ovat toisistaan riippumattomia, joten aiemmat tulokset eivät muuta seuraavan todennäköisyyttä.')
]);
M('PS3', 5, [
  Q('Mitkä aivojen rakenteet osallistuvat liikkeiden säätelyyn ja joiden toiminta häiriintyy Parkinsonin taudissa?', ['tyvitumakkeet', 'hippokampus', 'Wernicken alue', 'aivokurkiainen'], 3, 'Parkinsonin taudissa dopamiinia tuottavat solut vähenevät, ja tyvitumakkeiden liikesäätely häiriintyy.'),
  Q('Mitä PET-kuvaus mittaa aivotutkimuksessa?', ['radioaktiivisesti merkityn aineen, kuten glukoosin, kertymistä aivoalueille', 'aivojen sähköistä toimintaa päänahkaan kiinnitetyillä elektrodeilla', 'aivojen rakennetta magneettikentän avulla ilman toiminnan mittausta', 'hermosolujen yksittäisiä impulsseja suoraan aivoihin asennetuilla anturilla'], 3, 'PET kertoo aivojen aineenvaihdunnasta ja välittäjäaineista. EEG mittaa sähköistä toimintaa ja MRI rakennetta.')
]);
M('PS3', 6, [
  Q('Mitä operationalisointi tarkoittaa tutkimuksessa?', ['käsitteen muuttamista mitattavaksi, esimerkiksi stressin mittaamista kortisolina', 'tutkimustulosten soveltamista käytännön työhön', 'koehenkilöiden jakamista koe- ja kontrolliryhmiin arpomalla, jotta ryhmät olisivat samanlaisia', 'tutkimuksen eettisen hyväksynnän hakemista'], 2, 'Hyvä operationalisointi parantaa validiteettia: mittarin on mitattava juuri sitä, mitä tutkittava käsite tarkoittaa.'),
  Q('Mitä kattovaikutus tarkoittaa mittaamisessa?', ['tehtävä on niin helppo, että lähes kaikki saavat maksimipisteet, eikä eroja näy', 'tehtävä on niin vaikea, että lähes kaikki saavat nolla pistettä', 'tulokset paranevat, koska koehenkilöt tietävät olevansa tutkittavina, ja yrittävät siksi tavallista enemmän', 'tutkijan odotukset vaikuttavat koehenkilöiden suoritukseen'], 3, 'Kattovaikutuksen vuoksi tehtävä ei erottele osallistujia. Vastaava ilmiö liian vaikeassa tehtävässä on lattiavaikutus.')
]);
M('PS4', 1, [
  Q('Mitä Cannonin–Bardin tunneteoria esittää?', ['tunnekokemus ja kehon reaktio syntyvät samanaikaisesti toisistaan riippumatta', 'kehon reaktio syntyy ensin, ja tunne on sen tulkintaa', 'tunne syntyy vasta, kun tilanne on ensin arvioitu tietoisesti ja kehon tila on tulkittu sen mukaan', 'tunteet ovat opittuja eikä niillä ole biologista perustaa'], 3, 'James–Langen teoriassa kehon reaktio on ensin, ja kognitiiviset teoriat korostavat tilanteen arviointia.'),
  Q('Mikä erottaa kateuden mustasukkaisuudesta?', ['kateudessa halutaan toisen omaa, mustasukkaisuudessa pelätään menettävänsä tärkeä suhde', 'kateus on perustunne, mustasukkaisuus esiintyy vain eläimillä', 'kateus kohdistuu aina perheenjäseniin, mustasukkaisuus vieraisiin', 'kateus ja mustasukkaisuus ovat psykologiassa täysin sama tunne'], 2, 'Molemmat ovat sosiaalisia tunteita, joissa vertaillaan itseä muihin tai suhteisiin.')
]);
M('PS4', 2, [
  Q('Mitä allostaattinen kuorma tarkoittaa?', ['pitkäaikaisen stressin aiheuttamaa kehon kulumista', 'stressin positiivista vaikutusta suorituskykyyn', 'kriisin jälkeistä henkistä kasvua ja elämänarvojen uudelleenarviointia', 'tunnetta, jossa työmäärä on liian pieni'], 3, 'Toistuva stressireaktio kuormittaa esimerkiksi sydäntä, verenkiertoa ja immuunijärjestelmää.'),
  Q('Mitä projektio tarkoittaa puolustusmekanismina?', ['omien hyväksymättömien tunteiden tai ajatusten näkemistä muissa', 'ahdistavan asian kieltämistä kokonaan todeksi', 'järkevältä kuulostavan selityksen keksimistä omalle teolle, jonka todellinen syy on kiusallinen', 'paluuta lapsenomaiseen käyttäytymiseen stressissä'], 2, 'Esimerkiksi oman vihan näkeminen toisessa. Kieltäminen, rationalisointi ja regressio ovat muita puolustusmekanismeja.')
]);
M('PS4', 3, [
  Q('Mikä on uniapnea?', ['unenaikaisia hengityskatkoksia, jotka heikentävät unen laatua', 'unessa kävelyä ja puhumista syvän unen aikana', 'vaikeutta nukahtaa illalla stressin takia', 'kykyä nähdä unia, joissa tietää näkevänsä unta ja voi jopa ohjata unen tapahtumia'], 2, 'Uniapnea aiheuttaa päiväväsymystä ja lisää sydän- ja verisuonitautien riskiä. Ylipaino on tavallinen riskitekijä.'),
  Q('Mitä unilääkkeiden pitkäaikaiseen käyttöön liittyy?', ['tottuminen ja riippuvuus, joten ensisijaisia ovat unitottumusten muutokset', 'unen laatu paranee pysyvästi, vaikka lääkkeen käytön lopettaa', 'unilääkkeet parantavat muistia ja oppimista pitkällä aikavälillä', 'unilääkkeillä ei ole mitään haittavaikutuksia nuorilla'], 2, 'Unettomuuden hoidossa tehokkaita ovat esimerkiksi säännöllinen rytmi ja kognitiivis-behavioraaliset menetelmät.')
]);
M('PS4', 4, [
  Q('Mikä on yleistynyt ahdistuneisuushäiriö?', ['pitkäkestoista, moniin asioihin kohdistuvaa hallitsematonta huolestuneisuutta', 'äkillisiä voimakkaita pelkokohtauksia ilman selvää syytä', 'voimakasta pelkoa yhtä tiettyä kohdetta, kuten käärmeitä, kohtaan', 'toistuvia ja tunkeilevia pakkoajatuksia sekä niitä lievittäviä pakkotoimintoja, kuten käsienpesua'], 2, 'Äkilliset kohtaukset viittaavat paniikkihäiriöön, yhteen kohteeseen liittyvä pelko fobiaan ja pakkoajatukset pakko-oireiseen häiriöön.'),
  Q('Mitä dissosiaatio tarkoittaa?', ['tietoisuuden, muistin tai minäkokemuksen irrallisuutta, esimerkiksi traumassa', 'kahden mielenterveyshäiriön esiintymistä samalla ihmisellä', 'mielialan jaksoittaista vaihtelua masennusjaksojen ja maanisten jaksojen välillä', 'kykyä keskittyä kahteen tehtävään samanaikaisesti'], 3, 'Dissosiaatio voi suojata hetkellisesti liian voimakkaalta kokemukselta, mutta pitkittyessään se haittaa toimintakykyä.')
]);
M('PS4', 5, [
  Q('Mitä hyväksymis- ja omistautumisterapia (HOT) korostaa?', ['vaikeiden ajatusten ja tunteiden hyväksymistä ja omien arvojen mukaista toimintaa', 'lapsuuden tiedostamattomien ristiriitojen tulkitsemista unien avulla', 'oireiden hoitamista ensisijaisesti lääkkeillä ilman keskusteluja', 'ahdistavien tilanteiden välttämistä niin pitkään kuin mahdollista'], 3, 'HOT kuuluu niin sanottuihin kognitiivis-behavioraalisten terapioiden kolmannen aallon menetelmiin.'),
  Q('Millä edellytyksillä aikuisen tahdosta riippumaton psykiatrinen sairaalahoito on Suomessa mahdollista?', ['vakava mielisairaus, hoidon tarve tai vaara ja se, etteivät muut palvelut riitä', 'henkilö on ollut masentunut yli kaksi viikkoa ja kieltäytyy lääkkeistä', 'omaiset pyytävät hoitoa, vaikka henkilö ei ole sairas', 'henkilö on saanut rikostuomion ja hänellä on ahdistusta'], 3, 'Mielenterveyslain kriteerit ovat tiukat, koska kyse on perusoikeuksien rajoittamisesta. Päätöksen tekee lääkäri, ja siitä voi valittaa.')
]);
M('PS4', 6, [
  Q('Mitä laadullinen sisällönanalyysi tarkoittaa?', ['aineistosta, kuten haastatteluista, etsitään ja luokitellaan merkityksiä ja teemoja', 'aineistosta lasketaan keskiarvot, hajonnat ja korrelaatiot tilasto-ohjelmalla ja tulokset esitetään taulukkoina', 'koehenkilöt jaetaan satunnaisesti koe- ja kontrolliryhmään', 'aivotoimintaa mitataan tehtävän aikana kuvantamalla'], 2, 'Laadullinen tutkimus pyrkii ymmärtämään ilmiöitä syvällisesti. Tilastolliset menetelmät kuuluvat määrälliseen tutkimukseen.'),
  Q('Mitä tarkoittaa, että kahden muuttujan korrelaatiokerroin on lähellä nollaa?', ['muuttujien välillä ei ole lineaarista yhteyttä', 'muuttujien välillä on vahva negatiivinen yhteys', 'toinen muuttuja aiheuttaa toisen muutoksen', 'tutkimuksen otos on ollut liian suuri'], 1, 'Korrelaatiokerroin vaihtelee −1:n ja +1:n välillä. Nollan lähellä oleva arvo ei sulje pois esimerkiksi käyräviivaista yhteyttä.')
]);
M('PS5', 1, [
  Q('Mitä ei-jaettu ympäristö tarkoittaa käyttäytymisgenetiikassa?', ['sisarusten yksilöllisiä kokemuksia, kuten eri kavereita tai harrastuksia', 'perheen yhteisiä tekijöitä, kuten kodin tuloja ja asuinpaikkaa', 'geenejä, joita sisarukset eivät ole perineet samoilta vanhemmilta', 'ympäristöä, jota ei voida tutkia lainkaan'], 2, 'Ei-jaettu ympäristö selittää usein enemmän sisarusten persoonallisuuseroista kuin jaettu perheympäristö.'),
  Q('Mitä pitkittäistutkimukset ovat osoittaneet lapsuuden itsehillinnän merkityksestä?', ['heikko itsehillintä lapsena ennusti aikuisiän terveys- ja talousongelmia', 'itsehillintä lapsena ei ennustanut aikuisiästä mitään', 'hyvä itsehillintä lapsena ennusti aikuisiän masennusta', 'itsehillintä määräytyy kokonaan perimän mukaan, eikä kasvatus tai ympäristö vaikuta siihen lainkaan'], 3, 'Esimerkiksi Uuden-Seelannin Dunedin-tutkimuksessa lapsuuden itsehillintä ennusti aikuisiän terveyttä, taloutta ja rikollisuutta, myös älykkyyden ja perhetaustan huomioimisen jälkeen.')
]);
M('PS5', 2, [
  Q('Mitä Banduran vastavuoroinen determinismi tarkoittaa?', ['ihminen, ympäristö ja käyttäytyminen vaikuttavat toisiinsa molempiin suuntiin', 'perimä määrää persoonallisuuden kokonaan ilman ympäristön vaikutusta', 'lapsuuden kokemukset määräävät aikuisen persoonallisuuden muuttumattomaksi', 'ympäristö muokkaa ihmistä jatkuvasti, mutta ihminen ei pysty itse vaikuttamaan ympäristöönsä millään tavalla'], 3, 'Sosiokognitiivinen näkökulma korostaa ihmisen aktiivisuutta ja pystyvyysuskoa.'),
  Q('Mitä opittu avuttomuus tarkoittaa?', ['toistuvien hallitsemattomien kokemusten jälkeen ihminen lakkaa yrittämästä', 'ihminen oppii pyytämään apua aina, kun hän kohtaa vaikeuksia', 'ihminen oppii uusia taitoja vain toisen avustamana', 'ihminen kieltäytyy auttamasta muita hädässä olevia, koska ei usko, että hänen apunsa muuttaisi mitään'], 2, 'Seligmanin kokeista lähtöisin oleva käsite on liitetty esimerkiksi masennukseen ja pessimistiseen selitystyyliin.')
]);
M('PS5', 3, [
  Q('Mikä oli Alfred Binet\'n älykkyystestin alkuperäinen tarkoitus?', ['tunnistaa koululaiset, jotka tarvitsevat erityistä tukea', 'valita armeijalle parhaat upseerit', 'todistaa eri kansojen välisiä eroja', 'mitata luovuutta taiteilijoilla'], 2, 'Binet kehitti testin Ranskassa 1900-luvun alussa. Hän ei pitänyt älykkyyttä yhtenä pysyvänä ominaisuutena.'),
  Q('Mitä tarkoittaa, että älykkyystesti voi olla kulttuurisidonnainen?', ['tehtävät voivat edellyttää tietoja ja tapoja, jotka ovat tutumpia tietyssä kulttuurissa', 'testin tulos riippuu vain vastaajan perimästä eikä kulttuurista', 'testi toimii samalla tavalla kaikissa kulttuureissa ilman muutoksia', 'testi mittaa ainoastaan kulttuurista yleistietoa'], 2, 'Esimerkiksi sanastotehtävät suosivat testin kielellä ja kulttuurissa kasvaneita. Siksi testit normitetaan ja validoidaan kohdeväestössä.')
]);
M('PS5', 4, [
  Q('Mitä kontaktihypoteesi esittää?', ['tasavertainen ja yhteistyöhön perustuva kanssakäyminen vähentää ryhmien välisiä ennakkoluuloja', 'kaikki ryhmien välinen kanssakäyminen lisää aina ristiriitoja', 'ennakkoluulot katoavat ajan mittaan itsestään, kun ryhmät pidetään erillään eivätkä ne joudu kilpailemaan', 'ennakkoluulot ovat synnynnäisiä eikä niihin voi vaikuttaa'], 2, 'Gordon Allportin mukaan kontakti auttaa erityisesti, kun ryhmillä on yhteinen tavoite ja tasavertainen asema.'),
  Q('Mitä paremmuusvinouma tarkoittaa?', ['useimmat pitävät itseään monissa ominaisuuksissa keskimääräistä parempina', 'ihmiset pitävät muita aina itseään parempina', 'ihminen muistaa paremmin muiden virheet kuin onnistumiset', 'ryhmä arvioi päätöksensä paremmiksi kuin ne ovat'], 2, 'Esimerkiksi suurin osa autoilijoista arvioi ajotaitonsa keskimääräistä paremmaksi, vaikka kaikki eivät voi olla keskiarvon yläpuolella.')
]);
M('PS5', 5, [
  Q('Mitä vähemmistön vaikutus (Moscovici) tarkoittaa?', ['johdonmukainen vähemmistö voi vähitellen muuttaa enemmistön näkemyksiä', 'vähemmistö mukautuu aina enemmistön mielipiteeseen', 'enemmistön päätökset ovat aina oikeampia kuin vähemmistön, koska useampi ihminen on harkinnut niitä', 'vähemmistöön kuuluvat eivät osallistu ryhmän päätöksentekoon'], 3, 'Vähemmistön vaikutus on usein hitaampi ja sisäisempi kuin enemmistön aiheuttama mukautuminen.'),
  Q('Mitä Hofsteden kulttuuriulottuvuus "epävarmuuden välttäminen" kuvaa?', ['kuinka paljon kulttuurissa siedetään epäselviä ja ennakoimattomia tilanteita', 'kuinka tasaisesti valta jakautuu kulttuurin jäsenten kesken', 'kuinka paljon kulttuurissa korostetaan yksilön oikeuksia, valintoja ja saavutuksia ryhmän sijaan', 'kuinka pitkälle tulevaisuuteen kulttuurissa suunnitellaan'], 3, 'Korkean epävarmuuden välttämisen kulttuureissa suositaan selkeitä sääntöjä. Vallan jakautuminen on valtaetäisyyttä ja yksilökeskeisyys individualismia.')
]);
M('PS5', 6, [
  Q('Mikä on Likert-asteikko?', ['asteikko, jolla vastaaja arvioi samanmielisyyttään väitteen kanssa', 'asteikko, joka mittaa reaktioaikaa millisekunteina', 'älykkyystestin pisteasteikko, jonka keskiarvo on 100', 'asteikko, jolla havainnoija laskee käyttäytymisen toistoja'], 1, 'Tyypillinen Likert-asteikko on viisiportainen: täysin eri mieltä – täysin samaa mieltä.'),
  Q('Miksi persoonallisuuskyselyssä on usein kontrollikysymyksiä?', ['niiden avulla havaitaan epäjohdonmukainen tai kaunisteleva vastaaminen', 'niillä mitataan vastaajan älykkyyttä persoonallisuuden ohella', 'niiden avulla kyselystä saadaan pidempi, jolloin vastaaja kokee sen tieteellisemmäksi ja vaikuttavammaksi', 'niillä selvitetään vastaajan kansalaisuus ja asuinpaikka'], 2, 'Esimerkiksi samaa asiaa kysytään eri muodoissa, jolloin ristiriitaiset vastaukset paljastavat huolimattomuuden tai sosiaalisesti toivottavan vastaamisen.')
]);
M('PS6', 1, [
  Q('Opiskelija saa opettajalta kehuja aina, kun hän osallistuu keskusteluun, ja hän osallistuu yhä useammin. Mistä ilmiöstä on kyse?', ['positiivisesta vahvistamisesta', 'negatiivisesta vahvistamisesta', 'klassisesta ehdollistumisesta', 'sammumisesta'], 1, 'Miellyttävä seuraus lisää käyttäytymistä. Negatiivisessa vahvistamisessa poistetaan epämiellyttävä asia.'),
  Q('Kahden muuttujan välinen korrelaatio on +0,1. Mitä tämä kertoo?', ['muuttujien välinen yhteys on hyvin heikko ja positiivinen', 'muuttujien välillä on vahva syy-seuraussuhde', 'toinen muuttuja kasvaa aina 10 % toisen kasvaessa', 'muuttujat ovat vahvasti negatiivisesti yhteydessä'], 2, 'Korrelaatiokerroin +0,1 on lähellä nollaa. Lisäksi korrelaatio ei koskaan yksin todista syy-yhteyttä.')
]);
M('PS6', 2, [
  Q('Henkilö näkee sanan "lääkäri" ja tunnistaa heti sen jälkeen nopeammin sanan "hoitaja". Mistä ilmiöstä on kyse?', ['virittämisestä eli primingista', 'interferenssistä', 'muutossokeudesta', 'sammumisesta'], 2, 'Ensimmäinen sana aktivoi muistissa siihen liittyviä käsitteitä, jolloin niiden käsittely nopeutuu.'),
  Q('Henkilö muistaa lapsuutensa hyvin, mutta ei pysty muodostamaan uusia pysyviä muistoja aivovamman jälkeen. Mistä on kyse?', ['anterogradisesta amnesiasta', 'retrogradisesta amnesiasta eli muistinmenetyksestä', 'afasiasta', 'prosopagnosiasta'], 2, 'Anterogradinen amnesia estää uusien muistojen syntymisen. Retrogradisessa amnesiassa vamman edeltävät muistot katoavat.')
]);
M('PS6', 3, [
  Q('Työntekijä on kuukausia ollut uupunut, suhtautuu työhönsä kyynisesti ja kokee ammatillisen itsetuntonsa heikentyneen. Mistä on todennäköisimmin kyse?', ['työuupumuksesta', 'paniikkihäiriöstä', 'kaksisuuntaisesta mielialahäiriöstä', 'erityisestä fobiasta'], 2, 'Uupumusasteinen väsymys, kyynisyys ja ammatillisen itsetunnon lasku ovat työuupumuksen keskeisiä piirteitä.'),
  Q('Opiskelija selittää jättäneensä esseen tekemättä, koska "opettaja ei kuitenkaan lue niitä tarkasti", ja uskoo selitykseen itsekin. Mikä puolustusmekanismi on kyseessä?', ['rationalisointi', 'sublimaatio', 'projektio', 'regressio'], 2, 'Rationalisoinnissa keksitään hyväksyttävältä kuulostava syy, joka suojaa itsetuntoa todelliselta syyltä.')
]);

/* ---------- Terveystieto ---------- */
M('TE1', 1, [
  Q('Mitä elämänlaatu tarkoittaa terveystiedossa?', ['ihmisen omaa arviota hyvinvoinnistaan eri elämänalueilla', 'pelkästään sitä, kuinka vähän ihmisellä on sairauksia ja lääkkeitä käytössään', 'ihmisen tulotasoa ja varallisuutta verrattuna muuhun väestöön keskimäärin', 'lääkärin tekemää arviota ihmisen fyysisestä kunnosta terveystarkastuksessa'], 2, 'Elämänlaatu on laaja ja osin subjektiivinen käsite. Pitkäaikaissairaankin elämänlaatu voi olla hyvä.'),
  Q('Mitkä kolme ulottuvuutta Erik Allardtin hyvinvointimallissa on?', ['elintaso, yhteisyyssuhteet ja itsensä toteuttaminen (having, loving, being)', 'fyysinen kunto, psyykkinen terveys ja ravitsemus, joita kaikkia mitataan erikseen', 'työ, koulutus ja asuminen, jotka yhdessä muodostavat hyvinvoinnin perustan', 'perimä, ympäristö ja sattuma eli tekijät, joihin ihminen ei voi vaikuttaa'], 3, 'Allardtin malli korostaa, että hyvinvointi on muutakin kuin aineellista elintasoa.')
]);
M('TE1', 2, [
  Q('Mitä motivoiva haastattelu tarkoittaa?', ['keskustelutapaa, joka auttaa ihmistä löytämään omat syynsä muutokseen', 'haastattelua, jossa asiantuntija kertoo yksityiskohtaisesti elintapojen kaikista vaaroista', 'työhaastattelua, jossa selvitetään hakijan motivaatiota ja terveydentilaa', 'kyselyä, jolla mitataan tilastollisesti väestön motivaatiota liikkua'], 2, 'Motivoivassa haastattelussa kunnioitetaan ihmisen itsemääräämistä ja vahvistetaan hänen omaa muutospuhettaan.'),
  Q('Miksi välitön mielihyvä ohjaa valintoja usein enemmän kuin tulevat terveyshyödyt?', ['ihminen painottaa luonnostaan nykyhetken palkkioita kaukaisten hyötyjen sijaan', 'ihminen ei pysty lainkaan ymmärtämään tulevaisuuteen liittyviä asioita ennen aikuisikää', 'terveyshyödyt ovat tutkimusten mukaan aina pienempiä kuin välittömät haitat', 'aivot eivät käsittele terveyteen liittyvää tietoa lainkaan päätöksiä tehdessä'], 3, 'Ilmiötä kutsutaan nykyhetken painottamiseksi. Siksi muutosta helpottavat välittömät palkkiot ja valmiiksi tehdyt suunnitelmat.')
]);
M('TE1', 3, [
  Q('Mitä terveyden moralisointi tarkoittaa?', ['sairastumista pidetään yksilön omana syynä ja elintapoja hyvän ihmisen mittana', 'lääkärit noudattavat työssään ammattikuntansa eettisiä ohjeita ja vaitiolovelvollisuutta', 'terveystiedon opetuksessa käsitellään myös eettisiä kysymyksiä', 'ihmiset keskustelevat terveydestä avoimemmin kuin ennen'], 3, 'Moralisointi voi leimata sairastuneita ja unohtaa, että terveyteen vaikuttavat myös perimä ja elinolot.'),
  Q('Miksi ruokavalio voi olla osa ihmisen identiteettiä?', ['ruokavalinnat ilmaisevat arvoja, kulttuuria ja kuulumista ryhmään', 'ruokavalio määräytyy kokonaan perimän mukaan eikä sitä voi muuttaa', 'ruokavalio vaikuttaa vain painoon eikä sillä ole muuta merkitystä ihmiselle', 'ruokavalio on identiteetin osa vain ihmisillä, joilla on ruoka-allergia'], 2, 'Esimerkiksi kasvissyönti voi liittyä eettisiin arvoihin ja perinneruoat kulttuuriin. Siksi ruokaneuvonta ei voi perustua vain ravintoaineisiin.')
]);
M('TE1', 4, [
  Q('Mikä on proteiinien päätehtävä elimistössä?', ['ne ovat solujen ja kudosten rakennusaineita, kuten lihasten', 'ne ovat elimistön ensisijainen energianlähde erityisesti aivoille ja lihaksille', 'ne kuljettavat rasvaliukoisia vitamiineja suolistosta verenkiertoon', 'ne edistävät suoliston toimintaa, koska elimistö ei pysty pilkkomaan niitä'], 2, 'Proteiineja tarvitaan myös entsyymeihin ja vasta-aineisiin. Ensisijainen energianlähde ovat hiilihydraatit, ja suolen toimintaa edistää kuitu.'),
  Q('Miksi näyttöjen käyttö juuri ennen nukkumaanmenoa voi vaikeuttaa nukahtamista?', ['sininen valo ja virikkeet hillitsevät melatoniinin eritystä ja virkistävät', 'näytön säteily vaurioittaa aivojen unikeskusta pysyvästi jo yhden illan aikana', 'näyttöjen käyttö lisää unen tarvetta niin paljon, ettei yöuni riitä', 'näytöt laskevat kehon lämpötilaa, mikä estää nukahtamisen'], 2, 'Iltaan kannattaa jättää rauhoittumisaikaa ilman näyttöjä. Myös sisältö, kuten jännittävä peli, voi pitää vireystilaa yllä.')
]);
M('TE1', 5, [
  Q('Mikä on kierukka ehkäisymenetelmänä?', ['kohtuun asetettava pitkäaikainen ehkäisin, joka ei suojaa sukupuolitaudeilta', 'joka päivä samaan aikaan otettava hormonitabletti, joka estää ovulaation ja suojaa samalla klamydialta', 'kertakäyttöinen suojain, joka suojaa raskaudelta ja sukupuolitaudeilta', 'lääke, joka otetaan suojaamattoman yhdynnän jälkeen mahdollisimman pian'], 2, 'Kierukka voi olla hormoni- tai kuparikierukka, ja se voi olla paikallaan useita vuosia. Sukupuolitaudeilta suojaa vain kondomi.'),
  Q('Mitä PrEP-lääkitys tarkoittaa?', ['ennaltaehkäisevää lääkitystä, jolla HIV-negatiivinen suojautuu HIV-tartunnalta', 'lääkettä, jolla klamydiatulehdus hoidetaan kerta-annoksena terveyskeskuksessa', 'rokotetta, joka annetaan kaikille nuorille kouluterveydenhuollossa ennen seksuaalisen aktiivisuuden alkamista', 'hormonivalmistetta, jota käytetään raskauden ehkäisyyn ja kuukautiskipuihin'], 3, 'PrEP on lyhenne sanoista pre-exposure prophylaxis. Se ei suojaa muilta sukupuolitaudeilta, joten kondomin käyttö on edelleen tärkeää.')
]);
M('TE1', 6, [
  Q('Mitä tietoinen läsnäolo (mindfulness) tarkoittaa?', ['huomion suuntaamista hyväksyvästi tähän hetkeen ja omiin kokemuksiin', 'kaikkien kielteisten ajatusten tukahduttamista heti niiden ilmaantuessa mieleen', 'tehtävien suunnittelua tarkasti seuraavaa viikkoa ja kuukautta varten', 'tilaa, jossa ihminen tekee monta asiaa samanaikaisesti tehokkaasti'], 2, 'Tietoisen läsnäolon harjoittelu voi vähentää stressiä ja ahdistusta.'),
  Q('Mitä ruminaatio eli märehtiminen tarkoittaa?', ['samojen kielteisten ajatusten jatkuvaa vatvomista ilman ratkaisua', 'ongelman ratkaisemista vaihe vaiheelta ja suunnitelman tekemistä', 'vaikean asian käsittelyä kirjoittamalla siitä päiväkirjaan', 'tunteiden ilmaisemista ystävälle luottamuksellisessa keskustelussa'], 2, 'Ruminaatio ylläpitää ahdistusta ja masennusta. Huomion siirtäminen ja toiminta voivat katkaista vatvomisen kierteen.')
]);
M('TE2', 1, [
  Q('Mikä on kohorttitutkimus?', ['tutkimus, jossa ihmisjoukkoa seurataan ajassa eteenpäin ja verrataan altistuneita muihin', 'tutkimus, jossa osallistujat arvotaan saamaan joko lääkettä tai lumelääkettä', 'tutkimus, jossa yhdistetään tilastollisesti monen aiemmin julkaistun tutkimuksen tulokset yhdeksi arvioksi', 'tutkimus, jossa haastatellaan syvällisesti muutamaa ihmistä heidän kokemuksistaan'], 2, 'Kohorttitutkimuksella voidaan tutkia esimerkiksi tupakoinnin yhteyttä syöpään, kun koe ei olisi eettinen.'),
  Q('Mitä kaksoissokkoutus tarkoittaa lääketutkimuksessa?', ['potilas eikä tutkija tiedä, kuka saa lääkettä ja kuka lumelääkettä', 'tutkimuksen tulokset tarkastaa kaksi riippumatonta tutkijaa toisistaan tietämättä', 'tutkimukseen osallistuu vain näkövammaisia, joiden hoitoa tutkitaan', 'tutkimuksen rahoittaja ei saa tietää tuloksia ennen julkaisua'], 3, 'Kun kumpikaan osapuoli ei tiedä ryhmiä, odotukset eivät pääse vaikuttamaan tuloksiin. Yksinkertaisessa sokkoutuksessa vain potilas ei tiedä.')
]);
M('TE2', 2, [
  Q('Miten suosittelualgoritmit voivat vaikuttaa terveystiedon saamiseen?', ['ne näyttävät lisää samanlaista sisältöä, mikä voi vahvistaa harhaanjohtavia käsityksiä', 'ne näyttävät aina luotettavimman tutkimustiedon ensimmäisenä hakutuloksena', 'ne poistavat automaattisesti kaiken virheellisen ja harhaanjohtavan terveystiedon somepalveluista ennen julkaisua', 'ne eivät vaikuta siihen, millaista terveystietoa käyttäjä näkee'], 2, 'Algoritmit optimoivat sitoutumista, eivät tiedon luotettavuutta. Siksi lähdekritiikki on tärkeää.'),
  Q('Miten elintarvikkeiden terveysväitteitä säännellään EU:ssa?', ['pakkauksessa saa käyttää vain hyväksyttyjä, tieteelliseen näyttöön perustuvia väitteitä', 'valmistaja saa kirjoittaa pakkaukseen vapaasti mitä tahansa, kunhan tuote on turvallinen', 'terveysväitteet ovat kiellettyjä kaikissa elintarvikkeissa ilman poikkeuksia', 'väitteet tarkastetaan vasta, jos kuluttaja tekee niistä rikosilmoituksen'], 3, 'Esimerkiksi väite "kalsium tarvitaan luuston ylläpitämiseen" on hyväksytty. Ruokavirasto valvoo väitteiden käyttöä Suomessa.')
]);
M('TE2', 3, [
  Q('Miksi häkä (hiilimonoksidi) on vaarallinen?', ['se on hajuton ja sitoutuu hemoglobiiniin, mikä estää hapen kuljetuksen', 'se on voimakkaan hajuinen kaasu, joka ärsyttää silmiä ja aiheuttaa yskää', 'se tuhoaa otsonikerrosta ja lisää siten UV-säteilyn määrää maan pinnalla', 'se on radioaktiivinen kaasu, joka nousee maaperästä asuntojen sisäilmaan'], 2, 'Häkää syntyy epätäydellisessä palamisessa, esimerkiksi jos takan pelti suljetaan liian aikaisin. Häkävaroitin suojaa myrkytykseltä.'),
  Q('Mitä hormonitoimintaa häiritsevät aineet ovat?', ['kemikaaleja, jotka voivat jäljitellä tai estää elimistön omien hormonien toimintaa', 'lääkkeitä, joita käytetään hormonitoiminnan häiriöiden, kuten kilpirauhasen, hoitoon', 'elimistön tuottamia hormoneja, jotka aiheuttavat stressiä', 'luonnossa esiintyviä bakteereja, jotka tarttuvat ihmiseen vedestä'], 3, 'Esimerkkejä ovat eräät bisfenolit ja ftalaatit. Niiden käyttöä on rajoitettu esimerkiksi lasten tuotteissa.')
]);
M('TE2', 4, [
  Q('Mikä tekijä liittyy Suomessa suureen osaan hukkumiskuolemista?', ['alkoholi', 'uimataidon liian varhainen opettelu lapsuudessa', 'liian lämmin vesi kesällä', 'pelastusliivien käyttö veneillessä'], 1, 'Suurin osa hukkuneista on aikuisia miehiä, ja monessa tapauksessa alkoholi on osallisena. Pelastusliivit päinvastoin ehkäisevät hukkumista.'),
  Q('Mitä defibrillaattori tekee elvytyksessä?', ['antaa sähköiskun, joka voi palauttaa sydämen normaalin rytmin kammiovärinässä', 'puhaltaa ilmaa potilaan keuhkoihin automaattisesti, jolloin auttajan ei tarvitse painella rintakehää lainkaan', 'mittaa potilaan verenpaineen ja kertoo, tarvitaanko ambulanssia', 'antaa potilaalle adrenaliinia automaattisesti ilman lääkäriä'], 2, 'Puoliautomaattinen defibrillaattori neuvoo käyttäjää äänellä. Painelu-puhalluselvytystä jatketaan iskujen välillä.')
]);
M('TE2', 5, [
  Q('Mitä opioidiriippuvaisten korvaushoito tarkoittaa?', ['valvottua lääkehoitoa esimerkiksi buprenorfiinilla, joka vähentää vieroitusoireita ja haittoja', 'hoitoa, jossa riippuvainen saa Kelalta rahallisen korvauksen jokaisesta päihteettömästä kuukaudesta ja testistä', 'hoitoa, jossa päihteen käyttö lopetetaan kerralla ilman lääkkeitä', 'hoitoa, jossa yksi päihde korvataan alkoholilla'], 2, 'Korvaushoito vähentää huumeiden pistämistä, rikollisuutta ja kuolleisuutta ja tukee kuntoutumista.'),
  Q('Mitä läheisriippuvuudella tarkoitetaan?', ['läheisen ongelmaan liittyvää tilaa, jossa omat tarpeet jäävät toisen ongelman varjoon', 'tilannetta, jossa ihminen on riippuvainen samasta päihteestä kuin läheisensä', 'perinnöllistä taipumusta riippuvuuksiin, joka siirtyy vanhemmalta lapselle', 'lapsen terveellistä kiintymystä vanhempiinsa ensimmäisinä vuosina'], 3, 'Läheiset voivat saada tukea esimerkiksi vertaisryhmistä. Myös läheisen hyvinvointi on tärkeää.')
]);
M('TE2', 6, [
  Q('Mitä naloksoni tekee?', ['kumoaa opioidien vaikutuksen ja voi pelastaa yliannostuksessa', 'vahvistaa alkoholin vaikutusta ja lisää siksi myrkytysriskiä', 'on nikotiinikorvaustuote, jota käytetään tupakoinnin lopettamiseen', 'on piristävä aine, jota käytetään väsymyksen hoitoon'], 2, 'Naloksonin vaikutus on lyhyempi kuin monien opioidien, joten potilas tarvitsee aina myös ensihoitoa.'),
  Q('Mitä vuoden 2018 alkoholilaki muutti Suomessa?', ['ruokakaupoissa sai alkaa myydä vahvempia, enintään 5,5-prosenttisia juomia', 'alkoholin myynnin ikäraja nousi kaikissa juomissa 20 vuoteen, myös ravintoloissa ja kaupoissa', 'alkoholin mainonta kiellettiin kokonaan kaikissa medioissa', 'Alko lakkautettiin ja myynti siirtyi kokonaan kauppoihin'], 2, 'Raja nousi aiemmasta 4,7 prosentista, ja myös valmistustapaa koskeva vaatimus poistui. Väkevät juomat myydään edelleen Alkossa.')
]);
M('TE3', 1, [
  Q('Kuka kehitti ensimmäisen rokotteen isorokkoa vastaan 1790-luvulla?', ['Edward Jenner', 'Louis Pasteur', 'Alexander Fleming', 'Robert Koch'], 1, 'Jenner käytti lehmärokkoa suojaamaan isorokolta. Fleming löysi penisilliinin 1928, ja Koch tunnisti tuberkuloosibakteerin.'),
  Q('Miksi penisilliinin käyttöönotto 1940-luvulla oli merkittävä käänne?', ['bakteeritulehdukset, kuten keuhkokuume, voitiin ensimmäistä kertaa hoitaa tehokkaasti', 'virustaudit, kuten influenssa ja tuhkarokko, saatiin vihdoin hoidettua tehokkaasti yhdellä lääkekuurilla', 'sydän- ja verisuonitaudit vähenivät nopeasti, koska verenpaine laski', 'syöpäkasvaimet voitiin poistaa leikkaamatta kokonaan lääkkeellä'], 2, 'Antibiootit tehoavat vain bakteereihin. Niiden liikakäyttö on johtanut resistenssin yleistymiseen.')
]);
M('TE3', 2, [
  Q('Mikä aiheuttaa tavallisesti sepelvaltimotaudin?', ['sydäntä ravitsevien valtimoiden ahtautuminen valtimonkovettumataudin vuoksi', 'sydänlihaksen bakteeritulehdus, joka tarttuu toisesta ihmisestä', 'synnynnäinen sydänvika, joka havaitaan yleensä neuvolassa', 'sydämen läppien kalkkeutuminen ikääntyessä ilman valtimomuutoksia'], 2, 'Sepelvaltimotauti voi aiheuttaa rintakipua ja sydäninfarktin. Riskiä lisäävät tupakointi, kohonnut kolesteroli ja verenpaine.'),
  Q('Miten tyypin 1 diabetes eroaa tyypin 2 diabeteksesta?', ['tyypin 1 diabetes on autoimmuunisairaus, jossa haima ei tuota insuliinia', 'tyypin 1 diabetes johtuu aina ylipainosta, ja sen voi ehkäistä liikunnalla', 'tyypin 1 diabetes on lievempi ja paranee yleensä itsestään nuoruudessa', 'tyypin 1 diabetes tarttuu toisesta ihmisestä, tyypin 2 ei tartu'], 2, 'Tyypin 1 diabetesta sairastava tarvitsee aina insuliinihoitoa. Suomessa sitä esiintyy lapsilla enemmän kuin missään muussa maassa.')
]);
M('TE3', 3, [
  Q('Miten mRNA-rokote toimii?', ['solut tuottavat ohjeen avulla taudinaiheuttajan proteiinia, jota vastaan muodostuu suoja', 'rokote muuttaa ihmisen perimää pysyvästi niin, ettei virus pääse soluihin', 'rokote sisältää elävää virusta, joka aiheuttaa lievän taudin ja suojan', 'rokote sisältää valmiita vasta-aineita, jotka poistuvat elimistöstä viikossa'], 3, 'mRNA ei mene solun tumaan eikä muuta perimää, ja se hajoaa nopeasti. Elävää heikennettyä taudinaiheuttajaa on esimerkiksi MPR-rokotteessa.'),
  Q('Mitä eroa on eristyksellä ja karanteenilla?', ['eristetty on sairastunut, karanteenissa oleva vasta altistunut', 'eristys kestää aina tasan vuorokauden, kun taas karanteeni kestää aina vuoden ajan', 'eristys koskee eläimiä ja karanteeni ihmisiä', 'eristyksessä ja karanteenissa ei ole mitään eroa'], 2, 'Karanteenilla estetään taudin leviäminen itämisaikana, ennen kuin oireita on ilmaantunut.')
]);
M('TE3', 4, [
  Q('Mikä on Fimean tehtävä?', ['valvoa lääkkeiden turvallisuutta ja myöntää myyntilupia', 'järjestää terveyspalvelut kaikilla hyvinvointialueilla', 'maksaa sairauspäivärahat ja lääkekorvaukset suoraan potilaille', 'kouluttaa lääkäreitä ja sairaanhoitajia yliopistoissa'], 2, 'Fimea on Lääkealan turvallisuus- ja kehittämiskeskus. Lääkekorvauksista vastaa Kela.'),
  Q('Mitä lääkekatto tarkoittaa?', ['vuotuista omavastuun rajaa, jonka ylittymisen jälkeen korvattavista lääkkeistä maksetaan vain pieni maksu', 'enimmäismäärää eri lääkkeitä, jonka lääkäri saa lain mukaan määrätä yhdelle potilaalle saman kalenterivuoden aikana', 'apteekin lakisääteistä ylärajaa yksittäisen lääkepakkauksen hinnalle', 'lääkevalvontaa, jossa apteekin hyllyt tarkastetaan kerran vuodessa'], 3, 'Lääkekatto suojaa paljon lääkkeitä tarvitsevia kohtuuttomilta kustannuksilta.')
]);
M('TE3', 5, [
  Q('Mitä DNR-päätös tarkoittaa?', ['päätöstä, ettei potilasta elvytetä sydämen pysähtyessä', 'päätöstä siirtää potilas erikoissairaanhoitoon jonon ohi', 'päätöstä lopettaa kaikki hoito, myös kivunlievitys ja ravinto', 'potilaan suostumusta osallistua lääketutkimukseen'], 2, 'DNR (do not resuscitate) ei tarkoita muun hoidon lopettamista. Hyvä perushoito ja kivunlievitys jatkuvat.'),
  Q('Mitä terveydenhuollon periaate "älä vahingoita" tarkoittaa?', ['hoidosta ei saa aiheutua potilaalle enemmän haittaa kuin hyötyä', 'lääkäri ei saa koskaan määrätä lääkettä, jolla on haittavaikutuksia', 'potilaalle ei saa kertoa vakavasta diagnoosista, jottei hän järkyty', 'hoitoa ei saa antaa ilman lähiomaisen kirjallista suostumusta'], 2, 'Lähes kaikilla hoidoilla on haittoja, joten hyötyjä ja haittoja punnitaan. Potilaalla on myös oikeus saada tietoa terveydentilastaan.')
]);
M('TE3', 6, [
  Q('Mitä käänteisen hoidon laki (inverse care law) tarkoittaa?', ['hyvän hoidon saatavuus on usein heikointa siellä, missä tarve on suurin', 'mitä enemmän potilaalle annetaan hoitoa, sitä huonommaksi hänen terveytensä muuttuu', 'ennaltaehkäisy maksaa aina enemmän kuin sairauksien hoito', 'sairaimmat potilaat hoidetaan aina viimeisinä jonossa'], 3, 'Julian Tudor Hartin vuonna 1971 esittämä havainto kuvaa terveyspalvelujen käytön eriarvoisuutta.'),
  Q('Mitä ravitsemuksen kaksoistaakka tarkoittaa?', ['samassa maassa esiintyy yhtä aikaa aliravitsemusta ja lihavuutta', 'ihminen syö kaksi kertaa enemmän kuin hänen elimistönsä tarvitsee', 'ruoan hinta on noussut kaksinkertaiseksi kymmenessä vuodessa', 'lapset saavat ruokaa sekä kotona että koulussa'], 3, 'Kaksoistaakka on yleistynyt erityisesti keskitulotason maissa, kun ruokavaliot muuttuvat.')
]);
M('TE4', 1, [
  Q('Opiskelijalla on usein niska- ja päänsärkyä pitkien näyttöpäätetyöpäivien jälkeen. Mikä on ensisijainen toimenpide?', ['työasennon ergonomian korjaaminen ja säännölliset tauot', 'kipulääkkeen ottaminen ennaltaehkäisevästi joka aamu', 'näytön kirkkauden ja fonttikoon lisääminen mahdollisimman suuriksi', 'opiskelun jatkaminen yöhön, jotta työpäivät lyhenevät'], 1, 'Kipulääkkeiden pitkäaikainen käyttö voi jopa lisätä päänsärkyä. Tauot ja hyvä työasento vähentävät kuormitusta.'),
  Q('Ystävä on viikkojen ajan vetäytynyt kavereista, laiminlyö koulua ja sanoo, ettei mikään kiinnosta. Mikä on hyvä tapa toimia?', ['ottaa huoli puheeksi ja kannustaa hakemaan apua esimerkiksi kuraattorilta', 'odottaa, että tilanne korjaantuu itsestään, koska kyse on vain murrosiästä', 'kertoa asiasta somessa, jotta muutkin kaverit saavat tietää tilanteesta', 'vältellä ystävää, jotta hän saa olla rauhassa, kunnes kaikki on taas hyvin'], 1, 'Välittäminen ja puheeksi ottaminen voivat auttaa ystävää hakemaan apua ajoissa.')
]);
M('TE4', 2, [
  Q('Mökin oman kaivon vesi on muuttunut sameaksi ja pahanmakuiseksi. Mikä on järkevin toimenpide?', ['teettää veden laboratoriotutkimus ennen juomakäyttöä', 'lisätä veteen sitruunaa, jolloin bakteerit kuolevat', 'jatkaa käyttöä, koska kaivovesi on aina puhtaampaa kuin hanavesi', 'juoda vettä vain kylmänä, jolloin haitalliset aineet eivät vaikuta'], 1, 'Kaivoveden laatua kannattaa tutkituttaa säännöllisesti. Ongelmia voivat aiheuttaa bakteerit, rauta, mangaani, arseeni tai radon.'),
  Q('Vanhemmat epäröivät lapsensa MPR-rokotteen ottamista somesta lukemansa väitteen vuoksi. Mikä on paras tietolähde päätöksen tueksi?', ['neuvolan terveydenhoitaja ja THL:n rokotustieto', 'tuttavan kertomus oman lapsensa rokotuksesta', 'keskustelupalstan nimetön kirjoittaja, joka sanoo olevansa lääkäri', 'rokotevastainen video, jolla on paljon katselukertoja'], 1, 'Väite MPR-rokotteen yhteydestä autismiin perustui vilpilliseen ja vedettyyn tutkimukseen, ja laajat tutkimukset ovat kumonneet sen.')
]);
M('TE4', 3, [
  Q('Mikä on sokeriveron tai makeisveron terveyspoliittinen perustelu?', ['hinnan nousu vähentää kulutusta ja siten esimerkiksi hammas- ja painohaittoja', 'vero kieltää sokeripitoisten tuotteiden myynnin kokonaan alaikäisille', 'veron avulla varmistetaan, että tuotteiden sokeripitoisuus merkitään selvästi jokaiseen pakkaukseen', 'vero on tarkoitettu ainoastaan valtion tulojen lisäämiseen'], 2, 'Hinnalla on todettu olevan vaikutusta kulutukseen. Verotuksen terveysvaikutuksista keskustellaan silti edelleen.'),
  Q('Miksi terveydenhuollossa korostetaan rokotteiden ja lääkkeiden haittavaikutusten ilmoittamista?', ['harvinaiset haitat voivat paljastua vasta, kun valmistetta käyttää suuri joukko ihmisiä', 'lääkkeet ja rokotteet eivät ole tutkimusten mukaan koskaan aiheuttaneet mitään haittoja', 'ilmoitusten avulla potilaat saavat aina rahallisen korvauksen kaikista oireista', 'ilmoitukset tehdään vain, jotta tuote voidaan poistaa markkinoilta'], 3, 'Myyntiluvan jälkeinen seuranta on osa lääketurvaa. Ilmoituksia voi tehdä Fimealle myös potilas itse.')
]);

/* ---------- Maantieto ---------- */
M('GE1', 1, [
  Q('Mikä on maailman suurin saari?', ['Grönlanti', 'Borneo, joka on jaettu Indonesian, Malesian ja Brunein kesken', 'Madagaskar', 'Iso-Britannia'], 1, 'Australiaa pidetään mantereena eikä saarena. Grönlanti kuuluu Tanskan kuningaskuntaan, mutta sillä on laaja itsehallinto.'),
  Q('Mikä on Afrikan väkirikkain valtio?', ['Nigeria', 'Egypti', 'Etiopia, joka on myös Afrikan suurin sisämaavaltio', 'Etelä-Afrikka'], 1, 'Nigeriassa asuu yli 200 miljoonaa ihmistä. Etiopia ja Egypti ovat seuraavina.')
]);
M('GE1', 2, [
  Q('Kuinka paljon maapallon keskilämpötila on noussut esiteollisesta ajasta 2010- ja 2020-lukujen vaihteessa?', ['noin 1,2 astetta', 'noin 0,2 astetta, mikä on mittausten tavallisen vaihtelun rajoissa', 'noin 4 astetta', 'noin 10 astetta'], 2, 'Yksittäiset vuodet ovat olleet jo yli 1,5 astetta lämpimämpiä, mutta Pariisin tavoite koskee pitkän ajan keskiarvoa.'),
  Q('Mitä ilmastojärjestelmän käännekohdat (tipping points) tarkoittavat?', ['rajoja, joiden ylittyessä muutos voi edetä itseään ruokkien ja peruuttamattomasti', 'vuodenaikoja, jolloin sää kääntyy kesästä talveen tai talvesta kesään', 'ilmastokokouksia, joissa valtiot sopivat uusista päästövähennystavoitteista', 'merivirtoja, jotka kääntyvät joka vuosi päinvastaiseen suuntaan monsuunin mukana'], 3, 'Esimerkkejä ovat Grönlannin mannerjäätikön sulaminen ja Amazonin sademetsän muuttuminen savanniksi.')
]);
M('GE1', 3, [
  Q('Mikä erottaa tornadon trooppisesta hirmumyrskystä?', ['tornado on pienialainen ja lyhytkestoinen, hirmumyrsky laaja ja päiviä kestävä', 'tornado syntyy aina meren yllä, hirmumyrsky vain mantereiden sisäosissa', 'tornadossa tuulet ovat aina heikompia kuin hirmumyrskyssä, eikä se aiheuta tuhoja', 'tornado ja hirmumyrsky ovat sama ilmiö eri nimillä eri maanosissa'], 2, 'Tornado syntyy ukkospilven alle, ja sen halkaisija on yleensä alle kilometrin. Hirmumyrskyn halkaisija voi olla satoja kilometrejä.'),
  Q('Miten laajat metsäpalot voivat vaikuttaa ihmisiin kaukana palopaikasta?', ['savun pienhiukkaset voivat heikentää ilmanlaatua jopa tuhansien kilometrien päässä', 'metsäpalot eivät vaikuta ihmisiin lainkaan muualla kuin aivan palopaikan lähellä', 'savu nostaa aina sademäärää naapurimaissa ja aiheuttaa tulvia', 'metsäpalot jäähdyttävät maapallon ilmastoa pysyvästi'], 2, 'Esimerkiksi Kanadan metsäpalojen savu heikensi ilmanlaatua Yhdysvalloissa ja kulkeutui Eurooppaan asti.')
]);
M('GE1', 4, [
  Q('Mitä hyötyä viherkatoista on kaupungissa?', ['ne pidättävät sadevettä ja viilentävät rakennuksia ja ympäristöä', 'ne tuottavat kaikkien kaupungin asukkaiden tarvitseman ruoan', 'ne lisäävät rakennusten lämmityksen tarvetta talvella merkittävästi', 'ne korvaavat kokonaan puistojen ja metsien tarpeen kaupungeissa'], 2, 'Viherkatot ovat luontopohjainen ratkaisu, joka vähentää hulevesitulvia ja lämpösaarekeilmiötä.'),
  Q('Miksi lämpöpumppu parantaa lämmityksen energiatehokkuutta?', ['se siirtää ympäristön lämpöä sisälle, joten tuotettu lämpö on moninkertainen kulutettuun sähköön nähden', 'se tuottaa lämpöä polttamalla puuta tehokkaammin kuin tavallinen takka', 'se ei käytä lainkaan sähköä, vaan toimii pelkän auringonvalon avulla', 'se pienentää huoneiden lämpötilaa, jolloin energiaa kuluu vähemmän'], 3, 'Lämpöpumppu voi ottaa lämpöä ulkoilmasta, maasta tai vedestä. Hyötysuhde riippuu lämpötilaerosta.')
]);
M('GE1', 5, [
  Q('Mitä vesistressi tarkoittaa?', ['veden kysyntä on suuri suhteessa käytettävissä oleviin uusiutuviin vesivaroihin', 'vesistön kalat ja muut eliöt kärsivät lämpimän veden vuoksi hapenpuutteesta pitkinä helleaikoina kesäisin', 'ihminen juo liian vähän vettä helteellä ja kuivuu', 'järven vedenpinta nousee keväällä lumien sulaessa'], 2, 'Vesistressiä esiintyy esimerkiksi Lähi-idässä ja Pohjois-Afrikassa, joissa sademäärä on pieni ja kulutus suurta.'),
  Q('Mitä pohjaveden liikakäyttö voi aiheuttaa rannikkoalueilla?', ['maan painumista ja suolaisen meriveden tunkeutumista pohjavesiin', 'pohjaveden lämpenemistä niin, että siitä tulee juomakelvotonta, ja vesistöjen kuivumista kokonaan', 'sademäärän kasvua ja tulvia samalla alueella', 'merenpinnan laskua lähialueella'], 3, 'Esimerkiksi Jakartassa maa painuu paikoin useita senttejä vuodessa, osin pohjaveden pumppaamisen vuoksi.')
]);
M('GE1', 6, [
  Q('Mitä käsitteellä globaali etelä tarkoitetaan?', ['pääosin matalan ja keskitulotason maita, joilla on usein kolonialismin historia', 'vain päiväntasaajan eteläpuolella sijaitsevia valtioita, kuten Australiaa ja Uutta-Seelantia', 'Etelä-Euroopan EU-maita, kuten Italiaa, Espanjaa ja Kreikkaa', 'maapallon eteläisintä aluetta eli Etelämannerta ja sen merialueita'], 3, 'Käsite ei ole tarkasti maantieteellinen: esimerkiksi Intia sijaitsee pohjoisella pallonpuoliskolla mutta lasketaan globaaliin etelään.'),
  Q('Miksi lapsityötä esiintyy erityisesti köyhillä alueilla?', ['perheet tarvitsevat lasten tuloja, ja koulutusta on niukasti saatavilla', 'lapset haluavat itse mieluummin työskennellä kuin käydä koulua', 'lapsityö on kansainvälisten sopimusten mukaan sallittua kaikissa maissa', 'köyhillä alueilla ei ole lainkaan aikuista työvoimaa'], 2, 'Lapsityö estää koulunkäyntiä ja ylläpitää köyhyyden kierrettä. Sen kitkemiseen tarvitaan koulutusta ja toimeentuloa.')
]);
M('GE2', 1, [
  Q('Miksi kalenterissa on karkausvuosia?', ['Maan kierros Auringon ympäri kestää noin 365 ja neljäsosa vuorokautta', 'Kuu kiertää Maan tasan neljässä vuodessa, mikä lisää kalenteriin yhden päivän', 'Maan pyörimisnopeus kasvaa joka neljäs vuosi ja vuorokausi lyhenee', 'karkauspäivä lisätään, jotta kesäaika ja talviaika vaihtuvat oikeina päivinä'], 2, 'Ilman karkauspäiviä kalenteri siirtyisi vuodenaikoihin nähden noin päivän neljässä vuodessa.'),
  Q('Missä aurinko voi paistaa keskipäivällä suoraan ylhäältä eli zeniitistä?', ['kääntöpiirien välisellä alueella', 'napapiirien pohjoispuolella keskikesällä', 'missä tahansa maapallolla kesäpäivänseisauksena', 'vain pohjoisnavalla päiväntasauksen aikaan'], 2, 'Auringon zeniittiasema vaeltaa vuoden aikana Kravun ja Kauriin kääntöpiirien välillä.')
]);
M('GE2', 2, [
  Q('Millaisena yönä hallan riski on suurin?', ['kirkkaana ja tyynenä yönä, kun maanpinta säteilee lämpöä avaruuteen', 'pilvisenä ja tuulisena yönä, kun ilma sekoittuu voimakkaasti ja lämmin ilma painuu maanpinnan tasolle', 'sateisena yönä, kun vesi jäähdyttää maanpintaa', 'yönä, jolloin lämmin rintama saapuu lounaasta'], 2, 'Pilvet ja tuuli hidastavat maanpinnan jäähtymistä. Halla voi vahingoittaa viljelykasveja keväällä ja alkusyksystä.'),
  Q('Miten sumu syntyy?', ['ilman vesihöyry tiivistyy pieniksi pisaroiksi lähellä maanpintaa', 'saasteet muodostavat kaupunkien ylle sumua, joka koostuu pelkästä pölystä ja noesta', 'pilvet laskeutuvat raskaina maahan sateen jälkeen', 'tuuli nostaa merivettä ilmaan suuriksi pisaroiksi'], 2, 'Sumua syntyy, kun ilma jäähtyy kastepisteeseensä, esimerkiksi kirkkaana yönä tai lämpimän ilman virratessa kylmän meren ylle.')
]);
M('GE2', 3, [
  Q('Mitä valuma-alue tarkoittaa?', ['aluetta, jolta vedet kerääntyvät samaan vesistöön', 'aluetta, jolla sataa vuodessa yli 1 000 millimetriä vettä ja syntyy siksi tulvia', 'merialuetta, jolle joki muodostaa suiston', 'pohjavesialuetta, josta otetaan juomavettä'], 1, 'Vedenjakaja erottaa valuma-alueet toisistaan. Valuma-alueen maankäyttö vaikuttaa vesistön laatuun.'),
  Q('Mikä on suolapulssi Itämerelle?', ['harvoin tapahtuva suuri suolaisen ja hapekkaan veden virtaus Pohjanmereltä', 'joka kevät tapahtuva jokien suolaisen veden virtaus Itämeren pohjaan', 'suolan levittäminen teille, joka lisää meren suolapitoisuutta', 'meriveden haihtuminen kesällä, jonka seurauksena rannoille jää suolaa'], 3, 'Suolapulssit tuovat happea Itämeren syvänteisiin. Niitä tapahtuu epäsäännöllisesti myrskyjen seurauksena Tanskan salmien kautta.')
]);
M('GE2', 4, [
  Q('Mikä erottaa magman laavasta?', ['magma on sulaa kiviainesta maan sisällä, laava purkautunutta sulaa maan pinnalla', 'magma on aina kylmempää kuin laava, koska se on syvemmällä maan sisällä', 'laava on jähmettynyttä kiveä, magma tulivuoresta purkautuvaa tuhkaa', 'magma ja laava tarkoittavat eri kielissä täsmälleen samaa asiaa'], 2, 'Kun magma purkautuu pinnalle, sitä kutsutaan laavaksi. Jähmettyessään ne muodostavat syväkiviä tai pintakiviä.'),
  Q('Mikä on pyroklastinen virta?', ['tulivuoresta syöksyvä erittäin kuuma kaasun ja kiviaineksen seos', 'hitaasti valuva laavavirta, jota ihminen ehtii yleensä väistää', 'tulivuorenpurkauksen jälkeinen mutavirta sadeveden sekoittuessa tuhkaan', 'tulivuoren alla oleva magmasäiliö'], 3, 'Pyroklastinen virta voi liikkua satojen kilometrien tuntinopeudella. Se tuhosi esimerkiksi Pompeijin vuonna 79.')
]);
M('GE2', 5, [
  Q('Mikä on siirtolohkare?', ['jäätikön kuljettama suuri kivi, joka on jäänyt kauas syntypaikastaan', 'maanjäristyksen seurauksena kallioperästä irronnut ja vuorelta alas vierinyt kivi', 'ihmisen rakentama kivikasa, jolla on merkitty vanhoja rajoja', 'meren aaltojen hiomaa pyöreää kiveä rannalla'], 2, 'Siirtolohkareet ovat tavallisia Suomen maisemassa. Esimerkiksi Kummakivi Ruokolahdella on tunnettu tasapainoileva lohkare.'),
  Q('Mikä on dyyni?', ['tuulen kasaama hiekkakinos tai -särkkä', 'jäätikön alla virranneen veden kerrostama soraselänne', 'joen mutkaan kerrostunut savipenger', 'tulivuoren tuhkasta muodostunut kartiomainen mäki'], 1, 'Dyynejä on aavikoilla ja hiekkarannoilla, esimerkiksi Hailuodossa ja Yyterissä.')
]);
M('GE2', 6, [
  Q('Mikä erottaa aapasuon keidassuosta?', ['aapasuo on keskeltä märkä ja saa vettä ympäristöstä, keidassuo kohoaa keskeltä ja saa vetensä sateesta', 'aapasuo on aina metsäinen ja kuiva, keidassuo vetinen järvi ilman kasvillisuutta', 'aapasuot sijaitsevat vain Etelä-Suomessa, keidassuot vain Lapissa', 'aapasuo on ihmisen ojittama suo, keidassuo luonnontilainen'], 3, 'Aapasoita on etenkin Pohjois-Suomessa ja keidassoita Etelä-Suomessa. Raja kulkee suunnilleen Pohjanmaan ja Kainuun korkeudella.'),
  Q('Miten turve syntyy?', ['suokasvien jäänteet hajoavat märässä ja hapettomassa ympäristössä hitaasti ja kerrostuvat', 'metsäpaloissa palanut puu muuttuu maan alla vähitellen turpeeksi', 'meren pohjaan vajonneet levät tiivistyvät miljoonissa vuosissa turpeeksi', 'jäätikkö jauhaa kallioperää hienoksi orgaaniseksi aineeksi'], 2, 'Turvetta kertyy suolle vain noin millimetri vuodessa, joten turve on käytännössä hitaasti uusiutuva luonnonvara.')
]);
M('GE3', 1, [
  Q('Mitä nettomaahanmuutto tarkoittaa?', ['maahan muuttaneiden ja maasta muuttaneiden määrän erotusta', 'kaikkien maahan vuoden aikana muuttaneiden yhteismäärää ilman poismuuttoa', 'maahanmuuttajien osuutta kaikista vuoden aikana syntyneistä lapsista', 'maahanmuuttoa, joka tapahtuu verkossa ilman fyysistä muuttoa'], 2, 'Suomen väkiluku on viime vuosina kasvanut lähinnä positiivisen nettomaahanmuuton ansiosta.'),
  Q('Millä tasolla Suomen kokonaishedelmällisyysluku on ollut 2020-luvulla?', ['noin 1,3 lasta naista kohden', 'noin 2,1 lasta naista kohden eli väestön uusiutumistasolla', 'noin 3,5 lasta naista kohden', 'noin 0,5 lasta naista kohden'], 2, 'Luku on ollut historiallisen matala. Ilman muuttoliikettä väestö uusiutuisi noin 2,1 lapsella naista kohden.')
]);
M('GE3', 2, [
  Q('Mitä kotoutuminen tarkoittaa?', ['maahanmuuttajan sopeutumista yhteiskuntaan niin, että oma kulttuuri voi säilyä', 'maahanmuuttajan oman kulttuurin ja kielen täydellistä hylkäämistä uuden maan hyväksi', 'maahanmuuttajan paluuta takaisin lähtömaahansa', 'kahden valtion sopimusta muuttoliikkeen rajoittamisesta'], 2, 'Kotoutumista tukevat esimerkiksi kielikoulutus ja työllistyminen. Täydellinen sulautuminen on assimilaatiota.'),
  Q('Mitä kausityövoima tarkoittaa?', ['työntekijöitä, jotka tulevat tekemään työtä vain tiettynä vuodenaikana', 'työntekijöitä, jotka tekevät etätyötä kesämökiltään kesäisin ja palaavat syksyllä toimistolle', 'vakituisia työntekijöitä, jotka vaihtavat työnantajaa joka vuosi', 'työttömiä, jotka saavat tukea vain talven ajan'], 1, 'Esimerkiksi marjanpoiminta ja puutarhatyöt Suomessa ovat riippuvaisia ulkomaisesta kausityövoimasta.')
]);
M('GE3', 3, [
  Q('Mitä työssäkäyntialue tarkoittaa?', ['aluetta, jolta asukkaat käyvät töissä samassa keskuksessa', 'teollisuusaluetta, jonne asuinrakentaminen on kaavoituksella kielletty kokonaan', 'kunnan virallista keskusta-aluetta', 'aluetta, jolla on alhaisin työttömyysaste'], 2, 'Työssäkäyntialueet kuvaavat toiminnallista kaupunkiseutua, joka ylittää usein kuntarajat.'),
  Q('Mitä hyötyä kaupunkiviljelystä voi olla?', ['se lisää viheralueita ja yhteisöllisyyttä sekä tuo ruoantuotannon lähelle asukkaita', 'se ratkaisee kokonaan kaupunkien ruokahuollon ilman maaseudun tuotantoa', 'se vähentää kaupungin asukasmäärää, koska ihmiset muuttavat maalle', 'se lisää kaupungin liikenteen päästöjä merkittävästi'], 2, 'Kaupunkiviljely voi olla palstaviljelyä, katto-orastamoja tai yhteisöpuutarhoja.')
]);
M('GE3', 4, [
  Q('Mitä kaskiviljely tarkoittaa?', ['metsää poltetaan, ja tuhkan ravinteisella maalla viljellään muutama vuosi', 'viljelyä rinteeseen rakennetuilla porrasterasseilla, joille vesi johdetaan kanavia pitkin', 'viljelyä kasvihuoneissa ilman multaa', 'viljelyä kastelemalla peltoja suolaisella merivedellä'], 2, 'Kaskiviljely oli Suomessakin yleistä vielä 1800-luvulla. Trooppisilla alueilla se on edelleen käytössä.'),
  Q('Miksi pohjatroolausta pidetään haitallisena kalastustapana?', ['raskas pyydys vahingoittaa merenpohjan eliöyhteisöjä ja nostaa sivusaaliita', 'pyydys on niin kevyt, ettei sillä saa kalaa juuri lainkaan ja polttoainetta kuluu turhaan', 'pohjatroolaus on sallittu vain sisävesillä', 'sillä pyydetään vain uhanalaisia valaita'], 2, 'Troolaus voi myös vapauttaa pohjasedimenttiin varastoitunutta hiiltä ja ravinteita.')
]);
M('GE3', 5, [
  Q('Mikä on aurinkovoiman keskeinen haaste Suomessa?', ['tuotanto on talvella pientä, jolloin sähkön kulutus on suurinta', 'aurinkopaneelit eivät toimi lainkaan alle 15 asteen lämpötilassa, joten kesät ovat liian viileitä', 'Suomessa aurinko paistaa vähemmän kuin päiväntasaajalla kesällä', 'aurinkovoiman rakentaminen on Suomessa kielletty'], 2, 'Paneelit toimivat itse asiassa hyvin viileässä. Talven niukka valo tekee varastoinnista ja muista lähteistä tärkeitä.'),
  Q('Mikä on pumppuvoimalaitoksen tehtävä sähköjärjestelmässä?', ['varastoida energiaa pumppaamalla vettä ylös ja tuottaa sähköä tarvittaessa', 'tuottaa sähköä polttamalla turvetta ja pumppaamalla lämpöä kaukolämpöverkkoon', 'pumpata öljyä merenpohjasta jalostamoille', 'puhdistaa jätevettä ennen sen laskemista vesistöön'], 2, 'Pumppuvoimalaitos toimii kuin suuri akku. Suomessa sellaista rakennetaan esimerkiksi vanhaan kaivokseen Pyhäjärvelle.')
]);
M('GE3', 6, [
  Q('Mitä Koillisväylä tarkoittaa?', ['Venäjän arktisen rannikon kautta kulkevaa meritietä Euroopasta Aasiaan', 'Kanadan arktisen saariston läpi kulkevaa meritietä Atlantilta Beringinsalmen kautta Tyynellemerelle', 'rautatieyhteyttä Helsingistä Kiinaan Siperian halki', 'Suomen ja Ruotsin välistä lauttareittiä Pohjanlahdella'], 2, 'Merijään väheneminen on lisännyt kiinnostusta Koillisväylään. Kanadan kautta kulkee Luoteisväylä.'),
  Q('Mitä tuotannon lähisijoittaminen (nearshoring) tarkoittaa?', ['tuotantoa siirretään kaukaa lähemmäs markkinoita toimitusvarmuuden vuoksi', 'tuotanto siirretään aina mahdollisimman kauas halvimman työvoiman maahan, vaikka kuljetukset pitenevät', 'yritys lopettaa tuotannon kokonaan ja siirtyy palveluihin', 'tuotanto keskitetään yhteen tehtaaseen yhdessä maassa'], 3, 'Pandemian ja konfliktien aiheuttamat toimitushäiriöt ovat lisänneet tuotannon siirtämistä lähemmäs, esimerkiksi Meksikoon tai Itä-Eurooppaan.')
]);
M('GE4', 1, [
  Q('Mitä samakulmainen (konforminen) karttaprojektio säilyttää?', ['kulmat ja pienten alueiden muodot', 'kaikkien alueiden pinta-alat oikeassa suhteessa, mutta muodot vääristyvät reunoilla', 'kaikki etäisyydet kartan jokaisesta pisteestä toiseen', 'sekä pinta-alat että muodot koko kartalla'], 2, 'Mercatorin projektio on samakulmainen, minkä vuoksi se sopii merenkulkuun. Mikään projektio ei säilytä kaikkea.'),
  Q('Mikä on samanarvonkäyrä eli isoviiva?', ['viiva, joka yhdistää pisteet, joissa jokin suure on yhtä suuri', 'viiva, joka erottaa kaksi valtiota toisistaan kartalla ja merkitään yleensä katkoviivalla', 'kartan reunaan piirretty mittakaavajana', 'viiva, joka osoittaa pohjoissuunnan'], 2, 'Esimerkiksi korkeuskäyrät, isobaarit (ilmanpaine) ja isotermit (lämpötila) ovat isoviivoja.')
]);
M('GE4', 2, [
  Q('Mitä geokoodaus tarkoittaa?', ['osoitteen tai paikannimen muuttamista koordinaateiksi', 'kartan salaamista niin, ettei ulkopuolinen pysty lukemaan sen sisältämiä tietoja', 'kartan tulostamista suurikokoisena paperille', 'satelliittikuvien värien muuttamista väärävärikuviksi'], 2, 'Geokoodauksen avulla esimerkiksi osoitteisiin perustuva tilastoaineisto voidaan esittää kartalla.'),
  Q('Mitä interpolointi tarkoittaa paikkatietoanalyysissä?', ['arvojen arvioimista mittauspisteiden väliin jääville alueille', 'kahden eri kartan yhdistämistä yhdeksi kuvaksi ilman koordinaatteja tai mittakaavaa', 'virheellisten havaintojen poistamista aineistosta', 'kartan pienentämistä pienempään mittakaavaan'], 3, 'Esimerkiksi sääasemien lämpötiloista voidaan interpoloida lämpötilakartta koko alueelle.')
]);
M('GE4', 3, [
  Q('Miten isojako muutti suomalaista maisemaa 1700- ja 1800-luvuilla?', ['taloja siirrettiin tiiviistä kylistä omille tiloilleen, ja asutus hajautui', 'kaikki talot koottiin suuriin kyliin, jotta maanviljely olisi helpompaa', 'metsät jaettiin valtiolle, ja asutus siirtyi kaupunkeihin', 'pellot muutettiin metsiksi ja asukkaat muuttivat rannikolle'], 3, 'Isojaossa sarkajako korvattiin suuremmilla yhtenäisillä tiluksilla. Seurauksena syntyi suomalaiselle maaseudulle tyypillinen hajanainen asutus.'),
  Q('Mitä vanhojen ja uusien karttojen vertailu voi paljastaa maisemasta?', ['maankäytön muutoksia, kuten peltojen metsittymistä tai taajamien laajenemista', 'kaikki alueella asuneet ihmiset ja heidän ammattinsa kautta historian', 'tulevaisuuden maankäytön tarkasti ilman ennusteita', 'vain kallioperän muutokset viime vuosikymmeninä'], 2, 'Esimerkiksi Maanmittauslaitoksen vanhoista kartoista näkee, miten kylät, pellot ja rantaviiva ovat muuttuneet.')
]);
M('GE4', 4, [
  Q('Mitä ekologinen virhepäätelmä tarkoittaa?', ['aluetason tuloksista tehdään virheellisiä päätelmiä yksittäisistä ihmisistä', 'tutkija tekee johtopäätöksiä ympäristöstä ilman lainkaan maastotyötä ja havaintoja', 'tutkimuksessa käytetään vanhentunutta luontotietoa', 'tutkija jättää ympäristövaikutukset tarkastelematta'], 3, 'Jos kunnassa on paljon sekä korkeasti koulutettuja että vuokra-asujia, ei voi päätellä, että koulutetut asuisivat vuokralla.'),
  Q('Mitä otanta tarkoittaa tutkimuksessa?', ['tutkittavaksi valitaan osa perusjoukosta, josta tehdään päätelmiä koko joukkoon', 'tutkija ottaa tutkimukseen mukaan kaikki perusjoukon jäsenet ilman poikkeuksia', 'tutkimuksen tuloksia kopioidaan toisesta tutkimuksesta', 'tutkimusaineisto otetaan ainoastaan internetistä'], 2, 'Hyvä otos edustaa perusjoukkoa. Satunnaisotanta vähentää valikoitumisen aiheuttamaa vinoumaa.')
]);
M('GE4', 5, [
  Q('Mikä on ranta-asemakaava?', ['pääasiassa loma-asutuksen järjestämiseksi laadittava kaava ranta-alueelle', 'kaava, joka kieltää kaiken rakentamisen merenrannoilla Suomessa pysyvästi', 'kaupungin keskustan satama-alueen kaava', 'valtion laatima kaava koko rannikon suojelemiseksi'], 3, 'Ranta-asemakaavan voi laatia maanomistaja, mutta kunta hyväksyy sen.'),
  Q('Mitä rakennusjärjestys sisältää?', ['kunnan omia, paikallisia määräyksiä rakentamisesta', 'valtion määräykset kaikkien rakennusten paloturvallisuudesta ja materiaaleista', 'rakennusten valmistumisjärjestyksen asuinalueella', 'luettelon kunnan suojelluista rakennuksista ja niiden historiasta'], 2, 'Rakennusjärjestyksessä voidaan määrätä esimerkiksi rakennusten etäisyydestä rantaan alueilla, joilla ei ole asemakaavaa.')
]);
M('GE4', 6, [
  Q('Mikä on nuorisovaltuusto?', ['nuorten vaikuttajaryhmä, joka tuo nuorten näkemyksiä kunnan päätöksentekoon', 'kunnanvaltuusto, jonka kaikkien jäsenten on lain mukaan oltava valintahetkellä alle 30-vuotiaita', 'koulun oppilaskunnan hallitus, joka päättää koulun budjetista', 'nuorten urheiluseura, joka järjestää kunnallisia kilpailuja'], 2, 'Kuntalain mukaan kunnassa on oltava nuorisovaltuusto tai vastaava nuorten vaikuttajaryhmä.'),
  Q('Mikä on Paikkatietoikkuna?', ['avoin karttapalvelu, josta voi tarkastella monia julkisia paikkatietoaineistoja', 'yksityisen yrityksen maksullinen navigaattori, jota käytetään autoissa ja kuorma-autoissa reitinhakuun', 'Ilmatieteen laitoksen säätutka', 'kunnan kaavoituspäätösten sähköinen valituskanava'], 2, 'Paikkatietoikkunaa ylläpitää Maanmittauslaitos. Siellä voi esimerkiksi verrata karttatasoja ja ilmakuvia.')
]);
M('GE5', 1, [
  Q('Merenpinnan tasolla lämpötila on 20 °C. Mikä on lämpötila noin 2 000 metrin korkeudessa, jos lämpötila laskee keskimäärin 0,65 °C sadassa metrissä?', ['noin 7 °C', 'noin 13 °C', 'noin −10 °C', 'noin 18,7 °C'], 2, 'Lasku on 20 × 0,65 °C = 13 °C, joten lämpötila on 20 − 13 = 7 °C.'),
  Q('Ilmastokaaviossa kesät ovat kuumia ja kuivia, talvet leutoja ja sateisia. Mikä ilmasto on kyseessä?', ['välimerenilmasto', 'trooppinen sademetsäilmasto, jossa sataa paljon ympäri vuoden', 'arktinen tundrailmasto', 'mannerilmasto'], 1, 'Kesän kuivuus johtuu subtrooppisen korkeapaineen siirtymisestä pohjoiseen. Välimerenilmastoa on myös esimerkiksi Kaliforniassa.')
]);
M('GE5', 2, [
  Q('Maan syntyvyys on 30 ‰ ja kuolleisuus 10 ‰. Mikä on luonnollinen väestönlisäys prosentteina?', ['2 %', '20 %', '0,2 %', '3 %'], 2, 'Erotus on 20 promillea eli 20 tuhannesosaa, mikä on 2 prosenttia vuodessa.'),
  Q('Miksi maiden BKT:tä verrataan usein ostovoimakorjattuna?', ['koska samalla rahamäärällä saa eri maissa eri määrän tavaroita ja palveluja', 'koska ostovoimakorjaus poistaa kaikki maiden väliset tuloerot laskelmista', 'koska BKT:tä ei voi laskea lainkaan ilman valuuttakursseja', 'koska ostovoimakorjattu BKT mittaa myös luonnonvarojen määrää'], 2, 'Esimerkiksi Intiassa hintataso on paljon Suomea alempi, joten valuuttakurssilla laskettu BKT aliarvioi elintasoa.')
]);
M('GE5', 3, [
  Q('Kartan pohjoinen on ylhäällä. Joki virtaa kartan oikeasta alakulmasta kohti vasenta yläkulmaa. Mihin ilmansuuntaan joki virtaa?', ['luoteeseen', 'kaakkoon', 'koilliseen', 'lounaaseen'], 1, 'Ylös on pohjoinen ja vasemmalle länsi, joten virtaus kohti vasenta yläkulmaa on luoteeseen.'),
  Q('Kumpi kartta näyttää samankokoisella paperilla suuremman alueen: 1:20 000 vai 1:1 000 000?', ['1:1 000 000, koska se on pienimittakaavaisempi', '1:20 000, koska siinä on suurempi mittakaava ja enemmän yksityiskohtia', 'molemmat näyttävät yhtä suuren alueen', 'sitä ei voi päätellä mittakaavasta'], 2, 'Pienimittakaavainen kartta näyttää laajan alueen vähin yksityiskohdin, suurimittakaavainen pienen alueen tarkasti.')
]);

/* ---------- Filosofia ---------- */
M('FI1', 1, [
  Q('Miksi Thalesta Miletoslaista pidetään länsimaisen filosofian aloittajana?', ['hän etsi luonnolle luonnollista alkuperustaa myyttien sijaan', 'hän kirjoitti ensimmäisen etiikan oppikirjan Ateenan nuorille', 'hän perusti Ateenaan Akatemian, jossa opetettiin filosofiaa vuosisatoja', 'hän todisti ensimmäisenä, että maapallo kiertää aurinkoa'], 2, 'Thales esitti, että kaiken alkuperusta (arkhe) on vesi. Akatemian perusti Platon.'),
  Q('Mitä Herakleitoksen ajatus "kaikki virtaa" tarkoittaa?', ['todellisuus on jatkuvassa muutoksessa', 'kaikki olevainen on lopulta tehty vedestä, kuten Thales väitti', 'muutos on pelkkää harhaa, ja todellisuus on pysyvä', 'joet ovat maailman tärkein luonnonvara'], 2, 'Herakleitoksen mukaan samaan jokeen ei voi astua kahdesti. Parmenides puolestaan piti muutosta harhana.')
]);
M('FI1', 2, [
  Q('Mitä modus tollens -päättely tarkoittaa?', ['jos A, niin B; ei B; siis ei A', 'jos A, niin B; B; siis A, mikä on pätevä tapa päätellä syy seurauksesta', 'jos A, niin B; ei A; siis ei B', 'A tai B; A; siis ei B'], 3, 'Modus tollens on pätevä päättelysääntö. Kaksi muuta jos–niin-muotoa ovat virhepäätelmiä: seurauksen vahvistaminen ja etujäsenen kieltäminen.'),
  Q('Mitä reductio ad absurdum tarkoittaa?', ['väite kumotaan osoittamalla, että siitä seuraa mieletön tai ristiriitainen johtopäätös', 'vastapuolen väite liioitellaan ja kumotaan sitten liioiteltu versio', 'väitteen totuus perustellaan sillä, että moni uskoo siihen', 'keskustelu siirretään sivuraiteelle epäolennaiseen aiheeseen'], 2, 'Esimerkiksi matematiikassa epäsuora todistus oletetaan väitteen vastakohta todeksi ja johdetaan siitä ristiriita.')
]);
M('FI1', 3, [
  Q('Mitä "ei todellinen skotlantilainen" -virhepäätelmä tarkoittaa?', ['vastaesimerkki torjutaan muuttamalla määritelmää jälkikäteen', 'väite hylätään sen perusteella, mistä maasta sen esittäjä on kotoisin', 'kansallisuuteen perustuvaa yleistystä käytetään todisteena', 'keskustelija vaihtaa aihetta päästäkseen pois vaikeasta kysymyksestä'], 3, 'Esimerkiksi: "Yksikään suomalainen ei laita sokeria puuroon." – "Setäni laittaa." – "No, yksikään todellinen suomalainen ei laita."'),
  Q('Mitä jakamisen virhepäätelmä tarkoittaa?', ['kokonaisuuden ominaisuus oletetaan virheellisesti kuuluvan myös sen osille', 'osien ominaisuus oletetaan virheellisesti kuuluvan myös niistä koostuvalle kokonaisuudelle', 'argumentti jaetaan liian moneen osaan, jolloin sitä on vaikea seurata', 'kahden vaihtoehdon väliin jätetään keskitie huomiotta'], 3, 'Esimerkiksi: "Yliopisto on vanha, joten sen opiskelijat ovat vanhoja." Päinvastainen virhe on kokoamisen virhe.')
]);
M('FI1', 4, [
  Q('Mitä epifenomenalismi väittää mielestä?', ['mielentilat syntyvät aivoista, mutta eivät itse vaikuta mihinkään fyysiseen', 'mieli ja aivot ovat kaksi täysin erillistä substanssia, jotka vaikuttavat toisiinsa käpyrauhasessa', 'vain mieli on todellinen, ja aineellinen maailma on mielen tuotetta', 'mielentilat ovat käyttäytymistä eikä mitään muuta'], 3, 'Epifenomenalismin mukaan tietoisuus on kuin koneen tuottama ääni: sivutuote, jolla ei ole vaikutusta. Descartes ajatteli mielen ja ruumiin vaikuttavan toisiinsa.'),
  Q('Mihin John Locke perusti persoonan identiteetin ajan kuluessa?', ['tietoisuuden ja muistin jatkuvuuteen', 'ruumiin aineksen pysyvyyteen, vaikka solut uusiutuvat jatkuvasti elämän aikana', 'ihmisen nimeen ja sosiaaliseen asemaan', 'kuolemattomaan sieluun, jonka Jumala antaa syntymässä'], 2, 'Lockelle henkilö on sama, jos hän muistaa aiemmat kokemuksensa. Teoriaa on kritisoitu esimerkiksi unohtamisen vuoksi.')
]);
M('FI1', 5, [
  Q('Mitä ad hoc -selitys tarkoittaa?', ['jälkikäteen keksitty lisäoletus, jolla teoria pelastetaan kumoavalta havainnolta', 'selitys, joka on testattu huolellisesti useissa toisistaan riippumattomissa kokeissa', 'selitys, joka perustuu latinankielisiin lähteisiin', 'tilastollinen selitys, joka perustuu suureen otokseen'], 2, 'Ad hoc -selitysten jatkuva käyttö tekee teoriasta käytännössä falsifioitumattoman, mikä on pseudotieteen tunnusmerkki.'),
  Q('Mitä kaikukammio tarkoittaa tiedonhankinnassa?', ['ympäristöä, jossa kuulee lähinnä omia näkemyksiä vahvistavia ääniä', 'tilaa, jossa tieteelliset tulokset tarkastetaan kahteen kertaan ennen julkaisua', 'tutkimusmenetelmää, jossa haastateltavalta kysytään samaa asiaa toistuvasti', 'yhteisöä, jossa kaikki näkemykset saavat yhtä paljon tilaa'], 2, 'Kaikukammiossa vastakkaiset näkemykset jäävät kuulematta tai niitä ei pidetä luotettavina, mikä vahvistaa uskomuksia perusteista riippumatta.')
]);
M('FI1', 6, [
  Q('Mikä on aksiooma matematiikassa?', ['perusoletus, jota ei todisteta ja josta muut väitteet johdetaan', 'väite, joka on todistettu monimutkaisella laskulla ja tietokoneen avulla', 'havainto, joka on vahvistettu mittaamalla luonnossa', 'väite, joka on osoitettu epätodeksi vastaesimerkillä'], 2, 'Esimerkiksi Eukleideen geometria rakentuu muutamista aksioomista. Eri aksioomista voi syntyä erilaisia geometrioita.'),
  Q('Mikä on primaarilähde historiantutkimuksessa?', ['tutkittavana aikana syntynyt aineisto, kuten kirje tai pöytäkirja', 'myöhempi tutkimus, jossa tulkitaan aiemmin julkaistuja tutkimuksia ja niiden tuloksia', 'koulun historian oppikirja', 'tietosanakirjan artikkeli'], 2, 'Primaarilähteitäkin on arvioitava kriittisesti: kuka sen laati, milloin ja missä tarkoituksessa.')
]);
M('FI2', 1, [
  Q('Mitä J. L. Mackien virheteoria väittää moraalista?', ['moraaliväitteet pyrkivät olemaan tosia, mutta ovat kaikki epätosia, koska objektiivisia arvoja ei ole', 'moraaliväitteet ovat aina tosia, koska ne perustuvat yhteiskunnan yhteisiin sopimuksiin ja lakeihin', 'moraalissa tehdään virheitä vain silloin, kun ihminen ei tunne lakia', 'moraaliset virheet ovat aina seurausta huonosta kasvatuksesta'], 3, 'Mackie esitti myös oudouden argumentin: objektiiviset arvot olisivat metafyysisesti hyvin outoja olioita.'),
  Q('Mikä on Euthyfronin dilemma?', ['onko jokin hyvää, koska jumalat haluavat sitä, vai haluavatko jumalat sitä, koska se on hyvää', 'pitäisikö lupaus pitää, vaikka sen rikkominen tuottaisi enemmän hyvää kaikille', 'saako yhden uhrata viiden pelastamiseksi', 'onko ihminen luonnostaan hyvä vai paha'], 2, 'Platonin dialogista peräisin oleva kysymys haastaa moraalin perustamisen pelkkään jumalalliseen käskyyn.')
]);
M('FI2', 2, [
  Q('Mitä sääntöutilitarismi tarkoittaa?', ['teon oikeellisuus arvioidaan sen säännön mukaan, jonka noudattaminen tuottaisi parhaat seuraukset', 'jokaisen yksittäisen teon seuraukset lasketaan erikseen, eikä sääntöjä tarvita', 'sääntöjä on noudatettava aina seurauksista riippumatta, koska ne ovat velvollisuuksia', 'lait määräävät, mikä on moraalisesti oikein'], 3, 'Sääntöutilitarismi vastaa kritiikkiin, jonka mukaan tekoutilitarismi sallisi esimerkiksi viattoman rankaisemisen.'),
  Q('Mitä Jeremy Benthamin hedonistinen kalkyyli on?', ['menetelmä, jolla teon tuottamaa mielihyvää ja kärsimystä yritetään mitata ja laskea yhteen', 'Benthamin keksimä laskukone, jolla hän laski valtion verotulot ja menot', 'luettelo hyveistä, joita hyvä ihminen tavoittelee', 'periaate, jonka mukaan mielihyvää on aina vältettävä'], 3, 'Bentham huomioi esimerkiksi mielihyvän voimakkuuden, keston ja varmuuden.')
]);
M('FI2', 3, [
  Q('Miksi Epikuroksen mukaan kuolemaa ei tarvitse pelätä?', ['kun me olemme, kuolema ei ole, ja kun kuolema on, me emme ole', 'koska sielu jatkaa elämää kuoleman jälkeen ja pääsee onnelaan, jos on elänyt hyvin', 'koska kuolema on aina kivuton ja nopea', 'koska kuoleman jälkeen ihminen syntyy uudelleen'], 2, 'Epikuros oli materialisti: kuolemassa aistimukset lakkaavat, joten kuolema ei voi olla paha kuolleelle itselleen.'),
  Q('Mitä kyynikot, kuten Diogenes Sinopelainen, korostivat?', ['luonnonmukaista ja vaatimatonta elämää ilman yhteiskunnan sovinnaisuuksia', 'vaurauden ja vallan tavoittelua, koska ne ovat onnellisuuden edellytyksiä yhteiskunnassa', 'tieteellisen tutkimuksen merkitystä hyvän elämän perustana', 'uskonnollisten rituaalien tarkkaa noudattamista'], 2, 'Diogeneen kerrotaan asuneen tynnyrissä ja pilkanneen ihmisten tapoja. Nykyinen sana "kyynisyys" tarkoittaa eri asiaa.')
]);
M('FI2', 4, [
  Q('Mitä Carol Gilligan kritisoi Kohlbergin moraalikehityksen teoriassa?', ['teoria korosti oikeudenmukaisuutta ja sivuutti huolenpidon ja suhteiden näkökulman', 'teoria perustui pelkästään eläinkokeisiin eikä sitä ollut testattu ihmisillä', 'teoria väitti, että lapset ovat moraalisesti aikuisia kehittyneempiä', 'teoria ei ottanut lainkaan huomioon ikää'], 3, 'Gilliganin kritiikki vaikutti hoivan etiikan syntyyn. Kohlbergin alkuperäinen aineisto koostui pojista.'),
  Q('Miten tekoutilitaristi arvioi ns. valkoisen valheen, jolla säästetään ystävän mieltä?', ['se voi olla oikein, jos sen seuraukset ovat paremmat kuin totuuden kertomisen', 'se on aina väärin, koska valehtelu rikkoo ehdotonta velvollisuutta kertoa totuus', 'se on oikein vain, jos valehtelija itse hyötyy siitä', 'utilitarismi ei ota kantaa valehteluun lainkaan'], 2, 'Utilitarismissa ratkaisevat seuraukset kaikille osapuolille. Kantin velvollisuusetiikka sen sijaan kieltää valehtelun.')
]);
M('FI2', 5, [
  Q('Millä perusteella Tom Regan puolusti eläinten oikeuksia?', ['monet eläimet ovat "elämänsä subjekteja", joilla on itseisarvo', 'eläimet ovat ihmisen omaisuutta, jota ei saa vahingoittaa, koska se loukkaa omistajaa', 'eläimet tuottavat hyötyä ihmisille, joten niitä kannattaa suojella', 'eläimillä on oikeuksia vain, jos ne kuuluvat uhanalaisiin lajeihin'], 3, 'Toisin kuin utilitaristi Singer, Regan puolusti oikeusetiikkaa: eläimiä ei saa kohdella pelkkinä välineinä, vaikka seuraukset olisivat hyvät.'),
  Q('Mitä Hans Jonasin vastuun etiikka korostaa?', ['teknologian aikakaudella vastuumme ulottuu kauas tulevaisuuteen ja tuleviin sukupolviin', 'jokainen on vastuussa vain omista lähimmäisistään ja perheestään, ei vieraista', 'vastuu kuuluu yksinomaan valtioille eikä yksilöille', 'tekniikan kehitystä ei tule rajoittaa millään tavalla'], 3, 'Jonas muotoili imperatiivin: toimi niin, että tekojesi vaikutukset sopivat yhteen aidon ihmiselämän jatkumisen kanssa maapallolla.')
]);
M('FI2', 6, [
  Q('Mitä ihmisoikeuksien "sukupolvilla" tarkoitetaan?', ['jakoa kansalais- ja poliittisiin, taloudellisiin ja sosiaalisiin sekä kollektiivisiin oikeuksiin', 'sitä, että ihmisoikeudet koskevat vain tiettyinä vuosina syntyneitä ihmisiä', 'vanhempien oikeutta päättää lastensa oikeuksista täysi-ikäisyyteen asti', 'ihmisoikeussopimusten uusimista 25 vuoden välein'], 3, 'Ensimmäisen sukupolven oikeuksia ovat esim. sananvapaus, toisen oikeus koulutukseen ja kolmannen oikeus terveelliseen ympäristöön.'),
  Q('Miksi yksityisyyden suojaa pidetään ihmisoikeutena?', ['se suojaa ihmisen autonomiaa ja vapautta valvonnalta ja mielivallalta', 'se takaa, ettei kenenkään tarvitse koskaan maksaa veroja tai ilmoittaa tulojaan', 'se kieltää kaikkien henkilötietojen keräämisen viranomaisten toimesta', 'se on ihmisoikeus vain diktatuureissa'], 2, 'Yksityisyyden suoja on kirjattu esimerkiksi Euroopan ihmisoikeussopimuksen 8. artiklaan. Sitä voidaan rajoittaa laissa säädetyin perustein.')
]);
M('FI3', 1, [
  Q('Mitä Antonio Gramscin hegemonian käsite tarkoittaa?', ['hallitsevan ryhmän valtaa, joka perustuu ajattelutapojen muokkaamiseen ja suostumukseen', 'valtiota, jolla on suurin armeija ja jonka sotilaallinen voima pakottaa muut tottelemaan', 'demokraattista vallanjakoa eduskunnan, hallituksen ja tuomioistuinten kesken', 'kirkon valtaa keskiajan Euroopassa'], 3, 'Hegemonia toimii kulttuurin ja arkijärjen kautta, jolloin vallitseva järjestys alkaa näyttää luonnolliselta.'),
  Q('Miksi Hobbes nimesi pääteoksensa Leviathaniksi?', ['vahva valtio on kuin suuri hirviö, jonka valta ylittää yksittäisten ihmisten voiman', 'hän halusi korostaa, että valtio on heikko ja sen pitäisi hävitä', 'teos kertoo Raamatun merihirviön metsästyksestä', 'hän halusi vertailla eri maiden laivastoja'], 2, 'Leviathan on Raamatun merihirviö. Teoksen kansikuvassa hallitsijan ruumis koostuu kansalaisista.')
]);
M('FI3', 2, [
  Q('Mitä Thalerin ja Sunsteinin libertaristinen paternalismi tarkoittaa?', ['valintoja ohjataan tönäisyillä, mutta vapaus valita toisin säilyy', 'valtio määrää pakolla kaikki kansalaisten valinnat heidän parhaakseen', 'valtio ei saa vaikuttaa kansalaisten valintoihin millään tavalla', 'vanhempien oikeutta päättää täysi-ikäisten lastensa asioista'], 3, 'Esimerkiksi terveellisen ruoan asettaminen ruokalassa ensimmäiseksi on tönäisy. Kriitikoiden mukaan tönäisyt voivat olla manipulointia.'),
  Q('Mitä Karl Popperin suvaitsevaisuuden paradoksi tarkoittaa?', ['rajaton suvaitsevaisuus suvaitsemattomia kohtaan voi johtaa suvaitsevaisuuden katoamiseen', 'suvaitsevaisuus on mahdotonta, koska kukaan ihminen ei voi hyväksyä kaikkia mielipiteitä täysin', 'suvaitsevaiset ihmiset ovat aina suvaitsemattomia toisia suvaitsevaisia kohtaan', 'suvaitsevaisuus on tieteellinen teoria, jota ei voi falsifioida'], 3, 'Popper esitti ajatuksen teoksessa Avoin yhteiskunta ja sen viholliset (1945).')
]);
M('FI3', 3, [
  Q('Mitä riittävyysajattelu (sufficientarianismi) korostaa oikeudenmukaisuudessa?', ['tärkeintä on, että jokaisella on riittävästi, ei tasainen jako', 'kaikilla pitää olla täsmälleen yhtä paljon tuloja ja omaisuutta elämänsä aikana', 'jokainen saa pitää kaiken, minkä on omistanut oikeudenmukaisesti', 'resurssit tulee jakaa niille, jotka ovat ansainneet ne eniten'], 3, 'Riittävyysajattelun mukaan eriarvoisuus on ongelma lähinnä silloin, kun jotkut jäävät riittävän tason alle.'),
  Q('Mitä prioritarismi tarkoittaa oikeudenmukaisuusteoriana?', ['hyvinvoinnin lisäys on sitä arvokkaampaa, mitä huonommassa asemassa ihminen on', 'ensimmäisenä jonoon tullut saa aina palvelut ensimmäisenä, jos resursseja on rajallisesti', 'yhteiskunnan tärkein tehtävä on talouskasvun maksimointi', 'oikeudenmukaisuudessa tärkeintä on lopputulosten täydellinen tasa-arvo'], 3, 'Prioritarismi eroaa tasa-arvoajattelusta: se ei pidä eroja itsessään pahana vaan painottaa heikoimpien auttamista.')
]);
M('FI3', 4, [
  Q('Mitä epistokratia tarkoittaa?', ['hallintoa, jossa poliittinen valta jaetaan tietämyksen perusteella', 'hallintoa, jossa kaikilla kansalaisilla on yhtä paljon valtaa iästä ja koulutuksesta riippumatta', 'kirkon johtamaa valtiota', 'hallintoa, jossa päätökset tehdään arpomalla'], 3, 'Epistokratiaa on puolustettu päätösten laadulla, mutta sitä kritisoidaan poliittisen tasa-arvon loukkaamisesta.'),
  Q('Mikä on kansalaisraati?', ['satunnaisesti valittu kansalaisryhmä, joka perehtyy asiaan ja antaa suosituksen', 'kunnanvaltuuston nimittämä virkamiesryhmä, joka valmistelee kaikki kunnan päätökset', 'oikeusistuin, jossa tuomarit ovat maallikoita', 'puolue, joka edustaa kaikkia kansalaisia'], 2, 'Kansalaisraadit ovat deliberatiivisen demokratian käytäntö. Suomessakin on järjestetty esimerkiksi kansalaisraateja ilmastopolitiikasta.')
]);
M('FI3', 5, [
  Q('Kuka kirjoitti teoksen Utopia (1516), joka antoi nimen koko käsitteelle?', ['Thomas More', 'Thomas Hobbes', 'Karl Marx', 'Jean-Jacques Rousseau'], 1, 'Sana utopia tarkoittaa kreikaksi "ei-paikkaa". Moren teos kuvaa kuvitteellista saarivaltiota.'),
  Q('Mitä fasismi korostaa poliittisena ideologiana?', ['kansakunnan yhtenäisyyttä, autoritaarista johtajaa ja yksilön alistamista valtiolle', 'yksilön vapautta ja valtion vallan rajoittamista mahdollisimman vähäiseksi', 'yhteisomistusta ja luokkien välisen eron poistamista', 'kansainvälistä yhteistyötä ja kansallisvaltioiden rajojen poistamista'], 3, 'Fasismi syntyi Italiassa 1920-luvulla Mussolinin johdolla. Se torjui sekä liberalismin että sosialismin.')
]);
M('FI3', 6, [
  Q('Mitä teknologinen determinismi väittää?', ['teknologian kehitys määrää pitkälti yhteiskunnan ja kulttuurin muutoksen', 'ihmiset päättävät täysin vapaasti, miten teknologiaa käytetään, eikä se vaikuta heihin', 'teknologia ei ole koskaan muuttanut yhteiskuntaa', 'teknologia on aina neutraali työkalu'], 2, 'Vastakkainen näkemys korostaa, että yhteiskunta ja sen valinnat muokkaavat teknologiaa.'),
  Q('Mitä Ulrich Beckin riskiyhteiskunta tarkoittaa?', ['modernin teknologian tuottamat riskit, kuten ympäristöuhat, ovat keskeinen yhteiskunnallinen kysymys', 'yhteiskuntaa, jossa uhkapelaaminen on yleisin harrastus ja valtion tärkein tulonlähde', 'yhteiskuntaa, jossa kaikki riskit on poistettu tieteen avulla', 'yhteiskuntaa, jossa vakuutusyhtiöt päättävät politiikasta'], 3, 'Beck kirjoitti teoksensa 1986, samana vuonna kuin Tšernobylin ydinonnettomuus tapahtui.')
]);
M('FI4', 1, [
  Q('Mitä Wittgensteinin perheyhtäläisyyden käsite tarkoittaa?', ['saman sanan käytöillä voi olla limittäisiä yhtäläisyyksiä ilman yhtä yhteistä piirrettä', 'samaan perheeseen kuuluvat ihmiset käyttävät kieltä samalla tavalla ja ymmärtävät toisiaan', 'jokaisella käsitteellä on täsmällinen määritelmä, joka kattaa kaikki tapaukset', 'kielet kuuluvat kieliperheisiin yhteisen alkuperänsä vuoksi'], 3, 'Wittgensteinin esimerkki on "peli": peleillä ei ole yhtä yhteistä piirrettä, mutta ne muistuttavat toisiaan eri tavoin.'),
  Q('Mitä indeksikaaliset ilmaukset, kuten "minä", "tässä" ja "nyt", ovat?', ['ilmauksia, joiden viittauskohde riippuu puhetilanteesta', 'sanoja, joilla on aina sama merkitys ja viittauskohde puhetilanteesta riippumatta', 'kirjan hakemistoon merkittyjä hakusanoja', 'sanoja, joilla ei ole lainkaan merkitystä'], 2, 'Lause "minä olen nälkäinen" voi olla tosi yhden ja epätosi toisen puhujan sanomana.')
]);
M('FI4', 2, [
  Q('Mitä kasaparadoksi (sorites) koskee?', ['epämääräisiä käsitteitä, kuten "kasa", joiden rajaa ei voi vetää tarkasti', 'lausetta, joka sanoo itsestään olevansa epätosi ja on siksi sekä tosi että epätosi', 'kysymystä siitä, kumpi oli ensin, muna vai kana', 'joukko-oppia, jossa joukko sisältää itsensä'], 3, 'Yhden jyvän poistaminen kasasta ei tee siitä ei-kasaa, mutta toistamalla tätä päädytään yhteen jyvään. Paradoksi haastaa kaksiarvoisuuden periaatteen.'),
  Q('Miten Charles S. Peirce luonnehti totuutta?', ['näkemyksenä, johon tutkijat lopulta päätyisivät, kun tutkimusta jatketaan riittävän pitkään', 'väitteenä, joka tuntuu yksilöstä itsestään oikealta juuri tällä hetkellä', 'väitteenä, jonka enemmistö hyväksyy kansanäänestyksessä', 'käsitteenä, jota ei voi määritellä lainkaan'], 3, 'Peirce oli pragmatismin perustaja. Hänen käsityksensä yhdistää totuuden tieteelliseen tutkimukseen.')
]);
M('FI4', 3, [
  Q('Mitä nominalismi väittää universaaleista, kuten "punaisuudesta"?', ['on olemassa vain yksittäisiä punaisia olioita, ja yleiskäsitteet ovat nimiä', 'punaisuus on olemassa itsenäisenä ideana ideamaailmassa, josta yksittäiset oliot osallistuvat', 'punaisuus on olemassa vain värisokeiden ihmisten mielessä', 'kaikki värit ovat todellisuudessa samaa väriä'], 3, 'Universaalikiista kävi kuumana keskiajalla. Platonilainen realismi pitää universaaleja todellisina.'),
  Q('Mitä fenomenologia tutkii?', ['kokemusta ja sitä, miten asiat ilmenevät tietoisuudelle', 'luonnonilmiöitä, kuten salamoita ja revontulia, fysiikan menetelmin', 'kielen kieliopillisia rakenteita ja sanojen alkuperää', 'aivojen sähköistä toimintaa kuvantamalla'], 2, 'Fenomenologian perustaja oli Edmund Husserl. Myöhemmin sitä kehittivät esimerkiksi Heidegger ja Merleau-Ponty.')
]);
M('FI4', 4, [
  Q('Mitä Miranda Frickerin käsite episteeminen epäoikeudenmukaisuus tarkoittaa?', ['ihmisen sanomaa ei uskota hänen ryhmäänsä kohdistuvien ennakkoluulojen vuoksi', 'ihminen saa huonomman arvosanan kokeessa kuin muut, vaikka hänen vastauksensa ovat samat', 'tiedon jakaminen on epätasaista eri maiden välillä internetin vuoksi', 'tutkija julkaisee toisen tutkimustuloksia omanaan'], 3, 'Fricker erottaa todistukseen liittyvän epäoikeudenmukaisuuden ja tulkinnallisen epäoikeudenmukaisuuden, jossa kokemukselle puuttuvat käsitteet.'),
  Q('Mitä Agrippan (tai Münchhausenin) trilemma väittää perustelemisesta?', ['perusteluketju päättyy joko loputtomaan regressioon, kehään tai perustelemattomaan oletukseen', 'jokainen väite voidaan perustella täydellisesti, kun tutkija käyttää riittävästi aikaa', 'tieto syntyy aina kolmen ihmisen yhteisestä sopimuksesta', 'vain matemaattiset väitteet ovat perusteltavissa'], 3, 'Fundationalismi valitsee perustavat uskomukset, koherentismi hyväksyy eräänlaisen kehän.')
]);
M('FI4', 5, [
  Q('Mitä Imre Lakatos tarkoitti tutkimusohjelmalla?', ['teorioiden kokonaisuutta, jossa on suojattu ydin ja muutettavia apuoletuksia', 'yliopiston opetussuunnitelmaa, jonka kaikki tieteenalan opiskelijat suorittavat', 'yksittäistä koetta, jolla teoria kumotaan lopullisesti', 'valtion tutkimusrahoituksen hakemusta'], 3, 'Lakatos yhdisti Popperin ja Kuhnin ajatuksia. Tutkimusohjelma on edistyvä, jos se tuottaa uusia ennusteita.'),
  Q('Mitkä normit Robert Merton esitti tieteen eetokseksi?', ['universalismin, yhteisomistuksen, pyyteettömyyden ja järjestelmällisen epäilyn', 'kilpailun, salassapidon, kaupallisuuden ja nopean julkaisemisen', 'auktoriteetin kunnioittamisen ja perinteiden säilyttämisen', 'kansallisuuden, uskonnon ja poliittisen sitoutumisen'], 3, 'Universalismin mukaan väitteitä arvioidaan tutkijan taustasta riippumatta. Yhteisomistus tarkoittaa tulosten avointa jakamista.')
]);
M('FI4', 6, [
  Q('Mitä Carl Hempelin peittävän lain malli väittää tieteellisestä selityksestä?', ['ilmiö selitetään johtamalla se yleisistä laeista ja lähtöehdoista', 'ilmiö selitetään kertomalla, mitä tarkoitusta varten se on olemassa ja mitä se tavoittelee', 'ilmiö selitetään eläytymällä toimijan kokemukseen', 'ilmiötä ei voi selittää, vaan sen voi vain kuvailla'], 3, 'Mallia kutsutaan myös deduktiivis-nomologiseksi. Sen mukaan selittäminen ja ennustaminen ovat rakenteeltaan samanlaisia.'),
  Q('Mitä metodologinen individualismi tarkoittaa yhteiskuntatieteissä?', ['yhteiskunnalliset ilmiöt selitetään yksilöiden toiminnan ja valintojen kautta', 'yhteiskuntaa tutkitaan aina yhden yksilön elämäkertana ilman muita aineistoja', 'yksilöt ovat täysin yhteiskunnan rakenteiden määräämiä', 'tutkija saa käyttää vain omaa itseään tutkimusaineistona'], 3, 'Vastakkainen näkemys on metodologinen holismi, jonka mukaan rakenteilla on omia, yksilöihin palautumattomia vaikutuksia.')
]);
M('FI5', 1, [
  Q('"Jos olet suomalainen, olet eurooppalainen. Et ole suomalainen. Siis et ole eurooppalainen." Mikä päättelyvirhe on kyseessä?', ['etujäsenen kieltäminen', 'seurauksen vahvistaminen eli syyn päätteleminen seurauksesta', 'kehäpäätelmä', 'olkiukko'], 2, 'Ruotsalainen ei ole suomalainen mutta on silti eurooppalainen. Pätevä muoto olisi modus tollens: ei eurooppalainen, siis ei suomalainen.'),
  Q('"Kukaan ei ole todistanut, ettei aaveita ole, joten niitä on." Mikä virhepäätelmä on kyseessä?', ['vetoaminen tietämättömyyteen', 'vetoaminen auktoriteettiin, koska todistamisesta vastaavat tutkijat', 'hätäinen yleistys', 'kalteva pinta'], 2, 'Todistuksen puute ei ole todiste. Todistustaakka on sillä, joka esittää olemassaoloväitteen.')
]);
M('FI5', 2, [
  Q('Minkä etiikan teorian mukainen on periaate "teko on oikein, jos hyveellinen ihminen toimisi samoin"?', ['hyve-etiikan', 'utilitarismin, joka arvioi tekoja niiden tuottaman hyödyn ja onnellisuuden perusteella', 'kantilaisen velvollisuusetiikan', 'egoismin'], 2, 'Hyve-etiikka kysyy, millainen ihminen minun tulisi olla, eikä tarjoa valmista sääntöä jokaiseen tilanteeseen.'),
  Q('Mitä moraalinen partikularismi (Jonathan Dancy) väittää?', ['moraalisesti merkittävien piirteiden painoarvo riippuu tilanteesta, eikä yleisiä periaatteita tarvita', 'moraalisäännöt pätevät täsmälleen samalla tavalla kaikissa tilanteissa ja kaikissa kulttuureissa', 'vain oman ryhmän jäsenillä on moraalista arvoa', 'moraali perustuu yksinomaan uskonnon käskyihin'], 3, 'Esimerkiksi se, että teko tuottaa mielihyvää, puoltaa yleensä tekoa, mutta ei silloin, jos mielihyvä syntyy toisen kärsimyksestä.')
]);
M('FI5', 3, [
  Q('Mitä Hannah Arendt tarkoitti "pahan banaaliudella"?', ['suuria rikoksia voivat toteuttaa tavalliset, ajattelemattomasti tottelevat ihmiset', 'pahuus on aina helposti tunnistettavaa ja liittyy poikkeuksellisen julmiin ihmisiin', 'paha on pelkkä käsite, jota ei todellisuudessa ole olemassa', 'pahat teot ovat merkityksettömiä, jos niistä ei rangaista'], 3, 'Arendt seurasi natsiviranomainen Adolf Eichmannin oikeudenkäyntiä Jerusalemissa vuonna 1961.'),
  Q('Mitä Michel Foucault tarkoitti biovallalla?', ['valtaa, joka kohdistuu väestön elämään, kuten terveyteen, syntyvyyteen ja elinikään', 'biologien ja lääkäreiden muodostamaa poliittista puoluetta, joka pyrkii hallitukseen', 'eläinten valtaa toisiinsa luonnossa', 'valtaa, joka perustuu pelkkään fyysiseen väkivaltaan ja kuolemanrangaistukseen'], 3, 'Foucault\'n mukaan moderni valta ei ainoastaan kiellä ja rankaise, vaan myös hallinnoi ja edistää väestön elämää.')
]);

/* ---------- Uskonto ---------- */
M('UE1', 1, [
  Q('Mitä henoteismi tarkoittaa?', ['yhden jumalan palvomista kiistämättä muiden jumalien olemassaoloa', 'uskoa siihen, että jumala on kaikkialla luonnossa ja luonto on itse jumala', 'käsitystä, ettei jumalan olemassaolosta voi tietää mitään', 'monen jumalan palvomista samanarvoisina'], 3, 'Esimerkiksi varhaisessa israelilaisessa uskonnossa on nähty henoteistisia piirteitä ennen tiukkaa monoteismia.')
]);
M('UE1', 2, [
  Q('Mikä on kannattajamäärältään maailman kolmanneksi suurin uskonto?', ['hindulaisuus', 'buddhalaisuus, jota harjoitetaan erityisesti Itä- ja Kaakkois-Aasiassa', 'juutalaisuus', 'sikhiläisyys'], 2, 'Kristinuskon ja islamin jälkeen suurin on hindulaisuus, jolla on noin miljardi kannattajaa. Uskonnottomat ovat kuitenkin hindulaisia suurempi ryhmä.')
]);
M('UE1', 3, [
  Q('Mikä on Ismaelin asema islamilaisessa perinteessä?', ['Abrahamin poika, joka rakensi isänsä kanssa Kaaban ja jota pidetään arabien esi-isänä', 'Mooseksen veli, joka johti israelilaiset Egyptistä Luvattuun maahan erämaavaelluksen jälkeen', 'profeetta Muhammadin ensimmäinen seuraaja Mekassa', 'Jeesuksen opetuslapsi, joka kirjoitti yhden evankeliumeista'], 3, 'Juutalaisessa ja kristillisessä perinteessä lupauksen linja kulkee Iisakin kautta, islamissa korostuu Ismael.')
]);
M('UE1', 4, [
  Q('Mitkä ovat heprealaisen Raamatun eli Tanakin kolme osaa?', ['Toora, Profeetat ja Kirjoitukset', 'Toora, Talmud ja Mišna, jotka yhdessä muodostavat juutalaisen lain', 'evankeliumit, kirjeet ja Ilmestyskirja', 'Koraani, hadithit ja sunna'], 2, 'Nimi Tanak muodostuu osien hepreankielisten nimien alkukirjaimista: Toora, Neviim ja Ketuvim.')
]);
M('UE1', 5, [
  Q('Mitä juutalainen lehtimajanjuhla sukkot muistelee?', ['israelilaisten erämaavaellusta Egyptistä lähdön jälkeen', 'Jerusalemin temppelin uudelleenvihkimistä ja ihmeellistä öljyä, joka riitti kahdeksaksi päiväksi', 'Tooran antamista Siinainvuorella', 'juutalaisten pelastumista Persiassa kuningatar Esterin aikana'], 2, 'Juhlan aikana asutaan tai ateroidaan lehtimajoissa. Temppelin vihkimistä muistelee hanukka ja Esteriä purim.')
]);
M('UE1', 6, [
  Q('Mitä id al-adha eli uhrijuhla muistelee?', ['Abrahamin valmiutta uhrata poikansa Jumalan käskystä', 'ramadanin paastokuukauden päättymistä ja Koraanin ilmoituksen alkamista', 'profeetta Muhammadin syntymää Mekassa', 'Muhammadin muuttoa Mekasta Medinaan'], 2, 'Uhrijuhlaa vietetään pyhiinvaelluksen aikaan. Ramadanin päättymistä juhlitaan id al-fitrinä.')
]);
M('UE2', 1, [
  Q('Missä kirkolliskokouksessa vuonna 451 määriteltiin, että Kristuksella on kaksi luontoa, jumalallinen ja inhimillinen?', ['Khalkedonin kirkolliskokouksessa', 'Nikean kirkolliskokouksessa, jossa laadittiin myös uskontunnustuksen ensimmäinen versio', 'Trenton kirkolliskokouksessa', 'Toisessa Vatikaanin kirkolliskokouksessa'], 3, 'Määritelmää eivät hyväksyneet esimerkiksi koptilainen ja armenialainen kirkko, joita kutsutaan orientaalisiksi ortodoksisiksi kirkoiksi.')
]);
M('UE2', 2, [
  Q('Mikä on rukousnauha eli rosario katolisessa hurskaudessa?', ['helminauha, jonka avulla toistetaan rukouksia ja mietiskellään Jeesuksen ja Marian elämää', 'pappien pukuun kuuluva nauha, joka kertoo papin arvoasteen kirkon hierarkiassa', 'paavin siunaama kaulakoru, jota saa käyttää vain piispa', 'luettelo pyhimyksistä, jotka paavi on julistanut autuaiksi'], 3, 'Myös muissa uskonnoissa käytetään rukousnauhoja, esimerkiksi islamissa ja buddhalaisuudessa.'),
  Q('Miten katolinen kirkko muutti vuonna 2018 opetustaan kuolemanrangaistuksesta?', ['katekismukseen kirjattiin, ettei kuolemanrangaistus ole hyväksyttävä', 'kirkko alkoi hyväksyä kuolemanrangaistuksen kaikissa vakavissa rikoksissa ilman rajoituksia', 'kirkko jätti kysymyksen kokonaan jäsentensä omantunnon varaan', 'kirkko hyväksyi kuolemanrangaistuksen vain sota-aikana'], 3, 'Muutoksen teki paavi Franciscus. Perusteluna on ihmisarvon loukkaamattomuus.')
]);
M('UE2', 3, [
  Q('Mitä praasniekka tarkoittaa ortodoksisessa perinteessä?', ['kirkon tai tsasounan nimikkopyhän juhlaa, jota vietetään usein kyläjuhlana', 'ortodoksisen papin vihkimistä virkaansa piispan johdolla tuomiokirkossa', 'pääsiäistä edeltävää seitsemän viikon paastoa', 'luostarin munkkien päivittäistä rukoushetkeä'], 3, 'Praasniekat ovat tärkeä osa karjalaista ortodoksista perinnettä.')
]);
M('UE2', 4, [
  Q('Mitä Wormsin valtiopäivillä vuonna 1521 tapahtui?', ['Luther kieltäytyi perumasta oppejaan ja julistettiin valtakunnankiroukseen', 'Luther julkaisi 95 teesiään ja naulasi ne kirkon oveen Wittenbergissä', 'katolinen ja luterilainen kirkko sopivat erimielisyytensä', 'Raamattu käännettiin ensimmäistä kertaa saksaksi'], 2, 'Teesit julkaistiin jo 1517. Wormsin jälkeen Luther piiloutui Wartburgin linnaan, jossa hän käänsi Uuden testamentin saksaksi.')
]);
M('UE2', 5, [
  Q('Mikä on kveekarien eli Ystävien uskonnollisen seuran erityispiirre?', ['hiljaiset kokoukset ilman pappeja ja vahva pasifismi', 'tarkka liturgia, jossa pappi johtaa jumalanpalvelusta latinaksi alttarin edessä', 'usko siihen, että maailmanloppu tapahtuu tiettynä päivänä', 'monijumalainen jumalakäsitys'], 2, 'Kveekarien mukaan jokaisessa ihmisessä on "sisäinen valo". He ovat tunnettuja rauhan- ja avustustyöstä.')
]);
M('UE2', 6, [
  Q('Mikä on Suomen Lähetysseura?', ['kristillinen järjestö, joka tekee lähetys- ja kehitysyhteistyötä eri maissa', 'Suomen ulkoministeriön alainen virasto, joka myöntää diplomaattipasseja ja viisumeita', 'postin vanha nimi ennen nykyistä yhtiötä', 'uskonnoton humanistinen järjestö'], 2, 'Suomen Lähetysseura perustettiin 1859. Se on toiminut esimerkiksi Namibiassa, josta on tullut luterilainen maa.')
]);
M('UE3', 1, [
  Q('Mitä Upanišadit ovat?', ['vedojen loppuosan filosofisia tekstejä, joissa pohditaan atmanin ja brahmanin suhdetta', 'hindulaisuuden suosituimpia eeposkertomuksia, joissa Rama taistelee demonikuningasta vastaan', 'hindulaisten temppelien rakennusohjeita', 'buddhalaisten munkkien sääntökokoelma'], 3, 'Upanišadien keskeinen ajatus on, että yksilön sielu (atman) on pohjimmiltaan yhtä maailmansielun (brahman) kanssa.')
]);
M('UE3', 2, [
  Q('Mitä sikhit juhlivat vaisakhi-juhlassa?', ['uutta vuotta ja khalsan perustamista vuonna 1699', 'Guru Nanakin syntymää ja hänen ensimmäistä saarnaansa Pohjois-Intian Punjabissa', 'Kultaisen temppelin rakentamisen valmistumista', 'valojen juhlaa, jossa sytytetään öljylamppuja'], 2, 'Guru Gobind Singh perusti khalsan, sikhien vihittyjen yhteisön, vaisakhina 1699.')
]);
M('UE3', 3, [
  Q('Mikä on Lumbini?', ['Buddhan syntymäpaikka nykyisessä Nepalissa', 'paikka, jossa Buddha saavutti valaistumisen istuessaan bodhipuun alla', 'Tiibetin pääkaupunki ja Dalai-laman palatsin sijaintipaikka', 'Sri Lankan pyhä vuori'], 2, 'Valaistumisen paikka on Bodhgaya Intiassa. Lumbini on tärkeä pyhiinvaelluskohde.')
]);
M('UE3', 4, [
  Q('Kuka oli Zhuangzi?', ['taolainen ajattelija, joka tunnetaan esimerkiksi perhosunesta', 'kungfutselainen oppinut, joka laati keisarillisen Kiinan virkamieskokeiden säännöt', 'buddhalainen munkki, joka toi zenin Japaniin', 'Kiinan ensimmäinen keisari'], 2, 'Zhuangzi näki unta olevansa perhonen ja pohti herättyään, oliko hän ihminen vai perhonen, joka näkee unta olevansa ihminen.')
]);
M('UE3', 5, [
  Q('Miksi Yasukunin pyhäkkö Tokiossa on kiistanalainen?', ['siellä kunnioitetaan sotavainajia, joiden joukossa on tuomittuja sotarikollisia', 'se on rakennettu buddhalaisen temppelin raunioille, mikä loukkaa buddhalaisia ja heidän pyhiä paikkojaan', 'sinne ei päästetä lainkaan japanilaisia vierailijoita', 'se on Japanin ainoa kristillinen pyhäkkö'], 3, 'Japanin johtajien vierailut pyhäkössä ovat herättäneet vastustusta erityisesti Kiinassa ja Etelä-Koreassa.')
]);
M('UE3', 6, [
  Q('Mikä on rastafari-liike?', ['1930-luvulla Jamaikalla syntynyt liike, joka kunnioittaa Etiopian keisaria Haile Selassieta', 'Intiasta lähtöisin oleva meditaatioliike, joka levisi länsimaihin 1960-luvulla hippien mukana', 'Japanissa syntynyt uusi uskonto', 'Pohjois-Amerikan alkuperäiskansojen perinteinen uskonto'], 3, 'Rastafari yhdistää raamatullisia aiheita ja afrikkalaista identiteettiä. Reggaemusiikki, kuten Bob Marley, toi sen tunnetuksi.')
]);
M('UE4', 1, [
  Q('Mitä tarkoittaa ilmiö "uskominen kuulumatta" (believing without belonging)?', ['ihminen uskoo, vaikka ei kuulu uskonnolliseen yhteisöön tai osallistu sen toimintaan', 'ihminen kuuluu kirkkoon mutta ei usko sen oppeihin, kuten monet suomalaiset', 'ihminen kuuluu samanaikaisesti useaan kirkkoon', 'ihminen uskoo vain siihen, minkä voi tieteellisesti todistaa'], 3, 'Käsite on Grace Davien. Suomessa tyypillisempää on päinvastainen ilmiö, kuuluminen uskomatta.')
]);
M('UE4', 2, [
  Q('Mikä viranomainen pitää Suomessa rekisteriä uskonnollisista yhdyskunnista?', ['Patentti- ja rekisterihallitus', 'Suomen evankelis-luterilaisen kirkon kirkkohallitus, joka valvoo kaikkia yhdyskuntia', 'Opetushallitus', 'eduskunnan perustuslakivaliokunta'], 2, 'Rekisteröityminen on vapaaehtoista. Rekisteröidyllä yhdyskunnalla on esimerkiksi mahdollisuus hakea vihkioikeutta.')
]);
M('UE4', 3, [
  Q('Mitä sairaalasielunhoito on?', ['seurakunnan työntekijöiden tarjoamaa keskusteluapua sairaaloissa vakaumuksesta riippumatta', 'lääkehoitoa, jonka määrää aina papin koulutuksen saanut lääkäri', 'sairaalan potilaille järjestettyä pakollista uskonnonopetusta', 'sairaalakappelin rakentamista ja kunnossapitoa'], 2, 'Sairaalapapit kohtaavat potilaita ja omaisia esimerkiksi vakavan sairauden ja kuoleman keskellä.')
]);
M('UE4', 4, [
  Q('Mitä syntyloitsut olivat muinaissuomalaisessa perinteessä?', ['loitsuja, joissa kerrottiin esimerkiksi taudin tai raudan alkuperä sen hallitsemiseksi', 'lasten syntymäpäivänä laulettuja iloisia lauluja, joilla toivotettiin onnea ja terveyttä', 'loitsuja, joilla toivottiin sadetta kylvöaikana', 'kristillisiä rukouksia, jotka käännettiin suomeksi'], 3, 'Tietäjä uskoi saavansa vallan asiaan tuntemalla sen synnyn, esimerkiksi raudan synnyn tai käärmeen synnyn.')
]);
M('UE4', 5, [
  Q('Mikä on evankelinen liike?', ['1800-luvulla F. G. Hedbergin johdolla syntynyt herätysliike, joka korostaa armoa ja kastetta', 'Paavo Ruotsalaisen johtama herätysliike, jota kutsutaan myös körttiläisyydeksi', 'Lars Levi Laestadiuksen perustama herätysliike Lapissa', 'Yhdysvalloista Suomeen levinnyt helluntailainen liike'], 3, 'Evankelisuuden perustana on Lutherin oppi armosta. Herännäisyyden johtaja oli Ruotsalainen ja lestadiolaisuuden Laestadius.')
]);
M('UE4', 6, [
  Q('Mikä on Pro-Seremoniat?', ['järjestö, joka järjestää uskonnottomia juhlia, kuten nimiäisiä ja hautajaisia', 'evankelis-luterilaisen kirkon pappien ammattiliitto, joka neuvottelee palkoista', 'valtion virasto, joka vahvistaa avioliitot', 'ortodoksisen kirkon juhlakalenteri'], 2, 'Uskonnottomat juhlat ovat yleistyneet Suomessa. Esimerkiksi rippikoulun vaihtoehto on Prometheus-leiri.')
]);
M('UE5', 1, [
  Q('Mikä on arabeski islamilaisessa taiteessa?', ['kasviaiheista ja toistuvista kuvioista muodostuva koriste', 'Mekan Kaaban ympärillä kiertävä pyhiinvaeltajien kulkue, jota kuvataan maalauksissa', 'profeetan muotokuva, jota käytetään moskeijoissa', 'arabiankielinen runomitta'], 2, 'Arabeskit, geometriset kuviot ja kalligrafia ovat islamilaisen koristetaiteen keskeisiä muotoja.')
]);
M('UE5', 2, [
  Q('Mitä kirjaimet INRI ristiinnaulitsemisen kuvissa tarkoittavat?', ['latinankielistä tekstiä "Jeesus Nasaretilainen, juutalaisten kuningas"', 'kirkon nimeä, joka on lyhennetty siksi, että se mahtuisi ristin yläosaan maalauksessa', 'maalarin nimikirjaimia', 'vuosilukua, jolloin teos on valmistunut'], 2, 'Evankeliumien mukaan Pilatus kirjoitutti ristiin syytteen, joka kuului latinaksi Iesus Nazarenus Rex Iudaeorum.')
]);
M('UE5', 3, [
  Q('Mikä on katedraali eli tuomiokirkko?', ['kirkko, jossa on piispan istuin', 'mikä tahansa kirkko, joka on rakennettu goottilaiseen tyyliin ja jossa on korkea torni', 'luostarin yhteydessä oleva pieni kappeli', 'kirkko, jossa pidetään vain hautajaisia'], 1, 'Sana tulee kreikan sanasta kathedra, istuin. Esimerkiksi Turun tuomiokirkko on Turun arkkipiispan kirkko.')
]);
M('UE5', 4, [
  Q('Mikä on rekviem?', ['vainajien sielujen puolesta laulettu messu tai sen sävellys', 'ylösnousemuksen ilosanomaa juhlistava pääsiäisaamun hymni, jota lauletaan kellojen soidessa', 'joulua edeltävän adventin laulu', 'kirkon vihkimisen yhteydessä soitettava urkukappale'], 2, 'Tunnettuja rekviemejä ovat säveltäneet esimerkiksi Mozart, Verdi ja Fauré.')
]);
M('UE5', 5, [
  Q('Mikä on hamsa eli "Fatiman käsi"?', ['Lähi-idässä yleinen suojaava käsisymboli, jota käyttävät sekä muslimit että juutalaiset', 'islamin virallinen tunnus, joka on kaikkien muslimimaiden lipussa', 'buddhalainen eleille perustuva meditaatioasento', 'kristittyjen ristinmerkin arabialainen muoto'], 3, 'Juutalaisessa perinteessä symbolia kutsutaan myös Mirjamin kädeksi. Se on kansanuskon suojamerkki eikä virallinen uskonnollinen tunnus.')
]);
M('UE5', 6, [
  Q('Mitä ilmaus "Salomonin tuomio" tarkoittaa?', ['viisasta ratkaisua vaikeassa kiistassa', 'erityisen ankaraa rangaistusta, jonka kuningas antaa ilman oikeudenkäyntiä', 'tuomiota, joka julistetaan vasta viimeisellä tuomiolla', 'päätöstä, joka tehdään arpomalla'], 2, 'Raamatun kertomuksessa kuningas Salomo ratkaisi kahden äidin kiistan lapsesta ja paljasti oikean äidin.')
]);
M('UE6', 1, [
  Q('Miten Edward B. Tylor määritteli uskonnon 1800-luvulla?', ['uskoksi henkiolentoihin', 'yhteisön pyhiä asioita koskeviksi uskomuksiksi ja käytännöiksi, jotka yhdistävät sen jäseniä', 'kansan oopiumiksi, joka lievittää sorron tuskaa', 'lapsuuden isähahmon kaipuuksi'], 2, 'Tylorin "minimimääritelmä" liittyy hänen animismiteoriaansa. Yhteisöllinen määritelmä on Durkheimin, oopiumi Marxin ja isähahmo Freudin.')
]);
M('UE6', 2, [
  Q('Mitä saturaatio eli kyllääntyminen tarkoittaa laadullisessa tutkimuksessa?', ['uudet haastattelut eivät enää tuo esiin uutta tietoa tutkimuskysymyksen kannalta', 'aineistoa on kerätty niin paljon, ettei tutkija ehdi analysoida sitä määräajassa', 'tutkija on kyllästynyt aiheeseen', 'kyselyn vastausprosentti on sata'], 3, 'Saturaatio voi olla peruste lopettaa aineiston kerääminen.')
]);
M('UE6', 3, [
  Q('Mikä on Aamuhartaus?', ['Yle Radio 1:n päivittäinen lyhyt hengellinen ohjelma', 'koulujen pakollinen uskonnollinen tilaisuus joka aamu, johon kaikkien oppilaiden on osallistuttava', 'kirkon jäsenlehti, joka ilmestyy aamuisin', 'luostarien aamurukous, jota ei lähetetä julkisesti'], 2, 'Aamuhartauksia on lähetetty radiossa 1930-luvulta lähtien. Pitäjinä on eri kirkkojen edustajia.')
]);
M('UE6', 4, [
  Q('Mistä on peräisin ilmaus "kantaa ristiään"?', ['evankeliumeista, joissa Jeesus kantaa ristiään ja kehottaa seuraajiaan samaan', 'keskiajan ritarien tavasta kantaa kilvessä ristin kuvaa ristiretkillä', 'Suomen lipusta, jonka risti symboloi kansallista taakkaa', 'Ruotsin kuninkaiden kruunajaisseremoniasta'], 2, 'Nykykielessä ilmaus tarkoittaa raskaan taakan tai vaikeuden kantamista.')
]);
M('UE6', 5, [
  Q('Mitä tasapuolisuusharha (false balance) tarkoittaa uutisoinnissa?', ['vähemmistönäkemys saa yhtä paljon tilaa kuin vahvaan näyttöön perustuva näkemys', 'toimittaja kertoo vain yhden osapuolen näkemyksen kuulematta muita osapuolia lainkaan', 'uutinen on liian pitkä ja yksityiskohtainen', 'uutinen julkaistaan samanaikaisesti useassa mediassa'], 3, 'Esimerkiksi ilmastonmuutoksen kiistäjän ja tutkijan asettaminen vastakkain voi antaa kuvan tasaväkisestä tieteellisestä kiistasta.')
]);
M('UE6', 6, [
  Q('Kuka oli Dietrich Bonhoeffer?', ['saksalainen luterilainen teologi, joka vastusti natsihallintoa ja teloitettiin 1945', 'Yhdysvaltain kansalaisoikeusliikkeen johtaja, joka sai Nobelin rauhanpalkinnon 1964', 'eteläafrikkalainen arkkipiispa, joka vastusti apartheidia', 'paavi, joka johti katolista kirkkoa toisen maailmansodan aikana'], 3, 'Bonhoeffer kuului Tunnustuskirkkoon ja osallistui Hitlerin vastaiseen vastarintaan.')
]);
M('UE7', 1, [
  Q('Mistä kristillinen kirkkovuosi alkaa?', ['ensimmäisestä adventtisunnuntaista', 'uudenvuodenpäivästä tammikuun ensimmäisenä päivänä, kuten kalenterivuosikin', 'pääsiäisestä', 'loppiaisesta'], 2, 'Adventti tarkoittaa tulemista. Kirkkovuosi päättyy tuomiosunnuntaihin.')
]);
M('UE7', 2, [
  Q('Miksi theravada-munkit keräävät aamuisin ruokaa maallikoilta?', ['munkki elää omistamatta, ja antaminen tuottaa maallikolle hyvää karmaa', 'munkit eivät saa sääntöjensä mukaan koskaan syödä ruokaa, jonka he ovat itse ostaneet kaupasta', 'ruoan kerääminen on rangaistus luostarisääntöjen rikkomisesta', 'munkit myyvät ruoan ja käyttävät tulot temppelin rakentamiseen'], 3, 'Munkkien ja maallikoiden suhde on vastavuoroinen: maallikot tukevat munkkeja aineellisesti, munkit opettavat dharmaa.')
]);
M('UE7', 3, [
  Q('Lukio järjestää uskonnollisen päivänavauksen. Mikä on uskonnonvapauden kannalta keskeistä?', ['osallistuminen uskonnonharjoitukseen on vapaaehtoista', 'kaikkien opiskelijoiden on osallistuttava, koska tilaisuus on osa lukion opetussuunnitelmaa', 'uskonnollisia tilaisuuksia ei saa järjestää koulussa lainkaan', 'vain opettajat saavat päättää, kuka osallistuu'], 2, 'Uskonnon harjoittamiseen ei voi velvoittaa. Opetushallitus on antanut ohjeita uskonnollisista tilaisuuksista kouluissa.')
]);

/* ---------- Elämänkatsomustieto ---------- */
M('ET1', 1, [
  Q('Mitä arvohierarkia tarkoittaa?', ['arvojen tärkeysjärjestystä, joka näkyy esimerkiksi valinnoissa arvoristiriidoissa', 'yhteiskunnan virallista luetteloa arvoista, joita kaikkien kansalaisten on lain mukaan noudatettava', 'arvojen jakamista hyviin ja pahoihin', 'kirkon päättämää arvojärjestystä'], 3, 'Arvohierarkia tulee näkyviin erityisesti, kun kaksi itselle tärkeää arvoa, kuten rehellisyys ja ystävyys, ovat ristiriidassa.')
]);
M('ET1', 2, [
  Q('Mitä hätäinen yleistys tarkoittaa?', ['liian vähäisestä havaintojoukosta tehdään laaja yleinen johtopäätös', 'keskustelija vastaa liian nopeasti ennen kuin toinen on ehtinyt esittää koko argumenttinsa', 'johtopäätös on jo valmiiksi premisseissä', 'vastapuolen kanta esitetään vääristeltynä'], 2, 'Esimerkiksi: "Tapasin kaksi epäkohteliasta pariisilaista, joten pariisilaiset ovat epäkohteliaita."')
]);
M('ET1', 3, [
  Q('Mitä sosiaalisen identiteetin teoria (Henri Tajfel) korostaa?', ['ihmisen minäkuva rakentuu osin ryhmistä, joihin hän kokee kuuluvansa', 'ihmisen identiteetti on synnynnäinen eikä muutu elämän aikana ympäristön vaikutuksesta', 'identiteetti määräytyy pelkästään ihmisen ammatista', 'ihminen ei vertaa ryhmäänsä koskaan muihin ryhmiin'], 3, 'Teorian mukaan ihmiset suosivat helposti omaa ryhmäänsä, mikä voi selittää ryhmien välisiä ennakkoluuloja.')
]);
M('ET1', 4, [
  Q('Mitä tarkoittaa sosiaalinen vertailu hyvinvoinnin kannalta?', ['ihminen arvioi omaa tilannettaan vertaamalla sitä muihin, mikä voi heikentää tyytyväisyyttä', 'ihminen vertaa omia tulojaan tilastoihin ja huomaa aina olevansa keskimääräistä paremmassa asemassa', 'ihmiset vertailevat erilaisia sosiaalietuuksia', 'yhteiskunnat vertailevat tilastollisesti toistensa onnellisuutta'], 3, 'Esimerkiksi sosiaalisen median valikoidut kuvat voivat saada oman elämän näyttämään vaatimattomalta.')
]);
M('ET1', 5, [
  Q('Mitä universalisoitavuuden periaate tarkoittaa Kantin etiikassa?', ['toimintaperiaatteen on oltava sellainen, että sen voisi hyväksyä kaikkien noudattamaksi', 'teon oikeellisuus riippuu siitä, tuottaako se suurimman onnellisuuden suurimmalle joukolle', 'jokainen kulttuuri päättää itse moraalisäännöistään', 'teko on oikein, jos hyveellinen ihminen tekisi sen'], 3, 'Jos lupauksen rikkominen olisi yleinen sääntö, lupauksilla ei olisi merkitystä. Siksi se ei läpäise testiä.')
]);
M('ET1', 6, [
  Q('Miten häpeä ja syyllisyys eroavat toisistaan?', ['syyllisyys kohdistuu tekoon, häpeä koko omaan itseen', 'häpeä tunnetaan aina yksin, syyllisyys vain muiden ihmisten seurassa', 'syyllisyys on aina myönteinen tunne, häpeä aina kielteinen', 'ne ovat täsmälleen sama tunne eri nimillä'], 3, 'Syyllisyys voi ohjata korjaamaan tekonsa ("tein väärin"), kun taas häpeä ("olen huono") voi lamauttaa.')
]);
M('ET2', 1, [
  Q('Mitä sosiaalinen kontrolli tarkoittaa?', ['keinoja, joilla yhteisö ohjaa jäseniään noudattamaan normeja', 'poliisin ja oikeuslaitoksen valvontaa, joka koskee vain rikoksiin syyllistyneitä', 'sosiaalitoimiston tekemiä kotikäyntejä', 'sosiaalisen median käyttäjien seurantaa algoritmien avulla'], 2, 'Sosiaalinen kontrolli voi olla virallista, kuten lait, tai epävirallista, kuten paheksunta ja kehut.')
]);
M('ET2', 2, [
  Q('Mitä Isaiah Berlin tarkoitti varoittaessaan positiivisen vapauden käsitteestä?', ['sillä voidaan oikeuttaa ihmisten pakottaminen heidän "todellisen" etunsa nimissä', 'positiivinen vapaus on aina parempi kuin negatiivinen, joten valtion on lisättävä sitä kaikin keinoin', 'vapaus on mahdotonta ilman täydellistä tasa-arvoa', 'vapauden käsite ei kuulu filosofiaan'], 3, 'Berlinin mukaan totalitaariset järjestelmät ovat vedonneet ajatukseen, että ne tietävät ihmisiä paremmin, mikä on heille hyväksi.')
]);
M('ET2', 3, [
  Q('Mitä Aristoteleen oikeudenmukaisuusperiaate edellyttää?', ['samanlaisia tapauksia kohdellaan samalla tavalla ja erilaisia eri tavalla', 'kaikkia ihmisiä kohdellaan täsmälleen samalla tavalla heidän tilanteestaan riippumatta', 'vahvimmalla on oikeus päättää muiden asioista', 'oikeudenmukaisuus riippuu siitä, mitä enemmistö haluaa'], 3, 'Periaate on muodollinen: se ei vielä kerro, mitkä erot ovat merkityksellisiä, esimerkiksi tarve, ansio vai tasa-arvo.')
]);
M('ET2', 4, [
  Q('Mitä lobbaus tarkoittaa?', ['eturyhmien pyrkimystä vaikuttaa päättäjiin ja lainvalmisteluun', 'kansalaisten mielenilmausta hotellien ja virastojen auloissa', 'vaalien ääntenlaskentaa', 'eduskunnan istuntosalin kahvilassa käytäviä epävirallisia keskusteluja'], 2, 'Lobbaus on laillista, mutta sen avoimuudesta on keskusteltu. Suomeen on perustettu avoimuusrekisteri.')
]);
M('ET2', 5, [
  Q('Mitä tarkoittaa, että kidutuksen kielto on ehdoton ihmisoikeus?', ['sitä ei saa rajoittaa missään oloissa, ei edes sodan tai poikkeustilan aikana', 'kielto koskee vain rauhan aikaa, mutta sodassa valtio saa käyttää kaikkia keinoja', 'kielto on voimassa vain valtioissa, jotka ovat erikseen sitoutuneet siihen', 'kielto koskee ainoastaan aikuisia'], 3, 'Useimpia ihmisoikeuksia, kuten sananvapautta, voidaan rajoittaa laissa säädetyin edellytyksin, mutta kidutuskieltoa ei.')
]);
M('ET2', 6, [
  Q('Mitä lakko-oikeus tarkoittaa?', ['työntekijöiden oikeutta lopettaa työnteko yhteisesti työehtojen parantamiseksi', 'työnantajan oikeutta irtisanoa kaikki työntekijät ilman perustetta milloin tahansa', 'valtion oikeutta kieltää ammattiliittojen toiminta', 'oikeutta jättää verot maksamatta'], 2, 'Lakko-oikeus on osa ammatillista yhdistymisvapautta. Siihen liittyy myös rajoituksia, kuten työrauhavelvoite työehtosopimuksen aikana.')
]);
M('ET3', 1, [
  Q('Mitä meemi tarkoittaa Richard Dawkinsin alkuperäisessä merkityksessä?', ['kulttuurin yksikköä, kuten ideaa tai tapaa, joka leviää jäljittelemällä', 'internetissä leviävää hauskaa kuvaa, jonka tekstiä muokataan jatkuvasti', 'geeniä, joka määrää ihmisen kulttuuriset mieltymykset', 'kielen pienintä äännettä'], 3, 'Dawkins esitti käsitteen 1976 geenin vertauskohtana. Netin kuvameemit ovat myöhempi merkitys.')
]);
M('ET3', 2, [
  Q('Miten kieli ja identiteetti voivat liittyä toisiinsa kaksikielisellä ihmisellä?', ['eri kielet voivat liittyä eri ympäristöihin, ja ihminen voi kokea molemmat omikseen', 'kaksikielinen ihminen voi samaistua vain siihen kieleen, jonka hän on oppinut ensimmäisenä', 'kaksikielisyys estää aina vahvan identiteetin syntymisen', 'kielellä ei ole mitään yhteyttä identiteettiin'], 2, 'Moni kaksikielinen kokee esimerkiksi tunteiden ilmaisun luontevammaksi yhdellä kielellä ja koulun asioiden toisella.')
]);
M('ET3', 3, [
  Q('Mikä on karjalan kielen asema Suomessa?', ['se on tunnustettu alueeton vähemmistökieli', 'se on Suomen kolmas virallinen kieli suomen ja ruotsin rinnalla', 'se on suomen murre, jota ei pidetä omana kielenään', 'se on kuollut kieli, jota kukaan ei enää puhu'], 2, 'Suomi tunnusti karjalan kielen Euroopan alueellisia kieliä koskevan peruskirjan mukaiseksi vähemmistökieleksi vuonna 2009.')
]);
M('ET3', 4, [
  Q('Mitä mikroaggressio tarkoittaa?', ['arkista, usein tahatonta kommenttia, joka viestii vähättelyä tiettyä ryhmää kohtaan', 'pientä fyysistä väkivaltaa, josta ei aiheudu näkyviä vammoja tai seurauksia', 'lyhytaikaista kiukkua, joka menee nopeasti ohi', 'valtioiden välistä pientä rajakiistaa'], 3, 'Esimerkiksi Suomessa syntyneelle toistuvasti esitetty kysymys "mistä olet oikeasti kotoisin?" voi tuntua ulkopuolelle sulkevalta.')
]);
M('ET3', 5, [
  Q('Mitä pehmeä valta (soft power) tarkoittaa?', ['vaikutusvaltaa, joka perustuu kulttuurin ja arvojen houkuttelevuuteen', 'sotilaallista painostusta, jossa armeijaa ei käytetä mutta sillä uhataan avoimesti', 'taloudellisia pakotteita', 'valtaa, jota käyttävät vain pienet valtiot'], 2, 'Käsitteen esitti Joseph Nye. Esimerkiksi elokuvat, musiikki ja koulutusjärjestelmä voivat lisätä maan pehmeää valtaa.')
]);
M('ET3', 6, [
  Q('Mitä kulttuurisota tarkoittaa yhteiskunnallisessa keskustelussa?', ['jyrkkää vastakkainasettelua arvokysymyksissä, kuten uskonnossa tai sukupuolessa', 'valtioiden välistä aseellista konfliktia, jossa tuhotaan tarkoituksella kulttuurikohteita', 'taiteilijoiden välistä kilpailua apurahoista', 'museoiden välistä kiistaa taideteosten omistuksesta'], 3, 'Kulttuurisodissa arvokysymykset muuttuvat ryhmäidentiteettien merkiksi, mikä voi lisätä polarisaatiota.')
]);
M('ET4', 1, [
  Q('Mitä Auguste Comten positivismi korosti?', ['luotettava tieto perustuu havaintoihin ja tieteeseen, ja yhteiskuntaakin voi tutkia tieteellisesti', 'ihmisen tulee suhtautua kaikkeen myönteisesti ja ajatella positiivisesti vastoinkäymisistä huolimatta', 'tieto perustuu ensisijaisesti uskonnolliseen ilmoitukseen', 'yhteiskuntaa ei voi lainkaan tutkia tieteellisesti'], 3, 'Comte (1798–1857) loi sanan sosiologia. Hänen mukaansa ajattelu kehittyy teologisesta metafyysisen kautta positiiviseen vaiheeseen.')
]);
M('ET4', 2, [
  Q('Kuka oli Erasmus Rotterdamilainen?', ['renessanssihumanisti, joka julkaisi kreikankielisen Uuden testamentin ja arvosteli kirkon väärinkäytöksiä', 'valistusfilosofi, joka kirjoitti Ranskan vallankumouksen aikana ihmisoikeuksien julistuksen', 'saksalainen uskonpuhdistaja, joka perusti luterilaisen kirkon', 'italialainen taiteilija, joka maalasi Sikstuksen kappelin'], 3, 'Erasmus pysyi katolisena, vaikka hänen ajatuksensa vaikuttivat uskonpuhdistukseen. Hänen tunnetuin teoksensa on Tyhmyyden ylistys.')
]);
M('ET4', 3, [
  Q('Mitä fallibilismi tarkoittaa?', ['käsitystä, jonka mukaan tietomme voi aina osoittautua virheelliseksi', 'käsitystä, ettei mitään voi tietää, joten kaikista väitteistä on pidättäydyttävä', 'käsitystä, että tieteellinen tieto on lopullista ja erehtymätöntä', 'käsitystä, että vain aistihavainnot ovat luotettavia'], 3, 'Fallibilismi ei ole skeptisismiä: perusteltuun tietoon voi luottaa, vaikka se voi muuttua.')
]);
M('ET4', 4, [
  Q('Mitä ekofeminismi korostaa?', ['luonnon riistolla ja naisten alistamisella on samankaltaisia juuria', 'naisten tulee vetäytyä kokonaan politiikasta ja keskittyä luonnonsuojeluun maaseudulla', 'ekologiset kysymykset eivät liity sukupuoleen lainkaan', 'teollisuuden kasvu ratkaisee ympäristöongelmat'], 3, 'Ekofeminismi kritisoi ajattelua, jossa luonto ja naiset nähdään hallittavina ja hyödynnettävinä.')
]);
M('ET4', 5, [
  Q('Miksi David Hume suhtautui epäillen kertomuksiin ihmeistä?', ['luonnonlakien rikkoutuminen on aina epätodennäköisempää kuin todistajien erehdys tai valhe', 'hänen mielestään luonnonlakeja ei ole olemassa, joten ihmeet ovat täysin tavallisia tapahtumia', 'Raamattu kieltää uskomasta ihmeisiin', 'ihmeitä tapahtuu vain kaukaisissa maissa'], 3, 'Humen mukaan järkevä ihminen suhteuttaa uskonsa todistusaineistoon.')
]);
M('ET4', 6, [
  Q('Miten lapsi saa nimen Suomessa, jos häntä ei kasteta?', ['huoltajat ilmoittavat nimen Digi- ja väestötietovirastolle', 'nimen päättää aina kunnan sosiaalityöntekijä lapsen syntymän jälkeen', 'lapsi saa nimen vasta täysi-ikäisenä', 'nimen antaa uskonnoton yhdistys'], 1, 'Nimiäisjuhlan voi järjestää haluamallaan tavalla, mutta nimi rekisteröidään ilmoituksella.')
]);
M('ET5', 1, [
  Q('Mitä tarkoittaa emic-näkökulma uskonnon tutkimuksessa?', ['ilmiön tarkastelemista yhteisön jäsenten omista käsitteistä ja kokemuksista käsin', 'ilmiön tarkastelemista ulkopuolisen tutkijan teoreettisilla käsitteillä ja vertailemalla eri uskontoja', 'uskonnon tutkimista vain tilastojen avulla', 'tutkijan omien uskonnollisten näkemysten esittämistä'], 3, 'Etic-näkökulma on ulkopuolisen tutkijan näkökulma. Hyvä tutkimus hyödyntää usein molempia.')
]);
M('ET5', 2, [
  Q('Mitä Pascal Boyerin mukaan minimaalisesti intuitionvastaiset käsitteet ovat?', ['käsitteitä, jotka rikkovat vain vähän arkiodotuksia ja jäävät siksi hyvin mieleen', 'käsitteitä, jotka ovat täysin järjenvastaisia eikä kukaan pysty muistamaan niitä', 'tieteellisiä käsitteitä, jotka vastaavat täysin arkiajattelua', 'käsitteitä, joita voi ymmärtää vain intuitiolla'], 3, 'Esimerkiksi puhuva puu on muuten tavallinen puu, mutta sillä on yksi poikkeava ominaisuus. Boyerin mukaan tämä selittää osin uskonnollisten käsitteiden leviämistä.')
]);
M('ET5', 3, [
  Q('Mitä uskonnollisten markkinoiden teoria väittää?', ['uskonnollinen aktiivisuus lisääntyy, kun yhteisöt kilpailevat jäsenistä vapaasti', 'uskonnot katoavat aina, kun yhteiskunta modernisoituu ja koulutustaso nousee', 'uskonnollisia esineitä myydään markkinoilla enemmän kuin ennen', 'valtionkirkko lisää aina uskonnollista aktiivisuutta'], 3, 'Teorialla on selitetty esimerkiksi Yhdysvaltojen vilkasta uskonnollista elämää. Sitä on myös kritisoitu.')
]);
M('ET5', 4, [
  Q('Mitä tapahtui Ruotsin kirkon asemalle vuonna 2000?', ['Ruotsin kirkko erotettiin valtiosta', 'Ruotsin kirkosta tuli valtionkirkko ja kaikkien ruotsalaisten oli kuuluttava siihen', 'Ruotsin kirkko yhdistyi katoliseen kirkkoon', 'Ruotsin kirkko lakkautettiin ja sen kirkot myytiin'], 2, 'Erottamisen jälkeenkin Ruotsin kirkolla on oma laki, ja se on maan suurin uskonnollinen yhteisö.')
]);
M('ET5', 5, [
  Q('Mitä kysymystä Dostojevskin romaaniin liitetty ajatus "jos Jumalaa ei ole, kaikki on sallittua" käsittelee?', ['tarvitseeko moraali uskonnollisen perustan', 'voiko ihminen tietää, mitä tapahtuu kuoleman jälkeen, vai jääkö se aina mysteeriksi', 'onko kirjallisuuden kuvattava rikoksia', 'saako romaaneja sensuroida'], 2, 'Humanistisen etiikan mukaan moraali voidaan perustaa esimerkiksi ihmisarvoon, myötätuntoon ja vastavuoroisuuteen ilman Jumalaa.')
]);
M('ET5', 6, [
  Q('Mitä katsomuksellinen lukutaito tarkoittaa?', ['kykyä ymmärtää ja tulkita eri uskontoja ja katsomuksia sekä niiden vaikutusta', 'kykyä lukea pyhiä tekstejä niiden alkuperäisillä kielillä, kuten hepreaksi ja arabiaksi', 'velvollisuutta valita yksi katsomus täysi-ikäisenä', 'taitoa lukea nopeasti'], 3, 'Katsomuksellista lukutaitoa tarvitaan esimerkiksi työelämässä, mediassa ja moniarvoisen yhteiskunnan arjessa.')
]);
M('ET6', 1, [
  Q('Mitä villi kortti (wild card) tarkoittaa tulevaisuudentutkimuksessa?', ['epätodennäköistä mutta toteutuessaan suuria muutoksia aiheuttavaa tapahtumaa', 'pitkän aikavälin kehityssuuntaa, joka on jo nyt nähtävissä tilastoissa monissa maissa', 'tulevaisuudentutkijan henkilökohtaista arvausta', 'korttipeliä, jolla harjoitellaan skenaarioiden tekemistä'], 3, 'Esimerkiksi pandemia tai suuri tulivuorenpurkaus voivat olla villejä kortteja. Pitkän aikavälin kehityssuunta on megatrendi.')
]);
M('ET6', 2, [
  Q('Mitä tekoälyn "hallusinointi" tarkoittaa?', ['kielimalli tuottaa uskottavalta kuulostavaa mutta virheellistä tietoa', 'tekoäly näkee kuvissa asioita, joita sinne on tarkoituksella piilotettu harhauttamaan ihmisiä', 'tekoäly kehittää itselleen tietoisuuden', 'tekoäly lakkaa toimimasta ylikuumenemisen vuoksi'], 3, 'Siksi tekoälyn antamat tiedot ja lähteet on tarkistettava, erityisesti opiskelussa ja päätöksenteossa.')
]);
M('ET6', 3, [
  Q('Mitä alkiodiagnostiikka hedelmöityshoidoissa tarkoittaa, ja miksi se herättää eettistä keskustelua?', ['alkioita tutkitaan ennen kohtuun siirtoa, mikä herättää kysymyksen ihmisten valikoinnista', 'sikiön kasvua seurataan ultraäänellä raskauden aikana, mikä on kaikkien mielestä kiistatonta', 'vastasyntyneiltä otetaan verikoe aineenvaihduntasairauksien varalta', 'aikuisen perimä selvitetään sukututkimusta varten'], 3, 'Menetelmällä voidaan välttää vakavia perinnöllisiä sairauksia, mutta kriitikot pelkäävät sen johtavan ominaisuuksien valikointiin.')
]);
M('ET6', 4, [
  Q('Mitä planetaariset rajat tarkoittavat?', ['maapallon järjestelmien kestokyvyn rajoja, joiden ylittäminen vaarantaa ihmiskunnan toimintaympäristön', 'valtioiden välisiä rajoja, jotka on sovittu YK:n merioikeusyleissopimuksessa ja ilmatilassa', 'avaruuden ja ilmakehän välistä rajaa', 'rajaa, jonka jälkeen maapallon väkiluku ei voi enää kasvaa'], 3, 'Tutkijat ovat määritelleet yhdeksän rajaa, kuten ilmastonmuutos ja luonnon monimuotoisuus. Useita niistä on jo ylitetty.')
]);
M('ET6', 5, [
  Q('Mikä on YK:ssa sovittu tavoite kehitysyhteistyön määrälle?', ['0,7 prosenttia bruttokansantulosta', '7 prosenttia valtion budjetista, jotta köyhyys saataisiin poistettua vuoteen 2030 mennessä', '0,07 prosenttia bruttokansantulosta', '15 prosenttia verotuloista'], 2, 'Suomi ei ole saavuttanut tavoitetta viime vuosina. Pohjoismaista esimerkiksi Norja ja Ruotsi ovat yltäneet siihen.')
]);
M('ET6', 6, [
  Q('Mitä Viktor Frankl korosti elämän tarkoituksesta?', ['ihminen voi löytää merkityksen myös kärsimyksessä ja asenteessaan siihen', 'elämän tarkoitus on nautinnon maksimointi ja kivun välttäminen kaikissa tilanteissa', 'elämällä ei ole mitään tarkoitusta, joten sitä ei kannata etsiä', 'elämän tarkoituksen määrää aina yhteiskunta'], 2, 'Frankl selviytyi keskitysleiristä ja kehitti logoterapian. Hänen tunnetuin teoksensa on Ihmisen tarkoituksen etsintä.')
]);
M('ET7', 1, [
  Q('Henkilö pitää lupauksensa, vaikka sen rikkominen tuottaisi kaikille vähän enemmän hyötyä. Mikä etiikan teoria tukee hänen ratkaisuaan selvimmin?', ['velvollisuusetiikka', 'tekoutilitarismi, joka arvioi jokaisen teon erikseen sen seurausten perusteella', 'eettinen egoismi', 'hedonismi'], 2, 'Velvollisuusetiikan mukaan lupauksen pitäminen on velvollisuus seurauksista riippumatta.')
]);
M('ET7', 2, [
  Q('Henkilö sanoo: "Jumala loi maailman, mutta ei puutu sen tapahtumiin." Mikä katsomus on kyseessä?', ['deismi', 'panteismi, jonka mukaan jumala ja luonto ovat sama asia', 'ateismi', 'agnostisismi'], 2, 'Deismi oli suosittu valistuksen aikana. Esimerkiksi Voltaire ja monet Yhdysvaltain perustajista olivat deistejä.')
]);
M('ET7', 3, [
  Q('Valtio laajentaa poliisin oikeutta valvoa viestintää terrorismin torjumiseksi. Minkä arvojen välisestä jännitteestä on kyse?', ['turvallisuuden ja yksityisyyden', 'tasa-arvon ja ansioperiaatteen, koska kaikkia ei valvota samalla tavalla', 'perinteen ja edistyksen', 'kulttuurirelativismin ja universalismin'], 2, 'Perusoikeuksien rajoitusten on oltava välttämättömiä, oikeasuhtaisia ja laissa säädettyjä.')
]);

/* ---------- Äidinkieli ja kirjallisuus ---------- */
M('ÄI1', 1, [
  Q('Mikä on arvostelun eli kritiikin keskeinen tehtävä tekstilajina?', ['arvioida teosta tai esitystä perustellusti', 'kertoa teoksen juoni mahdollisimman tarkasti alusta loppuun ilman omia näkemyksiä', 'mainostaa teosta, jotta mahdollisimman moni ostaisi sen', 'ohjeistaa lukijaa, miten teos tehdään'], 2, 'Hyvä arvostelu kuvaa teosta, tulkitsee sitä ja perustelee arviot. Pelkkä juonen kertominen ei riitä.')
]);
M('ÄI1', 2, [
  Q('Mitä eufemismi tarkoittaa?', ['kiertoilmausta, joka pehmentää ikävää asiaa', 'liioittelua, jolla asia tehdään suuremmaksi kuin se oikeasti on, esimerkiksi mainonnassa', 'vierasperäistä sanaa, jolle ei ole suomenkielistä vastinetta', 'sanaa, joka kuulostaa samalta kuin sen merkitys'], 2, 'Esimerkiksi "tehostaminen" voi tarkoittaa irtisanomisia ja "nukkui pois" kuolemaa. Eufemismit voivat myös peittää asioita.')
]);
M('ÄI1', 3, [
  Q('Mitä käsittelyjakso tarkoittaa tekstissä?', ['johdannon ja lopetuksen välistä osaa, jossa aihetta käsitellään', 'tekstin ensimmäistä kappaletta, joka herättää lukijan kiinnostuksen ja esittelee aiheen', 'aikaa, joka kirjoittajalla on käytettävissään tekstin tekemiseen', 'opettajan antamaa palautetta tekstistä'], 2, 'Käsittelyjakso jakautuu kappaleisiin, joista kukin käsittelee yhtä alateemaa.')
]);
M('ÄI1', 4, [
  Q('Mitä referointiverbi "myöntää" vihjaa lukijalle?', ['että lähde hyväksyy asian, jota se ei ehkä mielellään sanoisi', 'että lähde esittää asian täysin neutraalisti ilman mitään sävyä tai asennetta', 'että lähde on kirjoittanut asian eikä sanonut sitä ääneen', 'että lähde on väärässä'], 3, 'Referointiverbit ovat harvoin täysin neutraaleja. Esimerkiksi "kertoo" on neutraalimpi kuin "myöntää" tai "väittää".')
]);
M('ÄI1', 5, [
  Q('Miksi internetin kuvameemejä voi pitää intertekstuaalisina?', ['niiden merkitys syntyy viittauksista aiempiin kuviin, teksteihin ja muihin meemeihin', 'ne ovat aina kokonaan uusia teoksia, jotka eivät liity mihinkään aiempaan tekstiin', 'ne on kirjoitettu useilla eri kielillä', 'ne sisältävät aina lähdeluettelon'], 2, 'Meemin ymmärtäminen edellyttää usein, että tuntee alkuperäisen kuvan tai tilanteen, johon se viittaa.')
]);
M('ÄI1', 6, [
  Q('Miten kirjoitetaan yhdysadjektiivi, jonka osat ovat rinnasteisia, kuten "suomalainen ja ruotsalainen sopimus"?', ['suomalais-ruotsalainen', 'suomalaisruotsalainen, koska yhdyssanat kirjoitetaan aina yhteen ilman viivaa', 'suomalainen-ruotsalainen', 'suomalais ruotsalainen'], 3, 'Rinnasteisten osien väliin tulee yhdysmerkki, kuten sanoissa suomalais-ugrilainen ja sosiaali- ja terveysministeriö.')
]);
M('ÄI2', 1, [
  Q('Mitä fonologia tutkii?', ['kielen äännejärjestelmää ja äänteiden merkitystä erottavaa tehtävää', 'sanojen merkityksiä ja niiden muuttumista eri aikoina ja eri yhteyksissä', 'lauseiden rakennetta', 'puhelinkeskustelujen kulkua'], 2, 'Esimerkiksi suomessa äänteiden pituus erottaa merkityksiä: tuli – tuuli – tulli.')
]);
M('ÄI2', 2, [
  Q('Miksi videoiden tekstitys on hyödyllinen myös kuulevalle katsojalle?', ['videota voi seurata ilman ääntä, ja tekstitys tukee ymmärtämistä ja kielen oppimista', 'tekstitys parantaa videon kuvanlaatua ja nopeuttaa videon latautumista hitaalla yhteydellä', 'tekstitetyt videot eivät kuulu tekijänoikeuksien piiriin', 'tekstitys lyhentää videon kestoa'], 3, 'Tekstitys on tärkeä saavutettavuuden kannalta, mutta siitä hyötyvät monet muutkin, esimerkiksi julkisissa tiloissa ja vieraskielisiä videoita katsottaessa.')
]);
M('ÄI2', 3, [
  Q('Mikä on meänkieli?', ['Tornionjokilaakson suomen kielen muoto, joka on Ruotsissa virallinen vähemmistökieli', 'saamen kielistä suurin, jota puhutaan Suomen, Ruotsin ja Norjan pohjoisosissa', 'Suomen romanien kieli', 'ruotsin murre, jota puhutaan Ahvenanmaalla'], 3, 'Meänkieli sai Ruotsissa vähemmistökielen aseman vuonna 2000. Nimi tarkoittaa "meidän kieli".')
]);
M('ÄI3', 1, [
  Q('Mitä empaattinen kuunteleminen tarkoittaa?', ['pyrkimystä ymmärtää puhujan tunteita ja näkökulmaa', 'kuuntelemista vain sen verran, että voi esittää oman mielipiteensä mahdollisimman nopeasti', 'puhujan sanojen toistamista sanasta sanaan', 'kuuntelemista ilman katsekontaktia'], 2, 'Empaattinen kuuntelija voi esimerkiksi sanoittaa kuulemaansa: "Kuulostaa siltä, että olit pettynyt."')
]);
M('ÄI3', 2, [
  Q('Mikä on small talkin eli kevyen keskustelun tehtävä vuorovaikutuksessa?', ['luoda ja ylläpitää yhteyttä ihmisten välillä', 'välittää mahdollisimman paljon uutta ja tärkeää tietoa lyhyessä ajassa', 'ratkaista ryhmän ristiriidat', 'osoittaa oma asiantuntemus'], 2, 'Esimerkiksi säästä puhuminen ei välitä paljon tietoa, mutta se rakentaa suhdetta ja helpottaa siirtymistä varsinaiseen asiaan.')
]);
M('ÄI3', 3, [
  Q('Mitä murteiden tasoittuminen tarkoittaa?', ['paikallisten murrepiirteiden väheneminen ja puhekielen yhtenäistyminen', 'murteiden muuttuminen virallisiksi kieliksi, joilla on oma kirjakieli ja kielioppi', 'murteiden äänteiden muuttuminen pidemmiksi', 'murteiden käytön kieltäminen kouluissa'], 2, 'Tasoittumiseen ovat vaikuttaneet esimerkiksi muuttoliike, koulutus ja media. Toisaalta murteita käytetään tietoisesti identiteetin ilmaisuun.')
]);
M('ÄI4', 1, [
  Q('Mikä on bestseller eli menestyskirja?', ['kirja, joka myy poikkeuksellisen paljon tiettynä aikana', 'kirja, jonka kirjallisuuskriitikot ovat arvioineet vuoden parhaaksi teokseksi ja palkinneet', 'kirja, joka kuuluu kirjallisuuden klassikoihin', 'kirja, joka on käännetty kaikille maailman kielille'], 2, 'Myyntimenestys ja kirjallinen arvostus eivät aina kulje käsi kädessä, vaikka sama teos voi olla molempia.'),
]);
M('ÄI4', 2, [
  Q('Mikä on tieteiskirjallisuuden keskeinen piirre?', ['kuvitellun tieteen tai teknologian vaikutusten kuvaaminen ihmisiin ja yhteiskuntaan', 'tositapahtumiin perustuva kertomus, jossa kaikki henkilöt ovat todellisia historiallisia henkilöitä', 'yliluonnollisten olentojen, kuten haltioiden ja lohikäärmeiden, kuvaaminen keskiaikaisessa maailmassa', 'rikoksen ratkaiseminen salapoliisin johdolla'], 2, 'Tieteiskirjallisuus kysyy usein "mitä jos". Haltiat ja lohikäärmeet kuuluvat tyypillisemmin fantasiaan.'),
]);
M('ÄI4', 3, [
  Q('Mitä tarkoittaa, että kertomus alkaa in medias res?', ['kertomus alkaa keskeltä tapahtumia ilman pohjustusta', 'kertomus alkaa henkilöiden ja miljöön perusteellisella esittelyllä ennen tapahtumia', 'kertomus alkaa lopusta', 'kertomus alkaa kertojan esipuheella'], 2, 'Ilmaus on latinaa ja tarkoittaa "asioiden keskelle". Taustat paljastuvat vähitellen.')
]);
M('ÄI4', 4, [
  Q('Mikä on anafora runossa?', ['saman sanan tai ilmauksen toisto peräkkäisten säkeiden alussa', 'saman äänteen toisto sanojen alussa samassa säkeessä, kuten kalevalamitassa', 'säkeiden loppujen sointuminen keskenään', 'lauseen jatkuminen säkeen yli seuraavalle riville'], 3, 'Anafora luo rytmiä ja korostusta. Alkusointu on äänteen toistoa, loppusointu säkeiden loppujen sointumista ja säesiirtymä lauseen jatkumista säkeen yli.')
]);
M('ÄI4', 5, [
  Q('Mitä montaasi tarkoittaa elokuvassa?', ['otosten leikkaamista peräkkäin niin, että niiden yhdistelmä luo uuden merkityksen', 'kuvakulmaa, jossa kamera on henkilön yläpuolella ja kuvaa häntä ylhäältä alaspäin', 'elokuvan alkutekstejä', 'näyttelijöiden valintaa rooleihin'], 3, 'Esimerkiksi nopeasti vaihtuvat otokset harjoittelusta voivat kuvata kuukausien kehitystä muutamassa minuutissa.')
]);
M('ÄI4', 6, [
  Q('Mitä queer-luenta kirjallisuudentutkimuksessa tarkastelee?', ['sukupuolen ja seksuaalisuuden normeja ja niiden horjuttamista teksteissä', 'ainoastaan teoksia, joiden kirjoittaja on itse kertonut kuuluvansa seksuaalivähemmistöön', 'teosten myyntilukuja ja suosiota', 'teosten kielioppivirheitä'], 3, 'Queer-luentaa voi soveltaa myös vanhoihin teoksiin, joissa normeista poikkeavaa on kuvattu epäsuorasti.')
]);
M('ÄI5', 1, [
  Q('Mitä tarkoittaa yksityiselämää loukkaavan tiedon levittäminen?', ['rikosta, jossa levitetään toisen yksityiselämästä tietoa, joka on omiaan aiheuttamaan vahinkoa tai kärsimystä', 'tilannetta, jossa julkisuuden henkilön virkatoimista kirjoitetaan kriittinen uutinen', 'yrityksen tuotetietojen julkaisemista', 'toisen ihmisen kuvan jakamista hänen luvallaan'], 3, 'Julkisessa tehtävässä toimivan henkilön toiminnasta saa kertoa, jos asia on yhteiskunnallisesti merkittävä.')
]);
M('ÄI5', 2, [
  Q('Mitä kirsikanpoiminta tarkoittaa argumentoinnissa?', ['omaa kantaa tukevien todisteiden poimimista ja vastakkaisten sivuuttamista', 'parhaiden argumenttien esittämistä tekstin lopussa, jotta ne jäävät lukijan mieleen', 'vastapuolen parhaan argumentin ottamista vakavasti', 'lähteiden merkitsemistä huolellisesti'], 2, 'Esimerkiksi yksittäisen kylmän talven esittäminen todisteena ilmastonmuutosta vastaan on kirsikanpoimintaa.')
]);
M('ÄI5', 3, [
  Q('Mitä leimasana tarkoittaa vaikuttavassa tekstissä?', ['sanaa, joka liittää asiaan tai ryhmään kielteisen mielikuvan', 'sanaa, joka on lainattu suoraan toisesta tekstistä lainausmerkeissä', 'tekstin tärkeintä asiasanaa, jolla teksti löytyy hakukoneesta', 'sanaa, joka on kirjoitettu isoin kirjaimin'], 2, 'Leimasanat vaikuttavat ilman perusteluja. Esimerkiksi "kukkahattutäti" leimaa kantansa esittäjän.')
]);
M('ÄI5', 4, [
  Q('Mitä retoriikan "kolmen sääntö" tarkoittaa?', ['kolmen asian luettelo koetaan rytmikkäänä ja jää helposti mieleen', 'puheessa saa esittää korkeintaan kolme argumenttia, muuten kuulija lakkaa kuuntelemasta', 'puheen on kestettävä kolme minuuttia', 'jokainen väite on toistettava kolme kertaa'], 3, 'Esimerkiksi "veljeys, vapaus, tasa-arvo" tai "tulin, näin, voitin" hyödyntävät kolmen sääntöä.')
]);
M('ÄI5', 5, [
  Q('Mihin käänteistä kuvahakua voi käyttää lähdekritiikissä?', ['selvittämään, missä kuva on julkaistu aiemmin ja onko se irrotettu yhteydestään', 'muuttamaan kuvan värit käänteisiksi, jolloin manipuloinnit näkyvät selvästi', 'poistamaan kuvasta tekijänoikeusmerkinnät', 'kääntämään kuvan tekstit toiselle kielelle'], 2, 'Esimerkiksi vanhaa kuvaa voidaan levittää ikään kuin se olisi uudesta tapahtumasta.')
]);
M('ÄI5', 6, [
  Q('Mikä on yleisönosastokirjoitus?', ['lukijan lehteen lähettämä mielipidekirjoitus', 'lehden toimituksen virallinen kannanotto ajankohtaiseen asiaan, jonka allekirjoittaa päätoimittaja', 'toimittajan kirjoittama uutinen', 'lehden tilaajille lähetetty kysely'], 2, 'Toimituksen kannanotto on pääkirjoitus. Yleisönosastossa lukijat voivat osallistua keskusteluun.')
]);
M('ÄI6', 1, [
  Q('Miksi esseen aloitusta "Nykyään kaikki käyttävät somea" kannattaa välttää?', ['se on ylimalkainen yleistys, joka ei kerro lukijalle mitään uutta', 'se on kieliopillisesti virheellinen, koska sana "nykyään" ei kuulu yleiskieleen', 'se on liian lyhyt ensimmäiseksi virkkeeksi', 'esseen alussa ei saa mainita sosiaalista mediaa'], 2, 'Tehokkaampi aloitus voi olla esimerkiksi konkreettinen esimerkki, kiinnostava kysymys tai täsmällinen havainto aineistosta.')
]);
M('ÄI6', 2, [
  Q('Miksi aineistosta ei kannata kopioida pitkiä suoria lainauksia omaan tekstiin?', ['tilaa jää vähemmän omalle pohdinnalle, ja teksti alkaa toistaa aineistoa', 'suorat lainaukset ovat aina kiellettyjä kaikissa kirjoitustehtävissä', 'lukija ei ymmärrä lainausmerkkejä', 'lainaukset tekevät tekstistä liian lyhyen'], 2, 'Lyhyt, osuva lainaus voi tehostaa tekstiä, mutta aineistoa kannattaa yleensä käyttää referoiden ja kommentoiden.')
]);
M('ÄI6', 3, [
  Q('Mikä vakiintunut ilmaus on kirjoitettu oikein?', ['Väite pitää paikkansa.', 'Väite pitää paikkaansa.', 'Väite pitää paikallaan.', 'Väite pitää paikkoja.'], 2, 'Vakiintunut ilmaus on "pitää paikkansa" eli on totta.')
]);
M('ÄI7', 1, [
  Q('Miten mielikuvaharjoittelu voi auttaa esiintymiseen valmistautumisessa?', ['esitys käydään läpi mielessä onnistuneena, mikä tekee tilanteesta tutumman', 'esiintyjä opettelee esityksen sanasta sanaan ulkoa, jotta hän voi lukea sen paperista', 'esiintyjä kuvittelee kaikki mahdolliset epäonnistumiset', 'esiintyjä välttää ajattelemasta esitystä ennen h-hetkeä'], 3, 'Mielikuvaharjoittelua käyttävät myös urheilijat. Se täydentää ääneen harjoittelua.')
]);
M('ÄI7', 2, [
  Q('Miksi puheen lopussa kannattaa usein kerrata pääkohdat?', ['kuulija ei voi palata taaksepäin kuten lukija, joten kertaus auttaa muistamaan', 'puheen on oltava vähintään kymmenen minuuttia pitkä, ja kertaus pidentää sitä tarvittaessa', 'kertaus antaa esiintyjälle aikaa keksiä uusia asioita', 'kuulijat eivät muuten huomaa puheen loppuneen'], 2, 'Kuunneltu teksti on lineaarinen. Siksi rakenne, kertaukset ja selvät siirtymät ovat puheessa tärkeämpiä kuin kirjoitetussa tekstissä.')
]);
M('ÄI7', 3, [
  Q('Mitä trollaus tarkoittaa verkkokeskustelussa?', ['tahallista provosointia, jolla pyritään herättämään riitaa tai suuttumusta', 'asiallisen ja perustellun kritiikin esittämistä keskustelun aloittajalle', 'keskustelun moderointia ja asiattomien viestien poistamista', 'keskustelun aloittamista uudesta aiheesta'], 2, 'Trollaukseen ei kannata tarttua: vastaaminen antaa provosoijalle juuri sitä huomiota, jota hän hakee.')
]);
M('ÄI8', 1, [
  Q('Mikä oli Zacharias Topeliuksen Maamme-kirja (1875)?', ['koulun lukukirja, joka rakensi kuvaa Suomesta, sen maisemista ja kansasta', 'kansalliseepos, joka koottiin Karjalasta kerätyistä kansanrunoista', 'Suomen kansallislaulun alkuperäinen sanoitus', 'Suomen ensimmäinen romaani'], 2, 'Maamme-kirjaa luettiin kouluissa vuosikymmeniä. Kalevalan kokosi Lönnrot ja Maamme-laulun runon kirjoitti Runeberg.')
]);
M('ÄI8', 2, [
  Q('Kuka kirjoitti realistisen romaanin Papin tytär (1885)?', ['Juhani Aho', 'Minna Canth, joka kirjoitti myös näytelmän Työmiehen vaimo', 'Aleksis Kivi', 'Eino Leino'], 2, 'Papin tytär kuvaa nuoren naisen rajattuja mahdollisuuksia. Aho kirjoitti myös Rautatien.')
]);
M('ÄI8', 3, [
  Q('Kuka kirjoitti romaanin Maa on syntinen laulu (1964)?', ['Timo K. Mukka', 'Väinö Linna, joka kirjoitti myös Täällä Pohjantähden alla -trilogian', 'Mika Waltari', 'Paavo Haavikko'], 2, 'Mukan esikoisromaani kuvasi Lapin kylän elämää rajusti ja herätti kohun.')
]);
M('ÄI8', 4, [
  Q('Kuka kirjoitti romaanin Neljäntienristeys (2014)?', ['Tommi Kinnunen', 'Sofi Oksanen, joka kirjoitti myös romaanin Puhdistus', 'Pajtim Statovci', 'Rosa Liksom'], 2, 'Neljäntienristeys kuvaa neljän sukupolven elämää Kuusamossa.')
]);
M('ÄI8', 5, [
  Q('Kuka kirjoitti romaanin Rikos ja rangaistus (1866)?', ['Fjodor Dostojevski', 'Lev Tolstoi, joka kirjoitti myös romaanit Sota ja rauha sekä Anna Karenina', 'Anton Tšehov', 'Charles Dickens'], 2, 'Romaani kuvaa opiskelija Raskolnikovia, joka tekee murhan ja kamppailee syyllisyytensä kanssa.')
]);
M('ÄI8', 6, [
  Q('Mitä ekspressionismi tarkoittaa kirjallisuudessa?', ['tunteiden ja sisäisen kokemuksen voimakasta, usein vääristelevää ilmaisua', 'todellisuuden tarkkaa ja objektiivista kuvaamista arkisine yksityiskohtineen ja ympäristöineen', 'antiikin runomittojen tarkkaa noudattamista', 'kansanrunouden keräämistä'], 3, '1900-luvun alun ekspressionismissa kuvattiin usein ahdistusta ja kaupunkielämän vieraantumista.')
]);
M('ÄI9', 1, [
  Q('Miten sinuttelu ja teitittely näkyvät suomalaisessa työelämässä?', ['sinuttelu on yleistä, mutta tilanteen mukaan teititellään esimerkiksi asiakasta', 'teitittely on lain mukaan pakollista kaikissa työpaikoissa ja kaikissa tilanteissa', 'sinuttelu on aina epäkohteliasta', 'teitittely on kokonaan kadonnut suomen kielestä'], 2, 'Teitittelyä voi käyttää kohteliaisuuden osoituksena esimerkiksi iäkkäille asiakkaille.')
]);
M('ÄI9', 2, [
  Q('Miten yhdistyksen kokouksessa yleensä ratkaistaan äänestys, jossa äänet menevät tasan?', ['puheenjohtajan ääni ratkaisee, mutta vaaleissa ratkaisee arpa', 'äänestys uusitaan niin monta kertaa, että toinen vaihtoehto saa enemmistön', 'asia jätetään aina päättämättä', 'sihteeri päättää asian'], 3, 'Yhdistyslain mukaan näin toimitaan, ellei yhdistyksen säännöissä määrätä toisin.')
]);
M('ÄI9', 3, [
  Q('Mikä on avoin työhakemus?', ['hakemus, joka lähetetään yritykseen, vaikka avointa paikkaa ei ole ilmoitettu', 'hakemus, joka julkaistaan sosiaalisessa mediassa kaikkien nähtäväksi ja kommentoitavaksi', 'hakemus, jossa ei kerrota hakijan nimeä', 'hakemus, joka lähetetään valmiille työpaikkailmoitukselle'], 2, 'Avoimessa hakemuksessa kannattaa kertoa, millaista työtä haluaa ja mitä osaa tarjota juuri kyseiselle työnantajalle.')
]);
M('ÄI9', 4, [
  Q('Mitä tarkoittaa, että väittelijä esittää vastapuolen kannan sen vahvimmassa muodossa ennen sen kumoamista?', ['hän käsittelee kantaa reilusti, mikä tekee hänen omasta argumentistaan uskottavamman', 'hän tekee olkiukon, koska vastapuolen kantaa ei saa koskaan esittää omin sanoin', 'hän luopuu omasta kannastaan', 'hän pyrkii pitkittämään väittelyä'], 3, 'Menettelyä kutsutaan joskus englanniksi steelmanningiksi, olkiukon vastakohdaksi.')
]);
M('ÄI9', 5, [
  Q('Mitä deeskalointi tarkoittaa ristiriitatilanteessa?', ['tilanteen rauhoittamista esimerkiksi rauhallisella puheella ja kuuntelemalla', 'ristiriidan tarkoituksellista kärjistämistä, jotta asiat saadaan nopeasti ratkaistua', 'ristiriidan siirtämistä esimiehen ratkaistavaksi', 'tilanteesta poistumista sanomatta mitään'], 2, 'Deeskaloinnissa vältetään syyttelyä ja annetaan toiselle tilaa kertoa näkemyksensä.')
]);
M('ÄI9', 6, [
  Q('Mitä tarkoittaa turvallisempi tila keskustelussa?', ['yhdessä sovittuja periaatteita, jotka tekevät osallistumisesta mahdollista kaikille', 'tilaa, jossa erimielisyys on kokonaan kielletty ja kaikkien on oltava samaa mieltä', 'lukittua huonetta, jossa keskustelu käydään', 'keskustelua, johon osallistuu vain opettaja'], 3, 'Periaatteisiin voi kuulua esimerkiksi toisten kunnioittaminen ja se, ettei kenenkään kokemuksia vähätellä.')
]);
M('ÄI10', 1, [
  Q('Mitä myönnytys tarkoittaa kantaa ottavassa tekstissä?', ['kirjoittaja myöntää vastapuolen näkemyksessä olevan perää ja perustelee silti oman kantansa', 'kirjoittaja luopuu kannastaan tekstin lopussa ja myöntää olleensa väärässä alusta asti', 'kirjoittaja kiittää lukijaa', 'kirjoittaja lainaa auktoriteettia'], 3, 'Esimerkiksi: "Kännykkäkielto voi tosin vähentää häiriöitä, mutta se ei opeta vastuullista käyttöä."')
]);
M('ÄI10', 2, [
  Q('Mitä vertaileva rakenne tarkoittaa pohtivassa tekstissä?', ['käsittelyjakso etenee kahden asian yhtäläisyyksiä ja eroja punniten', 'teksti etenee aikajärjestyksessä tapahtumasta toiseen kuten kertomus', 'tekstissä esitetään vain yksi näkökulma', 'teksti koostuu pelkistä luetteloista'], 2, 'Vertailu voidaan rakentaa joko käsittelemällä asiat erikseen tai ominaisuus kerrallaan rinnakkain.')
]);
M('ÄI10', 3, [
  Q('Kannatus nousee kyselyssä 10 prosentista 12 prosenttiin. Miten muutos ilmaistaan täsmällisesti?', ['kannatus nousi kaksi prosenttiyksikköä eli 20 prosenttia', 'kannatus nousi kaksi prosenttia, koska 12 − 10 = 2', 'kannatus nousi 12 prosenttia', 'kannatus kaksinkertaistui'], 3, 'Prosenttiyksikkö kuvaa prosenttilukujen erotusta, prosentti suhteellista muutosta (2/10 = 20 %).')
]);
M('ÄI10', 4, [
  Q('Mikä on sekundaarilähde?', ['lähde, joka käsittelee tai tulkitsee alkuperäistä aineistoa, kuten tutkimuksesta kertova uutinen', 'alkuperäinen aineisto, esimerkiksi tutkimusraportti tai haastattelu, josta tieto on peräisin', 'lähde, joka on julkaistu toisena painoksena', 'epäluotettava lähde'], 3, 'Sekundaarilähteessä tieto voi muuttua tai yksinkertaistua, joten mahdollisuuksien mukaan kannattaa tarkistaa alkuperäinen lähde.')
]);
M('ÄI10', 5, [
  Q('Miksi tekstin kannattaa antaa "levätä" hetki ennen viimeistelyä?', ['etäisyys auttaa huomaamaan epäselvyydet ja virheet, joita kirjoittaessa ei näe', 'tekstin sanat muuttuvat ajan myötä automaattisesti paremmiksi tiedostossa', 'opettaja ei lue tekstejä, jotka on kirjoitettu kerralla', 'lepääminen pidentää tekstiä'], 2, 'Kokeessa aika on rajallinen, mutta lyhytkin tauko ennen oikolukua auttaa lukemaan tekstiä lukijan silmin.')
]);
M('ÄI10', 6, [
  Q('Mikä vertailurakenne on yleiskielen mukainen?', ['Mitä nopeammin, sitä parempi.', 'Mitä nopeammin, mitä parempi.', 'Sitä nopeammin, mitä parempi.', 'Kuin nopeammin, sitä parempi.'], 2, 'Vertailurakenne on "mitä – sitä": mitä enemmän harjoittelee, sitä paremmin osaa.')
]);
M('ÄI11', 1, [
  Q('Miksi nimeämisvalinnat ovat merkityksellisiä asiatekstissä?', ['sama ilmiö voidaan nimetä eri tavoin, ja nimitys ohjaa lukijan suhtautumista', 'nimeäminen on täysin neutraalia, koska sanat vain kuvaavat todellisuutta sellaisenaan', 'asiateksteissä ei käytetä lainkaan nimityksiä', 'nimitykset vaikuttavat vain kaunokirjallisuudessa'], 2, 'Esimerkiksi "veronkevennys" ja "tulonsiirto hyvätuloisille" voivat kuvata samaa päätöstä eri sävyin.')
]);
M('ÄI11', 2, [
  Q('Mitä sommittelu tarkoittaa kuvan analyysissa?', ['kuvan elementtien järjestämistä kuva-alalle', 'kuvan ottamisen kellonaikaa ja valaistusolosuhteita, jotka näkyvät kuvatiedostossa', 'kuvan tekijänoikeuksia', 'kuvan tiedostomuotoa'], 2, 'Esimerkiksi kultaisen leikkauksen kohtiin sijoitettu kohde tai keskelle asetettu hahmo luovat erilaisen vaikutelman.')
]);
M('ÄI11', 3, [
  Q('Mitä ennakointi tarkoittaa fiktiivisessä kertomuksessa?', ['vihjeitä, jotka valmistavat lukijaa myöhempiin tapahtumiin', 'kertojan esittämää tiivistelmää kaikesta, mitä tarinassa on jo tapahtunut aiemmin', 'kirjailijan suunnitelmaa jatko-osasta', 'kertomuksen alkuun sijoitettua sisällysluetteloa'], 2, 'Ennakointi voi luoda jännitettä. Esimerkiksi myrskypilvet voivat ennakoida tulevaa käännettä.')
]);
M('ÄI11', 4, [
  Q('Mitä aukkopaikka tarkoittaa tekstin tulkinnassa?', ['kohtaa, jonka teksti jättää kertomatta ja jonka lukija täydentää', 'virhettä, jossa kirjoittaja on unohtanut sanan tai kokonaisen virkkeen tekstistä', 'tyhjää riviä kappaleiden välissä', 'kirjan sivua, jolla ei ole tekstiä'], 2, 'Aukkopaikat tekevät lukijasta aktiivisen merkitysten rakentajan, ja ne mahdollistavat erilaisia tulkintoja.')
]);
M('ÄI11', 5, [
  Q('Mitä anakronismi tarkoittaa?', ['asiaa, joka ei sovi kuvattuun aikakauteen, kuten rannekello antiikin Roomassa', 'kertomusta, joka etenee tarkasti aikajärjestyksessä alusta loppuun ilman takaumia', 'aikakauden tyypillistä tyyliä', 'vanhaa sanaa, joka on palannut käyttöön'], 2, 'Anakronismi voi olla virhe tai tietoinen tehokeino, esimerkiksi komediassa tai historiallisen aiheen nykyaikaistamisessa.')
]);
M('ÄI11', 6, [
  Q('Mitä kiasmi tarkoittaa?', ['ristikkäistä rakennetta, jossa sanat toistuvat käänteisessä järjestyksessä', 'sanan toistamista säkeiden alussa useita kertoja peräkkäin', 'kahden vastakkaisen sanan yhdistämistä, kuten "kuuma jää"', 'liioittelua'], 3, 'Esimerkiksi "Syö elääksesi, älä elä syödäksesi." Vastakohtien yhdistäminen on oksymoron.')
]);
M('ÄI12', 1, [
  Q('Missä virkkeessä kuin ja kun on käytetty oikein?', ['Hän on pidempi kuin minä, kun mittaamme.', 'Hän on pidempi kun minä, kuin mittaamme.', 'Hän on pidempi kun minä, kun mittaamme.', 'Hän on pidempi kuin minä, kuin mittaamme.'], 2, 'Kuin ilmaisee vertailua, kun aikaa tai ehtoa.')
]);
M('ÄI12', 2, [
  Q('Romaanin henkilö kertoo illanvietossa pitkän tarinan, joka muodostaa suurimman osan teoksesta. Mikä rakenne on kyseessä?', ['kehyskertomus', 'takauma, jossa kertoja palaa omaan lapsuuteensa ja kertoo sen tapahtumat aikajärjestyksessä', 'tajunnanvirta', 'epäluotettava kertoja'], 2, 'Kehyskertomuksessa tarina on upotettu toisen tarinan sisään, kuten Tuhannen ja yhden yön tarinoissa.')
]);
M('ÄI12', 3, [
  Q('Keskustelija perustelee ehdotustaan sillä, että se on "luonnollista". Mikä argumentointivirhe on kyseessä?', ['vetoaminen luonnollisuuteen', 'vetoaminen auktoriteettiin, koska luonto on kaikkien tuntema asiantuntija', 'olkiukko', 'kalteva pinta'], 2, 'Se, että jokin on luonnollista, ei vielä tee siitä hyvää tai oikeaa. Esimerkiksi monet myrkyt ovat luonnollisia.')
]);

/* ---------- Ruotsi, keskipitkä ---------- */
M('RUB11', 1, [
  Q('Et ymmärrä, mitä ruotsalainen sanoi. Mikä on luontevin tapa pyytää toistoa?', ['Förlåt, vad sa du?', 'Jag förstår allt mycket bra, tack så mycket!', 'Vad heter du?', 'Hur mycket kostar det?'], 1, 'Förlåt, vad sa du? = Anteeksi, mitä sanoit? Myös "Kan du säga det en gång till?" toimii.')
]);
M('RUB11', 2, [
  Q('Mikä on Närpiön ruotsinkielinen nimi?', ['Närpes', 'Nykarleby, joka on myös Pohjanmaalla', 'Jakobstad', 'Ekenäs'], 2, 'Närpiö (Närpes) on yksi Suomen ruotsinkielisimmistä kunnista. Nykarleby = Uusikaarlepyy, Jakobstad = Pietarsaari, Ekenäs = Tammisaari.')
]);
M('RUB11', 3, [
  Q('Mikä on sanan "en fot" (jalka) monikko?', ['fötter', 'fotar', 'foter', 'fots'], 2, 'Fot – fötter on epäsäännöllinen monikko, kuten bok – böcker ja hand – händer.')
]);
M('RUB11', 4, [
  Q('Täydennä: "Igår ___ jag ett långt brev till min mormor." (skriva)', ['skrev', 'skrivde', 'skriver', 'har skrivit'], 2, 'Skriva – skrev – skrivit on vahva verbi. Igår vaatii imperfektin.')
]);
M('RUB12', 1, [
  Q('Kuka on "min morfar"?', ['äitini isä', 'isäni isä, eli isoisä isän puolelta', 'enoni', 'isäpuoleni'], 2, 'Mor = äiti, far = isä: morfar = äidin isä, farfar = isän isä. Eno on morbror.')
]);
M('RUB12', 2, [
  Q('Mikä on "en fritidsgård"?', ['nuorisotalo', 'maatila, jossa vietetään kesälomaa', 'kuntosali', 'koulun piha'], 2, 'Fritid = vapaa-aika, gård = talo tai piha. Fritidsgård on nuorten vapaa-ajan paikka.')
]);
M('RUB12', 3, [
  Q('Mitä "en tvättmaskin" tarkoittaa?', ['pesukone', 'astianpesukone, joka pesee astiat', 'imuri', 'pyykkinaru'], 1, 'Tvätta = pestä (pyykkiä). Astianpesukone on diskmaskin ja imuri dammsugare.')
]);
M('RUB12', 4, [
  Q('Miten sanot ruotsiksi "minulla on kurkku kipeä"?', ['Jag har ont i halsen.', 'Jag har ont i magen, eftersom jag åt för mycket.', 'Jag är förkyld i huvudet.', 'Jag har halsen ont.'], 2, 'Ont i + kehonosan määräinen muoto: ont i halsen, ont i magen (vatsa), ont i huvudet (pää).')
]);
M('RUB12', 5, [
  Q('Mitä lyhenne "pga" tarkoittaa viestissä?', ['på grund av (jonkin vuoksi)', 'puhelin- ja verkkoyhteys katkeaa aina illalla', 'per gång (kerralla)', 'på gång (tulossa)'], 3, 'Pga = på grund av. Muita yleisiä: bl.a. = bland annat (muun muassa), t.ex. = till exempel.')
]);
M('RUB12', 6, [
  Q('Miten "k" ääntyy sanassa "kyrka"?', ['tj-äänteenä, koska sitä seuraa y', 'kovana k:na, koska k ääntyy ruotsissa aina samalla tavalla kuin suomessa', 'sj-äänteenä', 'se on äänetön'], 3, 'K ääntyy pehmeänä (tj) etuvokaalien e, i, y, ä, ö edellä: kyrka, köpa, kära. Takavokaalien edellä se on kova: katt, ko.')
]);
M('RUB12', 7, [
  Q('Lause alkaa sanalla "Ibland". Missä virkkeessä sanajärjestys on oikein?', ['Ibland äter jag frukost i skolan.', 'Ibland jag äter frukost i skolan.', 'Ibland jag frukost äter i skolan.', 'Ibland äter frukost jag i skolan.'], 2, 'Päälauseessa verbi on toisena (V2). Kun lause alkaa adverbilla, subjekti tulee heti verbin jälkeen.')
]);
M('RUB12', 8, [
  Q('Täydennä: "Vi har två ___ barn." (liten)', ['små', 'lilla', 'litet', 'lillar'], 2, 'Liten taipuu epäsäännöllisesti: en liten, ett litet, den lilla, små (monikko).')
]);
M('RUB13', 1, [
  Q('Mikä on Svenska folkpartiet (SFP)?', ['Suomen ruotsalainen kansanpuolue', 'Ruotsin suurin puolue, joka on johtanut maan hallitusta useimmiten', 'suomenruotsalainen sanomalehti', 'ruotsinkielinen yliopisto'], 2, 'RKP (SFP) ajaa erityisesti ruotsinkielisten asioita Suomessa.')
]);
M('RUB13', 2, [
  Q('Mitä "Färöarna" tarkoittaa?', ['Färsaaret', 'Ahvenanmaa, joka on Suomen itsehallinnollinen maakunta', 'Grönlanti', 'Islanti'], 2, 'Färsaaret (Färöarna) on Tanskaan kuuluva itsehallinnollinen saariryhmä. Ahvenanmaa = Åland, Grönlanti = Grönland, Islanti = Island.')
]);
M('RUB13', 3, [
  Q('Mitä "en bästsäljare" tarkoittaa?', ['myyntimenestys', 'paras myyjä, joka saa kaupassa kuukauden palkinnon', 'antikvariaatti', 'kirjakauppias'], 2, 'Bästsäljare on menestysteos, esimerkiksi kirja, jota myydään paljon.')
]);
M('RUB13', 4, [
  Q('Mitä "ett reportage" tarkoittaa?', ['juttua, jossa toimittaja kuvaa paikan päältä', 'lyhyt uutissähke, jossa on vain tärkeimmät faktat', 'lehden mainos', 'sarjakuva'], 2, 'Reportaasi kertoo tapahtumista ja ihmisistä elävästi ja usein pidemmin kuin uutinen.')
]);
M('RUB13', 5, [
  Q('Mitä "att faktagranska" tarkoittaa?', ['tarkistaa tietojen paikkansapitävyys', 'kirjoittaa tietokirja, jossa on paljon faktoja ja lähdeviitteitä', 'tehdä haku internetissä', 'lainata kirjastosta'], 2, 'Faktagranskning = faktantarkistus. Granska = tarkastaa.')
]);
M('RUB13', 6, [
  Q('Mitä "Huset målades i fjol" tarkoittaa?', ['Talo maalattiin viime vuonna.', 'Talo maalataan ensi vuonna, kun sää lämpenee.', 'Talo on maalattu.', 'Maalasin talon.'], 2, 'Målades on s-passiivin imperfekti: målas (maalataan) – målades (maalattiin). I fjol = viime vuonna.')
]);
M('RUB14', 1, [
  Q('Mitä "ett fjäll" tarkoittaa?', ['tunturi', 'järvi, joka on jäätynyt talvella', 'suo', 'saari'], 1, 'Fjäll = tunturi. Järvi on sjö, suo myr ja saari ö.')
]);
M('RUB14', 2, [
  Q('Mitä kaupan ovessa lukeva sana "Öppettider" tarkoittaa?', ['aukioloajat', 'tarjoukset, jotka ovat voimassa vain tämän viikon', 'sisäänkäynti', 'kassat'], 1, 'Öppettider = aukioloajat. Öppen = auki, stängd = suljettu.')
]);
M('RUB14', 3, [
  Q('Mitä "mångfald" tarkoittaa?', ['moninaisuus', 'monikulttuurinen ruokaravintola, jossa on monen maan ruokia', 'monikko', 'muuttoliike'], 2, 'Mångfald = moninaisuus, esimerkiksi kulturell mångfald.')
]);
M('RUB14', 4, [
  Q('Mitä "kommunalval" tarkoittaa?', ['kunnallisvaalit', 'kunnan valitsema virkamies, joka hoitaa koulujen asioita', 'kunnanvaltuusto', 'äänioikeus'], 2, 'Val = vaalit. Riksdagsval = eduskuntavaalit, rösträtt = äänioikeus.')
]);
M('RUB14', 5, [
  Q('Mitä "med andra ord" tarkoittaa tekstissä?', ['toisin sanoen', 'muiden ihmisten sanoin, eli lainaus toisesta tekstistä', 'lyhyesti', 'esimerkiksi'], 2, 'Med andra ord = toisin sanoen. Sillä selitetään edellinen asia uudelleen.')
]);
M('RUB14', 6, [
  Q('Täydennä: "Jag gick ut ___ det regnade." (vaikka)', ['fast', 'eftersom', 'därför', 'om'], 2, 'Fast ja trots att = vaikka. Eftersom = koska, om = jos.')
]);
M('RUB15', 1, [
  Q('Mitä "en lärling" tarkoittaa?', ['oppisopimusopiskelija', 'opettaja, joka opettaa ammattikoulussa käytännön aineita', 'rehtori', 'harjoittelupaikka'], 3, 'Lärling oppii ammatin työpaikalla. Harjoittelu on praktik.')
]);
M('RUB15', 2, [
  Q('Mitä "att söka in" tarkoittaa?', ['hakea opiskelupaikkaa', 'etsiä tietoa internetistä hakukoneella', 'kirjautua sisään', 'muuttaa sisään'], 2, 'Söka in till universitetet = hakea yliopistoon. Logga in = kirjautua sisään, flytta in = muuttaa sisään.')
]);
M('RUB15', 3, [
  Q('Mitä "meriter" tarkoittaa työhakemuksessa?', ['ansiot, kuten koulutus ja kokemus', 'virheet, joista hakija on oppinut aiemmissa työpaikoissaan', 'palkkatoive', 'suosittelijat'], 2, 'Meriter = ansiot. Referenser = suosittelijat, löneanspråk = palkkatoive.')
]);
M('RUB15', 4, [
  Q('Mitä "att vara sjukskriven" tarkoittaa?', ['olla sairauslomalla', 'kirjoittaa sairauskertomusta potilaasta lääkärinä', 'olla terve', 'olla lomalla'], 2, 'Sjukskriven = sairauslomalla lääkärin todistuksen perusteella.')
]);
M('RUB15', 5, [
  Q('Mitä "att gå back" tarkoittaa omassa taloudessa?', ['menot ovat tuloja suuremmat', 'säästää rahaa joka kuukausi pahan päivän varalle', 'maksaa velka takaisin', 'muuttaa takaisin kotiin'], 3, 'Gå back = tehdä tappiota. Gå plus = tehdä voittoa.')
]);
M('RUB15', 6, [
  Q('Täydennä: "Vi måste skynda ___, bussen går snart."', ['oss', 'sig', 'vi', 'er'], 2, 'Skynda sig on refleksiivinen: jag skyndar mig, vi skyndar oss, de skyndar sig.')
]);
M('RUB16', 1, [
  Q('Mitä "Hur har du det?" tarkoittaa?', ['Mitä sinulle kuuluu?', 'Mitä sinulla on mukanasi tänään laukussasi?', 'Mistä olet kotoisin?', 'Kuinka vanha olet?'], 1, 'Hur har du det? = Mitä kuuluu? Vastaus voi olla esimerkiksi "Bra, tack!"')
]);
M('RUB16', 2, [
  Q('Kaupassa haluat sovittaa housuja. Mitä kysyt?', ['Får jag prova byxorna?', 'Kan jag köpa byxorna för halva priset, eftersom de är fula?', 'Var är kassan?', 'Har ni kvitto?'], 2, 'Prova = sovittaa. Provrum = sovituskoppi.')
]);
M('RUB16', 3, [
  Q('Mitä "Tack för ordet" tarkoittaa puheenvuoron alussa?', ['Kiitos puheenvuorosta.', 'Kiitos sanakirjasta, jota sain lainata.', 'Kiitos kuuntelemisesta.', 'Hyvät naiset ja herrat.'], 2, 'Ordet = puheenvuoro. Kokouksissa ja väittelyissä kiitetään puheenjohtajaa puheenvuorosta.')
]);
M('RUB16', 4, [
  Q('Täydennä perustelu: "Jag är emot förslaget. Det är ___ alldeles för dyrt."', ['nämligen', 'därför att jag tycker så', 'men', 'eller'], 3, 'Nämligen = nimittäin. Se tuo perustelun edellä esitetylle kannalle.')
]);
M('RUB16', 5, [
  Q('Mitä puhekielen "jättebra" tarkoittaa?', ['tosi hyvä', 'jättiläismäinen, valtavan suuri kooltaan', 'melko huono', 'ihan ok'], 1, 'Jätte- vahvistaa sanaa puhekielessä: jättebra = tosi hyvä, jättekul = tosi kivaa.')
]);
M('RUB16', 6, [
  Q('Mitä "Du kan utveckla din röst" tarkoittaa palautteessa?', ['Voit kehittää ääntäsi.', 'Sinun pitää äänestää seuraavissa vaaleissa.', 'Äänesi on täydellinen.', 'Puhu hiljempaa.'], 2, 'Utveckla = kehittää, röst = ääni. Rösta = äänestää.')
]);
M('RUB17', 1, [
  Q('Mitä "fossilfri" tarkoittaa?', ['ilman fossiilisia polttoaineita', 'fossiileista tehty, kuten maaöljystä valmistettu muovi', 'kierrätetty', 'sähköllä toimiva'], 2, 'Fossilfri energi = fossiiliton energia, esimerkiksi tuuli- ja aurinkovoima.')
]);
M('RUB17', 2, [
  Q('Mitä "secondhand" tarkoittaa?', ['käytettynä ostettu', 'toinen käsi, eli henkilö, joka auttaa toista ihmistä', 'halpa uusi tuote', 'kierrätyspiste'], 1, 'Secondhandbutik = käytettyjen tavaroiden kauppa. Loppis = kirpputori.')
]);
M('RUB17', 3, [
  Q('Mitä "att dela ett inlägg" tarkoittaa?', ['jakaa julkaisu', 'kirjoittaa julkaisuun pitkä kommentti, jossa on paljon hymiöitä', 'poistaa julkaisu', 'tykätä julkaisusta'], 1, 'Dela = jakaa, inlägg = julkaisu. Gilla = tykätä, radera = poistaa.')
]);
M('RUB17', 4, [
  Q('Mitä "att hänga ut någon på nätet" tarkoittaa?', ['nolata joku julkisesti verkossa', 'roikkua puhelimella koko illan netissä kavereiden kanssa', 'lisätä kaveriksi', 'estää joku'], 3, 'Hänga ut = häpäistä julkisesti. Toisen kuvien tai tietojen levittäminen voi olla rikos.')
]);
M('RUB17', 5, [
  Q('Mitä sähköpostin kenttä "Ärende" tarkoittaa?', ['aihe', 'vastaanottaja, jolle viesti lähetetään', 'liite', 'lähettäjä'], 2, 'Ärende = asia, aihe. Mottagare = vastaanottaja, bilaga = liite, avsändare = lähettäjä.')
]);
M('RUB17', 6, [
  Q('Mitä "andraspråk" tarkoittaa?', ['toinen kieli, joka opitaan äidinkielen lisäksi', 'vieras kieli, jota ei ole koskaan opiskeltu koulussa', 'äidinkieli', 'murre'], 2, 'Svenska som andraspråk = ruotsi toisena kielenä. Modersmål = äidinkieli.')
]);
M('RUB18', 1, [
  Q('Täydennä: "Han berättade att han ___ i Sverige i två år." (asunut)', ['hade bott', 'har bott', 'bor', 'ska bo'], 3, 'Pluskvamperfekti (hade + supiini) kertoo, mitä oli tapahtunut ennen menneisyyden toista tapahtumaa.')
]);
M('RUB18', 2, [
  Q('Mitä "lillebror" tarkoittaa?', ['pikkuveli', 'isoveli, joka on perheen vanhin lapsi', 'serkku', 'pikkusisko'], 1, 'Lillebror = pikkuveli, storebror = isoveli, lillasyster = pikkusisko.')
]);
M('RUB18', 3, [
  Q('Mitä kyltin teksti "Tillträde förbjudet" tarkoittaa?', ['Pääsy kielletty', 'Tupakointi kielletty kaikissa sisätiloissa ja parvekkeilla', 'Sisäänkäynti', 'Varo koiraa'], 2, 'Tillträde = pääsy, förbjudet = kielletty. Ingång = sisäänkäynti, rökning förbjuden = tupakointi kielletty.')
]);

/* ---------- Englanti, pitkä ---------- */
M('ENA1', 1, [
  Q('You want to learn to speak more fluently. Which habit helps most?', ['talking in English regularly, even with mistakes', 'staying silent until your grammar is perfect, so that you never make any mistakes', 'only reading grammar rules', 'translating every sentence word for word'], 1, 'Sujuvuus kehittyy puhumalla. Virheet kuuluvat oppimiseen.')
]);
M('ENA1', 2, [
  Q('What does it mean to "skim" a text?', ['to read it quickly to get the main idea', 'to read every word slowly and look up all the unknown words in a dictionary', 'to copy it by hand', 'to translate it into Finnish'], 2, 'Skim = silmäillä pääajatus. Scan = etsiä tekstistä tiettyä tietoa.')
]);
M('ENA1', 3, [
  Q('Choose the correct form: "Every summer my family ___ a cottage in Lapland."', ['rents', 'is renting', 'rent', 'has renting'], 1, 'Toistuva tapa ilmaistaan preesensillä (present simple). Every summer kertoo tavasta.')
]);
M('ENA1', 4, [
  Q('We ___ each other for ten years, and we are still best friends.', ['have known', 'know', 'knew', 'are knowing'], 2, 'Menneisyydessä alkanut ja yhä jatkuva tila: present perfect + for. Know-verbiä ei yleensä käytetä kestomuodossa.')
]);
M('ENA1', 5, [
  Q('Choose the correct tag: "Let\'s go to the cinema, ___?"', ['shall we', 'don\'t we', 'won\'t you', 'aren\'t we'], 2, 'Let\'s-ehdotuksen perään tulee kysymyshäntä shall we.')
]);
M('ENA2', 1, [
  Q('Which of these countries has English as an official language?', ['Nigeria', 'Brazil', 'Egypt', 'Vietnam'], 2, 'Nigeriassa englanti on virallinen kieli. Brasiliassa puhutaan portugalia, Egyptissä arabiaa ja Vietnamissa vietnamia.')
]);
M('ENA2', 2, [
  Q('A British friend asks you to bring a "torch" on a camping trip. What should you bring?', ['a flashlight', 'a burning stick of wood that you can carry in your hand like in old films', 'a tent', 'a sleeping bag'], 2, 'Brittienglannin torch = amerikanenglannin flashlight (taskulamppu).')
]);
M('ENA2', 3, [
  Q('"I usually hang out with my friends at weekends." What does "hang out" mean?', ['spend time together', 'hang clothes outside to dry after washing them', 'go to work', 'argue'], 1, 'Hang out = hengailla, viettää aikaa.')
]);
M('ENA2', 4, [
  Q('Choose the correct verb: "The news ___ really good today."', ['is', 'are', 'were being', 'have'], 2, 'News on yksikössä taipuva, vaikka se päättyy s-kirjaimeen: the news is.')
]);
M('ENA2', 5, [
  Q('You hold the door open for someone, and they say "Cheers!" What do they mean?', ['Thanks.', 'Let\'s have a drink together to celebrate this moment.', 'Goodbye.', 'Hurry up.'], 2, 'Brittiläisessä puhekielessä cheers tarkoittaa usein kiitos. Maljaa kohotettaessa se tarkoittaa kippis.')
]);
M('ENA2', 6, [
  Q('"The café opens at seven on weekdays but not until ten on Sundays." When can you get coffee there at 8 a.m.?', ['on a Wednesday', 'on a Sunday, because the café opens early every day of the week', 'never', 'only on Saturdays'], 2, 'Arkisin kahvila aukeaa seitsemältä. Not until ten = vasta kymmeneltä.')
]);
M('ENA3', 1, [
  Q('The place and time in which a story happens is its', ['setting', 'climax, the most exciting moment near the end of the story', 'narrator', 'theme'], 1, 'Setting = tapahtumapaikka ja -aika. Narrator = kertoja, theme = teema.')
]);
M('ENA3', 2, [
  Q('A "sequel" is', ['a film or book that continues an earlier story', 'a scene that was cut from the final version of the film and shown later', 'the main actor', 'a film review'], 2, 'Sequel = jatko-osa. Prequel kertoo, mitä tapahtui ennen alkuperäistä tarinaa.')
]);
M('ENA3', 3, [
  Q('The exam was ___ than I had expected.', ['easier', 'more easy', 'easyer', 'most easy'], 1, 'Kaksitavuisen, y-loppuisen adjektiivin vertailumuoto saa päätteen -ier: easy – easier – easiest.')
]);
M('ENA3', 4, [
  Q('By the time we reached the cinema, the film ___.', ['had already started', 'already starts', 'has already started', 'was already starting since'], 2, 'Menneisyyden hetkeä aiemmin tapahtunut asia: past perfect (had + 3. muoto).')
]);
M('ENA3', 5, [
  Q('"To spill the beans" means', ['to reveal a secret', 'to make a mess in the kitchen while cooking dinner for friends', 'to waste money', 'to tell a lie'], 2, 'Spill the beans = paljastaa salaisuus, möläyttää.')
]);
M('ENA3', 6, [
  Q('"Although the painter was largely ignored during his lifetime, his works now sell for millions." What does the sentence suggest?', ['He became valued only after his death.', 'He was rich and famous during his whole life, and everybody knew his name.', 'His paintings are cheap today.', 'He sold millions of paintings.'], 2, 'Although ilmaisee vastakohtaa: elinaikana häntä ei huomattu, nyt teokset ovat arvokkaita.')
]);
M('ENA4', 1, [
  Q('An "editorial" is', ['an article that gives the newspaper\'s own opinion', 'a short news item about an accident or crime that happened yesterday', 'an advertisement', 'a letter from a reader'], 2, 'Editorial = pääkirjoitus. Lukijan mielipidekirjoitus on letter to the editor.')
]);
M('ENA4', 2, [
  Q('Which phrase admits a point before arguing against it?', ['Admittedly, …', 'As a result, …', 'For instance, …', 'In addition, …'], 2, 'Admittedly = myönnettäköön. As a result = sen seurauksena, for instance = esimerkiksi, in addition = lisäksi.')
]);
M('ENA4', 3, [
  Q('He ___ be at home – his car is in the driveway.', ['must', 'can\'t', 'mustn\'t', 'needn\'t'], 2, 'Must ilmaisee varmaa päätelmää: hänen täytyy olla kotona. Can\'t be = ei voi olla.')
]);
M('ENA4', 4, [
  Q('Choose the correct form: "The form must ___ in black ink."', ['be filled in', 'fill in', 'be filling in', 'filled in'], 2, 'Passiivi modaaliverbin kanssa: must be + 3. muoto. Lomake ei täytä itseään.')
]);
M('ENA4', 5, [
  Q('What is a "coalition government"?', ['a government formed by several parties together', 'a government that rules without a parliament and does not hold any elections', 'the opposition parties', 'a local council'], 2, 'Suomessa hallitukset ovat yleensä koalitiohallituksia, joissa on useita puolueita.')
]);
M('ENA4', 6, [
  Q('An ad says: "Buy one, get one free." What does it mean?', ['If you buy one item, you get a second one without paying.', 'Every customer can take one item from the shop without paying anything at all.', 'You can only buy one item per day.', 'The second item costs double.'], 2, 'BOGOF = buy one, get one free: kaksi yhden hinnalla.')
]);
M('ENA5', 1, [
  Q('What is a "placebo" in a medical study?', ['a fake treatment with no active substance', 'the strongest medicine that is given to the patients who are the most seriously ill', 'a side effect', 'a doctor\'s report'], 2, 'Lumelääkkeen avulla erotetaan lääkkeen todellinen vaikutus odotusten vaikutuksesta.')
]);
M('ENA5', 2, [
  Q('What does it mean that software is "open source"?', ['its code is public and can be used and modified', 'it is free of charge but nobody is allowed to see how it works inside', 'it only works online', 'it is made by the government'], 2, 'Open source = avoin lähdekoodi. Ilmainen ohjelma ei ole välttämättä avointa lähdekoodia.')
]);
M('ENA5', 3, [
  Q('Which sentence means that something will happen very soon?', ['The film is about to start.', 'The film started a long time ago, and it is almost over.', 'The film has started.', 'The film was starting.'], 2, 'Be about to + perusmuoto = olla juuri tekemässä jotakin, aivan pian.')
]);
M('ENA5', 4, [
  Q('If I ___ more time last year, I would have joined the team.', ['had had', 'have had', 'would have', 'had have'], 3, 'Kolmas konditionaali: if + past perfect, would have + 3. muoto. Had had on oikein.')
]);
M('ENA5', 5, [
  Q('Choose the most formal option: "The professor, ___ I interviewed, was very helpful."', ['whom', 'whose', 'which', 'what'], 3, 'Whom on objektimuoto, ja sitä käytetään muodollisessa kielessä. Arkikielessä sanotaan usein who.')
]);
M('ENA5', 6, [
  Q('"Could you look after my cat while I\'m away?" What does "look after" mean?', ['take care of', 'search for something you have lost', 'look at someone with admiration', 'forget about'], 1, 'Look after = huolehtia. Look for = etsiä, look up to = ihailla.')
]);
M('ENA5', 7, [
  Q('In an academic essay, which phrase best replaces "a lot of"?', ['a considerable number of', 'loads and loads of', 'tons of', 'heaps of'], 2, 'Akateemisessa tekstissä vältetään puhekielisiä määrän ilmauksia, kuten loads of ja tons of.')
]);
M('ENA6', 1, [
  Q('What is an "open day" at a university?', ['a day when anyone can visit and learn about studying there', 'a day when all the lectures are cancelled and students can stay at home to study', 'the first day of term', 'the day of the entrance exam'], 1, 'Open day = avoimien ovien päivä.')
]);
M('ENA6', 2, [
  Q('In a job interview you are asked about your weaknesses. Which answer is the most effective?', ['naming a real weakness and what you do to improve it', 'saying that you have no weaknesses at all and that you are perfect in every way', 'refusing to answer the question', 'listing as many weaknesses as possible'], 2, 'Rehellinen, kehitykseen keskittyvä vastaus osoittaa itsetuntemusta.')
]);
M('ENA6', 3, [
  Q('"I will call you tomorrow," he said. → He said that he ___ me the next day.', ['would call', 'will call', 'calls', 'has called'], 2, 'Epäsuorassa esityksessä will muuttuu muotoon would, kun johtolause on menneessä aikamuodossa.')
]);
M('ENA6', 4, [
  Q('I\'m looking forward ___ you next week.', ['to seeing', 'to see', 'seeing', 'for see'], 2, 'Look forward to + -ing: to on tässä prepositio, ei infinitiivin merkki.')
]);
M('ENA6', 5, [
  Q('A new employee is "on probation". What does it mean?', ['They are in a trial period at the start of the job.', 'They have broken the rules, and the police are watching them closely every day.', 'They are on holiday.', 'They have been promoted.'], 3, 'Probation (period) = koeaika. Rikosoikeudessa probation tarkoittaa ehdonalaista.')
]);
M('ENA6', 6, [
  Q('According to a job ad, the salary is negotiable. Which statement is true?', ['The pay can be discussed and agreed.', 'There is no salary because the job is voluntary and unpaid.', 'The salary is very high.', 'The salary is paid weekly.'], 2, 'Negotiable = neuvoteltavissa.')
]);
M('ENA6', 7, [
  Q('Which is the best subject line for an email applying for a job?', ['Application for the summer guide position', 'Hi!!! Please read this, it\'s really important for me', 'Job', 'No subject'], 2, 'Hyvä aiherivi kertoo lyhyesti ja asiallisesti, mitä viesti koskee.')
]);
M('ENA7', 1, [
  Q('What does "biodiversity" mean?', ['the variety of living things in an area', 'the use of biological fuels instead of oil in cars and in power plants', 'organic farming', 'a natural disaster'], 2, 'Biodiversity = luonnon monimuotoisuus.')
]);
M('ENA7', 2, [
  Q('What is "carbon capture"?', ['collecting carbon dioxide before it enters the air', 'a tax that companies pay for every tonne of coal that they burn in their factories', 'planting forests on farmland', 'a type of coal mine'], 3, 'Hiilidioksidin talteenotossa CO₂ kerätään esimerkiksi voimalan savukaasuista ja varastoidaan.')
]);
M('ENA7', 3, [
  Q('What does the "right to repair" mean?', ['consumers should be able to get their products fixed, for example with spare parts', 'shops must replace every broken product with a brand new one free of charge forever', 'repairing is forbidden', 'only the manufacturer may repair products'], 3, 'Korjausoikeus edellyttää esimerkiksi varaosien ja korjausohjeiden saatavuutta.')
]);
M('ENA7', 4, [
  Q('Prices rose sharply; ___, many families had to cut their spending.', ['consequently', 'whereas', 'despite', 'although'], 2, 'Consequently = siksi, seurauksena. Despite ja although ilmaisevat vastakohtaa, whereas vertailua.')
]);
M('ENA7', 5, [
  Q('Complete: "There is a growing ___ of climate issues among young people." (aware)', ['awareness', 'awareful', 'awarement', 'awarity'], 2, 'Pääte -ness muodostaa adjektiivista substantiivin: aware – awareness, kind – kindness.')
]);
M('ENA7', 6, [
  Q('"Fast fashion has made clothes cheaper than ever, yet the true cost is paid by workers and the environment." What is the writer\'s view?', ['Cheap clothes have hidden costs.', 'Fast fashion is good for everybody because clothes are now cheaper than ever before.', 'Workers are well paid.', 'Clothes should be more expensive in shops.'], 2, 'Yet tuo vastakohdan: halpa hinta ei kerro todellisia kustannuksia.')
]);
M('ENA7', 7, [
  Q('Which word is the most neutral way to describe someone who is careful with money?', ['thrifty', 'stingy', 'mean', 'tight-fisted'], 3, 'Thrifty on myönteinen tai neutraali (säästäväinen). Stingy, mean ja tight-fisted ovat kielteisiä (pihi, saita).')
]);
M('ENA8', 1, [
  Q('Which phrase is good for moving to the next part of a presentation?', ['Let\'s now turn to …', 'That\'s all, thank you very much for listening to me today.', 'To begin with, let me introduce myself.', 'Are there any questions?'], 2, 'Let\'s now turn to … siirtää esityksen seuraavaan osaan. To begin with sopii alkuun, That\'s all ja Are there any questions loppuun.')
]);
M('ENA8', 2, [
  Q('What does it mean to "play devil\'s advocate" in a discussion?', ['to argue for the opposite view to test the arguments', 'to behave badly on purpose so that the others get angry and leave the discussion', 'to agree with everyone', 'to stay silent'], 2, 'Paholaisen asianajaja esittää vastakkaisen kannan, vaikkei olisi itse sitä mieltä.')
]);
M('ENA8', 3, [
  Q('In which word is the "b" silent?', ['doubt', 'rubber', 'number', 'about'], 2, 'Doubt, debt, climb ja thumb: b ei äänny.')
]);
M('ENA8', 4, [
  Q('Which is the most diplomatic way to say "Your plan won\'t work"?', ['I\'m not sure the plan would work as it is.', 'Your plan is terrible, and I really can\'t understand why you even suggested it.', 'No way.', 'That\'s a stupid plan.'], 2, 'Diplomaattinen kieli pehmentää: I\'m not sure, would, as it is.')
]);
M('ENA8', 5, [
  Q('At a conference you want to end a conversation politely. What do you say?', ['It was great talking to you. I\'ll let you get on.', 'I\'m bored now, so I\'m going to talk to someone more interesting over there.', 'Bye.', 'Go away, please.'], 2, 'Small talkin lopettaminen kohteliaasti: kiitetään keskustelusta ja annetaan syy jatkaa.')
]);
M('ENA8', 6, [
  Q('A speaker says: "The bottom line is…" What follows?', ['the most important point', 'a long list of small details that are not very important', 'a joke', 'a question to the audience'], 2, 'The bottom line = olennaisin asia, lopputulos.')
]);
M('ENA8', 7, [
  Q('A friend writes: "Gonna be late, sry!" Which sentence says the same in formal style?', ['I apologise, but I will be late.', 'Sorry, gonna be a bit late, see you!', 'Late, sorry.', 'I am gonna be late, apologies.'], 2, 'Muodollisessa tyylissä vältetään lyhenteitä ja puhekieltä, kuten gonna ja sry.')
]);
M('ENA9', 1, [
  Q('Neither my brother nor my parents ___ coming to the party.', ['are', 'is', 'am', 'be'], 3, 'Neither … nor: verbi kongruoi lähemmän subjektin kanssa: my parents are.')
]);
M('ENA9', 2, [
  Q('"To be on the fence" means', ['to be unable to decide', 'to be in trouble with the police because of something illegal you have done', 'to feel very happy', 'to be outside'], 2, 'On the fence = kahden vaiheilla, päättämätön.')
]);
M('ENA9', 3, [
  Q('"The study, which followed 2,000 teenagers for five years, found no link between screen time and lower grades." What did the study find?', ['Screen time did not affect grades.', 'Teenagers who used screens a lot got much worse grades at school than others.', 'Teenagers use screens five hours a day.', 'The study lasted 2,000 days.'], 2, 'Found no link = ei löytänyt yhteyttä.')
]);

/* ---------- Englanti, lyhyt ---------- */
M('ENB31', 1, [
  Q('You meet someone for the first time in the morning. What do you say?', ['Nice to meet you.', 'See you later, have a good night and sleep well!', 'Good night.', 'Get well soon.'], 1, 'Nice to meet you = hauska tavata. Good night sanotaan illalla lähdettäessä tai nukkumaan mennessä.')
]);
M('ENB31', 2, [
  Q('How do you say 350 in English?', ['three hundred and fifty', 'thirty-five hundred and zero', 'three hundred fifteen', 'thirty-five'], 2, 'Brittienglannissa satojen jälkeen tulee and: three hundred and fifty.')
]);
M('ENB31', 3, [
  Q('Your sister\'s son is your', ['nephew', 'niece, who is your brother\'s or sister\'s daughter', 'cousin', 'uncle'], 2, 'Nephew = veljen- tai sisarenpoika, niece = veljen- tai sisarentytär.')
]);
M('ENB31', 4, [
  Q('"___ your parents at home now?" – "No, they aren\'t."', ['Are', 'Is', 'Am', 'Be'], 1, 'Monikon subjektin (your parents) kanssa käytetään are.')
]);
M('ENB31', 5, [
  Q('What colour do you get if you mix black and white?', ['grey', 'pink, which is made from red and white', 'brown', 'purple'], 1, 'Black + white = grey (amerikanenglannissa gray). Red + white = pink.')
]);
M('ENB32', 1, [
  Q('How do you say the date 24.12. in English?', ['the twenty-fourth of December', 'the twenty-four December', 'the fourth of December', 'the twenty-fourth of October'], 2, 'Päivämäärä sanotaan järjestysluvulla: the twenty-fourth of December tai December the twenty-fourth.')
]);
M('ENB32', 2, [
  Q('"Mansikka" in English is', ['strawberry', 'raspberry, a small red berry that grows on bushes', 'blueberry', 'cherry'], 1, 'Strawberry = mansikka, raspberry = vadelma, blueberry = mustikka, cherry = kirsikka.')
]);
M('ENB32', 3, [
  Q('Our neighbour ___ fresh eggs at the market on Saturdays.', ['sells', 'sell', 'sels', 'is sell'], 1, 'He/she/it-muodossa verbi saa päätteen -s: sell – sells.')
]);
M('ENB32', 4, [
  Q('You want to pay with a card. What do you ask?', ['Can I pay by card?', 'How much money do you have in your pocket today?', 'Where is the card?', 'Is this card yours?'], 1, 'Pay by card = maksaa kortilla. Pay in cash = maksaa käteisellä.')
]);
M('ENB32', 5, [
  Q('"___ you got a bike?" – "Yes, I have."', ['Have', 'Has', 'Do', 'Are'], 1, 'Have got -kysymys: Have you got …? Yes, I have.')
]);
M('ENB33', 1, [
  Q('"I go swimming twice a week." How often does the speaker go swimming?', ['two times a week', 'every day of the week, both in the morning and in the evening', 'once a week', 'every second week'], 1, 'Once = kerran, twice = kahdesti, three times = kolme kertaa.')
]);
M('ENB33', 2, [
  Q('"___ you speak French?" – "Only a little."', ['Can', 'Are', 'Does', 'Is'], 1, 'Can = osata, voida. Kysymys alkaa can-verbillä: Can you …?')
]);
M('ENB33', 3, [
  Q('"Go past the church and the museum is on your left." Where is the museum?', ['after the church, on the left side', 'inside the church, on the right side', 'before the church', 'behind you'], 2, 'Go past = mene ohi. On your left = vasemmalla puolellasi.')
]);
M('ENB33', 4, [
  Q('"What is Dad doing?" – "He ___ dinner in the kitchen."', ['is cooking', 'cooks', 'cook', 'are cooking'], 1, 'Juuri nyt tapahtuva asia ilmaistaan kestomuodolla: is + -ing.')
]);
M('ENB33', 5, [
  Q('"It\'s foggy today." What is the weather like?', ['It is difficult to see far.', 'It is very hot and the sun is shining all day long.', 'It is raining heavily.', 'It is snowing.'], 2, 'Fog = sumu, foggy = sumuinen.')
]);
M('ENB34', 1, [
  Q('Where do you usually keep milk at home?', ['in the fridge', 'in the bathroom, next to the shower and the towels', 'in the garage', 'under the bed'], 1, 'Fridge = jääkaappi. Freezer = pakastin.')
]);
M('ENB34', 2, [
  Q('We ___ the museum last Saturday.', ['visited', 'visit', 'visitted', 'visiting'], 1, 'Säännöllinen verbi saa imperfektissä päätteen -ed: visit – visited. Last Saturday kertoo menneestä.')
]);
M('ENB34', 3, [
  Q('She ___ a new jacket yesterday.', ['bought', 'buyed', 'buys', 'boughted'], 1, 'Buy on epäsäännöllinen verbi: buy – bought – bought.')
]);
M('ENB34', 4, [
  Q('"I\'ve got a sore throat." What hurts?', ['the throat', 'the back, especially after you have carried something heavy', 'the eyes', 'the foot'], 1, 'Sore throat = kurkkukipu. Backache = selkäkipu.')
]);
M('ENB34', 5, [
  Q('A message says: "My phone battery is almost dead. Call you later!" What does the writer mean?', ['The phone will soon switch off.', 'The writer is very ill and has to go to the hospital right now.', 'The writer has a new phone.', 'The writer is angry.'], 2, 'The battery is dead = akku on tyhjä. Call you later = soitan myöhemmin.')
]);
M('ENB35', 1, [
  Q('At the airport you have to show your passport and your', ['boarding pass', 'shopping list, so that you remember what to buy at the duty-free shop', 'library card', 'school report'], 2, 'Boarding pass = tarkastuskortti, jolla pääsee koneeseen.')
]);
M('ENB35', 2, [
  Q('"The bag is too heavy." – "Don\'t worry, I ___ carry it for you."', ['\'ll', '\'m going', 'am', 'was'], 2, 'Will (\'ll) ilmaisee hetkessä tehtyä päätöstä tai tarjousta auttaa.')
]);
M('ENB35', 3, [
  Q('This jacket costs 50 euros and that one costs 40 euros. That one is ___.', ['cheaper', 'more cheap', 'cheapest', 'the cheaper than'], 1, 'Cheap – cheaper – cheapest. Lyhyt adjektiivi saa vertailumuodossa päätteen -er.')
]);
M('ENB35', 4, [
  Q('The waiter asks: "Are you ready to order?" What does he want to know?', ['if you know what you want to eat', 'if you want to pay for the meal and leave the restaurant now', 'if you have a table', 'if you like the food'], 1, 'Order = tilata. Ready to order = valmis tilaamaan.')
]);
M('ENB35', 5, [
  Q('A sign at the airport says "Departures". What is it about?', ['flights that are leaving', 'flights that are arriving at the airport from other countries', 'lost luggage', 'the airport café'], 2, 'Departures = lähtevät lennot, arrivals = saapuvat lennot.')
]);
M('ENB36', 1, [
  Q('"Välitunti" in English is', ['break', 'lesson, which is the time when you study in class', 'homework', 'timetable'], 1, 'Break (brittienglanti) tai recess (amerikanenglanti) = välitunti.')
]);
M('ENB36', 2, [
  Q('A person who repairs cars is a', ['mechanic', 'pilot, who flies aeroplanes for an airline', 'cashier', 'farmer'], 1, 'Mechanic = mekaanikko. Cashier = kassamyyjä.')
]);
M('ENB36', 3, [
  Q('"Have you finished your homework?" – "Yes, I ___ it."', ['have just finished', 'just finish', 'have just finish', 'am just finished'], 2, 'Present perfect: have + 3. muoto. Just = juuri.')
]);
M('ENB36', 4, [
  Q('The cat is sitting ___ the two chairs.', ['between', 'among', 'under of', 'next'], 2, 'Between = kahden asian välissä. Among = useamman joukossa.')
]);
M('ENB36', 5, [
  Q('You write an email to your teacher. Which ending is best?', ['Best regards,', 'Love you lots, kisses!', 'See ya!!!', 'Bye bye, darling'], 1, 'Best regards tai Kind regards sopii asialliseen sähköpostiin.')
]);
M('ENB37', 1, [
  Q('Which animal can you see in Finnish forests?', ['a moose', 'a kangaroo, which lives mainly in Australia', 'a camel', 'a lion'], 1, 'Moose (amerikanenglanti) tai elk (brittienglanti) = hirvi.')
]);
M('ENB37', 2, [
  Q('You forgot your password. Which button do you click?', ['"Forgot password?"', '"Delete my account and all my photos forever"', '"Log out"', '"Share"'], 1, 'Forgot password? = Unohditko salasanan? Log out = kirjaudu ulos.')
]);
M('ENB37', 3, [
  Q('Tomorrow is Saturday, so I ___ get up early.', ['don\'t have to', 'mustn\'t', 'have to', 'must to'], 2, 'Don\'t have to = ei tarvitse. Mustn\'t = ei saa.')
]);
M('ENB37', 4, [
  Q('I have ___ friends in London, so I often visit them.', ['a few', 'a little', 'much', 'any'], 2, 'A few + laskettava monikko (muutama). A little + ainesana (vähän).')
]);
M('ENB37', 5, [
  Q('News in brief: "A local school has won a prize for planting 500 trees." What did the school do?', ['It planted trees.', 'It cut down 500 trees to build a new sports hall for the students.', 'It bought a forest.', 'It closed for the summer.'], 2, 'Planting = istuttaminen. Won a prize = voitti palkinnon.')
]);
M('ENB38', 1, [
  Q('"Itsenäisyyspäivä" in English is', ['Independence Day', 'Midsummer, the celebration of the longest day of the year in June', 'Christmas Eve', 'Labour Day'], 2, 'Suomen itsenäisyyspäivä on 6. joulukuuta.')
]);
M('ENB38', 2, [
  Q('A friend says: "This film is boring." You don\'t agree. What do you say?', ['Really? I think it\'s quite good.', 'Yes, you\'re right. It\'s the most boring film I have ever seen.', 'Me too.', 'So do I.'], 2, 'Erimielisyyden voi ilmaista kohteliaasti: Really? I think …')
]);
M('ENB38', 3, [
  Q('"Is this your phone?" – "No, it isn\'t ___. It\'s my sister\'s."', ['mine', 'my', 'me', 'I'], 1, 'Mine on itsenäinen omistuspronomini, jota käytetään ilman substantiivia.')
]);
M('ENB38', 4, [
  Q('I ___ in this town since I was five.', ['have lived', 'live', 'am living', 'lived'], 2, 'Since + menneisyyden ajankohta ja yhä jatkuva tila: present perfect.')
]);
M('ENB38', 5, [
  Q('"Volunteers are needed to help at the food bank on Saturdays." What is the text asking for?', ['people to help without pay', 'people who want to buy cheap food at the shop on Saturdays', 'money', 'food donations only'], 2, 'Volunteer = vapaaehtoinen. Food bank = ruoka-apu.')
]);
M('ENB39', 1, [
  Q('Yesterday we ___ at home because it was raining.', ['were', 'was', 'are', 'be'], 1, 'Be-verbin imperfekti: I/he/she/it was, we/you/they were.')
]);
M('ENB39', 2, [
  Q('"Apteekki" in English is', ['pharmacy', 'post office, where you send letters and parcels', 'hospital', 'bakery'], 1, 'Pharmacy (brittienglanniksi myös chemist\'s, amerikanenglanniksi drugstore) = apteekki.')
]);
M('ENB39', 3, [
  Q('A notice says: "The pool is closed for cleaning until 3 p.m." When can you swim?', ['after 3 p.m.', 'before 3 p.m., while the cleaners are still working in the pool', 'not today', 'only in the morning'], 2, 'Until 3 p.m. = kello 15 asti. Sen jälkeen allas aukeaa.')
]);

/* ---------- Historia (2. erä) ---------- */
M('HI1', 1, [
  Q('Mitä historiantutkimuksessa tarkoitetaan aikalaislähteellä?', ['lähdettä, joka on syntynyt tutkittavien tapahtumien aikaan', 'myöhemmin kirjoitettua tutkimusta tapahtumista', 'lähdettä, jonka on laatinut ammattihistorioitsija', 'arkeologista löytöä, jonka ikä on määritetty radiohiilellä'], 1, 'Aikalaislähde on peräisin samalta ajalta kuin tapahtumat. Se ei silti ole automaattisesti luotettava, vaan sitä arvioidaan lähdekritiikillä.'),
  Q('Miksi historiankirjoitus muuttuu, vaikka menneisyys ei muutu?', ['uudet lähteet, menetelmät ja kysymykset tuottavat uusia tulkintoja', 'vanhat tutkimukset hävitetään säännöllisesti arkistoista', 'historian tapahtumien päivämäärät tarkentuvat joka vuosikymmen', 'valtio päättää vaalien jälkeen, mitkä tulkinnat menneisyydestä opetetaan kouluissa'], 2, 'Historia on tulkintaa. Kun löytyy uusia lähteitä ja tutkijat kysyvät uusia kysymyksiä, käsitys menneisyydestä tarkentuu ja muuttuu.')
]);
M('HI1', 2, [
  Q('Miksi maanviljelyn omaksuminen lisäsi väestöä?', ['samalta alalta saatiin enemmän ravintoa kuin keräilemällä', 'viljaravinto oli monipuolisempaa kuin metsästäjien ravinto', 'tartuntataudit vähenivät, kun ihmiset asettuivat aloilleen', 'työtä tarvittiin vähemmän kuin metsästyksessä ja keräilyssä'], 2, 'Viljelyllä samalta maa-alalta voitiin ruokkia moninkertaisesti enemmän ihmisiä. Ravinto tosin yksipuolistui ja taudit lisääntyivät tiiviissä asutuksessa.'),
  Q('Mihin varhaisten jokilaaksokulttuurien kastelujärjestelmät johtivat yhteiskunnassa?', ['tarvittiin organisointia, mikä vahvisti keskushallintoa', 'yksittäiset perheet irtautuivat kylien yhteisöistä', 'paimentolaisuus yleistyi jokien varsilla', 'kaupankäynti naapurikansojen kanssa lakkasi, koska omaa ruokaa oli riittävästi'], 2, 'Laajat kastelukanavat vaativat työn johtamista ja vesivarojen jakamista. Tämä vahvisti hallitsijoiden ja virkamiesten asemaa esimerkiksi Mesopotamiassa ja Egyptissä.')
]);
M('HI1', 3, [
  Q('Mikä oli Silkkitien merkitys antiikin ja keskiajan maailmalle?', ['se yhdisti Kiinan, Keski-Aasian ja Välimeren kaupan ja kulttuurit', 'se oli Rooman valtakunnan rakentama sotilastie Kiinaan', 'sitä pitkin kulki pääasiassa orjakauppa Afrikasta Eurooppaan ja Lähi-itään', 'se oli meritie Intiasta Arabian niemimaan ympäri'], 1, 'Silkkitie oli kauppareittien verkosto. Sitä pitkin liikkuivat silkin ja mausteiden lisäksi uskonnot, keksinnöt ja myös taudit.')
]);
M('HI1', 4, [
  Q('Mitä Tordesillasin sopimuksella (1494) sovittiin?', ['uudet alueet jaettiin Espanjan ja Portugalin kesken', 'Espanja luovutti Pohjois-Amerikan siirtomaansa Englannille ja Ranskalle', 'orjakauppa kiellettiin Atlantilla', 'Portugali sai yksinoikeuden Kiinan kauppaan'], 2, 'Paavin välityksellä vedettiin raja, jonka länsipuoli kuului Espanjalle ja itäpuoli Portugalille. Siksi Brasiliassa puhutaan portugalia.'),
  Q('Mikä seuraus Euroopan ja Amerikan kohtaamisella oli Amerikan alkuperäisväestölle?', ['väestö romahti etenkin eurooppalaisten tuomien tautien vuoksi', 'väestö kasvoi uusien viljelykasvien ansiosta', 'alkuperäiskansat saivat eurooppalaisten valtioiden kansalaisuuden', 'alkuperäiskansojen kielet syrjäyttivät espanjan'], 1, 'Isorokko, tuhkarokko ja influenssa tappoivat suuren osan väestöstä, koska heillä ei ollut niille vastustuskykyä. Lisäksi väkivalta ja pakkotyö tuhosivat yhteisöjä.')
]);
M('HI1', 5, [
  Q('Mitä ludiitit vastustivat 1800-luvun alun Englannissa?', ['koneita, jotka veivät käsityöläisten työpaikat', 'naisten äänioikeutta', 'rautateiden rakentamista maaseudun peltojen halki', 'kirkon valtaa koulutuksessa'], 2, 'Ludiitit olivat tekstiilityöläisiä, jotka rikkoivat kutomakoneita. Sana tarkoittaa nykyään yleisemmin uutta tekniikkaa vastustavaa.')
]);
M('HI1', 6, [
  Q('Mitä Bretton Woodsin järjestelmä (1944) tarkoitti maailmantaloudelle?', ['kiinteitä valuuttakursseja, joiden ankkurina oli dollari', 'kaikkien tullien ja kaupan esteiden poistamista Euroopan maiden välillä', 'yhteisen valuutan käyttöönottoa länsimaissa', 'kultakannan lopullista hylkäämistä'], 3, 'Valuutat sidottiin dollariin ja dollari kultaan. Samalla perustettiin Kansainvälinen valuuttarahasto ja Maailmanpankki. Järjestelmä purkautui 1970-luvun alussa.')
]);
M('HI2', 1, [
  Q('Mitä tarkoitetaan valtatasapainolla kansainvälisessä politiikassa?', ['mikään valtio tai liittouma ei pääse ylivoimaiseksi', 'kaikilla valtioilla on yhtä suuri armeija', 'suurvallat päättävät asiat yksimielisesti', 'pienet valtiot ovat aina puolueettomia'], 2, 'Valtatasapainossa valtiot liittoutuvat niin, että yksikään ei voi hallita muita. Ajatus ohjasi Euroopan politiikkaa Wienin kongressista lähtien.'),
  Q('Mikä on realismin keskeinen ajatus kansainvälisessä politiikassa?', ['valtiot tavoittelevat omaa turvallisuuttaan ja valtaansa', 'kansainväliset järjestöt ja niiden sopimukset ohjaavat valtioiden toimintaa', 'kauppa tekee sodat mahdottomiksi', 'yhteiset arvot ratkaisevat valtioiden päätökset'], 2, 'Realismin mukaan maailmassa ei ole valtioiden yläpuolista valtaa, joten valtiot huolehtivat itse turvallisuudestaan. Liberalismi taas korostaa yhteistyötä ja instituutioita.')
]);
M('HI2', 3, [
  Q('Mikä oli Kansainliiton keskeinen heikkous?', ['Yhdysvallat ei liittynyt, eikä liitolla ollut omaa sotavoimaa', 'se kielsi jäseniltään kaikki asevoimat', 'siihen kuului vain voittajavaltioita', 'sen päätökset tehtiin yksinkertaisella enemmistöllä ilman suurvaltojen veto-oikeutta'], 2, 'Kansainliitto perustettiin 1920 rauhan turvaamiseksi. Ilman Yhdysvaltoja ja tehokkaita pakotteita se ei pystynyt estämään Japanin, Italian ja Saksan hyökkäyksiä.'),
  Q('Mikä käynnisti vuoden 1929 suuren laman?', ['New Yorkin pörssiromahdus', 'ensimmäisen maailmansodan sotakorvausten maksun loppuminen', 'Saksan inflaatio vuonna 1923', 'Neuvostoliiton viljavienti länteen'], 1, 'Lokakuun 1929 pörssiromahdus aloitti pankkikriisien ja työttömyyden kierteen. Lama levisi lainojen ja kaupan kautta lähes koko maailmaan.')
]);
M('HI2', 4, [
  Q('Mikä oli Molotov–Ribbentrop-sopimuksen salaisen lisäpöytäkirjan sisältö?', ['Itä-Euroopan jako Saksan ja Neuvostoliiton etupiireihin', 'Saksan ja Neuvostoliiton yhteinen hyökkäys Britanniaan ja sen siirtomaihin', 'Puolan itsenäisyyden takaaminen', 'juutalaisten siirtäminen Neuvostoliittoon'], 2, 'Elokuun 1939 hyökkäämättömyyssopimuksen salaisessa pöytäkirjassa muun muassa Suomi, Baltian maat ja Itä-Puola merkittiin Neuvostoliiton etupiiriin.')
]);
M('HI2', 6, [
  Q('Mitä Intian ja Pakistanin itsenäistyminen 1947 aiheutti?', ['suuren väestönsiirron ja väkivallan uskontoryhmien välillä', 'Intian liittymisen Neuvostoliiton liittolaiseksi', 'Britannian siirtomaavallan jatkumisen Pakistanissa vielä vuosikymmeniä', 'kastijärjestelmän lakkauttamisen'], 2, 'Jako uskonnon perusteella pakotti miljoonat hindut, muslimit ja sikhit pakenemaan. Väkivallassa kuoli satojatuhansia ihmisiä.')
]);
M('HI3', 1, [
  Q('Miksi vuoden 1863 valtiopäivät olivat merkittävät?', ['valtiopäivät kokoontuivat ensimmäistä kertaa yli 50 vuoteen', 'niissä säädettiin yleinen äänioikeus', 'niissä Suomi julistautui itsenäiseksi', 'niissä lakkautettiin säätyjärjestelmä ja perustettiin yksikamarinen eduskunta'], 2, 'Aleksanteri II kutsui valtiopäivät koolle 1863. Sen jälkeen ne kokoontuivat säännöllisesti, ja lainsäädäntöä uudistettiin laajasti.'),
  Q('Mikä seuraus oli kunnallishallinnon erottamisella seurakunnista 1860-luvulla?', ['maalaiskunnat ja kaupungit saivat omat päätöselimensä', 'kirkko menetti oikeuden pitää väestökirjanpitoa ja vihkiä avioliittoja', 'kunnat alkoivat maksaa pappien palkat', 'kirkollisvero lakkautettiin'], 3, 'Kunnallisasetukset (maalaiskunnat 1865, kaupungit 1873) loivat paikallisen itsehallinnon, joka oli erillään seurakunnan hallinnosta.')
]);
M('HI3', 2, [
  Q('Miten Neuvosto-Venäjä suhtautui Suomen itsenäisyysjulistukseen?', ['kansankomissaarien neuvosto tunnusti itsenäisyyden 31.12.1917', 'se kieltäytyi tunnustamasta itsenäisyyttä vuoteen 1920 asti', 'se tunnusti itsenäisyyden vasta Tarton rauhassa', 'se tunnusti vain Suomen punaisen hallituksen'], 2, 'Leninin johtama kansankomissaarien neuvosto tunnusti itsenäisyyden vuodenvaihteessa. Pian sen jälkeen tunnustuksen antoivat mm. Ranska, Ruotsi ja Saksa.'),
  Q('Mikä oli sisällissodan jälkeisten vankileirien suurin kuolinsyy?', ['nälkä ja taudit', 'teloitukset taisteluiden aikana', 'pakkotyö Venäjällä', 'pakomatkalla sattuneet onnettomuudet'], 2, 'Vankileireillä kuoli vuonna 1918 noin 12 000 ihmistä, useimmat aliravitsemukseen ja tauteihin kuten espanjantautiin ja lavantautiin.')
]);
M('HI3', 3, [
  Q('Mitä Tarton rauhassa 1920 sovittiin?', ['Suomen ja Neuvosto-Venäjän rajasta; Petsamo liitettiin Suomeen', 'Itä-Karjalan liittämisestä Suomeen', 'Suomen ja Ruotsin rajasta Ahvenanmaalla ja Tornionjoella', 'Suomen liittymisestä Kansainliittoon'], 2, 'Tarton rauha vahvisti itärajan. Suomi sai Petsamon ja jäämerelle pääsyn, mutta luopui Repolan ja Porajärven pitäjistä.'),
  Q('Mitä kieltolaki (1919–1932) Suomessa kielsi?', ['alkoholijuomien valmistuksen ja myynnin', 'tupakan myynnin ja mainonnan alle 18-vuotiaille', 'työskentelyn sunnuntaisin', 'kommunistisen puolueen toiminnan'], 1, 'Kieltolaki lisäsi salakuljetusta ja trokausta. Se kumottiin kansanäänestyksen jälkeen, ja Alko perustettiin 1932.')
]);
M('HI3', 4, [
  Q('Miksi Suomi hakeutui Saksan rinnalle ennen jatkosotaa?', ['se pelkäsi uutta Neuvostoliiton hyökkäystä ja halusi tukea', 'Saksa uhkasi miehittää Suomen', 'Suomen eduskunta oli natsienemmistöinen', 'Britannia vaati Suomea liittymään Saksan puolelle sotaan'], 2, 'Välirauhan aikana Neuvostoliiton painostus jatkui. Saksa näytti ainoalta tukijalta, ja saksalaisjoukkojen kauttakulku sovittiin 1940.'),
  Q('Mitä Lapin sota (1944–1945) oli?', ['Suomen sotaa saksalaisjoukkojen karkottamiseksi Lapista', 'Neuvostoliiton hyökkäystä Pohjois-Suomeen Petsamon kautta', 'Ruotsin ja Suomen rajakiistaa', 'Norjan vastarintaliikkeen sotaa Suomessa'], 1, 'Välirauhan ehtojen mukaan Suomen piti ajaa saksalaiset maasta. Vetäytyessään saksalaiset polttivat suuren osan Lapin rakennuksista.')
]);
M('HI3', 5, [
  Q('Mitä YYA-sopimus (1948) velvoitti Suomea tekemään?', ['puolustamaan aluettaan, jos Saksa tai sen liittolainen hyökkää sen kautta', 'liittymään Varsovan liittoon', 'sijoittamaan pysyvästi Neuvostoliiton joukkoja ja tukikohtia maahan', 'luopumaan omasta armeijasta'], 2, 'Ystävyys-, yhteistoiminta- ja avunantosopimus sitoi Suomen torjumaan hyökkäyksen Neuvostoliittoa vastaan Suomen alueen kautta, tarvittaessa Neuvostoliiton avulla.'),
  Q('Mitä yöpakkasilla (1958) tarkoitetaan?', ['Neuvostoliiton painostusta, joka kaatoi Fagerholmin hallituksen', 'kovaa talvea, joka aiheutti nälänhädän', 'Suomen ja Ruotsin välistä kauppakiistaa', 'presidentti Kekkosen virkakauden jatkamista eduskunnan säätämällä poikkeuslailla'], 2, 'Neuvostoliitto vastusti hallitusta, johon kuului sen vastustamia poliitikkoja. Se jäädytti kaupan ja kutsui lähettiläänsä pois, ja hallitus erosi.')
]);
M('HI3', 6, [
  Q('Mitä 1990-luvun alun lama aiheutti Suomessa?', ['suurtyöttömyyden ja pankkikriisin', 'markan liittämisen dollariin', 'Suomen eron EFTAsta ilman korvaavaa sopimusta', 'hyvinvointipalvelujen lakkauttamisen kokonaan'], 1, 'Neuvostokaupan romahdus, velkaantuminen ja korkea korko johtivat laajaan työttömyyteen. Valtio tuki pankkeja miljardeilla.'),
  Q('Miksi peruskoulu-uudistus (1970-luku) oli tärkeä?', ['se antoi kaikille saman pohjakoulutuksen asuinpaikasta riippumatta', 'se lakkautti lukiot ja ammattikoulut ja pidensi oppivelvollisuutta', 'se teki yliopisto-opinnoista pakollisia', 'se siirsi koulut kirkon hallintaan'], 2, 'Peruskoulu korvasi kansakoulun ja oppikoulun rinnakkaisjärjestelmän. Uudistuksen tavoite oli koulutuksellinen tasa-arvo.')
]);
M('HI4', 1, [
  Q('Mikä oli Ateenan demokratian keskeinen rajoitus?', ['naiset, orjat ja muukalaiset eivät saaneet osallistua', 'vain ylimystö sai äänestää', 'kokous kokoontui vain sodan aikana', 'kansankokouksen päätökset vahvisti aina Ateenan kuningas'], 1, 'Ateenan suora demokratia koski vain täysivaltaisia miespuolisia kansalaisia. Suuri osa väestöstä jäi päätöksenteon ulkopuolelle.')
]);
M('HI4', 2, [
  Q('Mikä oli Rooman tasavallan senaatin asema?', ['ylimystön neuvosto, jolla oli suuri vaikutusvalta politiikkaan', 'kansan suoraan valitsema lakia säätävä kokous', 'keisarin henkivartiokunta', 'pappien kokous, joka valitsi ylipapin ja päätti uskonnollisista juhlista'], 2, 'Senaatti koostui entisistä virkamiehistä ja ylimystöstä. Se ohjasi ulkopolitiikkaa ja raha-asioita, vaikka virallisesti se antoi vain neuvoja.'),
  Q('Mitä Milanon ediktillä vuonna 313 säädettiin?', ['kristityt saivat harjoittaa uskontoaan vapaasti', 'kristinuskosta tuli Rooman ainoa sallittu uskonto', 'Rooma jaettiin itäiseen ja läntiseen osaan', 'pakanalliset temppelit suljettiin'], 2, 'Keisari Konstantinus salli kristinuskon. Valtionuskonnoksi siitä tuli vasta Theodosiuksen aikana 380-luvulla.')
]);
M('HI4', 3, [
  Q('Mikä oli luostareiden merkitys keskiajan kulttuurille?', ['ne säilyttivät ja kopioivat antiikin ja kirkon tekstejä', 'ne olivat kuninkaiden sotilastukikohtia', 'ne ylläpitivät kaupankäyntiä rahoittavia pankkeja ja rahanvaihtoa', 'ne kielsivät kaiken kirjallisen työn'], 1, 'Munkit kopioivat käsikirjoituksia, pitivät kouluja ja kehittivät maataloutta. Ilman luostareita moni antiikin teksti olisi kadonnut.'),
  Q('Miksi Bagdadin Viisauden talo oli tärkeä?', ['siellä käännettiin ja kehitettiin kreikkalaista tiedettä arabiaksi', 'se oli abbasidikalifien sotilaskoulu', 'se oli islamin pyhin moskeija', 'se oli ristiretkeläisten Jerusalemiin perustama kirjasto'], 2, 'Abbasidiajan Bagdadissa käännettiin kreikkalaisia, persialaisia ja intialaisia teoksia. Myöhemmin tieto siirtyi arabian kautta Eurooppaan.')
]);
M('HI4', 5, [
  Q('Mikä on romantiikan tyypillinen piirre 1800-luvun taiteessa?', ['tunteiden, luonnon ja kansallisen menneisyyden korostaminen', 'järjen ja tarkan symmetrian ihannointi', 'arkisen työläiselämän ja kaupunkien valokuvamainen kuvaus', 'antiikin sääntöjen tarkka noudattaminen'], 2, 'Romantiikka reagoi valistuksen järkeisuskoon. Se ihannoi tunteita, luontoa ja kansanperinnettä, mikä tuki myös kansallisuusaatetta.')
]);
M('HI4', 6, [
  Q('Mikä oli ekspressionismin tavoite taiteessa?', ['ilmaista sisäisiä tunteita vääristämällä muotoja ja värejä', 'jäljentää luontoa mahdollisimman tarkasti', 'kuvata valon ja värien vaihtelua ulkona nopeasti maalaamalla', 'palata keskiajan uskonnolliseen taiteeseen'], 2, 'Ekspressionismi, esimerkiksi Munchin Huuto, korosti tunnetta todellisuuden kuvaamisen sijaan.'),
  Q('Mitä postmodernismi kyseenalaistaa?', ['yhden kaikenkattavan totuuden ja suuret kertomukset', 'tieteellisen tutkimuksen julkisen rahoituksen ja yliopistojen aseman', 'demokratian ja vaalit', 'taiteen yksityisen omistuksen'], 3, 'Postmodernismi korostaa näkökulmien moninaisuutta ja leikittelee tyyleillä. Se epäilee "suuria kertomuksia", kuten ajatusta jatkuvasta edistyksestä.')
]);
M('HI5', 1, [
  Q('Miksi Suomen kivikautiset asuinpaikat sijaitsevat nykyään usein kaukana rannasta?', ['maankohoaminen on nostanut muinaiset rannat ylemmäs', 'kivikauden ihmiset välttelivät vesistöjä', 'merenpinta on noussut jääkauden jälkeen', 'asuinpaikat siirrettiin myöhemmin sisämaahan tulvien vuoksi'], 2, 'Jääkauden jälkeen maa on kohonnut, ja muinaiset rantaviivat ovat nyt kymmeniä metrejä merenpinnan yläpuolella. Siksi rannan korkeus auttaa ajoittamaan asuinpaikkoja.'),
  Q('Mistä Suomen pronssikauden rannikkoasutuksen tunnistaa maisemassa?', ['rannikon röykkiöhaudoista eli hiidenkiukaista', 'kalliomaalauksista sisävesien rannoilla', 'jatulintarhoista eli rantakallioille kootuista kivilabyrinteistä', 'linnavuorten puulinnoista'], 2, 'Pronssikaudella rannikon ylimpiin kohtiin koottiin kivistä hautaröykkiöitä. Esimerkiksi Sammallahdenmäki on maailmanperintökohde.')
]);
M('HI5', 2, [
  Q('Mikä oli Turun tuomiokirkon merkitys keskiajan Suomessa?', ['piispanistuin ja hengellisen hallinnon keskus', 'Ruotsin kuninkaan asuinlinna', 'Hansa-liiton kauppakonttori', 'Novgorodin kauppiaiden tulliasema ja varasto'], 1, 'Turku oli piispan istuin 1200-luvulta lähtien. Kirkko oli tärkeä hallinnon, koulutuksen ja kulttuurin keskus.'),
  Q('Mitä maaoikeus ja kaupunkioikeus olivat?', ['Ruotsin valtakunnan yhteisiä lakikokoelmia 1300-luvulta', 'kirkon asettamia veroja', 'Novgorodin hallinnon lakeja Karjalassa', 'kuninkaan henkilökohtaisia maalahjoituksia aatelille ja luostareille'], 3, 'Maunu Eerikinpojan maanlaki (n. 1350) ja kaupunkilaki yhtenäistivät oikeudenkäyttöä koko valtakunnassa, myös Suomessa.')
]);
M('HI5', 4, [
  Q('Miksi Turun akatemia perustettiin 1640?', ['kouluttamaan pappeja ja virkamiehiä valtakunnan tarpeisiin', 'kouluttamaan upseereita ja insinöörejä Venäjää vastaan käytävään sotaan', 'kääntämään Raamattua suomeksi', 'tutkimaan Lapin luonnonvaroja'], 2, 'Suurvalta tarvitsi koulutettuja virkamiehiä ja pappeja. Akatemia on Helsingin yliopiston edeltäjä.'),
  Q('Mitä isoviha tarkoittaa?', ['Venäjän miehitystä Suomessa suuren Pohjan sodan aikana', 'nälkävuosia 1690-luvulla', 'ruttoepidemiaa Turussa', 'Ruotsin ja Tanskan välistä sotaa Suomen rannikolla'], 1, 'Vuosina 1713–1721 Venäjä miehitti Suomen. Väkivalta, vangitseminen ja pako jättivät pitkät jäljet, erityisesti Pohjanmaalle.')
]);
M('HI5', 5, [
  Q('Mitä Anjalan liitto (1788) tavoitteli?', ['upseerit vastustivat Kustaa III:n sotaa ja halusivat rauhaa Venäjän kanssa', 'talonpojat vaativat lisää edustusta valtiopäiville', 'porvaristo vaati Turun tekemistä koko valtakunnan pääkaupungiksi ja kauppavapautta', 'papisto vastusti uskonnonvapautta'], 3, 'Suomalaiset upseerit lähettivät keisarinnalle kirjeen rauhan puolesta. Kuningas käytti tapausta vahvistaakseen omaa valtaansa.'),
  Q('Miksi Haminan rauha (1809) oli Suomen historian käännekohta?', ['Ruotsi luovutti Suomen Venäjälle', 'Suomi itsenäistyi Ruotsista', 'Venäjä palautti Viipurin Ruotsille', 'Ruotsi ja Venäjä jakoivat Lapin'], 1, 'Suomen sodan päätteeksi Suomi siirtyi Venäjän yhteyteen. Jo Porvoon valtiopäivillä samana vuonna Suomesta tuli autonominen suuriruhtinaskunta.')
]);
M('HI5', 6, [
  Q('Miksi Helsinki tehtiin pääkaupungiksi 1812?', ['se oli lähempänä Pietaria ja kauempana Ruotsin vaikutuksesta', 'Turku oli tuhoutunut Suomen sodan taisteluissa lähes kokonaan', 'Helsingissä oli Suomen ainoa satama', 'keisari halusi asua Viaporissa'], 2, 'Keisari halusi pääkaupungin lähemmäs Pietaria. Turun palo 1827 siirsi myös yliopiston Helsinkiin.'),
  Q('Mitä J. V. Snellmanin toiminta tavoitteli?', ['suomen kielen nostamista sivistyksen ja hallinnon kieleksi', 'Suomen liittämistä takaisin Ruotsiin', 'venäjän kielen nostamista hallinnon ja koulujen kieleksi', 'kirkon ja valtion erottamista'], 1, 'Snellman korosti kansallista kieltä ja sivistystä. Vuoden 1863 kieliasetus aloitti suomen kielen siirtymisen viralliseksi kieleksi.')
]);
M('HI6', 2, [
  Q('Mikä on konfutselaisuuden keskeinen ajatus?', ['yhteiskunnan harmonia, perhesuhteet ja vanhempien kunnioitus', 'jälleensyntymän kierteestä vapautuminen', 'yhden jumalan palvonta ja profeetan opetusten tarkka seuraaminen', 'kastijärjestelmän ylläpitäminen'], 2, 'Kungfutsen opetus korosti hierarkkisia suhteita, kuten vanhemman ja lapsen tai hallitsijan ja alamaisen, sekä sivistystä ja virkakoulutusta.')
]);
M('HI6', 3, [
  Q('Miksi Jerusalem on monelle uskonnolle tärkeä?', ['se on pyhä kaupunki juutalaisille, kristityille ja muslimeille', 'se on islamin ainoa pyhä kaupunki', 'se oli Rooman valtakunnan itäisen osan pääkaupunki', 'se on hindulaisuuden syntypaikka'], 1, 'Jerusalemissa ovat Länsimuuri, Pyhän haudan kirkko ja Kalliomoskeija. Kaupungin asema on yhä kiistelty.'),
  Q('Mitä Ottomaanien valtakunnan millet-järjestelmä tarkoitti?', ['uskonnolliset yhteisöt saivat hoitaa omia asioitaan', 'kaikki alamaiset pakotettiin kääntymään islamiin', 'valtakunta jaettiin kieliryhmien mukaisiin osavaltioihin', 'ulkomaalaiset kauppiaat saivat verovapauden'], 3, 'Kristityt ja juutalaiset muodostivat omia yhteisöjään, joilla oli oma johto ja oikeus esimerkiksi avioliittoasioissa, kunhan ne maksoivat veroa.')
]);
M('HI6', 4, [
  Q('Mikä oli Malin kuningaskunnan vaurauden perusta keskiajalla?', ['kulta- ja suolakauppa Saharan poikki', 'orjakauppa Atlantin yli', 'öljyn vienti Eurooppaan', 'puuvillaviljely ja sen vienti Niilin laaksosta'], 2, 'Mansa Musan aikana 1300-luvulla Mali oli tunnettu kullastaan. Timbuktusta tuli kaupan ja islamilaisen oppineisuuden keskus.')
]);
M('HI6', 5, [
  Q('Mistä inkojen valtakunta tunnetaan?', ['laajasta tieverkosta ja solmunarukirjanpidosta (quipu)', 'kuvakirjoituksesta ja kalenterista, jonka väitettiin päättyvän 2012', 'Tenochtitlánin saarikaupungista', 'rautatyökaluista ja hevosarmeijasta'], 2, 'Inkat hallitsivat Andeilla teillä, varastoilla ja quipu-naruilla. Tenochtitlán oli atsteekkien kaupunki.')
]);
M('HI6', 6, [
  Q('Mikä on inuiittien perinteinen elinkeino?', ['merinisäkkäiden ja karibun metsästys sekä kalastus', 'poronhoito ja maanviljely', 'riisinviljely ja karjanhoito', 'kaupankäynti turkiksilla eurooppalaisten kauppiaiden kanssa'], 1, 'Arktinen ympäristö ei salli viljelyä, joten inuiitit elivät hylkeen-, valaan- ja karibunpyynnistä. Poronhoito on saamelaisten perinteinen elinkeino.')
]);
M('HI7', 1, [
  Q('Miksi kaupungistuminen kiihtyi 1800-luvulla Euroopassa?', ['tehtaat tarjosivat työtä ja maaseudulla oli liikaväestöä', 'maaseudulla kiellettiin asuminen', 'kaupungeissa ei ollut tauteja', 'valtio maksoi kaupunkiin muuttajille palkkion ja asunnon'], 1, 'Maatalous ei elättänyt kasvavaa väestöä, ja teollisuus tarvitsi työvoimaa. Kaupungeissa asumisolot olivat aluksi kurjat.')
]);
M('HI7', 2, [
  Q('Mikä yhdistää Wienin kongressia (1815) ja YK:n perustamista (1945)?', ['suursodan jälkeen pyrittiin luomaan pysyvä rauhanjärjestys', 'molemmat jakoivat Afrikan siirtomaat', 'molemmat kielsivät ydinaseet', 'molemmissa Venäjä jätettiin kokonaan neuvottelujen ulkopuolelle'], 2, 'Napoleonin sotien ja toisen maailmansodan jälkeen voittajat rakensivat järjestelmän, jolla sodat pyrittiin estämään.'),
  Q('Mikä päätti kylmän sodan?', ['Itä-Euroopan kommunististen hallintojen kaatuminen ja Neuvostoliiton hajoaminen', 'Yhdysvaltojen tappio Vietnamissa', 'Kuuban ohjuskriisin ratkeaminen', 'Kiinan liittyminen NATOon'], 1, 'Berliinin muuri murtui 1989 ja Neuvostoliitto hajosi 1991. Kahden suurvallan vastakkainasettelu päättyi.')
]);
M('HI7', 3, [
  Q('Miten Suomen ulkopoliittinen asema muuttui 1990-luvulla?', ['Suomi liittyi Euroopan unioniin 1995', 'Suomi liittyi NATOon 1992', 'Suomi solmi uuden YYA-sopimuksen Venäjän kanssa', 'Suomi erosi YK:sta'], 1, 'Neuvostoliiton hajottua YYA-sopimus päättyi ja Suomi haki EU:n jäsenyyttä. NATOon Suomi liittyi vasta 2023.')
]);
/* ---------- Yhteiskuntaoppi (2. erä) ---------- */
M('YH1', 1, [
  Q('Mitä huoltosuhde kuvaa?', ['kuinka monta työvoiman ulkopuolista on yhtä työllistä kohden', 'kuinka monta lasta perheissä on keskimäärin', 'kuinka suuri osa väestöstä on eläkkeellä', 'kuinka paljon hyvinvointialueet käyttävät rahaa vanhuspalveluihin asukasta kohden'], 2, 'Taloudellinen huoltosuhde lasketaan jakamalla työvoiman ulkopuolella olevat ja työttömät työllisten määrällä. Väestön ikääntyessä huoltosuhde heikkenee.')
]);
M('YH1', 2, [
  Q('Mikä on eduskunnan perustuslakivaliokunnan tehtävä?', ['arvioida lakiehdotusten suhdetta perustuslakiin', 'tuomita ministereitä virkarikoksista', 'valvoa tuomioistuinten päätöksiä', 'valita korkeimman oikeuden ja hallinto-oikeuksien tuomarit'], 2, 'Suomessa ei ole perustuslakituomioistuinta, vaan lakien perustuslainmukaisuutta valvotaan etukäteen perustuslakivaliokunnassa.'),
  Q('Mitä oikeusvaltioperiaate edellyttää?', ['julkisen vallan käytön on perustuttava lakiin', 'tuomioistuinten tuomarit valitaan vaaleilla', 'hallitus voi poiketa laeista poikkeusoloissa vapaasti', 'kansalaisten on tunnettava kaikki lait'], 1, 'Oikeusvaltiossa kaikki, myös viranomaiset, ovat lain alaisia. Perustuslain 2 §:n mukaan julkisen vallan käytön tulee perustua lakiin.')
]);
M('YH1', 3, [
  Q('Mitä tarkoitetaan universalismilla hyvinvointivaltiossa?', ['palvelut ja etuudet kuuluvat kaikille, ei vain vähävaraisille', 'palvelut tuottaa aina yksityinen sektori', 'etuudet ovat kaikille täsmälleen saman suuruisia tuloista ja varallisuudesta riippumatta', 'jokainen maksaa palvelunsa itse'], 2, 'Pohjoismainen malli perustuu siihen, että esimerkiksi koulutus, terveydenhuolto ja lapsilisä koskevat koko väestöä.'),
  Q('Mitä palkkatasa-arvolla tarkoitetaan?', ['samasta ja samanarvoisesta työstä maksetaan sama palkka sukupuolesta riippumatta', 'kaikilla aloilla maksetaan sama palkka', 'palkat sidotaan koulutuksen pituuteen', 'naisille maksetaan valtion varoista erillistä korvausta palkkaerosta'], 2, 'Tasa-arvolaki kieltää palkkasyrjinnän. Suomessa naisten keskiansio on silti selvästi miesten keskiansiota pienempi, osin alojen eriytymisen vuoksi.')
]);
M('YH1', 4, [
  Q('Mikä on vaalikoneen tarkoitus?', ['auttaa äänestäjää löytämään omia näkemyksiä vastaavia ehdokkaita', 'laskea vaalitulokset vaalipäivänä', 'mahdollistaa äänestäminen verkossa', 'tarkistaa ehdokkaiden vaalikelpoisuus ennen kuin ehdokaslistat vahvistetaan'], 1, 'Vaalikone vertaa käyttäjän vastauksia ehdokkaiden vastauksiin. Se on apuväline, eikä se kerro ehdokkaan todellisesta toiminnasta.')
]);
M('YH1', 6, [
  Q('Mikä on kansalaisaloitteen edellytys, jotta eduskunta käsittelee sen?', ['vähintään 50 000 äänioikeutetun kannatus kuudessa kuukaudessa', 'kunnanvaltuuston hyväksyntä', 'vähintään 100 kansanedustajan allekirjoitus ja puhemiehen hyväksyntä', 'presidentin suostumus'], 2, 'Kansalaisaloitteen eduskunta käsittelee, jos 50 000 äänioikeutettua kannattaa sitä puolen vuoden aikana. Eduskunta päättää itse, hyväksyykö se aloitteen.'),
  Q('Mitä algoritminen sisällönvalinta sosiaalisessa mediassa voi aiheuttaa?', ['käyttäjä näkee yhä enemmän omia näkemyksiään vahvistavaa sisältöä', 'kaikki käyttäjät näkevät täsmälleen samat uutiset samassa järjestyksessä', 'virheelliset tiedot poistuvat automaattisesti', 'mainonta loppuu kokonaan'], 2, 'Algoritmit suosivat sisältöä, johon käyttäjä reagoi. Tämä voi synnyttää kuplia, joissa erilaiset näkökulmat jäävät näkymättä.')
]);
M('YH2', 2, [
  Q('Mitä luottotiedon menettäminen voi tarkoittaa nuorelle?', ['vuokra-asunnon, puhelinliittymän tai lainan saaminen vaikeutuu', 'verotus nousee automaattisesti', 'opintotuki ja asumistuki lakkautetaan pysyvästi kaikilta', 'pankkitili suljetaan välittömästi'], 1, 'Maksuhäiriömerkintä jää rekisteriin vuosiksi. Moni vuokranantaja ja yritys tarkistaa luottotiedot ennen sopimusta.')
]);
M('YH2', 4, [
  Q('Mikä on osakeyhtiön osakkaan vastuu yhtiön veloista?', ['osakas voi menettää vain sijoittamansa pääoman', 'osakas vastaa veloista koko omaisuudellaan', 'osakkaat jakavat yhtiön velat tasan omistusosuudesta riippumatta', 'osakas vastaa veloista vain verottajalle'], 2, 'Osakeyhtiössä vastuu on rajattu sijoitukseen. Toiminimellä toimiva yrittäjä vastaa yrityksen veloista henkilökohtaisesti.')
]);
M('YH2', 5, [
  Q('Mitä Euroopan keskuspankki tekee, kun inflaatio on liian nopeaa?', ['nostaa ohjauskorkoa', 'laskee ohjauskorkoa', 'painaa lisää euroseteleitä', 'alentaa jäsenmaiden arvonlisäveroa'], 2, 'Korkojen nousu hillitsee lainanottoa ja kulutusta, mikä hidastaa hintojen nousua. EKP:n tavoite on noin kahden prosentin inflaatio.')
]);
M('YH3', 1, [
  Q('Mitä tarkoittaa ulkoistaminen globaalissa taloudessa?', ['yritys siirtää toimintoja toiselle yritykselle, usein halvempien kustannusten maahan', 'yritys myy tuotteitaan ulkomaille', 'valtio kansallistaa yrityksiä', 'yritys hankkii kaikki raaka-aineensa ja osansa kotimaasta'], 2, 'Esimerkiksi vaatteiden valmistus tai asiakaspalvelu siirretään maihin, joissa työvoima on halvempaa.')
]);
M('YH3', 2, [
  Q('Mikä on Euroopan neuvosto (Council of Europe)?', ['EU:sta erillinen järjestö, joka valvoo ihmisoikeuksia', 'EU:n jäsenmaiden ministerien kokous, joka hyväksyy EU:n lait', 'EU:n valtionpäämiesten huippukokous', 'Euroopan keskuspankin johtokunta'], 3, 'Euroopan neuvostoon kuuluu 46 maata. Sen alainen Euroopan ihmisoikeustuomioistuin toimii Strasbourgissa. Nimi sekoitetaan usein EU:n toimielimiin.')
]);
M('YH3', 4, [
  Q('Mikä EU:n toimielin tekee aloitteet uusiksi EU-säädöksiksi?', ['Euroopan komissio', 'Euroopan parlamentti', 'Eurooppa-neuvosto', 'EU:n tuomioistuin'], 1, 'Komissiolla on lähes yksinomainen aloiteoikeus. Parlamentti ja neuvosto käsittelevät ja hyväksyvät säädökset.')
]);
M('YH3', 5, [
  Q('Mitä yhteinen maatalouspolitiikka (CAP) tekee?', ['tukee maataloutta ja maaseutua EU:n budjetista', 'määrää jokaisen tilan tuotantomäärät ja myyntihinnat vuosittain', 'kieltää maataloustuotteiden tuonnin', 'siirtää maatilat valtion omistukseen'], 2, 'Maatalouspolitiikka on yksi EU:n budjetin suurimmista menoeristä. Tuet on nykyään sidottu myös ympäristötoimiin.')
]);
M('YH3', 6, [
  Q('Mitä Naton peruskirjan 5. artikla sisältää?', ['hyökkäys yhtä jäsenmaata vastaan katsotaan hyökkäykseksi kaikkia vastaan', 'jäsenmaiden on käytettävä puolustukseen tasan 2 % BKT:sta', 'jäsenmaat eivät saa omistaa ydinaseita', 'Nato puolustaa sotilaallisesti myös kaikkia EU:n ulkopuolisia kumppanimaitaan'], 2, 'Artikla 5 on Naton yhteisen puolustuksen ydin. Sitä on käytetty kerran, vuoden 2001 terrori-iskujen jälkeen.')
]);
M('YH4', 1, [
  Q('Mikä on hovioikeuden asema Suomen tuomioistuinjärjestelmässä?', ['se käsittelee valitukset käräjäoikeuden ratkaisuista', 'se on ylin tuomioistuin rikosasioissa', 'se käsittelee vain hallintoasioita', 'se ratkaisee kaikki riita-asiat ensimmäisenä asteena'], 1, 'Yleisten tuomioistuinten portaat ovat käräjäoikeus, hovioikeus ja korkein oikeus. Hallintoasiat käsitellään hallinto-oikeuksissa.')
]);
M('YH4', 2, [
  Q('Mitä kuluttajalla on oikeus tehdä verkkokaupasta ostetulle tuotteelle?', ['peruuttaa kauppa 14 päivän kuluessa ilman syytä', 'palauttaa tuote vuoden kuluessa ilman syytä', 'saada tuote aina ilmaiseksi, jos toimitus myöhästyy', 'vaihtaa tuote toiseen kauppaan'], 1, 'Etämyynnissä kuluttajalla on 14 päivän peruuttamisoikeus. Kivijalkakaupassa vastaavaa lakisääteistä oikeutta ei ole.'),
  Q('Saako toisen ottamaa valokuvaa julkaista omalla somekanavalla vapaasti?', ['ei ilman lupaa, koska kuvaajalla on tekijänoikeus kuvaan', 'kyllä, jos kuva on jo julkaistu internetissä julkisella tilillä', 'kyllä, jos kuvaajan nimi mainitaan', 'kyllä, jos tili on yksityinen'], 2, 'Tekijänoikeus syntyy automaattisesti. Lähteen mainitseminen ei korvaa lupaa, ellei kyse ole esimerkiksi lainauksesta tai avoimesta lisenssistä.')
]);
M('YH4', 3, [
  Q('Kuka perii, jos vainajalta jää puoliso ja lapsia eikä testamenttia ole?', ['lapset perivät, puoliso saa avio-oikeuden perusteella osuuden ja voi jäädä asumaan kotiin', 'puoliso perii kaiken', 'valtio perii puolet', 'vainajan vanhemmat perivät ensin, ja lapset saavat lakiosan vasta heidän jälkeensä'], 3, 'Rintaperilliset eli lapset ovat ensisijaisia perillisiä. Leski saa ensin osituksessa avio-oikeuden mukaisen osuuden ja voi pitää yhteisen kodin hallinnassaan.')
]);
M('YH4', 4, [
  Q('Mikä on koeajan tarkoitus työsuhteessa?', ['kumpikin osapuoli voi purkaa sopimuksen helpommin ensimmäisten kuukausien aikana', 'työntekijä tekee työtä ilman palkkaa', 'työnantaja voi muuttaa palkkaa ja työaikaa vapaasti ilman neuvottelua', 'työntekijä ei ole vakuutettu'], 2, 'Koeaika on enintään kuusi kuukautta. Purkaminen ei silti saa perustua syrjiviin syihin.'),
  Q('Mitä vuokralaisen on tehtävä, jos asunnossa ilmenee vesivahinko?', ['ilmoitettava viipymättä vuokranantajalle tai isännöitsijälle', 'korjattava vahinko itse omalla kustannuksellaan ennen kuin siitä ilmoitetaan', 'lopetettava vuokranmaksu kokonaan', 'muutettava pois ilman irtisanomisaikaa'], 1, 'Vuokralaisella on ilmoitusvelvollisuus vahingoista. Viivyttely voi tehdä hänestä korvausvelvollisen.')
]);
M('YH4', 5, [
  Q('Mistä iästä alkaen Suomessa voi saada rangaistuksen rikoksesta?', ['15 vuoden iästä', '12 vuoden iästä', '18 vuoden iästä', '16 vuoden iästä'], 1, 'Rikosoikeudellinen vastuuikä on 15 vuotta. Nuorempi voi silti joutua vahingonkorvausvastuuseen.')
]);
M('YH5', 1, [
  Q('Mikä erottaa parlamentarismia presidenttivallasta?', ['hallituksen on nautittava parlamentin luottamusta', 'presidentti nimittää ja erottaa ministerit vapaasti', 'parlamentilla ei ole budjettivaltaa', 'kansa valitsee pääministerin suoraan'], 2, 'Suomessa hallitus voi kaatua epäluottamuslauseeseen. Yhdysvalloissa presidentti ja hallinto eivät ole kongressin luottamuksen varassa.')
]);
M('YH5', 2, [
  Q('Mitä inflaatio tekee säästöjen ostovoimalle, jos korko on inflaatiota pienempi?', ['ostovoima heikkenee', 'ostovoima kasvaa', 'ostovoima pysyy samana', 'säästöt kasvavat inflaation verran'], 2, 'Jos hinnat nousevat nopeammin kuin säästöjen korko, rahalla saa vuoden päästä vähemmän kuin nyt. Puhutaan negatiivisesta reaalikorosta.'),
  Q('Mikä seuraavista on julkisen talouden menoerä Suomessa?', ['sosiaaliturva ja eläkkeet', 'yritysten osakkeenomistajilleen maksamat osingot', 'arvonlisävero', 'kotitalouksien säästöt'], 1, 'Sosiaaliturva on julkisen talouden suurin menoerä. Arvonlisävero on tulo.')
]);
M('YH5', 3, [
  Q('Missä Euroopan unionin tuomioistuin sijaitsee?', ['Luxemburgissa', 'Strasbourgissa', 'Haagissa', 'Brysselissä'], 2, 'EU:n tuomioistuin on Luxemburgissa. Strasbourgissa toimii Euroopan ihmisoikeustuomioistuin ja Haagissa Kansainvälinen tuomioistuin.'),
  Q('Mitä tarkoittaa, että EU-asetus on suoraan sovellettavaa oikeutta?', ['se on voimassa jäsenmaissa sellaisenaan ilman kansallista lakia', 'jäsenmaa voi päättää itse, noudattaako se asetusta omassa lainsäädännössään', 'se koskee vain EU:n toimielimiä', 'se on suositus eikä velvoita ketään'], 3, 'Asetus sitoo kaikkia sellaisenaan. Direktiivi taas on pantava täytäntöön kansallisella lailla.')
]);
/* ---------- Biologia (2. erä) ---------- */
M('BI1', 1, [
  Q('Mitä tarkoitetaan biologisella tiedolla, joka on vertaisarvioitu?', ['muut alan tutkijat ovat arvioineet tutkimuksen ennen julkaisua', 'tutkimus on toistettu vähintään kahdessa eri maassa sijaitsevassa laboratoriossa', 'tutkimuksen tulos on lopullinen totuus', 'tutkimuksen on rahoittanut valtio'], 2, 'Vertaisarviointi parantaa tutkimusten laatua, mutta tieteellinen tieto voi silti tarkentua uusien tulosten myötä.')
]);
M('BI1', 2, [
  Q('Mitkä kolme ominaisuutta kaikilla soluilla on?', ['solukalvo, perintöaines (DNA) ja ribosomit', 'tuma, mitokondriot ja soluseinä', 'soluseinä, viherhiukkaset ja vakuoli', 'tuma, solulima, golgin laite ja solulimakalvosto'], 2, 'Kaikki solut, myös bakteerit, rajautuvat solukalvoon, sisältävät DNA:ta ja valmistavat proteiineja ribosomeissa.')
]);
M('BI1', 3, [
  Q('Mistä mutaatiot aiheutuvat?', ['DNA:n kopiointivirheistä tai esimerkiksi säteilyn ja kemikaalien vaikutuksesta', 'yksilön elämänsä aikana harjoittamista taidoista', 'ravinnosta saadun DNA:n siirtymisestä soluihin', 'luonnonvalinnan suunnitelmallisesta ohjauksesta, joka tuottaa tarvittavia muutoksia'], 2, 'Mutaatiot ovat satunnaisia. Luonnonvalinta ei luo niitä, vaan valikoi olemassa olevaa muuntelua.')
]);
M('BI1', 5, [
  Q('Mikä oli kasvien maalle siirtymisen kannalta tärkeä sopeuma?', ['vahakerros eli kutikula, joka estää kuivumista', 'kukat ja hedelmät', 'kyky liikkua veteen', 'siemenet, jotka itävät vain vedessä tai märässä maaperässä'], 2, 'Ensimmäiset maakasvit tarvitsivat suojaa kuivumista vastaan. Kukat kehittyivät vasta paljon myöhemmin.'),
  Q('Mikä seuraavista oli ihmisen evoluutiossa varhainen muutos verrattuna muihin ihmisapinoihin?', ['kaksijalkainen kävely', 'kielen ja kirjoituksen kehitys', 'tulen käyttö', 'maanviljely'], 2, 'Kaksijalkaisuus kehittyi miljoonia vuosia ennen aivojen voimakasta kasvua. Tulen käyttö ja kieli tulivat myöhemmin.')
]);
M('BI1', 6, [
  Q('Mitä tarkoittaa, että lintujen ja nisäkkäiden yhteinen esi-isä oli matelijamainen eläin?', ['linnut ja nisäkkäät polveutuvat samasta kantamuodosta', 'linnut ovat kehittyneet nisäkkäistä', 'nisäkkäät ovat kehittyneet linnuista', 'nykyiset matelijat muuttuvat vähitellen linnuiksi ja nisäkkäiksi'], 3, 'Evoluutio ei ole tikapuut. Nykyiset lajit ovat toistensa "serkkuja", eivät esi-isiä.')
]);
M('BI2', 1, [
  Q('Mitä tarkoittaa tuottajien perustuotanto?', ['yhteyttämällä sidotun energian määrää ekosysteemissä', 'kuluttajien syömän ravinnon määrää', 'hajottajien soluhengityksessä vapauttaman hiilidioksidin määrää', 'ekosysteemin eläinmäärää'], 2, 'Perustuotanto on kaiken ekosysteemin muun elämän energian lähde. Se on suurinta trooppisissa sademetsissä ja koralliriutoilla.'),
  Q('Mikä on typensitojabakteerien merkitys?', ['ne muuttavat ilman typen kasveille käyttökelpoiseen muotoon', 'ne vapauttavat maaperän typpeä takaisin ilmakehään typpikaasuna', 'ne hajottavat kuolleita eläimiä', 'ne sitovat hiilidioksidia meriin'], 2, 'Esimerkiksi palkokasvien juurinystyröissä elävät bakteerit sitovat typpeä. Denitrifikaatiobakteerit taas palauttavat typpeä ilmaan.')
]);
M('BI2', 3, [
  Q('Mitä tarkoitetaan avainlajilla?', ['lajia, jonka vaikutus ekosysteemiin on paljon runsauttaan suurempi', 'ekosysteemin yleisintä lajia', 'uhanalaista lajia, jota suojellaan', 'vieraslajia, joka valtaa elinympäristön alkuperäisiltä lajeilta'], 3, 'Esimerkiksi majava muokkaa patoillaan kokonaisia vesistöjä, vaikka majavia on vähän.')
]);
M('BI3', 1, [
  Q('Mitä sinilevien massaesiintymät Itämerellä kertovat?', ['vedessä on runsaasti ravinteita, erityisesti fosforia', 'meren suolapitoisuus on noussut', 'meressä on liian vähän happea kaloille ja muille eläimille', 'vesi on poikkeuksellisen puhdasta'], 2, 'Rehevöityminen lisää levien kasvua. Lämpimät ja tyynet kesät suosivat sinileväkukintoja.')
]);
M('BI3', 2, [
  Q('Mikä on suurin luonnon monimuotoisuutta heikentävä tekijä maailmanlaajuisesti?', ['elinympäristöjen muuttuminen ja häviäminen', 'meteoriitit', 'tulivuorenpurkaukset', 'eläintarhojen ja museoiden keräilytoiminta'], 1, 'Maankäytön muutos, kuten metsien raivaaminen pelloiksi, on IPBES:n mukaan suurin uhka. Muita ovat liikakäyttö, ilmastonmuutos, saasteet ja vieraslajit.')
]);
M('BI4', 1, [
  Q('Mikä on entsyymien tehtävä solussa?', ['ne nopeuttavat kemiallisia reaktioita kulumatta itse', 'ne varastoivat perintötietoa', 'ne kuljettavat happea ja hiilidioksidia verenkierrossa', 'ne muodostavat solukalvon'], 1, 'Entsyymit ovat yleensä proteiineja. Niiden toiminta riippuu muodosta, jota esimerkiksi lämpö ja pH muuttavat.'),
  Q('Mikä on fosfolipidien rooli solussa?', ['ne muodostavat solukalvon kaksoiskerroksen', 'ne varastoivat energiaa tärkkelyksenä kasvisolun plastideissa', 'ne kantavat perintötiedon', 'ne katalysoivat reaktioita'], 2, 'Fosfolipidin vesihakuinen pää ja vesipakoiset hännät järjestyvät vedessä kaksoiskerrokseksi.')
]);
M('BI4', 2, [
  Q('Mistä aineesta sienten soluseinä koostuu pääosin?', ['kitiinistä', 'selluloosasta', 'tärkkelyksestä', 'kollageenista'], 2, 'Sienten soluseinässä on kitiiniä, samaa ainetta kuin hyönteisten ulkotoisessa. Kasvien soluseinä on selluloosaa.')
]);
M('BI4', 4, [
  Q('Mitä fotosynteesin valoreaktioissa tuotetaan?', ['ATP:tä, NADPH:ta ja happea', 'glukoosia ja hiilidioksidia', 'tärkkelystä ja vettä', 'maitohappoa ja etanolia'], 2, 'Valoreaktiot hajottavat vettä, jolloin vapautuu happea. ATP:tä ja NADPH:ta käytetään Calvinin kierrossa sokerin valmistukseen.')
]);
M('BI4', 5, [
  Q('Mitä tapahtuu meioosissa tekijäinvaihdunnassa (crossing over)?', ['vastinkromosomit vaihtavat keskenään DNA-jaksoja', 'kromosomien määrä kaksinkertaistuu', 'solu jakautuu kahdeksi identtiseksi tytärsoluksi', 'mitokondriot jakautuvat'], 2, 'Tekijäinvaihdunta tapahtuu meioosin ensimmäisessä profaasissa ja lisää sukusolujen perinnöllistä muuntelua.')
]);
M('BI4', 6, [
  Q('Mitä tarkoittaa kodominanssi?', ['molemmat alleelit näkyvät ilmiasussa', 'dominoiva alleeli peittää resessiivisen', 'alleelit sekoittuvat välimuodoksi', 'geeni ei ilmene lainkaan'], 2, 'Esimerkiksi AB-veriryhmässä sekä A- että B-antigeeni ovat punasolujen pinnalla.')
]);
M('BI5', 1, [
  Q('Mikä on rustokudoksen tehtävä nivelissä?', ['vähentää kitkaa ja vaimentaa iskuja', 'tuottaa verisoluja', 'liikuttaa luita supistumalla hermoimpulssin tullessa', 'yhdistää lihakset luihin'], 1, 'Nivelrusto peittää luiden päät. Jänteet yhdistävät lihakset luihin ja nivelsiteet luut toisiinsa.'),
  Q('Mikä tarvitaan luurankolihaksen supistumiseen?', ['kalsiumioneja ja ATP:tä', 'insuliinia ja glukagonia', 'hemoglobiinia ja rautaa', 'sappihappoja'], 2, 'Hermoimpulssi vapauttaa kalsiumia, jolloin aktiini- ja myosiinisäikeet liukuvat lomittain. ATP antaa energian.')
]);
M('BI5', 2, [
  Q('Mitä myeliinituppi tekee hermosolussa?', ['nopeuttaa hermoimpulssin kulkua', 'tuottaa välittäjäaineita', 'vastaanottaa ärsykkeitä toisista hermosoluista', 'ravitsee hermosolua'], 2, 'Myeliinitupen vuoksi impulssi hyppää Ranvierin kuroumasta toiseen. MS-taudissa myeliini vaurioituu.'),
  Q('Minkä hormonin puute aiheuttaa tyypin 1 diabeteksen?', ['insuliinin', 'kortisolin', 'tyroksiinin', 'adrenaliinin'], 1, 'Tyypin 1 diabeteksessa immuunijärjestelmä tuhoaa haiman insuliinia tuottavat solut.')
]);
M('BI5', 3, [
  Q('Missä suurin osa ravintoaineista imeytyy?', ['ohutsuolessa', 'mahalaukussa', 'paksusuolessa', 'ruokatorvessa'], 1, 'Ohutsuolen nukkalisäkkeet suurentavat imeytymispintaa. Paksusuolessa imeytyy lähinnä vettä ja suoloja.'),
  Q('Mikä on munuaisen nefronin tehtävä?', ['suodattaa verta ja muodostaa virtsaa', 'tuottaa sappea', 'varastoida glykogeenia ja rasvaa nälän varalle', 'tuottaa punasoluja'], 2, 'Nefronissa veri suodattuu alkuvirtsaksi, josta suurin osa vedestä ja hyödyllisistä aineista imeytyy takaisin.')
]);
M('BI5', 5, [
  Q('Miten elimistö reagoi kehon lämmön noustessa liikaa?', ['ihon verisuonet laajenevat ja hikoilu lisääntyy', 'ihon verisuonet supistuvat', 'lihakset alkavat väristä lämmön tuottamiseksi', 'aineenvaihdunta kiihtyy'], 1, 'Hien haihtuminen ja ihon lisääntynyt verenvirtaus luovuttavat lämpöä. Väristys tuottaa lämpöä kylmässä.')
]);
M('BI6', 1, [
  Q('Miten bakteerit voivat siirtää antibioottiresistenssiä toisilleen?', ['plasmidien välityksellä', 'meioosissa', 'itiöiden ja sukusolujen avulla', 'yhteyttämällä'], 2, 'Plasmidit ovat pieniä rengasmaisia DNA-molekyylejä, joita bakteerit voivat siirtää konjugaatiossa toisille bakteereille.')
]);
M('BI6', 3, [
  Q('Mitä PCR-menetelmällä tehdään?', ['monistetaan tiettyä DNA-jaksoa miljoonia kopioita', 'erotellaan proteiineja ja DNA-paloja koon mukaan sähkökentässä', 'katkaistaan DNA tietystä kohdasta', 'siirretään geeni kasviin'], 1, 'Polymeraasiketjureaktiossa DNA kahdentuu toistuvissa lämpötilasykleissä. Menetelmää käytetään esim. koronatesteissä.')
]);
M('BI6', 4, [
]);
M('BI6', 5, [
  Q('Mitä tarkoitetaan biojalostamolla?', ['laitosta, joka valmistaa biomassasta polttoaineita ja kemikaaleja', 'laboratoriota, joka kloonaa eläimiä', 'jalostusohjelmaa kotieläimille', 'kasvihuonetta, jossa kasvatetaan geenimuunneltuja kasveja'], 2, 'Biojalostamo voi käyttää raaka-aineena esimerkiksi metsäteollisuuden sivuvirtoja tai jätettä.')
]);
M('BI7', 1, [
  Q('Mikä yhdistää mitoosia ja DNA:n kahdentumista?', ['ennen mitoosia DNA kahdentuu, jotta tytärsolut saavat täyden kopion', 'DNA kahdentuu mitoosin jälkeen', 'mitoosi vähentää DNA:n määrää puoleen, ja se kahdentuu vasta tytärsolussa', 'DNA kahdentuu vain sukusoluissa'], 2, 'Interfaasissa DNA kahdentuu. Mitoosissa sisarkromatidit erkanevat eri tytärsoluihin.'),
  Q('Miksi muuntelu on evoluution edellytys?', ['luonnonvalinta voi suosia vain ominaisuuksia, joissa on eroja', 'muuntelu tekee kaikista yksilöistä samanlaisia', 'muuntelu estää mutaatioita', 'muuntelu syntyy vasta silloin, kun ympäristö muuttuu ja sitä tarvitaan'], 1, 'Jos kaikki yksilöt olisivat perimältään samanlaisia, ympäristö ei voisi valikoida yhtä ominaisuutta toisen sijaan.')
]);
M('BI7', 2, [
  Q('Miksi energian määrä vähenee ravintoketjun jokaisella tasolla?', ['suurin osa energiasta kuluu elintoimintoihin ja vapautuu lämpönä', 'energia muuttuu aineeksi', 'hajottajat ottavat suurimman osan energiasta ennen seuraavaa tasoa', 'energia palaa tuottajille'], 1, 'Vain noin kymmenesosa energiasta siirtyy seuraavalle tasolle. Siksi ravintoketjut ovat lyhyitä.'),
  Q('Mitä vieraslaji tarkoittaa?', ['ihmisen tahallaan tai tahattomasti uudelle alueelle levittämää lajia', 'lajia, joka on levinnyt luonnostaan uudelle alueelle', 'kaikkia harvinaisia lajeja', 'lajia, joka elää vain eläintarhoissa tai kasvitieteellisissä puutarhoissa'], 2, 'Haitallinen vieraslaji, kuten espanjansiruetana tai jättipalsami, voi syrjäyttää alkuperäisiä lajeja.')
]);
M('BI7', 3, [
  Q('Mitä rokote tekee elimistössä?', ['käynnistää immuunivasteen ja muistisolujen muodostumisen ilman tautia', 'tuhoaa taudinaiheuttajat suoraan', 'korvaa potilaan valkosolut', 'antaa elimistöön valmiita vasta-aineita, jotka säilyvät siellä pysyvästi'], 1, 'Rokotteen jälkeen elimistöllä on muistisoluja, jotka tunnistavat taudinaiheuttajan nopeasti oikean tartunnan sattuessa.'),
  Q('Miten geenimuunneltu organismi eroaa jalostetusta?', ['siihen on muokattu tai siirretty geenejä suoraan geenitekniikalla', 'se on syntynyt risteyttämällä kahta lajiketta', 'se ei voi lisääntyä', 'se on aina vaarallinen terveydelle ja kielletty kaikissa EU-maissa'], 2, 'Perinteisessä jalostuksessa valitaan ja risteytetään yksilöitä. Geenitekniikalla geenejä voidaan muokata kohdennetusti, myös lajien yli.')
]);
/* ---------- Psykologia (2. erä) ---------- */
M('PS1', 1, [
  Q('Mikä erottaa psykologian arkipsykologiasta?', ['psykologia perustaa väitteensä järjestelmälliseen tutkimukseen', 'psykologia tutkii vain mielenterveyshäiriöitä ja niiden hoitoa terapiassa', 'arkipsykologia on aina väärässä', 'psykologia ei käytä havaintoja'], 1, 'Arkikäsitykset voivat osua oikeaan, mutta psykologia testaa ne tutkimuksella ja tarkistaa tulosten luotettavuuden.'),
  Q('Mitä Wilhelm Wundt teki vuonna 1879?', ['perusti ensimmäisen psykologisen laboratorion Leipzigiin', 'kehitti psykoanalyysin', 'kehitti ensimmäisen älykkyystestin koululaisten arviointiin', 'löysi ehdollistumisen koirilla'], 2, 'Wundtin laboratorion perustamista pidetään tieteellisen psykologian alkuna. Psykoanalyysi on Freudin, ehdollistuminen Pavlovin.')
]);
M('PS1', 2, [
  Q('Mitä välittäjäaineet tekevät hermostossa?', ['välittävät viestin hermosolusta toiseen synapsissa', 'kuljettavat happea aivoihin', 'muodostavat hermosolun aksonia ympäröivän eristekerroksen', 'tuottavat sähköä aksonissa'], 1, 'Välittäjäaineet, kuten dopamiini ja serotoniini, vapautuvat synapsirakoon ja kiinnittyvät seuraavan solun reseptoreihin.'),
  Q('Mitä psyykkinen näkökulma tarkastelee?', ['ajatuksia, tunteita, motiiveja ja muita mielen sisäisiä tekijöitä', 'aivojen rakennetta, hormoneja ja perimän vaikutusta', 'kulttuurin arvoja ja normeja', 'yhteiskunnan taloutta'], 1, 'Psykologiassa ihmistä tarkastellaan psyykkisestä, biologisesta ja sosiokulttuurisesta näkökulmasta. Ne täydentävät toisiaan.')
]);
M('PS1', 3, [
  Q('Mitä sosiaaliset normit tarkoittavat?', ['ryhmän kirjoittamattomia ja kirjoitettuja käyttäytymissääntöjä', 'yksilön persoonallisuuden piirteitä', 'aivojen sosiaalisia alueita', 'kaikissa kulttuureissa täsmälleen samoina pysyviä tapoja ja tottumuksia'], 1, 'Normit ohjaavat esimerkiksi tervehtimistä ja pukeutumista. Ne vaihtelevat kulttuureittain ja muuttuvat ajan myötä.'),
  Q('Mitä palautuminen tarkoittaa hyvinvoinnin kannalta?', ['kuormituksesta toipumista esimerkiksi levolla ja unella', 'täysin stressitöntä elämää', 'ainoastaan liikunnan lisäämistä vapaa-ajalla ja koulupäivän aikana', 'ruokavalion muuttamista'], 1, 'Kuormitus ei ole haitallista, jos palautumiselle jää riittävästi aikaa. Pitkään jatkuva palautumaton kuormitus heikentää hyvinvointia.')
]);
M('PS1', 4, [
  Q('Mikä on työmuistin keskeinen ominaisuus?', ['sen kapasiteetti on rajallinen', 'se säilyttää tietoa vuosikymmeniä', 'se tallentaa aistitiedon sekunnin murto-osaksi', 'sillä ei ole kapasiteettirajaa'], 1, 'Työmuistissa voi pitää kerrallaan vain muutamaa asiaa. Pitkäkestoisen muistin kapasiteetti on käytännössä rajaton.')
]);
M('PS1', 5, [
  Q('Miksi hajautettu harjoittelu on tehokkaampaa kuin päntääminen?', ['kertaukset pitkin aikaa vahvistavat muistijälkiä paremmin', 'aivot oppivat vain yöllä', 'päntääminen vahingoittaa aivosoluja', 'hajautettu harjoittelu vie yhteensä vähemmän aikaa, joten jaksaa paremmin'], 2, 'Jaksotettu kertaaminen eli spacing-efekti parantaa pitkäaikaista muistamista selvästi verrattuna yhteen pitkään lukukertaan.')
]);
M('PS2', 2, [
  Q('Mitä turvallinen kiintymyssuhde tarkoittaa?', ['lapsi luottaa siihen, että hoitaja vastaa hänen tarpeisiinsa', 'lapsi ei koskaan itke erossa hoitajasta', 'lapsi kiintyy kaikkiin tuttuihin aikuisiin täsmälleen samalla tavalla', 'lapsi ei tarvitse hoitajaa leikkiessään'], 1, 'Turvallisesti kiintynyt lapsi uskaltaa tutkia ympäristöä ja hakee hoitajasta lohtua tarvittaessa.')
]);
M('PS2', 3, [
  Q('Miksi vertaisryhmä on nuorelle tärkeä?', ['se tukee identiteetin rakentumista ja sosiaalisten taitojen kehitystä', 'se korvaa vanhemmat kokonaan', 'se estää kaikki riskikäyttäytymiset', 'se ratkaisee koulumenestyksen ja tulevan ammatinvalinnan'], 1, 'Nuoruudessa ystävien merkitys kasvaa. Kuuluminen ryhmään on tärkeää minäkuvalle.')
]);
M('PS2', 4, [
  Q('Mitä Piaget tarkoitti objektin pysyvyydellä?', ['ymmärrystä siitä, että esine on olemassa, vaikka sitä ei näe', 'kykyä laskea esineitä', 'kykyä ymmärtää toisen näkökulma', 'ymmärrystä siitä, että aineen määrä säilyy, vaikka sen muoto muuttuu'], 1, 'Objektin pysyvyys kehittyy sensomotorisessa vaiheessa noin ensimmäisen ikävuoden aikana.')
]);
M('PS2', 5, [
  Q('Mitä Marcia tarkoitti identiteetin "lukkiutumisella"?', ['nuori sitoutuu arvoihin tai valintoihin ilman omaa pohdintaa', 'nuori etsii aktiivisesti eri vaihtoehtoja', 'nuori on saavuttanut kypsän identiteetin pitkän pohdinnan ja kokeilujen jälkeen', 'nuori ei ole kiinnostunut valinnoista'], 3, 'Lukkiutunut identiteetti perustuu usein vanhempien valintoihin. Marcian muut tilat ovat hajanainen, moratorio ja saavutettu identiteetti.'),
  Q('Miksi nuoret ovat alttiimpia riskinottoon kuin aikuiset?', ['palkkiojärjestelmä kehittyy nopeammin kuin säätelevä otsalohko', 'nuorilla ei ole tunteita', 'nuoret eivät ymmärrä vaaroja lainkaan', 'riskinotto on vain kavereilta ja mediasta opittua käyttäytymistä'], 2, 'Nuoruudessa aivojen palkkiojärjestelmä on herkkä. Kaverien läsnäolo lisää riskinottoa entisestään.')
]);
M('PS2', 6, [
  Q('Mitä pitkittäistutkimus tarkoittaa kehityspsykologiassa?', ['samoja ihmisiä tutkitaan useaan kertaan vuosien ajan', 'eri-ikäisiä ihmisiä tutkitaan yhdellä kertaa', 'tutkitaan yhtä ihmistä yhdellä kertaa', 'eri-ikäisiä eläimiä tutkitaan laboratoriossa ja tuloksia verrataan ihmisiin'], 1, 'Pitkittäistutkimus näyttää muutoksen yksilössä. Poikittaistutkimus vertaa eri-ikäisiä ryhmiä samaan aikaan.')
]);
M('PS3', 1, [
  Q('Mitä tarkoitetaan alhaalta ylös -tiedonkäsittelyllä?', ['havainto rakentuu aistien välittämästä tiedosta', 'odotukset ja aiemmat tiedot ohjaavat havaintoa', 'tieto siirtyy pitkäkestoisesta muistista työmuistiin', 'aivot käsittelevät ensin abstraktia tietoa'], 2, 'Ylhäältä alas -käsittelyssä taas aiemmat tiedot ja odotukset vaikuttavat siihen, miten aistitietoa tulkitaan.')
]);
M('PS3', 2, [
  Q('Mitä tarkoittaa automatisoitunut toiminta?', ['harjoittelun myötä tehtävä vaatii vähän tietoista tarkkaavaisuutta', 'tehtävä tehdään ilman aivoja', 'tehtävä on synnynnäinen refleksi, jota ei tarvitse harjoitella', 'tehtävää ei voi oppia'], 2, 'Esimerkiksi kokenut kuljettaja voi ajaa ja puhua samaan aikaan, koska ajaminen on automatisoitunut.')
]);
M('PS3', 3, [
  Q('Mitä proseduraalinen muisti sisältää?', ['taitoja, kuten pyöräilyn tai soittamisen', 'tietoa faktoista', 'muistoja omista kokemuksista ja niiden ajasta ja paikasta', 'juuri luetun puhelinnumeron'], 1, 'Proseduraalinen muisti on implisiittistä eli tiedostamatonta. Semanttinen ja episodinen muisti ovat eksplisiittisiä.'),
  Q('Miksi muistikuva voi muuttua jälkikäteen?', ['muistaminen on rakentamista, ja uusi tieto voi sekoittua muistoon', 'muistot tallentuvat aina täsmälleen kuin videona, mutta haalistuvat vähitellen', 'aivot poistavat muistoja satunnaisesti', 'muistot muuttuvat vain unessa'], 2, 'Loftusin tutkimukset osoittivat, että kysymysten sanamuoto voi muuttaa silminnäkijän muistikuvaa.')
]);
M('PS3', 4, [
  Q('Mitä heuristiikat ovat päätöksenteossa?', ['nopeita nyrkkisääntöjä, jotka voivat johtaa virheisiin', 'tarkkoja matemaattisia laskelmia todennäköisyyksistä ja hyödyistä', 'tunteiden kokonaan sivuuttamista', 'aina oikeita päätöksiä'], 1, 'Esimerkiksi saatavuusheuristiikassa todennäköisyyttä arvioidaan sen mukaan, kuinka helposti esimerkkejä tulee mieleen.')
]);
M('PS3', 5, [
  Q('Mikä on aivokurkiaisen tehtävä?', ['yhdistää aivopuoliskot toisiinsa', 'säätelee unta', 'tuottaa hormoneja ja säätelee niiden eritystä verenkiertoon', 'ohjaa hengitystä'], 1, 'Aivokurkiaisen kautta aivopuoliskot vaihtavat tietoa. Sen katkaisemista on tutkittu ns. jaetut aivot -tutkimuksissa.')
]);
M('PS3', 6, [
  Q('Mikä on riippumaton muuttuja kokeellisessa tutkimuksessa?', ['tutkijan muuttama tekijä, jonka vaikutusta tutkitaan', 'tulos, jota mitataan', 'koehenkilöiden ikä', 'tutkimuksen hypoteesi eli tutkijan ennuste tuloksesta'], 1, 'Esimerkiksi unen määrä voi olla riippumaton muuttuja ja muistitestin tulos riippuva muuttuja.')
]);
M('PS4', 1, [
  Q('Mikä on amygdalan eli mantelitumakkeen keskeinen tehtävä?', ['uhkien nopea tunnistaminen ja pelkoreaktio', 'kielen tuottaminen', 'liikkeiden hienosäätö', 'näköhavaintojen ja kasvojen tunnistamisen käsittely'], 1, 'Amygdala reagoi uhkiin nopeasti, jopa ennen kuin tilanne tiedostetaan.')
]);
M('PS4', 2, [
  Q('Mitä tarkoittaa ongelmakeskeinen stressinhallinta?', ['stressin aiheuttajaan pyritään vaikuttamaan suoraan', 'stressin aiheuttama tunne pyritään rauhoittamaan esimerkiksi rentoutumalla', 'stressiä vältellään kokonaan', 'stressin olemassaolo kielletään'], 2, 'Esimerkiksi koeahdistukseen auttaa ongelmakeskeisesti lukusuunnitelma, tunnekeskeisesti rentoutuminen.'),
  Q('Mikä on kriisin sokkivaiheen tyypillinen piirre?', ['tapahtuneen todellisuutta on vaikea ymmärtää', 'ihminen alkaa suunnitella tulevaisuutta', 'ihminen on jo käsitellyt kokemuksen kokonaan ja palannut arkeen', 'ihminen tuntee vain iloa'], 1, 'Kriisin vaiheita ovat sokki, reaktio, käsittely ja uudelleen suuntautuminen. Vaiheet eivät aina etene suoraviivaisesti.')
]);
M('PS4', 3, [
  Q('Mitä REM-unessa tapahtuu?', ['nähdään vilkkaita unia ja silmät liikkuvat nopeasti', 'aivot ovat täysin passiiviset', 'lihakset ovat erityisen jännittyneet', 'uni on syvimmillään ja aivosähkökäyrä hidasta'], 2, 'REM-unessa aivot ovat aktiiviset mutta lihakset lamassa. Syvä uni näkyy hitaina aaltoina.')
]);
M('PS4', 5, [
  Q('Mitä kognitiivinen psykoterapia keskittyy muuttamaan?', ['haitallisia ajattelutapoja ja niihin liittyvää toimintaa', 'lapsuuden unia', 'aivojen rakennetta ja välittäjäaineiden toimintaa lääkkeillä', 'perimää'], 1, 'Kognitiivisessa terapiassa tunnistetaan kielteisiä automaattisia ajatuksia ja harjoitellaan uusia tapoja toimia.')
]);
M('PS4', 6, [
  Q('Mitä tarkoittaa korrelaatio psykologisessa tutkimuksessa?', ['kahden muuttujan yhteisvaihtelua', 'todistettua syy-seuraussuhdetta', 'koeryhmän ja kontrolliryhmän eroa', 'tutkimuksen toistettavuutta'], 1, 'Korrelaatio ei todista syy-yhteyttä. Taustalla voi olla kolmas tekijä, joka vaikuttaa molempiin.')
]);
M('PS5', 1, [
  Q('Mitä kaksostutkimuksissa verrataan?', ['identtisiä ja epäidenttisiä kaksosia keskenään', 'adoptoituja lapsia heidän biologisiin vanhempiinsa', 'eri-ikäisiä sisaruksia', 'kaksosia ja ystäviä'], 2, 'Jos ominaisuus on identtisillä kaksosilla samankaltaisempi kuin epäidenttisillä, perimällä on sen vaihtelussa osuutta.')
]);
M('PS5', 2, [
  Q('Mikä on psykodynaamisen näkökulman keskeinen ajatus?', ['tiedostamattomat prosessit vaikuttavat käyttäytymiseen', 'persoonallisuus koostuu mitattavista piirteistä', 'ihminen pyrkii luonnostaan kasvuun ja itsensä toteuttamiseen', 'käyttäytyminen on vain opittua'], 2, 'Freudista alkanut psykodynaaminen näkökulma korostaa lapsuuden kokemuksia ja tiedostamatonta.')
]);
M('PS5', 5, [
  Q('Mitä Aschin konformisuuskokeet osoittivat?', ['moni myötäilee ryhmää, vaikka ryhmä on selvästi väärässä', 'ihmiset vastustavat aina ryhmän painetta', 'auktoriteetit eivät vaikuta käyttäytymiseen, jos tehtävä on helppo', 'yksin ollessa tehdään enemmän virheitä'], 2, 'Viivanpituustehtävässä noin kolmasosa vastauksista mukautui ryhmän väärään vastaukseen.'),
  Q('Mitä sivustakatsojailmiö tarkoittaa?', ['mitä useampi on paikalla, sitä epätodennäköisemmin kukaan auttaa', 'ihmiset auttavat aina enemmän ja nopeammin, kun paikalla on muitakin', 'sivustakatsojat tekevät rikoksia', 'yksin oleva ei koskaan auta'], 1, 'Vastuu hajaantuu, kun moni on paikalla. Ilmiö vähenee, jos joku osoittaa avunpyynnön suoraan yhdelle henkilölle.')
]);
M('PS6', 1, [
  Q('Mitä tarkoittaa tutkimuksen yleistettävyys?', ['voidaanko tulokset soveltaa laajempaan joukkoon kuin tutkittuihin', 'onko tutkimus julkaistu', 'onko tutkimus eettisesti hyväksytty ja tutkimuslupa myönnetty', 'kuinka nopeasti tutkimus tehtiin'], 2, 'Yleistettävyyteen vaikuttavat otoksen koko ja edustavuus.')
]);
M('PS6', 2, [
  Q('Miten vanhemmat voivat tukea lapsen kielen kehitystä?', ['puhumalla, lukemalla ja vastaamalla lapsen ääntelyyn', 'välttämällä puhetta, jotta lapsi oppii itse', 'käyttämällä vain ruutuja', 'korjaamalla jokaisen lapsen sanoman virheen tiukasti ja heti'], 1, 'Vuorovaikutus on kielen kehityksen ydin. Lukeminen laajentaa sanavarastoa.'),
  Q('Miten otsalohko liittyy tarkkaavaisuuteen?', ['se ohjaa tavoitteellista keskittymistä ja estää häiriöitä', 'se käsittelee näköhavaintoja', 'se säätelee hengitystä', 'se tuottaa unihormonia ja säätelee vuorokausirytmiä'], 2, 'Otsalohko on toiminnanohjauksen keskus. Sen kypsyminen jatkuu noin 25-vuotiaaksi.')
]);
M('PS6', 3, [
  Q('Mitä sosiaalinen tuki tekee stressin kannalta?', ['se suojaa stressin haitallisilta vaikutuksilta', 'se lisää stressiä aina', 'sillä ei ole vaikutusta', 'se poistaa stressin aiheuttajat automaattisesti'], 1, 'Läheisten tuki auttaa tulkitsemaan tilannetta ja jakamaan kuormaa. Yksinäisyys on terveysriski.'),
  Q('Mikä on psykoedukaation tarkoitus mielenterveyden hoidossa?', ['antaa potilaalle ja läheisille tietoa häiriöstä ja sen hoidosta', 'korvata lääkehoito kokonaan', 'diagnosoida häiriö ilman haastattelua pelkän kyselylomakkeen perusteella', 'tutkia aivoja kuvantamalla'], 2, 'Kun häiriön luonne ymmärretään, hoitoon sitoudutaan paremmin ja oireita tunnistetaan ajoissa.')
]);
/* ---------- Maantiede (2. erä) ---------- */
M('GE1', 1, [
  Q('Mitä aluemaantiede tutkii?', ['tietyn alueen luonnon ja ihmistoiminnan kokonaisuutta', 'pelkästään kivilajien syntyä', 'vain väestötilastoja ilman yhteyttä paikkaan tai luonnonoloihin', 'avaruuden planeettoja'], 2, 'Maantiede yhdistää luonnon- ja ihmismaantiedettä. Aluemaantiede tarkastelee, miten ne kietoutuvat yhteen tietyllä alueella.'),
  Q('Miksi karttaan valitaan aina jokin projektio?', ['pallomaista Maata ei voi esittää tasolla ilman vääristymiä', 'projektio tekee kartasta värillisen', 'projektio lisää karttaan korkeuskäyrät ja rinteiden jyrkkyyden', 'projektio on pakollinen vain merikartoissa'], 2, 'Jokainen projektio vääristää pinta-aloja, muotoja, etäisyyksiä tai suuntia. Valinta riippuu käyttötarkoituksesta.')
]);
M('GE1', 3, [
  Q('Mikä on hirmumyrskyn syntymisen edellytys?', ['lämmin merivesi, noin 26 °C tai lämpimämpi', 'kylmä merivirta', 'korkea vuoristo', 'kuiva ja kuuma aavikkoilma'], 2, 'Hirmumyrskyt saavat energiansa lämpimästä merestä haihtuvasta vedestä. Maalle tultuaan ne heikkenevät.'),
  Q('Mikä edistää aavikoitumista Sahelin alueella?', ['liikalaidunnus, puiden hakkuu ja kuivuuskaudet', 'runsaat sateet ja tulvat', 'metsien istuttaminen', 'kaupunkien ja satamien rakentaminen rannikolle'], 1, 'Kun kasvipeite häviää, maaperä kuivuu ja eroosio lisääntyy. Ilmastonmuutos voi pidentää kuivia kausia.')
]);
M('GE2', 1, [
  Q('Mitä tarkoittaa päiväntasaus?', ['päivä ja yö ovat kaikkialla lähes yhtä pitkiä', 'aurinko ei laske napapiirin pohjoispuolella koko vuorokautena', 'on vuoden pisin päivä', 'kuu peittää auringon'], 1, 'Kevät- ja syyspäiväntasauksena aurinko paistaa kohtisuoraan päiväntasaajalle. Päivänseisaus on vuoden pisin tai lyhin päivä.')
]);
M('GE2', 2, [
  Q('Millainen sää liittyy yleensä korkeapaineeseen?', ['selkeä ja poutainen sää', 'sateinen ja tuulinen sää', 'ukkosmyrskyt', 'jatkuva sumu'], 1, 'Korkeapaineessa ilma laskeutuu ja lämpenee, jolloin pilvet hajoavat. Matalapaineeseen liittyy nousevaa ilmaa ja sateita.')
]);
M('GE2', 3, [
  Q('Mitä El Niño -ilmiö tarkoittaa?', ['Tyynen valtameren itäosan pintaveden poikkeuksellista lämpenemistä', 'Atlantin hirmumyrskykautta', 'Intian monsuunisateiden alkua ja niiden aiheuttamia tulvia', 'Golfvirran pysähtymistä'], 3, 'El Niño muuttaa sateita ja lämpötiloja laajasti, esimerkiksi aiheuttaa kuivuutta Australiassa ja sateita Etelä-Amerikan länsirannikolla.')
]);
M('GE2', 4, [
  Q('Mitä tapahtuu valtamerilaattojen erkanemissaumassa?', ['syntyy uutta merenpohjaa magman noustessa', 'valtamerilaatta painuu mannerlaatan alle', 'syntyy poimuvuoristo', 'laatat liukuvat toistensa ohi'], 2, 'Esimerkiksi Keski-Atlantin selänteellä laatat erkanevat ja Islanti sijaitsee tämän sauman päällä.'),
  Q('Mistä tsunami tavallisimmin syntyy?', ['merenalaisesta maanjäristyksestä', 'voimakkaasta myrskystä', 'vuorovedestä', 'jäätikön nopeasta sulamisesta'], 1, 'Kun merenpohja siirtyy äkillisesti, koko vesipatsas liikkuu. Aalto on avomerellä matala mutta nousee korkeaksi rannikolla.')
]);
M('GE3', 1, [
  Q('Mitä väestöpyramidin leveä pohja kertoo?', ['syntyvyys on korkea ja väestö nuori', 'väestö on ikääntynyt', 'maahan muuttaa paljon eläkeläisiä', 'kuolleisuus on matala kaikissa ikäryhmissä'], 1, 'Leveäpohjainen pyramidi on tyypillinen esimerkiksi monille Saharan eteläpuolisen Afrikan maille.'),
  Q('Mitä tarkoitetaan kokonaishedelmällisyysluvulla?', ['keskimääräistä lasten määrää naista kohden', 'vuoden aikana syntyneiden lasten määrää tuhatta asukasta kohden', 'syntyneiden ja kuolleiden erotusta', 'avioliittojen määrää vuodessa'], 2, 'Väestö uusiutuu, jos luku on noin 2,1. Suomessa luku on ollut viime vuosina selvästi alle 1,5.')
]);
M('GE3', 2, [
  Q('Mitä tarkoittaa työperäinen maahanmuutto?', ['muuttoa toiseen maahan työn vuoksi', 'pakoa sodan vuoksi', 'opiskelijavaihtoa', 'paluumuuttoa synnyinmaahan eläkkeelle jäätyä'], 1, 'Työperäinen maahanmuutto on yksi keino vastata ikääntymisen aiheuttamaan työvoimapulaan.'),
  Q('Mikä on saamelaisten asema Suomessa?', ['he ovat Euroopan unionin alueen ainoa alkuperäiskansa, ja heillä on kielellinen ja kulttuurinen itsehallinto', 'he ovat Suomen virallinen enemmistö pohjoisessa', 'heillä ei ole erityisasemaa laissa', 'he ovat kansallinen vähemmistö ilman omaa kieltä'], 3, 'Perustuslaki turvaa saamelaisten oikeuden kieleensä ja kulttuuriinsa. Saamelaiskäräjät edustaa heitä.')
]);
M('GE3', 3, [
  Q('Mitä tarkoittaa slummiutuminen?', ['kaupunkiin syntyy köyhiä, puutteellisesti rakennettuja asuinalueita', 'kaupungin keskusta autioituu', 'kaupunki kasvaa ylöspäin pilvenpiirtäjinä, kun maa-alaa ei ole', 'kaupunki muuttuu maaseuduksi'], 1, 'Nopea kaupungistuminen ilman riittävää asuntotuotantoa ja infrastruktuuria synnyttää slummeja.')
]);
M('GE3', 4, [
  Q('Mikä on uusiutumaton luonnonvara?', ['öljy', 'metsä', 'kalakanta', 'tuulivoima'], 1, 'Öljy muodostuu miljoonien vuosien aikana. Metsät ja kalat uusiutuvat, jos niitä ei käytetä liikaa.')
]);
M('GE3', 5, [
  Q('Mitä kiertotalous tavoittelee?', ['materiaalit pysyvät käytössä mahdollisimman pitkään ja jätettä syntyy vähän', 'kaikki tuotteet poltetaan energiaksi', 'tuotteet valmistetaan aina uusista raaka-aineista, jotta laatu pysyy hyvänä', 'jätteet viedään kehitysmaihin'], 1, 'Kiertotaloudessa korjataan, jaetaan ja kierrätetään. Se on vastakohta "ota, valmista, hävitä" -mallille.'),
  Q('Miksi teollisuutta on siirtynyt Kiinaan ja Kaakkois-Aasiaan?', ['halvempi työvoima ja suuret markkinat', 'alueella ei ole lainkaan ympäristölakeja', 'Euroopassa on kielletty teollisuus', 'alueella on maailman ainoat rautamalmiesiintymät'], 2, 'Yritykset hakevat kustannussäästöjä ja kasvavia markkinoita. Kiinassa palkat ovat kuitenkin nousseet.')
]);
M('GE3', 6, [
  Q('Mitä tarkoittaa logistinen keskus?', ['paikkaa, jossa tavaravirrat kootaan ja jaetaan eteenpäin', 'kaupungin vanhaa keskustaa, jossa kauppa ja palvelut sijaitsevat', 'yliopistokampusta', 'maatilaa'], 1, 'Suuret satamat, kuten Rotterdam, ja lentokentät ovat logistisia keskuksia maailmankaupassa.'),
  Q('Mikä on kontin merkitys globalisaatiossa?', ['vakiokokoinen kontti teki tavarankuljetuksesta halpaa ja nopeaa', 'kontit korvasivat lentoliikenteen kokonaan', 'kontit lisäsivät satamatyöntekijöiden määrää, koska lastaus hidastui', 'konttia käytetään vain öljyn kuljetukseen'], 2, 'Konttiliikenne laski kuljetuskustannuksia merkittävästi 1960-luvulta lähtien ja mahdollisti globaalit tuotantoketjut.')
]);
M('GE4', 1, [
  Q('Mitä tarkoittaa kartan mittakaava 1:50 000?', ['1 cm kartalla on 500 m maastossa', '1 cm kartalla on 50 km maastossa', '1 cm kartalla on 5 km maastossa', '1 cm kartalla on 50 m maastossa'], 2, '50 000 cm on 500 metriä. Mitä suurempi luku jakajana, sitä pienempi mittakaava.')
]);
M('GE4', 2, [
  Q('Mitä tarkoittaa puskurivyöhykeanalyysi paikkatieto-ohjelmassa?', ['kohteen ympärille rajataan tietyn levyinen alue', 'kahden eri karttatason asettaminen päällekkäin ja yhdistäminen', 'kartan värien muuttaminen', 'satelliittikuvan tarkentaminen'], 2, 'Esimerkiksi voidaan selvittää, montako asukasta asuu 500 metrin päässä bussipysäkistä.')
]);
M('GE4', 3, [
  Q('Mistä tunnistaa ilmakuvasta harjun?', ['pitkänomaisesta, usein metsäisestä selänteestä, jonka varrella on soranottopaikkoja', 'pyöreästä järvestä', 'suorakulmaisista pelloista', 'jyrkästä, paljaasta merenrantakalliosta'], 2, 'Harjut ovat jäätikköjokien kerrostamia ja kulkevat usein jäätikön perääntymissuuntaan.')
]);
M('GE4', 4, [
  Q('Mikä on hyvän maantieteellisen tutkimuskysymyksen piirre?', ['siihen voi vastata aineistolla ja se liittyy paikkaan tai alueeseen', 'siihen voi vastata lyhyesti kyllä tai ei ilman erillistä aineistoa', 'se koskee vain mielipiteitä', 'se on mahdollisimman laaja'], 2, 'Esimerkiksi "Miten väestörakenne eroaa kaupungin eri osissa?" on rajattu ja tutkittavissa.')
]);
M('GE4', 5, [
  Q('Miten kansalainen voi vaikuttaa kaavoitukseen?', ['jättämällä mielipiteen tai muistutuksen kaavaluonnoksesta', 'äänestämällä jokaisesta kaavasta kunnallisessa kansanäänestyksessä', 'kaavoja ei voi kommentoida', 'ostamalla tontin'], 1, 'Lain mukaan osallisilla on oikeus osallistua kaavan valmisteluun.')
]);
M('GE4', 6, [
  Q('Miksi sääsovellus on esimerkki geomediasta?', ['se esittää paikkaan sidottua tietoa digitaalisesti', 'se tuottaa itse sään', 'se on paperikartta', 'se ei käytä sijaintia, vaan näyttää saman sään kaikille'], 1, 'Geomedialla tarkoitetaan paikkaan liittyvää mediaa, jota käytämme arjessa, kuten navigaattoreita ja karttapalveluja.')
]);
M('GE5', 1, [
  Q('Miksi Islannissa on paljon tulivuoria?', ['se sijaitsee laattojen erkanemissaumassa ja kuuman pisteen päällä', 'se sijaitsee Euraasian ja Pohjois-Amerikan laattojen törmäysvyöhykkeellä', 'se on muodostunut koralliriutoista', 'se on syntynyt jäätikön kasaamana'], 2, 'Keski-Atlantin selänne ja kuuma piste tuottavat runsaasti magmaa. Islannin geoterminen energia perustuu tähän.'),
  Q('Mikä on luonnonriskien ja haavoittuvuuden yhteys?', ['sama luonnonilmiö aiheuttaa suuremmat tuhot köyhillä alueilla', 'luonnonilmiöt ovat aina samankokoisia kaikkialla, joten tuhotkin ovat samat', 'vauraus lisää haavoittuvuutta', 'haavoittuvuus riippuu vain ilmastosta'], 2, 'Rakennusten laatu, varoitusjärjestelmät ja pelastuspalvelut vaikuttavat siihen, kuinka pahoja seuraukset ovat.')
]);
M('GE5', 2, [
  Q('Mitä reilu kauppa tavoittelee?', ['parempia hintoja ja työoloja kehittyvien maiden tuottajille', 'ilmaisia tuotteita kuluttajille', 'kaupan kieltämistä kehitysmaista, joissa työolot ovat huonot', 'mahdollisimman halpaa tuotantoa'], 1, 'Reilun kaupan sertifikaatti takaa vähimmäishinnan ja yhteisöpalkkion esimerkiksi kahvin ja banaanin tuottajille.')
]);
M('GE5', 3, [
  Q('Miksi on tärkeää tarkistaa tilaston lähde ja ajankohta?', ['tilastot voivat olla vanhentuneita tai eri tavoin laskettuja', 'kaikki tilastot ovat aina virheellisiä', 'tilaston lähde ei vaikuta luotettavuuteen, jos luvut ovat tarkkoja', 'tilastoja ei saa käyttää vertailuun'], 1, 'Esimerkiksi väestötiedot muuttuvat, ja eri järjestöt voivat määritellä käsitteitä eri tavoin.')
]);

/* ---------- Uskonto, ET, äidinkieli, filosofia, terveystieto (2. erä, Codex) ---------- */
M('UE1', 1, [
  Q('Mitä siirtymäriitti merkitsee osallistujalle?', ['Sosiaalisen aseman muutosta', 'Vuodenkierron taitekohtaa', 'Pyhäkön uudelleenvihkimistä', 'Yhteisön syntymäpäivää'], 2, 'Esimerkiksi aikuistumisriitissä yhteisö tunnustaa jäsenensä uuden aseman.'),
  Q('Mitä liminaalivaiheessa oleva vihittävä kokee rituaaliteorian mukaan?', ['Hän on kahden aseman välissä', 'Hän on palannut entiseen rooliinsa', 'Hän johtaa jo seuraavaa vihkimystä', 'Hän on saanut uuden arvonimen'], 3, 'Vanha asema on jätetty ja uuteen vasta siirrytään.')
]);

M('UE1', 2, [
  Q('Miten sama ryhmä voi olla enemmistö maakunnassa ja vähemmistö koko maassa?', ['Alueiden väestörakenteet eroavat', 'Väestönlaskennan vuosi vaihtuu', 'Jäsenyyden ehdot muuttuvat', 'Uskontokunnan nimi vaihtuu'], 2, 'Osuus riippuu siitä, minkä alueen väestöön ryhmää verrataan.'),
  Q('Mikä on katsomuksellisen moniarvoisuuden esimerkki?', ['Eri vakaumukset saavat julkista tilaa', 'Valtio valitsee yhden sallitun opin', 'Kansalaisilta edellytetään samaa uskoa', 'Yksi yhteisö päättää muiden opeista'], 1, 'Moniarvoisuus antaa tilaa rinnakkaisille katsomuksille.')
]);

M('UE1', 3, [
  Q('Kuka yhdistetään perimätiedossa Jerusalemin ensimmäisen temppelin rakentamiseen?', ['Salomo', 'Daavid', 'Abraham', 'Samuel'], 2, 'Kuninkaiden kirjoissa rakennushankkeen toteuttaa Daavidin poika Salomo.'),
  Q('Mihin tapahtumaan käsite Babylonian pakkosiirtolaisuus viittaa?', ['Juudan asukkaiden karkotuksiin', 'Heprealaisten lähtöön Egyptistä', 'Kristittyjen pakoon Roomasta', 'Mekan kauppiaiden muuttoon'], 2, 'Babylonian hallitsijat siirsivät osan Juudan väestöstä Mesopotamiaan.')
]);

M('UE1', 4, [
  Q('Mikä Raamatun kirja koostuu pitkälti rukouksista ja ylistyslauluista?', ['Psalmit', 'Sananlaskut', 'Tuomarien kirja', 'Apostolien teot'], 1, 'Psalmeihin kuuluu myös valituslauluja.')
]);

M('UE1', 5, [
  Q('Mikä juhla aloittaa juutalaisen uuden vuoden syksyllä?', ['Roš hašana', 'Šavuot', 'Purim', 'Hanukka'], 2, 'Juhlaan kuuluu perinteisesti oinaansarvesta tehdyn torven soitto.'),
  Q('Mihin mezuza tavallisesti kiinnitetään?', ['Ovenpieleen', 'Rukousviittaan', 'Kirjakääröön', 'Juhlapöytään'], 2, 'Pieni kotelo sisältää Tooran kohtia pergamentille kirjoitettuina.')
]);

M('UE1', 6, [
  Q('Mitä juhlaa vietetään ramadanin päättyessä?', ['Id al-fitr', 'Id al-adha', 'Ašura', 'Mawlid'], 1, 'Id al-fitr on paaston päättymisen juhla.'),
  Q('Miksi ramadan alkaa eri vuosina eri kohdassa suomalaista kalenteria?', ['Islamilainen vuosi seuraa kuun vaiheita', 'Juhla sidotaan kevätpäiväntasaukseen', 'Ajankohta riippuu sadon kypsymisestä', 'Kuukaudet vuorottelevat vuodenaikojen mukaan'], 2, 'Kaksitoista kuunkiertoa kestää vähemmän kuin aurinkovuosi.')
]);

M('UE2', 1, [
  Q('Mikä päätös liittyy Milanon sopimukseen vuonna 313?', ['Kristityt saivat harjoittaa uskoaan', 'Kristinuskosta tuli ainoa sallittu uskonto', 'Rooman piispa sai maallisen vallan', 'Kirkko jakautui kahteen osaan'], 2, 'Konstantinus ja Licinius vahvistivat uskonnollisen suvaitsevaisuuden periaatetta.'),
  Q('Mikä maa omaksui kristinuskon valtionuskonnoksi jo 300-luvun alussa?', ['Armenia', 'Norja', 'Bulgaria', 'Unkari'], 1, 'Armenian kääntyminen kuuluu kristinuskon varhaiseen historiaan Kaukasuksella.')
]);

M('UE2', 2, [
  Q('Mitä katolinen kanonisaatio tarkoittaa?', ['Pyhäksi julistamista', 'Papiksi vihkimistä', 'Luostariin liittymistä', 'Hiippakunnan perustamista'], 2, 'Kanonisaatiossa kirkko tunnustaa vainajan pyhäksi.'),
  Q('Mihin sääntökuntaan Ignatius Loyola liittyy perustajana?', ['Jesuiittoihin', 'Benediktiineihin', 'Dominikaaneihin', 'Fransiskaaneihin'], 3, 'Jeesuksen seura tunnetaan muun muassa koulutustyöstään.')
]);

M('UE2', 3, [
  Q('Miten ortodoksisessa kirkossa toimitaan tavallisesti kastetun ja mirhavoidellun vauvan kohdalla?', ['Hän voi osallistua ehtoolliseen', 'Hän odottaa ensimmäistä rippiään', 'Hän odottaa lukutaidon oppimista', 'Hän käy ensin rippikoulun'], 2, 'Myös pienet lapset osallistuvat ehtoolliselle.'),
  Q('Mikä on panihida?', ['Vainajien muistopalvelus', 'Pääsiäisyön ristisaatto', 'Kirkon vihkimistoimitus', 'Paaston aloitusateria'], 2, 'Palveluksessa rukoillaan edesmenneiden puolesta.')
]);

M('UE2', 4, [
  Q('Mikä kaupunki oli Lutherin toiminnan keskus yliopisto-opettajana?', ['Wittenberg', 'Geneve', 'Zürich', 'Canterbury'], 2, 'Luther opetti Wittenbergin yliopistossa Raamatun selitysoppia.')
]);

M('UE2', 5, [
  Q('Missä kaupungissa Azusa Streetin herätys alkoi?', ['Los Angelesissa', 'Chicagossa', 'New Yorkissa', 'San Franciscossa'], 2, 'Vuonna 1906 alkanut herätys vauhditti helluntailaisuuden leviämistä.'),
  Q('Millä nimellä Jehovan todistajien kokoustila tunnetaan?', ['Valtakunnansali', 'Seurakuntakoti', 'Rukoushuone', 'Temppelisali'], 1, 'Valtakunnansaleissa kokoonnutaan muun muassa tutkimaan Raamattua.')
]);

M('UE2', 6, [
  Q('Mitä kirkkojen välinen saarnatuoliyhteys mahdollistaa?', ['Toisen kirkon pappi voi saarnata', 'Kirkot valitsevat yhteisen piispan', 'Seurakunnat yhdistävät taloutensa', 'Kirkot ottavat saman nimen'], 2, 'Yhteys koskee oikeutta julistaa sanaa toisen kirkon jumalanpalveluksessa.'),
  Q('Mikä on kristittyjen ykseyden rukousviikon päämäärä?', ['Lähentää eri kirkkokuntien jäseniä', 'Laatia uusi yhteinen raamatunkäännös', 'Valita kirkkojen yhteinen johto', 'Yhtenäistää kirkkovuoden värit'], 2, 'Viikon aikana järjestetään yhteisiä hartauksia yli kirkkokuntarajojen.')
]);

M('UE3', 1, [
  Q('Kuka on Ramayana-eepoksen päähenkilön puoliso?', ['Sita', 'Radha', 'Lakšmi', 'Parvati'], 2, 'Kertomuksen keskeinen juonilinja on Raman matka pelastamaan Sita.'),
  Q('Mikä eläin tunnetaan Shivan ratsuna nimeltä Nandi?', ['Härkä', 'Leijona', 'Norsu', 'Riikinkukko'], 2, 'Shivan temppelissä Nandin patsas katsoo usein kohti pyhäkköä.')
]);

M('UE3', 2, [
  Q('Mitä jainalainen oppi anekantavada korostaa?', ['Todellisuuden monitahoisuutta', 'Maailman kertaluonteista luomista', 'Kaikkien sielujen ykseyttä', 'Papiston erehtymättömyyttä'], 3, 'Yksittäinen näkökulma tavoittaa vain osan todellisuudesta.'),
  Q('Mitä sikhi tekee harjoittaessaan sevaa esimerkiksi keittiössä?', ['Palvelee muita pyyteettömästi', 'Valmistautuu yksinäiseen paastoon', 'Opettelee pyhää tekstiä ulkoa', 'Suorittaa pyhiinvaellusta'], 2, 'Vapaaehtoinen työ yhteisön hyväksi on yksi sevan muoto.')
]);

M('UE3', 3, [
  Q('Mitä Buddha torjui opettaessaan keskitietä?', ['Nautinnonhalun ja ankaran itsekidutuksen', 'Opiskelun ja käytännön harjoittelun', 'Myötätunnon ja viisauden tavoittelun', 'Yksinäisyyden ja yhteisöllisyyden'], 2, 'Keskitie välttää sekä aistinautintoihin uppoutumista että äärimmäistä askeesia.'),
  Q('Mitä Vinaya käsittelee buddhalaisessa tekstiperinteessä?', ['Luostariyhteisön sääntöjä', 'Buddhan aiempia elämiä', 'Maallikkohallitsijoiden lakeja', 'Temppelien rakennustapoja'], 3, 'Vinaya ohjaa munkkien ja nunnien elämää.')
]);

M('UE3', 4, [
  Q('Miten keisarillisen Kiinan virkatutkinnot levittivät kungfutselaisuutta?', ['Kokeissa vaadittiin klassikoiden tuntemusta', 'Kokeet järjestettiin suvun kotialttarilla', 'Tutkinnon sai vain luostarin jäsen', 'Virka periytyi opettajan pojalle'], 2, 'Virkaan pyrkivät opiskelivat kungfutselaisia tekstejä.')
]);

M('UE3', 5, [
  Q('Mitä japanilaisella pyhäköllä tehdään ema-laatalle?', ['Siihen kirjoitetaan toive', 'Siitä luetaan päivän ennustus', 'Sillä kerätään pesuvettä', 'Siihen kääritään suitsuke'], 2, 'Puulaatta ripustetaan pyhäkköalueelle.'),
  Q('Mitä japanilaisessa obon-juhlassa muistetaan?', ['Edesmenneitä sukulaisia', 'Keisarin kruunajaisia', 'Buddhan syntymää', 'Kevään ensimmäistä päivää'], 1, 'Perheet voivat käydä haudoilla ja sytyttää lyhtyjä.')
]);

M('UE3', 6, [
  Q('Mistä wiccan vuodenpyörä jäsentyy?', ['Vuodenaikojen taitekohdista', 'Perustajan elämänvaiheista', 'Hallitsijoiden valtakausista', 'Viikon rukoushetkistä'], 2, 'Juhlakiertoon kuuluu esimerkiksi päivänseisauksia.'),
  Q('Mitä suullisen perinteen toisistaan poikkeavat kertomusversiot auttavat tutkimaan?', ['Perinteen muuntumista eri tilanteissa', 'Kertojien tarkkoja syntymävuosia', 'Kertomuksen alkuperäistä sanamäärää', 'Kuulijoiden määrää eri vuosisatoina'], 2, 'Kertoja voi sovittaa esityksensä yleisöön ja paikalliseen ympäristöön.')
]);

M('UE4', 1, [
  Q('Mitä kohorttivaikutus tarkoittaa kirkkoon kuulumista tutkittaessa?', ['Saman sukupolven erityispiirre säilyy iän karttuessa', 'Jäsenosuus laskee kaikissa ikäryhmissä samana vuonna', 'Ihmiset liittyvät kirkkoon aina tietyssä iässä', 'Alueiden erot katoavat kuntaliitoksessa'], 2, 'Syntymävuosiltaan läheisiä ihmisiä voivat yhdistää yhteiset kokemukset.'),
  Q('Mikä kuvaa uskonnon yhteiskunnallista eriytymistä Suomessa?', ['Kouluhallinto irtautui kirkon ohjauksesta', 'Seurakunnat siirtyivät verkkoviestintään', 'Jumalanpalveluksen kieli uudistui', 'Kirkkokuoroon liittyi uusia jäseniä'], 2, 'Eriytymisessä yhteiskunnan osa-alueet saavat itsenäisiä tehtäviä.')
]);

M('UE4', 2, [
  Q('Mikä asia kuuluu uskonnollisen yhteisön sisäiseen päätösvaltaan?', ['Oman opin määrittelyä', 'Kunnan verojen määräämistä', 'Yleisten vaalien järjestämistä', 'Valtion rajojen valvontaa'], 2, 'Yhteisö päättää itse uskonsa sisällöstä.'),
  Q('Mikä erottaa vakaumuksen ilmaisemisen ihmisen sisäisestä vakaumuksesta uskonnonvapauden kannalta?', ['Ilmaisua voidaan tietyin ehdoin rajoittaa', 'Sisäinen vakaumus vaatii rekisteröitymisen', 'Ilmaisu on suojattu vain yksityiskodissa', 'Vakaumus on sidottu kansalaisuuteen'], 3, 'Uskonnon harjoittamista voidaan rajoittaa esimerkiksi muiden oikeuksien suojaamiseksi.')
]);

M('UE4', 3, [
  Q('Miten moniuskontoisen tilan käyttöä helpottaa siirrettävä kalustus?', ['Tilan voi järjestää eri käytäntöihin sopivaksi', 'Kaikki tilaisuudet saavat saman sisällön', 'Käyttäjien vakaumukset voidaan tunnistaa jo tilaan saavuttaessa', 'Juhlien ajankohdat yhtenäistyvät'], 1, 'Esimerkiksi lattiatilan tarve vaihtelee eri tilaisuuksissa.'),
  Q('Miten uskonnollisen juhlan vaikutusta kaupan arkeen voisi tutkia?', ['Vertaamalla myyntiä juhlaa edeltävinä ja tavallisina viikkoina', 'Vertaamalla kauppojen perustamisvuosia eri kaupunginosissa', 'Laskemalla seurakuntien työntekijät kunnittain', 'Luokittelemalla rakennuksia tyylikausittain'], 2, 'Ajallinen vertailu auttaa havaitsemaan juhlaan liittyviä kulutustottumuksia.')
]);

M('UE4', 4, [
  Q('Mikä oli itkuvirsien tehtävä karjalaisissa hautajaisissa?', ['Ilmaista surua ja saattaa vainajaa', 'Ennustaa seuraavan vuoden satoa', 'Vahvistaa kylien välinen sopimus', 'Nimetä suvun uusi päämies'], 2, 'Rituaalinen itku jäsensi eroa vainajasta.'),
  Q('Miksi karhusta käytettiin nimiä kuten mesikämmen?', ['Eläimen suoraa nimeämistä vältettiin', 'Sillä ilmaistiin karhun tarkka ikä', 'Nimi kertoi metsästäjän suvun', 'Nimi osoitti vuodenajan'], 2, 'Kiertoilmaisujen taustalla oli muun muassa karhuun liittyvä kunnioitus ja pelko.')
]);

M('UE4', 5, [
  Q('Mitä keskiaikainen kymmenys tarkoitti?', ['Kirkolle maksettua veroa', 'Kymmenen kylän pitäjää', 'Papin koulutuksen vaihetta', 'Paaston viimeistä viikkoa'], 2, 'Kymmenyksiä suoritettiin esimerkiksi viljana.'),
  Q('Missä kaupungissa toimi keskiaikainen dominikaanikonventti Suomessa?', ['Turussa', 'Oulussa', 'Helsingissä', 'Jyväskylässä'], 1, 'Turun dominikaanit harjoittivat saarna- ja opetustyötä keskiajalla.')
]);

M('UE4', 6, [
  Q('Miten sisäinen uskontokritiikki eroaa ulkoisesta?', ['Arvostelu nousee oman perinteen piiristä', 'Arvostelu käsittelee vain rakennuksia', 'Arvostelu julkaistaan nimettömänä', 'Arvostelu perustuu kyselytietoon'], 2, 'Jäsen voi vedota yhteisön omiin arvoihin vaatiessaan uudistuksia.'),
  Q('Mitä dialogin osallistuja tekee varmistaessaan ymmärtäneensä toista oikein?', ['Muotoilee kuulemansa uudelleen ja pyytää vahvistusta', 'Esittelee oman vastaväitteensä ennen puheenvuoron loppua', 'Kokoaa ryhmän näkemykset enemmistöpäätökseksi', 'Selittää puhujan motiivit tämän taustan perusteella'], 2, 'Vahvistuksen pyytäminen antaa toiselle mahdollisuuden korjata tulkintaa.')
]);

M('UE5', 1, [
  Q('Mitä votiiviesineen lahjoittaja usein ilmaisee?', ['Kiitosta saamastaan avusta', 'Oikeuttaan johtaa toimitusta', 'Jäsenyyttään käsityöläiskillassa', 'Aikomustaan vaihtaa ammattia'], 2, 'Pyhäkköön tuotu lahja voi täyttää aiemmin annetun lupauksen.'),
  Q('Mitä provenienssia selvittävä tutkija jäljittää temppeliveistoksesta?', ['Omistus- ja siirtohistoriaa', 'Kiven mineraalikoostumusta', 'Kuvan mittasuhteiden järjestelmää', 'Veistäjän työmenetelmiä'], 3, 'Esineen kulkureitti voi selvittää, miten se päätyi museoon.')
]);

M('UE5', 2, [
  Q('Mistä apostoli Pietarin tunnistaa usein kirkkotaiteessa?', ['Avaimista', 'Simpukasta', 'Harpuista', 'Kivitauluista'], 2, 'Avaimet viittaavat evankeliumin kohtaan taivasten valtakunnan avaimista.'),
  Q('Mikä on triptyykki?', ['Kolmiosainen kuvateos', 'Kolmiääninen kirkkolaulu', 'Kolmikerroksinen kellotorni', 'Kolmihaarainen kynttilänjalka'], 2, 'Monissa alttaritriptyykeissä keskikuvaa reunustavat avattavat siivet.')
]);

M('UE5', 3, [
  Q('Mihin kirkon saarnatuolia on käytetty?', ['Puheen pitämiseen', 'Kasteveden säilytykseen', 'Kuoron harjoitteluun', 'Kellojen soittamiseen'], 1, 'Korotettu paikka auttoi kuulijoita näkemään ja kuulemaan puhujan.'),
  Q('Mikä on moskeijan minbar?', ['Puhujan koroke', 'Peseytymisallas', 'Kupolin tukikaari', 'Sisäpihan portti'], 2, 'Minbarilta pidetään esimerkiksi perjantaisaarna.')
]);

M('UE5', 4, [
  Q('Mikä erottaa oratorion perinteisestä oopperaesityksestä?', ['Se esitetään yleensä ilman näyttämötoimintaa', 'Siinä lauletaan tavallisesti ilman säestystä', 'Se koostuu pelkistä soitinosuuksista', 'Sen esittää aina yksi laulaja'], 2, 'Oratorio kertoo tarinan usein kuoron, solistien ja orkesterin voimin.'),
  Q('Mitä tarkoittaa virren säkeistömuotoisuus musiikissa?', ['Sama sävelmä toistuu eri sanoilla', 'Jokaisella rivillä vaihtuu sävellaji', 'Kukin laulaja esittää oman melodiansa', 'Säestys korvaa joka toisen säkeen'], 3, 'Useita säkeistöjä lauletaan saman melodian mukaan.')
]);

M('UE5', 5, [
  Q('Mihin mytologiaan viittaus Ragnarökiin pelissä johtaa?', ['Skandinaaviseen', 'Egyptiläiseen', 'Kreikkalaiseen', 'Mesopotamialaiseen'], 1, 'Ragnarök kuvaa jumalten ja maailman kohtalonhetkiä pohjoismaisessa tarustossa.'),
  Q('Mitä feeniksin nousu tuhkasta tavallisesti symboloi?', ['Uudistumista tuhon jälkeen', 'Vallan siirtymistä perilliselle', 'Kohtalon vääjäämättömyyttä', 'Paluuvaellusta kotiseudulle'], 2, 'Myyttisen linnun uusi elämä tekee siitä uudelleensyntymisen vertauskuvan.')
]);

M('UE5', 6, [
  Q('Kenen kertomukseen viittaa maalaus miehestä suuren kalan sisällä?', ['Joonan', 'Danielin', 'Elian', 'Joosefin'], 2, 'Joona joutuu mereen paetessaan saamaansa tehtävää.'),
  Q('Mikä kohtaus on kuvassa, jossa opetuslapset tunnistavat matkakumppaninsa tämän murtaessa leipää?', ['Ateria Emmauksessa', 'Häät Kaanassa', 'Vuorisaarna', 'Ruokkimisihme järven rannalla'], 2, 'Luukkaan evankeliumissa matkakumppaniksi paljastuu ylösnoussut Jeesus.')
]);

M('UE6', 1, [
  Q('Mitä käytännöllinen teologia voi tutkia?', ['Saarnan vastaanottoa seurakunnassa', 'Antiikin käsikirjoitusten sukulaisuuksia', 'Heprean verbien kehitystä', 'Kolminaisuusopin loogista rakennetta'], 2, 'Ala tarkastelee esimerkiksi jumalanpalveluselämää ja sielunhoitoa.'),
  Q('Mitä uskontomaantieteilijä voi selvittää paikkatietoaineistolla?', ['Pyhäkköjen sijoittumista suhteessa asutukseen', 'Pyhiinvaeltajien yksityisiä rukousaiheita', 'Käsikirjoituksen kirjoittajan sanavalintoja', 'Uskontunnustuksen sisäistä johdonmukaisuutta'], 3, 'Kartalle yhdistetyt aineistot havainnollistavat alueellisia suhteita.')
]);

M('UE6', 2, [
  Q('Mikä tekee katsomuskyselystä paneelitutkimuksen?', ['Samat ihmiset vastaavat eri ajankohtina', 'Vastaajat keskustelevat ennen vastaamista', 'Kysymykset laaditaan asiantuntijaryhmässä', 'Tulokset julkistetaan keskustelussa'], 2, 'Paneeli mahdollistaa yksilöiden katsomusten muutosten seurannan.'),
  Q('Mitä tarkoittaa haastattelun litterointi?', ['Puheen kirjoittamista tekstiksi', 'Vastaajien valintaa arpomalla', 'Teemojen vertailua ryhmittäin', 'Kysymysten kokeilua ennakkoon'], 2, 'Kirjattu puhe helpottaa aineiston tarkkaa analyysia.')
]);

M('UE6', 3, [
  Q('Mikä verkkohartauden ominaisuus tukee eriaikaista osallistumista?', ['Tallenteen katselu jälkikäteen', 'Suoran lähetyksen yhteislaulu', 'Reaaliaikainen äänestys', 'Yhtäaikainen videopuhelu'], 1, 'Tallenteen voi avata itselle sopivaan aikaan.'),
  Q('Mikä osoittaa uskonnollisen auktoriteetin muuttumista verkossa?', ['Seuratut maallikot alkavat ohjata opin tulkintaa', 'Saarnan tallenteen kuvan- ja äänenlaatu paranee selvästi', 'Lehti vaihtaa painotaloa', 'Lähetysaika siirtyy iltaan'], 2, 'Verkossa näkyvyys voi antaa vaikutusvaltaa ilman virallista asemaa.')
]);

M('UE6', 4, [
  Q('Mitä uutisotsikon ilmaus ”erämaavaellus päättyi” vihjaa joukkueesta?', ['Pitkä menestyksetön kausi loppui', 'Joukkue siirtyi ulkoharjoitteluun', 'Pelaajat perustivat uuden seuran', 'Kilpailumatkat lyhenivät'], 2, 'Kielikuva ammentaa israelilaisten pitkästä matkasta kohti luvattua maata.'),
  Q('Mitä otsikon ”mannaa matkailuyrittäjille” sana manna kuvaa?', ['Tervetullutta apua', 'Raskasta velvoitetta', 'Ennalta sovittua maksua', 'Ratkaisematonta riitaa'], 2, 'Raamatun kertomuksessa kansa saa mannaa ravinnoksi autiomaassa.')
]);

M('UE6', 5, [
  Q('Mitä kehystämisen tutkija vertaa kahdesta samaa moskeijahanketta käsittelevästä uutisesta?', ['Esitetäänkö hanke tila- vai arvokysymyksenä', 'Kumpi juttu julkaistiin aikaisemmin aamulla', 'Kuinka monta merkkiä ingressit sisältävät', 'Paljonko lehtien tilaukset maksavat'], 3, 'Kehys ohjaa sitä, millaisena ongelmana asia esitetään.'),
  Q('Mitä uutisten henkilöityminen tarkoittaa kirkkovaaleja käsiteltäessä?', ['Huomio keskittyy ehdokkaiden elämäntarinoihin', 'Jutuissa verrataan puolueiden vaaliohjelmia', 'Tilastot esitetään vaalipiireittäin', 'Lehti julkaisee äänestysohjeet'], 2, 'Henkilöitymisessä yksilöt nousevat asiakysymysten edelle.')
]);

M('UE6', 6, [
  Q('Mikä on sovittelijan tehtävä katsomuskiistassa?', ['Auttaa osapuolia löytämään yhteinen ratkaisu', 'Antaa osapuolia sitova tuomio kuultuaan molempia osapuolia', 'Päättää oikeasta opintulkinnasta', 'Edustaa kiistan suurinta ryhmää'], 2, 'Sovittelussa ratkaisu pyritään rakentamaan osapuolten omista lähtökohdista.'),
  Q('Miksi vanha kuva tuhotusta pyhäköstä voi johtaa harhaan uuden kiistan uutisessa?', ['Se voi näyttää todisteelta tuoreesta tapahtumasta', 'Se voi muuttaa rakennuksen alkuperäistä käyttötarkoitusta', 'Se voi osoittaa kuvaajan kuuluneen yhteisöön', 'Se voi vahvistaa uutisen ajoituksen oikeaksi'], 2, 'Aitokin kuva voi antaa väärän käsityksen, jos sen ajankohta jää kertomatta.')
]);

M('UE7', 1, [
  Q('Mitä yhteistä on synagogalla ja moskeijalla käytön kannalta?', ['Molemmissa kokoonnutaan rukoilemaan', 'Molemmissa toimitetaan ehtoollinen', 'Molemmissa luetaan messu latinaksi', 'Molemmissa kastetaan vastasyntyneitä'], 1, 'Molemmat tilat toimivat myös opetuksen paikkoina.'),
  Q('Miten uskontotieteilijä voi tutkia pyhiinvaelluksen ruumiillisuutta?', ['Selvittämällä kävelyn ja väsymyksen merkitystä', 'Vertaamalla eri vuosisatojen jäsenrekistereitä', 'Ajoittamalla matkakertomusten käsikirjoituksia', 'Luokittelemalla uskontojen syntyalueita'], 2, 'Ruumiillisuuden tutkimus tarkastelee kehon kokemuksia osana uskonnon harjoittamista.')
]);

M('UE7', 2, [
  Q('Mitä yhteistä on buddhalaisella sanghalla ja kristillisellä luostarilaitoksella, kun sangha ymmärretään suppeasti?', ['Molemmissa on sääntöihin sitoutuneita luostariyhteisöjä', 'Molemmissa seurataan samaa pyhien kirjoitusten kokoelmaa', 'Molemmissa johtaja valitaan perimyksen kautta', 'Molemmissa palvotaan yhtä luojajumalaa'], 2, 'Sangha tarkoittaa suppeassa merkityksessä munkkien ja nunnien yhteisöä.'),
  Q('Mikä yhdistää Varanasia ja Amritsaria uskonnon näkökulmasta?', ['Ne ovat tärkeitä pyhiinvaelluskaupunkeja', 'Ne ovat saman uskonnon syntypaikkoja', 'Ne ovat buddhalaisen luostarielämän keskuksia Tiibetissä', 'Ne ovat islamin kaksi pyhintä kaupunkia'], 2, 'Varanasi on tärkeä hinduille ja Amritsar sikheille.')
]);

M('UE7', 3, [
  Q('Mitä kansalaisuskonnolla voidaan kuvata itsenäisyyspäivän vietossa?', ['Kansallisten tunnusten saamaa pyhän kaltaista asemaa', 'Vaalipiirien vaikutusta juhlan televisiointiin', 'Kirkon jäsenmaksujen käyttöä juhlien järjestelyissä', 'Juhlapäivän määräytymistä kirkkovuoden mukaan'], 2, 'Yhteiset rituaalit voivat antaa kansakunnalle erityistä symbolista merkitystä.'),
  Q('Mitä tutkitaan vertaamalla kirkkoa konserttisalina ja jumalanpalveluspaikkana?', ['Saman tilan erilaisia käyttötapoja ja merkityksiä', 'Kahden rakennustyylin historiallista alkuperää', 'Seurakuntien taloudellisia eroja', 'Konserttien suosiota eri maissa'], 2, 'Tilanteen tarkoitus vaikuttaa siihen, miten vierailijat toimivat ja kokevat tilan.')
]);

M('ET1', 1, [
  Q('Mikä väite ilmaisee käsityksen todellisuuden luonteesta?', ['Kaikki olemassa oleva on aineellista', 'Luontoa tulee kunnioittaa', 'Ihmisen on hyvä olla utelias', 'Ystävyys on rikkautta arvokkaampaa'], 2, 'Väite koskee sitä, millaisia asioita on olemassa.'),
  Q('Mikä havainto osoittaa ristiriidan ihanteen ja toiminnan välillä?', ['Rehellisyyttä korostava väärentää tuloksia', 'Kilpailua arvostava osallistuu turnaukseen', 'Luonnosta kiinnostunut retkeilee', 'Rauhaa puolustava sovittelee riitaa'], 1, 'Ihmisen teot voivat poiketa hänen julkilausutuista arvoistaan.')
]);

M('ET1', 2, [
  Q('Mikä kumoaisi väitteen ”Jokainen vapaaehtoinen tavoittelee mainetta”?', ['Yksi vapaaehtoinen, jota maine ei motivoi', 'Useita vapaaehtoisia, jotka saavat kiitosta', 'Yksi palkattu työntekijä, joka karttaa mainetta', 'Moni vapaaehtoinen, joka tunnetaan hyvin'], 2, 'Yleispätevän väitteen kumoamiseen riittää yksi vastaesimerkki.'),
  Q('”Hän on täysi-ikäinen, joten hän saa osallistua.” Mikä piilevä oletus tekee päätelmästä pätevän?', ['Kaikki täysi-ikäiset saavat osallistua', 'Vain täysi-ikäiset saavat osallistua', 'Osa osallistujista on täysi-ikäisiä', 'Monet aikuiset haluavat osallistua'], 3, 'Ensimmäinen ehto tekee täysi-ikäisyydestä riittävän perusteen.')
]);

M('ET1', 3, [
  Q('Kuka kokee rooliristiriidan?', ['Tuomarin pitäisi arvioida ystävänsä suoritus puolueettomasti, mutta ystävä odottaa suosintaa', 'Valmentaja ja joukkue haluavat molemmat kehittää yhteistyötä harjoituksissa', 'Oppilas ehtii samana iltana sekä harjoituksiin että kokeeseen, vaikka aikataulu on tiukka', 'Muusikko soittaa samaa teosta kahdessa ryhmässä'], 1, 'Ystävän ja tuomarin rooleihin kohdistuu keskenään ristiriitaisia odotuksia.')
]);

M('ET1', 4, [
  Q('Mikä erottaa elämäntyytyväisyyden hetkellisestä mielihyvästä?', ['Oman elämän arviointi kokonaisuutena', 'Kokemuksen poikkeuksellinen voimakkuus', 'Tunteen näkyminen kasvonilmeissä', 'Aistimuksen välitön palkitsevuus'], 2, 'Ihminen voi arvioida elämänsä hyväksi vaikeanakin päivänä.'),
  Q('Mitä Nozickin kokemuskone haastaa pohtimaan?', ['Riittääkö hyvään elämään miellyttävä kokemus', 'Voiko mielihyvää vertailla eri ikäryhmissä', 'Päättävätkö ihmiset aina järkiperäisesti', 'Säilyykö muisti ihmisen vanhetessa'], 3, 'Ajatuskoe erottaa simuloidut kokemukset asioiden todellisesta tekemisestä.')
]);

M('ET1', 5, [
  Q('Mikä on moraalisesti ansiokas mutta velvollisuuden ylittävä teko?', ['Vapaaehtoinen uhraus yli vaaditun', 'Sovitun velan maksu ajallaan', 'Pakollisen tehtävän suorittaminen', 'Toiselta lainatun esineen palautus'], 2, 'Etiikassa tällaisia ylimääräisiä hyviä tekoja kutsutaan supererogatorisiksi.'),
  Q('Mitä sääntöutilitaristi arvioi pohtiessaan salaisuuden säilyttämistä?', ['Yleisen käytännön vaikutusta hyvinvointiin', 'Tämän yhden teon välitöntä hyötyä tekijälle', 'Salaisuuden kertojan luonteenlaatua', 'Kiellon riippumattomuutta seurauksista'], 3, 'Arvioinnin kohteena ovat säännön yleisen noudattamisen seuraukset.')
]);

M('ET1', 6, [
  Q('Mikä aiheuttaa eturistiriidan stipendilautakunnassa?', ['Arvioija käsittelee oman lapsensa hakemusta', 'Hakemukset luetaan satunnaisessa järjestyksessä', 'Hakijoille annetaan sama määräaika', 'Perusteet julkaistaan etukäteen'], 1, 'Henkilökohtainen suhde voi vaarantaa puolueettoman arvioinnin.'),
  Q('Mikä tekee anteeksipyynnöstä vastuun tunnustavan?', ['Tekijä nimeää aiheuttamansa vahingon', 'Tekijä ihmettelee toisen herkkyyttä', 'Tekijä vertaa virhettään muiden tekoihin', 'Tekijä kiistää oman osuutensa'], 2, 'Vastuun ottaminen edellyttää oman toiminnan vaikutusten tunnistamista.')
]);

M('ET2', 1, [
  Q('Mikä on epävirallinen sanktio?', ['Kaveripiirin paheksunta', 'Tuomioistuimen määräämä sakko', 'Kilpailulautakunnan päätös', 'Viranomaisen kirjallinen varoitus'], 2, 'Ryhmän reaktio voi ohjata käytöstä ilman virallista menettelyä.'),
  Q('Mikä ryhmä toimii nuoren viiteryhmänä ilman jäsenyyttä?', ['Ammattilaiset, joiden tapoja hän jäljittelee', 'Matkustajat, joiden vieressä hän istuu bussissa', 'Asukkaat, joiden nimiä hän ei tunne', 'Ohikulkijat, joita hän ei huomaa'], 2, 'Viiteryhmä tarjoaa mittapuun omalle toiminnalle.')
]);

M('ET2', 2, [
  Q('Mitä republikaaninen vapauskäsitys painottaa?', ['Riippumattomuutta toisen mielivallasta', 'Kaikkien toiveiden välitöntä toteutumista', 'Velvoitteiden puuttumista yhteiselämästä', 'Valtion päätösten yksimielisyyttä'], 3, 'Jo mahdollisuus puuttua mielivaltaisesti toisen elämään voi kaventaa vapautta.'),
  Q('Miksi salattu olennainen tieto heikentää suostumuksen arvoa?', ['Valinta perustuu puutteelliseen käsitykseen', 'Valinta joudutaan tekemään yhdessä', 'Päätöksestä tulee julkinen ja kaikkien nähtävä', 'Päätöstä voi myöhemmin muuttaa'], 2, 'Tietoinen suostumus edellyttää mahdollisuutta ymmärtää valinnan merkitys.')
]);

M('ET2', 3, [
  Q('Mitä menettelytapojen oikeudenmukaisuus koskee kilpailussa?', ['Miten voittaja valitaan', 'Mihin palkinto käytetään', 'Miten yleisö viihtyy', 'Kuinka kallis palkinto on'], 2, 'Esimerkiksi johdonmukaiset arviointiperusteet koskevat päätöksentekotapaa.'),
  Q('Mikä on tasajaon mukainen tapa jakaa harjoitustilaa?', ['Jokaiselle ryhmälle yhtä monta tuntia', 'Eniten aikaa suurimmalle ryhmälle', 'Pisin vuoro kilpailun voittajalle', 'Lisävuoroja uusille ryhmille'], 2, 'Tasajaossa jokainen jakoyksikkö saa samansuuruisen osuuden.')
]);

M('ET2', 4, [
  Q('Mikä on suoran demokratian muoto?', ['Sitova kansanäänestys', 'Valtuuston kokous', 'Hallituksen neuvottelu', 'Eduskunnan valiokuntatyö'], 1, 'Kansalaiset ratkaisevat asiakysymyksen itse.'),
  Q('Miten esityslistan laatija voi käyttää valtaa jo ennen äänestystä?', ['Jättämällä aiheen käsittelyn ulkopuolelle', 'Laskemalla hyväksytyt äänet uudelleen', 'Allekirjoittamalla valmiin pöytäkirjan', 'Julkaisemalla äänestystuloksen'], 3, 'Käsiteltävien vaihtoehtojen rajaaminen vaikuttaa mahdollisiin päätöksiin.')
]);

M('ET2', 5, [
  Q('Mitä ihmisoikeuksien keskinäinen riippuvuus tarkoittaa?', ['Yksi oikeus tukee toisen toteutumista', 'Kaikilla oikeuksilla on sama historia', 'Oikeudet on kirjattu samaan asiakirjaan', 'Yksi oikeus korvaa muut oikeudet'], 2, 'Koulutus voi esimerkiksi helpottaa poliittista osallistumista.'),
  Q('Mikä tilanne koskee erityisesti yhdistymisvapautta?', ['Henkilöt perustavat katsomusseuran', 'Toimittaja kirjoittaa pääkirjoituksen', 'Matkailija vaihtaa asuinpaikkaa', 'Opiskelija valitsee oppikirjan'], 1, 'Yhdistymisvapaus mahdollistaa järjestäytymisen yhteisen asian ympärille.')
]);

M('ET2', 6, [
  Q('Mitä palkattoman hoivatyön tekeminen näkyväksi edellyttää ajankäyttötutkimuksessa?', ['Myös läheisten auttamiseen käytetty aika kirjataan', 'Vain verotettavat ansiot lasketaan yhteen', 'Työsopimukset jaotellaan keston ja työajan mukaan', 'Ammattiliitot luokitellaan aloittain'], 2, 'Ajankäyttö paljastaa työtä, josta ei synny palkkatietoja.'),
  Q('Mikä erottaa boikotin tavallisesta ostamatta jättämisestä?', ['Pyrkimys vaikuttaa toimijan käytäntöihin', 'Tuotteen tilapäinen loppuminen kaupasta', 'Tuotteen unohtuminen ostoslistalta', 'Kuluttajan rahojen loppuminen'], 2, 'Boikotissa ostamisesta pidättäytyminen toimii painostuskeinona.')
]);

M('ET3', 1, [
  Q('Mikä on esimerkki hiljaisesta tiedosta käsityöperinteessä?', ['Saven sopivan kosteuden tunteminen sormissa', 'Saven hinnan lukeminen kaupan hinnastosta', 'Valmistusvuoden tarkistaminen leimasta', 'Työpajan osoitteen etsiminen kartalta'], 1, 'Kokemuksen kautta opittua taitoa voi olla vaikea kuvata sanoilla.'),
  Q('Miten tutkija tekee tiheän kuvauksen silmäniskusta?', ['Selvittää eleen merkityksen kyseisessä seurassa', 'Mittaa silmäluomen liikkeen millisekunteina', 'Laskee silmäniskut kaikista tallenteista', 'Piirtää silmän rakenteen yksityiskohtaisesti'], 3, 'Tiheä kuvaus liittää toiminnan sen kulttuuriseen asiayhteyteen.')
]);

M('ET3', 2, [
  Q('Miten paikkaidentiteetti näkyy muuttaneen puheessa?', ['Vanha kotikylä on yhä osa sitä, kuka olen', 'Uusi asunto on edellistä lähempänä keskustaa', 'Junamatka kestää entistä pidempään', 'Kylän väkiluku on laskenut'], 2, 'Paikka voi säilyä osana minuutta muuton jälkeen.'),
  Q('Mitä diasporan käsitteellä tarkastellaan?', ['Hajallaan asuvan ryhmän yhteyttä lähtöseutuun', 'Saman kylän perheiden välisiä ikäeroja', 'Työyhteisön sisäistä tehtävänjakoa', 'Perheen vuosittaista lomamatkaa naapurimaahan'], 2, 'Yhteistä alkuperää voidaan vaalia yli valtioiden rajojen.')
]);

M('ET3', 3, [
  Q('Mitä kielipesässä pyritään vahvistamaan?', ['Kielen siirtymistä pienille lapsille', 'Aikuisten ammattisanaston hallintaa', 'Konekäännösten laatua', 'Viranomaistekstien luettavuutta'], 1, 'Lapset omaksuvat uhanalaista kieltä arjen toiminnassa.'),
  Q('Mikä aineisto kertoo parhaiten suomalaisen koulun monikielisistä käytännöistä välitunneilla?', ['Havainnot oppilaiden keskusteluista', 'Kunnan virallisten kielten luettelo', 'Koulun kielikurssien tuntimäärät', 'Oppikirjojen julkaisukielet'], 2, 'Arjessa käytettyjen kielten kirjo voi poiketa hallinnollisista luokituksista.')
]);

M('ET3', 4, [
  Q('Mikä esimerkki kuvaa sanattoman viestinnän tulkintaeroa?', ['Hiljaisuus tulkitaan joko kunnioitukseksi tai torjunnaksi', 'Sana kirjoitetaan kahdella tavalla eri sanakirjoissa', 'Puhuja vaihtaa kieltä kesken lauseen', 'Tulkin työvuoro siirtyy iltaan'], 2, 'Eleiden ja taukojen merkitys vaihtelee tilanteittain.'),
  Q('Mikä auttaa erottamaan yksilöllisen tavan ryhmän laajasta käytännöstä?', ['Useiden jäsenten tarkastelu eri tilanteissa', 'Yhden henkilön ensivaikutelman korostaminen', 'Ryhmän nimen alkuperän selvittäminen', 'Yksittäisen tapauksen tarkka ajoitus'], 3, 'Ryhmän sisäinen vaihtelu näkyy vertailemalla useita havaintoja.')
]);

M('ET3', 5, [
  Q('Miten suoratoistopalvelun valikoima ja todellinen näkyvyys eroavat?', ['Vain osa tarjonnasta päätyy suosituksiin', 'Kaikki teokset julkaistaan samana päivänä', 'Tekstitys muuttaa elokuvan alkuperämaan', 'Katsojat maksavat eri valuutoilla'], 2, 'Laajakin valikoima voi jäädä käyttäjälle osittain näkymättömäksi.'),
  Q('Mitä tarkoittaa kulttuurinen viive teknologian muuttuessa?', ['Normit mukautuvat hitaammin kuin tekniikka kehittyy', 'Kansainvälinen lähetys saapuu eri aikavyöhykkeelle', 'Museon näyttely avataan suunniteltua myöhemmin', 'Elokuvan käännös valmistuu ensi-illan jälkeen'], 2, 'Esimerkiksi uuden viestintätavan pelisäännöt voivat vakiintua vasta vuosien päästä.')
]);

M('ET3', 6, [
  Q('Mitä kaanonin muodostuminen tarkoittaa kirjallisuudessa?', ['Osa teoksista vakiintuu erityisen arvostetuiksi', 'Kaikkien teosten hinnat yhdenmukaistetaan', 'Kirjojen painokset numeroidaan uudelleen', 'Kirjailijat liittyvät samaan järjestöön'], 2, 'Koulujen ja kustantajien valinnat vaikuttavat siihen, mitä luetaan sukupolvesta toiseen.'),
  Q('Mikä antaa vähemmistöyhteisölle päätösvaltaa sitä käsittelevässä näyttelyssä?', ['Yhteisö valitsee esiteltävät kertomukset', 'Yhteisö saa kutsun näyttelyn avajaisiin', 'Museo kertoo yhteisölle kävijämäärän', 'Yhteisö saa kopion esitteestä'], 1, 'Sisältöjen valinta antaa mahdollisuuden vaikuttaa omaan julkiseen kuvaan.')
]);

M('ET4', 1, [
  Q('Mitä eroa on katsomuksen kuvaamisella ja sen oikeuttamisella?', ['Jälkimmäisessä esitetään perusteita sen hyväksymiselle', 'Jälkimmäisessä selvitetään kannattajien asuinalueet', 'Edellisessä todistetaan oppi oikeaksi', 'Edellisessä päätetään opin arvo'], 2, 'Kuvaileva tutkimus voi esittää katsomuksen sisällön arvioimatta sen totuutta.'),
  Q('Mikä on maailmankatsomusten vertailussa käytettävän ihannetyypin tehtävä?', ['Pelkästää olennaisia piirteitä vertailua varten', 'Valita moraalisesti paras katsomus malliksi', 'Kuvata yhden henkilön kaikki uskomukset', 'Ennustaa liikkeen tuleva jäsenmäärä'], 3, 'Ihannetyyppi on tutkijan rakentama käsitteellinen apuväline.')
]);

M('ET4', 2, [
  Q('Kuka kirjoitti teoksen Naisten oikeuksien puolustus?', ['Mary Wollstonecraft', 'Simone de Beauvoir', 'Hannah Arendt', 'Virginia Woolf'], 2, 'Wollstonecraft sovelsi valistuksen järjen ja tasa-arvon ihanteita naisten koulutukseen.'),
  Q('Mitä humanistien tunnus ad fontes kehotti tekemään?', ['Palaamaan alkuperäisiin lähteisiin', 'Noudattamaan uusinta kommentaaria', 'Luopumaan antiikin kielten opiskelusta', 'Turvautumaan suullisiin huhuihin'], 2, 'Tekstejä pyrittiin tutkimaan niiden alkukielillä.')
]);

M('ET4', 3, [
  Q('Miksi onnistunut ennuste ei yksin osoita teoriaa oikeaksi?', ['Kilpaileva teoria voi ennustaa saman tuloksen', 'Ennuste on aina pelkkä arvovalinta', 'Jokainen uusi havainto kumoaa sitä edeltävän teorian', 'Teoria voi käsitellä vain menneisyyttä'], 2, 'Teorioita erottelee paremmin koe, jossa niiden ennusteet poikkeavat.'),
  Q('Mikä on apuoletus kaukoputkella tehtävässä teoriakokeessa?', ['Laitteen optiikka toimii oletetulla tavalla', 'Tutkittava teoria on lopullisesti todistettu', 'Tutkija on saanut palkinnon työstään', 'Tähtitieteen historia alkaa antiikista'], 3, 'Havainnon tulkinta edellyttää oletuksia myös mittausvälineestä.')
]);

M('ET4', 4, [
  Q('Mitä reformismi painottaa yhteiskunnan muuttamisessa?', ['Asteittaisia uudistuksia', 'Äkillistä vallankumousta', 'Kaiken päätöksenteon jäädyttämistä', 'Palautumista säätyjakoon'], 2, 'Reformisti pyrkii muutoksiin esimerkiksi lainsäädäntöä uudistamalla.'),
  Q('Mikä on poliittisen manifestin tavallinen tehtävä?', ['Julkistaa liikkeen tavoitteet', 'Kirjata kokouksen puheenvuorot', 'Vahvistaa vaalipiirien rajat', 'Luetteloida jäsenmaksut'], 2, 'Manifesti esittelee ohjelman ja voi kutsua ihmisiä sen kannattajiksi.')
]);

M('ET4', 5, [
  Q('Mikä tekee katsomuksen alkuperään vetoamisesta virhepäätelmän?', ['Väitteen syntytavasta päätellään sen totuus', 'Väitteen rinnalle esitetään vaihtoehtoinen selitys', 'Väitteen tausta ajoitetaan lähteistä', 'Väitteen sisältö määritellään tarkasti'], 2, 'Lapsena opittu käsitys voi olla tosi tai epätosi.'),
  Q('Mitä yhteistä lähtökohtaa kaksi eri tavoin perusteltua auttamisvelvollisuutta voi ilmentää?', ['Jaettua arvoa erilaisista perusteluista huolimatta', 'Yhteistä käsitystä maailman synnystä', 'Saman auktoriteetin tunnustamista', 'Täydellistä yksimielisyyttä kaikista etiikan kysymyksistä'], 2, 'Ihmiset voivat pitää huolenpitoa tärkeänä eri katsomuksellisista syistä.')
]);

M('ET4', 6, [
  Q('Mikä arjen ratkaisu ilmentää katsomuksellista harkintaa ruokailussa?', ['Ruoka valitaan eläinten arvoa koskevan vakaumuksen mukaan', 'Ruoka valitaan sen mukaan, mikä valmistuu nopeimmin', 'Aterian koko sovitetaan nälän tunteeseen', 'Ruokalaji arvotaan listalta'], 1, 'Käsitys ihmisen suhteesta eläimiin voi ohjata päivittäisiä valintoja.'),
  Q('Mitä katsomuksellista jatkuvuutta perheen juhlatavoissa voi havaita vakaumuksen muuttuessa?', ['Tuttu laulu säilyy mutta saa uuden merkityksen', 'Kaikki vanhat tavat korvataan uusilla kerralla', 'Yhteiset juhlat lopetetaan kokonaan', 'Perhe luopuu kaikista lauluista'], 2, 'Vanha tapa voi jatkua esimerkiksi sukumuistona.')
]);

M('ET5', 1, [
  Q('Mikä ongelma syntyy, jos uskonnottomuutta tutkitaan vain ateistiyhdistyksen jäseniltä?', ['Järjestäytymättömien kokemukset jäävät sivuun', 'Kysely tavoittaa liikaa uskonnollisia johtajia', 'Vastaajat eivät voi kertoa kokemuksistaan', 'Jäsenmäärää ei voi selvittää'], 2, 'Yhdistyksen jäsenet ovat valikoitunut osa uskonnottomista.'),
  Q('Mitä sosiaalisen suotavuuden vinouma voi aiheuttaa katsomushaastattelussa?', ['Vastaaja mukautuu luulemiinsa odotuksiin', 'Haastattelija kadottaa äänitallenteen', 'Tutkija arpoo osallistujat luettelosta', 'Vastaaja ymmärtää kysymyksen väärin'], 3, 'Hyväksynnän tavoittelu voi muuttaa ilmoitettua kantaa.')
]);

M('ET5', 2, [
  Q('Mitä uskonnollisen perinteen leviämisestä voi päätellä kauppareittien varrelta löytyvistä samanlaisista pyhäköistä?', ['Kauppayhteydet ovat mahdollinen välityskanava', 'Kaikilla rakentajilla oli sama äidinkieli', 'Perinne syntyi jokaisella paikalla itsenäisesti', 'Kaikki kauppiaat tunnustivat samaa uskoa'], 2, 'Löytöjen sijainti antaa aiheen tutkia kulttuurisia kontakteja.'),
  Q('Miten kalliin sitoumuksen teoria selittää vaativaa uskonnollista rituaalia?', ['Vaivannäkö voi viestiä sitoutumisesta ryhmään', 'Rituaali muuttaa uskon taloudelliseksi sopimukseksi', 'Kustannukset ratkaisevat opin totuuden', 'Rituaalin hinta määrää sen iän'], 2, 'Vaativaan toimintaan osallistuminen voi vahvistaa muiden luottamusta.')
]);

M('ET5', 3, [
  Q('Miksi Kiinan ja pienen saaren uskontotilastoissa kannattaa erottaa osuus ja lukumäärä?', ['Väestöpohjat ovat erikokoiset', 'Uskonnot ovat kaikkialla yhtä yleisiä', 'Jäsenyys vaihtuu vuodenaikojen mukaan', 'Kyselyt mittaavat vain ikää'], 1, 'Pienikin suhteellinen osuus voi tarkoittaa suurta ihmisjoukkoa.'),
  Q('Miten usean perinteen samanaikainen harjoittaminen haastaa kyselyä, jossa saa valita yhden uskonnon?', ['Osa uskonnollisista sidoksista jää kirjaamatta', 'Vastaaja kirjataan automaattisesti kahdesti', 'Kyselyyn tulee liikaa vastausvaihtoehtoja', 'Kaikki vastaukset muuttuvat vertailukelpoisiksi'], 2, 'Yksi valinta ei tavoita rinnakkaisia sitoumuksia.')
]);

M('ET5', 4, [
  Q('Mikä erottaa uskonnon tutkimisen sen harjoittamisesta koulussa?', ['Rukousta analysoidaan tekstinä', 'Rukous lausutaan hartautena', 'Ryhmä hiljentyy yhteiseen rukoukseen', 'Opettaja johtaa siunaustoimituksen'], 2, 'Tekstin rakenteen tutkiminen palvelee tiedollista oppimistavoitetta.'),
  Q('Miten valtion tunnustuksellisuus voi näkyä sen symboleissa?', ['Valtion tunnuksessa viitataan virallisesti tiettyyn uskoon', 'Yksityishenkilö ripustaa kotiinsa uskonnollisen kuvan', 'Paikallinen kuoro esittää kirkkomusiikkia', 'Matkailija käy historiallisessa pyhäkössä'], 2, 'Julkisen vallan itse käyttämä tunnus voi ilmaista valtion suhdetta uskontoon.')
]);

M('ET5', 5, [
  Q('Mikä erottaa moraalisen perustelun tavan yleisyyttä koskevasta havainnosta?', ['Se antaa syyn pitää tekoa oikeana', 'Se luettelee teon yleisimmät muodot', 'Se kertoo tavan levinneisyysalueen', 'Se ajoittaa tavan synnyn'], 2, 'Yleisyys ei yksin ratkaise hyväksyttävyyttä.'),
  Q('Miksi yhden uskonnollisen johtajan lausunto ei ratkaise yhteisön jäsenten moraalikantoja?', ['Jäsenet voivat tulkita ohjeita eri tavoin', 'Lausunto koskee aina vain menneisyyttä', 'Jäsenet eivät tunne yhteisönsä opetuksia', 'Johtajalla ei voi olla vaikutusvaltaa'], 2, 'Virallisen opetuksen ja jäsenten näkemysten suhde on empiirinen kysymys.')
]);

M('ET5', 6, [
  Q('Mikä kysymys jättää puhujalle tilaa määritellä oman suhteensa juhlaan?', ['Mitä tämä päivä merkitsee sinulle?', 'Miksi kaikki teillä juhlivat samoin?', 'Miksi olet luopunut tavoistasi?', 'Kuka pakottaa sinut juhlimaan?'], 1, 'Avoin kysymys ei oleta tiettyä suhdetta perinteeseen.'),
  Q('Mitä dialogin fasilitaattori tekee?', ['Huolehtii keskustelun tasapuolisesta etenemisestä', 'Päättää lopuksi oikean katsomuksen', 'Laatii kaikille osallistujille yhteisen uskontunnustuksen', 'Edustaa suurinta katsomusryhmää'], 2, 'Ohjaaja esimerkiksi jakaa puheenvuoroja.')
]);

M('ET6', 1, [
  Q('Mitä tulevaisuuspyörän uloimmille kehille merkitään?', ['Muutoksen välillisiä seurauksia', 'Tutkittavan ilmiön aikaisempia nimiä', 'Osallistujien yhteystietoja', 'Ennusteiden virhemarginaaleja'], 2, 'Menetelmässä tarkastellaan myös seurausten seurauksia.'),
  Q('Mikä on itseään kumoava ennuste?', ['Varoitus ruuhkasta saa ihmiset vaihtamaan reittiä ja ruuhka jää syntymättä', 'Ennustettu ruuhka syntyy, koska tietöiden valmistuminen myöhästyy', 'Liikenne vähenee pyhäpäivänä odotetusti', 'Sääennuste epäonnistuu mittausvirheen vuoksi'], 3, 'Ennusteen julkistaminen muuttaa käyttäytymistä ja estää ennustetun tapahtuman.')
]);

M('ET6', 2, [
  Q('Mikä on esimerkki käyttäjää harhaan ohjaavasta käyttöliittymästä?', ['Tilaus jatkuu, vaikka painike näyttää peruutukselta', 'Tilaushinta näkyy selvästi ennen oston vahvistamista', 'Asiakas saa selkeän kuitin', 'Tilaaja voi vaihtaa tekstikokoa'], 1, 'Harhaanjohtava suunnittelu voi saada käyttäjän toimimaan vastoin aikomustaan.'),
  Q('Mitä suunnitellun vanhenemisen eettinen arviointi koskee?', ['Tuotteen käyttöiän tarkoituksellista lyhentämistä', 'Käyttäjän taitojen karttumista ajan myötä', 'Muotoilun historiallisten esikuvien valintaa', 'Tuotteen ikärajan ilmoittamista'], 2, 'Lyhyeksi suunniteltu käyttöikä voi lisätä jätettä ja hankintakuluja.')
]);

M('ET6', 3, [
  Q('Mitä laajentuneen mielen teoria ehdottaa muistivihkosta?', ['Se voi toimia osana ihmisen muistijärjestelmää', 'Se pystyy muodostamaan itsenäisiä aikomuksia', 'Se tekee kaikki muistot yhtä luotettaviksi', 'Se poistaa tarpeen ymmärtää lukemaansa'], 3, 'Jatkuvasti käytetty ulkoinen apuväline voi osallistua ajatteluprosessiin.'),
  Q('Mitä taitojen rapautumista automaation seurauksena kuvaa?', ['Navigaattoria käyttävä unohtaa kartanluvun', 'Oppija löytää verkosta karttakurssin', 'Matkailija vertailee kahta eri reittiä', 'Kartoittaja oppii uuden ohjelman'], 2, 'Harjoittelun väheneminen voi heikentää aiemmin hallittua taitoa.')
]);

M('ET6', 4, [
  Q('Mikä havainnollistaa kulutuksen rebound-ilmiötä?', ['Säästeliäämmällä autolla ajetaan entistä enemmän', 'Vanha auto korjataan uuden ostamisen sijaan', 'Matkoja yhdistetään polttoaineen säästämiseksi', 'Työmatka lyhenee muuton jälkeen'], 2, 'Käytön lisääntyminen syö osan tehokkuuden tuomasta säästöstä.'),
  Q('Mitä ennallistamisella tavoitellaan ojitetulla suolla?', ['Luontaisen vesitalouden palautumista', 'Turpeen noston tehostamista', 'Puiden kasvun nopeuttamista lannoitteilla', 'Rakennusmaan kuivattamista'], 2, 'Tavoitteena on palauttaa suolle ominaisia ekologisia prosesseja.')
]);

M('ET6', 5, [
  Q('Mikä on esimerkki rajat ylittävästä ulkoisvaikutuksesta?', ['Päästöt heikentävät ilmanlaatua naapurimaassa', 'Ostaja maksaa sovitun hinnan tuontituotteesta', 'Kuljetusyhtiö laskuttaa tavaran toimittajaa', 'Yritys maksaa palkkaa työntekijälle'], 2, 'Haitta kohdistuu myös kaupan ulkopuolisiin ihmisiin.'),
  Q('Mitä paikallinen omistajuus tarkoittaa kehityshankkeessa?', ['Alueen asukkaat määrittelevät tavoitteita ja johtavat toimintaa', 'Rahoittaja päättää hankkeen sisällön ja tilaa paikallisen käännöksen', 'Ulkopuoliset päättävät tavoitteet ennen vierailua', 'Tulokset esitellään vain rahoittajille'], 3, 'Omistajuus liittyy todelliseen päätösvaltaan.')
]);

M('ET6', 6, [
  Q('Mikä on toteutusaikomus opiskelutavoitteen tueksi?', ['Kun pääsen kotiin, avaan oppikirjan', 'Toivon innostuvani opiskelusta tulevaisuudessa', 'Arvostan monipuolista koulutusta', 'Pidän oppimista tärkeänä'], 1, 'Toteutusaikomus yhdistää tietyn tilanteen konkreettiseen tekoon.'),
  Q('Mitä minäpystyvyys koskee tulevaisuuden suunnittelussa?', ['Uskoa omiin kykyihin tietyssä tehtävässä', 'Tehtävän yhteiskunnallista arvostusta', 'Tavoitteen suosiota ystävien kesken', 'Hankkeen kustannuksia'], 2, 'Käsitys omasta pystyvyydestä vaikuttaa siihen, mihin ihminen ryhtyy.')
]);

M('ET7', 1, [
  Q('Kaksi yhtä huolimatonta kuljettajaa arvioidaan eri tavoin, koska vain toiselle sattuu vahinko. Mikä ongelma korostuu?', ['Moraalinen onni', 'Kulttuurinen relativismi', 'Eettinen egoismi', 'Arvojen yhteismitallisuus'], 3, 'Sattuma vaikuttaa siihen, kuinka moitittavana toimintaa pidetään.'),
  Q('Mitä hyvän elämän ulottuvuutta yksinäisyys suoraan koskee, vaikka tulot ja asuminen ovat kunnossa?', ['Koettua yhteyttä muihin', 'Aineellista elintasoa', 'Poliittista vapautta', 'Ympäristön turvallisuutta'], 2, 'Toivotun ja koetun läheisyyden ero voi aiheuttaa yksinäisyyttä.')
]);

M('ET7', 2, [
  Q('Mitä kahden eri katsomuksen hautajaisista voi vertailla ottamatta kantaa kuolemanjälkeiseen elämään?', ['Miten omaiset osallistuvat vainajan muistamiseen', 'Kummassa perinteessä käsitys ikuisuudesta on oikea', 'Kumman rukous tavoittaa vainajan', 'Kumpi takaa sielun säilymisen'], 2, 'Osallistumista voi tutkia havainnoimalla toimituksia.'),
  Q('Mikä on aineettoman perinteen säilyttämistä käytännössä?', ['Mestari opettaa oppilaalle perinteisen laulutavan', 'Museo hankkii vanhan nuottitelineen', 'Arkisto korjaa vanhan rakennuksensa katon', 'Keräilijä ostaa soittimen'], 1, 'Taito pysyy elävänä, kun se siirtyy uusille tekijöille.')
]);

M('ET7', 3, [
  Q('Kunta antaa asukkaille päätösvallan osasta investointirahoja. Mistä on kyse?', ['Osallistuvasta budjetoinnista', 'Kunnallisen verotuksen kilpailutuksesta', 'Palvelujen yksityistämisestä', 'Viranhaltijoiden nimittämisestä'], 2, 'Asukkaat voivat ehdottaa ja valita rahoitettavia kohteita.'),
  Q('Mikä päätös jättää eniten liikkumavaraa, jos tilantarve tulevaisuudessa muuttuu?', ['Rakennetaan muunneltavia tiloja', 'Sidotaan tilat yhteen pysyvään käyttöön', 'Luovutaan kaikista laajennusvaroista', 'Estetään tilojen jakaminen osiin'], 2, 'Muunneltavuus mahdollistaa eri käyttötarkoituksia myöhemmin.')
]);

M('ÄI1', 1, [
  Q('Mihin tekstilajiin merkintä ”Päätettiin siirtää asia seuraavaan kokoukseen” sopii parhaiten?', ['Pöytäkirjaan', 'Kokouskutsuun', 'Vaalimainokseen', 'Ansioluetteloon'], 1, 'Merkintä dokumentoi tehdyn päätöksen.'),
  Q('Mikä erottaa henkilöhaastattelun kysymys–vastausmuodossa kirjoitetusta neuvontapalstasta?', ['Tavoitteena on esitellä haastateltavaa', 'Vastaukset annetaan kokonaisin virkkein', 'Kysymykset edeltävät vastauksia', 'Puheenvuorot erotetaan toisistaan'], 2, 'Sama rakenne voi palvella eri viestintätarkoituksia.')
]);

M('ÄI1', 2, [
  Q('Mitä ilmaus ”jopa johtaja saapui” vihjaa?', ['Johtajan tulo oli odottamatonta', 'Johtaja saapui ensimmäisenä', 'Johtaja oli ainoa osallistuja', 'Saapuminen tapahtui myöhään'], 2, 'Fokuspartikkeli jopa merkitsee asian jollakin tavalla yllättäväksi.'),
  Q('Mitä virkkeen ”Täällä se alkoi silloin” ymmärtäminen vaatii erityisesti?', ['Paikan ja ajan viittausten selvittämistä', 'Verbien taivutusluokkien tunnistamista', 'Sanojen etymologian selvittämistä', 'Lauseen tavumäärän tarkistamista'], 3, 'Täällä ja silloin saavat täsmällisen merkityksensä asiayhteydestä.')
]);

M('ÄI1', 3, [
  Q('Mihin käänteistä jäsentelyä käytetään luonnoksen arvioinnissa?', ['Toteutuneen rakenteen hahmottamiseen', 'Otsikon sanojen aakkostamiseen', 'Lähteiden julkaisuvuosien tarkistamiseen', 'Päätöskappaleen ulkoa opetteluun'], 2, 'Jokaisen kirjoitetun kappaleen pääasian kirjaaminen paljastaa aukkoja ja toistoa.'),
  Q('Mikä palaute koskee tekstin kokonaisrakennetta?', ['Ratkaisua käsitellään ennen ongelman esittelyä', 'Toisen virkkeen verbi on väärässä aikamuodossa', 'Kuvatekstistä puuttuu piste', 'Nimi on kirjoitettu pienellä'], 1, 'Palaute käsittelee asioiden esittämisjärjestystä.')
]);

M('ÄI1', 4, [
  Q('Lähde toteaa, että muutos saattaa auttaa. Mikä referaatti säilyttää varmuusasteen?', ['Kirjoittajan mukaan muutos voi auttaa', 'Kirjoittajan mukaan muutos auttaa aina', 'Kirjoittaja osoittaa muutoksen tehon', 'Kirjoittaja kiistää hyödyn'], 2, 'Mahdollisuutta ilmaiseva voi säilyttää lähteen varauksen.'),
  Q('Maanantaina Aino sanoi ”Palaan huomenna.” Miten asia referoidaan perjantaina ajan viittaus säilyttäen?', ['Aino sanoi palaavansa tiistaina', 'Aino sanoi palaavansa huomenna', 'Aino sanoi palanneensa sunnuntaina', 'Aino sanoi palaavansa perjantaina'], 2, 'Huominen määräytyy alkuperäisen puhehetken mukaan.')
]);

M('ÄI1', 5, [
  Q('Mitä otsikko ”Ollako vai eikö olla etänä” lainaa Hamletista?', ['Kysymyksen tunnistettavan muodon', 'Tapahtumapaikan kuvauksen', 'Päähenkilön koko elämäntarinan', 'Näytelmän loppuratkaisun'], 2, 'Tuttu rakenne liittää arkisen valinnan kuuluisaan pohdintaan.'),
  Q('Kenen arvio kuuluu sanassa ”onneksi” virkkeessä ”Johto ilmoitti, että remontti alkaa, onneksi vasta kesällä”, jos loppu on toimittajan lisäys?', ['Toimittajan', 'Johdon', 'Rakennuttajan', 'Kesätyöntekijöiden'], 3, 'Lisäys tuo uutiseen välitetyn tiedon rinnalle toisen äänen.')
]);

M('ÄI1', 6, [
  Q('Mikä on luvun ja yksikön yleiskielinen merkintä?', ['Viisi kilometriä eli 5 km', 'Viisi kilometriä eli 5km', 'Viisi kilometriä eli 5-km', 'Viisi kilometriä eli 5 Km'], 1, 'Lukuarvon ja yksikön tunnuksen väliin tulee väli.'),
  Q('Miten omistus ilmaistaan kirjoitetussa yleiskielessä?', ['Meidän ehdotuksemme hyväksyttiin', 'Meidän ehdotus hyväksyttiin', 'Meidän ehdotuksensa hyväksyttiin', 'Meidän ehdotukseni hyväksyttiin'], 2, 'Meidän-pronominin pariksi tulee omistusliite -mme.')
]);

M('ÄI2', 1, [
  Q('Mikä sanapari osoittaa vokaalin keston erottavan merkityksiä suomessa?', ['Tuli ja tuuli', 'Mato ja matto', 'Talo ja talon', 'Puu ja suu'], 2, 'Sanoissa tuli ja tuuli vaihtuu vain ensimmäisen vokaalin kesto.'),
  Q('Mikä on sanan taloissamme viimeisen osan -mme tehtävä?', ['Ilmaista monikon ensimmäistä persoonaa omistajana', 'Merkitä esineiden lukumäärää monikolliseksi', 'Ilmaista sijaintia sisäpuolella', 'Osoittaa liikkeen lähtöpaikka'], 3, 'Muodossa talo-i-ssa-mme monikon tunnus ja sijapääte edeltävät omistusliitettä.')
]);

M('ÄI2', 2, [
  Q('Mikä kartan osa kertoo, mitä eri värit merkitsevät?', ['Merkkien selite', 'Mittakaava', 'Pohjoisnuoli', 'Julkaisuvuosi'], 1, 'Selite yhdistää värit niiden kuvaamiin asioihin.'),
  Q('Mitä katkoviiva sarjakuvan puhekuplan reunana voi ilmaista, kun hahmo puhuu salaa?', ['Kuiskausta', 'Huutoa', 'Ajankulua', 'Paikanvaihdosta'], 2, 'Graafinen valinta voi kuvata äänen voimakkuutta.')
]);

M('ÄI2', 3, [
  Q('Mitä rinnakkaiskielisyys tarkoittaa yliopistossa?', ['Useita kieliä käytetään samoilla toiminta-alueilla', 'Kukin kieli varataan vain yhdelle oppiaineelle', 'Kaikki opetus siirretään yhdelle kielelle', 'Kielet asetetaan ikäjärjestykseen'], 2, 'Esimerkiksi tutkimuksesta voidaan viestiä sekä suomeksi että englanniksi.'),
  Q('Mitä kielitieteessä tarkoittaa käyttöalan menetys?', ['Kieltä lakataan käyttämästä tietyssä tehtävässä', 'Kieleen lainataan sanoja muista kielistä', 'Kielen puhujat muuttavat toiseen kaupunginosaan', 'Kielen taivutus yksinkertaistuu'], 3, 'Kieli voi säilyä kotona mutta väistyä esimerkiksi tieteestä.')
]);

M('ÄI3', 1, [
  Q('Mikä on metaviestintää ryhmässä?', ['”Puhummeko nyt toistemme päälle?”', '”Mitä tämä hanke maksaisi?”', '”Missä tapaamme huomenna?”', '”Kuinka pitkä raportista tulee?”'], 2, 'Metaviestinnässä keskustellaan itse viestinnästä.'),
  Q('Mikä palaute erottaa havainnon henkilön luonteen arvioinnista?', ['”Keskeytit puheenvuoroni kahdesti.”', '”Olet hämmästyttävän kärsimätön.”', '”Olet ryhmän itsekeskeisin jäsen.”', '”Et taida piitata muista.”'], 1, 'Havainto koskee yksilöitävää toimintaa.')
]);

M('ÄI3', 2, [
  Q('Mitä ele tekee ilmauksessa ”Se oli näin leveä”, kun puhuja levittää käsiään?', ['Täydentää puuttuvan mittatiedon', 'Kumoaa juuri puhutun väitteen', 'Siirtää vuoron kuulijalle', 'Päättää keskustelun'], 2, 'Käsien etäisyys näyttää, mihin näin viittaa.'),
  Q('Mikä on kysymyksen ”Onko sinulla hetki aikaa?” tehtävä ennen avun pyytämistä?', ['Tunnustella pyynnön edellytyksiä', 'Kuitata jo saatu apu', 'Korjata aiempi väärinkäsitys', 'Torjua esitetty ehdotus'], 3, 'Esijakso valmistelee varsinaista pyyntöä.')
]);

M('ÄI3', 3, [
  Q('Mikä on kielellistä lähentymistä keskustelussa?', ['Puhuja omaksuu kumppaninsa puhenopeuden', 'Puhuja siirtyy istumaan kumppaninsa viereen', 'Puhuja vaihtaa aihetta kesken tarinan', 'Puhuja päättää tapaamisen'], 2, 'Lähentymisessä puhetavat muuttuvat samankaltaisemmiksi.'),
  Q('Mikä sana viestii tuttavallisesta suhteesta isovanhempaan?', ['Mummo', 'Huoltaja', 'Sukulainen', 'Perheenjäsen'], 1, 'Mummo on arkinen ja usein läheisyyttä ilmaiseva nimitys.')
]);

M('ÄI4', 1, [
  Q('Mitä lukijan odotushorisonttiin kuuluu ennen romaanin avaamista?', ['Aiemmista lukukokemuksista syntyneitä oletuksia', 'Teoksen kaikkien henkilöhahmojen todelliset motiivit', 'Kirjailijan toteutumattomat suunnitelmat', 'Kustantajan salaiset myyntitavoitteet'], 2, 'Esimerkiksi tutun lajityypin piirteet ohjaavat ennakko-odotuksia.'),
  Q('Miksi salapoliisiromaanin toinen lukukerta voi muuttaa alun tulkintaa?', ['Ratkaisun tunteva huomaa aiemmin sivuuttamiaan vihjeitä', 'Alun tapahtumajärjestys vaihtuu jokaisella lukukerralla', 'Kertoja vaihtuu automaattisesti lukijan mukana', 'Lajityyppi muuttuu tietokirjaksi'], 2, 'Lopun tunteminen antaa yksityiskohdille uusia merkityksiä.')
]);

M('ÄI4', 2, [
  Q('Minkä lajin tunnistaa päivätyistä viesteistä, joita henkilöt lähettävät toisilleen läpi teoksen?', ['Kirjeromaanin', 'Päiväkirjan', 'Näytelmäarvostelun', 'Matkaoppaan'], 1, 'Kirjeromaanissa kirjeenvaihto kuljettaa kertomusta.'),
  Q('Mikä on faabelille ominainen yhdistelmä?', ['Inhimillistetyt eläimet ja opetus', 'Historialliset asiakirjat ja lähdeviitteet', 'Runomitta ja sankarin sukuluettelo', 'Näyttämöohjeet ja kuorolaulu'], 2, 'Eläinsadun avulla käsitellään usein ihmisten ominaisuuksia.')
]);

M('ÄI4', 3, [
  Q('Mitä ilmaus ”Seuraavat kymmenen vuotta jääkööt kertomatta” merkitsee kerronnan kestossa?', ['Ellipsiä', 'Kohtausta', 'Kuvailevaa taukoa', 'Hidastusta'], 3, 'Ellipsissä ajanjakso ohitetaan esittämättä sen tapahtumia.'),
  Q('Miten päähenkilön kokemukset esitetään yksikön toisessa persoonassa?', ['Tapahtumat kerrotaan sinämuodossa', 'Kertojia on kaksi peräkkäin', 'Tapahtumat sijoittuvat menneisyyteen', 'Päähenkilöstä käytetään hän-pronominia'], 2, 'Esimerkiksi ”Avaat oven ja astut sisään” asettaa puhutellun kokijan asemaan.')
]);

M('ÄI4', 4, [
  Q('Mikä tehokeino toistuu säkeiden ”Sinua odotan / talvea odotan” lopussa?', ['Epifora', 'Anafora', 'Alkusointu', 'Personifikaatio'], 2, 'Epiforassa sama sana tai sanaryhmä toistuu jaksojen lopussa.'),
  Q('Mikä tuottaa draamallista ironiaa?', ['Katsoja tietää ansasta, jota hahmo ei aavista', 'Hahmo kertoo yleisölle vitsin esiripun sulkeuduttua', 'Kaksi hahmoa kertoo saman uutisen yhtä aikaa', 'Lavastus vaihtuu kesken vuorosanan'], 2, 'Yleisö ymmärtää tilanteesta enemmän kuin hahmo.')
]);

M('ÄI4', 5, [
  Q('Miten pelin haarautuva juoni näkyy pelaajalle?', ['Valinta avaa eri tapahtumaketjuja', 'Taustamusiikin voimakkuus vaihtelee', 'Pelin kuvan tarkkuus muuttuu', 'Ohjain värisee liikkeessä'], 1, 'Valinnat voivat viedä tarinaa eri suuntiin.'),
  Q('Mitä elokuvan tarinamaailmaan kuuluva ääni on?', ['Hahmon avaamasta radiosta soiva laulu', 'Vain katsojalle kuuluva jännitysmusiikki', 'Lopputekstien päälle lisätty tunnussävel', 'Ulkopuolisen selostajan kommentti'], 2, 'Tarinan henkilötkin voivat kuulla radion.')
]);

M('ÄI4', 6, [
  Q('Mihin marxilainen kirjallisuudentutkimus kiinnittäisi erityistä huomiota tehdasromaanissa?', ['Omistajien ja työväen valtasuhteisiin', 'Kertojan aikamuotojen ja näkökulman vaihteluun', 'Runollisten vertausten rytmiin', 'Käsikirjoituksen musteen ikään'], 3, 'Luokka ja tuotantosuhteet ovat lähestymistavan keskeisiä käsitteitä.'),
  Q('Mitä reseptiohistoriaa tutkiva etsii vanhoista sanomalehdistä?', ['Teoksen saamia aikalaisarvioita', 'Kirjapainon koneiden teknisiä tietoja', 'Paperin hintojen muutoksia', 'Kirjailijan kotikunnan karttoja'], 2, 'Reseptio tarkoittaa teoksen vastaanottoa.')
]);

M('ÄI5', 1, [
  Q('Mikä on toimituksellinen sidonnaisuus jutussa paikallisyrityksestä?', ['Toimittaja omistaa yrityksen osakkeita', 'Toimittaja haastattelee yrityksen johtajaa', 'Toimittaja lukee yrityksen tilinpäätöstä', 'Toimittaja kuvaa yrityksen toimitiloja'], 2, 'Taloudellinen etu voi vaarantaa riippumattomuuden.'),
  Q('Miten lavastettu uutiskuva erotetaan tapahtumapaikalla otetusta dokumenttikuvasta lukijalle?', ['Kuvatekstissä kerrotaan lavastuksesta', 'Kuva muutetaan mustavalkoiseksi', 'Kuvan reunaan lisätään ohut kehys', 'Kuva rajataan neliöksi'], 1, 'Selkeä merkintä kertoo, miten kuva on syntynyt.')
]);

M('ÄI5', 2, [
  Q('Mikä sana ilmaisee kirjoittajan arvottavaa suhtautumista lauseessa ”Valtuusto hyväksyi surkean ehdotuksen eilen”?', ['Surkean', 'Hyväksyi', 'Ehdotuksen', 'Eilen'], 2, 'Adjektiivi arvioi ehdotuksen laatua kielteisesti.'),
  Q('Mikä tieto puuttuu otsikosta ”Kannatus kaksinkertaistui”, jos halutaan arvioida kannatuksen tasoa?', ['Lähtötilanteen kannatusosuus', 'Toimittajan työkokemuksen pituus', 'Artikkelin merkkimäärä', 'Lehden ilmestymistiheys'], 3, 'Suhteellinen muutos voi lähteä hyvin pienestä osuudesta.')
]);

M('ÄI5', 3, [
  Q('Miten ilmaus ”vain kupillisen hinta päivässä” pyrkii vaikuttamaan?', ['Tekemällä kustannuksesta vähäisen tuntuisen', 'Korostamalla koko vuoden yhteenlaskettuja menoja', 'Todistamalla tuotteen kestävyyden', 'Vertaamalla eri valmistajien laatua'], 2, 'Pieni arkinen vertailukohta ohjaa huomion yksittäiseen päivään.'),
  Q('Mitä tehokeinoa ilmaus ”rakennetaan siltoja sukupolvien välille” käyttää?', ['Konkreettista kuvaa yhteyden luomisesta', 'Tarkkaa tilastotietoa väestöryhmistä', 'Suoraa lainausta tutkimuksesta', 'Kirjaimellista rakennusohjetta'], 2, 'Silta toimii yhteistyön metaforana.')
]);

M('ÄI5', 4, [
  Q('”Kukaan ei ole osoittanut väitettä vääräksi, joten se on tosi.” Mikä virhe tässä on?', ['Tietämättömyyteen vetoaminen', 'Vastustajan henkilöön hyökkääminen', 'Seurausten liioitteleminen', 'Käsitteen vaihtaminen kesken päättelyn'], 3, 'Vastanäytön puute ei yksin todista väitettä.'),
  Q('Mihin analogia ”koulu on kuin puutarha, molemmat tarvitsevat hoitoa” perustuu?', ['Kahden asian oletettuun samankaltaisuuteen', 'Kahden tapahtuman ajalliseen järjestykseen', 'Käsitteen sanakirjamääritelmään', 'Enemmistön hyväksyntään'], 2, 'Analogia siirtää havainnon vertailukohteesta toiseen.')
]);

M('ÄI5', 5, [
  Q('Miksi kolmen lehden yhtäpitävät jutut eivät välttämättä ole riippumattomia lähteitä?', ['Ne voivat perustua samaan uutistoimistotekstiin', 'Ne voivat ilmestyä samana viikonpäivänä ja samaan aikaan', 'Niissä voidaan käyttää samaa kirjasinta', 'Ne voivat olla yhtä pitkiä'], 1, 'Tieto voi palautua yhteen alkuperäiseen lähteeseen.'),
  Q('Mitä kuvan CC BY -merkinnän BY-osa edellyttää käyttäjältä?', ['Tekijän ilmoittamista', 'Käytön rajaamista opetukseen', 'Kuvan säilyttämistä muuttamattomana', 'Erillisen käyttömaksun suorittamista'], 2, 'BY tarkoittaa nimeämisehtoa.')
]);

M('ÄI5', 6, [
  Q('Mikä virke sisältää yksilöidyn toimenpidevaatimuksen?', ['Kunnan tulee avata kirjasto sunnuntaisin', 'Kunnan kirjasto on viihtyisä paikka', 'Moni lukija kaipaa rauhaa viikonloppuna', 'Kirjastoista on keskusteltu paljon'], 2, 'Virkkeessä nimetään sekä toimija että vaadittu teko.'),
  Q('Mitä kysymys ”Kenen ääni jäi kuulematta?” auttaa erittelemään kaavoitusta koskevasta kannanotosta?', ['Näkökulmien valikoitumista', 'Virkkeiden keskipituutta', 'Rakennusten korkeuseroja', 'Julkaisun painosmäärää'], 2, 'Eri osapuolten näkyvyys vaikuttaa siihen, millainen kuva kiistasta syntyy.')
]);

M('ÄI6', 1, [
  Q('Mikä otsikkopari kertoo syy–seurausjäsennyksestä?', ['”Mistä kiire syntyy?” ja ”Mihin se johtaa?”', '”Kiire ennen” ja ”Kiire nyt”', '”Kiire kotona” ja ”Kiire koulussa”', '”Kiire puolesta” ja ”Kiire vastaan”'], 1, 'Ensimmäinen kysymys etsii syitä ja toinen vaikutuksia.'),
  Q('Mikä kysymys rajaa aiheen sekä tiettyyn ryhmään että ajankohtaan?', ['Miten abit rentoutuvat lukulomalla?', 'Miten suomalaiset viettävät vapaa-aikaa?', 'Miten nuoret palautuvat rasituksesta?', 'Miten arki muuttuu kesällä?'], 2, 'Abit määrittelee ryhmän ja lukuloma aikarajan.')
]);

M('ÄI6', 2, [
  Q('Mikä kommentti pyytää palautetta juuri päättelyn aukosta?', ['”Miten selittäisin siirtymän havainnosta päätelmään?”', '”Onko lähdeluetteloni aakkosjärjestyksessä?”', '”Onko johdannon aikamuoto johdonmukainen?”', '”Erottuvatko väliotsikot riittävästi?”'], 2, 'Kysymys kohdistuu perustelun ja väitteen yhteyteen.'),
  Q('Miten aineistoja yhdistävä kirjoittaja käsittelee kyselyä ja eri mieltä olevaa haastateltavaa täsmällisesti?', ['Erottaa ryhmän yleisen suuntauksen yksilön kokemuksesta', 'Toteaa haastateltavan kumonneen koko kyselyn tuloksen', 'Päättelee yhden haastattelun edustavan enemmistöä', 'Yhdistää lausumat yhden henkilön puheeksi'], 3, 'Yksilön kokemus voi poiketa ryhmän yleisimmästä vastauksesta.')
]);

M('ÄI6', 3, [
  Q('Mikä muoto täydentää virkkeen ”Suhtaudun ehdotukseen ___”?', ['Myönteisesti', 'Myönteinen', 'Myönteistä', 'Myönteisyys'], 2, 'Adverbi ilmaisee suhtautumisen tapaa.'),
  Q('Mikä verbi antaa täsmällisimmän kuvan hitaasta ja vaivalloisesta kävelystä?', ['Laahusti', 'Liikkui', 'Eteni', 'Kulki'], 1, 'Laahustaa kuvaa raskasta ja hidasta kulkua.')
]);

M('ÄI7', 1, [
  Q('Mikä on esimerkki esiintyjän huomion suuntaamisesta tehtävään oman suorituksen tarkkailun sijasta?', ['Hän selvittää, ymmärsikö yleisö esimerkin', 'Hän miettii, näkyykö hänen käsiensä vapina yleisölle', 'Hän tarkkailee omaa punastumistaan', 'Hän arvioi äänensä miellyttävyyttä'], 2, 'Kuulijoiden ymmärtäminen liittyy puheen viestintätavoitteeseen.'),
  Q('Mikä havainto antaa suoraa näyttöä kuulijoiden ennakkotiedoista?', ['Vastaukset esityksen alun sisältökysymykseen', 'Osallistujien istumajärjestys luentosalissa', 'Ilmoittautumisten ajallinen jakauma', 'Eturivin vapaiden paikkojen määrä'], 2, 'Vastaukset kertovat, mitä aiheesta jo tiedetään.')
]);

M('ÄI7', 2, [
  Q('Mikä ilmaus ennakoi puheenvuoron rakennetta?', ['”Ensin käsittelen syitä, sitten seurauksia.”', '”Tilanne on mielestäni vakava.”', '”Luin eilen kiinnostavan tutkimuksen.”', '”Kiitos teille kaikille kutsusta.”'], 1, 'Kuulija saa etukäteen tiedon etenemisjärjestyksestä.'),
  Q('Mitä saavutettavuutta parantavaa puhuja tekee kertoessaan ääneen kaavion päätrendin?', ['Välittää olennaisen tiedon myös kuvaa näkemättömille', 'Mahdollistaa kuvan värien tarkistamisen painossa', 'Poistaa tarpeen varmistaa tietojen alkuperä', 'Muuttaa havaintoaineiston mielipiteeksi'], 2, 'Sanallinen kuvaus täydentää näköön perustuvaa esitystä.')
]);

M('ÄI7', 3, [
  Q('Mitä litteraatioon merkitty pitkä tauko osoittaa varmasti?', ['Puheessa on katkos', 'Puhuja vastustaa ehdotusta', 'Puhuja unohti sanottavansa', 'Puhuja häpeää vastaustaan'], 2, 'Tauon syy vaatii lisää tulkintaa.'),
  Q('Miten haastattelun leikkaus voi muuttaa vastaajan kannan päinvastaiseksi sanoja muokkaamatta?', ['Liittämällä vastauksen eri kysymyksen perään', 'Tasoittamalla puheenvuorojen äänenvoimakkuutta', 'Poistamalla lopusta taustamelua', 'Lisäämällä alkuun ohjelman tunnuksen'], 3, 'Esimerkiksi kyllä-vastauksen merkitys riippuu kysymyksestä.')
]);

M('ÄI8', 1, [
  Q('Mikä on kansanrunouden parallelismia?', ['”Lähdin mailta lapsuuteni, kuljin kotini pihoilta”', '”Lähdin aamulla kotoa ja saavuin illalla perille”', '”Kuka siellä kulkee, kysyi vanha mies”', '”Matka päättyi, sillä tie katkesi”'], 2, 'Jälkimmäinen jakso toistaa edellisen ajatuksen muunneltuna.'),
  Q('Kuka kirjoitti näytelmän Kullervo 1800-luvulla?', ['Aleksis Kivi', 'Ilmari Kianto', 'Minna Canth', 'Juhani Aho'], 1, 'Kivi muokkasi kansanrunouden traagisen aiheen näyttämölle.')
]);

M('ÄI8', 2, [
  Q('Mitä uutta kulkutapaa Matti ja Liisa lähtevät ihmettelemään Juhani Ahon romaanissa?', ['Junamatkustamista', 'Höyrylaivaliikennettä', 'Linja-automatkustamista', 'Raitiovaunuliikennettä'], 2, 'Rautatie kuvaa maaseudun ihmisten kohtaamista teknisen muutoksen kanssa.'),
  Q('Kuka kirjoitti runokokoelman Dikter vuonna 1916?', ['Edith Södergran', 'Katri Vala', 'Elmer Diktonius', 'Hagar Olsson'], 3, 'Södergranin esikoiskokoelma uudisti ruotsinkielistä runoutta.')
]);

M('ÄI8', 3, [
  Q('Mitä esinettä sotamies Joose Keppilä kuljettaa lomamatkallaan Veijo Meren romaanissa?', ['Köyttä', 'Matka-arkkua', 'Ompelukonetta', 'Seinäkelloa'], 2, 'Manillaköyden tapahtumat kiertyvät erikoisen matkatavaran ympärille.'),
  Q('Mitä yhteiskunnallista ilmiötä Kalle Päätalon Iijoki-sarja valottaa päähenkilön elämän kautta?', ['Sosiaalista nousua köyhistä oloista', 'Aateliston vallan kasvua suuriruhtinaskunnassa', 'Keskiajan kauppiaiden järjestäytymistä', 'Ruotsin vallan ajan säätykiertoja'], 2, 'Omaelämäkerrallinen sarja kuvaa tietä köyhistä oloista kirjailijaksi.')
]);

M('ÄI8', 4, [
  Q('Kuka kirjoitti romaanin Ennen päivänlaskua ei voi?', ['Johanna Sinisalo', 'Emmi Itäranta', 'Rosa Liksom', 'Leena Krohn'], 1, 'Sinisalon romaanissa suomalaisen kansanperinteen peikko elää nykymaailmassa.'),
  Q('Mitä kaunokirjallisen tekstin suomentaja joutuu ratkaisemaan, jos alkuperäisteoksessa vaihdellaan suomea ja ruotsia?', ['Miten kielten välinen ero välittyy käännöksessä', 'Miten alkuperäisteoksen julkaisuvuosi muutetaan', 'Miten tekijän kansalaisuus määritellään', 'Miten painoksen koko lasketaan'], 2, 'Kielten vaihtelu voi ilmaista henkilösuhteita ja ryhmään kuulumista.')
]);

M('ÄI8', 5, [
  Q('Mikä teos rakentuu ruttoa paenneiden nuorten kertomista tarinoista?', ['Boccaccion Decamerone', 'Cervantesin Don Quijote', 'Danten Jumalainen näytelmä', 'Goethen Nuoren Wertherin kärsimykset'], 2, 'Kehyskertomuksessa seurue vetäytyy Firenzestä maaseudulle.'),
  Q('Minkä kirjallisen suuntauksen kokeisiin kuului automaattikirjoitus?', ['Surrealismin', 'Klassismin', 'Naturalismin', 'Valistusrealismin'], 3, 'Surrealistit pyrkivät tavoittamaan tiedostamattomia mielleyhtymiä.')
]);

M('ÄI8', 6, [
  Q('Miten sarjajulkaiseminen sanomalehdessä voi näkyä romaanin rakenteessa?', ['Jaksot päättyvät usein jännittävään tilanteeseen', 'Jokainen luku esittelee uuden kirjailijan', 'Henkilöt nimetään lehden tilaajien ja toimittajien mukaan', 'Tapahtumat etenevät uutisten aikataulussa'], 2, 'Avoin jännite houkuttelee lukemaan seuraavankin osan.'),
  Q('Mitä eroa saman teoksen ensipainoksen ja uusintapainoksen kansissa voi tutkia?', ['Miten teosta markkinoidaan eri aikojen lukijoille', 'Miten kirjailijan lapsuus on todellisuudessa kulunut', 'Miten jokainen lukija tulkitsee loppuratkaisun', 'Miten kertojan ikä on laskettu'], 2, 'Kansi ohjaa odotuksia jo ennen lukemista.')
]);

M('ÄI9', 1, [
  Q('Mikä työviesti kertoo sekä vastuun että määräajan?', ['”Aino toimittaa luonnoksen tiistaihin mennessä.”', '”Luonnos olisi hyvä saada melko pian.”', '”Aino voisi joskus tarkistaa tekstin.”', '”Tiistaina puhutaan luonnoksesta.”'], 1, 'Nimetty tekijä ja ajankohta tekevät tehtävästä selkeän.'),
  Q('Mitä suljetun viestintäkehän periaate edellyttää ohjeen antajalta vastaanottajan toistettua ohjeen?', ['Hän vahvistaa tai korjaa tulkinnan', 'Hän antaa seuraavan ohjeen heti', 'Hän siirtää vastuun sivulliselle', 'Hän lopettaa keskustelun vastaamatta'], 2, 'Vahvistus auttaa varmistamaan yhteisen ymmärryksen.')
]);

M('ÄI9', 2, [
  Q('Mitä kokouksessa tarkoittaa asian pöydällepano?', ['Käsittelyn siirtämistä myöhemmäksi', 'Ehdotuksen lopullista hylkäämistä', 'Äänestyksen tuloksen julistamista', 'Keskustelun avaamista yleisölle'], 2, 'Asia jää odottamaan myöhempää käsittelyä.'),
  Q('Mitä neuvottelun ankkurointivaikutus tarkoittaa?', ['Ensimmäinen tarjous ohjaa myöhempiä arvioita', 'Viimeinen tarjous mitätöi aiemmat ehdot', 'Osapuolet päättävät neuvottelupaikan yhdessä', 'Pöytäkirja vahvistaa sopimuksen ehdot'], 3, 'Aluksi mainittu summa voi muodostua vertailukohdaksi myöhemmille tarjouksille.')
]);

M('ÄI9', 3, [
  Q('Mikä ilmaus osoittaa oman osuuden tiimityössä?', ['”Laadin ryhmällemme perehdytysohjeen.”', '”Hankkeemme valmistui onnistuneesti.”', '”Tiimissä oli seitsemän jäsentä.”', '”Meillä oli paljon tehtävää.”'], 1, 'Aktiivinen minämuoto yksilöi hakijan panoksen.'),
  Q('Mitä portfoliolla voidaan osoittaa haastattelussa erityisen konkreettisesti?', ['Osaamisen kehittymistä työnäytteiden avulla', 'Työpaikan taloudellista tilaa ennen hakua', 'Muiden hakijoiden koulutustaustaa', 'Työnantajan tulevia henkilöstöpäätöksiä'], 2, 'Eri vaiheissa valmistuneet työt tekevät kehityksen näkyväksi.')
]);

M('ÄI9', 4, [
  Q('Mitä väitteen rajausta ilmaus ”ainakin pienissä ryhmissä” tekee?', ['Täsmentää väitteen soveltamisalaa', 'Nimeää tiedon alkuperäisen lähteen', 'Kumoaa vastustajan perustelut', 'Osoittaa puhujan ammattiaseman'], 2, 'Rajaus kertoo, millaisiin tilanteisiin puhuja ottaa kantaa.'),
  Q('Mikä yleisökysymys kohdistuu ehdotuksen toteuttamiskelpoisuuteen?', ['”Mistä saamme tarvittavat työntekijät?”', '”Kuka keksi hankkeen nimen?”', '”Miksi esityksen alussa oli musiikkia?”', '”Kenen ottama kansikuva on?”'], 2, 'Henkilöstön saatavuus vaikuttaa siihen, voiko suunnitelman toteuttaa.')
]);

M('ÄI9', 5, [
  Q('Mikä kysymys auttaa erottamaan ongelman oireen sen syystä?', ['”Mikä työvaihe viivästyttää palautuksia?”', '”Kuinka monta palautusta myöhästyi?”', '”Milloin viimeisin myöhästyminen kirjattiin?”', '”Mihin myöhästymiset merkitään?”'], 2, 'Työvaiheen tunnistaminen voi paljastaa viiveen syntymekanismin.'),
  Q('Miten nimellinen ryhmätekniikka vähentää ensimmäisen puhujan vaikutusta ideointiin?', ['Jäsenet kirjaavat ensin ideansa itsenäisesti', 'Puheenjohtaja ilmoittaa suosikkinsa aluksi', 'Ehdotukset tehdään aina ikäjärjestyksessä', 'Ensimmäinen idea otetaan vertailukohdaksi'], 3, 'Itsenäinen aloitus antaa tilaa erilaisille ratkaisuille.')
]);

M('ÄI9', 6, [
  Q('Mikä jatkokysymys rakentuu suoraan väitteelle ”Pitkä matka estää osallistumisen”?', ['”Auttaisiko etäyhteys sinua osallistumaan?”', '”Kuka suunnitteli tapahtuman julisteen?”', '”Mitä tarjoilua muut toivovat?”', '”Onko tapahtumalla jo nimi?”'], 1, 'Kysymys tarttuu mainittuun esteeseen.'),
  Q('Mikä on havaintoon perustuva arvio ryhmäkeskustelijan toiminnasta?', ['Hän yhdisti kahden puhujan ehdotukset', 'Hän halusi osoittaa olevansa muita viisaampi', 'Hän pelkäsi ryhmän kielteistä arviota', 'Hän ei välittänyt lopputuloksesta'], 2, 'Ehdotusten yhdistäminen on havaittavissa puheenvuorosta.')
]);

M('ÄI10', 1, [
  Q('Mikä väite vaatii tuekseen tietoa vaikutuksista eikä pelkästä suosiosta?', ['Myöhempi kouluaamu parantaa keskittymistä', 'Enemmistö oppilaista kannattaa myöhäisempää alkua', 'Myöhäinen aloitus on kyselyn suosituin vaihtoehto', 'Moni opettaja pitää muutoksesta'], 2, 'Väite koskee keskittymisen muutosta.'),
  Q('Mikä on selkeä toimintakehotus vetoomuksen loppuun?', ['”Allekirjoita vetoomus perjantaihin mennessä.”', '”Vetoomuksella on jo paljon kannattajia.”', '”Asia on ollut esillä perjantaista lähtien.”', '”Ratkaisu on lähellä.”'], 1, 'Imperatiivi ohjaa lukijaa tekemään tietyn teon.')
]);

M('ÄI10', 2, [
  Q('Mikä kysymys avaa esseessä käsitteen sisäistä jännitettä?', ['”Voiko vapaaehtoisesta auttamisesta tulla velvollisuus?”', '”Montako vapaaehtoista tapahtumassa oli?”', '”Missä auttajat kokoontuivat?”', '”Milloin ilmoittautuminen avattiin?”'], 2, 'Vapaa valinta ja velvollisuus asettuvat pohdittavaan suhteeseen.'),
  Q('Miten esseen lopun paluu alun bussipysäkille voi luoda kehärakenteen?', ['Sama tilanne näyttäytyy pohdinnan jälkeen uudessa valossa', 'Lopussa luetellaan kaikki käytetyt lähteet aikajärjestyksessä', 'Aloituksen tilalle kirjoitetaan uusi otsikko', 'Tekstin keskelle lisätään toinen esimerkki'], 2, 'Alun ja lopun yhteinen kuva kehystää käsittelyä.')
]);

M('ÄI10', 3, [
  Q('Mitä romaanikatkelma voi suoraan osoittaa yksinäisyyttä käsittelevässä esseessä?', ['Miten henkilön ulkopuolisuutta kuvataan', 'Kuinka yleistä yksinäisyys on Suomessa', 'Miten tehokas uusi palvelu on väestötasolla', 'Kuinka paljon hoito maksaa vuodessa'], 2, 'Fiktio tarjoaa aineistoa kokemusten esittämisen analyysiin.'),
  Q('Miksi kahden kyselyn prosenttiosuuksia ei voi rinnastaa suoraan, jos toisessa kysytään päivittäistä ja toisessa viikoittaista käyttöä?', ['Käytön yleisyys on määritelty eri tavoin', 'Vastaajien nimet on poistettu molemmista', 'Kyselyt on julkaistu samalla kielellä', 'Tulokset on pyöristetty kokonaisluvuiksi'], 3, 'Kysymysten aikarajat määrittävät eri käyttäjäryhmät.')
]);

M('ÄI10', 4, [
  Q('Miten tekijä erottaa oman suomennoksensa julkaistusta käännöksestä lähdeviitteessä?', ['Lisää maininnan ”oma suomennos”', 'Merkitsee alkuteoksen nimen kursiivilla', 'Poistaa alkutekstin tekijän nimen', 'Lisää lainauksen ympärille sulkeet'], 2, 'Merkintä kertoo lukijalle, kuka vastaa sanamuodosta.'),
  Q('Mitä hakulauseke ”nuoret OR nuoriso” hakee Boolen logiikassa?', ['Ainakin toisen hakusanan sisältävät osumat', 'Vain molemmat sanat sisältävät osumat', 'Vain sanat peräkkäin sisältävät osumat', 'Molemmat hakusanat pois jättävät osumat'], 1, 'OR yhdistää vaihtoehtoiset hakutermit.')
]);

M('ÄI10', 5, [
  Q('Mikä on tarkoituksenmukainen välitavoite ennen kokonaista luonnosta?', ['Jokaiselle pääväitteelle on löytynyt perustelu', 'Jokainen pilkku on lopullisella paikallaan', 'Valmiin tekstin merkkimäärä tiedetään tarkasti', 'Lopullinen sanamuoto on lukittu'], 2, 'Välitavoitteen toteutumisen voi tarkistaa jo suunnitteluvaiheessa.'),
  Q('Miksi keskeneräiseen luonnokseen voi merkitä hakasulkeisiin ”tarkista vuosiluku”?', ['Kirjoittaminen voi jatkua ja tarkistuskohta löytyy myöhemmin', 'Lukija saa valmiissa tekstissä päättää oikean vuosiluvun', 'Merkintä toimii sellaisenaan lähdeviitteenä', 'Vuosiluku muuttuu tyylikeinoksi'], 2, 'Väliaikainen merkintä auttaa erottamaan luonnostelun tarkistamisesta.')
]);

M('ÄI10', 6, [
  Q('Mikä muoto on yleiskielinen käsky yhdelle lukijalle?', ['Ota yhteyttä', 'Ottaa yhteyttä', 'Otatte yhteyttä', 'Ottaisin yhteyttä'], 1, 'Ota on yksikön toisen persoonan imperatiivi.'),
  Q('Mikä virke ilmaisee yksiselitteisesti, että juuri Eeva voitti?', ['Eeva kertoi Annalle omasta voitostaan', 'Eeva kertoi Annalle tämän voitosta', 'Eeva kuuli Annan voittaneen', 'Eeva onnitteli Annaa voitosta'], 3, 'Omasta voitostaan viittaa tässä lauseen subjektiin Eevaan.')
]);

M('ÄI11', 1, [
  Q('Mitä ilmaus ”kuten edellä osoitin” tekee tutkimustekstissä?', ['Ohjaa lukijan aiempaan perusteluun', 'Esittelee ulkopuolisen asiantuntijan', 'Ilmaisee epäilyä tulosten pätevyydestä', 'Ennakoi seuraavaa tutkimuskysymystä'], 2, 'Teksti viittaa omaan aiempaan osaansa.'),
  Q('Mitä otsikoiden ”Vesi loppui” ja ”Yritys tyhjensi säiliön” vertailu paljastaa?', ['Vain toinen nimeää tapahtumalle toimijan', 'Molemmat ilmaisevat tarkan vesimäärän', 'Vain ensimmäinen kertoo tapahtuman syyn', 'Molemmat nimeävät saman vastuunkantajan'], 2, 'Jälkimmäisessä yritys esitetään toiminnan tekijänä.')
]);

M('ÄI11', 2, [
  Q('Mikä elokuvan kuvakoko tuo parhaiten näkyviin huulen pienen värähdyksen?', ['Erikoislähikuva', 'Puolikuva', 'Kokokuva', 'Yleiskuva'], 1, 'Erikoislähikuva rajaa huomion pieneen yksityiskohtaan.'),
  Q('Miten näytön alareunan teksti ”arkistokuvaa” ohjaa uutisvideon tulkintaa?', ['Kuvamateriaali on peräisin aiemmalta ajalta', 'Haastateltava on pyytänyt nimettömyyttä', 'Video sisältää katsojien kommentteja', 'Toimittaja esiintyy suorassa lähetyksessä'], 2, 'Merkintä erottaa aiemman tallenteen ajankohtaisesta kuvasta.')
]);

M('ÄI11', 3, [
  Q('Mitä kerronnassa tapahtuu, kun sama onnettomuus kerrotaan ensin lapsen ja sitten kuljettajan kokemana?', ['Yksi tapahtuma kerrotaan useaan kertaan', 'Useita tapahtumia kuvataan yhtenä tapana', 'Kerronta ohittaa ratkaisevan tapahtuman', 'Tarinan aika jatkuu keskeytyksettä'], 3, 'Kerronnan toistuvuus koskee tapahtumien ja kertomiskertojen suhdetta.'),
  Q('Mitä näyttämöohje ”Hän repii kirjeen sanaakaan sanomatta” antaa näyttelijälle?', ['Konkreettisen fyysisen toiminnan', 'Tarkan tunteen nimeämisen', 'Repliikin äänenkorkeuden', 'Roolihahmon lapsuusmuiston'], 2, 'Ohje määrää teon mutta jättää sen motiivin tulkittavaksi.')
]);

M('ÄI11', 4, [
  Q('Mitä lajiodotuksia hyödyntävä tulkinta kysyy rikosromaanin lopusta?', ['Miten ratkaisematon rikos rikkoo lukijan odotuksia?', 'Montako sivua viimeisessä luvussa on?', 'Missä kirjailija viimeisteli käsikirjoituksen?', 'Milloin kirja saapui painosta?'], 2, 'Rikoksen selvittäminen on monille dekkareille tyypillinen päätös.'),
  Q('Mikä havainto haastaa tulkinnan, jonka mukaan meri merkitsee runossa yksinomaan vapautta?', ['Puhuja kutsuu merta myös vankilakseen', 'Puhuja kuvaa merellä purjehtimista', 'Puhuja kertoo aaltojen väristä', 'Puhuja mainitsee meren kahdesti'], 2, 'Vankilan kuva tuo mukaan vastakkaisen merkityksen.')
]);

M('ÄI11', 5, [
  Q('Mikä tieto auttaa ratkaisemaan, keihin vaalipuheen ”me täällä” viittaa?', ['Puhujan ja kuulijoiden yhteinen tilanne', 'Äänitteen tekninen tallennusmuoto', 'Puheen keskimääräinen sanapituus', 'Litteroijan käyttämä kirjasintyyppi'], 1, 'Ryhmän rajat riippuvat puhujasta, yleisöstä ja paikasta.'),
  Q('Miten yksityisen viestin julkaiseminen sanomalehdessä muuttaa sen viestintätilannetta?', ['Vastaanottajajoukko laajenee', 'Alkuperäinen kirjoitushetki siirtyy', 'Lähettäjän henkilöllisyys vaihtuu', 'Alkuperäinen sanajärjestys kääntyy'], 2, 'Samat sanat päätyvät alkuperäistä laajemmalle yleisölle.')
]);

M('ÄI11', 6, [
  Q('Mikä aiheuttaa virkkeen ”Näin miehen kiikarilla” kaksitulkintaisuuden?', ['Kiikari voi olla havaintoväline tai miehen varuste', 'Verbi voi ilmaista mennyttä tai tulevaa aikaa', 'Miehen voi tulkita yksiköksi tai monikoksi', 'Puhuja voi olla ensimmäisessä tai toisessa persoonassa'], 3, 'Määritteen voi liittää joko näkemiseen tai mieheen.'),
  Q('Miten sanajärjestys muuttuu, kun ”Liisa avasi oven” vaihtuu muotoon ”Oven avasi Liisa”?', ['Tekijä siirtyy loppuun ja voi korostua uutena tietona', 'Tekijä muuttuu tekemisen kohteeksi ja verbi passiiviksi', 'Virkkeen aikamuoto vaihtuu', 'Oven avaajaa ei enää nimetä'], 2, 'Suomessa sanajärjestys auttaa jäsentämään tuttua ja uutta tietoa.')
]);

M('ÄI12', 1, [
  Q('Mitä virkkeen ”Vaikka satoi, jatkoimme” sivulause ilmaisee?', ['Odotuksenvastaista suhdetta', 'Toiminnan tarkoitusta', 'Tapahtuman seurausta', 'Epäsuoraa kysymystä'], 2, 'Sade olisi voinut keskeyttää toiminnan, mutta niin ei käynyt.'),
  Q('Mikä on sanan ”kirjoittajaltakin” lopussa olevan -kin-aineksen nimitys?', ['Liitepartikkeli', 'Omistusliite', 'Sijapääte', 'Monikon tunnus'], 1, 'Liitepartikkeli -kin voi ilmaista merkityksen myös.')
]);

M('ÄI12', 2, [
  Q('Mistä runon puhujan suora puhuttelu näkyy säkeessä ”Oi yö, kätke minut”?', ['Yölle osoitetusta käskystä', 'Puhujan nimen maininnasta', 'Menneen ajan verbimuodosta', 'Kahden puhujan vuorottelusta'], 2, 'Puhuja kääntyy yön puoleen kuin tämä voisi vastata.'),
  Q('Romaanissa kirjailijahahmo pohtii juuri lukemasi luvun kirjoittamista. Mikä piirre korostuu?', ['Metafiktiivisyys', 'Dokumentaarisuus', 'Runomittaisuus', 'Aikajärjestys'], 3, 'Teos kiinnittää lukijan huomion omaan rakentumiseensa.')
]);

M('ÄI12', 3, [
  Q('Mikä on virhe päätelmässä ”Koulun väri vaihtui ja arvosanat nousivat, joten uusi väri paransi oppimista”?', ['Ajallinen järjestys tulkitaan syyksi', 'Väite perustellaan puhujan asemalla', 'Vastapuolen näkemystä vääristellään', 'Valinta rajataan kahteen vaihtoehtoon'], 2, 'Muutkin tekijät voivat selittää arvosanojen nousua.'),
  Q('Mikä puheenvuoro siirtää keskustelun ehdotusten vertailusta päätöksentekoon?', ['”Kumman vaihtoehdon valitsemme?”', '”Mitä muita ideoita vielä on?”', '”Miten ehdotukset eroavat hinnaltaan?”', '”Mistä alkuperäinen idea tuli?”'], 1, 'Kysymys pyytää ryhmää tekemään valinnan.')
]);

M('FI1', 1, [
  Q('Mikä kysymys kuuluu erityisesti logiikan alaan?', ['Seuraako johtopäätös annetuista oletuksista?', 'Mikä tekee maisemasta kauniin?', 'Millainen on hyvä ystävä?', 'Onko aika olemassa ihmisestä riippumatta?'], 1, 'Logiikka tutkii pätevän päättelyn ehtoja.'),
  Q('Miksi filosofinen keskustelu voi edistyä ilman yksimielistä vastausta?', ['Kiistan taustalla olevat oletukset tarkentuvat', 'Enemmistön kanta muuttuu keskustelussa todeksi', 'Käsitteiden väliset erot katoavat', 'Perustelut muuttuvat tarpeettomiksi'], 2, 'Erimielisyyden täsmällinen paikantaminen lisää ymmärrystä.')
]);

M('FI1', 2, [
  Q('Mikä seuraa väitteestä ”Kaikki runoilijat eivät ole muusikoita”, kun sillä kiistetään kaikkien runoilijoiden muusikkous?', ['Ainakin yksi runoilija ei ole muusikko', 'Yksikään runoilija ei ole muusikko', 'Kaikki muusikot ovat runoilijoita', 'Joku muusikko ei ole runoilija'], 3, 'Yleisväitteen kielto edellyttää vähintään yhtä poikkeusta.'),
  Q('Jos joko A tai B pätee ja A ei päde, mitä voidaan päätellä?', ['B pätee', 'B ei päde', 'A ja B pätevät yhdessä', 'Kumpikin on epätosi'], 2, 'Vaihtoehdoista vähintään yhden täytyy toteutua.')
]);

M('FI1', 3, [
  Q('Mikä virhe on päätelmässä ”Jokainen koneen osa on kevyt, joten koko kone on kevyt”?', ['Koostumusvirhe', 'Kehäpäätelmä', 'Olkiukko', 'Vetoaminen perinteeseen'], 2, 'Osan ominaisuus ei aina siirry kokonaisuudelle.'),
  Q('Mikä tekee kysymyksestä ”Oletko jo lopettanut kokeissa lunttaamisen?” latautuneen?', ['Se olettaa vastaajan luntanneen', 'Se sisältää kaksi eri aikamuotoa', 'Se pyytää määrittelemään kokeen', 'Se tarjoaa avoimen vastaustilan'], 2, 'Sekä kyllä että ei voidaan tulkita oletuksen hyväksymiseksi.')
]);

M('FI1', 4, [
  Q('Mikä erottaa numeerisen identtisyyden laadullisesta samanlaisuudesta?', ['Kyse on yhdestä ja samasta oliosta', 'Kyse on kahdesta samanvärisestä esineestä', 'Olioilla on yhteinen valmistaja', 'Oliot kuuluvat samaan lajiin'], 3, 'Kaksi samanlaista kolikkoa ovat lukumääräisesti eri esineitä.'),
  Q('Mikä on tyyppiesimerkki abstraktista oliosta?', ['Luku seitsemän', 'Taululle piirretty numero', 'Puinen laskutikku', 'Paperinen hintalappu'], 1, 'Luku erotetaan sen fyysisistä merkinnöistä.')
]);

M('FI1', 5, [
  Q('Miten lumeasiantuntijuutta voi arvioida puhujan tutkinnosta huolimatta?', ['Selvittämällä, koskeeko osaaminen käsiteltävää alaa', 'Tarkistamalla, kuinka sujuvasti puhuja esiintyy', 'Vertaamalla puhujien seuraajamääriä', 'Laskemalla esityksessä käytetyt termit'], 2, 'Asiantuntemus on alakohtaista.'),
  Q('Miksi vain onnistuneiden ennustusten julkaiseminen vaikeuttaa menetelmän arviointia?', ['Epäonnistumisten osuus jää tuntemattomaksi', 'Onnistumisten ajankohta muuttuu epäselväksi', 'Ennusteiden sisältö muuttuu jälkikäteen', 'Jokainen ennuste muuttuu epätodeksi'], 2, 'Valikoitu aineisto voi antaa liian myönteisen kuvan osuvuudesta.')
]);

M('FI1', 6, [
  Q('Mikä on esimerkki käytännöllisestä osaamisesta erotuksena väitetiedosta?', ['Taito pysyä polkupyörällä tasapainossa', 'Tieto polkupyörän valmistusvuodesta', 'Väite renkaan materiaalista', 'Käsitys pyöräilyn historiasta'], 2, 'Taito ilmenee tekemisessä, vaikka tekijä ei osaisi selittää sitä.'),
  Q('Mitä idealisaatio tarkoittaa fysiikan mallissa?', ['Ilmanvastuksen kaltaisen tekijän tietoista sivuuttamista', 'Kaikkien mittausten hyväksymistä yhtä tarkoiksi', 'Mallin julistamista lopulliseksi ja kiistattomaksi totuudeksi', 'Tutkimuksen moraalisen tavoitteen asettamista'], 3, 'Yksinkertaistava oletus auttaa eristämään tutkittavan vaikutuksen.')
]);

M('FI2', 1, [
  Q('Mitä moraalinen toimijuus edellyttää eri tavalla kuin moraalisen huomion kohteena oleminen?', ['Kykyä arvioida omia tekoja moraalisesti', 'Kykyä herättää muissa myötätuntoa', 'Mahdollisuutta joutua vahingon kohteeksi', 'Riippuvuutta muiden huolenpidosta'], 2, 'Esimerkiksi vauvan etu voidaan ottaa huomioon, vaikka hän ei vielä vastaa teoistaan.'),
  Q('Miten emotivisti tulkitsee lausuman ”Varastaminen on väärin”?', ['Puhuja ilmaisee paheksuntaansa', 'Puhuja kuvaa lain historiallista syntyä', 'Puhuja mittaa enemmistön mielipidettä', 'Puhuja tunnistaa luonnontieteellisen ominaisuuden'], 3, 'Emotivismi painottaa moraalilausumien tehtävää asenteiden ilmaisijoina.')
]);

M('FI2', 2, [
  Q('Miten preferenssiutilitaristi arvioi päätöstä?', ['Sen perusteella, miten asianosaisten toiveet toteutuvat', 'Sen perusteella, noudattaako se vanhinta perinnettä', 'Tekijän luonteen jalouden perusteella', 'Tekijän yhteiskunnallisen aseman perusteella'], 2, 'Hyöty ymmärretään mieltymysten tai toiveiden täyttymisenä.'),
  Q('Mitä W. D. Rossin alustaville velvollisuuksille voi tapahtua ristiriidassa?', ['Painavampi velvollisuus voi syrjäyttää toisen', 'Vanhin velvollisuus saa aina etusijan', 'Molemmat velvollisuudet lakkaavat pysyvästi', 'Velvollisuudet muuttuvat mielihyväksi'], 3, 'Tilanteessa on punnittava esimerkiksi auttamista ja lupauksen pitämistä.')
]);

M('FI2', 3, [
  Q('Mitä kuolevaisuuden tiedostaminen voi selventää elämänvalinnoissa?', ['Mihin rajallisen aikansa haluaa käyttää', 'Kuinka pitkään kukin ihminen tulee elämään', 'Mikä tulevista tapahtumista on varma onnistuminen', 'Miten kaikki menetykset voi välttää'], 1, 'Ajan rajallisuuden pohtiminen voi auttaa asettamaan tavoitteita tärkeysjärjestykseen.'),
  Q('Mitä mukautuvien mieltymysten ongelma osoittaa hyvän elämän arvioinnista?', ['Puutteet voivat kaventaa sitä, mitä ihminen osaa toivoa', 'Ihmiset tavoittelevat kaikkialla samoja asioita', 'Kaikki toiveet voimistuvat entisestään niiden täyttyessä', 'Hyvinvointi voidaan lukea suoraan tuloista'], 2, 'Vähään tyytyminen voi johtua vaihtoehtojen puutteesta.')
]);

M('FI2', 4, [
  Q('Mitä tahallisuuden arviointi selvittää?', ['Oliko seuraus tekijän tavoitteena', 'Kuinka moni sai tietää seurauksesta', 'Mitä teko maksoi yhteiskunnalle', 'Kuinka pitkään seuraukset kestivät'], 2, 'Tavoiteltu seuraus erotetaan esimerkiksi ennakoimattomasta vahingosta.'),
  Q('Mikä kuvaa akrasiaa eli tahdonheikkoutta?', ['Ihminen toimii vastoin omaa harkittua arviotaan', 'Ihminen muuttaa kantaansa uuden tiedon vuoksi', 'Ihminen ei tunne käytettävissä olevia vaihtoehtoja', 'Ihminen toimii ulkoisen pakon alaisena'], 3, 'Tekijä pitää toista vaihtoehtoa parempana mutta valitsee silti toisin.')
]);

M('FI2', 5, [
  Q('Mikä erottaa eläinten hyvinvointia ja eläinoikeuksia painottavat perustelut toisistaan?', ['Jälkimmäiset voivat kiistää itse käyttöoikeuden', 'Jälkimmäiset koskevat vain eläinten terveyttä', 'Edelliset vaativat aina kaiken käytön lopettamista', 'Edelliset koskevat vain lajien säilymistä'], 2, 'Hyvinvointia voi parantaa hyväksyen käytön, jonka oikeusperustainen arvio torjuu.'),
  Q('Mikä on ympäristöpäätöksen palautumattomuuteen liittyvä eettinen huoli?', ['Tulevilta ihmisiltä katoaa valinnan mahdollisuus', 'Päätöksen hinta on ilmaistu nykyrahassa', 'Päätös tehdään useassa kokouksessa', 'Eri alojen asiantuntijat käyttävät päätöksestä eri termejä'], 2, 'Esimerkiksi sukupuuttoa ei voi myöhemmin perua.')
]);

M('FI2', 6, [
  Q('Mikä perustelu nojaa vastavuoroisuuteen?', ['Autan sinua, koska sinäkin autoit minua', 'Autan sinua, koska siitä maksetaan palkkaa', 'Autan sinua, koska muut katsovat', 'Autan sinua, koska lähden pian'], 1, 'Toisen aiempi teko annetaan perusteeksi vastata samalla tavoin.'),
  Q('Mikä on rakenteellisen ja yksilöllisen vastuun erottamisen tarkoitus?', ['Tunnistaa sekä käytäntöjen että omien valintojen vaikutukset', 'Osoittaa, että vastuu kuuluu aina vain yhdelle henkilölle', 'Korvata moraalinen arvio taloudellisella laskelmalla', 'Vapauttaa kaikki toimijat vastuusta'], 2, 'Epäkohta voi syntyä monen toimijan noudattamista säännöistä.')
]);

M('FI3', 1, [
  Q('Mitä tosiasiallisen vallan ja oikeutetun vallan ero havainnollistaa?', ['Totteleminen ei vielä osoita oikeutta käskeä', 'Oikeudenmukaista johtajaa totellaan aina', 'Vallan käyttö perustuu aina vaaleihin', 'Käskyvallan laajuus ratkaisee sen oikeutuksen'], 2, 'Ihminen voi totella pelon vuoksi pitämättä käskyä oikeutettuna.'),
  Q('Mikä on hiljaiseen suostumukseen nojaavan valtioteorian ongelma?', ['Maasta lähteminen voi olla käytännössä mahdotonta', 'Kansalaiset voivat allekirjoittaa kirjallisia sopimuksia', 'Valtio voi järjestää vaaleja säännöllisesti', 'Ihmiset osaavat ilmaista kantansa ääneen'], 3, 'Jääminen ei välttämättä ilmaise vapaaehtoista hyväksyntää.')
]);

M('FI3', 2, [
  Q('Mikä on esimerkki itsensä sitomisesta ennalta?', ['Pelaaja asettaa itselleen käyttörajan ennen peliä', 'Järjestäjä sulkee kaikki pelaajat ulos kesken pelin', 'Yleisö vaatii pelin lopettamista', 'Tuomari muuttaa kaikkien sääntöjä'], 2, 'Ihminen rajoittaa myöhempää toimintaansa aiemman harkintansa nojalla.'),
  Q('Mitä Harry Frankfurtin toisen asteen halu koskee?', ['Sitä, mitä ihminen haluaisi haluta', 'Sitä, mitä ihminen söisi seuraavaksi', 'Sitä, missä järjestyksessä tarpeet syntyivät', 'Sitä, mitä toinen ihminen tavoittelee'], 3, 'Ihminen voi esimerkiksi toivoa pääsevänsä eroon halustaan tupakoida.')
]);

M('FI3', 3, [
  Q('Mitä arpa jakoperusteena voi taata kahdelle yhtä ansioituneelle hakijalle?', ['Yhtä suuren mahdollisuuden tulla valituksi', 'Saman hyödyn toteutuneesta valinnasta', 'Valinnan eniten tarvitsevalle', 'Valinnan molemmille hakijoille'], 2, 'Reilu arvonta tasaa ennakkomahdollisuudet, vaikka vain yksi saa paikan.'),
  Q('Mitä relationaalinen tasa-arvo ensisijaisesti koskee?', ['Ihmisten suhteita ilman alistavia arvoeroja', 'Täsmälleen saman rahasumman jakamista jokaiselle', 'Samanlaisten mieltymysten omaksumista', 'Työtehtävien täsmälleen samaa kestoa'], 3, 'Keskeistä on kohdata muut tasavertaisina yhteiskunnan jäseninä.')
]);

M('FI3', 4, [
  Q('Mitä vaalisalaisuus suojaa?', ['Äänestäjän valinnan yksityisyyttä', 'Ehdokkaiden nimien salassapitoa', 'Äänestyspaikkojen sijaintitietoja', 'Puolueiden äänimäärien salaisuutta'], 1, 'Äänestäjän ei tarvitse paljastaa valintaansa muille.'),
  Q('Mitä poliittinen tilivelvollisuus edellyttää päättäjältä?', ['Valmiutta perustella toimintansa arvioijille', 'Oikeutta välttää päätösten julkinen arviointi', 'Velvollisuutta kannattaa enemmistöä aina', 'Oikeutta valita omat äänestäjänsä'], 2, 'Vallankäyttäjän toimintaa voidaan arvioida ja hänet voidaan saattaa siitä vastuuseen.')
]);

M('FI3', 5, [
  Q('Mitä meritokratian ihanne korostaa virkanimityksissä?', ['Osaamista ja saavutuksia', 'Perheen yhteiskunnallista asemaa', 'Pitkäaikaista puolueuskollisuutta', 'Valintaa satunnaisotannalla'], 2, 'Meritokraattinen peruste on henkilön oma ansio.'),
  Q('Mikä ajatus on pasifismille ominainen?', ['Ristiriitojen ratkaiseminen väkivallattomasti', 'Politiikan alistaminen talouskasvulle', 'Kansallisen yhtenäisyyden korostaminen kaikessa päätöksenteossa', 'Asiantuntijoiden yksinvalta'], 2, 'Pasifismi vastustaa sotaa konfliktien ratkaisukeinona.')
]);

M('FI3', 6, [
  Q('Mikä vallan muoto liittyy verkkoalustan oikeuteen määrätä näkyvyyden ehdoista?', ['Mahdollisuus säädellä julkisuuteen pääsyä', 'Mahdollisuus säätää valtakunnallisia lakeja', 'Oikeus ratkaista rikosoikeudellisia kiistoja', 'Oikeus kantaa kunnallisveroa'], 2, 'Alustan säännöt vaikuttavat siihen, ketkä tulevat kuulluiksi.'),
  Q('Mitä yhteiskuntapoliittinen polkuriippuvuus tarkoittaa?', ['Aiemmat ratkaisut rajaavat nykyisiä vaihtoehtoja', 'Päätökset syntyvät toisistaan riippumatta', 'Kaikki valtiot kehittyvät samassa järjestyksessä', 'Tulevaisuuden päätökset tunnetaan varmasti'], 3, 'Esimerkiksi infrastruktuuri voi tehdä suunnan vaihtamisesta kallista.')
]);

M('FI4', 1, [
  Q('Missä virkkeessä puhutaan sanasta eikä sen tavallisesta tarkoitteesta?', ['”Kissa” alkaa konsonantilla', 'Kissa nukkuu ikkunalaudalla', 'Kissa kehrää sylissä', 'Kissa jahtaa lelua'], 1, 'Lainausmerkit osoittavat, että tarkastellaan kielellistä ilmausta.'),
  Q('Mikä on väitelauseen ”Jos sataa, tie kastuu” käänteinen väite, kun ehdon ja seurauksen paikat vaihdetaan?', ['Jos tie kastuu, sataa', 'Jos ei sada, tie ei kastu', 'Jos tie ei kastu, ei sada', 'Sataa ja tie kastuu'], 2, 'Käänteisessä väitteessä alkuperäisestä seurauksesta tulee ehto.')
]);

M('FI4', 2, [
  Q('Mitä ristiriidattomuus yksin jättää avoimeksi fiktiivisen kartan tapauksessa?', ['Vastaako kartta mitään todellista aluetta', 'Voivatko kartan tiedot sopia yhteen', 'Onko kartassa keskenään ristiriitaisia tietoja', 'Sopiiko reitti kartan muihin merkintöihin'], 3, 'Sisäisesti johdonmukainen kartta voi kuvata keksittyä paikkaa.'),
  Q('Mitä totuuden ja oikeutuksen ero mahdollistaa?', ['Hyvin perusteltu käsitys voi osoittautua vääräksi', 'Tosi väite tunnetaan aina varmasti', 'Perustelematon arvaus on välttämättä väärä, vaikka sattuisi osumaan', 'Todisteiden määrä määrää menneisyyden'], 2, 'Saatavilla oleva näyttö voi johtaa harhaan.')
]);

M('FI4', 3, [
  Q('Mikä on Theseuksen laivan ajatuskokeen ydinkysymys?', ['Säilyykö esine samana osien vaihtuessa?', 'Voiko kone ajatella tietoisesti?', 'Onko luonnolla ihmisestä riippumatonta arvoa?', 'Miten aistihavainto oikeutetaan?'], 2, 'Koe tarkastelee identiteettiä ajallisen muutoksen läpi.'),
  Q('Mitä Maryn huoneen ajatuskoe pyrkii selvittämään?', ['Tuoko värin kokeminen uutta tietoa kaiken fysikaalisen tiedon lisäksi?', 'Voiko värejä nimetä ilman yhteistä kieltä ja sovittuja värisanoja?', 'Muuttuuko valon nopeus eri värisissä huoneissa?', 'Tunnistavatko kaikki ihmiset värit samalla tavalla?'], 3, 'Ajatuskoe asettaa vastakkain kokemuksen ja sen täydellisen fysikaalisen kuvauksen.')
]);

M('FI4', 4, [
  Q('Mikä on tiedollinen kumoaja havainnolle, jonka mukaan takki on punainen?', ['Tieto siitä, että huonetta valaisee punainen lamppu', 'Tieto siitä, että takki on valmistettu villasta', 'Tieto siitä, että omistaja pitää musiikista', 'Tieto siitä, että takki on uusi'], 2, 'Valaistus voi heikentää oikeutusta uskoa värivaikutelmaan.'),
  Q('Mikä tieto perustuu ensisijaisesti omaan itsetarkkailuun?', ['Huomaan olevani epävarma', 'Näen puun taipuvan tuulessa', 'Luen sään sanomalehdestä', 'Kuulen kellon lyövän'], 1, 'Itsetarkkailu kohdistuu omiin mielentiloihin.')
]);

M('FI4', 5, [
  Q('Mitä tutkimuksen ennakkorekisteröinti auttaa erottamaan?', ['Ennalta suunnitellut ja aineiston nähtyä syntyneet analyysit', 'Maksulliset ja ilmaiset tutkimusjulkaisut eri kirjastoissa', 'Kokeneet ja aloittelevat tutkijat', 'Kotimaiset ja ulkomaiset tutkimusryhmät'], 2, 'Suunnitelman ajoitus tekee myöhemmät muutokset näkyviksi.'),
  Q('Mitä operationalisointi tarkoittaa luottamusta tutkittaessa?', ['Käsitteen kytkemistä havaittaviin mittareihin', 'Mittarin tulosten julistamista yleispäteviksi', 'Tutkittavien nimien poistamista aineistosta', 'Tutkimusryhmän työnjaon suunnittelua'], 3, 'Luottamusta voidaan mitata esimerkiksi tietyillä kyselyväittämillä.')
]);

M('FI4', 6, [
  Q('Mikä on kontrafaktuaalinen kysymys tapahtuman selittämisessä?', ['Olisiko tulos muuttunut ilman lakkoa?', 'Kuinka monta ihmistä lakkoon osallistui?', 'Milloin lakko alkoi ja päättyi?', 'Kuka ilmoitti lakosta ensimmäisenä?'], 2, 'Kontrafaktuaali tarkastelee toteutumatta jäänyttä vaihtoehtoa.'),
  Q('Miten kaksi tutkimusta voi päätyä eri tuloksiin ilman loogista ristiriitaa?', ['Vaikutus on erilainen eri ikäryhmissä', 'Toinen tutkimus julkaistaan eri fontilla', 'Lehdillä on erilaiset tilaushinnat', 'Tutkijoiden nimet ovat eri järjestyksessä'], 2, 'Eri ryhmiä koskevat väitteet voivat olla samanaikaisesti tosia.')
]);

M('FI5', 1, [
  Q('Mikä seuraa väitteistä ”Jotkut opiskelijat ovat laulajia” ja ”Kaikki laulajat harjoittelevat”?', ['Jotkut opiskelijat harjoittelevat', 'Kaikki opiskelijat harjoittelevat', 'Kaikki harjoittelijat ovat opiskelijoita', 'Jotkut laulajat eivät opiskele'], 2, 'Laulajina toimivat opiskelijat kuuluvat myös harjoittelevien joukkoon.'),
  Q('Miksi väite ”Ajattelen juuri nyt” kestää oman epäilemisensä?', ['Epäileminen on itsessään ajattelua', 'Epäileminen todistaa aistien luotettavuuden', 'Muut ihmiset vahvistavat väitteen', 'Väite perustuu aiempiin kokemuksiin'], 3, 'Väitteen epäileminen toteuttaa sen kuvaaman toiminnan.')
]);

M('FI5', 2, [
  Q('Mikä esimerkki koskee laiminlyöntiä?', ['Valvoja jättää sovitun tarkastuksen tekemättä', 'Valvoja muuttaa tarkastuksen järjestystä', 'Valvoja kirjoittaa uuden ohjeen', 'Valvoja ilmoittaa puutteesta'], 1, 'Laiminlyönnissä velvoitettu teko jää tekemättä.'),
  Q('Mitä kahden saman seurauksen tuottaneen teon motiivien vertailu selvittää?', ['Miksi tekijät toimivat niin kuin toimivat', 'Paljonko hyötyä teoista yhteensä koitui', 'Kuinka moni sai teoista tietää', 'Kuinka kauan seuraukset kestivät'], 2, 'Sama lopputulos voi syntyä esimerkiksi myötätunnosta tai palkkion toivosta.')
]);

M('FI5', 3, [
  Q('Mikä erottaa päätöksen demokraattisen hyväksynnän sen taustaväitteen totuudesta?', ['Äänestys ratkaisee kannatuksen, mutta väite vaatii näyttöä', 'Äänestys tekee voittaneen väitteen aina todeksi', 'Yksimielisyys tekee väitteen tutkimisesta mahdotonta tai tarpeetonta', 'Vähemmistön väite on aina epätosi'], 2, 'Päätöksentekotapa ja tiedollinen perustelu ovat eri asioita.'),
  Q('Mikä on esimerkki vallan hajauttamisesta alueellisesti?', ['Päätösvaltaa siirretään keskushallinnolta kunnille', 'Ministeriöt yhdistetään yhdeksi keskusvirastoksi', 'Paikalliset päätökset alistetaan ministeriölle', 'Kaikki alueet saavat yhden yhteisen johtajan'], 2, 'Alueellinen hajautus tuo päätösvaltaa paikallistasolle.')
]);

M('TE1', 1, [
  Q('Mikä osoittaa, että toimintakyky riippuu myös ympäristöstä?', ['Hissi mahdollistaa pääsyn luokkaan liikuntarajoitteesta huolimatta', 'Oppilas saa tietää koulurakennuksen valmistumisvuoden ja arkkitehdin', 'Koulun nimi vaihtuu lukuvuoden alussa', 'Oppilas näkee kuvan uudesta luokasta'], 2, 'Esteetön ympäristö voi helpottaa osallistumista terveydentilan pysyessä samana.'),
  Q('Mikä mittari kuvaa terveyteen liittyvää poissaoloa opiskelussa?', ['Sairauspoissaolopäivien määrä', 'Koulumatkan keskimääräinen kesto', 'Suoritettujen kurssien määrä', 'Opiskeluryhmän koko'], 1, 'Poissaolot kuvaavat yhtä terveysongelmien vaikutusta koulunkäyntiin.')
]);

M('TE1', 2, [
  Q('Mitä elintapamuutoksen omaseuranta tarkoittaa?', ['Henkilö kirjaa päivittäiset kävelynsä', 'Ystävä kertoo omasta harjoittelustaan', 'Kunta rakentaa uuden kävelyreitin', 'Opettaja esittelee liikuntasuosituksen'], 2, 'Kirjaukset auttavat havaitsemaan oman käyttäytymisen säännönmukaisuuksia.'),
  Q('Mikä on selviytymissuunnitelma liikkumistottumuksen tueksi?', ['”Jos sataa, kävelen kauppakeskuksessa.”', '”Haluaisin ulkoilla useammin ensi vuonna.”', '”Kävely on minusta mukava laji.”', '”Ystäväni kävelevät paljon.”'], 3, 'Suunnitelmassa ennakoidaan este ja valitaan vaihtoehtoinen toimintatapa.')
]);

M('TE1', 3, [
  Q('Mitä terveysihanteiden historiallinen vaihtelu osoittaa?', ['Käsitys tavoiteltavasta kehosta riippuu osin ajasta', 'Ihmiskehon perusrakenne vaihtuu vuosikymmenittäin', 'Ihanteet perustuvat aina uusimpaan tutkimukseen', 'Kaikilla sukupolvilla on sama käsitys kunnosta'], 2, 'Eri aikoina on ihannoitu erilaisia kehon muotoja ja ominaisuuksia.'),
  Q('Miten määrällinen itsen mittaaminen näkyy arjessa?', ['Omaa unta kuvataan sovelluksen pisteillä', 'Unesta keskustellaan läheisen kanssa', 'Makuuhuoneen sisustusta muutetaan', 'Iltasatu luetaan lapselle'], 2, 'Laitteen tuottama luku on arvio yhdestä hyvinvoinnin piirteestä.')
]);

M('TE1', 4, [
  Q('Mikä arjen toiminta kehittää erityisesti tasapainon hallintaa?', ['Yhdellä jalalla seisominen', 'Puristusvoiman mittaaminen', 'Käsivarren ympäryksen mittaaminen', 'Istuen tehtävä sormien koukistus'], 1, 'Pieni tukipinta haastaa asennon säätelyä.'),
  Q('Mitä sosiaalinen aikaerorasitus eli sosiaalinen jetlag kuvaa?', ['Arki- ja vapaapäivien unirytmien eroa', 'Pitkän lennon aiheuttamaa aikaerorasitusta', 'Vuodenaikojen valoisuuden eroa', 'Päivittäisten ruoka-aikojen lukumäärää'], 2, 'Sosiaalinen aikataulu voi siirtää unen ajankohtaa suhteessa vapaasti valittuun rytmiin.')
]);

M('TE1', 5, [
  Q('Mikä kuvaa lisääntymisterveyteen liittyvää päätösvaltaa?', ['Mahdollisuus päättää omista lapsitoiveista', 'Kumppanin oikeus määrätä perheen koosta', 'Suvun oikeus päättää lasten hankinnasta', 'Yhteisön kaikille asettama lapsiluku'], 2, 'Ihmisellä on oikeus tehdä lisääntymistään koskevia valintoja.'),
  Q('Mitä kuukautiskierron seurannassa tarkoitetaan kierron ensimmäisellä päivällä?', ['Kuukautisvuodon alkamispäivää', 'Kuukautisvuodon loppumispäivää', 'Ovulaation jälkeistä päivää', 'Seuraavia kuukautisia edeltävää päivää'], 1, 'Kierto lasketaan vuodon alusta seuraavan vuodon alkuun.')
]);

M('TE1', 6, [
  Q('Mikä kuvaa opiskeluun liittyvää työn imua?', ['Tehtävään uppoutuminen ja innostus', 'Tehtävien lykkääminen pelon vuoksi', 'Jatkuva tarve todistaa oma arvo', 'Opiskelun kokeminen yhdentekeväksi'], 2, 'Opiskelun imuun kuuluvat tarmokkuus, omistautuminen ja uppoutuminen.'),
  Q('Mitä itsemyötätuntoinen suhtautuminen epäonnistumiseen tarkoittaa?', ['Tunnistaa pettymyksen ja kohtelee itseään ystävällisesti', 'Päättelee yhden virheen kertovan omasta arvottomuudesta', 'Kiistää koko tapahtuman ja välttää palautetta', 'Vaatii itseltään virheettömyyttä seuraavalla kerralla'], 2, 'Itsemyötätunto sallii virheen myöntämisen ilman itsensä vähättelyä.')
]);

M('TE2', 1, [
  Q('Mikä on sekoittava tekijä kahvinjuonnin ja väsymyksen yhteyttä tutkittaessa?', ['Vähäinen uni, joka lisää sekä kahvinjuontia että väsymystä', 'Haastattelulomakkeen väri, jota kaikki vastaajat pitävät samana', 'Julkaisukanavan nimi tutkimuksen valmistuttua', 'Tutkimusraportin sivumäärä'], 3, 'Yhteinen taustatekijä voi selittää havaitun yhteyden.'),
  Q('Mikä vinouma syntyy, jos kuntokyselyyn vastaavat lähinnä liikunnasta innostuneet?', ['Valikoitumisharha', 'Muistiharha', 'Vahvistusharha', 'Ankkurointiharha'], 2, 'Vastaajien liikuntatottumukset voivat poiketa koko kohderyhmän tavoista.')
]);

M('TE2', 2, [
  Q('Mitä kampanjan tavoittavuus kertoo?', ['Kuinka moni kohtasi viestin', 'Kuinka moni muutti tapojaan pysyvästi', 'Kuinka paljon sairastavuus väheni', 'Kuinka luotettava tutkimus oli'], 1, 'Viestin näkeminen on eri asia kuin käyttäytymisen muuttaminen.'),
  Q('Miksi terveysohjeen ymmärrettävyyttä testataan pyytämällä lukijaa kuvaamaan sen sisältö omin sanoin?', ['Tulkinnan mahdolliset virheet tulevat esiin', 'Ohjeen tieteellinen näyttö vahvistuu', 'Lukijan terveydentila selviää tarkasti', 'Tekstin julkaisija voidaan tunnistaa'], 2, 'Omin sanoin kertominen paljastaa, millaiseksi viesti on ymmärretty.')
]);

M('TE2', 3, [
  Q('Mikä asuinalueen ominaisuus vähentää auringon suoraa säteilyä jalankulkijaan keskipäivällä?', ['Jalkakäytävän ylle ulottuva puiden latvusto', 'Avoimelle aukiolle rakennettu leveä kiveys', 'Pysäköintialueen uusi asfalttipinta', 'Madallettu reunakiveys'], 2, 'Latvuston varjo katkaisee osan suorasta säteilystä.'),
  Q('Mitä altistumisen kestoa koskeva tieto täydentää melututkimuksessa?', ['Tietoa äänen voimakkuudesta', 'Tietoa äänilähteen valmistajasta', 'Tietoa rakennuksen omistajasta', 'Tietoa kyselylomakkeen pituudesta'], 3, 'Melualtistuksen arvioinnissa tarvitaan sekä äänitasoa että altistumisaikaa.')
]);

M('TE2', 4, [
  Q('Mikä on esimerkki työn kognitiivisesta kuormituksesta?', ['Keskeytykset katkaisevat jatkuvasti ajattelun', 'Painavan laatikon nostaminen kuormittaa selkää', 'Työhuoneen lämpötila nousee helteellä', 'Pitkä seisominen rasittaa jalkoja'], 2, 'Keskeytykset vaativat tarkkaavuuden siirtämistä ja tehtävän palauttamista mieleen.'),
  Q('Mikä on työpaikan läheltä piti -tilanne?', ['Hyllyltä putoava laatikko ohittaa työntekijän täpärästi', 'Työntekijä lukee uuden työvuorolistan', 'Varastoon tilataan lisää hyllyjä ja turvakenkiä', 'Työväline palautetaan oikealle paikalle'], 1, 'Vaaratilanteesta olisi voinut aiheutua vahinkoa.')
]);

M('TE2', 5, [
  Q('Miten negatiivinen vahvistaminen voi ylläpitää riippuvuuskäyttäytymistä?', ['Epämiellyttävä olo helpottaa hetkeksi toiminnan seurauksena', 'Toiminnasta seuraava rangaistus vähentää sen toistumista', 'Toiminnan ympärille muodostuu uusi ystäväpiiri', 'Henkilö saa osallistumisestaan palkinnon'], 3, 'Ikävän tuntemuksen poistuminen voi lisätä käyttäytymisen toistumista.'),
  Q('Mikä on opittu tilannevihje riippuvuuden yhteydessä?', ['Tuttu paikka herättää halun toistaa toimintaa', 'Toiminnan kustannukset kirjataan tilastoon', 'Henkilö lukee riippuvuuden määritelmän', 'Palvelun aukioloaika lyhenee'], 2, 'Paikka on voinut yhdistyä aiemmin koettuun palkitsevaan vaikutukseen.')
]);

M('TE2', 6, [
  Q('Mikä on pelaajan harha toisistaan riippumattomissa rahapelikierroksissa?', ['Tappiosarjan uskotaan lisäävän seuraavan voiton mahdollisuutta', 'Jokaisen kierroksen tulosta pidetään edellisistä riippumattomana', 'Pelaaja ymmärtää voivansa hävitä myös seuraavalla kierroksella', 'Pelaaja tietää sattuman vaikuttavan tulokseen'], 2, 'Aiemmat tulokset eivät muuta riippumattoman kierroksen voittotodennäköisyyttä.'),
  Q('Mikä kuvaa rahapelien haittojen ulottumista pelaajan lähipiiriin?', ['Perheen yhteisiin menoihin varatut rahat kuluvat peleihin', 'Pelaaja tutustuu peliyhtiön julkaisemiin sääntöihin', 'Pelin ulkoasu vaihtuu päivityksessä', 'Pelien valikoima kasvaa verkkopalvelussa'], 2, 'Taloudelliset seuraukset voivat kohdistua myös niihin, jotka eivät pelaa.')
]);

M('TE3', 1, [
  Q('Mitä historiallinen miasmateoria piti epidemioiden syynä?', ['Pilaantunutta ilmaa', 'Perittyjä geenivirheitä', 'Ravinnon vitamiinipuutoksia', 'Elimistön immuunireaktioita'], 2, 'Ennen mikrobiteorian vakiintumista tauteja selitettiin muun muassa pahanhajuisilla höyryillä.'),
  Q('Mikä aineisto auttaa selvittämään menneiden vuosisatojen kuolleisuutta Suomessa?', ['Seurakuntien haudattujen luettelot', 'Kaupunkien rakennuspiirustukset', 'Sanomalehtien tilausilmoitukset', 'Maatilojen satokartat'], 1, 'Seurakunnat kirjasivat kuolleita jo ennen nykyisiä väestörekistereitä.')
]);

M('TE3', 2, [
  Q('Mikä kuvaa endometrioosia?', ['Kohdun limakalvon kaltaista kudosta esiintyy kohdun ulkopuolella', 'Haiman insuliinia tuottavien solujen määrä vähenee', 'Keuhkoputket supistuvat ajoittain tulehduksen yhteydessä', 'Luun mineraalitiheys pienenee vähitellen'], 2, 'Endometrioosi on pitkäaikainen sairaus, johon voi liittyä voimakasta kuukautiskipua.'),
  Q('Miten pitkäaikaissairauden esiintyvyys voi kasvaa, vaikka uusia tapauksia ei ilmaannu aiempaa enemmän?', ['Sairauden kanssa eletään entistä pidempään', 'Kaikki sairastuneet paranevat entistä nopeammin', 'Sairauden kesto lyhenee jokaisessa ikäryhmässä', 'Aiemmat tapaukset poistetaan rekisteristä'], 3, 'Esiintyvyys riippuu sekä uusien tapausten määrästä että sairauden kestosta.')
]);

M('TE3', 3, [
  Q('Mitä endeemisyys tarkoittaa tautien alueellista esiintymistä kuvattaessa?', ['Tautia esiintyy alueella jatkuvasti tai tavanomaisesti', 'Tauti on hävinnyt pysyvästi kaikista maanosista', 'Tauti esiintyy ensimmäisen kerran ihmiskunnassa', 'Tauti aiheuttaa jokaiselle vakavat oireet'], 2, 'Endeemisyys kuvaa taudin vakiintunutta esiintymistä tietyssä väestössä.')
]);

M('TE3', 4, [
  Q('Mikä kuvaa hoidon jatkuvuutta pitkäaikaissairaudessa?', ['Sama tiimi seuraa sovitun hoitosuunnitelman toteutumista', 'Jokainen käynti aloitetaan ilman tietoja aiemmasta hoidosta', 'Potilas saa eri toimipisteistä ristiriitaiset ohjeet', 'Seurantavastuu jää sopimatta'], 2, 'Jatkuvuutta tukevat tuttu hoitosuhde ja tiedon kulku.'),
  Q('Mitä moniammatillinen yhteistyö voi tarkoittaa kuntoutuksessa?', ['Eri alojen ammattilaiset sopivat asiakkaan kanssa yhteiset tavoitteet', 'Sama ammattilainen kirjaa käynnin tiedot kahteen eri järjestelmään', 'Asiakas varaa itse uuden ajan samalle työntekijälle', 'Eri palvelut toimivat toisistaan tietämättä'], 2, 'Yhteistyössä yhdistetään useiden ammattien osaamista.')
]);

M('TE3', 5, [
  Q('Mikä eettinen ongelma liittyy tutkimukseen, jossa hyödyt koituvat hyväosaisille ja riskit jäävät heikossa asemassa oleville?', ['Hyötyjen ja haittojen epäoikeudenmukainen jakautuminen', 'Tutkimuksen liian yksityiskohtainen raportointi', 'Tulosten julkaiseminen usealla kielellä', 'Tutkijoiden keskinäinen työnjako'], 3, 'Oikeudenmukaisuus koskee myös sitä, ketkä osallistuvat riskeihin ja ketkä hyötyvät.'),
  Q('Miksi hoitovaihtoehdoista kertovan asiantuntijan taloudellinen yhteys valmistajaan on eettisesti merkittävä?', ['Oma etu voi vaikuttaa suosituksen puolueettomuuteen', 'Yhteys todistaa kaikki tutkimustulokset vääriksi', 'Yhteys takaa hoidon sopivuuden kaikille', 'Yhteys poistaa tarpeen kuulla potilasta'], 2, 'Eturistiriita on hyvä tunnistaa tietoa arvioitaessa.')
]);

M('TE3', 6, [
  Q('Miksi kahden kunnan kuolleisuutta verrataan ikävakioituna?', ['Ikärakenteen vaikutus vertailuun pienenee', 'Kuolinsyyt voidaan päätellä ilman rekistereitä', 'Kuntien asukasluvut muuttuvat yhtä suuriksi', 'Kaikki elintapaerot poistuvat vertailusta'], 3, 'Ikävakiointi auttaa vertaamaan väestöjä, joissa ikäryhmien osuudet eroavat.')
]);

M('TE4', 1, [
  Q('Mikä on esimerkki käytännöllisestä sosiaalisesta tuesta opiskelijalle?', ['Kaveri tuo poissaolon ajalta muistiinpanot', 'Opiskelija laatii itse lukujärjestyksen', 'Opiskelija pohtii omia tavoitteitaan', 'Opiskelija arvioi vireystilaansa'], 1, 'Kaverin konkreettinen apu helpottaa opiskeluun palaamista.'),
  Q('Mikä kuvaa psykologista irrottautumista opiskelusta?', ['Opiskelija lakkaa vapaahetkellä miettimästä tehtäviä', 'Opiskelija kertaa kokeen aiheita mielessään lenkillä', 'Opiskelija tarkistaa työviestit elokuvan aikana', 'Opiskelija suunnittelee seuraavaa lukujaksoa'], 2, 'Irrottautumisessa tehtäviin liittyvä ajattelu keskeytyy.')
]);

M('TE4', 2, [
  Q('Miksi koulumatkan liikenneturvallisuutta tutkiva kysyy myös läheltä piti -tilanteista?', ['Kaikki vaarapaikat eivät näy onnettomuustilastoissa', 'Matkojen pituudet voidaan päätellä vaaratilanteiden määrästä', 'Kulkutavan kysyminen käy tarpeettomaksi', 'Tilastot sisältävät vain onnistuneet matkat'], 2, 'Kokemustieto voi paljastaa vaaroja jo ennen vahinkoja.'),
  Q('Mikä on esimerkki ympäristön yhteisvaikutuksesta liikuntatottumuksiin?', ['Lähipuisto ja kävelyseura helpottavat yhdessä ulkoilua', 'Liikkuja mittaa oman suorituksensa ajan kahdesti', 'Koulun salin pinta-ala ilmoitetaan esitteessä', 'Asukas muistaa lapsuuden liikuntatunnin'], 2, 'Rakennettu ja sosiaalinen ympäristö voivat tukea samaa toimintaa.')
]);

M('TE4', 3, [
  Q('Miksi terveyspalvelun käyttömäärä ei suoraan kerro palvelun tarpeesta?', ['Osa tarvitsevista ei pääse palveluun', 'Jokainen käynti tarkoittaa uutta sairautta', 'Palvelun käyttäjät ovat aina samanikäisiä', 'Hoidon tarve on kaikissa kunnissa sama'], 2, 'Toteutuneet käynnit eivät sisällä tyydyttämätöntä tarvetta.'),
  Q('Mikä vertailu auttaa erottamaan paikallisen terveyshankkeen vaikutuksen yleisestä kehityksestä?', ['Muutosta verrataan vastaavaan alueeseen ilman hanketta', 'Hankkeen lopun tulosta verrataan sen omaan tavoitelukuun', 'Hankkeen osallistujat luokitellaan sukunimen mukaan', 'Hankkeen menot jaetaan hallinnonaloittain'], 3, 'Vertailualue auttaa arvioimaan, mitä olisi voinut tapahtua ilman hanketta.')
]);

/*@END*/
})();
