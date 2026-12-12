/* Question bank for long English (pitkä englanti), first written as a single ENA1 course.
   shared/course-ena.js picks these chapters by name into the official LOPS 2021 modules. Load after data.js.
   Question format: [question, [answers...], correctIndex, difficulty 1-3, explanation in Finnish].
   The goals are a summary of the module's aims, not a verbatim quote from the curriculum. */
(function () {
/* question bank only: shared/course-ena.js builds the real ENA1–ENA8 from these chapters */
OP._enaBase = {
  code: 'ENA1', name: 'Englannin kieli ja maailmani', complete: true,
  ops: {
    plan: 'LOPS 2021', credits: 2,
    intro: 'Ensimmäinen pitkän englannin moduuli. Tutustut englannin asemaan maailmankielenä, arvioit omaa kielitaitoasi ja kehität tapojasi oppia ja käyttää kieltä. Aiheet tulevat nuorten omasta elämänpiiristä, ja samalla kerrataan keskeinen kielioppi.',
    goals: [
      { id: 'g1', text: 'Tunnistat englannin aseman globaalina kielenä ja sen eri variantit' },
      { id: 'g2', text: 'Arvioit omaa kielitaitoasi ja asetat itsellesi tavoitteita' },
      { id: 'g3', text: 'Käytät kielenoppimisen ja viestinnän strategioita' },
      { id: 'g4', text: 'Ymmärrät ja tuotat tekstejä omasta elämänpiiristäsi' },
      { id: 'g5', text: 'Hallitset keskeisen kieliopin: preesens, menneet aikamuodot ja kysymykset' },
      { id: 'g6', text: 'Toimit vuorovaikutuksessa kohteliaasti arkisissa tilanteissa' }],
    assessment: 'Arvioinnissa painottuvat vuorovaikutus, tekstien tulkitseminen ja tuottaminen sekä oman oppimisen arviointi.'
  },
  chapters: [
    { name: 'English in the world', goal: 'g1', qs: [
      ['Roughly how many people use English as a first or additional language worldwide?', ['About 150 million', 'About 400 million', 'About 1.5 billion', 'About 5 billion'], 2, 2, 'Arviot vaihtelevat, mutta englantia käyttää äidinkielenään tai vieraana kielenä noin 1,5 miljardia ihmistä. Valtaosa käyttäjistä ei ole syntyperäisiä puhujia.'],
      ['What does "lingua franca" mean?', ['a language nobody speaks any more', 'a shared language between speakers of different first languages', 'the official language of France', 'a dialect spoken only in big cities'], 1, 1, 'Lingua franca on yhteinen kieli, jota eri äidinkielten puhujat käyttävät keskenään. Englanti on nykyajan tärkein lingua franca.'],
      ['In which country is English NOT an official language?', ['India', 'Nigeria', 'Brazil', 'Singapore'], 2, 1, 'Brasilian virallinen kieli on portugali. Intiassa, Nigeriassa ja Singaporessa englanti on yksi virallisista kielistä.'],
      ['Which word is American English?', ['flat', 'lorry', 'sidewalk', 'biscuit'], 2, 1, 'Sidewalk on amerikanenglantia (brittienglanniksi pavement). Flat, lorry ja biscuit ovat brittienglantia.'],
      ['British "autumn" is usually ___ in American English.', ['fall', 'season', 'harvest', 'winter'], 0, 1, 'Amerikanenglannissa syksy on yleensä fall, brittienglannissa autumn. Molemmat ymmärretään kummassakin maassa.'],
      ['Which spelling is American?', ['colour', 'centre', 'organise', 'color'], 3, 1, 'Amerikkalaisessa oikeinkirjoituksessa -our on usein -or (color), -re on -er (center) ja -ise on -ize.'],
      ['In international communication, what matters most?', ['sounding exactly like a native speaker', 'being understood', 'using only British vocabulary', 'never having an accent'], 1, 2, 'Kansainvälisessä viestinnässä tärkeintä on ymmärrettävyys, ei syntyperäisen puhujan aksentti. Kaikilla on jokin aksentti.'],
      ['Which of these words did English borrow from Finnish?', ['sauna', 'sushi', 'kindergarten', 'ballet'], 0, 1, 'Sauna on suomesta lainattu sana. Sushi tulee japanista, kindergarten saksasta ja ballet ranskasta.']] },
    { name: 'Me as a language learner', goal: ['g2', 'g3'], qs: [
      ['The Common European Framework (CEFR) describes language skills on a scale from', ['1 to 10', 'A1 to C2', 'I to L', 'beginner to expert only'], 1, 1, 'Eurooppalainen viitekehys kuvaa kielitaitoa tasoilla A1–C2. Lukion kielitaidon tasojen kuvaukset perustuvat samaan asteikkoon.'],
      ['Which strategy helps you remember new words best over time?', ['reading the list once the night before', 'reviewing at growing intervals (spaced repetition)', 'copying the list ten times in one go', 'only looking up words you already know'], 1, 1, 'Jaksotettu kertaus (spaced repetition) siirtää sanat pitkäkestoiseen muistiin paremmin kuin yksi pitkä pänttäys.'],
      ['You do not understand a word while listening. What is the best first strategy?', ['stop listening completely', 'guess the meaning from context', 'translate every word in your head', 'ask the speaker to switch to Finnish'], 1, 1, 'Asiayhteydestä päätteleminen on kuullun ymmärtämisen tärkeimpiä strategioita. Kaikkia sanoja ei tarvitse ymmärtää.'],
      ['What does "fluent" mean?', ['sujuva', 'virheetön', 'hiljainen', 'kohtelias'], 0, 1, 'Fluent tarkoittaa sujuvaa: puhe etenee luontevasti ilman pitkiä taukoja. Sujuvuus ei tarkoita virheettömyyttä (virheetön = error-free tai accurate).'],
      ['Which is the best learning goal?', ['"I want to be better at English."', '"I will learn 20 new words about my hobby every week."', '"I will never make mistakes."', '"I hope English gets easier."'], 1, 2, 'Hyvä tavoite on konkreettinen ja mitattava. Omien tavoitteiden asettaminen on osa ENA1-moduulia.'],
      ['"Constructive feedback" is feedback that', ['only lists your errors', 'helps you improve', 'is given by a computer', 'is always positive'], 1, 2, 'Rakentava palaute auttaa kehittymään. Se ei ole pelkkää virheiden luettelemista eikä pelkkää kehumista.'],
      ['Which activity practises your speaking skills most directly?', ['reading a novel silently', 'discussing a topic with a partner', 'doing a grammar worksheet', 'watching a film with Finnish subtitles'], 1, 1, 'Puhumista oppii parhaiten puhumalla. Keskustelu parin kanssa harjoittaa myös vuorovaikutusta.'],
      ['"I\'m not sure how to put this…" is useful when you', ['want to end a conversation', 'are looking for the right words', 'strongly disagree', 'apologise for being late'], 1, 2, 'Ilmaus antaa lisäaikaa, kun etsit sopivia sanoja. Tällaiset kompensaatiokeinot ovat osa viestintästrategioita.']] },
    { name: 'Free time and everyday life', goal: 'g4', qs: [
      ['"Harrastus" in English is', ['hobby', 'habit', 'holiday', 'household'], 0, 1, 'Harrastus on englanniksi hobby. Älä sekoita: habit = tapa, tottumus, ja household = kotitalous.'],
      ['"I\'m really into gaming" means', ['I\'m bad at games', 'I really like games', 'I\'m inside a game shop', 'I have stopped gaming'], 1, 1, 'Be into something = olla kiinnostunut jostakin, tykätä jostakin.'],
      ['I need to ___ my homework before dinner.', ['make', 'do', 'take', 'get'], 1, 1, 'Kotitehtävien kanssa käytetään verbiä do: do homework, do the dishes. Make käytetään esimerkiksi ilmauksissa make a decision, make a mistake.'],
      ['Which collocation is correct?', ['make a photo', 'take a photo', 'do a photo', 'get a photo'], 1, 1, 'Englannissa valokuva otetaan: take a photo. Make a photo ei ole luonteva ilmaus, vaikka suomessa sanotaan joskus \'tehdä kuva\'.'],
      ['"Part-time job" in Finnish is', ['osa-aikatyö', 'harjoittelu', 'vapaaehtoistyö', 'kesäloma'], 0, 1, 'Part-time job = osa-aikatyö. Harjoittelu = internship, vapaaehtoistyö = volunteering.'],
      ['"Let\'s hang out on Friday" means', ['let\'s argue on Friday', 'let\'s spend time together on Friday', 'let\'s do the laundry on Friday', 'let\'s leave early on Friday'], 1, 1, 'Hang out tarkoittaa viettää aikaa yhdessä, hengailla: Let\'s hang out on Friday = hengaillaan perjantaina.'],
      ['I\'m good ___ drawing.', ['in', 'at', 'on', 'for'], 1, 1, 'Be good at something = olla hyvä jossakin. Prepositio on at: I\'m good at drawing. Huomaa, että perään tulee -ing-muoto.'],
      ['"Screen time" means', ['time spent using phones and other devices', 'a cinema timetable', 'a break between lessons', 'time to clean the windows'], 0, 1, 'Screen time = ruutuaika, laitteiden parissa vietetty aika.']] },
    { name: 'Present tenses', goal: 'g5', qs: [
      ['She usually ___ to school by bike.', ['go', 'goes', 'is going', 'going'], 1, 1, 'Toistuva tapa: preesens. He/she/it-muodossa verbiin tulee -s: goes.'],
      ['Look! It ___ outside.', ['snows', 'is snowing', 'snow', 'has snow'], 1, 1, 'Look! osoittaa, että tapahtuma on käynnissä juuri nyt, joten kestomuoto: is snowing.'],
      ['Which sentence is correct?', ['I am wanting a new phone.', 'I want a new phone.', 'I wanting a new phone.', 'I wants a new phone.'], 1, 1, 'Want on tilaverbi, eikä tilaverbejä yleensä käytetä kestomuodossa.'],
      ['___ you ___ English every day?', ['Do / speak', 'Are / speak', 'Does / speak', 'Do / speaks'], 0, 1, 'Preesensin kysymys: do + subjekti + verbin perusmuoto. You-subjektin kanssa käytetään do.'],
      ['He ___ like horror films.', ['don\'t', 'doesn\'t', 'isn\'t', 'not'], 1, 1, 'Preesensin kielto he/she/it-muodossa: does not (doesn\'t) + perusmuoto.'],
      ['I ___ at my aunt\'s this week because our house is being renovated.', ['stay', 'am staying', 'stays', 'have stay'], 1, 2, 'Tilapäinen tilanne kuvataan kestomuodolla: I am staying.'],
      ['The train ___ at 7.15 tomorrow morning.', ['leaves', 'is leave', 'leaving', 'left'], 0, 2, 'Aikataulun mukaisista tulevista tapahtumista käytetään preesensiä: The train leaves at 7.15.'],
      ['Which verb is NOT normally used in the -ing form?', ['play', 'belong', 'run', 'write'], 1, 2, 'Belong (kuulua jollekin) on tilaverbi. Muita ovat esimerkiksi know, like, own ja seem.']] },
    { name: 'Past tenses and the perfect', goal: 'g5', qs: [
      ['I ___ my keys yesterday.', ['lose', 'lost', 'have lost', 'losed'], 1, 1, 'Yesterday on päättynyt ajankohta, joten imperfekti. Lose on epäsäännöllinen: lose – lost – lost.'],
      ['She ___ in Helsinki since 2019.', ['lives', 'has lived', 'is living', 'lived'], 1, 1, 'Since + ajankohta: toiminta alkoi menneisyydessä ja jatkuu yhä, joten perfekti: has lived.'],
      ['___ you ever ___ to London?', ['Did / been', 'Have / been', 'Have / went', 'Were / been'], 1, 2, 'Ever-kysymys elämän aikana kertyneestä kokemuksesta tehdään perfektillä: Have you ever been to London? = Oletko koskaan käynyt Lontoossa? Been to tarkoittaa käymistä jossain paikassa.'],
      ['When I arrived, the film ___ already ___.', ['has / started', 'had / started', 'was / starting', 'did / start'], 1, 2, 'Pluskvamperfekti kuvaa tapahtumaa, joka tapahtui ennen toista mennyttä tapahtumaa.'],
      ['What is the past tense of "bring"?', ['bringed', 'brang', 'brought', 'brung'], 2, 1, 'Bring on epäsäännöllinen verbi: bring – brought – brought. Muotoja bringed, brang ja brung ei käytetä yleiskielessä, vaikka ne muistuttavat sing – sang – sung -sarjaa.'],
      ['I ___ TV when my phone rang.', ['watched', 'was watching', 'have watched', 'watch'], 1, 2, 'Käynnissä ollut tekeminen, jonka toinen tapahtuma keskeytti: was watching (past continuous) + rang.'],
      ['Which sentence is correct?', ['I have seen him last week.', 'I saw him last week.', 'I have saw him last week.', 'I seen him last week.'], 1, 2, 'Last week on päättynyt ajankohta, joten perfekti ei käy: I saw him last week.'],
      ['We ___ each other for ten years.', ['know', 'knew', 'have known', 'are knowing'], 2, 2, 'For + ajanjakso, joka jatkuu yhä: perfekti have known.']] },
    { name: 'Questions and word order', goal: 'g5', qs: [
      ['___ do you live?', ['Who', 'Where', 'Which', 'Whose'], 1, 1, 'Where kysyy paikkaa: Where do you live? = Missä asut? Who kysyy henkilöä, which valintaa ja whose omistajaa.'],
      ['Which question is correct?', ['Where you live?', 'Where do you live?', 'Where you do live?', 'Where does you live?'], 1, 1, 'Kysymyssanan jälkeen tulee apuverbi do ja sitten subjekti: Where do you live?'],
      ['Who ___ this cake?', ['did made', 'made', 'does made', 'make'], 1, 2, 'Kun kysymyssana who on lauseen subjekti, apuverbiä do ei käytetä: Who made this cake?'],
      ['Can you tell me where ___?', ['is the station', 'the station is', 'does the station', 'the station does'], 1, 2, 'Epäsuorassa kysymyksessä sanajärjestys on kuin väitelauseessa: where the station is.'],
      ['"How often do you exercise?" asks about', ['a place', 'frequency', 'a reason', 'a price'], 1, 1, 'How often = kuinka usein, eli toistuvuus (frequency).'],
      ['You\'re coming to the party, ___?', ['aren\'t you', 'don\'t you', 'isn\'t it', 'won\'t you'], 0, 2, 'Rakennekysymyksessä (question tag) toistetaan lauseen apuverbi kieltomuodossa: You are coming → aren\'t you?'],
      ['Choose the correct word order.', ['I often play football on Saturdays.', 'I play often football on Saturdays.', 'Often I football play on Saturdays.', 'I football often play on Saturdays.'], 0, 2, 'Toistuvuutta ilmaiseva adverbi (often, always, usually) tulee pääverbin eteen.'],
      ['"___ is your favourite subject?" – "English."', ['What', 'Who', 'How', 'Whom'], 0, 1, 'What = mikä. Sillä kysytään asiaa, kuten oppiainetta: What is your favourite subject? Who ja whom kysyvät henkilöä, how tapaa tai vointia.']] },
    { name: 'Reading comprehension', goal: 'g4', qs: [
      ['"Emma moved to Finland from Canada two years ago. At first, the winters felt endless, but now she loves skiing." How does Emma feel about winter now?', ['She still hates it.', 'She enjoys it.', 'She wants to move back.', 'She has never tried skiing.'], 1, 1, 'Now she loves skiing kertoo, että Emma nauttii talvesta nykyään.'],
      ['"Although the museum is free, visitors are asked to book a time slot online." What should visitors do?', ['pay at the door', 'reserve a time online', 'come without booking', 'buy a membership'], 1, 1, 'Book a time slot online = varata aika verkossa. Although = vaikka.'],
      ['"Tickets sold out within minutes, so many fans were left disappointed." Why were the fans disappointed?', ['The concert was cancelled.', 'They could not get tickets.', 'The tickets were too expensive.', 'The band arrived late.'], 1, 1, 'Sold out = loppuunmyyty, joten moni jäi ilman lippua.'],
      ['"Most students said the new timetable was confusing at first, but few wanted to return to the old one." What did the students think in the end?', ['They preferred the old timetable.', 'They accepted the new timetable.', 'They were still confused.', 'They did not answer.'], 1, 2, 'Few wanted to return = harva halusi takaisin vanhaan, joten uusi lukujärjestys hyväksyttiin.'],
      ['"Despite the rain, the race went ahead as planned." What happened?', ['The race was cancelled.', 'The race took place.', 'The race was postponed.', 'It did not rain.'], 1, 2, 'Despite = huolimatta. Go ahead = toteutua suunnitellusti.'],
      ['"Remote work is here to stay, according to a recent survey." What does the survey suggest?', ['Remote work will end soon.', 'Remote work will continue.', 'Nobody likes remote work.', 'The survey was cancelled.'], 1, 2, 'Here to stay = tullut jäädäkseen, pysyvä ilmiö.'],
      ['"Jack hardly ever eats fast food." How often does Jack eat fast food?', ['very often', 'almost never', 'every day', 'every weekend'], 1, 2, 'Hardly ever = tuskin koskaan, eli lähes ei koskaan. Ilmaus kuuluu toistuvuuden adverbeihin (always, often, sometimes, hardly ever, never).'],
      ['"The app is meant for beginners rather than advanced learners." Who is the app for?', ['advanced learners', 'beginners', 'teachers only', 'both groups equally'], 1, 1, 'Rather than = eikä, mieluummin kuin. Sovellus on tarkoitettu aloittelijoille.']] },
    { name: 'Everyday interaction', goal: ['g6', 'g3'], qs: [
      ['How do you ask for help politely?', ['Help me.', 'Could you help me, please?', 'You must help me.', 'Give me help.'], 1, 1, 'Could you …, please? on kohtelias pyyntö. Pelkkä käskymuoto (Help me.) kuulostaa englanniksi tylyltä.'],
      ['Someone says "Thank you so much!" A natural reply is', ['You\'re welcome.', 'Yes, thanks.', 'Me too.', 'Sorry.'], 0, 1, 'You\'re welcome = ole hyvä, eipä kestä. Myös No problem käy.'],
      ['Which is a polite way to disagree?', ['You\'re wrong.', 'That\'s stupid.', 'I see your point, but I think…', 'No.'], 2, 2, 'Kohteliaassa erimielisyydessä tunnustetaan ensin toisen näkökulma: I see your point, but…'],
      ['"How\'s it going?" is', ['a formal greeting', 'an informal greeting', 'a way to say goodbye', 'a complaint'], 1, 1, 'How\'s it going? = Mitä kuuluu? Arkinen tervehdys.'],
      ['Which closing suits a formal email?', ['Cheers,', 'Love,', 'Kind regards,', 'See ya,'], 2, 2, 'Kind regards ja Best regards sopivat muodolliseen sähköpostiin.'],
      ['"Would you mind opening the window?" Which reply means you will do it?', ['Yes, I would.', 'Not at all.', 'I mind.', 'Yes, I do.'], 1, 2, 'Would you mind…? = haittaisiko sinua…? Myönteinen vastaus pyyntöön on kielteinen: Not at all = ei lainkaan, eli teen sen mielelläni. Yes, I would ja Yes, I do tarkoittavat, että sinua haittaa.'],
      ['You did not catch someone\'s name. You say:', ['Sorry, what was your name again?', 'Name?', 'Tell me your name.', 'Who are you?'], 0, 1, 'Sorry, what was your name again? on luonteva ja kohtelias tapa kysyä uudelleen.'],
      ['"Shall we meet at six?" is', ['an order', 'a suggestion', 'a complaint', 'a refusal'], 1, 1, 'Shall we …? on ehdotus: Shall we meet at six? = Tavataanko kuudelta? Sitä ei käytetä käskyyn tai valitukseen.']] }
  ]
};
})();
