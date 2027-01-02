'use strict';
// Englische Fassung der Karten. aufEnglisch(text) übersetzt ein Feld aus den Stücklisten:
//   1. Steht der ganze Text in WOERTLICH, gilt dieser Eintrag.
//   2. Sonst greifen die REGELN: Tonarten, Nr., op., Satz, Gattungen, Beinamen.
// Was keine Regel trifft, bleibt stehen, etwa italienische Titel und gesungene Textanfänge.
// Neue Karten brauchen also nur dann einen Eintrag, wenn die Regeln nicht reichen.

// deutsch | englisch
const WOERTLICH = new Map(String.raw`
# Komponisten
Georg Friedrich Händel | George Frideric Handel
Felix Mendelssohn Bartholdy | Felix Mendelssohn
Johann Strauss (Vater) | Johann Strauss I
Johann Strauss (Sohn) | Johann Strauss II
Michail Glinka | Mikhail Glinka
Modest Mussorgski | Modest Mussorgsky
Peter Tschaikowski | Pyotr Tchaikovsky
Nikolai Rimski-Korsakow | Nikolai Rimsky-Korsakov
Mili Balakirew | Mily Balakirev
Sergei Rachmaninow | Sergei Rachmaninoff
Alexander Skrjabin | Alexander Scriabin
Arnold Schönberg | Arnold Schoenberg
Igor Strawinsky | Igor Stravinsky
Sergei Prokofjew | Sergei Prokofiev
Dmitri Schostakowitsch | Dmitri Shostakovich
Aram Chatschaturjan | Aram Khachaturian

# Klassik: Werke und Sätze
Marienvesper | Vespro della Beata Vergine
Arie aus op. 8 | Aria from Op. 8
Rosenkranzsonaten | Rosary Sonatas
Wassermusik | Water Music
Partita für Violine Nr. 2 d-Moll | Partita for Violin No. 2 in D minor
Das Wohltemperierte Klavier I | The Well-Tempered Clavier, Book I
Das Wohltemperierte Klavier II | The Well-Tempered Clavier, Book II
Kantate Herz und Mund und Tat und Leben BWV 147 | Cantata “Herz und Mund und Tat und Leben”, BWV 147
Jesus bleibet meine Freude | Jesu, Joy of Man’s Desiring
Kantate Wachet auf, ruft uns die Stimme BWV 140 | Cantata “Wachet auf, ruft uns die Stimme”, BWV 140
Johannes-Passion | St John Passion
Matthäus-Passion | St Matthew Passion
Die vier Jahreszeiten: Der Frühling | The Four Seasons: Spring
Die vier Jahreszeiten: Der Sommer | The Four Seasons: Summer
Die vier Jahreszeiten: Der Winter | The Four Seasons: Winter
Krönungshymne | Coronation Anthem
Ouvertüre D-Dur (2. Production) | Overture in D major (2nd Production)
Weihnachtsoratorium | Christmas Oratorio
Goldberg-Variationen | Goldberg Variations
Musikalisches Opfer | The Musical Offering
Feuerwerksmusik | Music for the Royal Fireworks
Alleluja | Alleluia
Konzert für Flöte und Harfe C-Dur | Concerto for Flute and Harp in C major
Große Messe c-Moll | Great Mass in C minor
Die Zauberflöte | The Magic Flute
Die Schöpfung | The Creation
Die Himmel erzählen die Ehre Gottes | The Heavens Are Telling
Coriolan-Ouvertüre | Coriolan Overture
Egmont-Ouvertüre | Egmont Overture
Jägerchor | Huntsmen’s Chorus
Ein Sommernachtstraum | A Midsummer Night’s Dream
Ein Sommernachtstraum (Schauspielmusik) | A Midsummer Night’s Dream (incidental music)
Hochzeitsmarsch | Wedding March
Ständchen | Ständchen (Serenade)
Fantasie f-Moll für Klavier zu vier Händen | Fantasia in F minor for Piano Four Hands
Guillaume Tell | Guillaume Tell (William Tell)
Ouvertüre: Galopp | Overture: Galop
Die Hebriden | The Hebrides
Il dolce suono (Wahnsinnsszene) | Il dolce suono (Mad Scene)
Album für die Jugend | Album for the Young
Fröhlicher Landmann | The Happy Farmer
Das Jahr | Das Jahr (The Year)
Dezember | December
Ruslan und Ljudmila | Ruslan and Lyudmila
Va, pensiero (Gefangenenchor) | Va, pensiero (Chorus of the Hebrew Slaves)
Der fliegende Holländer | The Flying Dutchman
Pilgerchor | Pilgrims’ Chorus
Marche hongroise (Rákóczi-Marsch) | Marche hongroise (Rákóczi March)
Radetzky-Marsch | Radetzky March
Brautchor (Treulich geführt) | Bridal Chorus (Treulich geführt)
Vedi! le fosche notturne (Zigeunerchor) | Vedi! le fosche notturne (Anvil Chorus)
Galop infernal (Cancan) | Galop infernal (Can-can)
Tritsch-Tratsch-Polka | Tritsch-Tratsch Polka
Soldatenchor (Gloire immortelle) | Soldiers’ Chorus (Gloire immortelle)
Leichte Kavallerie | Light Cavalry
Die verkaufte Braut | The Bartered Bride
An der schönen blauen Donau | The Blue Danube
Ein deutsches Requiem | A German Requiem
Wiegenlied „Guten Abend, gut’ Nacht“ | Lullaby “Guten Abend, gut’ Nacht”
Walkürenritt | Ride of the Valkyries
Siegfried-Idyll | Siegfried Idyll
Triumphmarsch | Triumphal March
Mein Vaterland | Má vlast
Die Moldau | Vltava (The Moldau)
Morgenstimmung | Morning Mood
In der Halle des Bergkönigs | In the Hall of the Mountain King
Schwanensee | Swan Lake
Szene (Schwanenthema) | Scene (Swan Theme)
Eugen Onegin | Eugene Onegin
Ouvertüre 1812 | 1812 Overture
Les Patineurs (Schlittschuhläufer-Walzer) | Les Patineurs (The Skaters’ Waltz)
Blumenduett | Flower Duet
Aus Holbergs Zeit | Holberg Suite
Karneval der Tiere | The Carnival of the Animals
3. Satz: Der junge Prinz und die junge Prinzessin | 3rd movement: The Young Prince and the Young Princess
Kaiser-Walzer | Emperor Waltz
Dornröschen | The Sleeping Beauty
Der Nussknacker | The Nutcracker
Tanz der Zuckerfee | Dance of the Sugar Plum Fairy
Hänsel und Gretel | Hansel and Gretel
Abendsegen | Evening Prayer
Till Eulenspiegels lustige Streiche | Till Eulenspiegel’s Merry Pranks
Einleitung | Introduction
Der Zauberlehrling | The Sorcerer’s Apprentice
Enigma-Variationen | Enigma Variations
Das Märchen vom Zaren Saltan | The Tale of Tsar Saltan
Hummelflug | Flight of the Bumblebee
Lied an den Mond | Song to the Moon
Concertino für Flöte D-Dur | Concertino for Flute in D major
Die lustige Witwe | The Merry Widow
Tanz der sieben Schleier | Dance of the Seven Veils
Passacaglia für Orchester op. 1 | Passacaglia for Orchestra, Op. 1
Drei Klavierstücke op. 11 | Three Piano Pieces, Op. 11
Der Feuervogel | The Firebird
Höllentanz des Kaschtschei | Infernal Dance of King Kashchei
Walzer (Suite) | Waltzes (suite)
Petruschka | Petrushka
Russischer Tanz | Russian Dance
Orchestervorspiel | Orchestral Prelude
Le sacre du printemps | The Rite of Spring
Tanz der jungen Mädchen | Dance of the Young Girls
Sechs Bagatellen op. 9 | Six Bagatelles, Op. 9
Ritueller Feuertanz | Ritual Fire Dance
Rumänische Volkstänze | Romanian Folk Dances
Stabtanz | Stick Dance
Eine Alpensinfonie | An Alpine Symphony
Sonnenaufgang | Sunrise
Die Liebe zu den drei Orangen | The Love for Three Oranges
Suite für Klavier op. 25 | Suite for Piano, Op. 25
1. Akt, 3. Szene: Militärmarsch | Act 1, Scene 3: Military March
Die Dreigroschenoper | The Threepenny Opera
Die Moritat von Mackie Messer | Mack the Knife
Variationen für Orchester op. 31 | Variations for Orchestra, Op. 31
Psalmensinfonie | Symphony of Psalms
Rhapsodie über ein Thema von Paganini | Rhapsody on a Theme of Paganini
18. Variation | Variation 18
Leutnant Kijé | Lieutenant Kijé
1. Satz: Engelkonzert | 1st movement: Angelic Concert
Peter und der Wolf | Peter and the Wolf
Peters Thema | Peter’s Theme
Musik für Saiteninstrumente, Schlagzeug und Celesta | Music for Strings, Percussion and Celesta
Romeo und Julia | Romeo and Juliet
Tanz der Ritter | Dance of the Knights
Maskerade | Masquerade
Gajaneh | Gayane
Säbeltanz | Sabre Dance
Konzert für Orchester | Concerto for Orchestra
Vier letzte Lieder | Four Last Songs

# Klassik: Anmerkungen
Gedruckt im 8. Madrigalbuch | Published in the Eighth Book of Madrigals
Eurovisionsmelodie | The Eurovision theme tune
Thema von Brittens Young Person’s Guide | Theme of Britten’s Young Person’s Guide
Lange Purcell zugeschrieben | Long attributed to Purcell
Widmungspartitur 1721 | Dedication score 1721
Das „berühmte“ Adagio g-Moll ist von Giazotto (1958) | The “famous” Adagio in G minor is by Giazotto (1958)
Vorlage der Champions-League-Hymne | The model for the Champions League anthem
Akt „Les Sauvages“ erst 1736 ergänzt, Oper von 1735 | The opera dates from 1735, the act “Les Sauvages” was added in 1736
Kyrie und Gloria schon 1733 | Kyrie and Gloria date from 1733
Unvollendet, von Süßmayr ergänzt | Unfinished, completed by Süssmayr
Das Autograph von 1810 ist verschollen, gedruckt erst 1867 | The autograph of 1810 is lost, first published in 1867
Mit 16 Jahren komponiert | Composed at the age of 16
Bis 1832 mehrfach überarbeitet | Revised several times until 1832
Der Trauermarsch selbst entstand schon um 1837 | The funeral march itself was written around 1837
Schauspielmusik zur Potsdamer Aufführung 1843 | Incidental music for the Potsdam production of 1843
Uraufführung beim ersten Bayreuther „Ring“ | Premiered in the first Bayreuth “Ring”
Erste Fassung 1888, später erweitert | First version 1888, later expanded
„Bruder Jakob“ in Moll | “Frère Jacques” in a minor key
Ursprünglich für Klavier | Originally for piano
Streichsextett, später für Streichorchester | String sextet, later arranged for string orchestra
Revidiert 1904 | Revised 1904
Begonnen um 1890, für den Druck 1905 überarbeitet | Begun around 1890, revised for publication in 1905
Orchesterfassung um 1920 | Orchestral version c. 1920
„Mars“ entstand schon 1914 | “Mars” was written in 1914
Erste durchgehend zwölftönige Komposition Schönbergs | Schoenberg’s first composition to be twelve-tone throughout
Langsamer Satz des Streichquartetts op. 11 | Slow movement of the String Quartet, Op. 11
Komponiert 1935, Uraufführung in Brünn | Composed in 1935, premiered in Brno

# Opern: Werke und Nummern
Sinfonia und Prolog | Sinfonia and Prologue
Wilde Hummel, böser Engel (Duett) | Wilde Hummel, böser Engel (duet)
Alceste (Pariser Fassung) | Alceste (Paris version)
Die Entführung aus dem Serail | The Abduction from the Seraglio
Fin ch’han dal vino (Champagnerarie) | Fin ch’han dal vino (Champagne Aria)
Leonoren-Ouvertüre Nr. 3 | Leonore Overture No. 3
Ein Leben für den Zaren | A Life for the Tsar
Slawsja | Slavsya
Holzschuhtanz | Clog Dance
Die lustigen Weiber von Windsor | The Merry Wives of Windsor
Krönungsmarsch | Coronation March
Ah! je ris (Juwelenarie) | Ah! je ris (Jewel Song)
Boris Godunow | Boris Godunov
Krönungsszene | Coronation Scene
Tanz der Stunden | Dance of the Hours
Kuda, kuda (Lenskis Arie) | Kuda, kuda (Lensky’s Aria)
Briefszene der Tatjana | Tatiana’s Letter Scene
Schneeflöckchen | The Snow Maiden
Tanz der Gaukler | Dance of the Tumblers
Chowanschtschina | Khovanshchina
Vorspiel: Morgendämmerung an der Moskwa | Prelude: Dawn on the Moscow River
Fürst Igor | Prince Igor
Polowetzer Tänze | Polovtsian Dances
Pique Dame | The Queen of Spades
Ich liebe Sie (Arie des Jeletzki) | I love you (Yeletsky’s Aria)
Kirschenduett | Cherry Duet
Lied des indischen Gastes | Song of the Indian Guest
Summchor | Humming Chorus
Der goldene Hahn | The Golden Cockerel
Hymne an die Sonne | Hymn to the Sun
Hab’ mir’s gelobt (Terzett) | Hab’ mir’s gelobt (trio)
Spanischer Tanz Nr. 1 | Spanish Dance No. 1
Vorspiel zum 1. Akt | Prelude to Act 1
Herzog Blaubarts Burg | Bluebeard’s Castle
Fünfte Tür | The Fifth Door
Katja Kabanowa | Káťa Kabanová
Das schlaue Füchslein | The Cunning Little Vixen
1. Szene: Hier hinein? | Scene 1: Hier hinein?
Duo miaulé (Katzenduett) | Duo miaulé (cat duet)
Orchesterzwischenspiel d-Moll (3. Akt) | Orchestral Interlude in D minor (Act 3)
Die Sache Makropulos | The Makropulos Affair
Aufstieg und Fall der Stadt Mahagonny | Rise and Fall of the City of Mahagonny
Alabama-Song | Alabama Song
Die Nase | The Nose
Zwischenspiel für Schlagzeug (1. Akt) | Interlude for Percussion (Act 1)
Lady Macbeth von Mzensk | Lady Macbeth of Mtsensk
Lied der Lulu | Lulu’s Song
Mondscheinmusik | Moonlight Music

# Opern: Anmerkungen
Älteste vollständig erhaltene Oper | The oldest opera to survive complete
Wohl die erste Oper einer Komponistin | Probably the first opera by a woman
Semi-Oper | Semi-opera
Bekannt aus dem Film „Farinelli“ | Known from the film “Farinelli”
Bekannt aus dem Film „Philadelphia“ | Known from the film “Philadelphia”
Italienische Fassung Wien 1767 | Italian version, Vienna 1767
Zitiert in Tschaikowskis „Pique Dame“ | Quoted in Tchaikovsky’s “The Queen of Spades”
Für die zweite Fassung des „Fidelio“ | For the second version of “Fidelio”
Eine Aufführung löste 1830 die belgische Revolution mit aus | A performance in 1830 helped spark the Belgian Revolution
Neun hohe C | Nine high Cs
1863 nur der zweite Teil aufgeführt | Only the second part was performed in 1863
Uraufführung in Paris auf Französisch | Premiered in Paris, in French
Ouvertüre erst für die Mailänder Fassung 1869, Oper von 1862 | The opera dates from 1862, the overture was written for the Milan version of 1869
Melodie schon in den „Rheinnixen“ von 1864 | The melody was first used in “Die Rheinnixen” of 1864
Nach altem Kalender Ende 1897 | Late 1897 in the old calendar
Komponiert schon 1909 | Composed in 1909
Opern-Oratorium | Opera-oratorio
Der Song stammt aus dem Songspiel von 1927 | The song comes from the Songspiel of 1927
Erste fürs Fernsehen geschriebene Oper | The first opera written for television

# Klavier: Werke und Sätze
Air und Variationen („The Harmonious Blacksmith“) | Air and Variations (“The Harmonious Blacksmith”)
Chromatische Fantasie und Fuge d-Moll | Chromatic Fantasia and Fugue in D minor
Inventionen und Sinfonien | Inventions and Sinfonias
Wanderer-Fantasie C-Dur | Wanderer Fantasy in C major
Diabelli-Variationen | Diabelli Variations
Thema | Theme
Introduktion und Nr. 1 | Introduction and No. 1
Von fremden Ländern und Menschen | Of Foreign Lands and Peoples
Lieder ohne Worte | Songs Without Words
Frühlingslied | Spring Song
Spinnerlied | Spinning Song
Wilder Reiter | The Wild Horseman
Vogel als Prophet | The Prophet Bird
Gebet einer Jungfrau | A Maiden’s Prayer
Rigoletto-Paraphrase | Rigoletto Paraphrase
Variationen und Fuge über ein Thema von Händel | Variations and Fugue on a Theme by Handel
Mephisto-Walzer Nr. 1 | Mephisto Waltz No. 1
Islamej | Islamey
Das große Tor von Kiew | The Great Gate of Kiev
Ballett der unausgeschlüpften Küken | Ballet of the Unhatched Chicks
Die Jahreszeiten | The Seasons
Juni: Barkarole | June: Barcarolle
An den Frühling | To Spring
Zug der Zwerge | March of the Trolls
Hochzeitstag auf Troldhaugen | Wedding Day at Troldhaugen
Chaconne d-Moll nach Bach | Chaconne in D minor after Bach
Frühlingsrauschen | Rustle of Spring
Sonatine | Sonatine
Zehn leichte Klavierstücke | Ten Easy Pieces
Abend auf dem Lande | Evening in the Country
Sechs kleine Klavierstücke op. 19 | Six Little Piano Pieces, Op. 19
Goyescas (Klaviersuite) | Goyescas (piano suite)
Im Nebel | In the Mists
Im Freien | Out of Doors
Klänge der Nacht | The Night’s Music
Drei Préludes | Three Preludes
Klavierstück op. 33a | Piano Piece, Op. 33a
24 Präludien op. 34 | 24 Preludes, Op. 34
24 Präludien und Fugen op. 87 | 24 Preludes and Fugues, Op. 87
Scaramouche (zwei Klaviere) | Scaramouche (two pianos)
Zehn Stücke aus „Romeo und Julia“ | Ten Pieces from “Romeo and Juliet”
Montagues und Capulets | Montagues and Capulets
Tanz in bulgarischem Rhythmus Nr. 6 | Dance in Bulgarian Rhythm No. 6

# Klavier: Anmerkungen
Erstdruck 1733, wohl viel früher komponiert. Bekannt aus „Barry Lyndon“ | First published in 1733, probably composed much earlier. Known from “Barry Lyndon”
Im Notenbüchlein für Anna Magdalena Bach, lange Bach zugeschrieben | From the Notebook for Anna Magdalena Bach, long attributed to Bach
Bekannt aus „Der Pianist“ | Known from “The Pianist”
Bekannt aus „Der Clou“ | Known from “The Sting”
Bachs Original für Violine stammt von 1720 | Bach’s original for violin dates from 1720
Die Berceuse selbst schon 1893 | The Berceuse itself dates from 1893
Zitiert Chopins Trauermarsch als „Mazurka von Schubert“ | Quotes Chopin’s funeral march as a “mazurka by Schubert”
Wird direkt auf den Saiten des Flügels gespielt | Played directly on the strings of the grand piano
Für präpariertes Klavier | For prepared piano
`.split('\n').filter(z => z && !z.startsWith('#')).map(z => z.split(' | ')));

const TONART = { c: 'C', d: 'D', e: 'E', f: 'F', g: 'G', a: 'A', h: 'B', b: 'B-flat', as: 'A-flat', des: 'D-flat', es: 'E-flat',
                 ges: 'G-flat', cis: 'C-sharp', dis: 'D-sharp', fis: 'F-sharp', gis: 'G-sharp' };
const REGELN = [
  // Anmerkungen
  [/^Erstdruck London (\d+)$/, 'First published in London in $1'],
  [/^Erstdruck (\d+)$/, 'First published in $1'],
  [/^Uraufführung (\d+)$/, 'Premiered in $1'],
  [/^Komposition (\d+) beendet$/, 'Completed in $1'],
  [/^Orchesterfassung (\d+)$/, 'Orchestral version $1'],
  [/^Endfassung, erste Fassung (\d+)$/, 'Final version, first version $1'],
  [/^Endfassung (\d+)$/, 'Final version $1'],
  [/^Bekannt aus /, 'Known from '],
  // Gattungen und wiederkehrende Titel
  ...Object.entries({
    Klavierkonzert: 'Piano Concerto', Violinkonzert: 'Violin Concerto', Cellokonzert: 'Cello Concerto', Oboenkonzert: 'Oboe Concerto',
    Trompetenkonzert: 'Trumpet Concerto', Klarinettenkonzert: 'Clarinet Concerto', 'Brandenburgisches Konzert': 'Brandenburg Concerto',
    'Italienisches Konzert': 'Italian Concerto', Konzert: 'Concerto',
    Klaviersonate: 'Piano Sonata', Violinsonate: 'Violin Sonata', Sonatine: 'Sonatina', Sonate: 'Sonata',
    Streichquartett: 'String Quartet', Streichquintett: 'String Quintet', Klarinettenquintett: 'Clarinet Quintet', Klaviertrio: 'Piano Trio',
    Klavierquartett: 'Piano Quartet', Klavierquintett: 'Piano Quintet', Oktett: 'Octet',
    Orgelsinfonie: 'Organ Symphony', Sinfonie: 'Symphony', Orchestersuite: 'Orchestral Suite', Cellosuite: 'Cello Suite',
    'Französische Suite': 'French Suite', Streicherserenade: 'Serenade for Strings', Messe: 'Mass',
    Präludium: 'Prelude', Vorspiel: 'Prelude', Introduktion: 'Introduction', Prolog: 'Prologue', Fantasie: 'Fantasia',
    Walzer: 'Waltz', Menuett: 'Minuet', Trauermarsch: 'Funeral March', Militärmarsch: 'Military March', Marsch: 'March', Humoreske: 'Humoresque',
    'Ungarische Rhapsodie': 'Hungarian Rhapsody', Rhapsodie: 'Rhapsody', 'Ungarischer Tanz': 'Hungarian Dance', 'Slawischer Tanz': 'Slavonic Dance',
    'Variationen über': 'Variations on', Variationen: 'Variations', 'Lyrische Stücke': 'Lyric Pieces',
    'Aufforderung zum Tanz': 'Invitation to the Dance', 'Bilder einer Ausstellung': 'Pictures at an Exhibition',
    Klavierfassung: 'piano version', vierhändig: 'four hands',
  }).map(([de, en]) => [new RegExp(`(?<!\\p{L})${de}(?!\\p{L})`, 'gu'), en]),
  [/Ouvertüre/g, 'Overture'], [/Etüde(?!\p{L})/gu, 'Étude'],
  // Beinamen
  ...Object.entries({
    Abschied: 'Farewell', Paukenschlag: 'Surprise', Kaiserquartett: 'Emperor', Mondschein: 'Moonlight', Frühling: 'Spring', Pastorale: 'Pastoral',
    Forellenquintett: 'Trout', Unvollendete: 'Unfinished', 'Der Tod und das Mädchen': 'Death and the Maiden', Revolutionsetüde: 'Revolutionary',
    Italienische: 'Italian', Regentropfen: 'Raindrop', Héroïque: 'Heroic', Minutenwalzer: 'Minute Waltz', Rheinische: 'Rhenish',
    'Aus der Neuen Welt': 'From the New World', Amerikanisches: 'American', Klassische: 'Classical', Leningrader: 'Leningrad',
    'Dem Andenken eines Engels': 'To the Memory of an Angel', Katzenfuge: 'Cat’s Fugue', 'Der Sturm': 'Tempest', 'Schwarze Tasten': 'Black Keys',
    Äolsharfe: 'Aeolian Harp', Winterwind: 'Winter Wind', Militaire: 'Military', 'Die Wut über den verlorenen Groschen': 'Rage Over a Lost Penny',
  }).map(([de, en]) => [`„${de}“`, `„${en}“`]),
  // Zählung, Tonarten, Werknummern
  [/(\d+)\. Satz/g, (_, n) => `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n] || 'th'} movement`],
  [/(?<!\p{L})Nr\. /gu, 'No. '],
  [/(?<!\p{L})([A-Ha-h](?:is|es|s)?)-(Dur|Moll)(?!\p{L})/gu, (_, t, g) => `in ${TONART[t.toLowerCase()]} ${g === 'Dur' ? 'major' : 'minor'}`],
  [/ op\. /g, ', Op. '],
  [/(major|minor) (?=(BWV|HWV|RV|WoO|Hob\.|K\.|D) ?[\dXIV])/g, '$1, '],
  [/Prélude(?= in [A-H])/g, 'Prelude'],
  // Anführungszeichen, das deutsche schließende ist das englische öffnende
  [/“/g, '”'], [/„/g, '“'],
];
const aufEnglisch = text => WOERTLICH.get(text) ?? REGELN.reduce((t, [de, en]) => t.replace(de, en), text);
