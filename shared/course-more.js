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

/* ---------- Äidinkieli (3. erä, pakolliset kurssit, Codex) ---------- */
M('ÄI1', 1, [
  Q('Missä tekstissä hakija perustelee sopivuuttaan avoimeen tehtävään?', ['Työhakemuksessa', 'Ansioluettelossa', 'Työpaikkailmoituksessa', 'Työtodistuksessa'], 1, 'Hakemuksessa hakija yhdistää osaamisensa tehtävän vaatimuksiin.'),
  Q('”Keitto tarjoiltiin kylmänä. Pyydän hyvittämään aterian hinnan.” Mitä tekstilajia katkelma edustaa?', ['Reklamaatiota', 'Tarjouspyyntöä', 'Tuoteselostetta', 'Ravintola-arviota'], 2, 'Asiakas ilmoittaa virheestä ja esittää hyvityspyynnön.'),
  Q('Mikä erottaa esityslistan kokouskutsun pelkistä aika- ja paikkatiedoista?', ['Ehdotettu käsittelyjärjestys', 'Osallistujien allekirjoitukset', 'Äänestystulosten kirjaaminen', 'Kokouksen päättymisen vahvistus'], 2, 'Esityslista kertoo ennakkoon, missä järjestyksessä asiat on tarkoitus käsitellä.'),
  Q('Miten lause ”Vesi jäätyy, koska lämpötila laskee riittävästi” jäsentää tietoa?', ['Syyn ja seurauksen avulla', 'Ongelman ja ratkaisun avulla', 'Kahden kannan vertailuna', 'Toiminnan vaiheiden ohjeena'], 1, 'Koska-lause selittää ilmiön syytä.'),
  Q('Mikä virke rikkoo selvimmin puolueettoman otteluselosteen tavoitetta?', ['Onneksi vieraat hävisivät.', 'Vieraat menettivät johtonsa.', 'Kotijoukkue tasoitti lopussa.', 'Ratkaisu syntyi jatkoajalla.'], 3, 'Onneksi ilmaisee selostajan toivoneen tiettyä tulosta.'),
  Q('Mikä tekee tekstistä nekrologin pelkän kuolinilmoituksen sijaan?', ['Vainajan elämäntyön arviointi', 'Kuolinpäivän tarkka ilmoittaminen', 'Omaisten nimien luetteleminen', 'Muistotilaisuuden ajan kertominen'], 3, 'Nekrologi on muistokirjoitus, jossa voidaan tarkastella vainajan elämäntyön merkitystä.')
]);
M('ÄI1', 2, [
  Q('”Pysäköinti sallittu vain asukkaille.” Kenet sana ”vain” rajaa luvan ulkopuolelle?', ['Muut kuin asukkaat', 'Kaikki talon vuokralaiset', 'Auton omistavat asukkaat', 'Talon uudet asukkaat'], 1, 'Rajaus kohdistuu luvan saajiin.'),
  Q('”Päätettiin lakkauttaa linja.” Mikä tieto jää passiivin vuoksi taka-alalle?', ['Päätöksen tekijä', 'Päätöksen kohde', 'Toimenpiteen luonne', 'Päätöksen mennyt aika'], 2, 'Passiivimuoto ei nimeä päättäjää.'),
  Q('”Lukusali avattiin taas.” Mitä sana ”taas” edellyttää?', ['Sali on avattu ennenkin.', 'Sali pysyy nyt auki öisin.', 'Sali sijaitsee eri paikassa.', 'Sali avattiin liian myöhään.'], 2, 'Taas esittää tapahtuman aiemman tapahtuman toistumisena.'),
  Q('”Koulu sai uuden katon. Oppilaat palaavat maanantaina.” Mikä sitoo sanat ”koulu” ja ”oppilaat” yhteen?', ['Yhteinen aihepiiri', 'Sanojen samamerkityksisyys', 'Sanojen yhteinen kantasana', 'Sama tarkoite tekstissä'], 2, 'Tieto koulusta ja sen toimijoista yhdistää sanat merkityksen tasolla.'),
  Q('”Vain kolme valitti” muuttuu muotoon ”Peräti kolme valitti”. Mikä muuttuu?', ['Lukumäärän suhde aiempiin odotuksiin', 'Valittajien osuus vastaajista', 'Valitusten vastaanottaja', 'Valitusten ajallinen järjestys'], 3, 'Vain esittää määrän pienenä ja peräti suurena suhteessa odotuksiin.'),
  Q('”Ratkaisu voi olla toimiva, jos rahoitus jatkuu.” Mikä tulkinta säilyttää molemmat varaukset?', ['Toimivuus on ehdollinen mahdollisuus.', 'Rahoitus takaa ratkaisun toimivuuden.', 'Toimivuus varmistaa rahoituksen jatkon.', 'Rahoituksen jatkuminen on jo varmistettu.'], 3, 'Voi ilmaisee mahdollisuutta ja jos-lause asettaa ehdon.')
]);
M('ÄI1', 3, [
  Q('Mitä tallennat muistiinpanon viereen, jotta löydät saman kirjan kohdan myöhemmin?', ['Teoksen ja sivun', 'Kirjaston aukioloajat', 'Lukemiseen kuluneen ajan', 'Kirjan kansikuvan värin'], 1, 'Teostiedot yksilöivät lähteen ja sivunumero kohdan.'),
  Q('Tehtävä on vertailla kahta koulumatkaa turvallisuuden kannalta. Mikä on toimiva väliotsikko?', ['Tienylitykset kummallakin reitillä', 'Ensimmäisen reitin maisemakohteet', 'Koulun rakentamisen eri vaiheet', 'Lähialueen suosituimmat harrastukset'], 2, 'Yhteinen vertailuperuste kytkee molemmat reitit turvallisuuteen.'),
  Q('Mikä kysymys auttaa testaamaan ohjeen luonnosta oikealla käyttäjällä?', ['Missä kohdassa tarvitsit apua?', 'Pidätkö yleensä lyhyistä teksteistä?', 'Mitä muita oppaita olet hankkinut?', 'Millaisesta kuvituksesta pidät eniten?'], 2, 'Käytössä koettu ongelma paljastaa, mitä vaihetta pitää vielä selventää.'),
  Q('Luonnoksessa lukee ”tästä syystä”, vaikka edellä kuvataan vain kahden asian samanaikaisuutta. Mikä muutos säilyttää näytön rajat?', ['Kirjoita ”samaan aikaan”.', 'Kirjoita ”tämän seurauksena”.', 'Kirjoita ”juuri sen vuoksi”.', 'Kirjoita ”siitä johtuen”.'], 3, 'Samanaikaisuus ei vielä osoita syysuhdetta.'),
  Q('Miten testaat, onko luonnoksessa määritelty termi lukijalle ajoissa?', ['Etsi termin ensimmäinen esiintymä.', 'Laske termin kaikki taivutusmuodot.', 'Tarkista termin paikka aakkosissa.', 'Vertaa termin pituutta otsikkoon.'], 3, 'Ensimmäinen käyttökohta näyttää, mitä tietoa lukijalla on termiin törmätessään.'),
  Q('Kirjoittaja saa neuvot ”lisää taustaa” ja ”lyhennä alkua”. Mikä muutos toteuttaa molemmat?', ['Korvaa pitkä anekdootti lyhyellä taustatiedolla.', 'Tiivistä taustatiedot yhdeksi otsikoksi.', 'Lisää anekdootin eteen historiallinen katsaus.', 'Siirrä nykyiset taustatiedot tekstin loppuun.'], 3, 'Lyhyt uusi taustatieto voi korvata pidemmän kertomuksen ja siten tiivistää alkua.')
]);
M('ÄI1', 4, [
  Q('Mikä ilmaus osoittaa tiedon olevan peräisin kartasta?', ['Kartan mukaan', 'Kartan vieressä', 'Karttaa varten', 'Kartasta huolimatta'], 1, 'Mukaan ilmaisee tässä tiedon lähteen.'),
  Q('”Miksi juna seisoo?” kysyi Eero. Mikä on vastaava epäsuora kysymys?', ['Eero kysyi, miksi juna seisoi.', 'Eero kysyi, seisoiko juna vielä.', 'Eero kertoi, miksi juna seisoi.', 'Eero ihmetteli junan lähtöaikaa.'], 2, 'Kysymyssana miksi säilyttää syytä koskevan kysymyksen.'),
  Q('Lähde kertoo kolmanneksen kyselyyn vastanneista pyöräilevän. Mistä ryhmästä osuus on laskettava referaatissa?', ['Kyselyyn vastanneista', 'Kyselyyn kutsutuista', 'Kaikista alueen asukkaista', 'Kaikista alueen pyöräilijöistä'], 2, 'Osuuden perusjoukkoa ei saa vaihtaa, kun havaintoa selostetaan.'),
  Q('Mitä lainauksen keskellä oleva merkintä [– –] tavallisesti osoittaa?', ['Lainaaja on poistanut tekstiä.', 'Puhuja on keskeyttänyt lauseensa.', 'Alkutekstin käsiala on epäselvää.', 'Kirjoittaja vaihtaa puheenaihetta.'], 2, 'Merkintä erottaa lainaajan tekemän poiston alkuperäisestä tekstistä.'),
  Q('Lehti siteeraa tutkijaa, jonka tutkimusta et ole lukenut. Mikä ilmaus kertoo lähdeketjun täsmällisesti?', ['Lehden haastattelema tutkija arvioi…', 'Lukemassani tutkimuksessa osoitetaan…', 'Lehden omassa tutkimuksessa havaittiin…', 'Haastattelemani tutkija vahvisti…'], 3, 'Ilmaus kertoo sekä arvion esittäjän että sen, mistä kirjoittaja sai arvion.'),
  Q('”En vastusta puistoa vaan sen sijaintia.” Mikä selostus säilyttää kiellon alan?', ['Puhuja vastustaa paikan valintaa.', 'Puhuja vastustaa puiston perustamista.', 'Puhuja hyväksyy ehdotetun sijainnin.', 'Puhuja torjuu kaikki sijaintivaihtoehdot.'], 3, 'Vaan siirtää vastustuksen kohteeksi juuri ehdotetun sijainnin.')
]);
M('ÄI1', 5, [
  Q('”Toisten mielestä tie on vaarallinen, minusta rauhallinen.” Montako eri arviota tiestä esitetään?', ['Kaksi', 'Kolme', 'Neljä', 'Yksi'], 1, 'Toisten ja puhujan arviot eroavat toisistaan.'),
  Q('Mihin kertomukseen ilmaus ”hankkeen Akilleen kantapää” viittaa?', ['Kreikkalaiseen sankaritaruun', 'Raamatun luomiskertomukseen', 'Kalevalan Sammon ryöstöön', 'Andersenin satuun keisarista'], 2, 'Akilleen haavoittuva kantapää on heikon kohdan vertauskuva.'),
  Q('”En suinkaan ole liian nuori tehtävään.” Miten toisenlainen kanta pääsee lauseessa esiin?', ['Kielto torjuu oletetun väitteen.', 'Sitaatti yksilöi väitteen esittäjän.', 'Kysymys avaa puheenvuoron yleisölle.', 'Vertaus rinnastaa kaksi eri hakijaa.'], 2, 'Kielto tuo käsiteltäväksi myös vastakkaisen ajatuksen puhujan nuoruudesta.'),
  Q('”Uusi ’parannus’ tuplasi jonotusajan.” Mitä puolilainausmerkit sanan parannus ympärillä vihjaavat?', ['Kirjoittaja kyseenalaistaa nimityksen.', 'Kirjoittaja selittää vieraan käsitteen.', 'Kirjoittaja nimeää uudistuksen tekijän.', 'Kirjoittaja vahvistaa arvion oikeaksi.'], 3, 'Lainausmerkit ja kielteinen seuraus luovat etäisyyttä myönteiseen nimitykseen.'),
  Q('”Kriitikon mukaan ohjaaja pitää loppua toiveikkaana.” Kenen tulkinnaksi toiveikkuus esitetään?', ['Ohjaajan', 'Kriitikon', 'Toimittajan', 'Katsojan'], 3, 'Kriitikko välittää ohjaajan tulkinnan lopusta.'),
  Q('Romaanin luvuissa palataan aina sen omaan avausvirkkeeseen. Mitä voi päätellä ilman tietoa muista teoksista?', ['Teksti viittaa itseensä.', 'Teksti mukailee kansanrunoutta.', 'Teksti lainaa toista romaania.', 'Teksti ivaa vanhaa kirjallisuutta.'], 3, 'Oman alun toisto on tekstin sisäinen viittaus, jonka toteaminen ei vaadi ulkoista lähdettä.')
]);
M('ÄI1', 6, [
  Q('Miten kuukauden nimi kirjoitetaan keskellä virkettä?', ['tammikuussa', 'Tammikuussa', 'tammi kuussa', 'Tammi-kuussa'], 1, 'Kuukausien nimet ovat yleisnimiä ja yhdyssanoja.'),
  Q('Mikä on oikea järjestysluvun merkintä ilmauksessa ”kolmas kerros”?', ['3. kerros', '3 kerros', '3:s kerros', '3:s. kerros'], 2, 'Numeron jälkeinen piste osoittaa tässä järjestysluvun.'),
  Q('Mikä kirjoitusasu osoittaa, että puhutellaan Liisaa?', ['Tule tänne, Liisa!', 'Tule, tänne Liisa!', 'Tule tänne Liisa!', 'Tule, tänne, Liisa!'], 2, 'Puhuttelusana erotetaan muusta virkkeestä pilkulla.'),
  Q('Mikä on oikea kirjoitusasu, kun tarkoitetaan sekä alkuosia että loppuosia?', ['alku- ja loppuosat', 'alku ja loppuosat', 'alku-ja loppuosat', 'alku- ja loppu-osat'], 1, 'Yhdysmerkki korvaa ensimmäisestä yhdyssanasta pois jätetyn yhteisen osan.'),
  Q('Mikä virke ilmaisee yleiskielen mukaisesti, että kukin osallistuja sai oman numeron?', ['Jokainen sai numeronsa.', 'Jokainen saivat numeronsa.', 'Jokainen ovat saaneet numeronsa.', 'Jokainen saimme numeromme.'], 3, 'Yksiköllinen jokainen vaatii tässä yksikön kolmannen persoonan verbin.'),
  Q('Mikä virke viittaa edellisen lauseen koko sisältöön oikealla relatiivipronominilla?', ['Bussi myöhästyi, mikä harmitti.', 'Bussi myöhästyi, joka harmitti.', 'Bussi myöhästyi, jota harmitti.', 'Bussi myöhästyi, jonka harmitti.'], 3, 'Kun harmituksen aihe on koko tapahtuma, siihen viitataan pronominilla mikä.')
]);
M('ÄI2', 1, [
  Q('Mikä sana on muodostettu yhdistämällä kaksi substantiivia?', ['Lumipallo', 'Lumisuus', 'Lumeton', 'Luminen'], 1, 'Lumi ja pallo ovat itsenäisiä substantiiveja.'),
  Q('Mikä on sanan ”kalastaja” tekijää ilmaiseva johdin?', ['-ja', '-sti', '-uus', '-inen'], 2, 'Verbin kalastaa vartaloon kalasta- liittyy tekijänjohdin -ja.'),
  Q('Mikä sanapari havainnollistaa suomen vokaalisointua saman sijapäätteen eri muodoilla?', ['kylässä ja talossa', 'kylässä ja kylästä', 'talossa ja talolla', 'kylällä ja kylässä'], 2, 'Päätteen vokaali mukautuu vartalon vokaaleihin muodoissa -ssä ja -ssa.'),
  Q('Miten lauseiden ”Luin kirjaa” ja ”Luin kirjan” merkitysero syntyy?', ['Objektin sijamuodosta', 'Verbin aikamuodosta', 'Tekijän persoonasta', 'Sanajärjestyksestä'], 3, 'Partitiivi jättää lukemisen valmistumisen avoimeksi. Muoto kirjan ilmaisee, että kirja luettiin loppuun.'),
  Q('”Koira puri miestä” ja ”Miestä puri koira”. Mikä säilyy samana järjestyksen vaihtuessa?', ['Tekijän ja kohteen roolit', 'Virkkeen ensimmäinen sana', 'Objektin paikka verbiin nähden', 'Lauseen alussa oleva puheenaihe'], 3, 'Sijamuodot osoittavat molemmissa lauseissa koiran tekijäksi ja miehen kohteeksi.'),
  Q('Mitä kahta sanaluokkaa sana ”kuusi” voi edustaa ilmauksessa ”Kuusi palaa”?', ['Substantiivia ja lukusanaa', 'Adjektiivia ja adverbia', 'Verbiä ja postpositiota', 'Pronominia ja konjunktiota'], 3, 'Kuusi voi tarkoittaa palavaa puuta tai esimerkiksi kuutta palaavaa eläintä.')
]);
M('ÄI2', 2, [
  Q('Mistä löydät kirjan luvun aloitussivun yleensä nopeimmin?', ['Sisällysluettelosta', 'Lähdeluettelosta', 'Takakansitekstistä', 'Kustantajan esipuheesta'], 1, 'Sisällysluettelo yhdistää luvun otsikon sen aloitussivuun.'),
  Q('Mitä suurempi kirjasinkoko viestii yleensä julisteessa, jossa yksi sana erottuu muista?', ['Sanan painoarvoa', 'Sanan alkuperää', 'Sanan yleisyyttä kielessä', 'Sanan ääntämistapaa'], 2, 'Kokoero luo visuaalisen hierarkian ja ohjaa huomiota.'),
  Q('Junataulukossa rivit ovat asemia ja sarakkeet junia. Mistä luet tietyn junan ajan tietyllä asemalla?', ['Rivin ja sarakkeen leikkauksesta', 'Asemarivin ensimmäisestä nimestä', 'Junatunnuksen viimeisestä numerosta', 'Taulukon alimmasta otsikkorivistä'], 2, 'Oikea solu määräytyy kahden otsikkotiedon perusteella.'),
  Q('Opasvideon kertoja sanoo ”paina tästä” ilman näkyvää osoitinta. Mitä pelkästä ääniraidasta puuttuu?', ['Painikkeen yksilöinti', 'Käskyn kieliopillinen muoto', 'Toimintaa ilmaiseva verbi', 'Kuulijalle osoitettu kehotus'], 2, 'Tästä vaatii viittauskohteen, joka pitäisi näyttää tai nimetä.'),
  Q('Kuviossa yksi kokonainen kirjan kuva vastaa neljää teosta. Mitä kaksi ja puoli kuvaa merkitsevät?', ['Kymmentä teosta', 'Kahdeksaa teosta', 'Kahtatoista teosta', 'Kuuttatoista teosta'], 3, 'Kaksi kuvaa merkitsee kahdeksaa ja puolikas kahta teosta.'),
  Q('Reittikaaviossa pysäkit ovat tasavälein, mutta kartassa niiden välit vaihtelevat. Mihin kaavio riittää ilman mittakaavaa?', ['Pysäkkien keskinäisen järjestyksen selvittämiseen', 'Pysäkkivälien pituuksien vertailuun', 'Kävelymatkan mittaamiseen metreinä', 'Reitin todellisen pituuden laskemiseen'], 3, 'Kaavio voi säilyttää järjestyksen, vaikka se pelkistää etäisyydet.')
]);
M('ÄI2', 3, [
  Q('Mitä kieltä lapsi käyttää kielikylvyssä kuvataiteen opetuskielenä?', ['Opeteltavaa kieltä', 'Vain kotinsa pääkieltä', 'Vain opettajan äidinkieltä', 'Aina maan enemmistökieltä'], 1, 'Kielikylvyssä kieltä opitaan käyttämällä sitä myös muiden sisältöjen opiskelussa.'),
  Q('Mikä esimerkki kuvaa reseptiivistä monikielisyyttä?', ['Kumpikin puhuu omaa kieltään ja ymmärtää toisen puhetta.', 'Molemmat opettelevat ulkoa saman vieraskielisen runon.', 'Osallistujat käyttävät yhteistä vierasta kieltä.', 'Tulkki välittää jokaisen puheenvuoron kuulijoille.'], 2, 'Vastaanottava kielitaito mahdollistaa toisen kielen ymmärtämisen ilman sen aktiivista puhumista.'),
  Q('Mitä kielipesässä pyritään vahvistamaan erityisesti?', ['Kielen siirtymistä lapsille', 'Kielen käyttöä vientikaupassa', 'Kielten sukulaisuuden tutkimusta', 'Sanakirjojen aakkosjärjestystä'], 2, 'Kielipesässä lapset omaksuvat elvytettävää kieltä arjen toiminnassa.'),
  Q('Kaupunki kartoittaa kauppojen kylttejä, katunimiä ja julkisia opasteita. Mitä se tutkii?', ['Kielimaisemaa', 'Kielisukulaisuutta', 'Ääntämisnormeja', 'Puheen sujuvuutta'], 3, 'Kielimaisemassa tarkastellaan kielten näkyvyyttä ympäristössä.'),
  Q('Mikä havainto osoittaa, että puhujamäärän lisäksi kannattaa tarkastella puhujien ikäjakaumaa?', ['Kieltä osaavat lähinnä vanhimmat.', 'Kielellä on kaksi kirjoitustapaa.', 'Kielessä on runsaasti lainasanoja.', 'Kielellä on useita aluemurteita.'], 3, 'Jos lapsipuhujia on vähän, kielen siirtyminen seuraaville sukupolville voi olla vaarassa.'),
  Q('Mikä ratkaisu kehittää juuri uuden tieteenalan suomenkielistä sanastoa?', ['Alan käsitteille luodaan suomenkieliset termit.', 'Alan luennot siirretään suurempiin auditorioihin.', 'Alan pääsykokeessa mitataan yleistä lukunopeutta.', 'Alan julkaisut järjestetään tietokantaan vuosittain.'], 3, 'Termityö mahdollistaa täsmällisen keskustelun alan ilmiöistä suomeksi.')
]);
M('ÄI3', 1, [
  Q('Mikä kokouksen tehtävä sopii ajanottajalle?', ['Ilmoittaa jäljellä oleva aika', 'Kirjata päätösten perustelut', 'Esitellä seuraava ehdotus', 'Laskea annetut äänet'], 1, 'Ajanottaja seuraa sovittua aikataulua.'),
  Q('Mikä ilmaus erottaa ehdotuksen jo tehdystä päätöksestä?', ['Voisimme kokeilla tätä.', 'Sovimme jo kokeilusta.', 'Kokeilu hyväksyttiin eilen.', 'Kokeilu käynnistyi aamulla.'], 2, 'Konditionaali esittää mahdollisen toimintatavan.'),
  Q('Miten ryhmä voi ehkäistä ensimmäisen idean liiallista vaikutusta muihin ideoihin?', ['Jokainen ideoi ensin yksin.', 'Ensimmäinen ehdotus luetaan kahdesti.', 'Puheenjohtaja kertoo heti suosikkinsa.', 'Aluksi äänestetään yhdestä mallista.'], 2, 'Itsenäinen aloitus antaa tilaa erilaisille lähtökohdille.'),
  Q('”Kaikki kannattivat retkeä” kirjattiin, vaikka kaksi pidättyi äänestämästä. Mikä korjaus on täsmällinen, jos muut äänestivät puolesta?', ['Kaksi pidättyi äänestämästä, muut kannattivat.', 'Kaksi vastusti, muut kannattivat.', 'Kaikki antoivat puoltavan äänensä.', 'Päätös jäi kahden äänen päähän.'], 2, 'Äänestämästä pidättyminen ei ole kannatusääni eikä vastustusääni.'),
  Q('”Valitaanko halvin vai kestävin?” Mistä ryhmä on tässä neuvottelemassa?', ['Valintaperusteesta', 'Tehtävien jakamisesta', 'Kokouksen aikataulusta', 'Osallistujien määrästä'], 3, 'Hinta ja kestävyys ovat vaihtoehtoisia arviointiperusteita.'),
  Q('Ryhmä arvioi, toteutuiko tavoite jakaa puheaika tasaisesti. Mikä aineisto vastaa kysymykseen suoraan?', ['Puheen kesto jäsenittäin', 'Puheenvuorojen yhteismäärä', 'Jäsenten tyytyväisyys päätökseen', 'Kokouksen kokonaiskesto'], 3, 'Puheenvuorot voivat olla eripituisia, joten niiden lukumäärä ei riitä.')
]);
M('ÄI3', 2, [
  Q('Mikä seuraavista on ilme?', ['Kulmien kurtistus', 'Hartioiden kohautus', 'Sormien napsautus', 'Askel taaksepäin'], 1, 'Ilme syntyy kasvojen liikkeistä.'),
  Q('”Miltä matka tuntui?” Millainen vastaus kysymyksellä kutsutaan esiin?', ['Kuvaus kokemuksesta', 'Vahvistus lähtöajalle', 'Luettelo matkustajista', 'Arvio lipun hinnasta'], 2, 'Miltä tuntui ohjaa kertomaan omasta kokemuksesta.'),
  Q('Puhuja sanoo ”ensiksi” ja nostaa yhden sormen, sitten ”toiseksi” ja nostaa kaksi. Mitä eleet jäsentävät?', ['Luettelon etenemistä', 'Kuulijoiden istumajärjestystä', 'Keskustelun päättymistä', 'Vastaajien mielipide-eroja'], 2, 'Sormet havainnollistavat puheen numeroitua rakennetta.'),
  Q('”Liisa, mitä sinä ajattelet?” Millä keinolla puhuja valitsee seuraavan puhujan?', ['Nimellä puhuttelemalla', 'Oman kantansa kertomalla', 'Puheenaihetta vaihtamalla', 'Vastauksen toistamalla'], 1, 'Nimi osoittaa kysymyksen juuri Liisalle.'),
  Q('”Pääsetkö mukaan?” – ”Minulla on silloin koe.” Miksi jälkimmäinen vuoro voidaan tulkita kielteiseksi vastaukseksi?', ['Se esittää osallistumisen esteen.', 'Se kiistää kokeen ajankohdan.', 'Se pyytää vahvistamaan kutsun.', 'Se ehdottaa yhteistä koetta.'], 3, 'Vastaaja antaa perusteen, josta kieltäytyminen voidaan päätellä.'),
  Q('Paino on sanalla MINÄ ilmauksessa ”MINÄ en luvannut sitä”. Mikä vastakohta korostuu?', ['Minä vai joku muu', 'Lupaus vai pelkkä toive', 'Tämä asia vai toinen asia', 'Nykyhetki vai menneisyys'], 3, 'Painotus nostaa vertailun kohteeksi mahdollisen lupaajan.')
]);
M('ÄI3', 3, [
  Q('Mikä ilmaus on selvästi arkinen vastine sanalle ”polkupyörä”?', ['Fillari', 'Pyöräilijä', 'Ajoneuvo', 'Maastopyörä'], 1, 'Fillari on arkinen nimitys polkupyörälle.'),
  Q('”Täällä valmentaja Laine.” Mitä identiteetin puolta esittäytyjä tuo esiin nimensä lisäksi?', ['Tehtävänsä', 'Kotiseutunsa', 'Ikäryhmänsä', 'Äidinkielensä'], 2, 'Valmentaja nimeää puhujan roolin tilanteessa.'),
  Q('Mikä on yhteistä puhekielisille muodoille ”täs”, ”mis” ja ”kyläs” verrattuna muotoihin ”tässä”, ”missä” ja ”kylässä”?', ['Sijapääte on lyhentynyt.', 'Sijamuoto on vaihtunut.', 'Sanan alku on kadonnut.', 'Vartaloon on lisätty tavu.'], 2, 'Päätteestä -ssa tai -ssä on jäljellä s.'),
  Q('Mikä havainto tukee tulkintaa, että puhuja korostaa tarkoituksella kielellistä etäisyyttä muihin?', ['Hän vahvistaa muista erottuvaa murrettaan.', 'Hän omaksuu muiden käyttämät tervehdykset.', 'Hän mukauttaa rytminsä ryhmän puheeseen.', 'Hän ottaa käyttöön yhteiset lempinimet.'], 2, 'Erojen korostamista kutsutaan vuorovaikutuksessa eriytymiseksi eli divergenssiksi.'),
  Q('Kertoja käyttää itsestään vuoroin nimityksiä ”paluumuuttaja” ja ”uusi naapuri”. Mikä näkökulma vaihtuu?', ['Suhde paikkaan ja yhteisöön', 'Suhde koulutukseen ja ammattiin', 'Suhde ikään ja sukupolveen', 'Suhde puheeseen ja kirjoitukseen'], 3, 'Palaaja tuntee paikan entuudestaan mutta voi silti olla naapureille uusi.'),
  Q('Miten tutkija voi erottaa iän vaikutusta alueen vaikutuksesta puhekielen vertailussa?', ['Vertaa eri ikäryhmiä samalla alueella.', 'Vertaa eri alueiden eri-ikäisiä ryhmiä.', 'Vertaa yhden puhujan kahta kirjettä.', 'Vertaa saman luokan kahta oppikirjaa.'], 3, 'Alueen pitäminen samana vähentää alueellisen vaihtelun vaikutusta vertailuun.')
]);
M('ÄI4', 1, [
  Q('Mihin lukupäiväkirjaan merkitty sivunumero auttaa?', ['Palaamaan tekstikohtaan', 'Tunnistamaan painovuoden', 'Laskemaan lukijoiden määrän', 'Selvittämään kirjailijan iän'], 1, 'Sivunumero yhdistää merkinnän tiettyyn kohtaan luetussa painoksessa.'),
  Q('Mitä lukija tekee ennustaessaan henkilön seuraavaa ratkaisua?', ['Muodostaa oletuksen', 'Tarkistaa painotiedot', 'Laatii lähdeluettelon', 'Selvittää myyntiluvut'], 2, 'Lukija käyttää jo lukemaansa tulevien tapahtumien ennakointiin.'),
  Q('Romaani saa lukijan tarkistamaan käsityksiään köyhyydestä. Mikä kirjallisuuden tehtävä toteutuu?', ['Asenteiden haastaminen', 'Lukutahdin mittaaminen', 'Oikeinkirjoituksen sääntely', 'Tulotilastojen kokoaminen'], 2, 'Lukeminen voi saada arvioimaan omia ennakkokäsityksiä uudelleen.'),
  Q('Mikä auttaa selvittämään, miten suomentajan valinnat vaikuttavat henkilön puhetyyliin?', ['Vertaa saman kohtauksen eri suomennosten sanavalintoja.', 'Vertaa saman painoksen kansikuvia.', 'Lue kahden eri kirjailijan elämäkerrat.', 'Laske alkuteoksen lukujen lukumäärä.'], 3, 'Eri suomennosten sanavalinnat voivat antaa samalle henkilölle erilaisen äänen.'),
  Q('Lukija vastustaa kertojan kehotusta ihailla rikasta sankaria ja tarkkailee palvelijoiden kohtelua. Mitä hän lukee vastakarvaan?', ['Kerronnan tarjoamaa arvotusta', 'Lukujen ajallista järjestystä', 'Kirjan typografista rakennetta', 'Henkilöiden nimien alkuperää'], 3, 'Vastakarvaan lukeva kyseenalaistaa tekstin tarjoaman tavan suhtautua tapahtumiin.'),
  Q('Lukija kirjoittaa kohtauksesta ensin vaikutelmansa ja merkitsee sitten sen herättäneet sanat. Minkä yhteyden hän voi osoittaa?', ['Ilmaisun ja lukukokemuksen', 'Painoskoon ja lukijamäärän', 'Kirjailijan ja kustannustoimittajan', 'Julkaisuajan ja myyntimenestyksen'], 3, 'Sanavalintojen jäljittäminen yhdistää koetun vaikutuksen tekstin piirteisiin.')
]);
M('ÄI4', 2, [
  Q('Mikä teos kertoo kirjoittajan omasta elämästä dokumentaarisin tavoittein?', ['Omaelämäkerta', 'Sukupolviromaani', 'Sankarirunoelma', 'Historiallinen näytelmä'], 1, 'Omaelämäkerrassa kirjoittaja kertoo omista elämänvaiheistaan.'),
  Q('Mikä on antologia?', ['Valikoima tekstejä', 'Romaanin jatko-osa', 'Näytelmän harjoitus', 'Runon ensimmäinen versio'], 2, 'Antologiaan kootaan valittuja tekstejä esimerkiksi tietyn aiheen ympäriltä.'),
  Q('Mitä sana ”eepos” nimityksessä ”kansalliseepos” perinteisesti tarkoittaa?', ['Laajaan kertovaan runoteokseen', 'Ajankohtaiseen poliittiseen pilailuun', 'Lyhyeen henkilökohtaiseen mietelmään', 'Näyttämölle kirjoitettuun huvinäytelmään'], 2, 'Eepos on laaja kertova teos, joka on perinteisesti runomuotoinen.'),
  Q('Mitä farssin lajipiirrettä ilmentävät jatkuvat henkilösekaannukset ja vääristä ovista ilmestyvät vieraat?', ['Vauhdikasta tilannekomiikkaa', 'Kohtalon vääjäämätöntä traagisuutta', 'Kertojan tunnustuksellista pohdintaa', 'Historiallista asiakirjatarkkuutta'], 2, 'Farssissa epätodennäköiset sattumat ja väärinkäsitykset kasautuvat koomisiksi tilanteiksi.'),
  Q('Mikä tekee runosta elegisen?', ['Menetyksen haikea suru', 'Kilpailijan pureva pilkka', 'Voiton riemukas ylistäminen', 'Arvoituksen leikkisä ratkaisu'], 3, 'Elegiaan yhdistetään valittava tai surumielinen sävy.'),
  Q('Teos kertoo saman suvun vaiheista isoäidistä lapsenlapsiin. Mikä lajinimitys perustuu juuri tähän rakenteeseen?', ['Sukuromaani', 'Matkaromaani', 'Taiteilijaromaani', 'Salapoliisiromaani'], 3, 'Sukuromaania jäsentävät suvun vaiheet usein usean sukupolven ajalta.')
]);
M('ÄI4', 3, [
  Q('”Joka ilta hän lukitsi oven kahdesti.” Miten kertoja esittää useiden iltojen tapahtumat?', ['Yhtenä tapaa kuvaavana virkkeenä', 'Sarjana erillisiä vuoropuheluja', 'Yhden illan tarkkana kellonaikana', 'Luettelona iltojen välisistä eroista'], 1, 'Joka ilta ilmaisee säännöllisesti toistuvan tavan.'),
  Q('Mikä katkelma luonnehtii henkilöä epäsuorasti tekojen kautta?', ['Hän jakoi viimeisen leipänsä.', 'Hän oli poikkeuksellisen antelias.', 'Hän oli luonteeltaan hyväntahtoinen.', 'Hän oli ystävällinen ja avulias.'], 2, 'Lukija päättelee anteliaisuuden teosta.'),
  Q('”Kunpa ovi aukeaisi, Aada toivoi. Käytävän toisessa päässä Eeli pelkäsi samaa.” Mitä jälkimmäinen virke paljastaa?', ['Toisen henkilön sisäisen tilan', 'Ensimmäisen henkilön salaisen syyn', 'Oven takana olevan henkilöllisyyden', 'Käytävän tapahtumien lopputuloksen'], 2, 'Kerronta siirtyy Aadan toiveesta Eelin pelkoon.'),
  Q('”Sinä kesänä opin uimaan, vaikka silloin en vielä ymmärtänyt saavutukseni arvoa.” Mikä ajan adverbi viittaa kokemisen hetkeen?', ['silloin', 'uimaan', 'vaikka', 'saavutukseni'], 3, 'Silloin rajaa ymmärtämättömyyden menneeseen kokemukseen.'),
  Q('Romaanissa sama onnettomuus kuvataan kolmen todistajan luvuissa. Mikä on tapahtumien ja kertomiskertojen suhde?', ['Yksi tapahtuma, kolme kuvausta', 'Kolme tapahtumaa, yksi kuvaus', 'Kolme tapahtumaa, kolme kuvausta', 'Yksi tapahtuma, yksi kuvaus'], 3, 'Näkökulmien määrä kasvattaa kertomiskertoja, vaikka tapahtuma on sama.'),
  Q('Kello ei etene tarinassa, kun kertoja kuvailee huonetta kahden sivun ajan. Mistä on kyse?', ['Kuvailutauosta', 'Tapahtumien tiivistyksestä', 'Ajallisesta siirtymästä', 'Kohtauksen toistamisesta'], 3, 'Kuvailutauossa kerronta jatkuu mutta tapahtuma-aika pysähtyy.')
]);
M('ÄI4', 4, [
  Q('Mikä merkki erottaa runosäkeet, kun ne lainataan peräkkäin samalle riville?', ['Vinoviiva', 'Yhdysmerkki', 'Kaksoispiste', 'Puolipiste'], 1, 'Vinoviiva osoittaa tässä alkuperäisen säkeen vaihtumisen.'),
  Q('”Kannoin talven yli / sinistä matkalaukkua.” Mikä jatkuu säerajan yli?', ['Sama lause', 'Sama yhdyssana', 'Sama säkeistöraja', 'Sama vokaaliäänne'], 2, 'Säkeenylityksessä lauserakenne jatkuu seuraavalle riville.'),
  Q('”Oi meri, kuule minua!” Miten puhuja rakentaa suhteen mereen?', ['Puhuttelemalla sitä', 'Kertomalla sen synnystä', 'Vertaamalla sitä järveen', 'Luettelemalla sen osia'], 2, 'Puhuttelu tekee merestä puheen vastaanottajan.'),
  Q('Säkeiden loppusanat ovat tie, maa, vie, saa. Mikä on riimikaava?', ['ABAB', 'AABB', 'ABBA', 'ABCD'], 1, 'Ensimmäinen säe sointuu kolmannen ja toinen neljännen kanssa.'),
  Q('Henkilö sanoo ”Jää toki” ja ojentaa vieraalle tämän takin. Mikä synnyttää repliikin piilomerkityksen?', ['Teon ja sanojen ristiriita', 'Kahden näyttelijän äänenkorkeus', 'Kohtauksen paikan vaihtuminen', 'Repliikin sisäinen loppusointu'], 3, 'Takin ojentaminen vihjaa lähtöön, vaikka sanat kehottavat jäämään.'),
  Q('Näytelmän alussa hahmo odottaa tulijaa, lopussa hän on samassa asennossa yhä odottamassa. Mikä rakenne syntyy?', ['Kehärakenne', 'Takauma', 'Rinnakkaisjuoni', 'Sisäkkäiskertomus'], 3, 'Loppu palauttaa katsojan alun tilanteeseen.')
]);
M('ÄI4', 5, [
  Q('Yhdessä sarjakuvaruudussa lasi on pöydän reunalla, seuraavassa sirpaleina lattialla. Mitä lukija täydentää ruutujen väliin?', ['Lasin putoamisen ja särkymisen', 'Lasin ostamisen kaupasta', 'Pöydän siirtämisen toiseen huoneeseen', 'Sirpaleiden siivoamisen lattialta'], 1, 'Lukija päättelee näyttämättä jätetyn tapahtuman peräkkäisten kuvien perusteella.'),
  Q('Mikä tekee jaksosarjan lopusta jännitystä ylläpitävän koukun?', ['Ratkaisu jää kesken.', 'Kaikki arvoitukset ratkeavat.', 'Henkilöt kerrataan aakkosittain.', 'Alkutekstit näytetään uudelleen.'], 2, 'Ratkaisevan hetken katkaiseminen houkuttelee jatkamaan seuraavaan jaksoon.'),
  Q('Elokuvassa vuorottelevat kuvat asemalle juoksevasta matkustajasta ja lähtöön valmistuvasta junasta. Mitä rinnakkaisleikkaus tässä korostaa?', ['Ehtiikö matkustaja junaan?', 'Kuka suunnitteli asemarakennuksen?', 'Milloin rautatieverkko perustettiin?', 'Miksi junan lipunhinta on noussut?'], 2, 'Kahden yhtäaikaiseksi esitetyn tapahtumaketjun lähentyminen synnyttää jännitystä.'),
  Q('Mitä podcastin tekijä ilmaisee siirtymällä vanhasta haastattelunauhasta sanoihin ”Nyt, vuosia myöhemmin”?', ['Ajallisen siirtymän', 'Haastateltavan ammatin', 'Äänityspaikan muutoksen', 'Kertojan henkilöllisyyden'], 3, 'Ajanilmaus erottaa kertomisen nykyhetken arkistoaineiston ajasta.'),
  Q('Museossa kävijä näkee ensin matkalaukun, sitten omistajan passin ja lopuksi kirjeen uudesta kotimaasta. Mikä yhdistää esineet muuttokertomukseksi?', ['Saman ihmisen matkan vaiheet', 'Esineiden yhteinen valmistusmaa', 'Esineiden aakkosellinen järjestys', 'Vitriinien yhtenäinen valaistus'], 3, 'Omistaja ja hänen elämänvaiheensa luovat esineille ajallisen yhteyden.'),
  Q('Urheilujuttu kuvaa hopeamitalia ensin tappiona ja myöhemmin paluuna huipulle. Mikä tieto tukee jälkimmäistä juonitulkintaa?', ['Takana oli pitkä kilpailutauko.', 'Voittajan etumatka oli hyvin pieni.', 'Urheilija oli ennakkosuosikki kultaan.', 'Sama kilpailija voitti viime vuonnakin.'], 3, 'Pitkä poissaolo antaa mitalille paluun merkityksen.')
]);
M('ÄI4', 6, [
  Q('Mikä on havainto runon muodosta?', ['Runossa on neljä säettä.', 'Runo ilmentää yksinäisyyttä.', 'Runo lohduttaa ikävöivää.', 'Runo kritisoi kiireistä arkea.'], 1, 'Säemäärän voi tarkistaa suoraan tekstistä.'),
  Q('Mikä aineisto auttaa selvittämään, miten novellin loppu muuttui kirjoitusvaiheessa?', ['Käsikirjoitusversiot', 'Kirjakauppojen myyntilistat', 'Kustantamon mainosjulisteet', 'Lukijoiden suosikkiäänestys'], 2, 'Eri luonnoksia vertaamalla voidaan jäljittää tekstin syntyä.'),
  Q('Mitä kerronnan tutkija kysyisi romaanin salaisuudesta?', ['Kenelle tieto annetaan ensin?', 'Miten kirjan hinta määräytyi?', 'Kuka suunnitteli kirjan kannen?', 'Mistä paperista kirja valmistettiin?'], 2, 'Tiedon jakautuminen lukijan ja henkilöiden välillä on kerronnallinen ratkaisu.'),
  Q('Runon puhuja sanoo: "Kevät tuli, mutta ikkunani pysyi jäässä." Mikä tulkinta sopii parhaiten kontrastiin?', ['puhujan sisäinen tila ei muutu ympäristön mukana', 'puhuja kuvaa kirjaimellisesti rikkinäistä ikkunaa', 'runo on luonnontieteellinen kuvaus keväästä', 'puhuja iloitsee kevään tulosta varauksetta'], 2, 'Kevät ja jäinen ikkuna asettuvat vastakohdiksi: ulkoinen muutos korostaa puhujan pysähtynyttä mielentilaa.'),
  Q('Mikä kysymys kohdistuu kirjallisuuden tapaan kuvata toimintakykyä ja esteellisyyttä?', ['Kuvataanko esteeksi portaat vai pyörätuoli?', 'Kuka omistaa talon ja saa vuokratulot?', 'Mihin vuosisataan talon tyyli viittaa?', 'Miten talon pihapiirin kasvit kuvataan?'], 3, 'Kysymys erottaa ympäristön tuottamat esteet yksilöön liitetyistä rajoitteista.'),
  Q('Yhdessä suomennoksessa henkilö sinuttelee, toisessa hän teitittelee samassa kohdassa. Mitä tarkistat selvittääksesi, kumpaa puhuttelua alkuteoksessa käytetään?', ['Alkutekstin puhuttelumuoto', 'Suomennosten sivumäärien ero', 'Käännösten arvostelujen määrä', 'Kustantajien markkinointitavat'], 3, 'Puhuttelun sävy voi syntyä kohdekielessä tehdyistä ratkaisuista.')
]);
M('ÄI5', 1, [
  Q('Mikä tieto auttaa lukijaa erottamaan uutistoimiston tuottaman jutun lehden omasta jutusta?', ['Jutun tekijämerkintä', 'Julkaisun kellonaika', 'Otsikon kirjasinkoko', 'Sivun järjestysnumero'], 1, 'Tekijämerkintä kertoo, mikä taho jutun on laatinut.'),
  Q('Haastateltava sanoo ”En ole varma voitosta”. Mikä otsikko vääristää lausumaa selvimmin?', ['Kapteeni lupaa joukkueelleen voiton', 'Kapteeni epäröi ennustaa voittoa', 'Kapteeni ei pidä voittoa varmana', 'Kapteeni epävarma voitosta'], 2, 'Voiton lupaaminen muuttaa epävarmuuden sitoumukseksi.'),
  Q('Miten toimituksen riippumattomuus vaarantuu, jos mainostaja saa etukäteen poistaa jutusta kielteisiä arvioita?', ['Päätösvalta siirtyy rahoittajalle.', 'Lukijat saavat esittää tarkennuksia.', 'Toimittaja tarkistaa tuotteen nimen.', 'Jutun kieliasua korjataan ennen julkaisua.'], 2, 'Mainostaja pääsee määräämään journalistisesta sisällöstä oman etunsa mukaan.'),
  Q('Lehti julkaisee arkistokuvan väkijoukosta uuden tapahtuman yhteydessä. Mikä kuvateksti ehkäisee väärän päätelmän kuvausajasta?', ['Kuva viime vuoden juhlasta.', 'Juhlakansa kokoontuu torille.', 'Tunnelma tiivistyy iltaa kohti.', 'Yleisö seuraa lavaohjelmaa.'], 3, 'Ajankohta erottaa kuvan tilanteen uutisessa käsitellystä tapahtumasta.'),
  Q('Miten haastattelun leikkaaja voi säilyttää vastauksen merkityksen, kun vastaus on pelkkä ”kyllä”?', ['Säilyttämällä alkuperäisen kysymyksen', 'Liittämällä vastauksen jutun pääväitteeseen', 'Vaihtamalla kysymyksen sen vastakohdaksi', 'Poistamalla viittaukset puheenaiheeseen'], 3, 'Myöntävä vastaus saa sisältönsä kysymyksestä, johon se annettiin.'),
  Q('Haastateltava kertoo tapahtumasta kuulopuheena. Mikä ilmaus tekee tiedon välillisen luonteen näkyväksi uutisessa?', ['Hän kertoo kuulleensa asiasta muilta.', 'Hän näki tapahtuman omin silmin.', 'Hän vahvistaa olleensa paikalla.', 'Hän kuvailee omaa kokemustaan.'], 3, 'Kuulopuheen alkuperä on syytä erottaa henkilön omista havainnoista.')
]);
M('ÄI5', 2, [
  Q('Mikä väite voidaan tarkistaa kokouksen osallistujaluettelosta?', ['Paikalla oli 12 jäsentä.', 'Paikalla oli liikaa jäseniä.', 'Jäsenet olivat innostavia.', 'Kokous oli vuoden hyödyllisin.'], 1, 'Lukumäärä voidaan laskea luettelosta.'),
  Q('Koulun kahvilaa arvioidaan vain sen kanta-asiakkaiden vastauksista. Keiden näkemykset jäävät varmasti pois?', ['Kahvilaa käyttämättömien', 'Kahvia juovien opiskelijoiden', 'Usein asioivien opettajien', 'Vakituisten aamukävijöiden'], 2, 'Kanta-asiakkaisiin rajattu otos sulkee pois palvelua välttävät.'),
  Q('”Jo puolet hyväksyy uudistuksen” ja ”Vasta puolet hyväksyy uudistuksen”. Mikä on molemmissa sama?', ['Uudistuksen hyväksyjien suhteellinen osuus', 'Arvio etenemisvauhdista', 'Kirjoittajan odottama taso', 'Vaikutelma tavoitteen läheisyydestä'], 2, 'Jo ja vasta ohjaavat tulkintaa muuttamatta lukua.'),
  Q('Tutkimuksessa kirjattiin vuoden ajan kunkin lainaajan lainamäärä kuukausittain. Mitä tiedoista ei voi päätellä?', ['Luettiinko kirjat loppuun?', 'Kuka lainasi eniten kirjoja?', 'Milloin lainoja oli eniten?', 'Montako lainaa kertyi vuodessa?'], 2, 'Lainaaminen ei takaa kirjan lukemista.'),
  Q('”Puisto tuottaa liian vähän, sillä sinne on vapaa pääsy.” Mitä arvoa arviointiperuste painottaa?', ['Rahallista tuottoa', 'Luonnon monimuotoisuutta', 'Kävijöiden hyvinvointia', 'Alueellista yhdenvertaisuutta'], 3, 'Vapaa pääsy esitetään ongelmaksi, koska se ei kerrytä pääsymaksuja.'),
  Q('Ryhmässä yhdeksän lukee kuukaudessa yhden kirjan ja yksi yksitoista. Mikä kuvaa tilannetta oikein?', ['Useimmat lukevat keskiarvoa vähemmän.', 'Useimmat lukevat keskiarvon verran.', 'Puolet lukee keskiarvoa enemmän.', 'Kukaan ei ylitä ryhmän keskiarvoa.'], 3, 'Keskiarvo on kaksi kirjaa, mutta yhdeksän kymmenestä lukee yhden.')
]);
M('ÄI5', 3, [
  Q('Mikä sana on puhutteluun käytetty persoonapronomini virkkeessä ”Sinä voit vaikuttaa tänään”?', ['Sinä', 'voit', 'vaikuttaa', 'tänään'], 1, 'Sinä on kuulijaan tai lukijaan viittaava persoonapronomini.'),
  Q('Mitä ”Tilaa nyt, maksa myöhemmin” siirtää tulevaisuuteen?', ['Tilauksen maksamisen', 'Tilauksen tekemisen', 'Tuotteen valitsemisen', 'Päätöksen tilaamisesta'], 2, 'Ajanilmausten pari korostaa tilaamisen välittömyyttä ja maksun lykkäämistä.'),
  Q('”En pyydä tuntia, en edes varttia, vaan minuutin.” Mihin lukusarjan teho perustuu?', ['Pyynnön pienentämiseen', 'Tehtävien moninkertaistamiseen', 'Palkkion asteittaiseen kasvuun', 'Määräajan tarkkaan ajoittamiseen'], 2, 'Laskeva sarja saa minuutin näyttämään pieneltä uhraukselta.'),
  Q('Lahjoitussivulla kuukausilahjoitus on valmiiksi valittu. Mikä ohjaa valintaa ennen lukijan omaa klikkausta?', ['Oletusasetus', 'Lahjoittajan tarina', 'Asiantuntijalausunto', 'Vertailu kilpailijoihin'], 1, 'Valmiin vaihtoehdon hyväksyminen vaatii vähemmän toimia kuin sen muuttaminen.'),
  Q('”Et osta kelloa. Ostat aikaa.” Miten jälkimmäinen virke muuttaa myynnin kohdetta mielikuvissa?', ['Konkreettisesta esineestä koettuun hyötyyn', 'Palvelusta valmistusmateriaaliin', 'Hinnasta tuotteen takuuaikaan', 'Käyttöohjeesta tekniseen tietoon'], 3, 'Abstrakti aika korvaa konkreettisen kellon ostamisen perusteena.'),
  Q('Mainos esittää ensin 90 euron hinnan ja vieressä uuden 55 euron hinnan. Mikä on ensimmäisen luvun retorinen tehtävä?', ['Antaa vertailukohta tarjoushinnalle', 'Selittää tuotteen valmistuskustannukset', 'Ilmoittaa kahden tuotteen yhteishinta', 'Osoittaa alennuksen määrä prosentteina'], 3, 'Suurempi hinta toimii ankkurina, johon tarjousta verrataan.')
]);
M('ÄI5', 4, [
  Q('Mikä sana merkitsee päätelmää virkkeessä ”Ovi on lukossa, joten odotamme”?', ['joten', 'lukossa', 'odotamme', 'ovi'], 1, 'Joten aloittaa edellisestä asiasta johdetun seurauksen.'),
  Q('”Retki kannattaa järjestää, koska se tutustuttaa ryhmäläiset toisiinsa.” Mikä oletus yhdistää perustelun väitteeseen?', ['Tutustuminen on tavoiteltavaa.', 'Retkeen osallistuminen on kallista.', 'Ryhmä on jo pitkään tuntenut toisensa.', 'Retki vaatii useita matkanjohtajia.'], 2, 'Perustelu toimii, jos tutustumista pidetään retkeä puoltavana hyötynä.'),
  Q('Mikä yksittäinen havainto riittää kumoamaan väitteen ”Jokainen osallistuja tuli bussilla”?', ['Yksi käveli koko matkan.', 'Kaksi saapui samalla bussilla.', 'Bussissa oli vapaita istuimia.', 'Yksi bussi myöhästyi lähdöstä.'], 2, 'Kaikkia koskeva väite kaatuu yhteen vastaesimerkkiin.'),
  Q('”Jos sataa, kenttä kastuu. Kenttä on märkä, joten satoi.” Mikä jää huomioimatta?', ['Kenttä on voitu kastella.', 'Sade voi jatkua useita tunteja.', 'Kentällä voi olla eri lajeja.', 'Sateen määrä voi vaihdella.'], 2, 'Seurauksella voi olla muitakin syitä, joten siitä ei voi päätellä tiettyä syytä varmasti.'),
  Q('”Joukkue on vanha, joten jokainen sen pelaaja on vanha.” Mikä päätelmässä menee vikaan?', ['Ryhmän ominaisuus siirretään yksilöihin.', 'Pelaajien ikää verrataan vastustajiin.', 'Joukkueen ikä päätellään pelaajien iästä.', 'Yhden pelaajan ikä yleistetään muihin.'], 3, 'Kauan toimineen joukkueen nykyiset jäsenet voivat olla nuoria.'),
  Q('”Voittoon tarvitaan harjoittelua.” Mikä päätelmä seuraa, jos harjoittelu on välttämätön ehto?', ['Ilman harjoittelua ei voita.', 'Jokainen harjoitellut voittaa.', 'Vain voittajat ovat harjoitelleet.', 'Häviäjä ei ole harjoitellut.'], 3, 'Välttämättömän ehdon täytyy toteutua, mutta se ei yksin takaa voittoa.')
]);
M('ÄI5', 5, [
  Q('Mistä kirjan kohdasta löydät usein kustantajan ja painoksen tiedot yhdessä?', ['Nimiösivun kääntöpuolelta', 'Ensimmäisen luvun väliotsikosta', 'Viimeisen luvun loppulauseesta', 'Henkilöhakemiston nimiluettelosta'], 1, 'Kirjan julkaisutiedot kootaan usein nimiösivun taakse.'),
  Q('Mihin lainausmerkit hakulauseessa ”hiljainen tieto” tavallisesti ohjaavat hakukonetta?', ['Etsimään täsmällistä sanaparia', 'Etsimään kummankin sanan vastakohtia', 'Poistamaan molemmat sanat tuloksista', 'Rajaamaan haun vertaisarvioituihin teksteihin'], 2, 'Fraasihaku etsii sanoja yhdessä annetussa järjestyksessä.'),
  Q('Mitä tarkistat lähdeviitteen DOI-tunnuksella?', ['Mihin julkaisuun tunnus johtaa', 'Montako lukijaa julkaisulla on', 'Onko tutkimus toistettu onnistuneesti', 'Mikä on kirjoittajan nykyinen työpaikka'], 2, 'DOI yksilöi digitaalisen kohteen, kuten tutkimusartikkelin.'),
  Q('Raportin kansi on tältä vuodelta, taulukon aineisto kymmenen vuoden takaa. Mitä ajankohtaa taulukon luvut kuvaavat?', ['Aineiston keruuaikaa', 'Kannen suunnitteluvuotta', 'Raportin julkaisuhetkeä', 'Taulukon latauspäivää'], 3, 'Julkaisuvuosi ei muuta havaintojen ajankohtaa.'),
  Q('Kuvaaja antaa luvan käyttää kuvaa vain painetussa näyttelyluettelossa. Mikä käyttö sisältyy tähän nimenomaiseen lupaan?', ['Kuva kyseisen luettelon sivulla', 'Kuva näyttelyn verkkomainoksessa', 'Kuva museokaupan postikortissa', 'Kuva tapahtuman esittelyvideossa'], 3, 'Annettu lupa koskee rajattua julkaisua ja sen painettua muotoa.'),
  Q('Lähteessä viitataan tutkimukseen väitteen tueksi, mutta tutkimus käsittelee eri ikäryhmää. Mikä jää osoittamatta?', ['Tuloksen soveltuvuus väitteen ryhmään', 'Tutkimusartikkelin ilmestyminen lehdessä', 'Tutkimuksen tekijöiden nimien kirjoitusasu', 'Lehden julkaisukielen tunnistaminen'], 3, 'Viittaus ei vielä perustele tuloksen yleistämistä ryhmästä toiseen.')
]);
M('ÄI5', 6, [
  Q('Mikä ilmaus rajaa kannan kirjoittajan henkilökohtaiseksi näkemykseksi?', ['Omasta mielestäni', 'Tilaston perusteella', 'Sopimuksen mukaan', 'Päätöksen nojalla'], 1, 'Omasta mielestäni merkitsee seuraavan arvion kirjoittajan omaksi kannaksi.'),
  Q('”Arvoisat lautakunnan jäsenet” aloittaa avoimen kirjeen paikallislehdessä. Ketkä ovat suoria puhuteltavia?', ['Lautakunnan jäsenet', 'Kaikki lehden tilaajat', 'Paikallislehden toimittajat', 'Kunnan kaikki asukkaat'], 2, 'Avoimella kirjeellä voi olla laaja yleisö, vaikka puhuttelu rajaa suorat vastaanottajat.'),
  Q('Mikä otsikko kertoo kannan uimahallin sulkemiseen jo ilman leipätekstiä?', ['Uimahalli on säästettävä', 'Uimahallin tulevaisuus esillä', 'Uimahallin kulut tarkastelussa', 'Uimahallista keskustellaan taas'], 2, 'On säästettävä ilmaisee velvoittavan kannan.'),
  Q('”Yöbussia tarvitaan työvuoron jälkeen.” Mikä tieto kytkee tarpeen nykyisen liikenteen puutteeseen?', ['Viimeinen bussi lähtee ennen vuoron loppua.', 'Bussipysäkki sijaitsee työpaikan lähellä.', 'Työntekijät saavat valita istumapaikkansa.', 'Aamun ensimmäinen vuoro on usein täynnä.'], 2, 'Aikataulujen ristiriita selittää, miksi nykyinen palvelu ei riitä.'),
  Q('”Jos kokeilu lyhentää jonoja, kannatan sen jatkamista.” Mitä kirjoittaja sitoutuu tukemaan?', ['Jatkoa jonojen lyhentyessä', 'Jatkoa tuloksista riippumatta', 'Lopettamista jonojen lyhentyessä', 'Lopettamista jo ennen kokeilua'], 3, 'Jos-lause rajaa tilanteen, jossa kannatus luvataan.'),
  Q('Mikä muutos tekee väitteestä ”Kaikki nuoret kaipaavat tilaa” täsmällisen, kun näyttönä on 18 toivetta 30 vastaajalta?', ['Enemmistö vastaajista kaipaa tilaa.', 'Enemmistö kunnan nuorista kaipaa tilaa.', 'Lähes jokainen nuori kaipaa lisätilaa.', 'Puolet kyselyyn vastanneista kaipaa tilaa.'], 3, '18 on yli puolet 30 vastaajasta, eikä tulos yksin kuvaa koko kuntaa.')
]);
M('ÄI6', 1, [
  Q('Missä järjestyksessä elämäkerta etenee syntymästä vanhuuteen?', ['Aikajärjestyksessä', 'Tärkeysjärjestyksessä', 'Aakkosjärjestyksessä', 'Paikkajärjestyksessä'], 1, 'Tapahtumien ajankohdat määräävät käsittelyjärjestyksen.'),
  Q('”Pihalla, portaikossa, ullakolla.” Mihin kuvausta jäsentävä suunnitelma perustuu?', ['Paikasta toiseen siirtymiseen', 'Henkilöiden ikäerojen vertailuun', 'Ongelmien syiden erotteluun', 'Vuodenaikojen vaihtumiseen'], 2, 'Kuvaus seuraa liikettä eri tilojen välillä.'),
  Q('Kirjoittaja jakaa ideat otsikoiden ”esteet” ja ”ratkaisut” alle. Mihin merkintä ”kirjaston lyhyet aukioloajat” sopii, jos aiheena on opiskelutilan puute iltaisin?', ['Esteisiin', 'Ratkaisuihin', 'Tavoitteisiin', 'Lähdetietoihin'], 2, 'Lyhyt aukioloaika rajoittaa tilan käyttöä illalla.'),
  Q('Vertailuesseessä käsitellään ensin molempien asuntojen hintaa, sitten molempien sijaintia. Miten vertailu etenee?', ['Ominaisuus kerrallaan', 'Asunto kerrallaan', 'Halvimmasta kalleimpaan', 'Lähimmästä kaukaisimpaan'], 3, 'Kumpaakin asuntoa tarkastellaan saman ominaisuuden yhteydessä.'),
  Q('Teksti alkaa bussipysäkillä koetusta tilanteesta ja laajenee koko maan liikennepolitiikkaan. Mikä on etenemissuunta?', ['Yksittäistapauksesta yleiseen ilmiöön', 'Säännöstä poikkeukseen', 'Tavoitteesta toteutukseen', 'Seurauksesta sen syyhyn'], 3, 'Yksittäinen kokemus johdattaa laajempaan yhteiskunnalliseen kysymykseen.'),
  Q('Mikä kysymys tuottaa vastaesimerkkejä luonnoksen oletukselle ”Kiire heikentää aina työn laatua”?', ['Milloin aikapaine on parantanut tulosta?', 'Mistä kiireen tunne tavallisesti syntyy?', 'Miten kiirettä voi vähentää työpäivän aikana?', 'Mitä haittoja ajanpuutteesta voi seurata?'], 3, 'Vastakkaisen vaikutuksen etsiminen koettelee sanan aina oikeutusta.')
]);
M('ÄI6', 2, [
  Q('Mikä merkintä erottaa omissa muistiinpanoissa sanatarkan katkelman omasta tiivistyksestä?', ['Lainausmerkit', 'Kappalenumero', 'Julkaisuvuosi', 'Kirjailijan sukunimi'], 1, 'Lainausmerkit rajaavat lähteen täsmällisen sanamuodon.'),
  Q('Palautteessa kysytään ”Kuka hän on?” edellisen virkkeen nimettyä kaksi henkilöä. Miten korjaat kohdan?', ['Korvaan pronominin nimellä.', 'Vaihdan pronominin monikkoon.', 'Siirrän pronominin virkkeen loppuun.', 'Poistan molemmat nimet alusta.'], 2, 'Nimi yksilöi tarkoitetun henkilön.'),
  Q('Aineistona on pilapiirros. Mikä väite on perusteltavissa suoraan kuvassa näkyvällä kokoerolla?', ['Johtaja on piirretty muita suuremmaksi.', 'Johtaja on todellisuudessa pisin työntekijä.', 'Piirtäjä on tavannut johtajan työpaikalla.', 'Työntekijät hyväksyvät johtajan päätökset.'], 2, 'Kuvasta tehty havainto koskee esitystapaa, eikä se todista henkilöiden todellisia ominaisuuksia.'),
  Q('”Ranta kuvaa muutosta. Laine puolestaan kiistää sen.” Mihin sana ”sen” viittaa?', ['Rannan kuvaamaan muutokseen', 'Rannan nimeen', 'Laineen kuvaukseen', 'Laineen kiistämiseen'], 1, 'Pronomini poimii edellisen virkkeen puheenaiheen kiistämisen kohteeksi.'),
  Q('Aineistossa on asiantuntijan ennuste vuodelle 2040. Miten erotat ennusteen toteutuneesta havainnosta?', ['Mallin mukaan kysyntä kasvaisi.', 'Tilasto vahvisti kysynnän kasvun.', 'Kysynnän kasvu havaittiin mittauksissa.', 'Kysyntä on jo kasvanut arvioidusti.'], 3, 'Konditionaali esittää kasvun ennakoituna kehityksenä.'),
  Q('Kaksi lähdettä ilmoittaa eri matka-ajan samalle reitille. Toinen laskee odotuksen mukaan. Mitä teet ennen vertailua?', ['Yhtenäistän ajan laskutavan.', 'Valitsen lyhyemmän matka-ajan.', 'Lasken aikojen keskiarvon suoraan.', 'Pidän pidempää aikaa mittausvirheenä.'], 3, 'Vertailu vaatii, että luvut kuvaavat samoja matkan vaiheita.')
]);
M('ÄI6', 3, [
  Q('Mikä muoto täydentää lauseen ”Olen kiinnostunut ___”?', ['runoudesta', 'runouteen', 'runoudelle', 'runoudella'], 1, 'Kiinnostunut saa elatiivimuotoisen täydennyksen.'),
  Q('Mikä kirjoitusasu tarkoittaa nimenomaan suomen kieltä?', ['suomen kieli', 'Suomenkieli', 'suomenkieli', 'Suomen Kieli'], 2, 'Kielen nimi kirjoitetaan pienellä ja erilleen sanasta kieli.'),
  Q('Mikä virke päättyy oikeaan välimerkkiin?', ['Missä avaimet ovat?', 'Missä avaimet ovat.', 'Tiedätkö vastauksen.', 'Kerroin, missä avaimet ovat?'], 2, 'Suora kysymys päättyy kysymysmerkkiin. Kertovan päälauseen sisältävä ”Kerroin, missä avaimet ovat” päättyisi pisteeseen.'),
  Q('Mikä muoto täydentää virkkeen ”Toimittaja perehtyi asiaan ja kirjoitti ___ jutun”?', ['siitä', 'siihen', 'sille', 'sillä'], 3, 'Perehtyä vaatii illatiivin, mutta kirjoitetaan jostakin.'),
  Q('”Vain Oona luki kirjan.” Miten muutat sanajärjestystä niin, että rajaus kohdistuu luettuun teokseen?', ['Oona luki vain kirjan.', 'Oona vain luki kirjan.', 'Kirjan luki vain Oona.', 'Vain Oona kirjan luki.'], 3, 'Vain sijoitetaan rajattavan ilmauksen eteen.'),
  Q('Mikä vaihtoehto säilyttää rakenteen rinnasteisena ilmauksessa ”Tavoitteena on oppia tulkitsemaan kuvia ja ___”?', ['arvioimaan lähteitä', 'lähteiden arviointi', 'arvioidaan lähteitä', 'että arvioi lähteitä'], 3, 'Muodot tulkitsemaan ja arvioimaan liittyvät samalla tavalla verbiin oppia.')
]);
M('ÄI7', 1, [
  Q('Mikä on kuulijoille vapaaehtoinen osallistumistapa?', ['Viittaa, jos haluat vastata.', 'Jokainen vastaa vuorollaan.', 'Kaikki kertovat oman nimensä.', 'Jokaisen on esitettävä kysymys.'], 1, 'Ilmaus ”jos haluat” jättää päätöksen kuulijalle.'),
  Q('Esiintyjää jännittää nimenomaan yleisön koon kasvu. Mikä harjoittelusarja kasvattaa yleisöä asteittain?', ['Pari, pienryhmä, luokka', 'Luokka, pienryhmä, pari', 'Pienryhmä, luokka, pari', 'Luokka, pari, pienryhmä'], 2, 'Yhdestä kuulijasta siirrytään muutamaan ja lopuksi suurempaan ryhmään.'),
  Q('Kuulija pyytää toistamaan viimeisen virkkeen, koska takarivi ei kuullut sitä. Mitä esiintyjän kannattaa tarkistaa ensin?', ['Äänen kuuluvuus takana', 'Esityksen käsitteiden vaikeus', 'Kuulijoiden kiinnostus aiheeseen', 'Puheenvuoron perustelujen laatu'], 2, 'Pyyntö kertoo äänen välittymisen ongelmasta.'),
  Q('Mikä tavoite on jännittävälle puhujalle suoraan omassa hallinnassa?', ['Pidän tauon ennen yhteenvetoa.', 'Jokainen kuulija innostuu aiheesta.', 'Kukaan ei huomaa jännitystäni.', 'Kaikki muistavat jokaisen esimerkin.'], 2, 'Oman toimintatavan voi valita, mutta yleisön reaktioita ei voi määrätä.'),
  Q('Yleisö ei vastaa henkilökohtaisia kokemuksia koskevaan kysymykseen. Miten säilytät aiheen ja vähennät tarvetta paljastaa omia asioita?', ['Pyydän pohtimaan kuvitteellista tapausta.', 'Pyydän jokaista kuvaamaan oman tilanteensa.', 'Pyydän kertomaan vierustoverin kokemuksen.', 'Pyydän vastaajia nousemaan yksitellen esiin.'], 3, 'Kuvitteellinen tapaus antaa mahdollisuuden käsitellä aihetta etäämmältä.'),
  Q('Puhuja arvioi puheensa epäonnistuneeksi voimakkaan jännityksen vuoksi. Mikä tieto testaa erikseen tavoitetta opettaa uusi käsite?', ['Kuulijat soveltavat käsitettä oikein.', 'Puhuja muistaa jännittäneensä alussa.', 'Puheen jälkeen taputetaan pitkään.', 'Puhe päättyy aikataulun mukaisesti.'], 3, 'Käsitteen käyttö osoittaa oppimista suoremmin kuin esiintyjän oma tunnetila.')
]);
M('ÄI7', 2, [
  Q('Mitä puhuja tekee sanoessaan ”Kiitos edelliselle puhujalle tarkasta katsauksesta”?', ['Huomioi edeltäjänsä', 'Kertaa oman päätelmänsä', 'Esittelee uuden kysymyksen', 'Jakaa yleisön ryhmiin'], 1, 'Kiitos liittää oman vuoron aiempaan puheeseen.'),
  Q('Mikä ilmaus palauttaa kuulijan aiemmin kuultuun esimerkkiin?', ['Palataan alun junamatkaan.', 'Seuraavaksi uusi esimerkki.', 'Aloitan aivan toisesta aiheesta.', 'Ennakoin lopuksi tulevaa vuotta.'], 2, 'Palataan ja alun osoittavat viittauksen taaksepäin.'),
  Q('Mikä puhetilanne edellyttää erityisesti yhteisten saavutusten juhlistamista?', ['Joukkueen voittojuhla', 'Lajien sääntöjen opastus', 'Harjoitusvuorojen arvonta', 'Pelipaikkojen esittely'], 2, 'Juhlapuhe nostaa esiin tilaisuuden syyn ja yhteisen onnistumisen.'),
  Q('Harjoituspuhe ylittää aikarajan minuutilla. Miten lyhennät sitä niin, että kukin pääväite säilyy perusteltuna ja puhenopeus ennallaan?', ['Poistan minuutin mittaisen lisäesimerkin.', 'Jätän yhden väitteen ainoan perustelun pois.', 'Luen viimeisen osuuden kaksi kertaa nopeammin.', 'Poistan puheesta kokonaan yhden pääväitteen.'], 3, 'Ylimääräisen esimerkin karsiminen säästää aikaa rikkomatta perusteluketjua.'),
  Q('Mikä ryhmäesityksen siirtymä sekä yhdistää sisällöt että nimeää seuraavan puhujan?', ['Näiden kulujen syistä kertoo seuraavaksi Aino.', 'Seuraavana puheenvuoron saa Aino.', 'Näiden kulujen syihin palataan vielä.', 'Kiitän Ainoa laskelmien tarkistamisesta.'], 3, 'Ilmaus kytkee kulut niiden syihin ja antaa vuoron Ainolle.'),
  Q('Puheen alun väite on ”Kirjasto on kylän olohuone”. Miten lopetus kehittelee juuri tätä kielikuvaa edelleen?', ['Pidetään olohuoneemme ovi auki.', 'Pidetään huolta kirjaston rahoituksesta.', 'Muistetaan kirjaston pitkä historia.', 'Lisätään lehtien ja kirjojen määrää.'], 3, 'Ovi jatkaa ajatusta yhteisestä huoneesta ja viittaa samalla kirjaston saavutettavuuteen.')
]);
M('ÄI7', 3, [
  Q('Mikä tallenne sopii parhaiten puhujan käsieleiden tutkimiseen?', ['Video ylävartalosta', 'Äänite haastattelusta', 'Puheen käsikirjoitus', 'Sanatarkka litteraatio'], 1, 'Eleitä varten tarvitaan kuva, jossa kädet näkyvät.'),
  Q('Mikä haastattelukysymys johdattelee vastaajaa hyväksymään myönteisen arvion?', ['Eikö uudistus onnistunutkin?', 'Miten uudistus vaikutti työhösi?', 'Mitä uudistuksesta seurasi?', 'Miten arvioit uudistuksen tuloksia?'], 2, 'Kielteinen kysymysmuoto ja liite -kin kutsuvat vahvistamaan onnistumisen.'),
  Q('Miten podcastin juontaja erottaa kuuntelijan viestin omasta kannastaan ääneen lukiessaan?', ['Nimeämällä lainauksen alun ja lopun', 'Nostamalla äänenvoimakkuutta hetkittäin', 'Lyhentämällä taukoja sanojen välillä', 'Lukemalla viestin muuta puhetta nopeammin'], 2, 'Sanallinen rajaus kertoo, kenen ajatuksia kulloinkin kuullaan.'),
  Q('Mikä analyysiväite pysyy havaittavan toiminnan tasolla?', ['Juontaja keskeyttää vieraan kahdesti.', 'Juontaja halveksii vieraan koulutusta.', 'Juontaja yrittää nolata vieraan tahallaan.', 'Juontaja pelkää vieraan suosiota.'], 2, 'Keskeytykset voidaan paikantaa tallenteesta, kun taas motiivit vaativat lisänäyttöä.'),
  Q('Haastateltava hyväksyi tallenteen kuuntelun vain omassa ryhmässä. Mitä on eettisesti perusteltua tehdä ennen koulun yhteistä kuuntelua?', ['Kysyä lupa laajempaan käyttöön', 'Vaihtaa tallenteen tiedostonimi', 'Lyhentää tallennetta minuutilla', 'Ilmoittaa kuuntelusta jälkikäteen'], 3, 'Alkuperäinen suostumus koski pienempää kuulijajoukkoa.'),
  Q('Väittelyssä A saa aina vastata B:n kritiikkiin, mutta B ei saa vastata A:n kritiikkiin. Mitä eroa pelkkä kokonaispuheaika voi peittää?', ['Eroa mahdollisuuksissa puolustaa omaa kantaa', 'Eroa tallenteen ja lähetyksen kestossa', 'Eroa tallennuslaitteiden äänenlaadussa', 'Eroa lähetyksen ja uusinnan katsojaluvuissa'], 3, 'Yhtä pitkä puheaika voi sisältää eri määrän tilaisuuksia vastata arvosteluun.')
]);
M('ÄI8', 1, [
  Q('Mikä Kalevalan henkilö tunnetaan taitavana seppänä?', ['Ilmarinen', 'Joukahainen', 'Lemminkäinen', 'Väinämöinen'], 1, 'Ilmarinen on seppä, jonka taidonnäytteisiin kuuluu Sammon takominen.'),
  Q('Mikä soitin syntyy Kalevalassa hauen leukaluusta?', ['Kantele', 'Jouhikko', 'Tuohitorvi', 'Paimenhuilu'], 2, 'Väinämöinen valmistaa ensimmäisen kanteleensa suuren hauen leukaluusta.'),
  Q('Mihin veljekset vetäytyvät Jukolasta Aleksis Kiven romaanissa?', ['Impivaaraan', 'Pohjolaan', 'Pentinkulmalle', 'Metsolaan'], 2, 'Veljekset rakentavat uuden asuinpaikan Impivaaraan.'),
  Q('Mitä suullisen perinteen piirrettä osoittavat eri laulajilta tallennetut saman runon poikkeavat versiot?', ['Runon muuntelua', 'Painovirhettä', 'Suoraa käännöstä', 'Nuotinnusta'], 1, 'Laulajat voivat muokata muistamaansa ainesta esityksestä toiseen.'),
  Q('Mikä erottaa itkuvirren tavallisesta itkemisestä kansanperinteen lajina?', ['Vakiintunut runollinen ilmaisutapa', 'Tunteiden täydellinen puuttuminen', 'Esityksen sitominen kirjapainoon', 'Pakollinen soitinyhtyeen säestys'], 3, 'Itkuvirsissä käytetään perinteisiä sävelkulkuja ja kiertoilmauksia esimerkiksi erotilanteissa.'),
  Q('Miten Runebergin ruotsiksi kirjoittama ja suomeksi luettu runous havainnollistaa kansallisen kirjallisuuden rakentumista?', ['Suomennokset yhdistävät eri kieliyhteisöjä.', 'Alkukieli vaihtuu lukijan kielen mukana.', 'Suomennos todistaa alkutekstin suomenkieliseksi.', 'Kansallinen merkitys edellyttää yhtä lukukieltä.'], 3, 'Sama teos voi käännösten kautta tulla osaksi eri kieliryhmien yhteistä perinnettä.')
]);
M('ÄI8', 2, [
  Q('Kuka kirjoitti pienoisromaanin Sudenmorsian?', ['Aino Kallas', 'Maria Jotuni', 'Minna Canth', 'Edith Södergran'], 1, 'Aino Kallaksen Sudenmorsian kertoo ihmissudeksi muuttuvasta Aalosta.'),
  Q('Millä nimellä tunnetaan Juhani Ahon lyhyet proosatekstit?', ['Lastut', 'Virret', 'Balladit', 'Sonetit'], 2, 'Aho julkaisi lyhyitä proosatekstejä lastuina.'),
  Q('Mikä on Minna Canthin Työmiehen vaimon Johannan ja Riston suhde?', ['He ovat aviopari.', 'He ovat sisaruksia.', 'He ovat äiti ja poika.', 'He ovat serkuksia.'], 2, 'Avioliitto ja puolisoiden eriarvoinen asema ovat draaman keskiössä.'),
  Q('Mikä aihe sopii erityisesti Tulenkantajien koneromantiikkaan?', ['Sähkövalojen ja moottorien hurma', 'Keskiajan luostarielämän ihannointi', 'Muinaisten sankaritarujen kerääminen', 'Maanviljelyn vanhojen tapojen vaaliminen'], 2, 'Koneromantiikka ihaili tekniikan ja kaupungistumisen tuomaa uutta elämänrytmiä.'),
  Q('Mikä yksityiskohta rakentaa realistista kuvaa perheen toimeentulosta?', ['Tilivihon vuokra- ja ruokamenot', 'Suvun yllä leijuva ikiaikainen kirous', 'Taivaalla näkyvä kohtalon ennusmerkki', 'Metsänhaltijan lupaama aarre'], 3, 'Arjen menot konkretisoivat henkilöhahmojen aineellisia elinehtoja.'),
  Q('Miten vanhahtava kronikkatyyli vaikuttaa Sudenmorsiamen yliluonnolliseen tarinaan?', ['Se luo vaikutelman vanhasta asiakirjasta.', 'Se sijoittaa kertojan nykyajan suurkaupunkiin.', 'Se esittää tapahtumat tulevaisuuden ennusteina.', 'Se muuttaa kerronnan näyttämön vuoropuheluksi.'], 3, 'Kronikan jäljittely antaa tarulle historiallisen selonteon sävyä.')
]);
M('ÄI8', 3, [
  Q('Mihin sotaan Tuntemattoman sotilaan tapahtumat sijoittuvat?', ['Jatkosotaan', 'Talvisotaan', 'Lapin sotaan', 'Suomen sotaan'], 1, 'Romaanin tapahtumat seuraavat jatkosodan vaiheita vuosina 1941–1944.'),
  Q('Mikä sukunimi yhdistää Täällä Pohjantähden alla -trilogian Jussia, Akselia ja Vilhoa?', ['Koskela', 'Kivivuori', 'Leppänen', 'Salpakari'], 2, 'Koskelan suvun vaiheet yhdistävät trilogian eri sukupolvia.'),
  Q('Mitä Mika Waltarin Sinuhe egyptiläisen tapahtuma-ajan ja ilmestymisajan vertailu osoittaa?', ['Muinaiseen Egyptiin sijoittuva romaani ilmestyi vuonna 1945.', 'Keskiajalle sijoittuva romaani ilmestyi vuonna 1918.', 'Sotavuosiin sijoittuva romaani ilmestyi vuonna 1939.', 'Tulevaisuuteen sijoittuva romaani ilmestyi vuonna 1960.'], 2, 'Waltarin romaani julkaistiin toisen maailmansodan päättymisvuonna, mutta sen tapahtumat sijoittuvat muinaiseen Egyptiin.'),
  Q('Miten eri murteet toimivat Linnan Tuntemattoman sotilaan ryhmäkuvauksessa?', ['Ne erottavat henkilöhahmojen ääniä.', 'Ne muuttavat kaikki puhetavat samanlaisiksi.', 'Ne osoittavat kaikkien yhteisen kotikylän.', 'Ne häivyttävät alueelliset taustaerot.'], 3, 'Murteet yksilöivät puhujia ja tuovat esiin heidän alueellisia taustojaan.'),
  Q('Sodan jälkeen kirjoitettu romaani kuvaa rintaman sijaan kotiin palaavan isän ja lasten vierautta. Mikä on kuvauksen painopiste?', ['Sodan jäljet perhesuhteissa', 'Sodan puhkeamisen poliittiset syyt', 'Rintamalinjojen maantieteellinen muutos', 'Sotavuosien sanomalehtien toimitustyö'], 3, 'Kohtaus näyttää, miten pitkä ero vaikuttaa läheisiin vielä kotiinpaluun jälkeen.'),
  Q('Runo rinnastaa sanomalehtiotsikoita, mainoslauseita ja poliittisten puheiden katkelmia. Mikä 1960-luvun kokeilevassa runoudessa käytetty tekniikka on kyseessä?', ['Kollaasi', 'Pastissi', 'Runomitta', 'Kehyskertomus'], 3, 'Kollaasi rakentuu eri yhteyksistä poimittujen ainesten yhdistelystä.')
]);
M('ÄI8', 4, [
  Q('Kuka kirjoitti romaanin Teemestarin kirja?', ['Emmi Itäranta', 'Sofi Oksanen', 'Rosa Liksom', 'Johanna Sinisalo'], 1, 'Emmi Itärannan esikoisromaanissa vesi on niukka luonnonvara.'),
  Q('Millä kielellä Tove Jansson kirjoitti romaanin Kesäkirja alun perin?', ['Ruotsiksi', 'Suomeksi', 'Englanniksi', 'Norjaksi'], 2, 'Teoksen alkukielinen nimi on Sommarboken.'),
  Q('Minkä alueiden välille Pajtim Statovcin Kissani Jugoslavia -romaanin perheen muuttotarina rakentuu?', ['Kosovon ja Suomen', 'Viron ja Ruotsin', 'Suomen ja Espanjan', 'Ruotsin ja Saksan'], 2, 'Perheen vaiheet yhdistävät Kosovon ja Suomeen asettumisen.'),
  Q('Romaanissa suvun vanhimmat puhuvat kieltä, jota lapsenlapsi ymmärtää muttei puhu. Mitä suvun sisäistä eroa kohtaus konkretisoi?', ['Sukupolvien eroa kielitaidossa', 'Sisarusten eroa koulutustasossa', 'Vanhempien eroa ammattiasemassa', 'Kertojien eroa kotipaikan koossa'], 2, 'Ymmärtämisen ja puhumisen ero näkyy eri sukupolvien tavoissa osallistua keskusteluun.'),
  Q('Mitä voi seurata, jos romaanin vieraskielisiä repliikkejä ei selitetä ja lukijat osaavat eri kieliä?', ['Lukijat saavat tapahtumista eri määrän tietoa.', 'Kaikki lukijat ohittavat samat kohdat.', 'Kertojan äidinkieli vaihtuu joka luvussa.', 'Romaanin tapahtumajärjestys muuttuu.'], 3, 'Kielitaito vaikuttaa siihen, mitä lukija ymmärtää suoraan ja mitä hän päättelee yhteydestä.'),
  Q('Romaanin nuori joutuu jatkuvasti tulkkaamaan vanhemmilleen virastoissa. Mitä valtasuhdetta kohtaus voi erityisesti valaista?', ['Lapsen vastuuta perheen asioista', 'Virkailijan asemaa työyhteisössään', 'Vanhempien keskinäistä työnjakoa kotona', 'Sisarusten kilpailua koulumenestyksestä'], 3, 'Kielitaito voi tehdä nuoresta perheen asioinnin keskeisen välittäjän.')
]);
M('ÄI8', 5, [
  Q('Kuka kirjoitti antiikin tragedian Kuningas Oidipus?', ['Sofokles', 'Homeros', 'Aristofanes', 'Vergilius'], 1, 'Kuningas Oidipus on kreikkalaisen tragediakirjailijan Sofokleen teos.'),
  Q('Mikä laji kertoo keskiaikaisista ritareista, heidän seikkailuistaan ja hovirakkaudesta?', ['Ritariromaani', 'Porvarisnäytelmä', 'Paimenten idylli', 'Valistusajan pamfletti'], 2, 'Ritariromaanien aiheita ovat sankariteot ja rakkaus.'),
  Q('Mihin kirjallisuuden aikakauteen Voltairen filosofinen kertomus Candide kuuluu?', ['Valistukseen', 'Romantiikkaan', 'Renessanssiin', 'Modernismiin'], 2, 'Candide edustaa 1700-luvun valistusta ja tarkastelee kriittisesti filosofista optimismia.'),
  Q('Mikä piirre yhdistää goottilaista romaania ja kauhukirjallisuutta?', ['Uhkaavan tunnelman rakentaminen', 'Arjen menojen tarkka tilastointi', 'Yhteiskunnan lakien selostaminen', 'Antiikin runomittojen opettaminen'], 3, 'Goottilaisen romaanin salaperäiset ympäristöt ja uhka ennakoivat monia kauhun keinoja.'),
  Q('Mikä kirjallisuussuuntaus näkyy Émile Zolan pyrkimyksessä tarkastella romaanin henkilöitä kokeellisen tutkimuksen tapaan?', ['Naturalismi', 'Symbolismi', 'Klassismi', 'Surrealismi'], 3, 'Zola sovelsi naturalistisessa romaanikäsityksessään luonnontieteellisen tutkimuksen ihanteita.'),
  Q('Samuel Beckettin näytelmässä Huomenna hän tulee henkilöt odottavat saapumatta jäävää Godot’ta. Mihin toisen maailmansodan jälkeiseen suuntaukseen teos kuuluu?', ['Absurdin teatteriin', 'Klassismin tragediaan', 'Romantiikan runodraamaan', 'Renessanssin hovikomediaan'], 3, 'Absurdin teatterissa toistuva ja tulokseton toiminta voi kyseenalaistaa tapahtumien mielekkyyden.')
]);

/* ---------- Englanti, pitkä (3. erä, pakolliset kurssit, Codex) ---------- */
M('ENA1', 1, [
  Q('"My English is a bit rusty." What has the speaker lacked?', ['regular practice', 'patience', 'curiosity', 'encouragement'], 1, 'Rusty kuvaa taitoa, joka on ruostunut käytön puutteessa.'),
  Q('Which pair illustrates a difference in word stress alone?', ['REcord / reCORD', 'ship / sheep', 'write / right', 'walk / walked'], 2, 'Record painottuu substantiivina ensimmäiselle ja verbinä toiselle tavulle.'),
  Q('"I can get by in French." What can I do?', ['manage everyday conversations', 'interpret at conferences', 'teach advanced grammar', 'pass for a local speaker'], 2, 'Get by tarkoittaa selviytymistä kielen avulla arjessa.'),
  Q('Which learner is mediating between languages?', ['I explain a Finnish notice in English.', 'I imitate the rhythm of an English poem.', 'I compare two translations by myself.', 'I read a Finnish novel twice in a row.'], 3, 'Mediaatiossa välitetään merkityksiä toisille esimerkiksi selittämällä tiedot toisella kielellä.'),
  Q('"I used to dread debates. Now I wouldn\'t miss one for the world." What has changed?', ['I now love taking part.', 'I now fear missing words.', 'I now avoid public debate.', 'I now prefer written tasks.'], 3, 'Wouldn\'t miss it for the world ilmaisee vahvaa halua osallistua.'),
  Q('Which word describes how easily listeners can understand my speech?', ['intelligibility', 'originality', 'grammaticality', 'self-consciousness'], 2, 'Intelligibility tarkoittaa puheen ymmärrettävyyttä.')
]);
M('ENA1', 2, [
  Q('A tutor asks you to paraphrase a passage. What should you change while keeping its meaning?', ['the wording', 'the conclusion', 'the evidence', 'the viewpoint'], 1, 'Parafraasissa sama asia ilmaistaan omin sanoin.'),
  Q('Which task requires you to contrast two accounts?', ['Identify differences.', 'List their shared claims.', 'Name the two authors.', 'Describe the first account.'], 2, 'Contrast pyytää tuomaan esiin eroja.'),
  Q('"Back up your claim." What does the tutor want?', ['evidence for the claim', 'a second printed copy', 'a more cautious title', 'an alternative claim'], 2, 'Väitteen yhteydessä back up tarkoittaa perustelemista näytöllä.'),
  Q('Which dictionary label warns that a term may insult someone?', ['derogatory', 'figurative', 'intransitive', 'old-fashioned'], 3, 'Derogatory tarkoittaa halventavaa.'),
  Q('"Discuss the extent to which the policy succeeded." What must your answer assess?', ['how far the policy met its aims', 'the duration of the policy', 'the cost of implementation', 'the order of events'], 3, 'Extent viittaa tässä onnistumisen määrään eli siihen, missä määrin tavoite toteutui.'),
  Q('Which activity tests unaided recall?', ['Writing without any prompts', 'Matching words to pictures', 'Selecting a given definition', 'Reading a model answer'], 3, 'Vapaa mieleen palauttaminen tapahtuu ilman valmiita vastausvihjeitä.')
]);
M('ENA1', 3, [
  Q('Each of the twins ___ a separate locker.', ['has', 'have', 'having', 'are having'], 1, 'Each on yksiköllinen, vaikka of-rakenteessa on monikko.'),
  Q('What ___ these initials stand for?', ['do', 'does', 'are', 'have'], 2, 'Monikollisen subjektin kanssa käytetään apuverbiä do ennen perusmuotoa stand.'),
  Q('"The dog is being unusually quiet." What does the continuous form emphasise?', ['a temporary change in behaviour', 'a permanent quality', 'a repeated command', 'a future arrangement'], 2, 'Is being korostaa tämänhetkistä käyttäytymistä.'),
  Q('Only one of these keys ___ the side door. Choose the simple present.', ['opens', 'open', 'is open', 'opening'], 3, 'Subjektin pääsana on yksiköllinen one, joten verbi saa s-päätteen.'),
  Q('"I hear you" can signal understanding. In "The judge is hearing evidence", what does "hearing" describe?', ['a formal activity', 'an involuntary sensation', 'a change in volume', 'a problem with perception'], 3, 'Hear voi tarkoittaa myös todistusaineiston kuulemista oikeudessa, jolloin kestomuoto sopii.'),
  Q('Here ___ the last two runners!', ['come', 'comes', 'coming', 'is coming'], 2, 'Paikanilmauksen jälkeen tuleva monikkosubjekti the last two runners määrää verbin muodon.')
]);
M('ENA1', 4, [
  Q('Last night the wind ___ the gate shut.', ['blew', 'blown', 'has blown', 'has been blowing'], 1, 'Päättynyt ajankohta last night vaatii tässä imperfektin blow–blew–blown.'),
  Q('"Nina has gone to York." Which detail distinguishes this from "Nina has been to York"?', ['She has not yet returned.', 'She used to live there.', 'She travelled by train.', 'She has visited twice.'], 2, 'Has gone to kertoo, ettei Nina ole vielä palannut.'),
  Q('Did the price ___ after the sale ended?', ['rise', 'rose', 'risen', 'rising'], 2, 'Apuverbi did kantaa aikamuodon, joten pääverbi on perusmuodossa.'),
  Q('"The lawn is wet. It has been raining." Why use the present perfect continuous?', ['to explain why the lawn is wet', 'to date a single past event', 'to predict the next shower', 'to describe a regular habit'], 3, 'Kestoperfekti yhdistää äskettäisen sateen nyt havaittavaan seuraukseen.'),
  Q('It was the third time that week the alarm ___ us up by then.', ['had woken', 'has woken', 'would wake', 'has been waking'], 3, 'Menneeseen vertailuhetkeen mennessä kertyneet herätykset ilmaistaan pluskvamperfektillä.'),
  Q('Which sentence explicitly places the move before the wedding?', ['When we married, I had moved out.', 'When we married, I was moving out.', 'After we married, I moved out.', 'When we married, I planned to move out.'], 3, 'Had moved out ilmaisee, että muutto oli jo tapahtunut vihkimisen aikaan.')
]);
M('ENA1', 5, [
  Q('"___ is the pool?" "Two metres deep."', ['How deep', 'How wide', 'How far away', 'How long'], 1, 'How deep kysyy syvyyttä.'),
  Q('You hardly ever eat out, ___?', ['do you', 'don\'t you', 'are you', 'aren\'t you'], 2, 'Hardly ever on merkitykseltään kielteinen, joten kysymyshäntä on myönteinen.'),
  Q('Which question asks for a description of someone\'s appearance?', ['What does Jo look like?', 'What does Jo like doing?', 'Who does Jo look up to?', 'How does Jo feel today?'], 2, 'Look like kysyy tässä ulkonäköä.'),
  Q('Only after the vote ___ why the hall was full.', ['did I realise', 'I realised', 'I did realise', 'realised I did'], 3, 'Alkuun siirretty only after -ajanilmaus aiheuttaa päälauseessa käänteisen sanajärjestyksen.'),
  Q('Which sentence limits the recipients, without limiting what was sent?', ['I sent the file only to Ben.', 'Only I sent the file to Ben.', 'I sent only the file to Ben.', 'I sent the file to Ben only once.'], 3, 'Only rajaa heti jäljessään olevan ilmauksen to Ben eli vastaanottajan.'),
  Q('"I\'m next in line, ___?" Choose the usual contracted tag in standard British English.', ['aren\'t I', 'isn\'t it', 'don\'t I', 'haven\'t I'], 1, 'Myönteisen I am -lauseen tavallinen supistettu kysymyshäntä on aren\'t I.')
]);
M('ENA2', 1, [
  Q('A town posts signs in English, Welsh and Polish. Which adjective describes the signs?', ['multilingual', 'monolingual', 'monosyllabic', 'monotonous'], 1, 'Multilingual tarkoittaa monikielistä.'),
  Q('"English is the medium of instruction." What does the school use English for?', ['teaching other subjects', 'advertising courses', 'recruiting teachers', 'arranging exchanges'], 2, 'Medium of instruction tarkoittaa opetuskieltä.'),
  Q('Which edit makes "Let\'s touch base after lunch" clearer for international readers unfamiliar with idioms?', ['Let\'s talk after lunch.', 'Let\'s catch up after lunch.', 'Let\'s regroup over lunch.', 'Let\'s play it by ear later.'], 2, 'Talk ilmaisee suoraan, että tarkoitus on keskustella lounaan jälkeen.'),
  Q('A journal accepts papers in any language but requires an English abstract. What must appear in English?', ['a brief overview', 'the full discussion', 'the reference list', 'a detailed appendix'], 3, 'Abstract on tutkimuksen tiivistelmä.'),
  Q('"A local term has gained currency in international English." What has happened?', ['More people have adopted it.', 'Its price has increased.', 'Its spelling has changed.', 'Its meaning has narrowed.'], 3, 'Gain currency merkitsee käytön tai hyväksynnän yleistymistä.'),
  Q('An English website is localised for Australia. Which change illustrates localisation?', ['Adapting how dates are written', 'Removing all illustrations', 'Shortening every paragraph', 'Moving files to a new server'], 3, 'Lokalisoinnissa sisältö mukautetaan kohdealueen käytäntöihin.')
]);
M('ENA2', 2, [
  Q('A British recipe lists courgettes. Which vegetable should an American shopper look for?', ['zucchini', 'cucumber', 'aubergine', 'asparagus'], 1, 'Courgette ja zucchini tarkoittavat kesäkurpitsaa.'),
  Q('Which spelling follows the usual British convention for the middle of a town?', ['centre', 'center', 'centred', 'centring'], 2, 'Brittienglannin substantiivi on centre, amerikanenglannin center.'),
  Q('In a rhotic accent, which letter is typically pronounced in "farm" but silent in a non-rhotic accent?', ['r', 'a', 'm', 'f'], 2, 'Roottisessa aksentissa r ääntyy myös ennen konsonanttia.'),
  Q('A US visitor misreads the British date 04/07 as 7 April. Which date did the host intend?', ['4 July', '7 April', '14 July', '17 April'], 3, 'Brittiläisessä numeromerkinnässä päivä edeltää kuukautta.'),
  Q('Two speakers use different regional words for a bread roll. Which feature varies here?', ['vocabulary', 'intonation', 'word stress', 'sentence structure'], 3, 'Eri sanat samalle asialle osoittavat sanaston alueellista vaihtelua.'),
  Q('In Scottish English, "a wee cottage" usually means what?', ['a small cottage', 'a wooden cottage', 'a remote cottage', 'a rented cottage'], 2, 'Skotlannissa wee tarkoittaa usein pientä.')
]);
M('ENA2', 3, [
  Q('"It\'s my turn to do the dishes." What will I wash?', ['plates and cups', 'sheets and towels', 'floors and stairs', 'shirts and socks'], 1, 'Do the dishes tarkoittaa tiskaamista.'),
  Q('We take it in ___ to walk the dog, alternating each day.', ['turns', 'cycles', 'changes', 'rounds'], 2, 'Take it in turns tarkoittaa vuorottelemista.'),
  Q('"I\'ve got a few errands to run." What might I do?', ['collect a parcel', 'practise a sprint', 'watch a documentary', 'take an afternoon nap'], 2, 'Run errands tarkoittaa asioiden hoitamista esimerkiksi postissa.'),
  Q('"The match has been brought forward by an hour." Kick-off was at noon. When is it now?', ['11 am', '1 pm', '12 noon', '10 am'], 3, 'Bring forward siirtää ajankohtaa aikaisemmaksi.'),
  Q('"Climbing has taken a back seat since my exams began." What has changed?', ['It matters less for now.', 'It has become compulsory.', 'It takes up more of my day.', 'It now requires a partner.'], 3, 'Take a back seat tarkoittaa jäämistä taka-alalle.'),
  Q('"I can squeeze in a quick swim before tea." What does this imply?', ['There is little time to spare.', 'The pool is crowded.', 'Dinner is cancelled.', 'Swimming is forbidden.'], 3, 'Squeeze in viittaa siihen, että tekemiselle löytyy juuri ja juuri aikaa.')
]);
M('ENA2', 4, [
  Q('Which phrase names a single item of clothing with two legs?', ['a pair of jeans', 'a couple of shirts', 'a set of gloves', 'a pack of socks'], 1, 'Jeans on monikollinen sana, ja yksi vaatekappale ilmaistaan rakenteella a pair of.'),
  Q('They crossed ___ Atlantic by boat. Which article is required?', ['the', 'an', 'a', 'no article'], 2, 'Valtamerten nimien edessä käytetään artikkelia the.'),
  Q('Which sentence uses "furniture" correctly?', ['The furniture is old.', 'The furnitures are old.', 'A furniture is missing.', 'These furniture are new.'], 2, 'Furniture on jaoton yksikkösana.'),
  Q('Which phrase refers to a room shared by two sisters?', ['my sisters\' room', 'my sister\'s room', 'my sisters room', 'my sisters\'s room'], 3, 'S-päätteisen monikon genetiivissä heittomerkki tulee s-kirjaimen jälkeen.'),
  Q('"Glass is fragile" becomes "Two glasses broke." What does the plural refer to here?', ['drinking vessels', 'types of material', 'pieces of a window', 'pairs of spectacles'], 3, 'Laskettavana sanana glass tarkoittaa tässä juomalasia.'),
  Q('Which phrase correctly counts luggage?', ['two pieces of luggage', 'two separate luggages', 'a couple of luggages', 'two individual luggage'], 1, 'Luggage on jaoton sana, joten määrän voi ilmaista sanalla piece.')
]);
M('ENA2', 5, [
  Q('"Could you give me a hand with this box?" What is being requested?', ['help', 'money', 'advice on price', 'a round of applause'], 1, 'Give someone a hand tarkoittaa tässä auttamista.'),
  Q('"Shall we split the bill?" What is being proposed?', ['dividing the cost between you', 'checking the total', 'asking for a refund', 'leaving a larger tip'], 2, 'Split the bill tarkoittaa laskun jakamista maksajien kesken.'),
  Q('A caller asks for Lee. You are Lee. Which brief reply confirms this?', ['Speaking.', 'Hold the line.', 'I\'ll get Lee.', 'Wrong number.'], 2, 'Puhelimessa Speaking kertoo, että pyydetty henkilö on jo linjalla.'),
  Q('"Can I take a rain check on dinner?" What does the speaker hope to do?', ['have dinner at a later date', 'choose a cheaper meal', 'check the forecast first', 'invite another guest'], 3, 'Take a rain check tarkoittaa ehdotuksen siirtämistä tuonnemmaksi.'),
  Q('After a lift home, you say "I owe you one." What are you expressing?', ['a wish to return the favour', 'a request for another lift', 'a promise to pay a fixed fare', 'an objection to the route'], 3, 'I owe you one ilmaisee kiitollisuutta ja halua tehdä vastapalvelus.'),
  Q('Which reply leaves an invitation open without committing to it?', ['"I\'ll let you know."', '"Count me in for sure."', '"I\'ll have to decline."', '"See you there at eight."'], 2, 'I\'ll let you know jättää päätöksen myöhemmäksi.')
]);
M('ENA2', 6, [
  Q('"Pool closed for repairs. Tennis courts open as usual." Which activity is still available?', ['tennis', 'swimming', 'water polo', 'springboard diving'], 1, 'Tenniskentät ovat normaalisti käytössä.'),
  Q('"Return books via the slot except when the desk is staffed." A librarian is at the desk. Where should books go?', ['to the desk', 'through the slot', 'onto the shelves', 'to the post office'], 2, 'Except rajaa pois tilanteen, jossa tiskillä on työntekijä.'),
  Q('"Cyclists must dismount beyond this point." How can you continue with your bike?', ['push it on foot', 'ride in single file', 'cycle at walking pace', 'keep to the left lane'], 2, 'Dismount tarkoittaa tässä pyörän selästä nousemista pois.'),
  Q('"We compared the coastal route and the forest route. The former is shorter, but the latter is quieter." Which route is quieter?', ['the forest route', 'the coastal route', 'both to the same degree', 'neither route in summer'], 3, 'The latter viittaa kahdesta jälkimmäiseen eli metsäreittiin.'),
  Q('"Rae would have missed the ferry had the crew not waited." What happened?', ['Rae got on the ferry in time.', 'Rae arrived ahead of time.', 'The crew left without Rae.', 'The ferry was cancelled.'], 3, 'Had the crew not waited vastaa ehtolausetta if the crew had not waited. Odotus mahdollisti ehtimisen.'),
  Q('"Membership lapses unless renewed by Friday." What keeps membership active?', ['renewal by Friday', 'payment next Monday', 'a request on Saturday', 'no action this week'], 3, 'Lapse tarkoittaa raukeamista, ja by Friday sisältää myös perjantain.')
]);
M('ENA3', 1, [
  Q('Which term means a conversation between characters?', ['dialogue', 'description', 'dedication', 'monologue'], 1, 'Dialogue tarkoittaa vuoropuhelua.'),
  Q('A novel consists entirely of letters exchanged by two friends. Which term describes its form?', ['epistolary', 'allegorical', 'autobiographical', 'chronological'], 2, 'Epistolary novel on kirjeromaani.'),
  Q('What does a translator preserve by keeping the rhyme scheme ABAB?', ['the pattern of end rhymes', 'the number of verses', 'the length of each line', 'a sequence of images'], 2, 'Riimikaava kuvaa sitä, mitkä säkeet rimmaavat keskenään.'),
  Q('The reader knows that the guest is a spy, but the host trusts her completely. Which device relies on this gap in knowledge?', ['dramatic irony', 'interior monologue', 'comic exaggeration', 'indirect speech'], 3, 'Draamallisessa ironiassa lukija tai katsoja tietää jotain, mitä henkilöhahmo ei tiedä.'),
  Q('"Even the clocks held their breath." What effect does this detail create in a scene before a verdict?', ['a tense pause before the news', 'cheerful impatience', 'a sense of routine', 'relief after a decision'], 3, 'Kellojenkin kuvaaminen hengitystä pidättelevinä korostaa jännittynyttä odotusta.'),
  Q('A locked gate appears whenever the heroine loses a choice. What is this recurring element called?', ['a motif', 'a narrator', 'a prologue', 'a footnote'], 2, 'Motiivi on teoksessa toistuva merkityksellinen aines.')
]);
M('ENA3', 2, [
  Q('The actors meet to practise before opening night. What is this session called?', ['a rehearsal', 'a screening', 'an audition', 'a live broadcast'], 1, 'Rehearsal tarkoittaa harjoitusta ennen esitystä.'),
  Q('Which part of a song usually returns with the same words after each verse?', ['the chorus', 'the introduction', 'the bridge', 'the instrumental solo'], 2, 'Chorus on kertosäe.'),
  Q('A portrait shows the sitter in profile. What do we see?', ['a side view', 'a view from above', 'a full frontal view', 'a view from behind'], 2, 'In profile tarkoittaa sivulta kuvattuna.'),
  Q('A film cuts repeatedly between a runner and a clock in another room. Which technique is used?', ['cross-cutting', 'a continuous take', 'a tracking shot', 'slow motion'], 3, 'Ristiinleikkauksessa vuorotellaan eri paikoissa tapahtuvien kohtausten välillä.'),
  Q('"The strings drown out the vocals." What is the criticism?', ['The voice is hard to hear.', 'The singer misses the beat.', 'The violins sound out of tune.', 'The lyrics are repetitive.'], 3, 'Drown out tarkoittaa peittämistä voimakkaammalla äänellä.'),
  Q('An understudy steps in at short notice. Who performs?', ['an actor who covers the role', 'a visiting conductor', 'a student in the crowd', 'a newly hired director'], 3, 'Understudy on rooliin varautunut varanäyttelijä.')
]);
M('ENA3', 3, [
  Q('The instructions left us completely ___.', ['confused', 'confusingly', 'confusion', 'to confuse'], 1, 'Confused kuvaa ihmisten kokemaa hämmennystä.'),
  Q('The second recording sounds ___ clearer than the first.', ['much', 'very', 'quite a', 'extremely'], 2, 'Much voi vahvistaa komparatiivia suoraan.'),
  Q('This gallery is twice ___ the old one.', ['as large as', 'larger as', 'as large than', 'more large than'], 2, 'Kaksinkertaista kokoa ilmaisee twice as large as.'),
  Q('"Her second play is no less daring than her first." What can we conclude?', ['It is at least as bold.', 'It is slightly less bold.', 'It is exactly twice as bold.', 'It is her least daring work.'], 3, 'No less daring sulkee pois sen, että toinen näytelmä olisi vähemmän rohkea.'),
  Q('Which phrase correctly describes a portrait that is two centuries old?', ['a two-century-old portrait', 'a two-centuries-old portrait', 'a two-century-years portrait', 'a two-centuries-aged portrait'], 3, 'Lukumäärän jälkeinen mittayksikkö on yhdyssanamaisessa määritteessä yksikössä.'),
  Q('Of the two proposals, we chose the ___ expensive one to save money.', ['less', 'least of', 'little', 'lesser than'], 1, 'Kahden hinnan vertailussa less expensive tarkoittaa edullisempaa.')
]);
M('ENA3', 4, [
  Q('The curtain rose and the crowd ___ silent. Use the simple past.', ['fell', 'fallen', 'was falling', 'has fallen'], 1, 'Fall silent tarkoittaa hiljenemistä, ja fall-verbin imperfekti on fell.'),
  Q('"At midnight Leo was still packing." Which detail is certain?', ['Packing was in progress.', 'Leo had packed everything.', 'Leo started at midnight.', 'Packing took exactly an hour.'], 2, 'Kestoimperfekti kuvaa keskiyöllä käynnissä ollutta tekemistä.'),
  Q('"She was about to speak when the bell rang." What was imminent?', ['her first words', 'the end of her speech', 'her departure by train', 'the start of a rehearsal'], 2, 'Was about to ilmaisee, että puhuminen oli juuri alkamassa.'),
  Q('"Years later, he would recognise that tune again." What is the narrator doing?', ['looking ahead from the past', 'describing a childhood habit', 'expressing a polite request', 'imagining an impossible past'], 3, 'Would ilmaisee tässä menneestä ajankohdasta katsottuna tulevaa tapahtumaa.'),
  Q('Scarcely ___ the ink dried when a new order arrived.', ['had', 'has been', 'did', 'was being'], 3, 'Alun scarcely aiheuttaa inversion, ja had dried kuvaa juuri päättynyttä tapahtumaa.'),
  Q('"She had been painting the fence" differs from "She had painted the fence" in leaving what open?', ['whether she finished', 'whether she ever started', 'whether a fence existed', 'whether the action was past'], 2, 'Kestopluskvamperfekti korostaa tekemistä eikä kerro, valmistuiko työ.')
]);
M('ENA3', 5, [
  Q('"Keep an eye on my bag." What should you do?', ['watch it', 'open it up', 'carry it home', 'hide it away'], 1, 'Keep an eye on tarkoittaa pitää silmällä.'),
  Q('"That name rings a bell." What does the speaker mean?', ['It sounds familiar.', 'It is hard to pronounce.', 'It seems inappropriate.', 'It has a musical origin.'], 2, 'Ring a bell ilmaisee, että jokin tuntuu tutulta.'),
  Q('"Take that rumour with a pinch of salt." What is the advice?', ['Be sceptical.', 'Spread it widely.', 'Trust the source.', 'Forget every detail.'], 2, 'Ilmaus kehottaa suhtautumaan tietoon varauksella.'),
  Q('"The city swallowed the last patch of forest." Which process does the image suggest?', ['urban expansion', 'forest regeneration', 'seasonal flooding', 'population decline'], 3, 'Kaupungin kuvaaminen metsän nielaisijana havainnollistaa rakentamisen leviämistä.'),
  Q('"Calling the flood a minor leak was quite an understatement." What did the description do?', ['played down the damage', 'exaggerated the danger', 'identified the exact cause', 'predicted a second flood'], 3, 'Understatement esittää asian todellista vähäisempänä.'),
  Q('"Don\'t put all your eggs in one basket." Which plan follows this advice?', ['Apply to several schools.', 'Rely on a single application.', 'Choose the nearest school.', 'Wait for one specific offer.'], 3, 'Sanonta kehottaa hajauttamaan riskiä.')
]);
M('ENA3', 6, [
  Q('"Visitors may sketch in pencil. Ink is prohibited." What is allowed?', ['pencil drawing', 'ink illustration', 'fountain pen work', 'ink wash painting'], 1, 'Pencil tarkoittaa lyijykynää, kun taas musteen käyttö on kielletty.'),
  Q('"The mural owes its existence to a public appeal for funds." What made it possible?', ['a fundraising campaign', 'a change in planning law', 'an award for young artists', 'a request for volunteers'], 2, 'Appeal for funds tarkoittaa varainkeruuvetoomusta.'),
  Q('"The ending is left to the audience to imagine." What is missing?', ['a clear account of how it ends', 'an identifiable audience', 'a central conflict', 'an opening scene'], 2, 'Katsoja saa itse kuvitella tapahtumien lopullisen ratkaisun.'),
  Q('"The translation sacrifices rhyme for the sake of clarity." What takes priority?', ['making the meaning clear', 'similar sounds at line ends', 'the original line lengths', 'the rhythm of the original'], 3, 'Sacrifice X for Y tarkoittaa luopumista X:stä Y:n hyväksi.'),
  Q('"The gallery claims to welcome emerging artists, yet every exhibitor has decades of experience." What does the writer question?', ['the gallery\'s openness to newcomers', 'the exhibitors\' technical competence', 'the accuracy of the artists\' biographies', 'the gallery\'s ability to attract visitors'], 3, 'Yet tuo esiin ristiriidan uusille taiteilijoille annetun lupauksen ja valintojen välillä.'),
  Q('"The masks are on loan from Oslo until June." What is temporary?', ['the current display arrangement', 'the ownership rights of the lender', 'the existence of the collection', 'the museum\'s location in Oslo'], 2, 'On loan from kertoo, että esineet on lainattu määräajaksi muualta.')
]);
M('ENA4', 1, [
  Q('What information does a news article\'s byline normally give?', ['the writer\'s name', 'the publication price', 'the main argument', 'the number of readers'], 1, 'Byline kertoo jutun kirjoittajan.'),
  Q('"Council axes night buses." What has the council decided to do?', ['discontinue the night service', 'extend the timetable', 'replace older vehicles', 'reduce ticket prices'], 2, 'Otsikkokielessä axe tarkoittaa lakkauttamista.'),
  Q('A report is behind a paywall. What limits access?', ['a payment requirement', 'a regional time difference', 'a shortage of reporters', 'a translation delay'], 2, 'Paywall eli maksumuuri rajaa sisällön maksaville lukijoille.'),
  Q('"Minister to step down in June." What does the infinitive signal in this headline?', ['a planned resignation', 'a completed resignation', 'a demand from the public', 'a previous career change'], 3, 'Otsikon to-infinitiivi viittaa tulevaan tapahtumaan, ja step down tarkoittaa eroamista tehtävästä.'),
  Q('A paper retracts a story after discovering fabricated quotes. What happens to the story?', ['It is formally withdrawn.', 'It is translated for readers.', 'It is released ahead of time.', 'It is moved to the front page.'], 3, 'Retract tarkoittaa julkaistun tiedon virallista peruuttamista.'),
  Q('"Talks stall as deadline looms." What is happening to the talks?', ['No progress is being made.', 'A deal has been reached.', 'The deadline has passed.', 'Negotiations are speeding up.'], 3, 'Stall tarkoittaa jumiutumista, ja loom viittaa lähestyvään määräaikaan.')
]);
M('ENA4', 2, [
  Q('Which word signals a reason in "We should stay because the vote matters"?', ['because', 'should', 'matters', 'stay'], 1, 'Because aloittaa perustelun.'),
  Q('Which change weakens the certainty of "The ban will reduce waste"?', ['replace will with may', 'replace will with must', 'add definitely after will', 'add certainly after will'], 2, 'May ilmaisee mahdollisuutta varman ennusteen sijaan.'),
  Q('"Three pupils disliked the menu, so every pupil hates it." What is the flaw?', ['overgeneralisation', 'circular reasoning', 'an appeal to tradition', 'an attack on character'], 2, 'Kolmen oppilaan mielipide yleistetään perusteetta kaikkiin.'),
  Q('"Keep the late bus. Otherwise, evening students cannot get home." Which assumption connects the argument to its conclusion?', ['They lack transport home.', 'They finish before midday.', 'They travel free of charge.', 'They prefer shorter lessons.'], 3, 'Perustelu edellyttää, ettei opiskelijoilla ole muuta tapaa päästä kotiin.'),
  Q('Which statement challenges the relevance of evidence rather than its accuracy?', ['Those figures concern adults, not pupils.', 'Those figures contain a calculation error.', 'Those figures were copied incorrectly.', 'Those figures underestimate the total.'], 3, 'Aikuisten tiedot voivat olla oikein, vaikka ne eivät vastaisi oppilaita koskevaan kysymykseen.'),
  Q('"The hall is worth saving if only for its acoustics." How strong a reason are the acoustics for the speaker?', ['sufficient on their own', 'irrelevant to the decision', 'weaker than every other reason', 'a reason to demolish the hall'], 1, 'If only for ilmaisee, että jo mainittu yksittäinen syy riittää.')
]);
M('ENA4', 3, [
  Q('Which sentence offers help?', ['Shall I carry that?', 'Must I carry that?', 'Could you carry that?', 'Did you carry that?'], 1, 'Shall I on tavallinen tapa tarjoutua tekemään jotakin.'),
  Q('Applicants must ___ able to work outdoors.', ['be', 'being', 'to be', 'have being'], 2, 'Modaaliverbiä must seuraa verbin perusmuoto ilman to-sanaa.'),
  Q('Which phrase expresses a past obligation in "Yesterday we ___ show our passes at the gate"?', ['had to', 'might', 'would like to', 'will have to'], 2, 'Menneen ajan pakko ilmaistaan rakenteella had to.'),
  Q('"The camera may well have failed." What is the speaker suggesting?', ['It is quite possible that it failed.', 'Failure was strictly forbidden.', 'Failure has been ruled out.', 'Failure was a requirement.'], 3, 'May well have viittaa varteenotettavaan mahdollisuuteen menneisyydessä.'),
  Q('"The door wouldn\'t open, however hard I pushed." What does "wouldn\'t" convey?', ['persistent failure', 'a future intention', 'a polite suggestion', 'a legal restriction'], 3, 'Wouldn\'t kuvaa tässä sitä, ettei ovi yrityksistä huolimatta auennut.'),
  Q('Which notice grants permission without imposing a duty?', ['Guests may use the lift.', 'Guests must use the lift.', 'Guests shall use the lift.', 'Guests have to use the lift.'], 2, 'May antaa luvan, kun muut vaihtoehdot velvoittavat.')
]);
M('ENA4', 4, [
  Q('"The panel praised Mia." Which passive version keeps Mia in the same role?', ['Mia was praised by the panel.', 'Mia praised the entire panel.', 'The panel was praised by Mia.', 'Mia was praising the panel.'], 1, 'Aktiivilauseen objekti Mia siirtyy passiivissa subjektiksi.'),
  Q('The delegates were ___ a second chance to vote.', ['given', 'gave', 'giving them', 'give'], 2, 'Give-verbin passiivissa vastaanottaja voi olla subjektina, ja partisiippi on given.'),
  Q('Nobody likes ___ in public by a stranger. Choose the passive -ing form of "correct".', ['being corrected', 'correcting', 'having corrected', 'to be corrected'], 2, 'Passiivin ing-muoto muodostetaan sanasta being ja pääverbin kolmannesta muodosta.'),
  Q('The missing documents are believed ___ during last year\'s move.', ['to have been lost', 'to have been losing', 'to be losing', 'to have lost them'], 3, 'Menneeseen tapahtumaan viittaava passiivinen perfekti-infinitiivi on to have been lost.'),
  Q('"The chair made us vote again." Complete the passive version. "We were made ___ again."', ['to vote', 'vote', 'voting', 'to voting'], 3, 'Make-verbin passiivissa käytetään to-infinitiiviä, vaikka aktiivissa to jää pois.'),
  Q('"Someone has tampered with the seal." Which passive version retains the preposition and tense?', ['The seal has been tampered with.', 'The seal had been tampered with.', 'The seal has been tampered.', 'The seal is being tampered with.'], 3, 'Tamper with säilyttää preposition passiivissa, ja perfekti vaatii has been -rakenteen.')
]);
M('ENA4', 5, [
  Q('What do voters put in a ballot box in a paper election?', ['ballot papers', 'campaign posters', 'identity cards', 'party manifestos'], 1, 'Ballot paper on äänestyslippu.'),
  Q('A candidate is running for office. What is the candidate trying to do?', ['get elected', 'hire campaign staff', 'rent office space', 'organise a protest'], 2, 'Run for office tarkoittaa pyrkimistä vaaleilla täytettävään tehtävään.'),
  Q('Which term describes a proposed change to a bill?', ['an amendment', 'a constituency', 'a polling station', 'a campaign pledge'], 2, 'Amendment on muutosehdotus, kun käsitellään lakiesitystä.'),
  Q('"Councillors must be held accountable for their decisions." What is expected of them?', ['to justify their decisions', 'to delegate all their duties', 'to keep their reasoning secret', 'to agree on every proposal'], 3, 'Hold accountable tarkoittaa asettamista vastuuseen.'),
  Q('"A cross-party group backed the proposal." What can be inferred about its supporters?', ['They came from different parties.', 'They belonged to the cabinet alone.', 'They had all changed their party.', 'They represented every single party.'], 3, 'Cross-party ylittää puoluerajat, mutta kaikkien puolueiden ei tarvitse olla mukana.'),
  Q('Which expression means the right to vote?', ['suffrage', 'sovereignty', 'citizenship', 'representation'], 2, 'Suffrage tarkoittaa äänioikeutta.')
]);
M('ENA4', 6, [
  Q('"Delivery included. Assembly extra." What costs more?', ['putting it together', 'bringing it to your door', 'placing the initial order', 'choosing home delivery'], 1, 'Assembly tarkoittaa kokoamista, josta veloitetaan erikseen.'),
  Q('"Save £12 when you spend £60 or more." Which basket just meets the minimum?', ['£60', '£59.99', '£48', '£72.50'], 2, 'Or more sisällyttää tasan 60 puntaa tarjoukseen, ja just viittaa alarajaan.'),
  Q('"Exclusively for first-time customers." Who qualifies?', ['a new buyer', 'a returning customer', 'a regular subscriber', 'a former customer'], 2, 'First-time customer ostaa yritykseltä ensimmäistä kertaa.'),
  Q('"The park is hardly a luxury in a district without gardens." How does the writer view the park?', ['as an essential public space', 'as an excessive expense', 'as a private privilege', 'as an unused facility'], 3, 'Hardly a luxury korostaa puiston tarpeellisuutta alueella, jossa ei ole puutarhoja.'),
  Q('"Prices from £29 per person, based on two sharing." What is left unspecified?', ['the price for one guest', 'the advertised starting rate', 'the number sharing at that rate', 'the currency used for the price'], 3, 'Esimerkkihinta edellyttää kahta majoittujaa, joten yksin matkustavan hintaa ei kerrota.'),
  Q('"The plan is ambitious, perhaps overly so." What reservation does "so" refer to?', ['excessive ambition', 'lack of public interest', 'insufficient detail', 'unexpectedly low costs'], 3, 'So viittaa edeltävään adjektiiviin ambitious. Kirjoittaja epäilee suunnitelmaa liiankin kunnianhimoiseksi.')
]);
M('ENA5', 1, [
  Q('Which instrument tells you how much time has elapsed in a race?', ['a stopwatch', 'a thermometer', 'a microscope', 'a measuring tape'], 1, 'Elapsed time on kulunut aika, jota mitataan sekuntikellolla.'),
  Q('"Participants were assigned to groups at random." How were groups formed?', ['by chance', 'by age group', 'by preference', 'by arrival time'], 2, 'At random tarkoittaa satunnaisesti.'),
  Q('The chart shows a steady decline. Which sequence fits?', ['90, 80, 70', '70, 80, 90', '90, 70, 80', '80, 80, 80'], 2, 'Steady decline merkitsee tasaista laskua.'),
  Q('"The survey relied solely on volunteers." Which limitation follows most directly?', ['possible self-selection bias', 'inconsistent measuring units', 'deliberate changes to answers', 'a complete lack of responses'], 3, 'Vapaaehtoiset voivat erota muista järjestelmällisesti, mikä voi vinouttaa otosta.'),
  Q('"The results are preliminary." What should a reader understand?', ['The findings may change.', 'They have been falsified.', 'They confirm all predictions.', 'They predate the experiment.'], 3, 'Preliminary tarkoittaa alustavaa, joten tulokset voivat vielä tarkentua.'),
  Q('A paper reports an outlier. Which value is it in this set of measurements?', ['97', '10.2', '10.1', '10.3'], 1, 'Outlier on muista havainnoista selvästi poikkeava arvo.')
]);
M('ENA5', 2, [
  Q('Which action makes a digital photo occupy less storage space by reducing its file size?', ['compression', 'duplication', 'encryption', 'renaming'], 1, 'Compression tarkoittaa tiedoston pakkaamista pienempään tilaan.'),
  Q('Which term describes the instruction a user gives a generative AI tool?', ['prompt', 'output', 'processor', 'prediction'], 2, 'Prompt on tekoälylle annettu kehote.'),
  Q('"The app works offline." What can a user do?', ['use it without internet access', 'run it without a power supply', 'install it on every device', 'use all features free of charge'], 2, 'Offline tarkoittaa toimintaa ilman verkkoyhteyttä.'),
  Q('"A filter flagged a genuine message as spam." If spam is the target, what is this error called?', ['a false positive', 'a false negative', 'a true positive', 'a correct rejection'], 3, 'Väärä positiivinen havainto syntyy, kun suodatin luulee tavallista viestiä roskapostiksi.'),
  Q('"The new reader is backwards compatible." What can it do?', ['read files made for earlier versions', 'restore files deleted by users', 'predict future file standards', 'reverse the order of the pages'], 3, 'Backwards compatible tarkoittaa yhteensopivuutta aiempien versioiden kanssa.'),
  Q('What does text-to-speech software produce from written words?', ['spoken audio', 'printed captions', 'typed transcripts', 'handwritten notes'], 2, 'Text-to-speech muuntaa kirjoituksen puheeksi.')
]);
M('ENA5', 3, [
  Q('We will restart the device as soon as the light ___ green.', ['turns', 'turned', 'turn', 'would turn'], 1, 'Tulevaan viittaavassa ajan sivulauseessa käytetään tässä preesensiä.'),
  Q('"The probe is due to land on Friday." What does "due to" indicate?', ['an expected time', 'a cause of damage', 'an overdue payment', 'a past achievement'], 2, 'Be due to do something ilmaisee odotettua tai aikataulun mukaista tapahtumaa.'),
  Q('Which question asks about an existing future plan using the future continuous?', ['Will you be using the lab?', 'Have you been using the lab?', 'Will you have used the lab?', 'Are you using the lab now?'], 2, 'Futuurin kestomuoto rakentuu sanoista will be ja verbin ing-muodosta.'),
  Q('I don\'t know when the trial ___, but I\'ll call you when it ends. Which form correctly uses will in the indirect question?', ['will end', 'will ends', 'will ending', 'will to end'], 3, 'Epäsuora kysymys sallii will-futuurin, kun taas lopun aikaa ilmaisevassa sivulauseessa on preesens.'),
  Q('By noon tomorrow the antenna ___ signals for exactly 48 hours. Choose the future perfect continuous.', ['will have been receiving', 'will be receiving', 'has been receiving', 'would have been receiving'], 3, 'Kestofutuuriin liittyvä perfekti ilmaisee tulevaan hetkeen mennessä kertynyttä kestoa.'),
  Q('"The launch is unlikely to go ahead." Which forecast preserves the probability?', ['It probably won\'t happen.', 'It definitely won\'t happen.', 'It will almost certainly happen.', 'It has already happened.'], 3, 'Unlikely ilmaisee epätodennäköisyyttä ilman täyttä varmuutta.')
]);
M('ENA5', 4, [
  Q('"If the screen freezes, restart the app." What is the main clause doing?', ['giving an instruction', 'describing a past event', 'expressing a regret', 'asking for permission'], 1, 'Käskymuoto restart antaa toimintaohjeen ehdon toteutuessa.'),
  Q('"Even if it rains, we\'ll play." How important is dry weather?', ['It isn\'t required.', 'It is the only condition.', 'It would prevent play.', 'It is guaranteed.'], 2, 'Even if tarkoittaa vaikka, joten sadekaan ei estä pelaamista.'),
  Q('Which phrase can replace "provided that" in "You may enter provided that you wear goggles"?', ['on condition that', 'despite the fact that', 'regardless of whether', 'for the reason that'], 2, 'Provided that ja on condition that asettavat ehdon.'),
  Q('Had the sensor failed, the alarm ___ silent. Choose the third conditional.', ['would have remained', 'would remain', 'will have remained', 'had remained'], 3, 'Had the sensor failed vastaa ehtoa if the sensor had failed. Seurauksessa käytetään rakennetta would have + partisiippi.'),
  Q('Were the grant to expire, what ___ to the project? Use the second conditional.', ['would happen', 'will happen', 'had happened', 'would have happened'], 3, 'Were the grant to expire vastaa kuviteltua ehtoa if the grant were to expire.'),
  Q('"But for your warning, I would have lost the data." What prevented the loss?', ['your warning', 'a sudden outage', 'my late arrival', 'a failed transfer'], 2, 'But for tarkoittaa tässä ilman jotakin.')
]);
M('ENA5', 5, [
  Q('The robot ___ cleans the floor has stopped.', ['that', 'whose', 'whom', 'where'], 1, 'That toimii esineeseen viittaavan relatiivilauseen subjektina.'),
  Q('The battery died, ___ meant we had to stop.', ['which', 'that', 'what', 'whose'], 2, 'Koko edeltävään lauseeseen viitataan pilkun jälkeen sanalla which.'),
  Q('Which relative pronoun can be omitted from its sentence?', ['that in "the file that I saved"', 'who in "the man who called"', 'which in "the key which fits"', 'whose in "the girl whose dog ran"'], 2, 'I saved -lauseessa that on objekti, joten sen voi jättää pois rajaavasta relatiivilauseesta.'),
  Q('The team tested six devices, two of ___ failed.', ['which', 'them', 'whose', 'what'], 3, 'Lukumäärää seuraava of which yhdistää lisätiedon edellä mainittuihin laitteisiin.'),
  Q('Choose the formal relative construction. "The assumptions on ___ the model rests are disputed."', ['which', 'that', 'what', 'where'], 3, 'Kun prepositio on ennen esineeseen tai asiaan viittaavaa relatiivipronominia, käytetään which-sanaa.'),
  Q('Which phrase is equivalent to "the samples collected in May"?', ['the samples that were collected in May', 'the samples that will be collected in May', 'the samples that collect dust in May', 'the samples that need collecting in May'], 3, 'Collected toimii lyhennetyn passiivisen relatiivilauseen partisiippina.')
]);
M('ENA5', 6, [
  Q('"Please switch off the projector." What should you do?', ['turn it off', 'move it aside', 'turn it around', 'plug it in'], 1, 'Switch off tarkoittaa virran katkaisemista.'),
  Q('"We came across an old map in the archive." How did we find it?', ['by chance', 'by appointment', 'by request', 'by design'], 2, 'Come across tarkoittaa törmäämistä johonkin sattumalta.'),
  Q('The school will phase out paper forms. How will it stop using them?', ['in gradual stages', 'immediately', 'temporarily', 'accidentally'], 2, 'Phase out tarkoittaa käytöstä poistamista vaiheittain.'),
  Q('"The evidence bears out her account." How does the evidence relate to it?', ['It supports it.', 'It contradicts it.', 'It replaces it entirely.', 'It makes it irrelevant.'], 3, 'Bear out tarkoittaa jonkin väitteen tai kertomuksen vahvistamista.'),
  Q('"Researchers have ruled out dust as the cause." What status does dust now have?', ['It has been excluded.', 'It is the leading suspect.', 'It remains unexamined.', 'It has been confirmed.'], 3, 'Rule out tarkoittaa mahdollisuuden sulkemista pois.'),
  Q('Replace "the form" with "it" in "Fill in the form."', ['Fill it in.', 'Fill in it.', 'Fill it into.', 'Fill into it.'], 1, 'Erottuvan fraasiverbin pronominiobjekti tulee verbin ja partikkelin väliin.')
]);
M('ENA5', 7, [
  Q('"Tap here to begin." Where would this instruction most naturally appear?', ['on a touchscreen', 'in a printed glossary', 'on a radio broadcast', 'in a spoken interview'], 1, 'Tap viittaa tässä kosketusnäytön napauttamiseen.'),
  Q('Which phrase belongs in a research paper\'s acknowledgements?', ['We thank the volunteers.', 'We reject the hypothesis.', 'We measured the distance.', 'We propose a new model.'], 2, 'Acknowledgements on kiitososio.'),
  Q('"The device weighs a mere 80 grams." Which word reveals the writer\'s judgement about the weight?', ['mere', 'weighs', 'device', 'grams'], 2, 'Mere korostaa, että kirjoittaja pitää painoa vähäisenä.'),
  Q('"The two sensors cost £10 and £14 respectively." What does "respectively" establish?', ['the order of the pairings', 'the reason for the difference', 'the accuracy of both prices', 'the average cost per sensor'], 3, 'Respectively yhdistää luetellut hinnat antureihin samassa järjestyksessä.'),
  Q('A paper calls a finding "consistent with our model". Which headline preserves the claim without strengthening it?', ['Results fit model', 'Results prove model correct', 'All rival models ruled out', 'Model predicts every result'], 3, 'Consistent with ilmaisee yhteensopivuutta ilman väitettä aukottomasta todisteesta.'),
  Q('"Battery life doubled under laboratory conditions." Which detail limits the scope of the claim?', ['the conditions during testing', 'the brand of the battery', 'the cost of the equipment', 'the number of technicians'], 2, 'Under laboratory conditions rajaa tuloksen laboratorio-oloihin.')
]);
M('ENA6', 1, [
  Q('Which document lists a student\'s completed courses and grades?', ['a transcript', 'a timetable', 'a prospectus', 'a reading list'], 1, 'Transcript tarkoittaa tässä opintosuoritusotetta.'),
  Q('A module is elective. What does this mean?', ['You can choose it.', 'You must repeat it.', 'It involves an election.', 'It takes place online.'], 2, 'Elective tarkoittaa valinnaista opintojaksoa.'),
  Q('A student defers entry for a year. What changes?', ['the date of entry', 'the degree subject', 'the admission criteria', 'the campus location'], 2, 'Defer entry tarkoittaa opintojen aloittamisen lykkäämistä.'),
  Q('"The placement gave me an insight into publishing." What did the student gain?', ['a clearer idea of how it works', 'a guaranteed position', 'a professional licence', 'a share of the profits'], 3, 'Gain an insight into tarkoittaa saada käsitys jostakin.'),
  Q('"Her career path was anything but linear." Which description fits?', ['She changed direction often.', 'She followed a straight path.', 'She advanced at a steady rate.', 'She stayed in one role throughout.'], 3, 'Anything but linear tarkoittaa kaikkea muuta kuin suoraviivaista.'),
  Q('A course is a prerequisite for advanced design. When must you complete it?', ['before advanced design', 'after the final design exam', 'during the graduation ceremony', 'whenever you prefer'], 2, 'Prerequisite on ennakkoedellytys.')
]);
M('ENA6', 2, [
  Q('An interviewer asks about your availability. What information do they want?', ['when you can work', 'where you went to school', 'why you chose the firm', 'how you heard about them'], 1, 'Availability tarkoittaa tässä sitä, milloin olet käytettävissä.'),
  Q('Which verb accurately describes being in charge of a team of five on a CV?', ['supervised', 'shadowed', 'accompanied', 'consulted'], 2, 'Supervise tarkoittaa työn johtamista tai valvomista.'),
  Q('"You have been invited to a panel interview." What should you expect?', ['several people interviewing you', 'a written aptitude test', 'a single recorded question', 'an informal office tour'], 2, 'Panel interview tarkoittaa haastattelua, jossa haastattelijoita on useita.'),
  Q('"Tell us about a time you showed initiative." Which detail most directly demonstrates initiative?', ['I spotted a gap and devised a fix.', 'I followed the instructions exactly.', 'I waited for a supervisor to decide.', 'I completed the training as required.'], 3, 'Oma-aloitteisuutta osoittaa ongelman havaitseminen ja ratkaisun kehittäminen itse.'),
  Q('An employer asks for a portfolio in addition to your CV. Which material meets that request?', ['samples of your work', 'a list of salary expectations', 'copies of identity documents', 'directions to your previous office'], 3, 'Portfolio esittelee osaamista työnäytteiden avulla.'),
  Q('Which phrase formally withdraws an application?', ['I wish to withdraw my candidacy.', 'I wish to confirm my attendance.', 'I would like to amend my details.', 'I would like to accept your offer.'], 3, 'Withdraw my candidacy tarkoittaa hakuprosessista vetäytymistä.')
]);
M('ENA6', 3, [
  Q('"I\'m sorry I interrupted." Which verb reports this most directly?', ['apologised', 'complained', 'predicted', 'recommended'], 1, 'Apologise tarkoittaa pyytää anteeksi.'),
  Q('"I\'ll carry your case for you." He offered ___ my case.', ['to carry', 'carrying', 'that carry', 'for carrying'], 2, 'Offer saa tässä jälkeensä to-infinitiivin.'),
  Q('"We met here yesterday." Reporting this a week later in another city, how do you shift "here yesterday"?', ['there the day before', 'here the following day', 'there the following week', 'here the same evening'], 2, 'Kerrontapaikan ja -ajan vaihtuessa here muuttuu muotoon there ja yesterday muotoon the day before.'),
  Q('"Why haven\'t the fees been paid?" She asked why ___ yet. Use full backshift.', ['the fees hadn\'t been paid', 'hadn\'t the fees been paid', 'the fees hadn\'t paid', 'the fees haven\'t been paid'], 3, 'Epäsuorassa kysymyksessä on suora sanajärjestys, ja passiivin perfekti siirtyy pluskvamperfektiin.'),
  Q('"Let\'s divide the work," said Jo. Which report preserves the inclusive suggestion?', ['Jo suggested we split the work.', 'Jo denied having split the work.', 'Jo ordered me to do all the work.', 'Jo admitted doing the work alone.'], 3, 'Let\'s ehdottaa yhteistä tekemistä, jonka voi raportoida rakenteella suggested we split.'),
  Q('"The printer is broken," I said to Kim. Which report correctly conveys my statement using "told"?', ['I told Kim the printer was broken.', 'I told to Kim the printer was broken.', 'I told that the printer was broken.', 'I told Kim was the printer broken.'], 2, 'Tell saa tässä vastaanottajan suoraksi objektiksi ilman prepositiota.')
]);
M('ENA6', 4, [
  Q('We plan ___ a tutor next term.', ['to hire', 'hiring', 'hire', 'to hiring'], 1, 'Plan saa tässä jälkeensä to-infinitiivin.'),
  Q('The delay prevented us from ___ on time.', ['arriving', 'arrive', 'to arrive', 'have arrived'], 2, 'From on prepositio, joten sitä seuraa verbin ing-muoto.'),
  Q('My supervisor encouraged me ___ for the award.', ['to apply', 'applying', 'apply', 'for applying'], 2, 'Rakenne on encourage someone to do something.'),
  Q('"I regret to announce that the course is cancelled." What is the speaker doing?', ['delivering bad news', 'recalling an earlier mistake', 'withdrawing a previous apology', 'denying a past announcement'], 3, 'Regret to announce johdattaa ikävään ilmoitukseen. Regret doing viittaisi aiemman teon katumiseen.'),
  Q('"Taking the post would mean relocating." What does "mean" express here?', ['a consequence', 'a deliberate intention', 'a dictionary definition', 'a personal preference'], 3, 'Mean doing tarkoittaa, että jokin asia edellyttää tai merkitsee jotakin. Mean to do tarkoittaa aikomista.'),
  Q('We objected to ___ extra for materials already included in the fee.', ['being charged', 'be charged', 'have charged', 'charge us'], 3, 'Object to sisältää preposition to, jota seuraa tässä passiivinen ing-muoto.')
]);
M('ENA6', 5, [
  Q('What does a payslip show?', ['earnings and deductions', 'dates of staff meetings', 'names of new employees', 'tasks for the next shift'], 1, 'Payslip on palkkalaskelma, josta näkyvät ansiot ja vähennykset.'),
  Q('"Can you cover my shift?" What is your colleague asking you to do?', ['do their scheduled hours for them', 'explain their absence', 'change their pay rate', 'report their hours'], 2, 'Cover someone\'s shift tarkoittaa toisen työvuoron tekemistä.'),
  Q('Who is self-employed?', ['a designer working for herself', 'an assistant employed by a bank', 'a manager on a factory payroll', 'a teacher employed by a town'], 2, 'Self-employed tarkoittaa omaan lukuunsa työskentelevää.'),
  Q('"Each nurse works alternate weekends." How often does each nurse work at weekends?', ['every other weekend', 'both days every weekend', 'one weekend per month', 'only on the fifth weekend'], 3, 'Alternate weekends tarkoittaa joka toista viikonloppua.'),
  Q('"During the handover, Ali briefed his successor." What did Ali do?', ['passed on key information', 'interviewed potential recruits', 'took over his successor\'s job', 'asked for a longer contract'], 3, 'Handover on tehtävien luovutus, ja brief tarkoittaa olennaisten tietojen antamista.'),
  Q('Which expression refers to wages before deductions?', ['gross pay', 'net income', 'take-home pay', 'expense allowance'], 1, 'Gross pay tarkoittaa bruttopalkkaa ennen vähennyksiä.')
]);
M('ENA6', 6, [
  Q('"Uniform supplied. Bring your own shoes." What must you provide?', ['footwear', 'a uniform jacket', 'a company badge', 'work trousers'], 1, 'Footwear tarkoittaa jalkineita, jotka on tuotava itse.'),
  Q('"Attendance at either workshop is compulsory." What is the minimum you must attend?', ['one workshop', 'both workshops', 'neither workshop', 'three workshops'], 2, 'Either antaa mahdollisuuden valita kahdesta, mutta osallistuminen on pakollista.'),
  Q('"Travel expenses reimbursed on presentation of receipts." What must you show to claim the money?', ['proof of payment', 'a proposed itinerary', 'a booking enquiry', 'proof of attendance'], 2, 'Receipts ovat kuitteja, jotka osoittavat kulujen maksamisen.'),
  Q('"Enrolment is capped at 24, with places allocated in order of registration." What determines priority?', ['how early you sign up', 'how high your grades are', 'how old you are on entry', 'how far you have to travel'], 3, 'In order of registration tarkoittaa ilmoittautumisjärjestystä.'),
  Q('"Applicants may substitute two years of relevant work for the diploma." Who satisfies this condition without a diploma?', ['a guide with two years in the field', 'a graduate with one month in the field', 'a clerk with three unrelated jobs', 'a trainee with one year in the field'], 3, 'Substitute X for Y tarkoittaa Y:n korvaamista X:llä. Työkokemuksen pitää liittyä alaan.'),
  Q('"Assessment consists of coursework alone." What counts towards the grade?', ['work done during the course', 'a separate final examination', 'an entrance interview only', 'the previous year\'s results'], 2, 'Coursework tarkoittaa kurssin aikana tehtäviä arvioitavia töitä, ja alone sulkee muut arviointitavat pois.')
]);
M('ENA6', 7, [
  Q('"FYI, the office has moved." What does FYI indicate?', ['information for you', 'a request for payment', 'an urgent instruction', 'a formal invitation'], 1, 'FYI on lyhenne sanoista for your information eli tiedoksi.'),
  Q('"Please acknowledge receipt of this message." What response is requested?', ['confirmation it arrived', 'a summary of its contents', 'permission to forward it', 'a detailed written review'], 2, 'Acknowledge receipt tarkoittaa vastaanottamisen vahvistamista.'),
  Q('"Could we move our meeting back from 10 to 11?" Which reply accepts the change explicitly?', ['Eleven works for me.', 'Ten is still my preference.', 'Could we make it twelve?', 'I\'ll check my diary later.'], 2, 'Works for me ilmaisee, että ehdotettu aika sopii.'),
  Q('A referee writes, "I can recommend Noor without reservation." How strong is the endorsement?', ['wholehearted', 'deliberately vague', 'strictly conditional', 'openly reluctant'], 3, 'Without reservation tarkoittaa varauksetta.'),
  Q('"Your proposal has been noted." What does this reply commit the sender to beyond acknowledging the proposal?', ['nothing further', 'immediate implementation', 'a favourable decision', 'a follow-up meeting'], 3, 'Has been noted ilmaisee asian kirjaamisen tai huomioimisen lupaamatta jatkotoimia.'),
  Q('Which revision removes blame while preserving the fact that a file is missing?', ['The file is missing.', 'You forgot the file again.', 'You clearly lost the file.', 'The file may be incomplete.'], 3, 'Neutraali toteamus kertoo puuttumisesta ottamatta kantaa siihen, kuka on vastuussa.')
]);

/* ---------- Ruotsi, keskipitkä (3. erä, pakolliset kurssit, Codex) ---------- */
M('RUB11', 1, [
  Q('Mitä pyydät lauseella ”Kan du ge ett exempel?”', ['Esimerkkiä', 'Käännöstä', 'Lisäaikaa', 'Puheenvuoroa'], 1, 'Ett exempel tarkoittaa esimerkkiä.'),
  Q('Täydennä ”Haluan kehittyä kuuntelemisessa”. Jag vill bli bättre ___ att lyssna.', ['på', 'för', 'hos', 'till'], 2, 'Taitoa kuvaavaan ilmaukseen bli bättre kuuluu prepositio på.'),
  Q('Mitä opettaja tarkoittaa? ”Läs stycket högt för din kompis.”', ['Lue kappale ääneen.', 'Käännä kappale suomeksi.', 'Kirjoita kappale muistiin.', 'Lue kappale hiljaa itseksesi.'], 2, 'Läsa högt on lukea ääneen.'),
  Q('Mitä oppilas jo osaa? ”Jag kan följa med i samtalet men vågar ännu inte delta.”', ['Seurata keskustelua', 'Johtaa keskustelua', 'Keskeyttää puhujan', 'Esitellä oman kantansa'], 3, 'Följa med tarkoittaa tässä mukana pysymistä. Oppilas ei vielä uskalla osallistua.'),
  Q('Mikä kuvaa edistymistä? ”Nu behöver jag slå upp allt färre ord.”', ['Tarkistan yhä harvempia sanoja.', 'Unohdan entistä useampia sanoja.', 'Kirjoitan kaikki sanat muistiin.', 'Tarkistan samat sanat joka kerta.'], 3, 'Slå upp tarkoittaa tiedon etsimistä esimerkiksi sanakirjasta ja allt färre yhä harvempia.'),
  Q('Mitä palautteessa kehutaan? ”Du gör dig förstådd även när du saknar det rätta ordet.”', ['Saat viestisi perille.', 'Äännät sanat virheettömästi.', 'Muistat kaikki taivutukset.', 'Löydät aina täsmällisen sanan.'], 3, 'Göra sig förstådd tarkoittaa itsensä tekemistä ymmärretyksi.'),
]);
M('RUB11', 2, [
  Q('Minkä kaupungin nimi on ruotsiksi Borgå?', ['Porvoon', 'Porin', 'Raaseporin', 'Pietarsaaren'], 1, 'Borgå on Porvoo ja Björneborg on Pori.'),
  Q('Mitä kielivalikossa tarkoittaa ”på finska”?', ['suomeksi', 'Suomessa', 'suomalainen', 'Suomesta'], 1, 'Kielen nimen edessä på kertoo, millä kielellä sisältö on saatavilla.'),
  Q('Mihin maakuntaan matkustat, jos määränpääsi on Nyland?', ['Uudellemaalle', 'Ahvenanmaalle', 'Pohjanmaalle', 'Varsinais-Suomeen'], 2, 'Nyland on Uudenmaan ruotsinkielinen nimi.'),
  Q('Mitä ilmoitus ”Vi betjänar även på svenska” lupaa?', ['Palvelua saa myös ruotsiksi.', 'Palvelua saa vain ruotsiksi.', 'Ruotsiksi palvellaan huomenna.', 'Ruotsin palvelu on suljettu.'], 2, 'Även merkitsee tässä myös, ja betjäna on palvella.'),
  Q('Mitä ”Jag är finländare men bor i Sverige” kertoo?', ['Olen suomalainen.', 'Olen ruotsalainen.', 'Puhun äidinkielenäni suomea.', 'Asun nykyään Suomessa.'], 3, 'Finländare tarkoittaa suomalaista äidinkielestä riippumatta. Asuinmaa on Ruotsi.'),
  Q('Mitä pohjoismaisesta leiristä kerrotaan? ”På lägret talade var och en sitt eget språk. Ingen behövde byta till engelska.”', ['Kukin käytti omaa kieltään.', 'Kaikki siirtyivät englantiin.', 'Jokaisen piti opetella uusi kieli.', 'Kaikkien piti käyttää ruotsia.'], 3, 'Var och en tarkoittaa jokaista erikseen ja sitt eget språk omaa kieltä.'),
]);
M('RUB11', 3, [
  Q('Täydennä lukumäärän jälkeen. Vi har tre ___ (en vecka) kvar.', ['veckor', 'veckan', 'veckorna', 'veckans'], 1, 'En vecka taipuu monikossa veckor.'),
  Q('Täydennä ”minun ikkunani” yksikössä. Jag öppnar ___.', ['mitt fönster', 'min fönster', 'mitt fönstret', 'mina fönstren'], 2, 'Ett fönster vaatii muodon mitt ja substantiivi jää epämääräiseen muotoon.'),
  Q('Täydennä ”kaikki kokoukset”. Alla ___ börjar klockan nio.', ['möten', 'möte', 'mötet', 'mötets'], 2, 'Vokaaliin päättyvä ett möte saa monikossa n-päätteen.'),
  Q('Täydennä määräinen monikko. Var är ___ (en nyckel)?', ['nycklarna', 'nycklar', 'nyckeln', 'nycklarnas'], 2, 'En nyckel taipuu monikossa nycklar ja määräisenä nycklarna.'),
  Q('Mikä vastaa ilmausta ”koulun pihan keskellä”?', ['mitt på skolans gård', 'mitt på skolans gården', 'mitt på skolan gård', 'mitt på skolans gårdar'], 3, 'Genetiivin skolans jälkeen gård on epämääräisessä muodossa. Gårdar olisi monikko.'),
  Q('Täydennä ”toinen vanhemmistani”. En av ___ hämtar mig.', ['mina föräldrar', 'mina föräldrarna', 'min förälder', 'min föräldern'], 3, 'En av viittaa yhteen useasta, joten tarvitaan monikko. Omistuspronominin jälkeen ei tule määräistä päätettä.'),
]);
M('RUB11', 4, [
  Q('Täydennä preesensissä. Vad ___ det att åka buss? (kosta)', ['kostar', 'kostade', 'kosta', 'kostat'], 1, 'Kosta-verbin preesens on kostar.'),
  Q('Täydennä eilistä kuvaava lause. Vi ___ inte hem före tio i går. (hinna)', ['hann', 'hinner', 'hunnit', 'hinna'], 2, 'Hinna tarkoittaa ehtiä ja sen imperfekti on hann.'),
  Q('Täydennä käsky. ___ dörren, tack! (stänga)', ['Stäng', 'Stänger', 'Stängde', 'Stängt'], 2, 'Stänga-verbin käskymuodosta jää pois infinitiivin a.'),
  Q('Täydennä ”Meillä on tapana tavata täällä”. Vi brukar ___ här.', ['träffas', 'träffades', 'träffats', 'träffar'], 3, 'Brukar saa peräänsä infinitiivin ilman att-sanaa. Träffas tarkoittaa tavata toisensa.'),
  Q('Valitse imperfektit. När väckarklockan ___, ___ jag genast upp. (ringa, stiga)', ['ringde – steg', 'ringde – stigit', 'ringt – stiger', 'ringer – stiga'], 3, 'Ringa taipuu ringde ja stiga taipuu steg. Stiga upp tarkoittaa nousta ylös.'),
  Q('Täydennä ”En saanut jäädä pidemmäksi aikaa”. Jag ___ inte ___ längre.', ['fick – stanna', 'fått – stanna', 'fick – stannade', 'får – stannat'], 3, 'Fick on få-verbin imperfekti. Lupaa ilmaisevan verbin jälkeen käytetään perusmuotoa.'),
]);
M('RUB12', 1, [
  Q('Kuka on ”min pappas syster”?', ['min faster', 'min moster', 'min farmor', 'min svärmor'], 1, 'Faster on isän sisko eli täti.'),
  Q('Mitä ”Vi turas om att laga middag” kertoo perheestä?', ['Teemme ruokaa vuorotellen.', 'Syömme päivällisen ulkona.', 'Laitamme ruoan aina yhdessä.', 'Teemme ruokaa vain vieraille.'], 2, 'Turas om tarkoittaa vuorottelua.'),
  Q('Täydennä ”Muistutan äitiäni ulkonäöltäni”. Jag är lik ___ mamma.', ['min', 'mitt', 'mina', 'din'], 2, 'En mamma saa omistuspronominin min. Vara lik tarkoittaa muistuttaa jotakuta.'),
  Q('Kuka on vanhin? ”Eva är yngre än Liv men äldre än Bo.”', ['Liv', 'Eva', 'Bo', 'Kaikki ovat samanikäisiä.'], 2, 'Liv on Evaa vanhempi ja Bo Evaa nuorempi.'),
  Q('Mitä ”Jag har en halvbror på pappas sida” kertoo?', ['Meillä on sama isä.', 'Meillä on sama äiti.', 'Isämme ovat veljeksiä.', 'Äitimme ovat sisaruksia.'], 3, 'Halvbror on velipuoli ja på pappas sida viittaa isän puoleen.'),
  Q('Mitä ”Det är oftast jag som passar min lillebror när våra föräldrar är borta” tarkoittaa?', ['Vahdin yleensä pikkuveljeäni.', 'Pikkuveljeni pitää minusta huolta.', 'Vanhempani vievät veljeni hoitoon.', 'Olen yleensä poissa veljeni kanssa.'], 3, 'Passa tarkoittaa tässä lapsen vahtimista. Painotettu jag kertoo, kuka hoitaa tehtävän.'),
]);
M('RUB12', 2, [
  Q('Mitä ystävä ehdottaa? ”Ska vi ta en promenad?”', ['Kävelyä', 'Uimaretkeä', 'Pyöräilyä', 'Juoksulenkkiä'], 1, 'Ta en promenad tarkoittaa käydä kävelyllä.'),
  Q('Mitä ”Jag hänger gärna med!” viestii retkeä suunniteltaessa?', ['Tulen mielelläni mukaan!', 'Jään mieluummin kotiin!', 'Tulen ehkä myöhemmin!', 'Lähden mielelläni yksin!'], 2, 'Hänga med tarkoittaa tässä lähteä mukaan.'),
  Q('Täydennä ”Odotan sinua hallin ulkopuolella”. Jag väntar ___ dig utanför hallen.', ['på', 'efter', 'till', 'hos'], 2, 'Vänta på någon tarkoittaa odottaa jotakuta.'),
  Q('Mitä ”Träningen är inställd i kväll” kertoo?', ['Harjoitukset on peruttu.', 'Harjoitukset alkavat aiemmin.', 'Harjoitukset siirtyvät ulos.', 'Harjoitukset kestävät pidempään.'], 2, 'Inställd merkitsee peruttua.'),
  Q('Mitä sovittiin? ”Vi skulle ses i kväll halv sju men sköt upp träffen en kvart.”', ['Klo 18.45', 'Klo 18.15', 'Klo 19.15', 'Klo 19.45'], 3, 'Halv sju on puoli seitsemän. Tapaamista lykättiin vartilla.'),
  Q('Mitä ystävä toivoo? ”Hör av dig så fort du vet om du hinner.”', ['Ilmoita heti kun tiedät.', 'Vastaa vasta tapaamisen jälkeen.', 'Soita vain jos et ehdi.', 'Tule paikalle ilmoittamatta.'], 3, 'Höra av sig on ottaa yhteyttä ja så fort merkitsee heti kun.'),
]);
M('RUB12', 3, [
  Q('Missä tavarat ovat? ”Lådorna står i källaren.”', ['Kellarissa', 'Ullakolla', 'Parvekkeella', 'Eteisessä'], 1, 'En källare on kellari.'),
  Q('Mitä kotityötä pyydetään? ”Kan du gå ut med soporna?”', ['Vie roskat.', 'Imuroi lattia.', 'Pese ikkunat.', 'Kastele kukat.'], 1, 'Gå ut med soporna tarkoittaa roskien viemistä ulos.'),
  Q('Täydennä ”Apteekki on kahden kahvilan välissä”. Apoteket ligger ___ två kaféer.', ['mellan', 'genom', 'utanför', 'bakom'], 2, 'Mellan ilmaisee sijaintia kahden kohteen välissä.'),
  Q('Mihin menet? ”Ta hissen en våning upp och gå till dörren längst bort.”', ['Kauimmaiselle ovelle', 'Ensimmäiselle ovelle', 'Hissin viereiselle ovelle', 'Alakerran ulko-ovelle'], 2, 'En våning upp tarkoittaa kerrosta ylemmäs ja längst bort kauimmaksi.'),
  Q('Missä avain on? ”Den ligger under mattan innanför ytterdörren.”', ['Sisäpuolella maton alla', 'Ulkopuolella maton alla', 'Sisäpuolella maton päällä', 'Ulkopuolella maton päällä'], 3, 'Innanför tarkoittaa sisäpuolella ja under alla.'),
  Q('Missä vaiheessa katu pitää ylittää? ”Du behöver inte korsa gatan förrän du har gått förbi torget.”', ['Ohita tori ennen ylitystä.', 'Ylitä katu ennen toria.', 'Käänny torille ylittämättä katua.', 'Ylitä katu keskellä toria.'], 3, 'Inte förrän tarkoittaa vasta kun. Gå förbi on kulkea ohi.'),
]);
M('RUB12', 4, [
  Q('Mitä ”Jag är törstig” ilmaisee?', ['Janoa', 'Nälkää', 'Huimausta', 'Väsymystä'], 1, 'Törstig tarkoittaa janoista.'),
  Q('Mitä ”Jag har svårt att somna” kuvaa?', ['Nukahtamisvaikeutta', 'Heräämistä liian aikaisin', 'Päiväunien venymistä', 'Unissakävelyä'], 2, 'Somna tarkoittaa nukahtaa ja ha svårt att ilmaisee vaikeutta.'),
  Q('Täydennä ”Tunnen oloni pirteäksi”. Jag känner mig ___.', ['pigg', 'piggt', 'pigga', 'trött'], 2, 'Yhteen henkilöön viittaava pigg on perusmuodossa.'),
  Q('Mitä ”Jag tar en paus för att orka läsa vidare” kertoo tauon tarkoituksesta?', ['Jaksaa jatkaa lukemista', 'Ehtiä palauttaa kirjat', 'Välttää kokeeseen lukeminen', 'Lopettaa opiskelu tältä päivältä'], 3, 'Orka tarkoittaa jaksaa ja läsa vidare tässä lukemisen jatkamista.'),
  Q('Mikä muuttui? ”Sedan jag började lägga mig tidigare vaknar jag sällan före väckarklockan.”', ['Herään harvoin ennen kelloa.', 'Herään aina ennen kellonsoittoa.', 'Menen entistä myöhemmin nukkumaan.', 'Enää en käytä herätyskelloa.'], 3, 'Sällan tarkoittaa harvoin. Lägga sig on mennä nukkumaan.'),
  Q('Mitä puhuja kaipaa? ”Jag vill helst bara att någon lyssnar utan att ge råd.”', ['Kuuntelua ilman neuvoja', 'Ohjeita tilanteen ratkaisuun', 'Mahdollisuutta neuvoa toista', 'Aikaa pohtia asiaa yksin'], 3, 'Helst ilmaisee mieluisinta vaihtoehtoa ja utan att ge råd tarkoittaa neuvoja antamatta.'),
]);
M('RUB12', 5, [
  Q('Mitä ”Jag har dålig täckning här” kertoo puhelun aikana?', ['Kenttä on heikko.', 'Akku on lopussa.', 'Puhelin on äänettömällä.', 'Soittaja on varattu.'], 1, 'Dålig täckning tarkoittaa puhelimesta puhuttaessa heikkoa kuuluvuutta.'),
  Q('Miten pyydät soittamaan takaisin?', ['Kan du ringa upp mig?', 'Kan jag ringa upp dig?', 'Kan du vänta på mig?', 'Kan jag lämna ett meddelande?'], 2, 'Ringa upp mig tarkoittaa soittaa minulle. Du on pyynnön tekijän puhuttelema henkilö.'),
  Q('Mitä vastaanottajan pitäisi tehdä? ”Bekräfta att du fått mejlet.”', ['Kuitata viesti saaduksi', 'Välittää viesti eteenpäin', 'Poistaa viesti lopullisesti', 'Korjata viestin kirjoitusvirheet'], 2, 'Bekräfta tarkoittaa vahvistaa ja fått kertoo viestin saamisesta.'),
  Q('Miten pyydät puheenvuoroa kesken keskustelun?', ['Får jag säga något?', 'Har du sagt något?', 'Ska vi avsluta här?', 'Vill du börja om igen?'], 2, 'Får jag on tapa pyytää lupaa ja säga något tarkoittaa sanoa jotakin.'),
  Q('Mitä ”Du råkade visst skicka det till fel person” vihjaa?', ['Viesti meni vahingossa väärälle ihmiselle.', 'Lähettäjä unohti liittää kuvan viestiin.', 'Vastaanottaja ei saanut viestiä ajoissa.', 'Viesti lähetettiin tarkoituksella kaikille.'], 3, 'Råka tehdä jotakin ilmaisee vahinkoa. Fel person on väärä henkilö.'),
  Q('Milloin pitää vastata? ”Du behöver bara svara om tiden inte passar.”', ['Jos aika ei sovi', 'Jos aika sopii hyvin', 'Aina ennen tapaamista', 'Vasta tapaamisen jälkeen'], 3, 'Bara om rajaa vastauspyynnön vain tilanteeseen, jossa aika ei sovi.'),
]);
M('RUB12', 6, [
  Q('Mikä sana rimmaa sanan ”mus” kanssa?', ['hus', 'mos', 'mat', 'höst'], 1, 'Mus ja hus päättyvät samaan pitkään u-äänteeseen ja s-äänteeseen.'),
  Q('Missä sanassa paino on viimeisellä tavulla?', ['banan (hedelmä)', 'äpple', 'päron', 'plommon'], 1, 'Hedelmää tarkoittavassa sanassa banan paino on jälkimmäisellä tavulla.'),
  Q('Mikä kirjainpari kuvaa yhtä äng-äännettä sanassa ”lång”?', ['ng', 'ån', 'lå', 'gn'], 2, 'Sanan lopun ng ääntyy yhtenä äng-äänteenä.'),
  Q('Mikä sana alkaa samalla konsonanttiäänteellä kuin ”jul”?', ['hjul', 'kul', 'gul', 'skjul'], 2, 'Hj ääntyy j:nä, joten jul ja hjul kuulostavat samalta.'),
  Q('Kummassakin sanassa ensimmäinen vokaali on pitkä. Mikä pari sopii?', ['glas ja vila', 'glass ja villa', 'glas ja villa', 'glass ja vila'], 3, 'Sanoissa glas ja vila painollinen vokaali on pitkä. Kaksoiskonsonantti lyhentää sitä sanoissa glass ja villa.'),
  Q('Kuulet sanan, jossa paino on toisella tavulla ja loppu kuulostaa samalta kuin sanassa ”bil”. Mikä sana sopii?', ['mobil', 'bilden', 'bilar', 'billig'], 3, 'Mobil ääntyy loppupainoisena ja päättyy pitkään i-äänteeseen sekä l-äänteeseen.'),
]);
M('RUB12', 7, [
  Q('Täydennä kysymys. ___ du med oss?', ['Följer', 'Du följer', 'Följa', 'Följde du'], 1, 'Kyllä–ei-kysymyksessä taipunut verbi tulee ennen subjektia du.'),
  Q('Täydennä ”Koulun jälkeen käyn usein uimassa”. Efter skolan ___ och simmar.', ['går jag ofta', 'jag går ofta', 'ofta jag går', 'går ofta jag'], 2, 'Ajanilmauksen jälkeen tulee taipunut verbi går, sitten pronominisubjekti jag ja usein-sana ofta.'),
  Q('Täydennä epäsuora kysymys. Vet du var ___?', ['bussen stannar', 'stannar bussen', 'bussen att stanna', 'att stannar bussen'], 2, 'Epäsuorassa kysymyksessä subjekti bussen edeltää verbiä stannar.'),
  Q('Täydennä ”Hän kysyy, kuka soitti”. Hon undrar ___.', ['vem som ringde', 'vem ringde', 'som vem ringde', 'vem att ringde'], 3, 'Kun kysymyssana on epäsuoran kysymyksen subjekti, sen jälkeen tulee som.'),
  Q('Täydennä ”Siksi en ole koskaan kokeillut”. Därför ___ provat.', ['har jag aldrig', 'jag har aldrig', 'aldrig jag har', 'har aldrig jag'], 3, 'Därför on ensimmäinen lauseenjäsen, joten har tulee heti sen jälkeen. Aldrig sijoittuu pronominisubjektin jälkeen.'),
  Q('Täydennä ”Vaikka hän ei yleensä myöhästy, myöhästyimme junasta”. Trots att hon ___ sen, ___ tåget.', ['sällan är – missade vi', 'är sällan – vi missade', 'sällan är – vi missade', 'är sällan – missade vi'], 3, 'Sivulauseessa sällan edeltää verbiä. Alun sivulauseen jälkeen päälause alkaa verbillä missade.'),
]);
M('RUB12', 8, [
  Q('Täydennä ”kylmä kylpy”. Ett ___ bad.', ['kallt', 'kall', 'kalla', 'kallare'], 1, 'Ett-sanan kanssa kall saa t-päätteen.'),
  Q('Täydennä ”minun kaunis takkini”. Min ___ jacka.', ['vackra', 'vacker', 'vackert', 'vackraste'], 2, 'Omistuspronominin jälkeen käytetään adjektiivin heikkoa muotoa vackra.'),
  Q('Täydennä perusasteessa. Mina händer är ___. (varm)', ['varma', 'varm', 'varmt', 'varmare'], 2, 'Händer on monikko, joten myös predikatiivina oleva adjektiivi on monikossa.'),
  Q('Täydennä ”yhtä kallis kuin”. Resan är lika ___ som förra året.', ['dyr', 'dyrt', 'dyrare', 'dyrast'], 3, 'Lika ja som vaativat perusasteen. En resa saa muodon dyr.'),
  Q('Täydennä ”kaikkein vanhin silta”. Det är den allra ___ bron.', ['äldsta', 'äldst', 'äldre', 'gamla'], 3, 'Gammal taipuu vertailussa äldre ja äldst. Määräisessä muodossa käytetään muotoa äldsta.'),
  Q('Täydennä perusasteessa. Ett ___ svar är bättre än två ___ svar. (enkel, osäker)', ['enkelt – osäkra', 'enkel – osäkert', 'enkla – osäker', 'enkelt – osäkert'], 3, 'Ett svar vaatii muodon enkelt ja kaksi vastausta monikkomuodon osäkra.'),
]);
M('RUB13', 1, [
  Q('Mitä suomenruotsin ”en semla” tavallisesti tarkoittaa leipähyllyllä?', ['Sämpylää', 'Laskiaispullaa', 'Korvapuustia', 'Voileipäkakkua'], 1, 'Suomenruotsissa semla tarkoittaa tavallisesti sämpylää. Ruotsissa sana viittaa usein laskiaispullaan.'),
  Q('Mihin sinut kutsutaan? ”Välkommen på talko i föreningshuset!”', ['Talkoisiin', 'Tanssiaisiin', 'Myyjäisiin', 'Vuosikokoukseen'], 2, 'Suomenruotsin talko tarkoittaa yhdessä tehtävää vapaaehtoista työtä.'),
  Q('Mitä suomenruotsalaisen koulun ”läsordning” kertoo oppilaalle?', ['Oppituntien ajat', 'Kirjojen lainausajat', 'Lukuloman tehtävät', 'Kirjaston aukioloajat'], 2, 'Läsordning tarkoittaa Suomessa lukujärjestystä.'),
  Q('Mitä vieras teki? ”På festen sjöng vi snapsvisor innan vi skålade.”', ['Lauloi ennen maljaa', 'Piti puheen aterian jälkeen', 'Nosti maljan ennen laulua', 'Tanssi laulun aikana'], 2, 'Snapsvisor ovat juomalauluja. Innan vi skålade tarkoittaa ennen kuin kohotimme maljan.'),
  Q('Mitä Lucian kulkueesta kerrotaan? ”Flickan med ljuskronan går främst i tåget.”', ['Tyttö kulkee joukon kärjessä.', 'Tyttö jää kulkueen viimeiseksi.', 'Tyttö odottaa kulkuetta torilla.', 'Tyttö kantaa kruunua käsissään.'], 3, 'Tåg tarkoittaa tässä kulkuetta ja främst etummaisena.'),
  Q('Mitä suomenruotsalaisen teatterin ilmoitus lupaa? ”Pjäsen spelas på svenska med textning till finska.”', ['Suomenkielisen tekstityksen', 'Suomenkielisen esityksen', 'Ruotsinkielisen tekstityksen', 'Kaksikielisen käsiohjelman'], 3, 'Näytelmä esitetään ruotsiksi. Textning till finska tarkoittaa tekstitystä suomeksi.'),
]);
M('RUB13', 2, [
  Q('Mistä maasta on kyse? ”Vi firar nationaldagen den sjuttonde maj i Oslo.”', ['Norge', 'Sverige', 'Danmark', 'Finland'], 1, 'Oslo on Norjassa, ja norjalaiset viettävät kansallispäiväänsä 17. toukokuuta.'),
  Q('Mitä ruotsalaisessa perheessä tarkoittaa ”lördagsgodis”?', ['Lauantaikarkkeja', 'Sunnuntaibrunssia', 'Lauantain päivällistä', 'Viikonlopun retkieväitä'], 1, 'Lördag on lauantai ja godis makeisia.'),
  Q('Mikä kuvaa tanskalaista smørrebrødiä? ”På rågbrödet ligger sill och lök.”', ['Ruisleipä, silliä ja sipulia', 'Vehnäleipä, lohta ja tilliä', 'Ruisleipä, juustoa ja kurkkua', 'Kauraleipä, katkarapuja ja munaa'], 2, 'Rågbröd on ruisleipää, sill silliä ja lök sipulia.'),
  Q('Mihin islantilainen opas vie ryhmän? ”Vi ska bada i en varm källa.”', ['Lämpimälle lähteelle', 'Lämmitettyyn uimahalliin', 'Merenrantasaunaan', 'Jäätikön reunalle'], 2, 'Källa tarkoittaa luonnossa lähdettä ja varm lämmintä.'),
  Q('Mikä kuuluu ruotsalaiseen juhlaan kuvauksen mukaan? ”På valborgsmässoafton samlas vi kring en stor brasa.”', ['Kokon ääreen kokoontuminen', 'Kynttilöiden laskeminen veteen', 'Seppeleiden sitominen yhdessä', 'Kuusen koristelu ulkona'], 3, 'Samlas kring tarkoittaa kokoontua jonkin ympärille. En stor brasa on suuri nuotio tai kokko.'),
  Q('Mitä norjalaisesta kansallispuvusta kerrotaan? ”Av dräkten kan man ibland se varifrån bäraren kommer.”', ['Puku voi kertoa kotiseudun.', 'Puvun väri kertoo aina iän.', 'Pukua saa käyttää vain kotona.', 'Puvun tekijä asuu aina lähellä.'], 3, 'Ibland tarkoittaa joskus ja bäraren puvun käyttäjää. Varifrån kysyy, mistä hän on kotoisin.'),
]);
M('RUB13', 3, [
  Q('Mitä soittolistalla oleva ”en duett” tarkoittaa?', ['Duettoa', 'Kuorolaulua', 'Sooloesitystä', 'Alkusoittoa'], 1, 'Duetossa on kaksi esittäjää.'),
  Q('Mitä ”Jag kan refrängen utantill” tarkoittaa?', ['Osaan kertosäkeen ulkoa.', 'Kirjoitin säkeistön itse.', 'En muista laulun nimeä.', 'Tunnistan vain alkusoiton.'], 2, 'Refrängen on kertosäe ja utantill ulkoa.'),
  Q('Mitä elokuvasta kerrotaan? ”Den bygger på en sann historia.”', ['Se perustuu tositarinaan.', 'Se kertoo tulevaisuudesta.', 'Se on kuvattu yhdessä päivässä.', 'Se on jatkoa aiemmalle elokuvalle.'], 2, 'Bygga på tarkoittaa perustua johonkin ja sann on tosi.'),
  Q('Mitä lukija arvostelee? ”Slutet var lätt att förutse.”', ['Lopun arvattavuutta', 'Alun hidasta etenemistä', 'Henkilöiden epäuskottavuutta', 'Kielen vaikeaselkoisuutta'], 3, 'Förutse tarkoittaa ennakoida. Lopun saattoi arvata helposti.'),
  Q('Mitä tapahtui? ”Först efter extranumret lämnade publiken salen.”', ['Yleisö lähti lisänumeron jälkeen.', 'Yleisö poistui ennen lisänumeroa.', 'Esiintyjät poistuivat kesken laulun.', 'Yleisö ei päässyt sisälle saliin.'], 3, 'Först efter merkitsee vasta jonkin jälkeen. Publiken on yleisö.'),
  Q('Mitä kirjailija teki? ”Jag strök ett helt kapitel för att få bättre fart på berättelsen.”', ['Poisti luvun vauhdittaakseen tarinaa', 'Lisäsi luvun selittääkseen tapahtumia', 'Vaihtoi päähenkilön kesken tarinan', 'Kirjoitti loppuluvun uudelleen'], 3, 'Stryka tarkoittaa tässä poistaa ja få bättre fart lisätä vauhtia.'),
]);
M('RUB13', 4, [
  Q('Mitä uutisvideon painike ”Dela” tekee?', ['Jakaa videon', 'Tallentaa videon', 'Pysäyttää videon', 'Mykistää videon'], 1, 'Dela tarkoittaa jakaa.'),
  Q('Mitä otsikko ”Tågen går igen” kertoo?', ['Junat kulkevat jälleen.', 'Junat jäävät asemalle.', 'Junat myöhästyvät lisää.', 'Junavuoroja vähennetään.'], 2, 'Igen tarkoittaa jälleen eli liikenne on jatkunut tauon jälkeen.'),
  Q('Mitä ”Bilden är tagen av en läsare” kertoo?', ['Lukija otti kuvan.', 'Toimittaja osti kuvan.', 'Lukija esiintyy kuvassa.', 'Kuva otettiin toimituksessa.'], 2, 'Ta en bild on ottaa kuva. Av en läsare kertoo kuvaajan.'),
  Q('Mitä ohjelmatieto ”Repris från i går” tarkoittaa?', ['Eilisen ohjelman uusintaa', 'Koostetta viikon uutisista', 'Huomisen ohjelman esittelyä', 'Eilen peruttua lähetystä'], 3, 'Repris tarkoittaa uusintaa ja från i går viittaa eiliseen.'),
  Q('Mitä otsikon ”Färre unga läser tidningen på papper” perusteella tiedetään?', ['Paperilehteä lukee harvempi nuori.', 'Nuoret lukevat harvemmin uutisia.', 'Paperilehdet ovat entistä ohuempia.', 'Nuoret tilaavat enemmän lehtiä.'], 3, 'Färre unga viittaa lukijoiden määrään. Lukemisen tiheyttä kuvaisi mer sällan.'),
  Q('Mitä toimitus teki? ”Vi angav fel ort i morse. Felet är nu rättat.”', ['Korjasi väärän paikannimen', 'Muutti jutun julkaisuajankohtaa', 'Poisti koko aamun uutisen', 'Vaihtoi jutun kirjoittajan'], 3, 'Ort on paikkakunta ja rättat tarkoittaa korjattua.'),
]);
M('RUB13', 5, [
  Q('Mitä hakutulosten ”Visa fler” tekee?', ['Näyttää lisää', 'Poistaa valinnan', 'Rajaa hakua', 'Vaihtaa kieltä'], 1, 'Visa on näyttää ja fler tarkoittaa useampia.'),
  Q('Mitä lähdemerkinnän ”Hämtad 4 maj” päivä kertoo?', ['Milloin tieto haettiin', 'Milloin teksti julkaistiin', 'Milloin tutkimus aloitettiin', 'Milloin sivu poistettiin'], 2, 'Hämtad ilmaisee ajankohdan, jolloin lähteen tiedot haettiin.'),
  Q('Mitä ”I samarbete med ett företag” paljastaa julkaisusta?', ['Mukana on yritys.', 'Tekijä on viranomainen.', 'Julkaisu on nimetön.', 'Teksti on lukijan kirje.'], 2, 'I samarbete med tarkoittaa yhteistyössä jonkun kanssa.'),
  Q('Mitä kuvasta tiedetään? ”Bilden är äkta men tagen flera år före händelsen.”', ['Kuva on tapahtumaa vanhempi.', 'Kuvaa on muokattu jälkikäteen.', 'Kuva on otettu tapahtumapäivänä.', 'Kuvan alkuperä on täysin tuntematon.'], 2, 'Äkta tarkoittaa aitoa. Flera år före kertoo, että kuva on otettu vuosia aiemmin.'),
  Q('Mikä rajaus on tärkeä? ”Bara de som redan var medlemmar fick svara på enkäten.”', ['Vain jäsenet saivat vastata.', 'Kaikki jäsenet vastasivat kyselyyn.', 'Vain uudet jäsenet osallistuivat.', 'Jäsenet eivät saaneet osallistua.'], 3, 'Bara rajaa vastausoikeuden jo jäseninä olleisiin. Fick svara kertoo luvasta.'),
  Q('Miksi kaksi juttua ei tässä vahvista tietoa toisistaan riippumatta? ”Båda hänvisar till samma pressmeddelande.”', ['Niillä on yhteinen lähde.', 'Ne julkaistiin samana päivänä.', 'Ne on kirjoitettu eri kielillä.', 'Niissä ei mainita mitään lähdettä.'], 3, 'Hänvisa till on viitata johonkin. Molemmat viittaavat samaan lehdistötiedotteeseen.'),
]);
M('RUB13', 6, [
  Q('Täydennä perfekti. Vi har ___ matchen. (vinna)', ['vunnit', 'vinner', 'vann', 'vinna'], 1, 'Vinna-verbin supiini on vunnit.'),
  Q('Täydennä s-passiivi preesensissä. Breven ___ varje morgon. (dela ut)', ['delas ut', 'delar ut', 'delades ut', 'delats ut'], 2, 'Jakaa on dela ut, jonka passiivin preesens on delas ut.'),
  Q('Täydennä pluskvamperfekti. Hon ___ nyckeln innan hon gick hemifrån. (tappa)', ['hade tappat', 'har tappat', 'hade tappade', 'skulle tappa'], 2, 'Pluskvamperfekti muodostuu hade-apuverbistä ja supiinista tappat.'),
  Q('Täydennä passiivin perfekti. Flera scener har ___ i Åbo. (spela in)', ['spelats in', 'spelat in', 'spelades in', 'spelas in'], 3, 'Har vaatii supiinin ja passiivi s-päätteen. Partikkeli in tulee verbin jälkeen.'),
  Q('Täydennä ”Kun saavuin, kaikki paikat oli jo varattu”. När jag kom ___ alla platser redan ___.', ['hade – bokats', 'har – bokats', 'hade – bokat', 'var – bokades'], 3, 'Varaaminen tapahtui ennen saapumista, joten tarvitaan passiivin pluskvamperfekti hade bokats.'),
  Q('Miten ”Någon översatte dikten till finska” ilmaistaan s-passiivissa aikamuoto säilyttäen?', ['Dikten översattes till finska.', 'Dikten översätts till finska.', 'Dikten har översatts till finska.', 'Dikten hade översatts till finska.'], 3, 'Översatte on imperfekti ja sen passiivimuoto on översattes.'),
]);
M('RUB14', 1, [
  Q('Mitä retkikartan ”en stig” tarkoittaa?', ['Polkua', 'Niittyä', 'Kalliota', 'Puroa'], 1, 'En stig on polku.'),
  Q('Mitä ”Snön smälter” kertoo lumesta?', ['Se sulaa.', 'Se jäätyy.', 'Sitä sataa.', 'Se kasaantuu.'], 1, 'Smälta on sulaa.'),
  Q('Täydennä ”Suojelemme luontoa”. Vi ___ naturen.', ['skyddar', 'skyndar', 'skickar', 'skjuter'], 2, 'Skydda tarkoittaa suojella. Skynda puolestaan liittyy kiirehtimiseen.'),
  Q('Mitä ohje ”Lämna inga spår efter dig” pyytää?', ['Älä jätä jälkiä.', 'Pysy muiden perässä.', 'Seuraa eläinten jälkiä.', 'Merkitse reittisi puihin.'], 2, 'Inga spår tarkoittaa, ettei jälkiä saa jäädä.'),
  Q('Mitä uutinen kertoo? ”Trots regnet är vattennivån fortfarande lägre än i fjol.”', ['Vesi on alempana kuin viime vuonna.', 'Vesi on noussut viime vuoden tasolle.', 'Vedenpinta on sateen takia ennätyskorkea.', 'Sadetta on tullut vähemmän kuin viime vuonna.'], 3, 'Trots merkitsee huolimatta ja fortfarande yhä. Vertailu koskee vedenpintaa.'),
  Q('Mitä havaittiin? ”Ju längre norrut vi kom, desto glesare blev skogen.”', ['Metsä harveni pohjoista kohti.', 'Metsä tiheni pohjoista kohti.', 'Puut kasvoivat etelässä hitaammin.', 'Puut lyhenivät rannikkoa kohti.'], 3, 'Ju … desto vastaa rakennetta mitä … sitä. Glesare tarkoittaa harvempaa.'),
]);
M('RUB14', 2, [
  Q('Missä olet, jos seisot ”på torget”?', ['Torilla', 'Satamassa', 'Asemalla', 'Maantiellä'], 1, 'Ett torg on tori.'),
  Q('Mitä ”en gård med kor och får” kuvaa?', ['Maatilaa', 'Kauppahallia', 'Linja-autoasemaa', 'Kerrostalopihaa'], 2, 'Kor on lehmiä ja får lampaita, joten gård tarkoittaa tässä maatilaa.'),
  Q('Mitä ”Bussen går en gång i timmen” kertoo?', ['Bussi kulkee tunnin välein.', 'Bussimatka kestää tunnin.', 'Bussi lähtee tunnin päästä.', 'Bussi pysähtyy tunniksi.'], 2, 'En gång i timmen tarkoittaa kerran tunnissa.'),
  Q('Täydennä ”Kylään vievä tie on kapea”. Vägen ___ byn är smal.', ['till', 'från', 'genom', 'längs'], 2, 'Till ilmaisee määränpään. Från tarkoittaisi kylästä pois.'),
  Q('Miten palvelu muuttui? ”Förr måste vi åka till stan, men numera kommer bokbussen hit.”', ['Kirjastoauto käy nyt täällä.', 'Kirjastoauto kulki täällä ennen.', 'Kaupungin kirjasto lopetettiin.', 'Nyt kirjoja saa vain kaupungista.'], 3, 'Förr viittaa entiseen tilanteeseen ja numera nykyiseen. Bokbuss on kirjastoauto.'),
  Q('Mikä selittää valinnan? ”Vi flyttade närmare centrum för att slippa byta buss två gånger.”', ['Haluttiin välttää vaihtoja.', 'Haluttiin matkustaa kahdella bussilla.', 'Haluttiin muuttaa kauemmas keskustasta.', 'Haluttiin päästä eroon autosta.'], 3, 'För att slippa ilmaisee halua välttää jotakin ja byta buss on vaihtaa bussia.'),
]);
M('RUB14', 3, [
  Q('Mitä ”ett hemspråk” tarkoittaa?', ['Kotikieltä', 'Virkakieltä', 'Vierasta kieltä', 'Viittomakieltä'], 1, 'Hemspråk on kotona käytettävä kieli.'),
  Q('Mitä ”Jag känner mig hemma här” ilmaisee?', ['Tunnen oloni kotoisaksi.', 'Kaipaan takaisin kotimaahani.', 'Olen muuttamassa pois täältä.', 'Tunnen jokaisen naapurini.'], 2, 'Känna sig hemma kuvaa kotoisaa oloa myös uudessa ympäristössä.'),
  Q('Miten kysyt, miten nimi lausutaan?', ['Hur uttalar du ditt namn?', 'Hur skriver du ditt namn?', 'Vem gav dig ditt namn?', 'Vad betyder ditt namn?'], 2, 'Uttala tarkoittaa lausua ja hur kysyy tapaa.'),
  Q('Mitä koulun ilmoitus ”Alla är välkomna oavsett bakgrund” kertoo?', ['Tausta ei rajoita osallistumista.', 'Osallistujilta kysytään kotimaata.', 'Tilaisuus on vain uusille oppilaille.', 'Osallistuminen vaatii kielikokeen.'], 2, 'Oavsett bakgrund tarkoittaa taustasta riippumatta.'),
  Q('Mitä puhuja tekee? ”Jag växlar mellan språken beroende på vem jag talar med.”', ['Vaihdan kieltä keskustelukumppanin mukaan.', 'Puhun kaikille aina samalla kielellä.', 'Opetan keskustelukumppanilleni uutta kieltä.', 'Pyydän muita kääntämään sanani puolestani.'], 3, 'Växla mellan on vaihdella ja beroende på tarkoittaa jostakin riippuen.'),
  Q('Mitä ”Det som är självklart för mig kan vara ovant för dig” korostaa?', ['Tuttu asia voi olla toiselle vieras.', 'Kaikki oppivat samat tavat lapsina.', 'Uusia tapoja on mahdotonta omaksua.', 'Omat tavat pitäisi opettaa muille.'], 3, 'Självklart on itsestään selvää ja ovant tässä vierasta tai outoa.'),
]);
M('RUB14', 4, [
  Q('Mikä on ”ett beslut”?', ['Päätös', 'Ehdotus', 'Keskustelu', 'Kokous'], 1, 'Ett beslut on päätös ja fatta beslut tarkoittaa tehdä päätös.'),
  Q('Mitä nuoret tekevät? ”Vi samlar in namn för en ny skatepark.”', ['Keräävät allekirjoituksia', 'Keksivät puistolle nimeä', 'Hankkivat uusia rullalautoja', 'Keräävät pääsymaksuja'], 2, 'Samla in namn tarkoittaa tässä nimien keräämistä hankkeen tueksi.'),
  Q('Mitä ”Det är frivilligt att delta” kertoo?', ['Osallistuminen on vapaaehtoista.', 'Osallistuminen on maksutonta.', 'Osallistuminen on pakollista.', 'Osallistuminen on kiellettyä.'], 2, 'Frivillig tarkoittaa vapaaehtoista. Maksuton olisi gratis.'),
  Q('Mitä ”Förslaget fick stöd av en majoritet” kertoo?', ['Enemmistö kannatti ehdotusta.', 'Vähemmistö teki vastaehdotuksen.', 'Kaikki vastustivat ehdotusta.', 'Ehdotus jätettiin käsittelemättä.'], 3, 'Få stöd av tarkoittaa saada tukea ja en majoritet on enemmistö.'),
  Q('Mitä kokouksessa tapahtui? ”I stället för att avslå förslaget bad vi om mer tid.”', ['Pyydettiin lisäaikaa.', 'Ehdotus hylättiin heti.', 'Ehdotus hyväksyttiin suoraan.', 'Päätettiin lopettaa kokoukset.'], 3, 'I stället för att tarkoittaa sen sijaan että. Avslå olisi hylätä.'),
  Q('Mitä tuloksesta tiedetään? ”Knappt hälften av de tillfrågade ville sänka åldersgränsen.”', ['Vajaa puolet halusi laskea ikärajaa.', 'Runsas puolet halusi laskea ikärajaa.', 'Vajaa puolet halusi nostaa ikärajaa.', 'Tasan puolet halusi säilyttää ikärajan.'], 3, 'Knappt hälften on hieman alle puolet ja sänka tarkoittaa alentaa.'),
]);
M('RUB14', 5, [
  Q('Mikä sana ilmaisee, että kirjoittaja pitää asiaa mahdollisena muttei varmana?', ['möjligen', 'säkert', 'absolut', 'definitivt'], 1, 'Möjligen tarkoittaa mahdollisesti.'),
  Q('Täydennä ehdotus. Mitt ___ är att vi öppnar biblioteket tidigare.', ['förslag', 'undantag', 'misstag', 'avstånd'], 2, 'Mitt förslag är att tarkoittaa ehdotan, että.'),
  Q('Mikä ilmaus esittelee seurauksen? ”___ blir att färre deltar.”', ['Följden', 'Orsaken', 'Frågan', 'Åsikten'], 2, 'Följden on seuraus, kun taas orsaken on syy.'),
  Q('Mikä lause vetoaa lukijaan suoraan?', ['Tänk på dem som bor långt borta!', 'Många bor långt från skolan.', 'Jag bor själv långt från skolan.', 'Avståndet till skolan varierar.'], 3, 'Käskymuoto tänk puhuttelee lukijaa ja pyytää häntä huomioimaan muut.'),
  Q('Täydennä tarkoitusta ilmaiseva rakenne. Vi behöver fler kvällsbussar ___ alla ska kunna ta sig hem.', ['för att', 'trots att', 'eftersom', 'så länge'], 3, 'För att ilmaisee tässä tavoitteen, jotta kaikki pääsisivät kotiin.'),
  Q('Mikä säilyttää kirjoittajan varovaisen sävyn? ”Det är möjligt att åtgärden hjälper.”', ['Åtgärden kan hjälpa.', 'Åtgärden hjälper säkert.', 'Åtgärden måste hjälpa.', 'Åtgärden hjälper aldrig.'], 3, 'Kan ilmaisee tässä mahdollisuutta. Alkuperäinen väite jättää vaikutuksen avoimeksi.'),
]);
M('RUB14', 6, [
  Q('Täydennä ”teetä tai kahvia”. Vill du ha te ___ kaffe?', ['eller', 'utan', 'både', 'medan'], 1, 'Eller yhdistää vaihtoehdot.'),
  Q('Täydennä ”Hän uskaltaa kysyä”. Hon ___ fråga.', ['vågar', 'brukar', 'måste', 'hinner'], 2, 'Våga tarkoittaa uskaltaa ja saa jälkeensä infinitiivin.'),
  Q('Täydennä ”Joko lähdemme nyt tai jäämme tänne”. Antingen går vi nu ___ så stannar vi här.', ['eller', 'utan', 'både', 'också'], 2, 'Antingen … eller vastaa suomen rakennetta joko … tai.'),
  Q('Täydennä ”En halua teetä vaan vettä”. Jag vill inte ha te ___ vatten.', ['utan', 'fastän', 'innan', 'medan'], 2, 'Kielteisen väitteen korjaava vaan on ruotsiksi utan.'),
  Q('Täydennä ”Meidän olisi pitänyt kysyä ensin”. Vi ___ ha frågat först.', ['borde', 'brukar', 'vågar', 'hinner'], 3, 'Borde ha ja supiini ilmaisevat, mitä olisi pitänyt tehdä menneisyydessä.'),
  Q('Täydennä ”Emme lähde ennen kuin kaikki ovat valmiita”. Vi går inte ___ alla är klara.', ['förrän', 'trots att', 'så snart som', 'även om'], 3, 'Inte förrän ilmaisee, että lähtö tapahtuu aikaisintaan ehdon täytyttyä.'),
]);
M('RUB15', 1, [
  Q('Kuka työskentelee leipomossa ja leipoo leipää?', ['en bagare', 'en målare', 'en servitör', 'en försäljare'], 1, 'En bagare on leipuri.'),
  Q('Mikä ammatti sopii kuvaukseen? ”Jag kör buss i linjetrafik.”', ['bussförare', 'bilmekaniker', 'trafikplanerare', 'taxichaufför'], 1, 'En förare on kuljettaja, joten bussförare tarkoittaa linja-autonkuljettajaa.'),
  Q('Mitä ”en elektriker” tekee työssään?', ['Asentaa sähkölaitteita', 'Suunnittelee rakennuksia', 'Korjaa vesijohtoja', 'Maalaa ulkoseiniä'], 2, 'En elektriker on sähköasentaja.'),
  Q('Täydennä ”Hän kouluttautuu kokiksi”. Hon utbildar sig ___ kock.', ['till', 'från', 'med', 'hos'], 2, 'Utbilda sig till ilmaisee, mihin ammattiin kouluttaudutaan.'),
  Q('Mikä kuvaus sopii kääntäjälle? ”Jag är översättare.”', ['Jag arbetar med texter på olika språk.', 'Jag planerar resor till olika länder.', 'Jag säljer böcker i en bokhandel.', 'Jag lär barn att läsa i skolan.'], 3, 'En översättare kääntää kirjoitettuja tekstejä kielestä toiseen.'),
  Q('Mistä ammatista on kyse? ”Jag visar bostäder för köpare och hjälper ägarna att sälja dem.”', ['fastighetsmäklare', 'byggnadsarbetare', 'inredningsarkitekt', 'fastighetsskötare'], 3, 'Fastighetsmäklare on kiinteistönvälittäjä. Köpare on ostaja ja ägare omistaja.'),
]);
M('RUB15', 2, [
  Q('Mitä ”ett läsår” tarkoittaa?', ['Lukuvuotta', 'Lukukautta', 'Lukujärjestystä', 'Lukulomaa'], 1, 'Ett läsår on lukuvuosi, johon kuuluvat syys- ja kevätlukukausi.'),
  Q('Mitä ”Kursen är obligatorisk” tarkoittaa?', ['Kurssi on pakollinen.', 'Kurssi on valinnainen.', 'Kurssi on maksullinen.', 'Kurssi on täynnä.'], 2, 'Obligatorisk tarkoittaa pakollista.'),
  Q('Mitä ”Jag blev antagen till mitt förstahandsval” kertoo?', ['Pääsin ykköskohteeseeni.', 'Jäin ensimmäiselle varasijalle.', 'Hain ensimmäistä kertaa kouluun.', 'Peruin ensimmäisen hakutoiveeni.'], 2, 'Bli antagen on tulla hyväksytyksi ja förstahandsval ensisijainen valinta.'),
  Q('Mitä ohje ”Lämna in uppsatsen senast på fredag” edellyttää?', ['Palauta kirjoitelma viimeistään perjantaina.', 'Aloita kirjoitelma aikaisintaan perjantaina.', 'Palauta kirjoitelma vasta perjantain jälkeen.', 'Esittele kirjoitelma luokalle perjantaina.'], 3, 'Lämna in tarkoittaa palauttaa ja senast viimeistään.'),
  Q('Mitä ”Jag kom in på reservplats efter att en annan sökande tackat nej” tarkoittaa?', ['Pääsin varasijalta sisään.', 'Kieltäydyin tarjotusta paikasta.', 'Jäin odottamaan vapautuvaa paikkaa.', 'Menetin paikan toiselle hakijalle.'], 3, 'Kom in kertoo sisäänpääsystä. Toinen hakija kieltäytyi paikasta.'),
  Q('Miten opetus järjestetään? ”Med undantag för två närträffar sker all undervisning på distans.”', ['Kaksi tapaamista on paikan päällä.', 'Vain kaksi tuntia pidetään etänä.', 'Kaikki tapaamiset ovat verkossa.', 'Etäopetusta on kahden viikon ajan.'], 3, 'Med undantag för tarkoittaa lukuun ottamatta. Närträff on lähitapaaminen.'),
]);
M('RUB15', 3, [
  Q('Mitä hakemuksen ”bilagor” ovat?', ['Liitteitä', 'Suosituksia', 'Yhteystietoja', 'Allekirjoituksia'], 1, 'En bilaga on liite.'),
  Q('Mitä ”Bifoga en kopia av ditt betyg” pyytää?', ['Liitä todistusjäljennös.', 'Lähetä alkuperäinen todistus.', 'Nouda todistuksesi koululta.', 'Käännä todistus ruotsiksi.'], 2, 'Bifoga tarkoittaa liittää mukaan ja en kopia on jäljennös.'),
  Q('Miten kerrot voivasi tehdä iltavuoroja?', ['Jag kan jobba kvällar.', 'Jag kan bara jobba dagtid.', 'Jag vill slippa kvällspass.', 'Jag är upptagen varje kväll.'], 2, 'Jobba kvällar on tehdä iltatöitä ja kan ilmaisee mahdollisuutta.'),
  Q('Mitä ”Vi kallar ett urval av de sökande till intervju” kertoo?', ['Osa hakijoista kutsutaan.', 'Kaikki hakijat haastatellaan.', 'Hakijat valitsevat haastattelijan.', 'Haastattelut on jo pidetty.'], 2, 'Ett urval tarkoittaa valikoitua joukkoa.'),
  Q('Mitä ilmoituksen ”Tidigare erfarenhet är en fördel men inget krav” merkitsee?', ['Kokemuksesta on etua.', 'Kokemusta on oltava vuosi.', 'Kokemattomia suositaan haussa.', 'Kokemusta ei saa mainita.'], 3, 'En fördel on etu. Inget krav kertoo, ettei kokemus ole vaatimus.'),
  Q('Mitä hakija kysyy? ”Skulle det gå att flytta intervjun till en senare tid samma dag?”', ['Voisiko haastattelua myöhentää?', 'Voisiko haastattelua aikaistaa?', 'Voisiko haastattelun siirtää huomiselle?', 'Voisiko haastattelun pitää etänä?'], 3, 'En senare tid on myöhempi ajankohta ja samma dag rajaa sen samaan päivään.'),
]);
M('RUB15', 4, [
  Q('Mitä ”Sätt på dig namnskylten” pyytää tekemään?', ['Kiinnitä nimikylttisi.', 'Kirjoita nimesi listaan.', 'Vaihda työvaatteesi.', 'Palauta kulkukorttisi.'], 1, 'En namnskylt on nimikyltti ja sätt på dig kehottaa pukemaan tai kiinnittämään sen.'),
  Q('Mitä ”Vi byter pass på tisdag” tarkoittaa työvuorolistasta puhuttaessa?', ['Vaihdamme vuoroja.', 'Perumme tiistain vuorot.', 'Pidennämme työpäivää.', 'Aloitamme vuosiloman.'], 2, 'Byta pass tarkoittaa tässä vaihtaa työvuoroja.'),
  Q('Miten pyydät kollegaa näyttämään työvaiheen?', ['Kan du visa hur man gör?', 'Kan jag visa vad jag gör?', 'Vet du när vi ska sluta?', 'Får jag gå lite tidigare?'], 2, 'Visa hur man gör on näyttää, miten jokin tehdään.'),
  Q('Mitä ”Skriv upp hur många timmar du har jobbat” ohjeistaa?', ['Kirjaa työtuntien määrä.', 'Tarkista seuraava työvuoro.', 'Ilmoita toivomasi työajat.', 'Laske työmatkasi kesto.'], 2, 'Skriva upp tarkoittaa merkitä muistiin. Har jobbat viittaa jo tehtyyn työhön.'),
  Q('Mitä työtoveri lupaa? ”Jag tar hand om kassan tills du är tillbaka.”', ['Hoidan kassaa paluuseesi asti.', 'Suljen kassan heti kun lähdet.', 'Palaan kassalle vasta jälkeesi.', 'Pyydän sinua hoitamaan kassaa.'], 3, 'Tills tarkoittaa siihen asti kun ja tillbaka takaisin.'),
  Q('Kuka otti avausvuoron? ”Skulle inte du öppna i dag? Jo, men Kim tog mitt pass.”', ['Kim', 'Kysyjä', 'Vastaaja', 'Liike pysyy kiinni.'], 3, 'Jo vahvistaa alkuperäisen suunnitelman, mutta Kim otti vastaajan vuoron.'),
]);
M('RUB15', 5, [
  Q('Mitä maksukuitin ”summa” ilmaisee?', ['Yhteismäärän', 'Eräpäivän', 'Tilinumeron', 'Alennuskoodin'], 1, 'Summa on yhteenlaskettu määrä.'),
  Q('Mitä ”el ingår i hyran” kertoo?', ['Sähkö sisältyy vuokraan.', 'Sähkö laskutetaan erikseen.', 'Vuokra riippuu sähkönkulutuksesta.', 'Sähkö on kytketty pois.'], 2, 'Ingå i tarkoittaa sisältyä johonkin ja el on sähkö.'),
  Q('Mitä laskun ”förfallodag” tarkoittaa?', ['Eräpäivää', 'Ostopäivää', 'Lähetyspäivää', 'Paluupäivää'], 2, 'Förfallodag on päivä, jolloin lasku erääntyy.'),
  Q('Mitä ”Vi delar lika på kostnaderna” tarkoittaa?', ['Jaamme kulut tasan.', 'Maksamme vuorokuukausin.', 'Kumpikin maksaa omat kulunsa.', 'Jaamme kulut tulojen mukaan.'], 2, 'Dela lika tarkoittaa jakaa yhtä suuriin osiin.'),
  Q('Paljonko jää? ”Av mina 250 euro går en femtedel till mat och 40 euro till resor.”', ['160 euroa', '170 euroa', '200 euroa', '210 euroa'], 3, 'En femtedel on viidesosa eli 50 euroa. Kun vähennetään vielä 40 euroa, jää 160 euroa.'),
  Q('Mitä ”Jag har råd med soffan bara om jag köper den begagnad” ilmaisee?', ['Varani riittävät vain käytettyyn sohvaan.', 'Voin ostaa sohvan vain osamaksulla.', 'Minulla on varaa myös uuteen sohvaan.', 'Käytettykin sohva ylittää budjettini.'], 3, 'Ha råd med tarkoittaa, että on varaa johonkin. Bara om merkitsee vain jos.'),
]);
M('RUB15', 6, [
  Q('Täydennä ”Peseydyn”. Jag tvättar ___.', ['mig', 'min', 'mitt', 'sig'], 1, 'Jag-subjektin kanssa refleksiivipronomini on mig.'),
  Q('Täydennä ”Oletteko ilmoittautuneet kurssille?” Har ni anmält ___ till kursen?', ['er', 'oss', 'sig', 'era'], 2, 'Anmäla sig tarkoittaa ilmoittautua. Ni-subjektin kanssa käytetään muotoa er.'),
  Q('Täydennä ”Hän lähettää oman ansioluettelonsa”. Hon skickar ___ cv.', ['sitt', 'sin', 'sina', 'sig'], 2, 'Ett cv on ett-sana, joten subjektiin viittaava omistusmuoto on sitt.'),
  Q('Täydennä ”He ovat ylpeitä omista lapsistaan”. De är stolta ___ ___ barn.', ['över – sina', 'på – sina', 'över – sitt', 'för – sin'], 3, 'Vara stolt över on olla ylpeä jostakin. Monikolliseen sanaan barn viittaa tässä sina.'),
  Q('Täydennä ”Leo sanoo, että hänen oma siskonsa etsii töitä”. Leo säger att ___ syster söker jobb.', ['hans', 'sin', 'sitt', 'sina'], 3, 'Sisko on sivulauseen subjekti. Päälauseen Leoon viitataan siksi muodolla hans.'),
  Q('Täydennä ”Totuin heräämään aikaisin”. Jag vande ___ ___ att vakna tidigt.', ['mig – vid', 'sig – vid', 'mig – för', 'min – med'], 3, 'Vänja sig vid tarkoittaa tottua johonkin. Jag vaatii muodon mig.'),
]);

/* ---------- Terveystieto, psykologia, biologia (3. erä, pakolliset kurssit, Codex) ---------- */
M('BI1', 1, [
  Q('Mikä tieteenala tutkii eläinten käyttäytymistä?', ['Etologia', 'Fysiologia', 'Anatomia', 'Taksonomia'], 1, 'Etologi tutkii esimerkiksi lintujen soidinta.'),
  Q('Mikä kuvaa lehden laadullista ominaisuutta?', ['Reunan sahalaitaisuus', 'Lehtiruodin pituus', 'Lehtisuonten lukumäärä', 'Lehtilavan pinta-ala'], 2, 'Reunan muoto luokitellaan sanallisesti. Muut ominaisuudet ilmoitetaan lukuarvoina.'),
  Q('Miten arvioisit koko niityn kasvipeitettä, jos käytössä on kymmenen näyteruutua?', ['Arpoisin paikat koko niityltä', 'Sijoittaisin ruudut polun varteen', 'Valitsisin tasaisimmat kohdat', 'Kartoittaisin vain niityn keskiosan'], 2, 'Arvonta antaa myös hankalakulkuisille kohdille mahdollisuuden tulla mukaan.'),
  Q('Mikroskooppikuvan 2 cm:n mittajana vastaa 50 µm:ä. Kuinka pitkä on kuvassa 6 cm:n pituinen solu?', ['150 µm', '300 µm', '100 µm', '600 µm'], 2, 'Solu on kolmen mittajanan pituinen, joten sen pituus on 3 × 50 µm.'),
  Q('Lintulaskennassa havaittiin toukokuussa kaksinkertainen määrä laulavia koiraita huhtikuuhun verrattuna. Mikä vaikeuttaa päätelmää koiraiden määrän kasvusta?', ['Lauluaktiivisuus voi muuttua', 'Koiraat laulavat myös huhtikuussa', 'Laskija käytti samaa reittiä', 'Laskennat kestivät yhtä kauan'], 3, 'Sama määrä koiraita voi tuottaa eri määrän havaintoja pesimäkauden eri vaiheissa.'),
  Q('Tutkija väittää, että laji pesii vain puunkoloissa. Mikä havainto riittää kumoamaan väitteen?', ['Lajin munapesä kalliolla', 'Lajin poikanen metsänpohjalla', 'Tyhjä pesäkolo vanhassa haavassa', 'Oksia kantava emo kallion yllä'], 3, 'Yksi varmistettu pesintä kolon ulkopuolella kumoaa yleispätevän väitteen.'),
]);
M('BI1', 2, [
  Q('Mikä solun yhdiste välittää energiaa suoraan moniin solun reaktioihin?', ['ATP', 'DNA', 'Selluloosa', 'Kolesteroli'], 1, 'ATP:n hajotessa vapautuvaa energiaa voidaan käyttää esimerkiksi aineiden kuljetukseen.'),
  Q('Mitä entsyymi tekee katalysoimalleen reaktiolle?', ['Pienentää aktivaatioenergiaa', 'Kasvattaa tuotteiden energiasisältöä', 'Muuttuu reaktion lopputuotteeksi', 'Lisää lähtöaineiden kokonaismäärää'], 2, 'Entsyymi nopeuttaa reaktiota madaltamalla sen energiakynnystä.'),
  Q('Miksi elävä kasvisolu jäykistyy, kun siihen siirtyy vettä?', ['Solun sisältö painaa seinää', 'Solukalvo muuttuu selluloosaksi', 'Solunesterakkula kutistuu', 'Soluseinä liukenee solunesteeseen'], 2, 'Soluseinän vastus ylläpitää solun nestejännitystä.'),
  Q('Mitä ilmakehän hapesta muodostui suojaamaan varhaista maaelämää UV-säteilyltä?', ['Otsonia', 'Metaania', 'Vesihöyryä', 'Hiilidioksidia'], 2, 'Yläilmakehässä muodostuva otsoni absorboi osan Auringon UV-säteilystä.'),
  Q('Varhaista valtamerta kuvaavassa mallissa liuennut rauta sitoo kaiken syntyvän hapen hapettumisreaktioissa. Mitä mallista seuraa?', ['Hapen kertyminen ilmaan viivästyy', 'Happea tuottava yhteyttäminen estyy', 'Rautaa vapautuu vähitellen ilmakehään', 'Meriveden happipitoisuus kasvaa heti'], 3, 'Vapaa happi voi alkaa runsastua vasta, kun tuotanto ylittää sitä kuluttavien reaktioiden määrän.'),
  Q('Lehden ja juuren soluissa on sama perimä. Mikä selittää niiden erilaiset proteiinivalikoimat?', ['Eri geenit ovat aktiivisia', 'Solut käyttävät eri geneettistä koodia', 'Juuresta puuttuvat lehtien geenit', 'Lehden perimä vaihtuu päivän ajaksi'], 3, 'Erilaistumisen aikana geenien toiminta säätyy solun tehtävän mukaan.'),
]);
M('BI1', 3, [
  Q('Mikä on hedelmöityksessä muodostuvan solun nimi?', ['Tsygootti', 'Sukusolu', 'Itiö', 'Kantasolu'], 1, 'Tsygootti eli hedelmöittynyt munasolu on uuden yksilön ensimmäinen solu.'),
  Q('Mikä erottaa ulkoisen hedelmöityksen sisäisestä?', ['Sukusolujen yhtymispaikka', 'Jälkeläisten kromosomimäärä', 'Sukusolujen muodostumistapa', 'Vanhempien lukumäärä'], 2, 'Ulkoisessa hedelmöityksessä sukusolut yhtyvät emon ruumiin ulkopuolella.'),
  Q('Kasvin juurisolussa on 16 kromosomia. Montako kromosomia on saman lajin normaalissa tsygootissa?', ['16', '8', '32', '64'], 2, 'Kaksi kahdeksan kromosomin sukusolua palauttaa hedelmöityksessä kaksinkertaisen kromosomiston.'),
  Q('Mikä on jälkeläisen genotyyppi tässä geenissä, kun toinen vanhempi on AA ja toinen aa?', ['Aa', 'AA', 'aa', 'Aaa'], 3, 'Kumpikin vanhempi antaa yhden alleelin, joten jokainen jälkeläinen saa sekä A- että a-alleelin.'),
  Q('Kahden kasvikloonin keskipituudet ovat kuivassa 8 ja 12 cm, kosteassa 20 ja 16 cm samassa järjestyksessä. Mitä tulos osoittaa?', ['Kloonien pituusjärjestys vaihtuu', 'Kosteus hyödyttää vain toista kloonia', 'Kloonien kasvu lisääntyy yhtä paljon', 'Kuivuus poistaa kloonien pituuseron'], 3, 'Ensimmäinen klooni jää kuivassa lyhyemmäksi mutta kasvaa kosteassa pidemmäksi. Ympäristön vaikutus riippuu perimästä.'),
  Q('Mikä selittää, että kaksi eri munasolusta kehittyvää kaksosta voi olla eri sukupuolta?', ['Munasolut hedelmöittyvät erikseen', 'Sama tsygootti jakautuu kahdeksi alkioksi', 'Kumpikin saa eri määrän autosomeja', 'Sukusolut syntyvät vasta kohdussa'], 3, 'Eri siittiöt voivat tuoda munasoluihin eri sukupuolikromosomit.'),
]);
M('BI1', 4, [
  Q('Mikä on kahden eri lajin risteymästä käytetty nimitys?', ['Hybridi', 'Klooni', 'Alalaji', 'Kantamuoto'], 1, 'Esimerkiksi hevosen ja aasin risteymä on hybridi.'),
  Q('Samassa järvessä elävät kalaryhmät kutevat samaan aikaan, mutta naaraat valitsevat koiraan oman ryhmän soidintanssin perusteella. Mikä estää risteytymistä?', ['Käyttäytymisero', 'Rakenteellinen ero', 'Maantieteellinen este', 'Jälkeläisten steriiliys'], 2, 'Soidinviestien erot rajoittavat pariutumista jo ennen hedelmöitystä.'),
  Q('Mikä valintamuoto suosii sekä pieniä että suuria nokkia keskikokoisten kustannuksella?', ['Hajottava valinta', 'Suuntaava valinta', 'Sukupuolivalinta', 'Vakauttava valinta'], 2, 'Hajottavassa valinnassa ominaisuuden molemmat ääripäät menestyvät välimuotoa paremmin.'),
  Q('Saalistaja oppii etsimään yleisintä värimuotoa. Miten harvinaisen muodon etu muuttuu sen yleistyessä?', ['Etu heikkenee', 'Etu kaksinkertaistuu', 'Etu säilyy ennallaan', 'Etu kasvaa rajatta'], 3, 'Kun värimuoto yleistyy, peto alkaa tunnistaa sen aiempaa paremmin.'),
  Q('Sadan diploidin yksilön joukossa on 30 AA-, 50 Aa- ja 20 aa-yksilöä. Mikä on A-alleelin osuus?', ['55 %', '30 %', '50 %', '80 %'], 3, 'A-alleeleja on 2 × 30 + 50 eli 110 yhteensä 200 alleelista.'),
  Q('Kasvin kromosomisto kahdentuu. Uusi muoto saa keskenään lisääntymiskykyisiä jälkeläisiä, mutta alkuperäisen kanssa vain steriilejä risteymiä. Mitä tästä voi seurata?', ['Lajiutuminen samalla alueella', 'Geenivirran kasvu muotojen välillä', 'Muotojen perimien yhdenmukaistuminen', 'Uuden muodon suvullisen lisääntymisen loppu'], 3, 'Kromosomistojen ero voi synnyttää lisääntymisesteen ilman maantieteellistä eroa.'),
]);
M('BI1', 5, [
  Q('Millä rakenteella saniainen tavallisesti leviää uusille kasvupaikoille ilman siemeniä?', ['Itiöllä', 'Siitepölyllä', 'Hedelmällä', 'Kävyn suomulla'], 1, 'Saniaiset tuottavat itiöpesäkkeissään itiöitä.'),
  Q('Miten männyn siiteputki edistää lisääntymistä kuivalla maalla?', ['Se kuljettaa siittiöt perille', 'Se kerää sadevettä siittiöiden uintiin', 'Se levittää siemenet tuulen mukana', 'Se houkuttelee pölyttäjiä medellä'], 1, 'Siiteputkea pitkin siittiöt pääsevät munasolun luo ilman ulkoista vesikalvoa.'),
  Q('Mikä piirre erottaa männyn siemenaiheen omenapuun siemenaiheesta?', ['Se on paljaana käpysuomulla', 'Se on suljettuna kukan sikiäimeen', 'Se kehittyy lehden itiöpesäkkeessä', 'Se syntyy vasta hedelmöityksen jälkeen'], 2, 'Mänty kuuluu paljassiemenisiin, joiden siemenaiheita sikiäin ei ympäröi.'),
  Q('Mikä kallon piirre tukee tulkintaa ihmisen sukulaislajin pystystä pään asennosta selkärangan päällä?', ['Niska-aukko kallon alla', 'Voimakkaasti ulkonevat leukaluut', 'Leveät silmänympärysluut', 'Korkea harjanne päälaella'], 2, 'Niska-aukon sijainti kertoo, mistä suunnasta selkäranka liittyy kalloon.'),
  Q('Lentokyvyttömän dinosauruksen fossiilissa näkyy untuvamainen höyhenpeite. Mitä havainto tukee?', ['Höyhenillä oli muitakin tehtäviä', 'Lentokyky edelsi kaikkia höyhentyyppejä', 'Höyhenet syntyivät vasta nykylinnuilla', 'Kaikki höyhenpeitteiset lajit liitivät'], 3, 'Untuvamainen peite on voinut eristää lämpöä jo ennen lentosulkien kehitystä.'),
  Q('Kahden eri ihmislajin fossiileja tunnetaan samalta ajanjaksolta eri puolilta Afrikkaa. Mikä päätelmä on perusteltu?', ['Ihmisen sukupuussa oli rinnakkaisia haaroja', 'Lajit kilpailivat päivittäin samoista ravintolähteistä', 'Toinen laji oli välttämättä toisen välitön esi-isä', 'Lajit muodostivat yhden yhteisen lisääntymisryhmän'], 3, 'Ajallinen päällekkäisyys osoittaa lajien eläneen samaan aikaan, mutta ei todista niiden kohdanneen.'),
]);
M('BI1', 6, [
  Q('Mihin eläinryhmään meritähti kuuluu?', ['Piikkinahkaisiin', 'Nilviäisiin', 'Niveljalkaisiin', 'Polttiaiseläimiin'], 1, 'Meritähdet ja merisiilit kuuluvat piikkinahkaisiin.'),
  Q('Mikä soluseinän aine auttaa erottamaan tyypillisen sienen kasvista?', ['Kitiini', 'Selluloosa', 'Ligniini', 'Pektiini'], 2, 'Sienten soluseinissä on kitiiniä, kun taas kasvien soluseinien tukiaineena on selluloosaa.'),
  Q('Mihin ryhmään yhteyttävä syanobakteeri kuuluu?', ['Bakteereihin', 'Viherleviin', 'Sammaliin', 'Piileviin'], 2, 'Yhteyttämisestä huolimatta syanobakteeri on esitumallinen bakteeri.'),
  Q('Kaksi eläinlajia kuuluu samaan heimoon mutta eri sukuihin. Minkä muun luokittelutason ne varmasti jakavat?', ['Lahkon', 'Suvun', 'Alalajin', 'Lajin'], 2, 'Lahko on heimoa laajempi ryhmä, johon koko heimo sisältyy.'),
  Q('Sukupuussa A erkanee ensin, sitten B ja viimeiseksi C ja D toisistaan. Kumpi on läheisempää sukua B:lle, C vai D?', ['Molemmat yhtä läheisiä', 'C, koska se on kuvassa B:n vieressä', 'D, koska se on viimeinen haara', 'Asia vaatii haarojen pituudet'], 3, 'B jakaa saman viimeisimmän yhteisen kantamuodon sekä C:n että D:n kanssa.'),
  Q('Määrityskaava ohjaa parilehtiset kasvit kohtaan 2 ja muut kohtaan 3. Kohdassa 2 karvainen varsi johtaa lajiin A ja kalju lajiin B. Miten etenet, jos varsi on kalju mutta lehtiä ei ole jäljellä?', ['Jätän määrityksen avoimeksi', 'Määritän kasvin suoraan lajiksi B', 'Siirryn automaattisesti kohtaan 3', 'Suljen pois kaikki kohdan 3 lajit'], 3, 'Varren tuntomerkkiä voi käyttää tässä haarassa vasta, kun lehtituntomerkki on tarkistettu.'),
]);
M('BI2', 1, [
  Q('Mikä tarkoittaa eliöiden yhteenlaskettua massaa tietyllä alueella?', ['Biomassa', 'Perustuotanto', 'Lajirunsaus', 'Energiavirta'], 1, 'Biomassaa voidaan kuvata esimerkiksi kuivamassana neliömetriä kohti.'),
  Q('Missä metsäkasvillisuuden kerroksessa mustikka tavallisesti kasvaa?', ['Kenttäkerroksessa', 'Pohjakerroksessa', 'Pensaskerroksessa', 'Latvuskerroksessa'], 2, 'Varvut, ruohot ja heinät kuuluvat kenttäkerrokseen.'),
  Q('Kasvit sitovat vuodessa 900 energiayksikköä ja käyttävät hengitykseen 350. Mikä on nettoperustuotanto samoissa yksiköissä?', ['550', '350', '900', '1 250'], 2, 'Nettoperustuotanto saadaan vähentämällä bruttoperustuotannosta tuottajien oma hengitys.'),
  Q('Miksi metsä kehittyy hylätylle pellolle yleensä nopeammin kuin paljaalle laavalle?', ['Pellolla on jo maaperä', 'Pellolla ei ole hajottajia', 'Laavalle ei saavu siemeniä', 'Laavalla ei esiinny rapautumista'], 2, 'Pellon sekundaarisukkessio alkaa valmiista maaperästä, jossa voi olla myös siemenpankki.'),
  Q('Hauki syö särkiä, särjet eläinplanktonia ja eläinplankton leviä. Miten haukien runsastuminen vaikuttaisi leviin tässä mallissa?', ['Levät vähenisivät', 'Levät runsastuisivat', 'Levien määrä ei muuttuisi', 'Levät häviäisivät heti'], 3, 'Särkien vähetessä eläinplankton runsastuisi ja laiduntaisi leviä tehokkaammin.'),
  Q('Lampiveden happipitoisuus kasvaa valossa 3 mg/l ja laskee pimeässä 2 mg/l samassa ajassa. Paljonko yhteyttäminen tuotti happea, jos hengitys oli yhtä voimakasta ja kaasunvaihtoa ilman kanssa ei ollut?', ['5 mg/l', '1 mg/l', '2 mg/l', '3 mg/l'], 3, 'Yhteyttäminen korvasi hengityksen kuluttamat 2 mg/l ja kasvatti pitoisuutta lisäksi 3 mg/l.'),
]);
M('BI2', 2, [
  Q('Mitä reviiri tarkoittaa?', ['Puolustettua aluetta', 'Koko lajin levinneisyysaluetta', 'Yksilön koko elinpiiriä', 'Populaation muuttoaluetta'], 1, 'Eläin puolustaa reviiriään tunkeilijoilta, ja se voi olla vain osa elinpiiristä.'),
  Q('Mikä kuvaa tasaisesti jakautunutta populaatiota?', ['Naapurit ovat likimain yhtä etäällä', 'Yksilöt keskittyvät ravintolaikuille', 'Sijainnit ovat toisistaan riippumattomia', 'Yksilöt kerääntyvät pesimäyhdyskuntiin'], 2, 'Esimerkiksi reviirien puolustaminen voi johtaa säännöllisiin välimatkoihin.'),
  Q('Mikä on suora esimerkki tiheydestä riippumattomasta kuolleisuudesta?', ['Äkkipakkanen palelluttaa taimia', 'Taimet varjostavat toisiaan hengiltä', 'Ravinto loppuu suuressa laumassa', 'Tauti leviää tiiviissä yhdyskunnassa'], 2, 'Pakkanen voi tappaa taimia riippumatta siitä, kuinka tiheässä ne kasvavat.'),
  Q('Saarella syntyy 18 lintua ja kuolee 12. Saarelle saapuu 7 ja sieltä lähtee 16 lintua. Miten kanta muuttuu?', ['Pienenee kolmella', 'Kasvaa kuudella', 'Pienenee yhdeksällä', 'Kasvaa kolmella'], 3, 'Syntymien ja kuolemien erotus on +6 ja nettomuutto −9, joten muutos on −3.'),
  Q('Lammessa merkitään 40 kalaa. Myöhemmin pyydetyistä 50 satunnaisesti valitusta kalasta 10 on merkittyjä. Mikä on kannan kokoarvio, jos kalat ovat sekoittuneet ja kanta on suljettu?', ['200', '125', '400', '500'], 3, 'Merkittyjä on otoksesta viidesosa, joten 40 kalaa vastaa arviolta viidesosaa koko kannasta.'),
  Q('Niittylaikuilta katoaa vuosittain perhoskantoja, mutta tyhjille laikuille syntyy uusia lähilaikuilta. Millä tasolla kanta voi silti säilyä pitkään?', ['Metapopulaation tasolla', 'Jokaisen yksittäisen laikun tasolla', 'Vain yhden eristetyn laikun tasolla', 'Jokaisen alkuperäisen paikalliskannan tasolla'], 3, 'Metapopulaatio koostuu paikalliskannoista, joiden häviämistä uusien laikkujen asuttaminen voi tasapainottaa.'),
]);
M('BI2', 3, [
  Q('Mikä on useita erilaisia elinympäristöjä sisältävä kokonaisuus?', ['Metsien, soiden ja lampien mosaiikki', 'Saman lintulajin eriväriset yksilöt', 'Yhden lammen kaikki vesikirppulajit', 'Sekametsän eri-ikäiset kuusiyksilöt'], 1, 'Maiseman vaihtelevuus tarjoaa elinpaikkoja erilaisiin oloihin sopeutuneille lajeille.'),
  Q('Kahdella niityllä on kummallakin neljä lajia. Kumman yksilömäärät jakautuvat tasaisemmin, A:n (25, 25, 25, 25) vai B:n (97, 1, 1, 1)?', ['Niityn A', 'Niityn B', 'Molempien yhtä tasaisesti', 'Tieto pinta-alasta puuttuu'], 2, 'Niityllä A jokaisen lajin osuus on neljännes yksilöistä.'),
  Q('Mikä on esimerkki lajin suojelusta sen luontaisen elinympäristön ulkopuolella?', ['Kasvatus kasvitieteellisessä puutarhassa', 'Kasvupaikan rajaaminen hakkuiden ulkopuolelle', 'Perinnebiotoopin hoitaminen laiduntamalla', 'Pesimäsaaren rauhoittaminen kesäkaudeksi'], 2, 'Luontaisen elinympäristön ulkopuolella tapahtuvaa suojelua kutsutaan ex situ -suojeluksi.'),
  Q('Miksi suurten puiden latvukset, pensaat ja aluskasvillisuus voivat lisätä metsän lintulajien määrää?', ['Ne tarjoavat erilaisia pesäpaikkoja', 'Ne takaavat kaikille saman ravinnon', 'Ne estävät petolintujen saalistuksen', 'Ne poistavat vuodenaikojen vaihtelun'], 3, 'Metsän kerroksellisuus lisää käytettävissä olevien elinpaikkojen kirjoa.'),
  Q('Lammissa A ja B on kummassakin 12 lajia, joista 7 on yhteisiä. Montako eri lajia lammissa on yhteensä?', ['17', '19', '24', '31'], 3, 'Kun lajimäärät lasketaan yhteen, yhteiset lajit tulevat mukaan kahdesti. Siksi summasta vähennetään seitsemän.'),
  Q('Kahden saaren omaleimaiset lajit korvautuvat samoilla yleislajeilla. Kummankaan saaren lajimäärä ei muutu. Mikä vähenee?', ['Saarten välinen lajistoero', 'Kummankin saaren lajimäärä', 'Saarten yhteisten lajien määrä', 'Yleislajien osuus lajistosta'], 3, 'Lajistot yhdenmukaistuvat, vaikka paikallinen lajimäärä pysyy ennallaan.'),
]);
M('BI3', 1, [
  Q('Mihin suuntaan veden pH muuttuu happamoitumisen aikana?', ['Laskee', 'Nousee', 'Pysyy ennallaan', 'Lähestyy aina seitsemää'], 1, 'Vetyionien aktiivisuuden kasvu pienentää pH-arvoa.'),
  Q('Miksi kalkkikivialueen järvi voi kestää hapanta laskeumaa paremmin kuin graniittialueen järvi?', ['Karbonaatit sitovat vetyioneja', 'Kalkki pysäyttää sateen pääsyn järveen', 'Karbonaatit estävät veden haihtumisen', 'Kalkki sitoo kaiken liuenneen hapen'], 1, 'Veden puskurikyky hidastaa pH:n laskua.'),
  Q('Mikä on esimerkki ravinteiden pistekuormituksesta?', ['Puhdistamon purkuputki', 'Valunta laajoilta peltoalueilta', 'Metsien hajanaiset pintavalumat', 'Ilmalaskeuma koko järven pinnalle'], 2, 'Pistekuormitus tulee tunnistettavasta yksittäisestä lähteestä.'),
  Q('Miksi veden lämpeneminen voi vaikeuttaa kalojen hapensaantia, vaikka veden ravinnepitoisuus ei muutu?', ['Hapen liukoisuus pienenee', 'Hapen liukoisuus suurenee', 'Kalojen aineenvaihdunta pysähtyy', 'Veden suolapitoisuus kaksinkertaistuu'], 2, 'Lämpimään veteen liukenee tasapainotilassa vähemmän happea kuin kylmään.'),
  Q('Jokeen tulevan veden fosforipitoisuus puolittuu ja virtaama kolminkertaistuu. Miten fosforikuorma aikayksikössä muuttuu?', ['Kasvaa 50 %', 'Pienenee 50 %', 'Kasvaa 200 %', 'Pysyy ennallaan'], 3, 'Kuorma on pitoisuuden ja virtaaman tulo, joten uusi kuorma on 0,5 × 3 eli 1,5 kertaa alkuperäinen.'),
  Q('Järviveden levämäärä kasvaa vain näytteessä, johon lisättiin sekä typpeä että fosforia. Kummankaan lisäys yksin ei vaikuta. Mitä tulos tukee?', ['Ravinteiden yhteisrajoitusta', 'Yksinomaan typen puutetta', 'Yksinomaan fosforin puutetta', 'Ravinteista riippumatonta kasvua'], 3, 'Kasvu voimistui vasta, kun molempia ravinteita oli saatavilla enemmän.'),
]);
M('BI3', 2, [
  Q('Mikä on melusaasteen mahdollinen suora vaikutus laululintuihin?', ['Soidinviestit peittyvät', 'Päivän valoisa aika lyhenee', 'Ilman happipitoisuus laskee', 'Ravintokasvien määrä kasvaa'], 1, 'Liikenteen ääni voi vaikeuttaa lajitoverin laulun kuulemista.'),
  Q('Mitä sivusaaliilla tarkoitetaan kalastuksessa?', ['Pyydykseen joutunutta muuta saalista', 'Vain alamittaisia kohdelajin yksilöitä', 'Myyntiin päätyvää osaa kohdelajista', 'Pyydyksestä ennen nostoa karanneita kaloja'], 2, 'Sivusaaliiseen voi kuulua esimerkiksi verkkoon takertunut vesilintu.'),
  Q('Miksi perinteisen laidunnuksen loppuminen voi uhata niittykasveja?', ['Korkea kasvillisuus varjostaa niitä', 'Laiduneläimet kuluttavat enemmän ruohoa', 'Niitty muuttuu välittömästi suoksi', 'Maanpinnalle pääsee aiempaa enemmän valoa'], 2, 'Avoimien kasvupaikkojen pienet lajit kärsivät niityn umpeenkasvusta.'),
  Q('Miten omin avuin pohjoiseen levittäytynyt perhoslaji luokitellaan uudella alueella, jos leviäminen johtuu ilmaston lämpenemisestä?', ['Tulokaslajiksi', 'Haitalliseksi vieraslajiksi', 'Istutetuksi lajiksi', 'Kotoperäiseksi saarilajiksi'], 2, 'Tulokaslaji levittäytyy itse, kun taas vieraslajin siirtymiseen liittyy ihmisen välitön tai välillinen kuljetus.'),
  Q('Aineen pitoisuus sedimentissä puolittuu aina neljässä vuodessa. Paljonko alkupitoisuudesta on jäljellä 12 vuoden kuluttua ilman uusia päästöjä?', ['12,5 %', '25,0 %', '33,3 %', '37,5 %'], 3, 'Kolmen puoliintumisajan jälkeen jäljellä on kahdeksasosa alkupitoisuudesta.'),
  Q('Kahden aineen arvioidaan yhdessä vähentävän vesikasvin kasvua 20 %, jos vaikutukset summautuvat. Havaittu vähenemä on 45 %. Mihin tulos viittaa?', ['Toisiaan voimistaviin vaikutuksiin', 'Toisiaan heikentäviin vaikutuksiin', 'Vaikutusten tarkkaan summautumiseen', 'Kummankin aineen vaikutuksettomuuteen'], 3, 'Odotettua suurempi yhteisvaikutus viittaa synergismiin.'),
]);
M('BI3', 3, [
  Q('Mikä on uusiutumaton luonnonvara?', ['Kuparimalmi', 'Metsämarjat', 'Järven kalakanta', 'Puuston vuosikasvu'], 1, 'Malmiesiintymät eivät uusiudu ihmisen toiminnan aikamittakaavassa.'),
  Q('Mikä on tuotteen uudelleenkäyttöä sellaisenaan?', ['Takin myynti kirpputorilla', 'Takin kuitujen kehrääminen langaksi', 'Takin polttaminen energiaksi', 'Takin leikkaaminen siivousliinoiksi'], 2, 'Takki palvelee edelleen alkuperäisessä käyttötarkoituksessaan.'),
  Q('Mikä olisi sopiva vertailuyksikkö kahden eri tehoisen lampun elinkaariarvioinnissa?', ['Sama valomäärä yhtä pitkään', 'Sama määrä ostettuja lamppuja', 'Sama määrä pakkausmateriaalia', 'Sama hankintahinta myymälässä'], 2, 'Vertailussa tuotteiden pitää tuottaa sama palvelu, tässä yhtä paljon valoa yhtä kauan.'),
  Q('Miksi muuttokalan suojelussa voidaan purkaa käytöstä poistunut pato?', ['Kalat pääsevät kutualueille', 'Joen virtaus lakkaa pysyvästi', 'Kaikki ravinnekuormitus loppuu', 'Vaellus mereen käy tarpeettomaksi'], 2, 'Nousuesteen poistaminen palauttaa yhteyden joen eri osien välille.'),
  Q('Tehtaan materiaalinkulutus tuotetta kohti pienenee 20 %, mutta tuotanto kasvaa 25 %. Miten kokonaiskulutus muuttuu?', ['Pysyy ennallaan', 'Kasvaa viisi prosenttia', 'Laskee viisi prosenttia', 'Laskee viidenneksen'], 3, 'Kokonaiskulutuksen kerroin on 0,80 × 1,25 eli 1.'),
  Q('Kunnostetun puron lajimäärä nousee 10:stä 16:een ja vastaavan kunnostamattoman puron 10:stä 14:ään. Montako lisälajia jää kunnostuksen mahdolliseksi vaikutukseksi, jos yhteinen muutos vähennetään?', ['Kaksi', 'Neljä', 'Kuusi', 'Kymmenen'], 3, 'Muutosten erotus on 6 − 4 eli kaksi lajia. Vertailupuro auttaa huomioimaan molemmille yhteisiä muutoksia.'),
]);
M('PS1', 1, [
  Q('Mikä psykologian osa-alue tarkastelee ihmisen muuttumista lapsuudesta vanhuuteen?', ['Kehityspsykologia', 'Oikeuspsykologia', 'Liikuntapsykologia', 'Ympäristöpsykologia'], 1, 'Kehityspsykologia tutkii muutoksia ja jatkuvuutta koko elämänkulun aikana.'),
  Q('Mitä humanistinen psykologia on erityisesti korostanut?', ['Ihmisen kasvumahdollisuuksia', 'Ehdollisten refleksien mittaamista', 'Tiedostamattomia viettiristiriitoja', 'Havaintojen jäsentymistä kuvioiksi'], 2, 'Humanistisessa psykologiassa keskeisiä ovat omat valinnat ja mahdollisuus toteuttaa itseään.'),
  Q('Mikä kuvaa ulkoisesti havaittavaa käyttäytymistä ilman tulkintaa henkilön mielentilasta?', ['Hän vilkaisi ovea kolmesti', 'Hän toivoi pääsevänsä kotiin', 'Hän pelkäsi myöhästyvänsä', 'Hän epäili muiden aikomuksia'], 2, 'Katseen suunnan voi kirjata suoraan. Toiveet ja pelot edellyttävät muuta tietoa.'),
  Q('Tuloksen kuultuaan katsoja väittää tienneensä voittajan, vaikka ennakkoon hän piti ottelua tasaisena. Mitä tämä havainnollistaa?', ['Jälkiviisautta', 'Mallioppimista', 'Ryhmäpolarisaatiota', 'Klassista ehdollistumista'], 3, 'Tieto lopputuloksesta voi saada tapahtuman näyttämään ennakoitavammalta kuin se oli.'),
  Q('Ryhmässä A muistettiin keskimäärin yhdeksän sanaa ja ryhmässä B seitsemän. Mikä väite vaatii yksilötason lisätietoa?', ['A:n pienin tulos ylitti B:n suurimman', 'Keskiarvojen ero oli kaksi sanaa', 'A:n keskiarvo oli suurempi kuin B:n', 'B:n keskiarvo jäi alle kahdeksan'], 3, 'Keskiarvojen ero ei kerro, kuinka paljon yksittäiset tulokset menevät päällekkäin.'),
  Q('Kaksi teoriaa ennustaa saman tuloksen tutussa ympäristössä mutta eri tuloksen uudessa. Miten niiden selitysvoimaa voisi parhaiten vertailla?', ['Testataan ennusteet uudessa ympäristössä', 'Kerätään lisää havaintoja vain tutussa ympäristössä', 'Valitaan useammin oppikirjoissa mainittu teoria', 'Kysytään osallistujilta, kumpi teoria tuntuu oikealta'], 3, 'Teorioita voi erotella havainnolla, josta ne antavat eri ennusteet.'),
]);
M('PS1', 2, [
  Q('Mitkä rakenteet muodostavat keskushermoston?', ['Aivot ja selkäydin', 'Aivot ja aistinelimet', 'Selkäydin ja raajahermot', 'Aistinelimet ja lihakset'], 1, 'Keskushermosto käsittelee tietoa, jota ääreishermosto välittää.'),
  Q('Mikä hermoston osa kiihdyttää sydämen sykettä äkillisessä säikähdyksessä?', ['Sympaattinen hermosto', 'Parasympaattinen hermosto', 'Tahdonalainen liikehermosto', 'Ruoansulatuskanavan hermosto'], 2, 'Sympaattinen hermosto valmistaa elimistöä nopeaan toimintaan.'),
  Q('Keskityt kahvilassa ystäväsi puheeseen muiden keskustelujen seasta. Mistä on kyse?', ['Valikoivasta tarkkaavaisuudesta', 'Tahdonalaisesta mieleenpalautuksesta', 'Ehdollisen reaktion sammumisesta', 'Pitkäkestoisesta muistamisesta'], 2, 'Tarkkaavaisuus kohdistuu yhteen äänivirtaan muiden jäädessä taustalle.'),
  Q('Mikä kuvaa lähestymis–välttämisristiriitaa?', ['Sama matka kiehtoo ja pelottaa', 'Kaksi mieluisaa matkaa osuu päällekkäin', 'Kumpikaan tarjottu matka ei houkuttele', 'Matkalle lähdölle ei ole mitään estettä'], 3, 'Yhteen tavoitteeseen liittyy samanaikaisesti puoleensa vetäviä ja torjuvia piirteitä.'),
  Q('Sama epäselvä merkki luetaan kirjainten välissä B:ksi ja lukujen välissä luvuksi 13. Mikä muuttuu tilanteiden välillä?', ['Asiayhteyden luoma odotus', 'Merkin fyysinen muoto', 'Silmän kyky erottaa värejä', 'Näköhermon anatominen rakenne'], 3, 'Ympäröivät merkit ohjaavat tulkintaa aiemman tiedon avulla.'),
  Q('Koehenkilö tunnistaa vihaiset ja iloiset kasvot yhtä tarkasti, mutta reagoi vihaisiin hitaammin. Mitä aineistosta voi päätellä?', ['Vastausnopeus riippui ilmeestä', 'Vihaiset kasvot jäivät tunnistamatta', 'Ilon tunnistus oli epätarkempaa', 'Hitaus johtui varmasti pelosta'], 3, 'Reaktioaika voi paljastaa eron, joka ei näy virhemäärässä. Eron syy jää avoimeksi.'),
]);
M('PS1', 3, [
  Q('Mitä sisäryhmä tarkoittaa?', ['Ryhmää, johon kokee kuuluvansa', 'Ryhmää, joka kokoontuu sisätiloissa', 'Ryhmää, johon pääsyä vastustaa', 'Ryhmää, jota seuraa ulkopuolelta'], 1, 'Sisäryhmän jäsenistä puhutaan usein meistä.'),
  Q('Opiskelija pitää kaikkia tietyn koulun oppilaita kilpailuhenkisinä tuntematta heitä. Mitä käsitettä esimerkki kuvaa?', ['Stereotypiaa', 'Rooliristiriitaa', 'Vastavuoroisuutta', 'Sosiaalista laiskottelua'], 1, 'Stereotypia on ryhmän jäseniin liitetty yleistävä käsitys.'),
  Q('Ryhmässä kukaan ei näe yksilöiden työpanosta. Jäsen yrittää vähemmän kuin yksin työskennellessään. Mikä ilmiö sopii kuvaukseen?', ['Sosiaalinen laiskottelu', 'Sosiaalinen vertailu', 'Ryhmien välinen kilpailu', 'Kulttuurinen sopeutuminen'], 2, 'Oman panoksen jääminen näkymättömäksi voi vähentää ponnistelua yhteistehtävässä.'),
  Q('Mikä on esimerkki välineellisestä sosiaalisesta tuesta?', ['Ystävä auttaa muutossa', 'Ystävä kuuntelee huolia', 'Ystävä ilmaisee myötätuntoa', 'Ystävä kertoo arvostavansa sinua'], 2, 'Välineellinen tuki tarkoittaa käytännön apua tai aineellisia resursseja.'),
  Q('Oppilas selittää luokkatoverin myöhästymisen laiskuudella, vaikka tietää bussivuoron peruuntuneen. Mitä hän aliarvioi?', ['Tilanteen vaikutusta', 'Persoonallisuuden pysyvyyttä', 'Kaverin omien valintojen osuutta', 'Täsmällisyyden merkitystä ryhmässä'], 3, 'Attribuution perusvirheessä toisen toiminta selitetään liiaksi henkilökohtaisilla piirteillä.'),
  Q('Lähes jokainen ryhmäläinen haluaisi pitää tauon, mutta kukin luulee muiden haluavan jatkaa. Mitä ryhmässä arvioidaan virheellisesti?', ['Muiden yksityisiä toiveita', 'Oman väsymyksen voimakkuutta', 'Tauon todellista pituutta', 'Ryhmän jäsenten lukumäärää'], 3, 'Ryhmän jäsenet voivat jakaa saman näkemyksen mutta olettaa muiden ajattelevan toisin.'),
]);
M('PS1', 4, [
  Q('Mikä muistijärjestelmä säilyttää näköhavainnon hyvin lyhyesti ärsykkeen kadottua?', ['Ikonimuisti', 'Kaikumuisti', 'Taitomuisti', 'Tapahtumamuisti'], 1, 'Ikonimuisti on näköaistin aistimuisti.'),
  Q('Mikä tehtävä edellyttää tunnistamista vapaan palauttamisen sijaan?', ['Tutun sanan valinta listasta', 'Kaikkien opittujen sanojen luettelu', 'Runon kirjoittaminen ulkomuistista', 'Retken kuvailu ilman apukysymyksiä'], 2, 'Tunnistamisessa muistettava kohde on tarjolla havaittavaksi.'),
  Q('Mihin perustuu numerosarjan 191719952026 muistaminen kolmena tuttuna vuosilukuna?', ['Mieltämisyksiköiden muodostamiseen', 'Aistimuistin keston pidentämiseen', 'Uusien numeroiden lisäämiseen sarjaan', 'Muistin häiriövaikutuksen lisäämiseen'], 2, 'Useat numerot muodostavat tuttuja kokonaisuuksia, joita voi käsitellä yksikköinä.'),
  Q('Kellon tikitys lakkaa vähitellen herättämästä huomiota, vaikka äänen voimakkuus säilyy. Mitä tämä havainnollistaa?', ['Tottumista', 'Herkistymistä', 'Ehdollistumista', 'Virheoppimista'], 2, 'Tottumisessa reaktio toistuvaan merkityksettömään ärsykkeeseen heikkenee.'),
  Q('Silminnäkijä muistaa kuulleensa rikkoutuvan lasin äänen vasta luettuaan siitä uutisesta. Hän uskoo äänen kuuluneen itse tilanteessa. Mikä sekoittui?', ['Tiedon lähde', 'Äänen voimakkuus', 'Tapahtumien kesto', 'Havaintojen lukumäärä'], 3, 'Muistikuvaan voi liittyä myöhemmin saatua tietoa, jonka alkuperä muistetaan väärin.'),
  Q('Lapsi oppii reagoimaan korkeaan mutta ei matalaan merkkiääneen, kun vain korkea ääni ennakoi ruokaa. Mikä oppimistulos näkyy reaktioiden erossa?', ['Ärsykkeiden erottelu', 'Reaktion yleistyminen', 'Molempien reaktioiden sammuminen', 'Muistijäljen täydellinen katoaminen'], 3, 'Erottelussa opitaan reagoimaan eri tavoin samankaltaisiin ärsykkeisiin.'),
]);
M('PS1', 5, [
  Q('Mitä opiskelun siirtovaikutus tarkoittaa?', ['Opitun vaikutusta uuteen tehtävään', 'Opintojen siirtämistä toiseen kouluun', 'Lukemisen lykkäämistä myöhemmäksi', 'Muistiinpanojen kopioimista vihkoon'], 1, 'Siirtovaikutus voi helpottaa tai vaikeuttaa uuden taidon oppimista.'),
  Q('Mikä tavoite kuvaa erityisesti suorituslähestymisorientaatiota?', ['Haluan saada ryhmän parhaan tuloksen', 'Haluan ymmärtää aiheen aiempaa paremmin', 'Haluan selvitä mahdollisimman vähällä', 'Haluan välttää virheitä muiden nähden'], 2, 'Tavoitteena on osoittaa oma osaaminen suhteessa muihin menestymällä heitä paremmin.'),
  Q('Miten käsitekartta auttaa havaitsemaan virheellisen syy-yhteyden omissa muistiinpanoissa?', ['Nimeämällä käsitteiden väliset suhteet', 'Järjestämällä sanat aakkosjärjestykseen', 'Kirjoittamalla kaikki käsitteet samalla värillä', 'Poistamalla nuolista kaikki selitykset'], 2, 'Nimetty nuoli tekee näkyväksi väitteen, jonka voi tarkistaa lähteestä.'),
  Q('Miksi opettaja vähentää vihjeitä asteittain opiskelijan harjaantuessa?', ['Vastuu ratkaisusta siirtyy oppijalle', 'Tehtävän tavoite vaihtuu joka vihjeellä', 'Opiskelija välttyy itsenäiseltä pohdinnalta', 'Harjoittelu päättyy ensimmäiseen onnistumiseen'], 2, 'Oikea-aikainen tuki mukautuu taitojen kehitykseen ja auttaa kohti itsenäistä osaamista.'),
  Q('Ryhmä A saa vihjeitä harjoituksissa ja onnistuu ryhmää B paremmin. Viikon kuluttua B menestyy paremmin ilman vihjeitä tehdyssä kokeessa. Mitä tulos havainnollistaa?', ['Harjoitustulos voi peittää eron oppimisessa', 'Vihjeet parantavat aina pitkäaikaista osaamista', 'Ensimmäinen mittaus ennusti ryhmien järjestyksen oikein', 'Viivästetty koe mittaa vain harjoittelunopeutta'], 3, 'Hetkellistä suoritusta voi tukea apu, jota ei ole saatavilla myöhemmin.'),
  Q('Opiskelija arvioi kymmenessä tehtävässä onnistumistodennäköisyydekseen aina 80 % ja ratkaisee kuusi oikein. Miten arvio vastasi toteumaa tässä sarjassa?', ['Yliarvio oli 20 prosenttiyksikköä', 'Aliarvio oli 20 prosenttiyksikköä', 'Yliarvio oli 40 prosenttiyksikköä', 'Arvio vastasi toteumaa täsmälleen'], 3, 'Onnistumisosuus oli 60 %, joten ennakkoarvio ylitti sen 20 prosenttiyksiköllä.'),
]);
M('PS1', 6, [
  Q('Mikä tutkimus seuraa samojen ihmisten kehitystä usean vuoden ajan?', ['Pitkittäistutkimus', 'Poikittaistutkimus', 'Kirjallisuuskatsaus', 'Kertaluonteinen haastattelu'], 1, 'Pitkittäistutkimuksessa samoja henkilöitä mitataan eri ajankohtina.'),
  Q('Tutkija päättää mitata avuliaisuutta laskemalla tarjotut apukerrat. Mitä hän tekee?', ['Operationalisoi käsitteen', 'Satunnaistaa osallistujat', 'Vakioi tutkimustuloksen', 'Arvioi tutkimuksen eettisyyttä'], 2, 'Operationalisoinnissa abstraktille käsitteelle määritellään havaittava mitta.'),
  Q('Mitä kahden havainnoijan hyvin yhtenevät arviot samasta videosta tukevat?', ['Arvioinnin reliabiliteettia', 'Otoksen edustavuutta', 'Päätelmän syysuuntaa', 'Koehenkilöiden motivaatiota'], 2, 'Arvioijien yhdenmukaisuus kertoo mittauksen johdonmukaisuudesta.'),
  Q('Miksi osallistujat arvotaan jo kootusta joukosta koe- ja vertailuryhmään?', ['Lähtöerojen vähentämiseksi', 'Perusjoukon laajentamiseksi', 'Mittausvirheiden poistamiseksi', 'Osallistujamäärän kasvattamiseksi'], 3, 'Satunnaistaminen ehkäisee taustaominaisuuksien järjestelmällistä kasautumista yhteen ryhmään.'),
  Q('Kaikki tekevät ensin muistitehtävän hiljaisuudessa ja sitten hälyssä. Miten harjoitusvaikutusta voisi erottaa hälyn vaikutuksesta?', ['Vaihdetaan järjestys puolella ryhmästä', 'Pidennetään vain jälkimmäistä tehtävää', 'Annetaan kaikille lisää harjoitusta juuri ennen hälyä', 'Valitaan hälyyn helpommat muistettavat sanat'], 3, 'Järjestyksen tasapainottaminen jakaa toisella kerralla saatavan harjoitusedun molempiin olosuhteisiin.'),
  Q('Seurannasta jäävät pois erityisesti uupuneimmat opiskelijat. Miten se voi vääristää arviota koko alkuperäisen joukon myöhemmästä uupumuksesta?', ['Uupumus voi näyttää liian vähäiseltä', 'Uupumus näyttää väistämättä liian suurelta', 'Kato vaikuttaa ainoastaan vastausten määrään', 'Jäljelle jääneiden vastaukset muuttuvat satunnaisiksi'], 3, 'Valikoiva kato voi jättää voimakkaan uupumuksen aliedustetuksi seuranta-aineistossa.'),
]);
M('TE1', 1, [
  Q('Mikä terveysosaamisen osa-alue korostuu, kun tunnistat omat tapasi reagoida kiireeseen?', ['Itsetuntemus', 'Yhteiskunnallinen vaikuttaminen', 'Teoreettinen tieto', 'Lähteiden kriittinen arviointi'], 1, 'Itsetuntemus auttaa havaitsemaan omia tunteita, tarpeita ja toimintamalleja.'),
  Q('Mikä kuvaa terveyden edistämistä koko väestön tasolla?', ['Kunnan kävelyverkoston parantaminen', 'Yhden urheilijan kuntoutuksen suunnittelu', 'Yksittäisen potilaan oireiden selvittäminen', 'Yhden perheen arjen voimavarojen kartoitus'], 2, 'Kaikille avoin kävelyverkosto tukee laajasti asukkaiden arkiliikunnan mahdollisuuksia.'),
  Q('Mikä esimerkki kuvaa kouluun liittyvää osallisuutta?', ['Opiskelijat päättävät välitilojen käytöstä', 'Opiskelijat lukevat valmiin päätöksen ilmoitustaululta', 'Opiskelijat kuulevat säännöt lukuvuoden alussa', 'Opiskelijat saavat tiedotteen tilojen aukiolosta'], 2, 'Osallisuuteen kuuluu mahdollisuus vaikuttaa itselle tärkeisiin yhteisiin asioihin.'),
  Q('Mitä koherenssin tunteen osaa kuvaa ajatus, että vaikeankin tehtävän eteen kannattaa nähdä vaivaa?', ['Mielekkyyttä', 'Hallittavuutta', 'Ymmärrettävyyttä', 'Ennustettavuutta'], 3, 'Mielekkyys tarkoittaa kokemusta siitä, että haasteeseen on arvokasta sitoutua.'),
  Q('Kahdessa kunnassa ikäryhmittäiset toimintarajoitteiden osuudet ovat samat, mutta kokonaisosuudet eroavat. Mikä voi selittää eron?', ['Erilainen ikärakenne', 'Kuntien erilainen pinta-ala sinänsä', 'Eri määrä ikäryhmiä samassa luokituksessa', 'Ikäryhmittäisten osuuksien ero'], 3, 'Kokonaisosuus painottuu sen mukaan, kuinka paljon kussakin ikäryhmässä on asukkaita.'),
  Q('Hyväksi terveytensä arvioivien osuus kasvaa ryhmässä A 60:stä 70 prosenttiin ja ryhmässä B 80:stä 85 prosenttiin. Mitä absoluuttiselle terveyserolle tapahtuu?', ['Se kapenee 5 prosenttiyksikköä', 'Se kasvaa 5 prosenttiyksikköä', 'Se kapenee 15 prosenttiyksikköä', 'Se säilyy 20 prosenttiyksikössä'], 3, 'Ryhmien välinen ero pienenee 20 prosenttiyksiköstä 15 prosenttiyksikköön.'),
]);
M('TE1', 2, [
  Q('Mitä aikomus tarkoittaa suunnitellun käyttäytymisen teoriassa?', ['Päätöstä pyrkiä tiettyyn toimintaan', 'Arviota ystävien suhtautumisesta', 'Käsitystä toiminnan vaikeudesta', 'Toiminnasta saatua aiempaa kokemusta'], 1, 'Aikomus kuvaa valmiutta ryhtyä tiettyyn tekoon.'),
  Q('Opiskelija pitää pyöräilyä miellyttävänä ja hyödyllisenä. Mitä suunnitellun käyttäytymisen teorian osaa hän kuvaa?', ['Asennetta', 'Subjektiivista normia', 'Koettua hallintaa', 'Toteutunutta toimintaa'], 1, 'Asenne kertoo, kuinka myönteisesti tai kielteisesti ihminen arvioi toimintaa.'),
  Q('Nuori pitää kuulovauriota vakavana mutta uskoo sen osuvan vain muihin. Mitä hän arvioi vähäiseksi terveysuskomusmallin mukaan?', ['Omaa alttiuttaan', 'Seurausten vakavuutta', 'Suojautumisen kustannuksia', 'Suojautumisen hyötyä'], 2, 'Koettu alttius kuvaa arviota siitä, kuinka todennäköisesti uhka koskee itseä.'),
  Q('Puhelimen muistutus saa opiskelijan pitämään ennalta suunnitellun tauon. Mikä muistutus on terveysuskomusmallissa?', ['Toimintavihje', 'Koettu este', 'Koettu vakavuus', 'Tulosodotus'], 2, 'Toimintavihje käynnistää teon, johon henkilö on jo valmis.'),
  Q('Nuori uskoo osaavansa valmistaa kasvisruokaa mutta epäilee, maistuisiko se perheelle. Mihin epävarmuus kohdistuu sosiaalis-kognitiivisessa teoriassa?', ['Tulosodotukseen', 'Omaan pystyvyyteen', 'Ruoanlaiton tekniseen taitoon', 'Toiminnan automaattisuuteen'], 3, 'Epävarmuus koskee toiminnan seurauksia eli perheen reaktiota, vaikka nuori luottaa taitoihinsa.'),
  Q('Kampanja lisää aikomusta pyöräillä, mutta pyörämatkojen määrä ei kasva. Mikä lisätieto auttaisi arvioimaan erityisesti toteuttamisen ulkoisia esteitä?', ['Onko reitillä turvallinen pyörätie?', 'Kuinka mukavana pyöräilyä pidetään?', 'Kuinka moni haluaisi pyöräillä lisää?', 'Miten ystävät suhtautuvat pyöräilyyn?'], 3, 'Reitin olosuhteet voivat rajoittaa aikomuksen toteutumista myönteisestä asenteesta huolimatta.'),
]);
M('TE1', 3, [
  Q('Mitä terveyteen liittyvä stigma tarkoittaa?', ['Kielteistä sosiaalista leimaa', 'Terveyspalvelun virallista nimeä', 'Henkilökohtaista terveystavoitetta', 'Kokemusta omasta toimintakyvystä'], 1, 'Leima voi liittyä esimerkiksi sairauteen ja johtaa syrjintään.'),
  Q('Mikä osoittaa terveysaiheisen kirjoittajan taloudellisen sidonnaisuuden käsiteltävään tuotteeseen?', ['Hän saa osuuden myynnistä', 'Hän tuntee alan tutkimushistoriaa', 'Hän on kokeillut tuotetta kerran', 'Hän julkaisee tekstin omalla nimellään'], 2, 'Myynnistä saatava korvaus luo kannustimen esittää tuote myönteisessä valossa.'),
  Q('Miksi suosittelualgoritmin tarjoamista liikuntavideoista ei voi arvioida luotettavasti oman ikäryhmän liikuntamääriä?', ['Sisältö valikoituu katseluhistorian mukaan', 'Videoissa esiintyy useita eri liikuntalajeja', 'Samaa videota voi katsella useilla laitteilla', 'Videoita julkaistaan eri vuorokaudenaikoina'], 2, 'Henkilökohtainen syöte ei edusta satunnaisotosta ikäryhmän arjesta.'),
  Q('Mikä esimerkki kuvaa terveyteen liittyvää digitaalista eriarvoisuutta?', ['Asiointi vaatii laitteen, jota ei ole', 'Käyttäjät valitsevat sovellukseen eri taustavärit', 'Saman sivuston tekstiä luetaan eri kellonaikoina', 'Palvelun käyttäjillä on erilaisia liikuntatavoitteita'], 2, 'Laitteiden tai käyttötaitojen puute voi vaikeuttaa sähköisten palvelujen käyttöä.'),
  Q('Mainos kertoo haitan riskin puolittuneen. Tutkimuksessa osuus laski kahdesta tapauksesta yhteen tuhatta kohti. Mikä oli absoluuttinen muutos?', ['0,1 prosenttiyksikköä', '0,5 prosenttiyksikköä', '1,0 prosenttiyksikköä', '50 prosenttiyksikköä'], 3, 'Yksi tapaus tuhannesta vastaa 0,1 prosenttiyksikköä, vaikka suhteellinen vähenemä on puolet.'),
  Q('Hyvinvointipalvelu julkaisee palautteista vain parhaat. Mikä vääristää julkaistujen arvioiden antamaa kuvaa?', ['Valikoiva raportointi', 'Vastaajien satunnainen valinta', 'Liian laaja vastausasteikko', 'Eri palvelujen hintavertailu'], 3, 'Kielteisten arvioiden jättäminen pois vääristää kokonaiskuvaa aineiston koosta riippumatta.'),
]);
M('TE1', 4, [
  Q('Mikä on esimerkki arkiliikunnasta?', ['Kävely kauppaan', 'Ohjattu uintiharjoitus', 'Kilpaottelun pelaaminen', 'Valmentajan vetämä kuntopiiri'], 1, 'Arkiliikuntaa kertyy tavallisten päivittäisten toimien yhteydessä.'),
  Q('Mikä erottaa täysjyväjauhon saman viljan ydinjauhosta?', ['Mukana ovat myös leseet ja alkio', 'Kaikki jyvän kuoriosat on poistettu', 'Jauho sisältää vain jyvän ydinosan', 'Jyvän alkio on korvattu tärkkelyksellä'], 2, 'Täysjyvätuotteessa ovat mukana jyvän kaikki olennaiset osat alkuperäisissä suhteissaan.'),
  Q('Miten unipaine tavallisesti muuttuu yhtäjaksoisen valveillaolon pitkittyessä?', ['Se kasvaa', 'Se pienenee tasaisesti', 'Se nollautuu keskipäivällä', 'Se pysyy muuttumattomana'], 2, 'Unipaine kertyy valveilla ollessa ja purkautuu nukkuessa.'),
  Q('Leivässä on 1,2 g suolaa sadassa grammassa. Kuinka paljon suolaa on kahdessa 25 gramman viipaleessa yhteensä?', ['0,6 g', '0,3 g', '1,2 g', '2,4 g'], 2, 'Viipaleet painavat yhteensä 50 grammaa, joten suolaa on puolet sadan gramman määrästä.'),
  Q('Opiskelija menee vuoteeseen klo 22.30, nukahtaa klo 23 ja herää klo 7. Yöllä hän on hereillä yhteensä 25 minuuttia. Mikä on toteutunut uniaika?', ['7 h 35 min', '8 h 05 min', '8 h 30 min', '7 h 05 min'], 3, 'Nukahtamisesta heräämiseen on kahdeksan tuntia, joista vähennetään yöllä valveilla vietetty aika.'),
  Q('Kaksi samankokoista opiskelijaa juoksee samaa vauhtia. Toiselle vauhti on 55 % ja toiselle 80 % omasta maksimaalisesta hapenottokyvystä. Mitä voidaan päätellä?', ['Toisen suhteellinen kuormitus on suurempi', 'Ensimmäinen juoksee pidemmän matkan minuutissa', 'Molempien suhteellinen kuormitus on sama', 'Toisen maksimaalinen hapenottokyky on varmasti suurempi'], 3, 'Suhteellinen kuormitus ilmaisee, kuinka suuren osuuden omasta enimmäiskapasiteetista suoritus vaatii.'),
]);
M('TE1', 5, [
  Q('Mitä sukupuoli-identiteetti kuvaa?', ['Omaa kokemusta sukupuolesta', 'Kiinnostusta tiettyä kumppania kohtaan', 'Yhteisön odotuksia pukeutumisesta', 'Toisten arviota henkilön ulkonäöstä'], 1, 'Sukupuoli-identiteetti tarkoittaa ihmisen sisäistä kokemusta omasta sukupuolestaan.'),
  Q('Mitä seksuaalikasvatuksessa tarkoitetaan turvataidoilla?', ['Rajojen tunnistamista ja avun hakemista', 'Kumppanin tunteiden ennustamista etukäteen', 'Kaikkien ristiriitojen välttämistä suhteessa', 'Toisten yksityisasioiden selvittämistä'], 2, 'Turvataidot auttavat tunnistamaan epämukavan tilanteen ja toimimaan omien rajojen mukaisesti.'),
  Q('Mikä esimerkki koskee nimenomaan sukupuolen ilmaisua?', ['Tapa tuoda sukupuolta esiin vaatetuksella', 'Kokemus romanttisesta kiinnostuksesta toiseen', 'Päätös mahdollisesta vanhemmuudesta', 'Toive seurustelusuhteen kestosta'], 2, 'Sukupuolta voi ilmaista esimerkiksi pukeutumisella, eleillä tai tyylillä.'),
  Q('Missä kysymyksessä ei oleteta, että vastaaja seurustelee, eikä oteta kantaa kumppanin sukupuoleen?', ['Onko sinulla tällä hetkellä kumppania?', 'Kuinka kauan olet seurustellut poikaystäväsi kanssa?', 'Milloin tapasit nykyisen kumppanisi?', 'Missä koulussa tyttöystäväsi opiskelee?'], 3, 'Avoin suhtautuminen antaa vastaajalle tilaa kuvata omaa elämäntilannettaan ilman valmiita oletuksia.'),
  Q('Kaveri kertoo luottamuksellisesti suuntautumisestaan. Toinen ystävä kysyy asiasta. Mikä parhaiten säilyttää kertojan päätösvallan?', ['Annan hänen kertoa itse, jos hän haluaa', 'Vahvistan tiedon vain lähimmille ystäville', 'Kerron asian, jos kysyjä lupaa vaieta', 'Annan vihjeitä vastaamatta suoraan'], 3, 'Jokainen saa itse päättää, kenelle kertoo suuntautumisestaan ja milloin.'),
  Q('Koulussa lisätään anonyymi kysymyskanava seksuaalikasvatukseen. Kysymysten määrä kaksinkertaistuu. Mikä tulkinta huomioi tiedonkeruutavan muutoksen?', ['Kysymisen kynnys saattoi madaltua', 'Tiedontarve kasvoi täsmälleen kaksinkertaiseksi', 'Opiskelijoiden tietotaso puolittui', 'Jokainen opiskelija kysyi aiempaa enemmän'], 3, 'Nimettömyys voi helpottaa arkaluonteisen asian esiin ottamista, vaikka tiedontarve säilyisi ennallaan.'),
]);
M('TE1', 6, [
  Q('Mitä jämäkkyys tarkoittaa vuorovaikutuksessa?', ['Omien rajojen ilmaisua muita kunnioittaen', 'Omasta mielipiteestä luopumista riidan välttämiseksi', 'Muiden puolesta päättämistä kiireen keskellä', 'Oman näkemyksen ajamista muiden toiveista riippumatta'], 1, 'Jämäkkyydessä omat ja toisten oikeudet otetaan huomioon yhtä aikaa.'),
  Q('Mikä kuvaa opiskeluryhmän psykologista turvallisuutta?', ['Virheistä uskaltaa puhua', 'Kaikki saavat saman arvosanan', 'Kaikki valitsevat samat tehtävät', 'Erilaisia mielipiteitä ei esitetä'], 2, 'Turvallisessa ryhmässä kysyminen ja erehtyminen eivät altista nöyryytykselle.'),
  Q('Mikä on ongelmakeskeinen hallintakeino, kun kaksi ryhmätyötapaamista on sovittu päällekkäin?', ['Neuvottelen uuden ajan', 'Rauhoitan hengitystäni', 'Kirjoitan tunteistani päiväkirjaan', 'Kuuntelen rentouttavaa musiikkia'], 2, 'Ongelmaan kohdistuva keino muuttaa suoraan kuormittavaa tilannetta.'),
  Q('Mikä erottaa yksinäisyyden omasta tahdosta vietetystä yksinolosta?', ['Kaivatun yhteyden puute', 'Yksin vietettyjen tuntien määrä', 'Ystävien lukumäärä puhelimessa', 'Asuinpaikan etäisyys koulusta'], 3, 'Yksinäisyys liittyy toivottujen ja toteutuvien ihmissuhteiden väliseen eroon.'),
  Q('Opiskelija pitää tauon tehtävistä mutta käy koko kävelyn ajan mielessään läpi keskeneräistä esseetä. Mikä palautumisen osa jää erityisesti puuttumaan?', ['Psykologinen irrottautuminen', 'Fyysinen etäisyys työpisteestä', 'Opiskeluasennon vaihtaminen', 'Tietokoneen käytön keskeytys'], 3, 'Psykologisessa irrottautumisessa myös ajatukset siirtyvät pois opiskelun vaatimuksista.'),
  Q('Lukio haluaa vähentää arviointiviikon kuormitusta muuttamalla sen rakenteita. Mikä toimi kohdistuu suoraan kuormituksen lähteeseen?', ['Opettajat porrastavat palautuspäivät', 'Opiskelijat seuraavat omaa vireystilaansa', 'Ryhmä harjoittelee tunteiden nimeämistä', 'Opiskelijat arvioivat omia vahvuuksiaan'], 3, 'Määräaikojen hajauttaminen vähentää tehtävien kasautumista samoille päiville.'),
]);

/* ---------- Historia ja yhteiskuntaoppi (3. erä, pakolliset kurssit, Codex) ---------- */
M('HI1', 1, [
  Q('Mistä vanhan hirren piirteestä voi päätellä, mitkä vuodet olivat puun kasvulle suotuisia?', ['Vuosirenkaiden leveydestä', 'Hirrenveistäjän puumerkistä', 'Puun kaatumissuunnasta', 'Rakennuksen pohjapiirroksesta'], 1, 'Hyvissä kasvuoloissa puu kasvattaa yleensä leveämmän vuosirenkaan.'),
  Q('Kolme lehteä julkaisi saman uutistoimiston sähkeen. Kuinka monta toisistaan riippumatonta kuvausta sähkeet tarjoavat?', ['Yhden', 'Kaksi', 'Kolme', 'Neljä'], 2, 'Kaikki versiot palautuvat samaan tekstiin.'),
  Q('Suljetusta rahakätköstä löytyy vuonna 1540 lyöty kolikko. Mitä kätkemisajasta tiedetään varmasti?', ['Aikaisintaan 1540', 'Viimeistään vuonna 1540', 'Täsmälleen vuonna 1540', 'Ennen vuoden 1540 alkua'], 3, 'Kolikko saattoi kiertää pitkään ennen kätkemistä.'),
  Q('Tutkija arvioi kylän lukutaitoa säilyneistä itse kirjoitetuista kirjeistä. Mikä vääristää arviota ylöspäin?', ['Kirjoitustaidottomat jäävät sivuun', 'Kirjepaperin hinta vaihteli vuosittain', 'Osa kirjeistä lähetettiin naapurikylään', 'Kirjeissä käytettiin paikallista murretta'], 3, 'Kirjoittajat ovat valikoitunut joukko, joten heidän taitonsa eivät edusta koko kylää.')
]);
M('HI1', 2, [
  Q('Mikä työväline sopi erityisesti viljan tähkien leikkaamiseen?', ['Sirppi', 'Kehruuvärttinä', 'Savikiekko', 'Jauhinkivi'], 1, 'Sirpin kaarevalla terällä katkaistiin viljan korsia.'),
  Q('Miksi viljaa oli helpompi kerätä verona kuin tuoretta maitoa?', ['Kuivattu vilja säilyi pitkään varastossa', 'Sitä saatiin jokaisena vuodenaikana', 'Sen kuljetus ei vaatinut astioita', 'Sen laatu pysyi aina samana'], 2, 'Viljan saattoi varastoida ja jakaa myöhemmin.'),
  Q('Kuivalla seudulla kasteluvesi haihtui pelloilta ilman kunnollista salaojitusta. Mikä saattoi heikentää satoja vähitellen?', ['Suolojen kertyminen pintamaahan', 'Pohjaveden jäätyminen', 'Humuskerroksen liiallinen kasvu', 'Ravinteiden huuhtoutuminen mereen'], 2, 'Haihtuva vesi jättää liuenneet suolat maahan, mikä vaikeuttaa kasvien vedensaantia.'),
  Q('Kylän eläinluista näkyy, että nuoria uroksia teurastettiin ja naaraita pidettiin pitkään elossa. Mitä tulkintaa havainto tukee?', ['Laumaa hoidettiin lisääntymistä varten', 'Kylässä pyydettiin vain vanhoja eläimiä', 'Karja hankittiin valmiiksi teurastettuna', 'Eläimet kuolivat kaikki samaan tulvaan'], 3, 'Lisääntymiskykyisten naaraiden säästäminen sopii suunnitelmalliseen karjanhoitoon.')
]);
M('HI1', 3, [
  Q('Mitä keskiajan kisälli oli jo suorittanut?', ['Oppipoikavaiheen', 'Mestarinäytteen', 'Yliopistotutkinnon', 'Ritarikoulutuksen'], 2, 'Kisälli oli ammattiin koulutettu käsityöläinen, joka saattoi myöhemmin edetä mestariksi.'),
  Q('Miksi raskaita viljalasteja kuljetettiin esimodernissa Euroopassa mieluiten vesitse?', ['Kuljetus maksoi vähemmän tonnia kohti', 'Vesireiteillä ei peritty lainkaan tulleja', 'Laivat liikkuivat ympäri vuoden jääoloista riippumatta', 'Vilja säilyi kosteassa paremmin kuin kuivassa'], 2, 'Yksi alus kantoi monen vaunukuorman verran tavaraa pienellä miehistöllä.'),
  Q('Miksi rutosta selvinneen maatyöläisen neuvotteluasema saattoi parantua Länsi-Euroopassa?', ['Työntekijöistä tuli pulaa monilla tiloilla', 'Viljelymaan tarjonta romahti', 'Peltojen työvoimatarve katosi', 'Rahan käyttö kiellettiin tiloilla'], 3, 'Työnantajat kilpailivat vähentyneestä työvoimasta, mikä loi painetta nostaa palkkoja.'),
  Q('Kaupungin tullitulo kaksinkertaistui, kun kiinteä maksu tynnyriltä kaksinkertaistui. Mitä tapahtui verotettujen tynnyrien määrälle?', ['Se pysyi ennallaan', 'Se kasvoi puolella', 'Se kaksinkertaistui', 'Se pieneni neljännekseen'], 3, 'Tulo jaettuna yksikkömaksulla antaa tynnyrimäärän, ja molemmat kasvoivat samassa suhteessa.')
]);
M('HI1', 4, [
  Q('Minkä nykyisen valtion alueella sijaitsee hopeakaivoksistaan tunnettu Potosí?', ['Bolivian', 'Argentiinan', 'Kolumbian', 'Meksikon'], 1, 'Andeilla sijaitseva Potosí oli Espanjan siirtomaavallan tärkeä hopeakeskus.'),
  Q('Miksi laivojen lähtöajat Intian valtamerellä riippuivat monsuuneista?', ['Tuulten suunta vaihtui kausittain', 'Merivirrat pysähtyivät koko kesäksi', 'Satamien vuorovesi lakkasi talvella', 'Meren suolapitoisuus esti talvipurjehdukset'], 2, 'Purjealukset hyödynsivät eri vuodenaikojen vallitsevia tuulia meno- ja paluumatkoilla.'),
  Q('Mikä osoittaa kauppakomppanian käyttäneen valtiolle tyypillistä valtaa Aasiassa?', ['Se solmi rauhansopimuksia hallitsijoiden kanssa', 'Se laski liikkeeseen osakkeita', 'Se vakuutti laivojensa lasteja', 'Se palkkasi paikallisia tulkkeja'], 3, 'Sodankäynti ja rauhasta sopiminen kuuluivat eräiden komppanioiden poikkeuksellisiin valtuuksiin.'),
  Q('Historioitsija laskee orjalaivojen perille tuomat ihmiset satamakirjoista. Mikä jää puuttumaan, jos hän arvioi näin Afrikasta laivoihin pakotettujen määrää?', ['Merimatkan aikana kuolleet', 'Perillä huutokaupatut', 'Plantaaseille siirretyt', 'Satamassa kirjatut lapset'], 3, 'Tuloluetteloihin kirjattiin elossa perille päässeet, joten lähtijöiden määrä oli suurempi.')
]);
M('HI1', 5, [
  Q('Minkä raaka-aineen kulutusta höyrykoneiden yleistyminen lisäsi erityisesti Britanniassa?', ['Kivihiilen', 'Raakaöljyn', 'Maakaasun', 'Luonnonkumin'], 1, 'Kivihiiltä poltettiin höyrykattiloiden lämmittämiseksi.'),
  Q('Miksi höyryvoimaan siirtyminen muutti kutomoiden sijaintia?', ['Kosken läheisyys menetti merkitystään', 'Työvoiman saatavuus menetti merkitystään', 'Tehtaiden oli siirryttävä jokien latvoille', 'Kutomot tarvitsivat suoran yhteyden merelle'], 2, 'Höyrykoneen käyttövoima saatiin polttoaineesta, joten tehdas voitiin sijoittaa myös tasamaalle.'),
  Q('Miksi lennätin kavensi saman tuotteen hintaeroja kaukana toisistaan sijaitsevissa satamissa?', ['Hintatieto kulki lastia nopeammin', 'Rahtimaksut yhtenäistettiin kaikkialla', 'Satamien valuutat sidottiin toisiinsa', 'Tullit poistuivat lennätinlinjojen varsilta'], 2, 'Kauppiaat saattoivat ohjata tavaraa nopeasti sinne, missä siitä maksettiin eniten.'),
  Q('Tehtaan tuotanto kolminkertaistui ja työtuntien määrä kaksinkertaistui. Miten tuntia kohti laskettu tuotanto muuttui?', ['Kasvoi 50 %', 'Kasvoi 100 %', 'Kasvoi 200 %', 'Pieneni 33 %'], 3, 'Tuotannon ja työtuntien suhde muuttui kertoimella 3/2 eli 1,5.')
]);
M('HI1', 6, [
  Q('Mitä lähtömaahan suuntautuvat siirtolaisten rahalähetykset ovat?', ['Ulkomailta kotiin lähetettyjä tuloja', 'Valtioiden välisiä kehitysyhteistyölainoja', 'Yritysten ulkomaille maksamia osinkoja', 'Keskuspankkien valuuttavarantojen siirtoja'], 1, 'Siirtolainen voi tukea lähtömaahan jäänyttä perhettään osalla ansioistaan.'),
  Q('Miten standardoitu merikontti nopeutti maailmankauppaa?', ['Koko kuorma vaihtoi kuljetusvälinettä kerralla', 'Jokainen tuote voitiin tullata erikseen satamassa', 'Laivojen ei tarvinnut enää pysähtyä määräsatamassa', 'Kontti mahdollisti merikuljetukset ilman nostureita'], 2, 'Sama kontti voitiin nostaa laivasta junaan tai kuorma-autoon purkamatta tavaroita.'),
  Q('Alueella syntyi 800 ja kuoli 1 000 ihmistä. Väkiluku kasvoi silti 100 hengellä. Mikä oli nettomuutto ilman tilastokorjauksia?', ['+300', '−300', '+100', '−100'], 3, 'Luonnollinen väestönmuutos oli −200, joten muuttovoittoa tarvittiin 300 henkeä.'),
  Q('Miksi väkiluku voi kasvaa vuosikymmeniä hedelmällisyyden laskettua uusiutumistasolle, vaikka muuttoliikettä ei ole?', ['Suuret ikäluokat tulevat vanhemmiksi', 'Jokainen ikäluokka jää edellistä pienemmäksi', 'Kuolemat ylittävät syntymät joka vuosi', 'Vanhusten osuus nousee heti yli puoleen'], 3, 'Nuori ikärakenne pitää syntyvien lasten määrän suurena suhteessa kuolemiin.')
]);
M('HI2', 1, [
  Q('Mikä aate korostaa eri maiden työläisten yhteisiä etuja yli valtiorajojen?', ['Internationalismi', 'Eristäytymispolitiikka', 'Merkantilismi', 'Monarkismi'], 1, 'Työväenliikkeen internationalismi painotti kansainvälistä solidaarisuutta.'),
  Q('Mitä valtio viestii kutsuessaan suurlähettiläänsä kotiin neuvotteluja varten heti kiistan puhjettua?', ['Se ilmaisee tyytymättömyyttä', 'Se tunnustaa vastapuolen aluevaatimukset', 'Se katkaisee pysyvästi kaikki suhteet', 'Se siirtää edustuston toiselle valtiolle'], 2, 'Lähettilään tilapäinen kotiinkutsu voi olla diplomaattinen protesti.'),
  Q('Valtiot suostuvat antamaan rajakiistan ulkopuolisen paneelin sitovasti ratkaistavaksi. Mitä menettelyä ne käyttävät?', ['Välimiesmenettelyä', 'Kahdenvälisiä neuvotteluja', 'Epävirallista sovittelua', 'Yksipuolista tunnustamista'], 2, 'Välimiesratkaisu sitoo osapuolia niiden tekemän sopimuksen nojalla.'),
  Q('Mikä erottaa kansalaisuuteen perustuvan kansakuntakäsityksen etnistä syntyperää painottavasta näkemyksestä?', ['Jäsenyyden perustana on poliittinen yhteisö', 'Yhteinen sukuhistoria ratkaisee jäsenyyden', 'Vain yksi äidinkieli hyväksytään kansakunnan rajaksi', 'Jäsenyys periytyy yksinomaan biologisilta vanhemmilta'], 3, 'Kansalaisnationalismissa eri taustoista tulevat ihmiset voivat kuulua samaan kansakuntaan.')
]);
M('HI2', 2, [
  Q('Minkä maan siirtomaa nykyinen Indonesia pääosin oli ennen itsenäistymistään?', ['Alankomaiden', 'Espanjan', 'Portugalin', 'Ranskan'], 2, 'Aluetta kutsuttiin Alankomaiden Itä-Intiaksi.'),
  Q('Miten epäsuora siirtomaahallinto toimi käytännössä?', ['Valtaa käytettiin paikallisten päälliköiden kautta', 'Kaikki virat varattiin emämaasta tuleville virkamiehille', 'Siirtomaa päätti ulkopolitiikastaan itsenäisesti', 'Hallinto luovutettiin naapurivaltion parlamentille'], 2, 'Siirtomaavalta hyödynsi paikallisia valtarakenteita ja muokkasi niitä omiin tarkoituksiinsa.'),
  Q('Miksi asumuksista rahana peritty vero lisäsi siirtomaissa palkkatyöhön hakeutumista?', ['Omavaraistalous ei tuottanut käteistä', 'Vero vapautti palkkatyöläiset kaikista maksuista', 'Palkkatyö oli ainoa sallittu maanomistuksen muoto', 'Vero voitiin maksaa vain työnantajan maataloustuotteina'], 3, 'Veron maksamiseen tarvittiin rahaa, jota saattoi hankkia myymällä työpanostaan.'),
  Q('Siirtomaan rautatiet yhdistivät kaivokset rannikkoon, mutta sisämaan kaupungit jäivät erilleen. Mitä kartta tukee vahvimmin?', ['Verkko palveli raaka-ainevientiä', 'Verkko tasasi alueiden välisiä tuloeroja', 'Suurin osa asukkaista työskenteli kaivoksissa', 'Matkustajaliikenne tuotti rahtia enemmän'], 3, 'Ratojen päätepisteet kertovat kuljetusten suunnasta, mutta kannattavuutta kartta ei osoita.')
]);
M('HI2', 3, [
  Q('Mikä valtio syntyi tšekkien ja slovakkien yhteiseksi tasavallaksi vuonna 1918?', ['Tšekkoslovakia', 'Jugoslavia', 'Itävalta-Unkari', 'Neuvostoliitto'], 1, 'Tšekkoslovakia perustettiin Habsburgien monarkian hajotessa.'),
  Q('Mitä Brest-Litovskin rauha maaliskuussa 1918 merkitsi Venäjälle?', ['Venäjä vetäytyi ensimmäisestä maailmansodasta', 'Se liittyi keskusvaltoihin', 'Se palautti keisarin valtaan', 'Se sai Puolan takaisin hallintaansa'], 2, 'Bolševikkihallitus hyväksyi suuret aluemenetykset päästäkseen irti sodasta.'),
  Q('Miten Saksan vuoden 1933 valtalaki heikensi parlamentarismia?', ['Hallitus saattoi säätää lakeja ohi valtiopäivien', 'Presidentin oli alistettava päätökset kansanäänestykseen', 'Osavaltiot saivat veto-oikeuden hallituksen esityksiin', 'Valtiopäivät alkoivat nimittää kaikki hallituksen jäsenet'], 3, 'Laki antoi Hitlerin hallitukselle lainsäädäntövaltaa ja joudutti diktatuurin rakentamista.'),
  Q('Miten 1930-luvun laman aikainen hintojen lasku vaikutti velalliseen, jonka nimellisvelka säilyi ennallaan?', ['Velan reaaliarvo kasvoi', 'Velan nimellisarvo pieneni', 'Velan reaaliarvo pieneni', 'Velan korkoprosentti nollautui'], 3, 'Deflaatiossa samalla rahasummalla saa aiempaa enemmän hyödykkeitä, joten kiinteän velan ostovoima kasvaa.')
]);
M('HI2', 4, [
  Q('Mitä elintarvikekortilla osoitettiin sota-ajan säännöstelyssä?', ['Oikeus ostaa määräannos', 'Vapautus kaikista ostomaksuista', 'Oikeus myydä tavaraa ulkomaille', 'Todistus suoritetusta työpalvelusta'], 1, 'Kortti rajasi ostettavaa määrää, ja tuotteista maksettiin yleensä myös rahalla.'),
  Q('Mitä natsien perustamat juutalaisgetot olivat miehitetyssä Puolassa?', ['Pakkoasumiseen määrättyjä kaupunginosia', 'Vapaaehtoisesti perustettuja maatalousyhteisöjä', 'Puolueettomien valtioiden ylläpitämiä turva-alueita', 'Sodan päätyttyä rakennettuja pakolaiskeskuksia'], 2, 'Natsit eristivät juutalaisia ahtaisiin gettoihin, joista monia vietiin tuhoamisleireille.'),
  Q('Miksi Varsovan geton kansannousu vuonna 1943 on tärkeä holokaustin historian tulkinnalle?', ['Se osoittaa vainottujen järjestäneen vastarintaa', 'Se osoittaa Saksan vetäytyneen Puolasta jo vuonna 1943', 'Se kertoo liittoutuneiden vapauttaneen geton asukkaat', 'Se osoittaa pakkosiirtojen loppuneen kaikkialla Euroopassa'], 2, 'Geton asukkaat vastustivat sen lopullista tyhjentämistä äärimmäisen vaikeissa oloissa.'),
  Q('Miksi natsihallinnon asiakirjan sanaa ”uudelleensijoitus” on verrattava kuljetusluetteloihin ja todistajanlausuntoihin?', ['Kiertoilmaus saattoi peittää joukkomurhan', 'Viranomaiset kirjasivat vain vapaaehtoisia muuttoja', 'Sanan merkitys oli sama jokaisessa asiakirjassa', 'Käännösvirhe voidaan todistaa vain henkilömääriä vertaamalla'], 3, 'Määränpäät ja silminnäkijöiden kuvaukset auttavat selvittämään, mitä hallinnon käyttämä ilmaus käytännössä tarkoitti.')
]);
M('HI2', 5, [
  Q('Mihin maahan Neuvostoliitto lähetti joukkoja joulukuussa 1979 pitkän sodan alkaessa?', ['Afganistaniin', 'Tšekkoslovakiaan', 'Jugoslaviaan', 'Pohjois-Koreaan'], 1, 'Neuvostoliiton sotilaallinen väliintulo Afganistanissa kiristi suurvaltasuhteita.'),
  Q('Miksi Nixonin Kiinan-vierailu vuonna 1972 huolestutti Neuvostoliittoa?', ['Kaksi sen kilpailijaa lähentyi toisiaan', 'Kiina liittyi tuolloin Atlantin liittoon', 'Yhdysvallat tunnusti Taiwanin itsenäisyyden', 'Kiina sai vierailun ansiosta YK:n jäsenyyden'], 2, 'Kiinan ja Neuvostoliiton välirikko avasi Yhdysvalloille tilaisuuden lähentyä Kiinaa.'),
  Q('Miksi Länsi-Berliinin asema oli maantieteellisesti poikkeuksellinen DDR:n perustamisen jälkeen?', ['DDR ympäröi sitä joka puolelta', 'Se ulottui molemmille puolille Saksan länsirajaa', 'Se muodosti yhteisen rajan Puolan kanssa', 'Se oli osa Neuvostoliiton Itämeren rannikkoa'], 3, 'Länsivaltojen hallitsemia sektoreita ympäröi Itä-Saksan alue.'),
  Q('Itäeurooppalainen ryhmä julkaisi luettelon oman hallituksensa rikkomista Helsingin päätösasiakirjan sitoumuksista. Millä tavoin se haastoi hallituksen?', ['Se vetosi hallituksen omiin lupauksiin', 'Se käytti kansainvälisen tuomioistuimen tuomiovaltaa', 'Se järjesti sitovan kansanäänestyksen sopimuksesta', 'Se peruutti valtion jäsenyyden Varsovan liitossa'], 3, 'Ihmisoikeussitoumukset tarjosivat toisinajattelijoille julkisen vertailukohdan vallanpitäjien toimille.')
]);
M('HI2', 6, [
  Q('Mistä valtiosta Bangladesh itsenäistyi vuonna 1971?', ['Pakistanista', 'Intiasta', 'Britanniasta', 'Indonesiasta'], 1, 'Nykyinen Bangladesh tunnettiin aiemmin Itä-Pakistanina.'),
  Q('Miten Portugalin neilikkavallankumous vuonna 1974 vaikutti Afrikkaan?', ['Portugalin siirtomaavalta purkautui nopeasti', 'Portugali liitti Angolan ensimmäistä kertaa alueisiinsa', 'Portugalin siirtomaat siirrettiin Espanjan hallintaan', 'Etelä-Afrikka luopui samana vuonna apartheidista'], 2, 'Diktatuurin kaatuminen vauhditti muun muassa Angolan ja Mosambikin itsenäistymistä vuonna 1975.'),
  Q('Miksi monet Afrikan valtiot kannattivat siirtomaa-aikaisten rajojen säilyttämistä itsenäistyttyään?', ['Uusista rajoista pelättiin syntyvän sotia', 'Rajat noudattivat tarkasti kaikkia kielialueita', 'Rajat takasivat jokaiselle maalle oman merisataman', 'Rajojen säilyttäminen oli YK-jäsenyyden ehdoton ehto'], 2, 'Rajojen laaja avaaminen neuvotteluille olisi voinut synnyttää kilpailevia aluevaatimuksia.'),
  Q('Miksi öljyntuottajamaiden yhteistyö 1970-luvulla haastoi käsitystä maailman jakautumisesta vain kahteen valtakeskukseen?', ['Raaka-aineen hallinta toi neuvotteluvoimaa', 'Kaikki öljyntuottajat liittyivät samaan sotilasliittoon', 'Öljyntuottajat ottivat haltuunsa YK:n turvallisuusneuvoston', 'Molemmat suurvallat luopuivat omasta energiantuotannostaan'], 3, 'Tuottajamaat pystyivät vaikuttamaan teollisuusmaiden talouteen säätelemällä tarjontaa.')
]);
M('HI3', 1, [
  Q('Mistä kaupungista pääkaupunki siirrettiin Helsinkiin vuonna 1812?', ['Turusta', 'Viipurista', 'Porvoosta', 'Hämeenlinnasta'], 2, 'Turku oli ollut Suomen hallinnon keskus ennen Helsingin valintaa.'),
  Q('Mitä vuoden 1856 Saimaan kanava helpotti?', ['Puutavaran vientiä Viipurin kautta', 'Junaliikennettä Helsingistä Pietariin', 'Matkustajaliikennettä Päijänteeltä Turkuun', 'Malmin tuontia Perämereltä Oulujoelle'], 2, 'Kanava avasi Saimaan vesistöstä kuljetusreitin Suomenlahdelle.'),
  Q('Mitä vuoden 1899 suuren adressin kerääjät tavoittelivat?', ['Keisarin päätöksen muuttamista', 'Suomen liittymistä takaisin Ruotsiin', 'Säätyvaltiopäivien korvaamista senaatilla', 'Suomen itsenäisyyden tunnustamista'], 3, 'Allekirjoittajat vetosivat keisariin helmikuun manifestin peruuttamiseksi.'),
  Q('Miksi vuoden 1907 eduskuntavaalien tulos antaa säätyvaltiopäiviä paremman kuvan tilattoman väestön poliittisista valinnoista?', ['Äänioikeus ulottui myös maattomiin', 'Tilattomille varattiin oma eduskuntaryhmä', 'Jokaisen äänestäjän ammatti merkittiin vaalilippuun', 'Maanomistajat menettivät oikeuden asettua ehdolle'], 3, 'Yleinen äänioikeus toi aiemmin syrjään jääneitä ryhmiä vaaleihin, vaikka yksittäisen äänestäjän valinta säilyi salassa.')
]);
M('HI3', 2, [
  Q('Mikä oli punaisten hallituksen nimi vuonna 1918?', ['Kansanvaltuuskunta', 'Itsenäisyyssenaatti', 'Valtioneuvosto', 'Eduskunnan puhemiesneuvosto'], 1, 'Kansanvaltuuskunta johti punaisten hallintoa sisällissodan aikana.'),
  Q('Miten Suomen eduskunnan asema muuttui 15.11.1917?', ['Se otti korkeimman vallan Suomessa itselleen', 'Se luovutti valtansa kuninkaalle', 'Se siirsi lainsäädännön kenraalikuvernöörille', 'Se hyväksyi uuden tasavaltalaisen hallitusmuodon'], 2, 'Eduskunta ratkaisi kysymyksen korkeimmasta vallasta ennen joulukuun itsenäisyysjulistusta.'),
  Q('Miksi Venäjän viljatoimitusten vaikeutuminen kärjisti Suomessa vuoden 1917 kriisiä?', ['Leipäviljaa tarvittiin tuontina', 'Suomi oli erikoistunut viljan jälleenvientiin', 'Viljanviljely oli Suomessa lailla kielletty', 'Venäjä osti koko Suomen viljasadon'], 3, 'Kotimainen tuotanto ei riittänyt kattamaan kulutusta, joten tuonnin supistuminen pahensi elintarvikepulaa.'),
  Q('Mitä eroa oli Suomen ensimmäisen presidentin valinnalla ja vuoden 1925 presidentinvaalilla?', ['Vuonna 1919 valinnan teki eduskunta', 'Vuonna 1919 presidentin nimitti senaatti', 'Vuonna 1925 käytettiin suoraa kansanvaalia', 'Vuonna 1925 valinnan teki korkein oikeus'], 3, 'Eduskunta valitsi Ståhlbergin poikkeusjärjestelyllä, ja vuonna 1925 valitsijamiehet valitsivat Relanderin.')
]);
M('HI3', 3, [
  Q('Mikä puolue jatkoi Lapuan liikkeen poliittista perintöä?', ['IKL', 'Maalaisliitto', 'Edistyspuolue', 'RKP'], 1, 'Isänmaallinen kansanliike perustettiin vuonna 1932.'),
  Q('Mitä Lex Kallio vuodelta 1922 pyrki edistämään?', ['Tilattomien maansaantia', 'Kaupunkien vuokrasääntelyä', 'Metsien siirtämistä valtiolle', 'Maatilojen yhdistämistä suurtiloiksi'], 2, 'Asutuslaki helpotti uusien pientilojen perustamista maaseudun tilattomalle väestölle.'),
  Q('Miten Suomen vuoden 1931 kansanäänestys vaikutti kieltolain kumoamiseen?', ['Se antoi eduskunnalle tiedon äänestäjien kannasta', 'Se kumosi lain ääntenlaskennan päättyessä', 'Se siirsi päätöksen jokaiselle kunnalle erikseen', 'Se velvoitti presidentin hajottamaan eduskunnan'], 2, 'Kansanäänestys oli neuvoa-antava, joten lain muuttaminen edellytti eduskunnan päätöstä.'),
  Q('Mitä vuoden 1930 kommunistilakien vaikutusta on syytä pohtia verrattaessa eduskuntavaalien puoluekannatusta eri vuosina?', ['Ehdolle pääsyä rajoitettiin', 'Vaalipiirien rajat poistettiin', 'Äänioikeus sidottiin varallisuuteen', 'Äänestäminen muutettiin pakolliseksi'], 3, 'Kommunistien toiminnan estäminen kavensi vaalien vaihtoehtoja, joten ääniosuudet eivät suoraan mittaa mielipiteiden muutosta.')
]);
M('HI3', 4, [
  Q('Mihin maahan valtaosa suomalaisista sotalapsista lähetettiin?', ['Ruotsiin', 'Tanskaan', 'Norjaan', 'Britanniaan'], 1, 'Ruotsalaisperheet ottivat vastaan suurimman osan Suomesta turvaan lähetetyistä lapsista.'),
  Q('Mitä tammikuun kihlaus vuonna 1940 muutti työmarkkinoilla?', ['Työnantajat tunnustivat ammattiliitot neuvotteluosapuoliksi', 'Valtio otti pysyvästi vastuulleen teollisuuden palkanmaksun', 'Ammattiliitot sulautettiin työnantajien keskusjärjestöön', 'Eduskunta määräsi kaikille aloille yhteisen tuntipalkan'], 2, 'Työnantajien keskusliitto hyväksyi järjestäytyneen työväen neuvottelukumppaniksi talvisodan aikana.'),
  Q('Miksi rintamakirjeiden vaikeneminen vaikeista kokemuksista ei yksin osoita, ettei niitä ollut?', ['Kirjoittaja saattoi säästää läheisiään', 'Kaikki kirjeet laadittiin sodan päätyttyä', 'Vain upseereilla oli oikeus lähettää postia', 'Kenttäposti kuljetti ainoastaan virallisia tiedotteita'], 3, 'Itsesensuuri ja kirjeiden tarkastus vaikuttivat siihen, mitä kotiin kerrottiin.'),
  Q('Mikä tehtävä liittoutuneiden valvontakomissiolla oli Suomessa vuosina 1944–1947?', ['Valvoa välirauhanehtojen toteutusta', 'Päättää Suomen tulevasta hallitusmuodosta', 'Laatia Suomen puolesta Pariisin rauhanehdot', 'Toimia eduskunnan toisena kamarina'], 3, 'Neuvostoliiton johtama komissio seurasi Suomen velvoitteiden täyttämistä Pariisin rauhan voimaantuloon asti.')
]);
M('HI3', 5, [
  Q('Mihin maailmanjärjestöön Suomi hyväksyttiin vuonna 1955?', ['YK:hon', 'Kansainliittoon', 'Euroopan neuvostoon', 'Euroopan yhteisöihin'], 1, 'Suomesta tuli Yhdistyneiden kansakuntien jäsen joulukuussa 1955.'),
  Q('Miten Kekkosen presidenttikauden jatkamisesta päätettiin vuonna 1973?', ['Eduskunta jatkoi kautta poikkeuslailla', 'Valitsijamiehet pidensivät kautta', 'Hallitus antoi väliaikaisen asetuksen', 'Kansalaiset äänestivät jatkosta suoraan'], 2, 'Poikkeuslaki jatkoi kautta neljällä vuodella ilman vuoden 1974 presidentinvaalia.'),
  Q('Miksi vuoden 1973 EEC-vapaakauppasopimus kiinnosti erityisesti Suomen metsäteollisuutta?', ['Se helpotti pääsyä länsimarkkinoille', 'Se takasi kiinteän hinnan kaikelle paperille', 'Se teki markasta yhteisön virallisen valuutan', 'Se poisti kilpailun ruotsalaisten viejien kanssa'], 2, 'Tullien aleneminen auttoi suomalaisia yrityksiä kilpailemaan Länsi-Euroopan markkinoilla.'),
  Q('Miksi osallistuminen YK:n rauhanturvatoimintaan sopi Suomen kylmän sodan puolueettomuuspolitiikkaan?', ['Se mahdollisti yhteistyön sotilasliittojen ulkopuolella', 'Se velvoitti Suomen puolustamaan kaikkia länsivaltoja', 'Se antoi Suomelle pysyvän paikan turvallisuusneuvostossa', 'Se siirsi Suomen ulkopolitiikan johdon YK:n pääsihteerille'], 3, 'YK:n kautta Suomi pystyi osallistumaan kansainväliseen kriisinhallintaan ja korostamaan puolueettomuuttaan.')
]);
M('HI3', 6, [
  Q('Mikä vuonna 1948 käyttöön otettu etuus tasasi lasten elatuksesta aiheutuvia kustannuksia?', ['Lapsilisä', 'Vanhempainraha', 'Kotihoidon tuki', 'Opintoraha'], 2, 'Lapsilisää alettiin maksaa lapsiperheille sodan jälkeisenä aikana.'),
  Q('Miten kunnallisen päivähoidon laajeneminen 1970-luvulta lähtien vaikutti työelämään?', ['Se helpotti pienten lasten vanhempien ansiotyötä', 'Se teki osa-aikatyöstä lakisääteistä kaikille vanhemmille', 'Se siirsi päivähoidon järjestämisen kokonaan työnantajille', 'Se poisti oikeuden jäädä kotiin hoitamaan lasta'], 2, 'Päivähoitopaikka helpotti työn ja perheen yhteensovittamista etenkin naisille.'),
  Q('Miksi suuret ikäluokat lisäsivät ensin koulumenojen ja myöhemmin eläkemenojen kasvupainetta?', ['Samat suuret ikäluokat varttuivat koululaisista eläkeläisiksi', 'Suuret ikäluokat syntyivät tasaisesti koko vuosisadan ajan', 'Koulumenot ja eläkemenot määräytyivät samasta veroprosentista', 'Eläkeikä ja koulun aloitusikä laskivat samaa tahtia'], 3, 'Sodan jälkeen syntyneiden suuret vuosiluokat tarvitsivat eri palveluja ja etuuksia eri vuosikymmeninä.'),
  Q('Kunnan maatilojen määrä puolittui, mutta viljelty kokonaisala säilyi. Miten tilojen keskimääräinen peltoala muuttui?', ['Se kaksinkertaistui', 'Se pieneni puoleen', 'Se kasvoi neljänneksen', 'Se säilyi ennallaan'], 3, 'Sama peltoala jakautui puolta pienemmälle tilamäärälle, mikä kuvaa maatalouden rakennemuutosta.')
]);
M('YH1', 1, [
  Q('Mitä pendelöinti kuntien välillä tarkoittaa?', ['Työssäkäyntiä asuinkunnan ulkopuolella', 'Pysyvää muuttoa toiseen maakuntaan', 'Vapaa-ajan viettoa kesämökkikunnassa', 'Opiskelua kahdessa oppilaitoksessa'], 1, 'Pendelöijän työpaikka ja vakituinen koti sijaitsevat eri kunnissa.'),
  Q('Miten yhden hengen asuntokuntien yleistyminen voi vaikuttaa asuntojen kysyntään väkiluvun pysyessä ennallaan?', ['Saman väestön asuttamiseen tarvitaan enemmän asuntoja', 'Asuntoja tarvitaan vähemmän', 'Asuntojen tarve pysyy väistämättä samana', 'Suurten perheasuntojen tarve kaksinkertaistuu'], 2, 'Kun asunnossa asuu keskimäärin vähemmän ihmisiä, sama väestö tarvitsee enemmän asuntoja.'),
  Q('Kaupungin pienituloiset keskittyvät harvoille asuinalueille, vaikka heidän osuutensa koko kaupungissa ei muutu. Mikä voimistuu?', ['Asuinalueiden sosioekonominen segregaatio', 'Sukupolvien välinen liikkuvuus', 'Väestön luonnollinen kasvu', 'Kuntien välinen muuttoliike'], 3, 'Segregaatio tarkoittaa väestöryhmien alueellista eriytymistä.'),
  Q('Kunnassa on 8 000 työpaikkaa ja 10 000 työllistä asukasta. Mitä voidaan päätellä, kun kullakin työllisellä on yksi työpaikka?', ['Vähintään 2 000 käy muualla töissä', 'Tasan 2 000 kuntalaista on työttömänä', 'Kuntaan saapuu töihin tasan 2 000 ihmistä', 'Kaikki paikalliset työpaikat ovat kuntalaisilla'], 3, 'Vaikka kaikki kunnan työpaikat olisivat omilla asukkailla, 2 000 työllistä tarvitsisi työpaikan muualta.')
]);
M('YH1', 2, [
  Q('Mitä vapautta käytät perustaessasi muiden kanssa luonnonsuojeluyhdistyksen?', ['Yhdistymisvapautta', 'Elinkeinovapautta', 'Liikkumisvapautta', 'Uskonnonvapautta'], 1, 'Yhdistymisvapauteen kuuluu oikeus perustaa yhdistys ilman ennakkolupaa.'),
  Q('Miksi viranomaisen kielteisen päätöksen perustelut ovat hakijalle tärkeitä?', ['Niiden avulla voi arvioida muutoksenhaun tarvetta', 'Ne takaavat hakijalle myönteisen ratkaisun valitusasteessa', 'Ne korvaavat mahdollisuuden hakea päätökseen muutosta', 'Ne poistavat päätökseen liittyvät lakisääteiset määräajat'], 2, 'Perusteluista hakija näkee, mihin seikkoihin ratkaisu nojautuu.'),
  Q('Mikä perusoikeus suojaa myös henkilön päätöstä jäädä uskonnollisten yhdyskuntien ulkopuolelle?', ['Uskonnon ja omantunnon vapaus', 'Oikeus omaan kieleen ja kulttuuriin', 'Oikeus maksuttomaan perusopetukseen', 'Oikeus yksityiseen omaisuuteen'], 2, 'Uskonnonvapauteen kuuluu myös oikeus olla kuulumatta uskonnolliseen yhdyskuntaan.'),
  Q('Kunta harkitsee koko torin sulkemista, vaikka vaarallinen kohta voitaisiin eristää aidalla yhtä tehokkaasti. Mitä periaatetta lievemmän keinon valinta toteuttaa?', ['Suhteellisuusperiaatetta', 'Julkisuusperiaatetta', 'Taannehtivan sääntelyn kieltoa', 'Tuomioistuinten riippumattomuutta'], 3, 'Viranomaisen toimenpiteen tulee olla oikeassa suhteessa tavoiteltuun päämäärään.')
]);
M('YH1', 3, [
  Q('Mikä on esimerkki julkisesta hyvinvointipalvelusta rahana maksettavan etuuden sijaan?', ['Kouluterveydenhuolto', 'Yleinen asumistuki', 'Vanhempainpäiväraha', 'Työkyvyttömyyseläke'], 1, 'Kouluterveydenhuollossa oppilas saa esimerkiksi terveystarkastuksen.'),
  Q('Mitä eri kotitalouksien tulojen vertailussa tavoitellaan jakamalla tulot kulutusyksiköillä?', ['Kotitalouden koon huomioimista', 'Kaikkien tulojen muuttamista verottomiksi', 'Alueiden hintaerojen poistamista', 'Kotitalouksien velkamäärien selvittämistä'], 2, 'Yhdessä asuvat voivat jakaa kuluja, joten kahden hengen talous ei tarvitse kaksinkertaisia tuloja samaan elintasoon.'),
  Q('Mitä sukupuolten vaakasuora eriytyminen työmarkkinoilla tarkoittaa?', ['Keskittymistä eri ammatteihin', 'Etenemistä eri tahtiin saman alan johtoon', 'Eri palkkaa täsmälleen samasta tehtävästä', 'Eroja saman ammatin työpäivien pituudessa'], 3, 'Vaakasuora eriytyminen näkyy ammattialojen välillä, pystysuora eri hierarkiatasoilla.'),
  Q('Kahdessa kunnassa on yhtä monta lääkäriä asukasta kohden. Miksi palvelujen tosiasiallinen saavutettavuus voi silti erota?', ['Matka vastaanotolle voi olla eri pituinen', 'Sama suhdeluku takaa yhtä pitkät odotusajat', 'Sama suhdeluku edellyttää samaa asukaslukua', 'Lääkärien määrä määrittää kunnan pinta-alan'], 3, 'Pitkät etäisyydet ja heikot liikenneyhteydet voivat vaikeuttaa palvelun käyttöä.')
]);
M('YH1', 4, [
  Q('Mitä vaalikaudella tarkoitetaan eduskunnan yhteydessä?', ['Eduskunnan toimikautta', 'Ennakkoäänestyksen kestoa', 'Puolueen kampanja-aikaa', 'Äänten tarkastuslaskennan aikaa'], 1, 'Vaalikausi on ajanjakso, jolle eduskunta valitaan.'),
  Q('Miksi äänestäjälle ei voida antaa toista ääntä korkeakoulututkinnon perusteella eduskuntavaaleissa?', ['Jokaisella äänestäjällä on yhtäläinen äänioikeus', 'Äänestäminen tapahtuu salassa', 'Ehdokkaat asetetaan vaalipiireittäin', 'Äänet lasketaan suhteellisella tavalla'], 2, 'Yhtäläinen äänioikeus antaa kullekin äänestäjälle yhden äänen.'),
  Q('Ehdokas saa enemmän henkilökohtaisia ääniä kuin toisen puolueen läpi päässyt ehdokas samassa vaalipiirissä. Miten tämä on mahdollista ilman vaaliliittoja?', ['Myös listan kokonaisäänet vaikuttavat', 'Puoluejohto ratkaisee ehdokkaiden järjestyksen', 'Ennakkoäänet painavat vähemmän kuin vaalipäivän äänet', 'Ensikertalaiset tarvitsevat suuremman äänimäärän'], 2, 'Listan äänimäärä ja ehdokkaan sija listallaan määräävät vertausluvun.'),
  Q('Kannatusmittauksessa puolueen tulos nousee 18 prosentista 19 prosenttiin. Molempien arvioiden virhemarginaali on kaksi prosenttiyksikköä. Mitä voi päätellä?', ['Muutos voi johtua otantavirheestä', 'Puolue saa varmasti yhden lisäpaikan', 'Todellinen kannatus on varmasti kasvanut', 'Kannatus nousi täsmälleen yhden prosentin'], 3, 'Pieni ero kahden otoksen välillä voi syntyä satunnaisvaihtelusta.')
]);
M('YH1', 5, [
  Q('Mikä asiakirja kokoaa uuden hallituksen yhteiset poliittiset tavoitteet?', ['Hallitusohjelma', 'Valtion tilinpäätös', 'Valiokunnan mietintö', 'Eduskunnan työjärjestys'], 2, 'Hallituspuolueet sopivat keskeisistä tavoitteistaan hallitusneuvotteluissa.'),
  Q('Mitä eduskunta ratkaisee tavallisen lakiehdotuksen toisessa käsittelyssä?', ['Hyväksytäänkö vai hylätäänkö ehdotus', 'Mihin valiokuntaan ehdotus ensin lähetetään', 'Ketkä asiantuntijat kutsutaan ensimmäiseen kuulemiseen', 'Miten yksittäiset pykälät muotoillaan uudelleen'], 2, 'Sisällöstä päätetään ensimmäisessä käsittelyssä, joten toisessa ratkaistaan ehdotuksen kohtalo kokonaisuutena.'),
  Q('Puolue vaatii kansanedustajaansa äänestämään ryhmän mukana. Mikä on edustajan oikeudellinen asema?', ['Hän saa äänestää ryhmää vastaan', 'Hän menettää paikkansa poiketessaan ryhmän kannasta', 'Hänen äänensä mitätöidään ryhmän pyynnöstä', 'Hänen on pyydettävä puhemieheltä poikkeuslupa'], 3, 'Ryhmäkuri on poliittista, ja perustuslaki turvaa kansanedustajan riippumattomuuden.'),
  Q('Miksi talousarvion rinnalla tarvitaan tilinpäätös julkisten varojen käytön arviointiin?', ['Siitä näkyvät toteutuneet tulot ja menot', 'Se antaa luvan periä uusia veroja takautuvasti', 'Se vahvistaa seuraavan vaalikauden määrärahat', 'Se korvaa kaikki aiemmat talousarviopäätökset'], 3, 'Talousarvio kertoo suunnitelmasta, ja tilinpäätös mahdollistaa toteuman vertailun siihen.')
]);
M('YH1', 6, [
  Q('Mitä vetoomuksen allekirjoittaja yleensä ilmaisee?', ['Tukensa esitetylle vaatimukselle', 'Suostumuksensa yhdistyksen jäsenyyteen', 'Sitoutumisensa vaaliehdokkuuteen', 'Valtuutuksen käyttää äänioikeuttaan'], 1, 'Vetoomuksella osoitetaan päättäjille, että asialla on kannattajia.'),
  Q('Mihin kuvahaun käyttö auttaa, kun somessa leviää kuva väitetysti tämän päivän tapahtumasta?', ['Löytämään kuvan aiempia julkaisuja', 'Selvittämään kaikkien kuvattujen suostumuksen', 'Varmistamaan kuvaajan poliittisen kannan', 'Todistamaan jokaisen kuvatekstin oikeaksi'], 2, 'Vanhempi julkaisu voi paljastaa, että aito kuva on liitetty väärään tapahtumaan.'),
  Q('Verkkolehden avoimessa kyselyssä 90 % vastaajista kannattaa aloitetta. Mikä estää tuloksen suoran yleistämisen kaikkiin kuntalaisiin?', ['Vastaajat valikoituivat itse', 'Kyselyssä oli vain kaksi vastausvaihtoehtoa', 'Tulokset ilmoitettiin prosenttiosuuksina', 'Vastaajat saattoivat lukea aloitteen ennen vastaamista'], 3, 'Asiasta kiinnostuneet voivat osallistua muita aktiivisemmin, vaikka vastauksia tulisi paljon.'),
  Q('Mainos näyttää työttömyyden muutoksen 7 prosentista 8 prosenttiin pylväillä, joiden asteikko alkaa 6,9 prosentista. Miten esitys vaikuttaa tulkintaan?', ['Pylväiden pituusero liioittelee muutosta', 'Muutos näyttää pienemmältä kuin nollasta alkavalla asteikolla', 'Työttömien lukumäärä voidaan päätellä suoraan pylväistä', 'Prosenttiyksikön muutos muuttuu prosentiksi asteikon vuoksi'], 3, 'Katkaistu asteikko tekee jälkimmäisestä pylväästä moninkertaisen ensimmäiseen verrattuna.')
]);
M('YH2', 1, [
  Q('Mikä seuraavista on varantosuure eli mitataan tiettynä ajankohtana?', ['Tilin saldo', 'Kuukauden palkka', 'Vuoden kulutus', 'Viikon myynti'], 1, 'Saldo kertoo rahan määrän hetkellä, kun taas tulot ja menot kertyvät ajanjakson aikana.'),
  Q('Miksi käytetyn polkupyörän myynti naapurille ei sellaisenaan kasvata tämän vuoden BKT:tä?', ['Pyörä on jo tuotettu aiemmin', 'Käteismaksuja ei kirjata kansantalouteen', 'Polkupyörät luokitellaan välituotteiksi', 'Kotitaloudet eivät voi myydä tavaroita'], 2, 'Omistajanvaihdos ei merkitse uuden tavaran tai palvelun tuotantoa.'),
  Q('Leipomo ostaa jauhot 40 eurolla ja myy leivät 100 eurolla. Muita välituotteita tai tuoteveroja ei ole. Paljonko leipomon arvonlisäys on?', ['60 €', '140 €', '100 €', '40 €'], 2, 'Tuotoksen arvosta vähennetään käytettyjen välituotteiden arvo eli 100 − 40 = 60 euroa.'),
  Q('Osa maan työttömistä lopettaa työnhaun ja siirtyy työvoiman ulkopuolelle. Miten työttömyysaste muuttuu, jos muita muutoksia ei tapahdu?', ['Se laskee', 'Se nousee', 'Se pysyy ennallaan', 'Se nousee sataan prosenttiin'], 3, 'Työttömien osuus työvoimasta pienenee, kun työvoimasta poistuu vain työttömiä.')
]);
M('YH2', 2, [
  Q('Millä termillä kuvataan omaisuutta, joka on helppo muuttaa rahaksi?', ['Likvidi', 'Velkainen', 'Hajautettu', 'Kiinteäkorkoinen'], 1, 'Likvidi omaisuus voidaan muuttaa nopeasti rahaksi ilman huomattavaa hinnanalennusta.'),
  Q('Nettotulot ovat 1 200 euroa ja menot 1 050 euroa kuussa. Kuinka suuri osuus nettotuloista jää säästöön?', ['12,5 %', '14,3 %', '15,0 %', '87,5 %'], 2, 'Säästöön jää 150 euroa eli 150/1 200 = 0,125 nettotuloista.'),
  Q('Vakuutus korvaa vahingon kokonaan 200 euron omavastuun ylittävältä osalta. Paljonko vakuutusyhtiö maksaa 750 euron vahingosta?', ['550 €', '750 €', '950 €', '200 €'], 3, 'Omavastuu jää vakuutetulle, joten korvaus on 750 − 200 euroa.'),
  Q('Sijoituksen arvo laskee ensin 20 % ja nousee sitten 20 %. Mikä on kokonaismuutos?', ['−4 %', '+4 %', '0 %', '−8 %'], 3, 'Sadasta eurosta jää ensin 80 euroa, josta 20 prosentin nousu vie arvon 96 euroon.')
]);
M('YH2', 3, [
  Q('Mikä nimitys kuvaa markkinoita, joilla on vain yksi ostaja ja monta myyjää?', ['Monopsoni', 'Oligopoli', 'Duopoli', 'Monopolistinen kilpailu'], 1, 'Monopsonissa ostovoima keskittyy yhdelle ostajalle.'),
  Q('Kahvila alentaa kahvin hintaa, eikä mikään muu muutu. Miten ilmiö esitetään kahvin kysyntäkäyrällä?', ['Siirtymänä pitkin käyrää', 'Koko käyrän siirtymänä oikealle', 'Koko käyrän siirtymänä vasemmalle', 'Kysyntäkäyrän muuttumisena pystysuoraksi'], 2, 'Tuotteen oman hinnan muutos vaikuttaa kysyttyyn määrään samalla kysyntäkäyrällä.'),
  Q('Mitä seuraa sitovasta tasapainohinnan ylittävästä vähimmäishinnasta tavallisessa kilpailumallissa?', ['Syntyy ylitarjontaa', 'Syntyy liikakysyntää', 'Kysytty määrä kasvaa', 'Tarjottu määrä pienenee'], 2, 'Korkealla hinnalla tuottajat tarjoavat enemmän kuin ostajat haluavat ostaa.'),
  Q('Kysyntä ja tarjonta kasvavat yhtä aikaa. Mitä tavanomaisessa mallissa voidaan päätellä uudesta tasapainosta, jos muutosten suuruutta ei tiedetä?', ['Määrä kasvaa', 'Hinta nousee varmasti', 'Hinta laskee varmasti', 'Määrä pysyy ennallaan'], 3, 'Molemmat siirtymät lisäävät tasapainomäärää, mutta niiden hintavaikutukset ovat vastakkaiset.')
]);
M('YH2', 4, [
  Q('Mikä on leipomon muuttuva kustannus, kun leipää valmistetaan tilausten mukaan?', ['Jauhokulut', 'Kiinteä kuukausivuokra', 'Vuosittainen jäsenmaksu', 'Kiinteä vakuutusmaksu'], 2, 'Valmistusmäärän kasvaessa tarvitaan enemmän jauhoja.'),
  Q('Miksi voitollinen yritys voi joutua maksuvaikeuksiin?', ['Asiakkaiden laskut erääntyvät vasta omien maksujen jälkeen', 'Yrityksen myyntitulot saadaan heti käteisenä', 'Kaikki asiakkaat maksavat ennen eräpäivää', 'Yrityksen kaikki ostot maksetaan jälkikäteen'], 2, 'Myynti voi näkyä tuloksessa jo ennen kuin asiakkaiden maksut ovat käytettävissä laskuihin.'),
  Q('Yrityksen kiinteät kulut ovat 600 euroa kuussa. Tuotteen myyntihinta on 25 euroa ja muuttuva yksikkökulu 15 euroa. Montako tuotetta on myytävä kuussa nollatulokseen?', ['60', '40', '24', '100'], 3, 'Yksi tuote kattaa kiinteitä kuluja 10 eurolla, joten 600/10 = 60.'),
  Q('Yrityksen tuotanto kasvaa 10 %, mutta työtunnit lisääntyvät 20 %. Mitä tapahtuu työn tuottavuudelle?', ['Se laskee noin 8 %', 'Se kasvaa noin 10 %', 'Se laskee tasan 10 %', 'Se kasvaa noin 32 %'], 3, 'Tuotanto työtuntia kohti muuttuu kertoimella 1,10/1,20 eli noin 0,917.')
]);
M('YH2', 5, [
  Q('Mistä on kyse, kun yritys laskee liikkeeseen uusia osakkeita sijoittajien merkittäviksi?', ['Osakeannista', 'Osingonjaosta', 'Yrityssaneerauksesta', 'Joukkolainan lyhennyksestä'], 1, 'Osakeannilla yritys voi hankkia omaa pääomaa.'),
  Q('Miksi aiemmin liikkeeseen lasketun kiinteäkorkoisen joukkolainan hinta yleensä laskee markkinakorkojen noustessa?', ['Uudet lainat tarjoavat parempaa korkoa', 'Vanhan lainan sovitut korkomaksut pienenevät', 'Vanhan lainan takaisinmaksupäivä aikaistuu', 'Liikkeeseenlaskija vaihtaa lainan osakkeiksi'], 2, 'Vanhan lainan hinnan täytyy laskea, jotta sen tuotto vastaisi uusien vastaavan riskin lainojen tuottoa.'),
  Q('Maa A voi tuottaa päivässä joko 4 konetta tai 8 tonnia viljaa, maa B joko 3 konetta tai 3 tonnia viljaa. Kummalla on suhteellinen etu koneissa ja miksi?', ['B:llä, sillä se luopuu tonnista konetta kohti', 'A:lla, sillä se valmistaa päivässä enemmän koneita', 'A:lla, sillä sen viljantuotanto on suurempaa', 'B:llä, sillä se luopuu kolmesta tonnista konetta kohti'], 3, 'Yksi kone maksaa menetettynä viljana B:lle yhden tonnin ja A:lle kaksi tonnia.'),
  Q('Suomalainen yritys saa kolmen kuukauden kuluttua maksun dollareina. Mitä se varmistaa sopimalla jo nyt dollarien myynnistä tuolloin kiinteään eurokurssiin?', ['Sovitun dollarimaksun arvon euroissa sen toteutuessa', 'Asiakkaan maksukyvyn eräpäivään asti', 'Tuotteen kysynnän seuraavaksi vuodeksi', 'Hyödyn kaikista dollarin vahvistumisista'], 3, 'Valuuttatermiini lukitsee vaihtokurssin, mutta asiakkaan maksukykyyn se ei vaikuta.')
]);
M('YH2', 6, [
  Q('Mikä on esimerkki julkisesta investoinnista?', ['Uuden sillan rakentaminen', 'Vanhuuseläkkeen maksaminen', 'Valtionvelan koron maksaminen', 'Toimeentulotuen maksaminen'], 1, 'Silta kartuttaa julkista pääomaa ja palvelee useita vuosia.'),
  Q('Valtion vuotuinen alijäämä pienenee viidestä miljardista kahteen miljardiin. Mitä velalle tapahtuu, jos vain alijäämä muuttaa velkaa?', ['Velka kasvaa kaksi miljardia', 'Velka pienenee kolme miljardia', 'Velka kasvaa viisi miljardia', 'Velka pienenee kaksi miljardia'], 2, 'Pienempikin alijäämä lisää velkaa, vaikka velkaantuminen hidastuu.'),
  Q('Velka kasvaa 2 % ja nimellinen BKT 5 %. Miten velkasuhde muuttuu?', ['Velkasuhde pienenee', 'Velkasuhde suurenee', 'Se pysyy samana', 'Se kasvaa kolme prosenttiyksikköä'], 2, 'Jakaja kasvaa osoittajaa nopeammin, joten velan suhde BKT:hen laskee.'),
  Q('Miksi osa kotimaisen elvytyksen kysyntävaikutuksesta voi kohdistua ulkomaille?', ['Lisätuloilla ostetaan tuontitavaroita', 'Kotitaloudet säästävät kaikki lisätulonsa', 'Valtio lyhentää kotimaisia lainojaan', 'Yritykset palkkaavat paikallisia työntekijöitä'], 3, 'Tuontiin kohdistuva lisäkysyntä kasvattaa tuotantoa ulkomailla ja pienentää kotimaista kerroinvaikutusta.')
]);
M('YH3', 1, [
  Q('Mikä on esimerkki kulttuurisesta globalisaatiosta?', ['Korealaisen popmusiikin maailmanlaajuinen suosio', 'Kansainvälisen rahtiliikenteen polttoainekulujen kasvu', 'Valtioiden välisten tullimaksujen alentaminen', 'Ulkomaisen pääoman virtaaminen kotimaan pörssiin'], 1, 'Musiikin leviäminen yli kieli- ja valtiorajojen on kulttuuristen vaikutteiden leviämistä.'),
  Q('Miten rannikkokaupungin tulvapuiston rakentaminen liittyy ilmastopolitiikkaan, kun tavoitteena on vähentää tulvavahinkoja?', ['Se on ilmastonmuutokseen sopeutumista', 'Se on päästökauppaa', 'Se on hiilensidonnan mittaamista', 'Se on päästöjen kompensointia'], 2, 'Sopeutumisella vähennetään muuttuvien ilmasto-olojen aiheuttamia haittoja.'),
  Q('Maa tuo kaikki vaatteensa ulkomailta. Mihin vaatteiden valmistuspäästöt kirjataan kulutusperusteisessa laskennassa, jos vaatteet ostetaan kotitalouksien käyttöön?', ['Kuluttajien asuinmaahan', 'Tehtaiden sijaintimaahan', 'Raaka-aineen alkuperämaahan', 'Kuljetusyhtiön kotimaahan'], 3, 'Kulutusperusteinen laskenta kohdistaa tuotantoketjun päästöt loppukulutukseen myös tuontitavaroiden osalta.'),
  Q('Kahvin maailmanmarkkinahinta romahtaa. Mikä tekee yhden vientikasvin varassa olevasta maasta erityisen haavoittuvan?', ['Muut vientitulot eivät tasaa menetystä', 'Vientitulojen lasku alentaa automaattisesti tuontihintoja', 'Kotimainen kulutus korvaa viennin aina täysimääräisesti', 'Kahvin hinnan lasku vahvistaa väistämättä maan valuuttaa'], 3, 'Viennin yksipuolisuus altistaa maan valuuttatulot yhden tuotteen hintavaihtelulle.')
]);
M('YH3', 2, [
  Q('Mikä YK:n erityisjärjestö tunnetaan maailmanperintöluettelosta?', ['Unesco', 'Unicef', 'Maailmanpankki', 'Kansainvälinen työjärjestö'], 1, 'Unescon maailmanperintösopimus edistää kulttuuri- ja luonnonperinnön suojelua.'),
  Q('Mikä erityispiirre erottaa Kansainvälisen työjärjestön ILO:n monista muista kansainvälisistä järjestöistä?', ['Työntekijät ja työnantajat osallistuvat hallitusten rinnalla', 'Jokaisella jäsenvaltiolla on pysyvä veto-oikeus kaikissa asioissa', 'Vain kansainväliset yritykset voivat lähettää kokousedustajia', 'Jäsenyys edellyttää kuulumista yhteiseen valuutta-alueeseen'], 2, 'ILO:n kolmikantaisessa rakenteessa ovat mukana hallitukset sekä työnantajien ja työntekijöiden edustajat.'),
  Q('Mitä ratifiointi tarkoittaa, kun kansainvälinen sopimus edellyttää allekirjoituksen jälkeen erillistä ratifiointia?', ['Valtio vahvistaa sitoutumisensa sopimukseen', 'Valtio ehdottaa neuvottelukumppaneille uutta sopimustekstiä', 'Valtio päättää yksipuolisesti sopimuksen muiden osapuolten puolesta', 'Valtio kääntää allekirjoitetun tekstin kansalliskielilleen'], 2, 'Ratifioinnilla valtio ilmaisee kansainvälisesti suostumuksensa tulla sopimuksen sitomaksi.'),
  Q('Valtiot hyväksyvät yhteisen mutta oikeudellisesti sitomattoman suosituksen. Miten se voi vaikuttaa valtioiden toimintaan?', ['Muiden valtioiden esimerkki voi luoda vertaispainetta', 'Suositus kumoaa ristiriitaiset kansalliset lait', 'Suositus synnyttää automaattisen sakkomaksun', 'Tuomioistuimet soveltavat sitä aina lain sijasta'], 3, 'Poliittisen maineen merkitys voi kannustaa toimimaan yhteisesti sovitulla tavalla.')
]);
M('YH3', 3, [
  Q('Mitkä kaksi maata liittyivät EU:hun samana päivänä kuin Suomi?', ['Ruotsi ja Itävalta', 'Ruotsi ja Tanska', 'Norja ja Islanti', 'Itävalta ja Unkari'], 2, 'Suomi, Ruotsi ja Itävalta liittyivät unioniin vuoden 1995 alussa.'),
  Q('Miten vuoden 1979 vaalit muuttivat Euroopan parlamentin yhteyttä kansalaisiin?', ['Kansalaiset valitsivat edustajat ensi kertaa suoraan', 'Jäsenmaiden hallitukset alkoivat nimetä edustajat vaalien jälkeen', 'Parlamentin paikat jaettiin ensimmäistä kertaa tasan jäsenmaille', 'Kansalliset parlamentit saivat yksinoikeuden edustajien valintaan'], 2, 'Aiemmin kansalliset parlamentit olivat nimenneet edustajat keskuudestaan.'),
  Q('Miten Euroopan yhdentymisen syveneminen eroaa laajentumisesta?', ['Yhteinen päätösvalta kasvaa', 'Jäsenmaiden lukumäärä kasvaa', 'Unionin maantieteellinen alue kasvaa', 'Uusia valtioita hyväksytään jäseniksi'], 3, 'Syvenemisessä yhteistyö tiivistyy esimerkiksi uuden yhteisen politiikan myötä.'),
  Q('Miksi Länsi-Saksan ottaminen mukaan Euroopan yhdentymiseen oli merkittävä muutos ensimmäisen maailmansodan jälkeiseen rauhanjärjestelyyn verrattuna?', ['Entinen vihollinen sai osan yhteisestä päätösvallasta', 'Saksan teollisuus siirrettiin kokonaan Ranskan omistukseen', 'Saksa suljettiin pysyvästi Euroopan talousyhteistyön ulkopuolelle', 'Saksan yhdistyminen asetettiin kaiken yhteistyön ennakkoehdoksi'], 3, 'Tasavertainen osallistuminen yhteisiin toimielimiin sitoi entiset viholliset pitkäjänteiseen yhteistyöhön.')
]);
M('YH3', 4, [
  Q('Miten europarlamentaarikot ensisijaisesti ryhmittyvät parlamentin poliittisiin ryhmiin?', ['Poliittisten näkemysten mukaan', 'Jäsenvaltioiden väkiluvun mukaan', 'Edustajien äidinkielen perusteella', 'Jäsenmaiden liittymisvuoden perusteella'], 1, 'Poliittisissa ryhmissä toimii samansuuntaisesti ajattelevia edustajia eri maista.'),
  Q('Mitä EU:n lainsäädännön kolmikantaneuvotteluissa eli trilogeissa tavoitellaan?', ['Kaikille osapuolille sopivaa säädöstekstiä', 'Kolmen uuden jäsenmaan hyväksymistä', 'Kolmen tuomarin yhteistä päätöstä', 'Perussopimusten automaattista muuttamista'], 2, 'Parlamentin, neuvoston ja komission edustajat hakevat epävirallisesti ratkaisua, jonka lainsäätäjät voivat hyväksyä.'),
  Q('EU:n ehdotukselle ei löydy toimivaltaperustaa perussopimuksista. Mikä periaate estää unionia toimimasta pelkän poliittisen kannatuksen nojalla?', ['Annetun toimivallan periaate', 'Päätöksenteon avoimuusperiaate', 'Jäsenvaltioiden vilpittömän yhteistyön periaate', 'Kansalaisten yhdenvertaisuuden periaate'], 3, 'Unioni voi toimia vain jäsenvaltioiden sille perussopimuksissa antaman toimivallan rajoissa.'),
  Q('EU voi säännellä asiaa, mutta ehdotettu velvoite ylittää selvästi sen, mikä tavoitteen saavuttamiseksi tarvitaan. Mitä periaatetta arvioidaan?', ['Suhteellisuusperiaatetta', 'Äänestäjien yhdenvertaisuutta', 'Tuomioistuinten riippumattomuutta', 'Unionin oikeuden ensisijaisuutta'], 3, 'Suhteellisuusperiaate rajaa unionin toimien sisällön ja muodon siihen, mikä on tarpeen tavoitteen saavuttamiseksi.')
]);
M('YH3', 5, [
  Q('Mihin EU:n Horisontti Eurooppa -ohjelma keskittyy?', ['Tutkimukseen ja innovointiin', 'Maatilojen suoriin tulotukiin', 'Ulkomaankaupan tullien keräämiseen', 'Yhteisvaluutan kurssin vakauttamiseen'], 1, 'Ohjelmasta rahoitetaan esimerkiksi usean maan korkeakoulujen yhteisiä tutkimushankkeita.'),
  Q('Mille hankkeelle EU:n LIFE-ohjelma sopisi tavoitteidensa perusteella parhaiten?', ['Suoluonnon ennallistamiselle', 'Vaalipiirien uudelleenjaolle', 'Valtionvelan jälleenrahoitukselle', 'Pankkien välisen maksuliikenteen valvonnalle'], 2, 'LIFE tukee ympäristöön, luonnonsuojeluun ja ilmastoon liittyviä hankkeita.'),
  Q('Miksi ympäristöhaittoja aiheuttavan tuotannon päästöoikeudella voi olla kustannus yritykselle, vaikka se sai oikeuden ilmaiseksi?', ['Käytetyn oikeuden voisi muuten myydä', 'Ilmaiseksi saadusta oikeudesta peritään aina ostohinta', 'Oikeuden käyttäminen kaksinkertaistaa tuotteen veron', 'Käyttämätön oikeus on automaattisesti arvoton'], 2, 'Myyntikelpoisen oikeuden käyttö merkitsee mahdollisesta myyntitulosta luopumista.'),
  Q('EU-maa haluaa rahoittaa oman lentoyhtiönsä tappioita julkisilla varoilla. Miksi myös muiden jäsenmaiden yritykset voivat olla asiasta kiinnostuneita?', ['Valikoiva tuki voi vääristää kilpailua', 'Kaikki EU-maat joutuvat maksamaan tuen tasaosuuksin', 'Tuki siirtää lentoyhtiön automaattisesti unionin omistukseen', 'Tuki poistaa muiden lentoyhtiöiden liikennöintioikeudet'], 3, 'EU:n valtiontukisäännöillä rajoitetaan julkisista varoista annettavia perusteettomia kilpailuetuja.')
]);
M('YH3', 6, [
  Q('Mitä inhimillisen turvallisuuden näkökulmasta tarkastellaan ensisijaisesti?', ['Ihmisten elinoloja ja arjen turvallisuutta', 'Valtion rajojen kokonaispituutta', 'Suurvaltojen keskinäistä arvojärjestystä', 'Kansantalouden vientiosuutta'], 1, 'Inhimillinen turvallisuus tarkastelee esimerkiksi toimeentulon ja elinympäristön uhkia yksilön näkökulmasta.'),
  Q('Kaupunki palauttaa palvelunsa nopeasti myrskyn jälkeen ja muuttaa toimintatapojaan kokemusten pohjalta. Mitä ominaisuutta tämä kuvaa?', ['Resilienssiä', 'Omavaraisuusastetta', 'Poliittista polarisaatiota', 'Kansainvälistä eristäytymistä'], 2, 'Resilienssiin kuuluu kyky selviytyä häiriöistä, palautua ja sopeutua.'),
  Q('Miksi turvallisuudentunne voi heiketä, vaikka tilastoitu rikollisuus vähenee?', ['Näkyvä uutisointi voi lisätä huolta', 'Turvallisuudentunne lasketaan suoraan rikostilastoista', 'Jokainen uutinen vastaa yhtä uutta rikostapausta', 'Rikollisuuden väheneminen kasvattaa aina uhrien määrää'], 3, 'Koettuun turvallisuuteen vaikuttaa myös se, kuinka helposti uhkaavat tapahtumat palautuvat mieleen.'),
  Q('Tulva keskeyttää liikenteen, minkä vuoksi kauppojen toimitukset viivästyvät ja kouluruokailua joudutaan muuttamaan. Mitä ilmiötä tapahtumaketju kuvaa?', ['Häiriön ketjuuntumista', 'Palvelujen alueellista eriytymistä', 'Kysynnän kausivaihtelua', 'Hallinnon toimivallan siirtymistä'], 3, 'Yhden toiminnon häiriö voi levitä siitä riippuvaisiin palveluihin.')
]);

/* ---------- Maantiede GE1 ja ÄI8 luku 6 (3. erä, Claude) ---------- */
M('GE1', 1, [
  Q('Mitä paikkatiedon päällekkäisanalyysissä tehdään?', ['yhdistetään eri karttatasoja, esim. tulva-alue ja asutus', 'muutetaan paperikartta digitaaliseksi skannaamalla', 'lasketaan kahden pisteen välinen linnuntie', 'valitaan kartalle sopiva värimaailma'], 2, 'Kun tasot asetetaan päällekkäin, nähdään esimerkiksi, montako taloa sijaitsee tulvariskialueella.'),
  Q('Mitä paikkatietoaineistossa ominaisuustieto kertoo?', ['mitä kohteesta tiedetään, esim. tien nimi', 'kohteen tarkat koordinaatit kartalla', 'kartan projektion ja mittakaavan', 'satelliittikuvan ottohetken kellonajan'], 2, 'Paikkatiedossa on sijaintitieto (missä) ja ominaisuustieto (mitä kohteesta tiedetään).'),
  Q('Mitä saavutettavuuskartta (esim. matka-aikavyöhykkeet) kuvaa?', ['kuinka nopeasti kohteeseen pääsee eri paikoista', 'kuinka paljon kohteessa on asukkaita', 'kuinka korkealla kohde on merenpinnasta', 'kuinka vanha kohteen rakennuskanta on'], 2, 'Saavutettavuus kuvaa matka-aikaa tai -kustannusta. Sitä käytetään esim. palveluverkon ja joukkoliikenteen suunnittelussa.'),
  Q('Mitä Suomessa käytetty koordinaattijärjestelmä ETRS-TM35FIN on?', ['tasokoordinaatisto, jossa sijainti on metreinä', 'maailmanlaajuinen leveys- ja pituusasteikko', 'Maanmittauslaitoksen karttalehtien numerointi', 'satelliittipaikannuksen tarkkuusluokitus'], 3, 'ETRS-TM35FIN on Suomen virallinen tasokoordinaattijärjestelmä, jossa sijainti ilmaistaan metreinä pohjois- ja itäkoordinaatteina.')
]);
M('GE1', 2, [
  Q('Mitä tarkoittaa hiilidioksidiekvivalentti?', ['eri kaasujen lämmitysvaikutus muutettuna hiilidioksidiksi', 'ilmakehän hiilidioksidipitoisuus miljoonasosina', 'metsän sitoman hiilen määrä hehtaaria kohti', 'fossiilisten polttoaineiden hiilipitoisuus'], 2, 'Ekvivalentti kertoo, paljonko hiilidioksidia tarvittaisiin saman lämmitysvaikutuksen aikaansaamiseen.'),
  Q('Miksi lumi- ja jääpeitteen väheneminen voimistaa lämpenemistä?', ['tumma pinta imee enemmän auringon säteilyä', 'jää sitoo hiilidioksidia ilmakehästä', 'sulamisvesi lisää pilvisyyttä kaikkialla', 'lumi tuottaa itse lämpöä talvella'], 2, 'Albedo pienenee, kun vaalea lumi ja jää vaihtuvat tummaan maahan tai veteen, ja pinta lämpenee lisää.'),
  Q('Mikä ilmiö vaikuttaa ilmastoon lyhytaikaisesti viilentävästi?', ['suuri tulivuorenpurkaus', 'metsäkato tropiikissa', 'ikiroudan sulaminen', 'merijään väheneminen'], 2, 'Purkauksen rikkiyhdisteet muodostavat yläilmakehään hiukkasia, jotka heijastavat auringonvaloa takaisin avaruuteen vuoden tai parin ajan.'),
  Q('Mitä merten happamoituminen tarkoittaa?', ['meriveden pH laskee, kun se liuottaa hiilidioksidia', 'merien suolapitoisuus kasvaa jäätiköiden sulaessa', 'merivedestä haihtuu happea ilmakehään', 'merien pintavesi kylmenee syvyydessä'], 3, 'Mereen liukeneva hiilidioksidi muodostaa hiilihappoa. Happamuus haittaa esimerkiksi korallien ja simpukoiden kalkkikuorten kasvua.')
]);
M('GE1', 3, [
  Q('Miksi metsäpalokausi pitenee monilla alueilla?', ['helteet ja kuivuus kuivattavat kasvillisuutta', 'metsät tiivistyvät ja kosteus lisääntyy', 'salamointi on vähentynyt koko maailmassa', 'sademäärät kasvavat kaikkina vuodenaikoina'], 2, 'Lämpenevä ilmasto kuivattaa maaperää ja kasvillisuutta pidempään, jolloin palot syttyvät ja leviävät helpommin.'),
  Q('Mikä erottaa jokitulvan rannikkotulvasta?', ['jokitulva johtuu sateista tai lumen sulamisesta', 'jokitulva syntyy aina myrskyn nostamasta merivedestä', 'rannikkotulvat ovat Suomessa yleisin tulvatyyppi', 'jokitulva ei voi koskaan uhata asutusta'], 2, 'Jokitulvat johtuvat runsaista sateista tai sulamisvesistä. Rannikkotulvissa myrsky ja matalapaine nostavat merenpintaa.'),
  Q('Mikä on helleaallon suurin terveysriski Suomessa?', ['iäkkäiden ja pitkäaikaissairaiden kuolleisuus kasvaa', 'auringonpistos on yleisin syy kuolemiin', 'pakkaskausien tauti-epidemiat lisääntyvät', 'nuorten urheilijoiden vammat yleistyvät'], 2, 'Pitkät helleaallot lisäävät kuolleisuutta erityisesti ikääntyneillä ja sydän- ja verisuonisairailla.'),
  Q('Miksi soiden ojittaminen voi lisätä tulvahuippuja alajuoksulla?', ['vesi virtaa ojia pitkin nopeammin vesistöihin', 'ojat keräävät sadevettä pysyvästi maaperään', 'ojitettu maa sitoo enemmän vettä kuin suo', 'ojitus nostaa pohjaveden pintaa vähitellen'], 3, 'Luonnontilainen suo pidättää vettä kuin sieni. Ojat johtavat sen nopeasti pois, jolloin virtaamahuiput kasvavat.')
]);
M('GE1', 4, [
  Q('Mikä seuraavista on esimerkki maankäytön sopeutumisesta tulvariskiin?', ['uusia taloja ei kaavoiteta tulva-alueelle', 'kaupunki siirtyy sähköbusseihin', 'tehdas ostaa päästöoikeuksia', 'kotitaloudet vaihtavat ledlamppuihin'], 2, 'Sopeutuminen vähentää muutoksen haittoja. Sähköbussit, päästökauppa ja energiansäästö ovat hillintää.'),
  Q('Mitä tarkoittaa hiilen sidonta maaperään viljelyssä?', ['kasvipeitteisyys ja kerääjäkasvit lisäävät maan hiiltä', 'pellot kynnetään useasti, jotta hiili vapautuu', 'lannoitteet poltetaan hiilidioksidiksi pelloilla', 'pellot jätetään talveksi kokonaan paljaiksi'], 2, 'Kun maa on kasvipeitteinen ja juuria on paljon, orgaanista ainesta ja hiiltä kertyy maaperään.'),
  Q('Mitä tarkoittaa hiilivuoto (carbon leakage)?', ['tuotanto ja päästöt siirtyvät maihin, joissa sääntely on löysempää', 'metsän hiilivarasto vapautuu kerralla palossa', 'hiilidioksidi karkaa talteenottovarastosta', 'kasvihuonekaasu siirtyy merestä ilmakehään'], 3, 'Jos päästöjä hinnoitellaan vain osassa maailmaa, tuotantoa voi siirtyä muualle. EU:n hiilitulli pyrkii estämään tätä.'),
  Q('Miksi sähköautot eivät yksin ratkaise liikenteen ilmastovaikutusta?', ['päästöt riippuvat sähkön tuotantotavasta ja valmistuksesta', 'sähköautot kuluttavat enemmän energiaa kuin bensa-autot', 'sähköautoista ei synny valmistuksessa päästöjä', 'sähköverkko ei voi koskaan ladata autoja'], 2, 'Sähköauton ilmastohyöty riippuu sähkön tuotannosta ja akkujen valmistuksesta. Myös liikkumistarpeen vähentäminen vaikuttaa.')
]);
M('GE1', 5, [
  Q('Mitä tarkoittaa väestöllinen ikkuna (demographic dividend)?', ['työikäisten osuus on suuri, mikä voi tukea talouskasvua', 'eläkeläisten osuus kasvaa nopeammin kuin työikäisten', 'syntyvyys nousee uudelleen vaurastumisen jälkeen', 'maahanmuutto kääntää väestön kasvuun'], 3, 'Kun syntyvyys laskee, lapsia on vähemmän ja työikäisiä paljon. Jos työpaikkoja ja koulutusta on, talous voi kasvaa nopeasti.'),
  Q('Millainen on väestöpyramidi maassa, jossa syntyvyys on pitkään ollut korkea?', ['leveä alaosa ja kapea huippu', 'kapea alaosa ja leveä huippu', 'lähes yhtä leveä kaikissa ikäryhmissä', 'leveä keskiosa ja kapea alaosa'], 1, 'Korkea syntyvyys tuottaa paljon lapsia, ja pyramidi on tyvestä leveä. Ikääntyvässä maassa alaosa kapenee.'),
  Q('Mitä nuorisokupla (youth bulge) voi merkitä maan kehitykselle?', ['ilman työpaikkoja suuri nuorisojoukko voi lisätä levottomuutta', 'eläkemenot kasvavat nopeasti työikäisiin nähden', 'syntyvyys laskee nopeasti alle uusiutumistason', 'maan väkiluku kääntyy pysyvään laskuun'], 3, 'Suuri nuorten osuus on voimavara, jos koulutusta ja työtä on. Muuten työttömyys voi lisätä tyytymättömyyttä ja muuttoa.'),
  Q('Miksi suolaantuminen on keinokastelun riski kuivilla alueilla?', ['haihtuva vesi jättää suolat maaperään', 'kastelu laimentaa maaperän suoloja liikaa', 'kasvit tuottavat suolaa kuumuudessa', 'sadevesi tuo mereltä suolaa pelloille'], 3, 'Kun kasteluvesi haihtuu kuumassa, siihen liuenneet suolat jäävät maahan, ja pelto voi muuttua viljelykelvottomaksi.')
]);
M('GE1', 6, [
  Q('Mitä tarkoittaa rahalähetys (remittance) kehitysmaiden taloudessa?', ['ulkomailla työskentelevien kotiin lähettämää rahaa', 'valtion kehitysapua toiselle valtiolle', 'kansainvälisen pankin myöntämää lainaa', 'maan vientituloja raaka-aineista'], 2, 'Monille maille siirtolaisten rahalähetykset ovat suurempi tulonlähde kuin kehitysapu.'),
  Q('Mitä tarkoittaa maakaappaus (land grabbing)?', ['ulkomaiset toimijat hankkivat laajoja maa-alueita köyhistä maista', 'valtio kansallistaa yksityiset pellot ruoantuotantoon', 'tulva vie peltomaata mereen rannikkoalueilla', 'kaupunki laajenee luvatta suojelualueelle'], 3, 'Esimerkiksi sijoittajat tai valtiot vuokraavat tai ostavat peltoja vientiviljelyyn, ja paikalliset viljelijät voivat menettää maansa.'),
  Q('Miksi älypuhelinmaksaminen on edistänyt kehitystä esimerkiksi Keniassa?', ['pankittomat ihmiset voivat lähettää ja säästää rahaa', 'puhelimet ovat korvanneet kaikki sähköverkot', 'mobiilimaksut ovat poistaneet köyhyyden kokonaan', 'maksaminen onnistuu ilman matkapuhelinverkkoa'], 2, 'Mobiiliraha, kuten M-Pesa, toi rahansiirrot ja säästämisen ihmisille, joilla ei ole pankkitiliä.'),
  Q('Mikä seuraavista on ilmastopakolaisuuden tyypillinen piirre?', ['useimmat siirtyvät oman maansa sisällä', 'pakolaissopimus suojaa heitä aina erikseen', 'muutto suuntautuu yleensä toiselle mantereelle', 'siihen liittyy vain äkilliset katastrofit'], 3, 'Ilmasto ei ole YK:n pakolaissopimuksen peruste. Useimmat ympäristön vuoksi siirtyvät ovat maan sisäisiä siirtolaisia.')
]);
M('ÄI8', 6, [
  Q('Mitä tarkoittaa, että klassikkoteos kirjoitetaan uudelleen (mukaelma)?', ['uusi teos kertoo tutun tarinan uudesta näkökulmasta', 'alkuperäinen teos käännetään sanatarkasti nykykielelle', 'kustantaja korjaa teoksen painovirheet', 'teos lyhennetään oppikirjan liitteeksi'], 2, 'Mukaelma keskustelee alkuteoksen kanssa, esimerkiksi antamalla äänen sivuhenkilölle tai siirtämällä tarinan nykyaikaan.'),
  Q('Mikä seuraavista on reseptiohistoriallinen kysymys?', ['Miten teos otettiin vastaan ilmestyessään?', 'Mikä on romaanin päähenkilön nimi?', 'Montako lukua romaanissa on?', 'Millä mittalla runo on kirjoitettu?'], 2, 'Reseptiohistoria eli vastaanoton historia tutkii, miten eri aikojen lukijat ja kriitikot ovat tulkinneet teosta.'),
  Q('Miksi Väinö Linnan Täällä Pohjantähden alla herätti 1960-luvulla keskustelua?', ['se kuvasi vuoden 1918 tapahtumia punaisten näkökulmasta', 'se oli ensimmäinen ruotsiksi kirjoitettu suomalaisromaani', 'se kertoi Suomen tulevaisuudesta tieteiskirjana', 'se kiellettiin, koska sen kieli oli murretta'], 2, 'Trilogia toi kansalaissodan punaisten kokemukset laajasti esiin ja haastoi voittajien historiankirjoitusta.'),
  Q('Miksi saamelaiskirjailijan teosta on hyödyllistä lukea myös alkuperäiskansan historian kontekstissa?', ['kokemukset kielen ja maan menetyksestä näkyvät teemoissa', 'teokset on aina kirjoitettu suomeksi ja ruotsiksi', 'konteksti ratkaisee teoksen tarkan julkaisuvuoden', 'teoksia saa lukea vain saamelaisalueella'], 3, 'Esimerkiksi assimilaatiopolitiikka ja asuntolakoulut näkyvät monen saamelaiskirjailijan aiheissa ja kielivalinnoissa.'),
  Q('Lukija tulkitsee 1930-luvun runoa vain oman aikansa somekielen kautta. Mikä riski tulkinnassa on?', ['merkitykset voivat vääristyä anakronistisesti', 'runon rytmi muuttuu sen mukaan, kuka lukee', 'runo menettää tekijänoikeutensa tulkinnassa', 'tulkinta on aina täsmälleen sama kuin tekijän'], 3, 'Anakronismi tarkoittaa myöhemmän ajan käsitysten siirtämistä menneisyyteen. Konteksti auttaa ymmärtämään sanojen silloisia merkityksiä.'),
  Q('Miksi saman romaanin uusi suomennos voi muuttaa sen vastaanottoa?', ['kääntäjän sanavalinnat muokkaavat tyyliä ja tulkintaa', 'uusi suomennos muuttaa aina romaanin juonen', 'käännöksessä henkilöiden nimet on pakko vaihtaa', 'uusi suomennos poistaa alkuteoksen tekijän nimen'], 2, 'Kieli vanhenee, ja uusi käännös voi tuoda esiin sävyjä, jotka vanhasta puuttuivat, tai päivittää ilmaisuja.')
]);

/*@END*/
})();
