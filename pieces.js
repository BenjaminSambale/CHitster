// List of pieces for CHitster, one piece per line:
//   number | year | composer | work | movement or number | level | YouTube IDs | note
//
// Composer, work, movement and note are written as "German / English" if the two differ, otherwise only once.
//
// number  unique, also across opera.js and piano.js. Running games remember these numbers.
// year    completion, for stage works the premiere, failing that the first publication. "~" means approximately.
// level   0 = greatest hit, 1 = well known, 2 = rarity
// IDs     separated by spaces. If the first recording cannot be played, the next one is used.
//         With "@seconds" playback starts later, e.g. NlPAttmsYYo@40
// Lines starting with # and empty lines are ignored.
const PIECES = String.raw`
1 | 1607 | Claudio Monteverdi | L’Orfeo | Toccata | 1 | P2FEh2-EXmM RIMkF9daDso |
2 | 1610 | Claudio Monteverdi | Marienvesper / Vespro della Beata Vergine | Nisi Dominus | 2 | uJrnJyST8Zo clgAFE6GERE |
3 | 1612 | Michael Praetorius | Terpsichore | La Bourrée | 2 | dMqLHjz426E DFamtcHc8Cc | Erstdruck 1612 / First published in 1612
4 | 1636 | Heinrich Schütz | Musikalische Exequien | Nacket bin ich von Mutterleibe kommen | 2 | gcLS18lkD7g kiIcc2C4z8w 3VGTT5L7QAc |
5 | 1638 | Claudio Monteverdi | Lamento della ninfa | Amor | 2 | cmY4NM7r6HY WBZYy4qo0tU | Gedruckt im 8. Madrigalbuch / Published in the Eighth Book of Madrigals
6 | 1643 | Claudio Monteverdi | L’incoronazione di Poppea | Pur ti miro | 2 | L8Q5KOuHKa0 dtxXMhAQHaw |
7 | 1664 | Barbara Strozzi | Che si può fare | Arie aus op. 8 / Aria from Op. 8 | 2 | cL17k49ORCI EbsPcM8jL7E 1F458aC_FUM | Erstdruck 1664 / First published in 1664
8 | 1670 | Jean-Baptiste Lully | Le bourgeois gentilhomme | Marche pour la cérémonie des Turcs | 1 | hbl5Lsmb8IM Wy2yNJkOxj0 |
9 | 1673 | Heinrich Ignaz Franz Biber | Battalia | Sonata | 2 | OxEeL5nhVeo I-0lSWMRUZQ |
10 | ~1676 | Heinrich Ignaz Franz Biber | Rosenkranzsonaten / Rosary Sonatas | Passacaglia g-Moll / Passacaglia in G minor | 2 | I8ao0AyY1-M V2h8yhU1_Ls |
11 | 1689 | Henry Purcell | Dido and Aeneas | When I am laid in earth | 1 | nX7xeT6Mtzs QoBCxiiCFRQ |
12 | 1691 | Henry Purcell | King Arthur | What power art thou (Cold Song) | 1 | 0qZsOdah1AA 1RTFi-y9WgM |
13 | ~1692 | Marc-Antoine Charpentier | Te Deum D-Dur / Te Deum in D major | Prélude | 0 | GUdNhJwLYDw Iw3eEuJ5Obc | Eurovisionsmelodie / The Eurovision theme tune
14 | 1695 | Henry Purcell | Abdelazer | Rondeau | 1 | VVivtti-n-w Y1CpzSORmEY | Thema von Brittens Young Person’s Guide / Theme of Britten’s Young Person’s Guide
15 | 1695 | Henry Purcell | Music for the Funeral of Queen Mary | March | 1 | hlef8skcHRM AYELAu9hqdU |
16 | 1700 | Arcangelo Corelli | Violinsonate op. 5 Nr. 12 / Violin Sonata, Op. 5 No. 12 | La Follia | 1 | 7CWCUt5VwOo iXSAzVejIao guQXa_tCzyQ |
17 | ~1700 | Jeremiah Clarke | Prince of Denmark’s March | Trumpet Voluntary | 1 | xYX9xFttHuo C7-PkvPH83s | Lange Purcell zugeschrieben / Long attributed to Purcell
18 | 1711 | Georg Friedrich Händel / George Frideric Handel | Rinaldo | Lascia ch’io pianga | 0 | gBVvGuTKvf8 Cx9L7GTvNR0 |
19 | 1711 | Antonio Vivaldi | L’estro armonico, Konzert a-Moll op. 3 Nr. 8 / L’estro armonico, Concerto in A minor, Op. 3 No. 8 | 1. Satz: Allegro / 1st movement: Allegro | 1 | OUeMmaHhxWY DnBoLQB3xk0 oKdcwyjDCYI |
20 | ~1715 | Antonio Vivaldi | Gloria D-Dur RV 589 / Gloria in D major, RV 589 | Gloria in excelsis Deo | 1 | nDZwEVCc3oY Ydgh476_B9A |
21 | 1717 | Alessandro Marcello | Oboenkonzert d-Moll / Oboe Concerto in D minor | 2. Satz: Adagio / 2nd movement: Adagio | 1 | MXWslOwnpkg TmuAUMbsZPg | Erstdruck 1717 / First published in 1717
22 | 1717 | François Couperin | Second livre de pièces de clavecin | Les Barricades mystérieuses | 2 | p8ATCh6sarM GmERxLY9lls |
23 | 1717 | Georg Friedrich Händel / George Frideric Handel | Wassermusik / Water Music | Alla Hornpipe | 0 | 7jr8TgXS4S4 jktB9Nwl7dI |
24 | 1720 | Johann Sebastian Bach | Partita für Violine Nr. 2 d-Moll / Partita for Violin No. 2 in D minor | Chaconne | 1 | FK6GAxv_x2o 6XnXQOZd0ZI |
25 | ~1720 | Johann Sebastian Bach | Cellosuite Nr. 1 G-Dur / Cello Suite No. 1 in G major | Prélude | 0 | IC1mWcl3B4Q jCSqHFgSUhU |
26 | 1721 | Johann Sebastian Bach | Brandenburgisches Konzert Nr. 3 G-Dur / Brandenburg Concerto No. 3 in G major | 1. Satz / 1st movement | 0 | KLI2F_AHWWo moeHLpKn680 | Widmungspartitur 1721 / Dedication score 1721
27 | 1721 | Johann Sebastian Bach | Brandenburgisches Konzert Nr. 5 D-Dur / Brandenburg Concerto No. 5 in D major | 1. Satz: Allegro / 1st movement: Allegro | 1 | 8VgBOaGbBOI a2WsCXO7OD4 | Widmungspartitur 1721 / Dedication score 1721
28 | 1722 | Johann Sebastian Bach | Das Wohltemperierte Klavier I / The Well-Tempered Clavier, Book I | Präludium C-Dur / Prelude in C major | 0 | 43WwWIfAepM LGSwFm5nnY8 |
29 | 1722 | Tomaso Albinoni | Oboenkonzert d-Moll op. 9 Nr. 2 / Oboe Concerto in D minor, Op. 9 No. 2 | 2. Satz: Adagio / 2nd movement: Adagio | 2 | YI5eJ5FKVBM hchjorDsi14 | Das „berühmte“ Adagio g-Moll ist von Giazotto (1958) / The “famous” Adagio in G minor is by Giazotto (1958)
30 | 1723 | Johann Sebastian Bach | Kantate Herz und Mund und Tat und Leben BWV 147 / Cantata “Herz und Mund und Tat und Leben”, BWV 147 | Jesus bleibet meine Freude / Jesu, Joy of Man’s Desiring | 0 | ZkHRZ9rzoTw MA5MsKm2B8A |
31 | 1723 | Marin Marais | Sonnerie de Sainte-Geneviève du Mont de Paris | | 2 | gIxHRDg5nWQ OZs2Dh5GJeE |
32 | 1724 | Johann Sebastian Bach | Johannes-Passion / St John Passion | Herr, unser Herrscher | 1 | upHOJBm5YM8 bR3nJM50a3k |
33 | 1724 | Georg Friedrich Händel / George Frideric Handel | Giulio Cesare in Egitto | Piangerò la sorte mia | 2 | Lg7urJWz9Tc UbxKbK4v2FM |
34 | 1724 | Jean-Philippe Rameau | Pièces de clavecin | Tambourin | 2 | RZ5qeQiSeSo CIWEZRniSjo GIQp2D7GEio |
35 | 1725 | Antonio Vivaldi | Die vier Jahreszeiten: Der Frühling / The Four Seasons: Spring | 1. Satz: Allegro / 1st movement: Allegro | 0 | f5SI_KaL1JU Bup5gUS_s5A | Erstdruck 1725 / First published in 1725
36 | 1725 | Antonio Vivaldi | Die vier Jahreszeiten: Der Sommer / The Four Seasons: Summer | 3. Satz: Presto / 3rd movement: Presto | 0 | 1BSecNH3Ic0 ZDsyB9zf3u0 | Erstdruck 1725 / First published in 1725
37 | 1725 | Antonio Vivaldi | Die vier Jahreszeiten: Der Winter / The Four Seasons: Winter | 1. Satz: Allegro non molto / 1st movement: Allegro non molto | 0 | kFL88eYZCCU 9phF9iqRXWo | Erstdruck 1725 / First published in 1725
38 | 1727 | Georg Friedrich Händel / George Frideric Handel | Zadok the Priest | Krönungshymne / Coronation Anthem | 0 | NlPAttmsYYo EqQ9K_jbirA | Vorlage der Champions-League-Hymne / The model for the Champions League anthem
39 | 1727 | Johann Sebastian Bach | Matthäus-Passion / St Matthew Passion | Erbarme dich | 1 | J6yaiS4SmJc fqG-BOk9QHo |
40 | ~1730 | Johann Sebastian Bach | Orchestersuite Nr. 3 D-Dur / Orchestral Suite No. 3 in D major | Air | 0 | qKGY8eGmIK8 bvj25SpFUJ8 |
41 | 1731 | Johann Sebastian Bach | Kantate Wachet auf, ruft uns die Stimme BWV 140 / Cantata “Wachet auf, ruft uns die Stimme”, BWV 140 | Zion hört die Wächter singen | 1 | WerPQeyY2_w 4yZBAIkHiyg |
42 | 1733 | Georg Philipp Telemann | Tafelmusik | Ouvertüre D-Dur (2. Production) / Overture in D major (2nd Production) | 2 | cNcsnaFmO_M 6cTHbJhga-U LsC88rZc3A0 |
43 | 1734 | Johann Sebastian Bach | Weihnachtsoratorium / Christmas Oratorio | Jauchzet, frohlocket | 0 | Ra7amSw69s4 ZJdlDnp3o9g |
44 | 1736 | Jean-Philippe Rameau | Les Indes galantes | Les Sauvages | 1 | cF_XlT1SRHY ss36egf40-c | Akt „Les Sauvages“ erst 1736 ergänzt, Oper von 1735 / The opera dates from 1735, the act “Les Sauvages” was added in 1736
45 | 1736 | Giovanni Battista Pergolesi | Stabat Mater | Stabat Mater dolorosa | 1 | 2MR63GfUnMw BTHwodbnTrs |
46 | 1738 | Georg Friedrich Händel / George Frideric Handel | Serse | Ombra mai fu | 1 | kUKHAXR34pE -3PFoOXXRfg dZouerflHTc |
47 | 1739 | Domenico Scarlatti | Essercizi per gravicembalo | Sonate d-Moll K. 9 / Sonata in D minor, K. 9 | 2 | 1qnCj55kk48 wU99tALJ8ww | Erstdruck London 1739 / First published in London in 1739
48 | 1741 | Johann Sebastian Bach | Goldberg-Variationen / Goldberg Variations | Aria | 1 | 55hk75OgWDg utkmiE7PXUI | Erstdruck 1741 / First published in 1741
49 | 1741 | Georg Friedrich Händel / George Frideric Handel | Messiah | Hallelujah | 0 | gFRI-Ar5hTs AKkE2TPdCt8 | Uraufführung 1742 / Premiered in 1742
50 | 1747 | Johann Sebastian Bach | Musikalisches Opfer / The Musical Offering | Ricercar a 6 | 2 | 4eC55SLk_zE 3bFAua9D4Oc |
51 | 1748 | Georg Friedrich Händel / George Frideric Handel | Solomon | The Arrival of the Queen of Sheba | 1 | Xr7MFZjG-WI XoZqO-uLrI8 |
52 | 1749 | Georg Friedrich Händel / George Frideric Handel | Feuerwerksmusik / Music for the Royal Fireworks | La Réjouissance | 0 | NTO-QZKNh0c iNbWPFrZu_0 |
53 | 1749 | Johann Sebastian Bach | Messe h-Moll / Mass in B minor | Kyrie | 1 | RKypt3TSkq4 4Zzfy-6yBSE | Kyrie und Gloria schon 1733 / Kyrie and Gloria date from 1733
54 | 1762 | Christoph Willibald Gluck | Orfeo ed Euridice | Che farò senza Euridice | 1 | Dgyj3f-aCe8 wdCQOM43pG0 |
55 | 1771 | Luigi Boccherini | Streichquintett E-Dur op. 11 Nr. 5 / String Quintet in E major, Op. 11 No. 5 | Menuett / Minuet | 0 | biwNs6P6bug h6EspzJo590 |
56 | 1772 | Joseph Haydn | Sinfonie Nr. 45 fis-Moll „Abschied“ / Symphony No. 45 in F-sharp minor “Farewell” | 1. Satz: Allegro assai / 1st movement: Allegro assai | 2 | 4sRDVBCuXmg Y6OM94PAanM 86fIPgGbuzg |
57 | 1773 | Wolfgang Amadeus Mozart | Exsultate, jubilate | Alleluja / Alleluia | 1 | vfIbscOzQuA 0MphbXiDEnU |
58 | 1773 | Wolfgang Amadeus Mozart | Sinfonie Nr. 25 g-Moll / Symphony No. 25 in G minor | 1. Satz: Allegro con brio / 1st movement: Allegro con brio | 1 | lBzBJvxLcG0 MfljgAgVRW0 |
59 | 1775 | Wolfgang Amadeus Mozart | Violinkonzert Nr. 5 A-Dur / Violin Concerto No. 5 in A major | 3. Satz: Rondeau (Tempo di Menuetto) / 3rd movement: Rondeau (Tempo di Menuetto) | 2 | 0aCL9VHE8cI LY6GpDFXn8I |
60 | 1777 | Wolfgang Amadeus Mozart | Klavierkonzert Nr. 9 Es-Dur „Jenamy“ / Piano Concerto No. 9 in E-flat major “Jenamy” | 1. Satz: Allegro / 1st movement: Allegro | 2 | dI1yOfBI07M -s88d0CUgV4 |
61 | 1778 | Wolfgang Amadeus Mozart | Konzert für Flöte und Harfe C-Dur / Concerto for Flute and Harp in C major | 2. Satz: Andantino / 2nd movement: Andantino | 2 | EP8zQ_UcR2Q -jlEUFLbdag |
62 | ~1780 | Luigi Boccherini | La musica notturna delle strade di Madrid | Los Manolos (Passacalle) | 1 | mWrbrPvAVIs pGzeysWIDsY R6IfpZUqERk | Bekannt aus „Master and Commander“ / Known from “Master and Commander”
63 | ~1783 | Wolfgang Amadeus Mozart | Klaviersonate Nr. 11 A-Dur / Piano Sonata No. 11 in A major | Rondo alla turca | 0 | CZyFBodECTM fCj7xzc1rTA |
64 | 1783 | Wolfgang Amadeus Mozart | Große Messe c-Moll / Great Mass in C minor | Kyrie | 2 | XiGL8g5J62c bDaJumtSvAs |
65 | 1785 | Wolfgang Amadeus Mozart | Klavierkonzert Nr. 21 C-Dur / Piano Concerto No. 21 in C major | 2. Satz: Andante / 2nd movement: Andante | 0 | VKLsqnJf160 3INlfXNBKDU |
66 | 1785 | Wolfgang Amadeus Mozart | Klavierkonzert Nr. 20 d-Moll / Piano Concerto No. 20 in D minor | 1. Satz: Allegro / 1st movement: Allegro | 1 | 9kwDhZs-qaE 2L0u4wqFvuo |
67 | 1786 | Wolfgang Amadeus Mozart | Le nozze di Figaro | Ouvertüre / Overture | 0 | AOiTSAH7Bi0 ytzJtZDz1Vg |
68 | 1786 | Wolfgang Amadeus Mozart | Klavierkonzert Nr. 23 A-Dur / Piano Concerto No. 23 in A major | 2. Satz: Adagio / 2nd movement: Adagio | 1 | 6SG_jzggEN4 YISixMYj-7U |
69 | 1787 | Wolfgang Amadeus Mozart | Eine kleine Nachtmusik | 1. Satz: Allegro / 1st movement: Allegro | 0 | HIgvHrZ4Fl8 oQE4bHwrlwo bO_WZ3jKEeQ |
70 | 1787 | Wolfgang Amadeus Mozart | Don Giovanni | Là ci darem la mano | 1 | cE1tMgSWzWE ks9mBVlUS18 |
71 | 1788 | Wolfgang Amadeus Mozart | Sinfonie Nr. 40 g-Moll / Symphony No. 40 in G minor | 1. Satz: Molto allegro / 1st movement: Molto allegro | 0 | E9fj_-2FPdc ZY0P4TZbh80 |
72 | 1788 | Wolfgang Amadeus Mozart | Sinfonie Nr. 41 C-Dur „Jupiter“ / Symphony No. 41 in C major “Jupiter” | 4. Satz: Molto allegro / 4th movement: Molto allegro | 1 | d2FntOwkLxM dcGLhHaLm3g |
73 | 1788 | Wolfgang Amadeus Mozart | Klaviersonate Nr. 16 C-Dur „Sonata facile“ / Piano Sonata No. 16 in C major “Sonata facile” | 1. Satz: Allegro / 1st movement: Allegro | 0 | yeWusSwiX4g wPOaTKNi9D0 |
74 | 1789 | Wolfgang Amadeus Mozart | Klarinettenquintett A-Dur / Clarinet Quintet in A major | 1. Satz: Allegro / 1st movement: Allegro | 2 | kvQxTXajNUs d1hE1H23SbI |
75 | 1790 | Wolfgang Amadeus Mozart | Così fan tutte | Soave sia il vento | 1 | 2m1D_hat_WI 4M6o5Z77bJM |
76 | 1791 | Wolfgang Amadeus Mozart | Die Zauberflöte / The Magic Flute | Der Hölle Rache | 0 | gqO2x4bLzKs KYLPPDozJTI |
77 | 1791 | Wolfgang Amadeus Mozart | Klarinettenkonzert A-Dur / Clarinet Concerto in A major | 2. Satz: Adagio / 2nd movement: Adagio | 0 | g-Gg4lo0TJk WgkSxVySB-Y |
78 | 1791 | Wolfgang Amadeus Mozart | Requiem d-Moll / Requiem in D minor | Lacrimosa | 0 | W_kSfXbmwS4 SbUa4rJrApI | Unvollendet, von Süßmayr ergänzt / Unfinished, completed by Süssmayr
79 | 1791 | Joseph Haydn | Sinfonie Nr. 94 G-Dur „Paukenschlag“ / Symphony No. 94 in G major “Surprise” | 2. Satz: Andante / 2nd movement: Andante | 0 | ijnqV5-S1Mg yk_CiQ7QI5I |
80 | 1796 | Joseph Haydn | Trompetenkonzert Es-Dur / Trumpet Concerto in E-flat major | 3. Satz: Allegro / 3rd movement: Allegro | 1 | eAZmXMQoGQM WLvKpg4gAWc |
81 | 1797 | Joseph Haydn | Streichquartett C-Dur op. 76 Nr. 3 „Kaiserquartett“ / String Quartet in C major, Op. 76 No. 3 “Emperor” | 2. Satz: Poco adagio, cantabile / 2nd movement: Poco adagio, cantabile | 0 | v8ssyi0SvBk msM3F2Q9334 |
82 | 1798 | Joseph Haydn | Die Schöpfung / The Creation | Die Himmel erzählen die Ehre Gottes / The Heavens Are Telling | 2 | U6OaTRIYvRs 8Y4WummQX40 |
83 | 1799 | Ludwig van Beethoven | Klaviersonate Nr. 8 c-Moll „Pathétique“ / Piano Sonata No. 8 in C minor “Pathétique” | 2. Satz: Adagio cantabile / 2nd movement: Adagio cantabile | 0 | fo1q5zHCsds BMDxZYZtkQM |
84 | 1801 | Ludwig van Beethoven | Klaviersonate Nr. 14 cis-Moll „Mondschein“ / Piano Sonata No. 14 in C-sharp minor “Moonlight” | 1. Satz: Adagio sostenuto / 1st movement: Adagio sostenuto | 0 | fumw48Yise8 AtcPhQB7rh0 fgFrZfMI0r0 |
85 | 1801 | Ludwig van Beethoven | Violinsonate Nr. 5 F-Dur „Frühling“ / Violin Sonata No. 5 in F major “Spring” | 1. Satz: Allegro / 1st movement: Allegro | 1 | MxmDYoVvKpM KaeRPf5YlqU |
86 | 1803 | Johann Nepomuk Hummel | Trompetenkonzert E-Dur / Trumpet Concerto in E major | 3. Satz: Rondo / 3rd movement: Rondo | 2 | KmK0lQQm1po 6IXU4LbjkM0 |
87 | 1804 | Ludwig van Beethoven | Sinfonie Nr. 3 Es-Dur „Eroica“ / Symphony No. 3 in E-flat major “Eroica” | 1. Satz: Allegro con brio / 1st movement: Allegro con brio | 1 | jrlAyokyKGU XJnm5DDVI5o |
88 | 1804 | Ludwig van Beethoven | Klaviersonate Nr. 21 C-Dur „Waldstein“ / Piano Sonata No. 21 in C major “Waldstein” | 1. Satz: Allegro con brio / 1st movement: Allegro con brio | 2 | ArXALSCNzZc TfWXWKyCufE |
89 | 1806 | Ludwig van Beethoven | Violinkonzert D-Dur / Violin Concerto in D major | 3. Satz: Rondo / 3rd movement: Rondo | 1 | 2mE-ns92CQE vXb3RUtEUsk |
90 | 1807 | Ludwig van Beethoven | Coriolan-Ouvertüre / Coriolan Overture | | 2 | aQmv4y2i2Lg DzINFjNPmqI |
91 | 1808 | Ludwig van Beethoven | Sinfonie Nr. 5 c-Moll / Symphony No. 5 in C minor | 1. Satz: Allegro con brio / 1st movement: Allegro con brio | 0 | BiwKuV5jfo4 4aAne1Ol7R0 |
92 | 1808 | Ludwig van Beethoven | Sinfonie Nr. 6 F-Dur „Pastorale“ / Symphony No. 6 in F major “Pastoral” | 1. Satz: Allegro ma non troppo / 1st movement: Allegro ma non troppo | 0 | hk2n1G9jijE MxURIPfukBc |
93 | 1809 | Ludwig van Beethoven | Klavierkonzert Nr. 5 Es-Dur / Piano Concerto No. 5 in E-flat major | 1. Satz: Allegro / 1st movement: Allegro | 1 | vfv0nVdUrqE MlrNjdYnheM |
94 | 1810 | Ludwig van Beethoven | Für Elise | | 0 | b_YMr-yxgWg 2jH62vEZwwQ | Das Autograph von 1810 ist verschollen, gedruckt erst 1867 / The autograph of 1810 is lost, first published in 1867
95 | 1810 | Ludwig van Beethoven | Egmont-Ouvertüre / Egmont Overture | | 1 | FaqZPMt1qiE vWuZPaL-57A |
96 | 1812 | Ludwig van Beethoven | Sinfonie Nr. 7 A-Dur / Symphony No. 7 in A major | 2. Satz: Allegretto / 2nd movement: Allegretto | 0 | qvXWOPEtWrU yvGsKXin7yw |
97 | 1815 | Franz Schubert | Erlkönig | | 0 | DbpCe9XzLjI xFTHwdwUGPQ |
98 | 1816 | Gioachino Rossini | Il barbiere di Siviglia | Largo al factotum | 0 | xb98wKXvr3c Z2AmQx9VA6g |
99 | 1817 | Gioachino Rossini | La gazza ladra | Ouvertüre / Overture | 1 | 7RJ_4shanxo tdHv6WuWijY |
100 | 1817 | Niccolò Paganini | Caprice Nr. 24 a-Moll / Caprice No. 24 in A minor | | 0 | E1JBA6t2I58 XSkvIuiHIAI |
101 | 1818 | Ludwig van Beethoven | Klaviersonate Nr. 29 B-Dur „Hammerklavier“ / Piano Sonata No. 29 in B-flat major “Hammerklavier” | 1. Satz: Allegro / 1st movement: Allegro | 2 | 2OjihHEhgHc j-3QDOhXc3s |
102 | 1819 | Franz Schubert | Klavierquintett A-Dur „Forellenquintett“ / Piano Quintet in A major “Trout” | 4. Satz: Andantino (Variationen) / 4th movement: Andantino (Variations) | 0 | Iq_-8KIMNZM 0FeZo6NwqaM |
103 | 1819 | Carl Maria von Weber | Aufforderung zum Tanz / Invitation to the Dance | | 1 | BjZa8_vE8Q8 h-pZBWRJPII |
104 | 1821 | Carl Maria von Weber | Der Freischütz | Jägerchor / Huntsmen’s Chorus | 0 | esn7bOCfpfc IXLZBMbauLQ |
105 | 1822 | Franz Schubert | Sinfonie h-Moll „Unvollendete“ / Symphony in B minor “Unfinished” | 1. Satz: Allegro moderato / 1st movement: Allegro moderato | 0 | EB8wsdOp-oU 0W-KR6h1ZF0 |
106 | 1822 | Ludwig van Beethoven | Klaviersonate Nr. 32 c-Moll / Piano Sonata No. 32 in C minor | 1. Satz: Maestoso / 1st movement: Maestoso | 2 | tyLHzBW331c T8EOUSdzFNA |
107 | 1823 | Franz Schubert | Die schöne Müllerin | Das Wandern | 1 | -zMthJ-Ie4g XfNz5PzePAw |
108 | 1824 | Franz Schubert | Streichquartett d-Moll „Der Tod und das Mädchen“ / String Quartet in D minor “Death and the Maiden” | 1. Satz: Allegro / 1st movement: Allegro | 1 | w7-snhdHqTw zrhuSx4QrsE |
109 | 1824 | Ludwig van Beethoven | Sinfonie Nr. 9 d-Moll / Symphony No. 9 in D minor | 2. Satz: Molto vivace / 2nd movement: Molto vivace | 0 | KIW98RLSt_Y iBJfEMi_9mw |
110 | 1825 | Franz Schubert | Ellens dritter Gesang („Ave Maria“) / Ellens dritter Gesang (“Ave Maria”) | | 0 | AZXErh6PtXc cQz4NIU07K0 |
111 | 1825 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Oktett Es-Dur / Octet in E-flat major | 1. Satz: Allegro moderato ma con fuoco / 1st movement: Allegro moderato ma con fuoco | 2 | aLrvBuhQ3xc _MnkFazq0FI | Mit 16 Jahren komponiert / Composed at the age of 16
112 | 1825 | Ludwig van Beethoven | Große Fuge | | 2 | jeyDjb6E9eU o7AbcVTUHmw |
113 | 1826 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Ein Sommernachtstraum / A Midsummer Night’s Dream | Ouvertüre / Overture | 1 | out0FCQWBak 8OmCIvS3jVg |
114 | 1826 | Niccolò Paganini | Violinkonzert Nr. 2 h-Moll / Violin Concerto No. 2 in B minor | La Campanella | 2 | EpP4UsviQPA mWW1KCZOZgU |
115 | 1827 | Franz Schubert | Winterreise | Gute Nacht | 1 | iUgtQOxTmvE Gml7G9V5wPI |
116 | 1827 | Franz Schubert | Klaviertrio Nr. 2 Es-Dur / Piano Trio No. 2 in E-flat major | 2. Satz: Andante con moto / 2nd movement: Andante con moto | 1 | giRpbqLD4-8 24cH-2u4Ktc | Bekannt aus „Barry Lyndon“ / Known from “Barry Lyndon”
117 | 1827 | Franz Schubert | Impromptu Ges-Dur op. 90 Nr. 3 / Impromptu in G-flat major, Op. 90 No. 3 | | 1 | dMi9AHqKWWs dPJQ-rzYrag |
118 | 1828 | Franz Schubert | Schwanengesang | Ständchen / Ständchen (Serenade) | 0 | yOsox0FFT4s b2F4NhdaYww L_eTOuGPth4 |
119 | 1828 | Franz Schubert | Fantasie f-Moll für Klavier zu vier Händen / Fantasia in F minor for Piano Four Hands | | 2 | 19VUyoH7cT4 53RD0ED-QJ0 |
120 | 1828 | Franz Schubert | Streichquintett C-Dur / String Quintet in C major | 2. Satz: Adagio / 2nd movement: Adagio | 2 | GIY7jcVQZCg o_i7R-wahdQ |
121 | 1829 | Gioachino Rossini | Guillaume Tell / Guillaume Tell (William Tell) | Ouvertüre: Galopp / Overture: Galop | 0 | s9mxjx9x1bg jQf6X2ynL0A |
122 | 1830 | Hector Berlioz | Symphonie fantastique | 4. Satz: Marche au supplice / 4th movement: Marche au supplice | 1 | PFb3xzdCYmA Dx_DYC4PvYY |
123 | 1830 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Die Hebriden / The Hebrides | | 1 | UZXePb9owsA 0d_vZ6OJ1oQ | Bis 1832 mehrfach überarbeitet / Revised several times until 1832
124 | 1831 | Vincenzo Bellini | Norma | Casta Diva | 0 | KofyXrvX1A0 psNlAxp1Md0 s-TwMfgaDC8 |
125 | ~1831 | Frédéric Chopin | Nocturne Es-Dur op. 9 Nr. 2 / Nocturne in E-flat major, Op. 9 No. 2 | | 0 | zql8G-4gE7w NS-11EgaNvw |
126 | ~1831 | Frédéric Chopin | Etüde c-Moll op. 10 Nr. 12 „Revolutionsetüde“ / Étude in C minor, Op. 10 No. 12 “Revolutionary” | | 0 | 0C_DzcWw1Us wFnLNiVaeno |
127 | 1832 | Gaetano Donizetti | L’elisir d’amore | Una furtiva lagrima | 1 | lCzRxIUhWE4 wWmzHIYiFtA |
128 | 1833 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Sinfonie Nr. 4 A-Dur „Italienische“ / Symphony No. 4 in A major “Italian” | 1. Satz: Allegro vivace / 1st movement: Allegro vivace | 1 | GlYesggAcqE GgV3qvBItc0 |
129 | 1834 | Frédéric Chopin | Fantaisie-Impromptu cis-Moll / Fantaisie-Impromptu in C-sharp minor | | 0 | 9_pb1lCNrEo _2c-KITvexw |
130 | 1835 | Frédéric Chopin | Ballade Nr. 1 g-Moll / Ballade No. 1 in G minor | | 1 | mxx_WcjV5U8 K86NcnnrrBg |
131 | 1835 | Gaetano Donizetti | Lucia di Lammermoor | Il dolce suono (Wahnsinnsszene) / Il dolce suono (Mad Scene) | 2 | 0q6XS9yuDOw 7x1fMUXll34 |
132 | 1838 | Robert Schumann | Kinderszenen | Träumerei | 0 | v4FKlHCLKmI 4pqqcLoWMD4 |
133 | 1839 | Frédéric Chopin | Préludes op. 28 / Préludes, Op. 28 | Prélude Des-Dur „Regentropfen“ / Prelude in D-flat major “Raindrop” | 0 | UShsdDlDCmg MmzER7X2424 |
134 | 1839 | Frédéric Chopin | Klaviersonate Nr. 2 b-Moll / Piano Sonata No. 2 in B-flat minor | 3. Satz: Marche funèbre / 3rd movement: Marche funèbre | 0 | EetawUz3I64 Lepd-Z1FAgI | Der Trauermarsch selbst entstand schon um 1837 / The funeral march itself was written around 1837
135 | 1840 | Robert Schumann | Dichterliebe | Im wunderschönen Monat Mai | 1 | xI1PRuuOVn0 5ks2crCpMbk |
136 | 1841 | Fanny Hensel | Das Jahr / Das Jahr (The Year) | Dezember / December | 2 | elYwwWzJiHM 4HNkYaG1j0w |
137 | 1842 | Frédéric Chopin | Polonaise As-Dur op. 53 „Héroïque“ / Polonaise in A-flat major, Op. 53 “Heroic” | | 0 | 16c0pGA5atQ DueIOSJ_q_E |
138 | 1842 | Michail Glinka / Mikhail Glinka | Ruslan und Ljudmila / Ruslan and Lyudmila | Ouvertüre / Overture | 1 | QW3IwWFkpfc oSPIOefFxno |
139 | 1842 | Giuseppe Verdi | Nabucco | Va, pensiero (Gefangenenchor) / Va, pensiero (Chorus of the Hebrew Slaves) | 0 | ReI4RmaQnDA JFC5vgRpcq0 |
140 | 1843 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Ein Sommernachtstraum (Schauspielmusik) / A Midsummer Night’s Dream (incidental music) | Hochzeitsmarsch / Wedding March | 0 | rNucITfyRKc HJ2k144XxjA | Schauspielmusik zur Potsdamer Aufführung 1843 / Incidental music for the Potsdam production of 1843
141 | 1843 | Richard Wagner | Der fliegende Holländer / The Flying Dutchman | Ouvertüre / Overture | 1 | qAUJ8u29Hes t5JcpYmnV3g |
142 | 1844 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Violinkonzert e-Moll / Violin Concerto in E minor | 1. Satz: Allegro molto appassionato / 1st movement: Allegro molto appassionato | 1 | OCWrduW0kRc amwufPnO3Qc HDsYwi90UjU |
143 | 1845 | Robert Schumann | Klavierkonzert a-Moll / Piano Concerto in A minor | 1. Satz: Allegro affettuoso / 1st movement: Allegro affettuoso | 1 | DqZm2hG9964 Xy4Q5y9yKO4 |
144 | 1845 | Richard Wagner | Tannhäuser | Pilgerchor / Pilgrims’ Chorus | 1 | gdVh3EKSzXc fwQ6_RShsPM |
145 | 1846 | Hector Berlioz | La damnation de Faust | Marche hongroise (Rákóczi-Marsch) / Marche hongroise (Rákóczi March) | 1 | cpx7Bbvj7JI ic4SFprLNDo |
146 | 1846 | Clara Schumann | Klaviertrio g-Moll / Piano Trio in G minor | 1. Satz: Allegro moderato / 1st movement: Allegro moderato | 2 | 3aWJSVjI4i0 PwNDB8aoD_w |
147 | 1847 | Frédéric Chopin | Walzer Des-Dur op. 64 Nr. 1 „Minutenwalzer“ / Waltz in D-flat major, Op. 64 No. 1 “Minute Waltz” | | 0 | 3H0SRv8QNwk P8BT_qwenJs |
148 | 1847 | Franz Liszt | Ungarische Rhapsodie Nr. 2 / Hungarian Rhapsody No. 2 | | 0 | lmfaARxYFVo B2QfHgS2zxo |
149 | 1848 | Robert Schumann | Album für die Jugend / Album for the Young | Fröhlicher Landmann / The Happy Farmer | 0 | XtDKLdBBVWk SB_ChqUSv2M WzwtXws9EB8 |
150 | 1848 | Johann Strauss (Vater) / Johann Strauss I | Radetzky-Marsch / Radetzky March | | 0 | Z8uKsNQ-0p4 eab_eFtTKFs |
151 | 1850 | Franz Liszt | Liebestraum Nr. 3 / Liebestraum No. 3 | | 0 | 8wIluSCpTaY FZ651tNXp0Y |
152 | 1850 | Richard Wagner | Lohengrin | Brautchor (Treulich geführt) / Bridal Chorus (Treulich geführt) | 0 | LIWj7DyhwlE 8nLyFcqQQfo |
153 | 1850 | Robert Schumann | Sinfonie Nr. 3 Es-Dur „Rheinische“ / Symphony No. 3 in E-flat major “Rhenish” | 1. Satz: Lebhaft / 1st movement: Lebhaft | 1 | 3JINqN2v0us 0A5E0VDLKVw |
154 | 1851 | Franz Liszt | Grandes études de Paganini | La Campanella | 0 | WqrusoQ6xVM H1Dvg2MxQn8 |
155 | 1851 | Giuseppe Verdi | Rigoletto | La donna è mobile | 0 | 81GywihDGrw SrQV5x1sczs |
156 | 1853 | Giuseppe Verdi | Il trovatore | Vedi! le fosche notturne (Zigeunerchor) / Vedi! le fosche notturne (Anvil Chorus) | 1 | I2SRQbiYwOQ yPLo8ofn9w8 |
157 | 1853 | Giuseppe Verdi | La traviata | Libiamo ne’ lieti calici | 0 | LKTm7i_5_EQ c3sYcdBxMpM |
158 | 1853 | Franz Liszt | Klaviersonate h-Moll / Piano Sonata in B minor | | 2 | 4GPO99iTyT0 w3T_Ahz8m9E |
159 | 1854 | Franz Liszt | Les Préludes | | 1 | LIhcgSToDqA Aoa5LzxLKgM |
160 | 1858 | Jacques Offenbach | Orphée aux enfers | Galop infernal (Cancan) / Galop infernal (Can-can) | 0 | H_ov6Cz4WWw tSRYxUh5mOA |
161 | 1858 | Johann Strauss (Sohn) / Johann Strauss II | Tritsch-Tratsch-Polka / Tritsch-Tratsch Polka | | 0 | Un-I4b-p4xc RG6pzP_fC3E |
162 | 1859 | Charles Gounod | Faust | Soldatenchor (Gloire immortelle) / Soldiers’ Chorus (Gloire immortelle) | 1 | hAWTz-KIMFI cEUaslUITI4 |
163 | 1861 | Johannes Brahms | Klavierquartett Nr. 1 g-Moll / Piano Quartet No. 1 in G minor | 4. Satz: Rondo alla Zingarese / 4th movement: Rondo alla Zingarese | 2 | 9klc5KkM8fg K5Nt_IVZTTg |
164 | 1863 | Georges Bizet | Les pêcheurs de perles | Au fond du temple saint | 1 | YKSnb0gYqyU EHdU4mYQroc RpaihFkF3L8 |
165 | 1865 | Richard Wagner | Tristan und Isolde | Vorspiel / Prelude | 1 | IaZZVRd_WeU 7YGn7wilrKA | Komposition 1859 beendet / Completed in 1859
166 | 1866 | Franz von Suppè | Leichte Kavallerie / Light Cavalry | Ouvertüre / Overture | 1 | MmfW2X5DY7M 383fyEZm-x4 |
167 | 1866 | Bedřich Smetana | Die verkaufte Braut / The Bartered Bride | Ouvertüre / Overture | 1 | ktOmv2lyPak qFHhonalbs4 |
168 | 1867 | Johann Strauss (Sohn) / Johann Strauss II | An der schönen blauen Donau / The Blue Danube | | 0 | D0HkPk7b9N4 qeArleJFr9s |
169 | 1868 | Richard Wagner | Die Meistersinger von Nürnberg | Vorspiel / Prelude | 1 | utwbitVEHkc pdoFv1p04Ok |
170 | 1868 | Johannes Brahms | Ein deutsches Requiem / A German Requiem | Denn alles Fleisch, es ist wie Gras | 1 | s99iy21zjHI rGqSfP1bkKc |
171 | 1868 | Johannes Brahms | Wiegenlied „Guten Abend, gut’ Nacht“ / Lullaby “Guten Abend, gut’ Nacht” | | 0 | XQnkKuVA-8g z2Br9LAh3cM i6o22mJOcYw |
172 | 1868 | Edvard Grieg | Klavierkonzert a-Moll / Piano Concerto in A minor | 1. Satz: Allegro molto moderato / 1st movement: Allegro molto moderato | 0 | Y35ruYxvRZA NJBhjPTP4Dw |
173 | 1869 | Johannes Brahms | Ungarischer Tanz Nr. 5 / Hungarian Dance No. 5 | | 0 | -HNmVe0Mmek Nzo3atXtm54 |
174 | 1869 | Anton Bruckner | Locus iste | | 2 | gtnGMkqVPNY 17RtsaZ6lws |
175 | 1870 | Richard Wagner | Die Walküre | Walkürenritt / Ride of the Valkyries | 0 | EUrvY1XggAI PfWA2zW3eiU | Komposition 1856 beendet / Completed in 1856
176 | 1870 | Richard Wagner | Siegfried-Idyll / Siegfried Idyll | | 2 | AZ2G-WHMnLs 891JUSQplzU |
177 | 1871 | Giuseppe Verdi | Aida | Triumphmarsch / Triumphal March | 0 | AssDQbaIP_I HqNa9Cpa3L8 |
178 | 1872 | Georges Bizet | L’Arlésienne | Prélude | 1 | 9KJjuzhq5ZY QTVLHIZ9upI |
179 | 1872 | César Franck | Panis angelicus | | 1 | S10Jp16R_tw w8dZWiEuiV8 |
180 | 1874 | Giuseppe Verdi | Messa da Requiem | Dies irae | 0 | NV09oyVos8I X6cogix3cwQ |
181 | 1874 | Modest Mussorgski / Modest Mussorgsky | Bilder einer Ausstellung (Klavierfassung) / Pictures at an Exhibition (piano version) | Promenade | 0 | pqQlSkkPGI4 sYC3utr-CZE |
182 | 1874 | Johann Strauss (Sohn) / Johann Strauss II | Die Fledermaus | Ouvertüre / Overture | 0 | CjsEgqkv8sU nQSNxYK4wp0 |
183 | 1874 | Bedřich Smetana | Mein Vaterland / Má vlast | Die Moldau / Vltava (The Moldau) | 0 | 1y3cu0k8sFw 3ZJwlDPWEkg |
184 | 1874 | Camille Saint-Saëns | Danse macabre | | 1 | Z4UEilNB3xA k1s28gmLicc |
185 | 1875 | Georges Bizet | Carmen | Habanera | 0 | RJ0hm9vk000 mDIHdwNC0-0 |
186 | 1875 | Peter Tschaikowski / Pyotr Tchaikovsky | Klavierkonzert Nr. 1 b-Moll / Piano Concerto No. 1 in B-flat minor | 1. Satz / 1st movement | 0 | XU1kOOunlRk T-FmC2jZEJ8 |
187 | 1876 | Edvard Grieg | Peer Gynt | Morgenstimmung / Morning Mood | 0 | tFzOs4b_EMY UL_b-w8IUUQ |
188 | 1876 | Edvard Grieg | Peer Gynt | In der Halle des Bergkönigs / In the Hall of the Mountain King | 0 | l5zIaC8uGUE HD4mXZk4xv4 |
189 | 1876 | Johannes Brahms | Sinfonie Nr. 1 c-Moll / Symphony No. 1 in C minor | 1. Satz: Un poco sostenuto / 1st movement: Un poco sostenuto | 1 | SHK95KzvtFE MIvEyGm7AKc |
190 | 1876 | Richard Wagner | Götterdämmerung | Trauermarsch / Funeral March | 2 | _5zNH6R1zsE wXh5JprKqiU | Uraufführung beim ersten Bayreuther „Ring“ / Premiered in the first Bayreuth “Ring”
191 | 1876 | Léo Delibes | Sylvia | Pizzicati | 1 | 3PCf26s5Iy0 4qOPaUWXjz0 |
192 | 1877 | Peter Tschaikowski / Pyotr Tchaikovsky | Schwanensee / Swan Lake | Szene (Schwanenthema) / Scene (Swan Theme) | 0 | HRtDQQJ5WzI efkb0sFlu3I qxXJ20g142s |
193 | 1877 | Camille Saint-Saëns | Samson et Dalila | Mon cœur s’ouvre à ta voix | 1 | L-3VFYErrS4 aQjmg-QLfUE Rxshaasr0fo |
194 | 1878 | Peter Tschaikowski / Pyotr Tchaikovsky | Violinkonzert D-Dur / Violin Concerto in D major | 1. Satz: Allegro moderato / 1st movement: Allegro moderato | 1 | vdsZZUVMeZ8 Kbdy5Ldeo70 |
195 | 1878 | Peter Tschaikowski / Pyotr Tchaikovsky | Sinfonie Nr. 4 f-Moll / Symphony No. 4 in F minor | 1. Satz: Andante sostenuto / 1st movement: Andante sostenuto | 1 | w9cfuir9zig ZKrG1IZVaCQ |
196 | 1878 | Johannes Brahms | Violinkonzert D-Dur / Violin Concerto in D major | 3. Satz: Allegro giocoso / 3rd movement: Allegro giocoso | 1 | Vx9deXba4U0 JVf5ONAsaGY |
197 | 1878 | Antonín Dvořák | Slawischer Tanz g-Moll op. 46 Nr. 8 / Slavonic Dance in G minor, Op. 46 No. 8 | | 1 | v9ae30XcqvE RkX35hkkGZg |
198 | 1878 | Pablo de Sarasate | Zigeunerweisen | | 1 | j3QsPAoegGM L2lMjaoqqUM |
199 | 1879 | Charles-Marie Widor | Orgelsinfonie Nr. 5 / Organ Symphony No. 5 | Toccata | 1 | u8xbEuRcrhg 8D-LHqQQ_mk |
200 | 1879 | Peter Tschaikowski / Pyotr Tchaikovsky | Eugen Onegin / Eugene Onegin | Polonaise | 1 | EN40QktevOA tZS9hMR--RQ |
201 | 1880 | Peter Tschaikowski / Pyotr Tchaikovsky | Ouvertüre 1812 / 1812 Overture | | 0 | SHWFwJ23JaU 3i4f3NtLp5E |
202 | 1880 | Peter Tschaikowski / Pyotr Tchaikovsky | Streicherserenade C-Dur / Serenade for Strings in C major | 2. Satz: Walzer / 2nd movement: Waltz | 1 | hIkpvAzaAoM lCnzz8gZkZE |
203 | 1881 | Alexander Borodin | Streichquartett Nr. 2 D-Dur / String Quartet No. 2 in D major | 3. Satz: Notturno / 3rd movement: Notturno | 1 | T1aZdvRWEcc jIKss_GIZDo |
204 | 1882 | Émile Waldteufel | Les Patineurs (Schlittschuhläufer-Walzer) / Les Patineurs (The Skaters’ Waltz) | | 1 | 28tngx__10Q OgTC1cS_ma4 |
205 | 1882 | Richard Wagner | Parsifal | Vorspiel / Prelude | 2 | lv-y8v4dGS4 XdLat4f7z30 |
206 | 1883 | Johannes Brahms | Sinfonie Nr. 3 F-Dur / Symphony No. 3 in F major | 3. Satz: Poco allegretto / 3rd movement: Poco allegretto | 1 | 7m_IpY61fG8 3v_Ivd8nE0U |
207 | 1883 | Anton Bruckner | Sinfonie Nr. 7 E-Dur / Symphony No. 7 in E major | 1. Satz: Allegro moderato / 1st movement: Allegro moderato | 2 | f2_XNAgewtg klRMjT6w_sM |
208 | 1883 | Léo Delibes | Lakmé | Blumenduett / Flower Duet | 0 | Rryx1wW09n4 ngrRVWIzCYM YYJ06Cd1wl0 |
209 | 1883 | Emmanuel Chabrier | España | | 1 | PdQJbP2aq-8 4rKCYkeDTys |
210 | 1884 | Edvard Grieg | Aus Holbergs Zeit / Holberg Suite | Präludium / Prelude | 1 | M_yJfDY8bQw DxIfuV9eIAc | Orchesterfassung 1885 / Orchestral version 1885
211 | 1885 | Johannes Brahms | Sinfonie Nr. 4 e-Moll / Symphony No. 4 in E minor | 1. Satz: Allegro non troppo / 1st movement: Allegro non troppo | 1 | onwEcAR3DV0 MP4_l10L3mw |
212 | 1886 | Camille Saint-Saëns | Karneval der Tiere / The Carnival of the Animals | Aquarium | 0 | OzM3_4AJZNA Y5_lg_d37E8 fbFQ2K0T1tM |
213 | 1886 | Camille Saint-Saëns | Sinfonie Nr. 3 c-Moll „Orgelsinfonie“ / Symphony No. 3 in C minor “Organ Symphony” | 4. Satz: Maestoso / 4th movement: Maestoso | 1 | 3vipdmXX8CI aUosb3cCmTQ |
214 | 1886 | César Franck | Violinsonate A-Dur / Violin Sonata in A major | 4. Satz: Allegretto poco mosso / 4th movement: Allegretto poco mosso | 2 | gN3kfo114jY pLo4myRtKNM |
215 | 1887 | Gabriel Fauré | Pavane | | 1 | SZ0hekvostU q7pKYZFudj8 |
216 | 1888 | Gabriel Fauré | Requiem | In paradisum | 1 | 6-i1ESIRKdA OYQe_by2PL8 | Erste Fassung 1888, später erweitert / First version 1888, later expanded
217 | 1888 | Erik Satie | Gymnopédie Nr. 1 / Gymnopédie No. 1 | | 0 | EaTjt_iIs2s 4wH6o1SF_uo |
218 | 1888 | Edward Elgar | Salut d’amour | | 1 | PDIG-01NzRQ kAshqEfdWr8 |
219 | 1888 | Nikolai Rimski-Korsakow / Nikolai Rimsky-Korsakov | Scheherazade | 3. Satz: Der junge Prinz und die junge Prinzessin / 3rd movement: The Young Prince and the Young Princess | 1 | XKxTVtDZxGQ 4FhKBFTscxQ |
220 | 1888 | Gustav Mahler | Sinfonie Nr. 1 D-Dur / Symphony No. 1 in D major | 3. Satz: Feierlich und gemessen / 3rd movement: Feierlich und gemessen | 1 | dGJ3lpXnTxg ivtfkedIu_A | „Bruder Jakob“ in Moll / “Frère Jacques” in a minor key
221 | 1888 | Richard Strauss | Don Juan | | 2 | QrBHTdVUCks Kte47bbDPw4 |
222 | 1888 | César Franck | Sinfonie d-Moll / Symphony in D minor | 2. Satz: Allegretto / 2nd movement: Allegretto | 2 | jUIfGfIg_50 62157qp7Xao |
223 | 1889 | Johann Strauss (Sohn) / Johann Strauss II | Kaiser-Walzer / Emperor Waltz | | 1 | b0GshloPuD4 0fz60d9EQPI |
224 | 1890 | Peter Tschaikowski / Pyotr Tchaikovsky | Dornröschen / The Sleeping Beauty | Walzer / Waltz | 0 | XyxH78pow5g 0A840TStweA |
225 | ~1890 | Erik Satie | Gnossienne Nr. 1 / Gnossienne No. 1 | | 1 | EGFL5lXms7o av2T3l0x4D4 |
226 | 1890 | Pietro Mascagni | Cavalleria rusticana | Intermezzo | 1 | yekBZzFc4GA gaTudFU5NY0 |
227 | 1891 | Claude Debussy | Deux arabesques | Arabesque Nr. 1 / Arabesque No. 1 | 1 | lykFWJirapo Oa0lXuSt_CQ |
228 | 1891 | Johannes Brahms | Klarinettenquintett h-Moll / Clarinet Quintet in B minor | 1. Satz: Allegro / 1st movement: Allegro | 2 | kQeOlSfA53I 6tF44TBo-vE |
229 | 1892 | Peter Tschaikowski / Pyotr Tchaikovsky | Der Nussknacker / The Nutcracker | Tanz der Zuckerfee / Dance of the Sugar Plum Fairy | 0 | nl-szi1knNc LZmcxablCHI RnQRQzTZjmo |
230 | 1892 | Sergei Rachmaninow / Sergei Rachmaninoff | Prélude cis-Moll op. 3 Nr. 2 / Prelude in C-sharp minor, Op. 3 No. 2 | | 1 | 5gyXRp6XV9s 1UgYGhUijCc |
231 | 1892 | Ruggero Leoncavallo | Pagliacci | Vesti la giubba | 0 | eZCf_q5n6r8 mONTSRzdRZw |
232 | 1892 | Isaac Albéniz | Asturias (Leyenda) | | 0 | xK_2kRvahZw Y5XQLK7C7WI | Ursprünglich für Klavier / Originally for piano
233 | 1893 | Antonín Dvořák | Sinfonie Nr. 9 e-Moll „Aus der Neuen Welt“ / Symphony No. 9 in E minor “From the New World” | 4. Satz: Allegro con fuoco / 4th movement: Allegro con fuoco | 0 | UEbIzCn8zXE pGdtkUiKaA8 |
234 | 1893 | Antonín Dvořák | Streichquartett Nr. 12 F-Dur „Amerikanisches“ / String Quartet No. 12 in F major “American” | 1. Satz: Allegro ma non troppo / 1st movement: Allegro ma non troppo | 2 | BYdZvzxs5o0 Y0B06JJHiGQ |
235 | 1893 | Johannes Brahms | Intermezzo A-Dur op. 118 Nr. 2 / Intermezzo in A major, Op. 118 No. 2 | | 1 | LtFxpnBhLLg hFk0VKcM1ns |
236 | 1893 | Peter Tschaikowski / Pyotr Tchaikovsky | Sinfonie Nr. 6 h-Moll „Pathétique“ / Symphony No. 6 in B minor “Pathétique” | 3. Satz: Allegro molto vivace / 3rd movement: Allegro molto vivace | 1 | 2Gp1jppe3wo 61fQ1TLdFLc |
237 | 1893 | Engelbert Humperdinck | Hänsel und Gretel / Hansel and Gretel | Abendsegen / Evening Prayer | 0 | kGJVgf0rD70 qh8lgulmQGg |
238 | 1894 | Claude Debussy | Prélude à l’après-midi d’un faune | | 1 | 1PgCaUm6CB0 1HIrhbDnup0 |
239 | 1894 | Antonín Dvořák | Humoreske Ges-Dur op. 101 Nr. 7 / Humoresque in G-flat major, Op. 101 No. 7 | | 0 | QptG5-jBgoI bRtNpTW9uFg |
240 | 1894 | Jules Massenet | Thaïs | Méditation | 1 | 718UdiQh0CQ BvnebkboSCg |
241 | 1894 | Richard Strauss | Morgen! | | 2 | M1wy65OUD-I IZ7Jh7kYp_k |
242 | 1895 | Antonín Dvořák | Cellokonzert h-Moll / Cello Concerto in B minor | 1. Satz: Allegro / 1st movement: Allegro | 1 | o1UkK5jFALY hb0vfWm-BpA |
243 | 1895 | Richard Strauss | Till Eulenspiegels lustige Streiche / Till Eulenspiegel’s Merry Pranks | | 1 | MRng5FWduVw SS7dy3c8gZM |
244 | 1896 | Giacomo Puccini | La bohème | Che gelida manina | 1 | 6Bwcl232yx8 zSe8tfjqUKI |
245 | 1896 | Richard Strauss | Also sprach Zarathustra | Einleitung / Introduction | 0 | V8ik3QSTqZ4 Q7JZ-P5E2MY |
246 | 1896 | Amy Beach | Sinfonie e-Moll „Gaelic“ / Symphony in E minor “Gaelic” | 1. Satz: Allegro con fuoco / 1st movement: Allegro con fuoco | 2 | 3mS3QEoGdqg LNNdBi72LNQ |
247 | 1897 | Paul Dukas | Der Zauberlehrling / The Sorcerer’s Apprentice | | 0 | 0QCWs0WgQpQ I5oGxBDz1Lc |
248 | 1899 | Edward Elgar | Enigma-Variationen / Enigma Variations | Nimrod | 0 | 2PY2hwzACvA 7iM5dymBBI4 |
249 | 1899 | Jean Sibelius | Finlandia | | 1 | xcEA6XZHBlo qOSaT6U4e-8 | Endfassung 1900 / Final version 1900
250 | 1899 | Maurice Ravel | Pavane pour une infante défunte | | 1 | JuczHeMEK6E 7ASYm3K_PwM | Orchesterfassung 1910 / Orchestral version 1910
251 | 1899 | Arnold Schönberg / Arnold Schoenberg | Verklärte Nacht | | 1 | -Wssyr6VBjg cLjIlimo_Iw | Streichsextett, später für Streichorchester / String sextet, later arranged for string orchestra
252 | 1900 | Nikolai Rimski-Korsakow / Nikolai Rimsky-Korsakov | Das Märchen vom Zaren Saltan / The Tale of Tsar Saltan | Hummelflug / Flight of the Bumblebee | 0 | Q-kw9X7Glbo dADPRQG_6bo |
253 | 1900 | Giacomo Puccini | Tosca | E lucevan le stelle | 1 | 5BYJiiHEHW4 vpX1VIPCZno iGa40i6ZBlY |
254 | 1901 | Antonín Dvořák | Rusalka | Lied an den Mond / Song to the Moon | 1 | ZAJmU_pmWJk trfLkYpOglA | Komposition 1900 beendet / Completed in 1900
255 | 1901 | Sergei Rachmaninow / Sergei Rachmaninoff | Klavierkonzert Nr. 2 c-Moll / Piano Concerto No. 2 in C minor | 1. Satz: Moderato / 1st movement: Moderato | 0 | caR7C2SHdFI bp2hHNDtCqw |
256 | 1901 | Edward Elgar | Pomp and Circumstance, Marsch Nr. 1 / Pomp and Circumstance, March No. 1 | | 0 | qGIM5HdnY4g fJvRSYIVWKQ |
257 | 1901 | Maurice Ravel | Jeux d’eau | | 2 | nSNGK6dJ0qs _NsCEz8jWFg |
258 | 1901 | Gustav Mahler | Rückert-Lieder | Ich bin der Welt abhanden gekommen | 2 | Z0WAiMmxVhA hzPGV4r83zA |
259 | 1902 | Gustav Mahler | Sinfonie Nr. 5 / Symphony No. 5 | 4. Satz: Adagietto / 4th movement: Adagietto | 1 | wSdXXmrtt9w 6QBYJtsFTgw |
260 | 1902 | Cécile Chaminade | Concertino für Flöte D-Dur / Concertino for Flute in D major | | 2 | RFPE-a-UlH8 LRILEJ7zBMw |
261 | 1903 | Jean Sibelius | Kuolema | Valse triste | 1 | _9Ncyp7VPG8 N1fcR9hfuxU | Revidiert 1904 / Revised 1904
262 | 1904 | Giacomo Puccini | Madama Butterfly | Un bel dì vedremo | 1 | kQoMpf379aI nciU-cDSNP4 H38znDjlgrQ |
263 | 1904 | Gustav Mahler | Sinfonie Nr. 6 a-Moll / Symphony No. 6 in A minor | 1. Satz: Allegro energico / 1st movement: Allegro energico | 2 | nJ1pUXu1aJM AS4EQGZUwJw |
264 | 1905 | Claude Debussy | Suite bergamasque | Clair de lune | 0 | TDXOw2XEHGw AhsLh1iQ_qo | Begonnen um 1890, für den Druck 1905 überarbeitet / Begun around 1890, revised for publication in 1905
265 | 1905 | Claude Debussy | La Mer | 1. Satz: De l’aube à midi sur la mer / 1st movement: De l’aube à midi sur la mer | 1 | HHrNszqYgTo mxcWbYSu--Q |
266 | 1905 | Franz Lehár | Die lustige Witwe / The Merry Widow | Lippen schweigen | 1 | tAXm9U-IN3g kmH5Ir0lo4c |
267 | 1905 | Richard Strauss | Salome | Tanz der sieben Schleier / Dance of the Seven Veils | 1 | 1ZIyjLmqoe0 OCQL9IuTlDw |
268 | 1905 | Jean Sibelius | Violinkonzert d-Moll / Violin Concerto in D minor | 1. Satz: Allegro moderato / 1st movement: Allegro moderato | 1 | x8X4g75DXwQ rf8uUgwKweg | Endfassung, erste Fassung 1904 / Final version, first version 1904
269 | 1906 | Gustav Mahler | Sinfonie Nr. 8 Es-Dur / Symphony No. 8 in E-flat major | Veni, creator spiritus | 2 | ccIKEvqJwdI q1oYkxXqqY4 | Uraufführung 1910 / Premiered in 1910
270 | 1907 | Sergei Rachmaninow / Sergei Rachmaninoff | Sinfonie Nr. 2 e-Moll / Symphony No. 2 in E minor | 3. Satz: Adagio / 3rd movement: Adagio | 1 | YtjIExVAXxY 8Fqo0_jFd50 |
271 | 1908 | Claude Debussy | Children’s Corner | Golliwogg’s Cakewalk | 1 | kKtX1r6oJKM p5Rhv1E3tEM |
272 | 1908 | Maurice Ravel | Gaspard de la nuit | Ondine | 2 | vIBOwg8NGmA DjXyoEfUVQg |
273 | 1908 | Alexander Skrjabin / Alexander Scriabin | Le Poème de l’extase | | 2 | cP6g0hoEqdU Ce9LAbu35os |
274 | 1908 | Anton Webern | Passacaglia für Orchester op. 1 / Passacaglia for Orchestra, Op. 1 | | 2 | nNaUQbDsKYU yyaQ-gKLm2Y |
275 | ~1908 | Alban Berg | Klaviersonate op. 1 / Piano Sonata, Op. 1 | | 2 | wwPiZrF398k fq1EAc48xHs |
276 | 1909 | Richard Strauss | Elektra | Allein! Weh, ganz allein | 2 | PBpQrUSQ7C8 -LYVumQWbS0 |
277 | 1909 | Sergei Rachmaninow / Sergei Rachmaninoff | Klavierkonzert Nr. 3 d-Moll / Piano Concerto No. 3 in D minor | 1. Satz: Allegro ma non tanto / 1st movement: Allegro ma non tanto | 1 | 5T74S9RPjkQ VE60W7c5zuc |
278 | 1909 | Gustav Mahler | Das Lied von der Erde | Das Trinklied vom Jammer der Erde | 2 | VOSJhOIsSsM _EvQxerTX0U |
279 | 1909 | Arnold Schönberg / Arnold Schoenberg | Drei Klavierstücke op. 11 / Three Piano Pieces, Op. 11 | Nr. 1: Mäßige / No. 1: Mäßige | 2 | U2GO3aCT0VE MbHnXVY_iMQ |
280 | 1910 | Igor Strawinsky / Igor Stravinsky | Der Feuervogel / The Firebird | Höllentanz des Kaschtschei / Infernal Dance of King Kashchei | 1 | AgOfoBb5UOA 75AetfEOutg |
281 | 1910 | Ralph Vaughan Williams | Fantasia on a Theme by Thomas Tallis | | 1 | P04yfGRNebM 9qnVyR4J3ZQ |
282 | 1910 | Claude Debussy | Préludes I | La fille aux cheveux de lin | 1 | 7aKmkej02CQ OIckEz8ZXGQ N6f7timoZI8 |
283 | 1911 | Richard Strauss | Der Rosenkavalier | Walzer (Suite) / Waltzes (suite) | 1 | 7PP5cMyts58 G9cia0KBjAM |
284 | 1911 | Igor Strawinsky / Igor Stravinsky | Petruschka / Petrushka | Russischer Tanz / Russian Dance | 1 | ClPDx2LQuuk CaWHHxhatfE FG80pi2Rjb0 |
285 | 1911 | Béla Bartók | Allegro barbaro | | 1 | mpJ27XC27vA TnlR5FBlHnc |
286 | 1911 | Arnold Schönberg / Arnold Schoenberg | Gurre-Lieder | Orchestervorspiel / Orchestral Prelude | 2 | wLdG3EsU8FQ i2elyApdxLk |
287 | 1912 | Arnold Schönberg / Arnold Schoenberg | Pierrot lunaire | Mondestrunken | 1 | eb7r9CMyeqQ 4ZUQSw9yP5I |
288 | 1912 | Maurice Ravel | Daphnis et Chloé | Lever du jour | 1 | tPuzMJNz9c8 EheBKkydfoo |
289 | 1913 | Igor Strawinsky / Igor Stravinsky | Le sacre du printemps / The Rite of Spring | Tanz der jungen Mädchen / Dance of the Young Girls | 0 | q0ZUMEN0trQ t3fjUneaqxY |
290 | 1913 | Claude Debussy | Syrinx | | 2 | FJQr3Odvoqg RNjroFNi7mA |
291 | 1913 | Anton Webern | Sechs Bagatellen op. 9 / Six Bagatelles, Op. 9 | Nr. 1: Mäßig / No. 1: Mäßig | 2 | 0eIuo4gLXOQ 7DjJhaqp1sI |
292 | 1914 | Ralph Vaughan Williams | The Lark Ascending | | 1 | Cyw6Ul2Rx3w ZR2JlDnT2l8 | Orchesterfassung um 1920 / Orchestral version c. 1920
293 | 1915 | Manuel de Falla | El amor brujo | Ritueller Feuertanz / Ritual Fire Dance | 1 | ODhSn8ygpVc iPCX1V4srJs ZQZ5P4iII9s |
294 | 1915 | Béla Bartók | Rumänische Volkstänze / Romanian Folk Dances | Stabtanz / Stick Dance | 1 | Dpnrw0z2yg8 s4ZLem8JR_o |
295 | 1915 | Richard Strauss | Eine Alpensinfonie / An Alpine Symphony | Sonnenaufgang / Sunrise | 2 | 1-toTyu7bxk 1hLaag_mU5I |
296 | 1915 | Sergei Rachmaninow / Sergei Rachmaninoff | Vocalise | | 1 | EhZuVoYRAP0 b0FpMjsBerY |
297 | 1917 | Gustav Holst | The Planets | Mars, the Bringer of War | 1 | EWwe4UTHlDI DfbIjVJSzTM | „Mars“ entstand schon 1914 / “Mars” was written in 1914
298 | 1917 | Sergei Prokofjew / Sergei Prokofiev | Sinfonie Nr. 1 D-Dur „Klassische“ / Symphony No. 1 in D major “Classical” | 1. Satz: Allegro / 1st movement: Allegro | 1 | Hp8Xhn8fB5g D3vj9qU5FOI |
299 | 1917 | Maurice Ravel | Le tombeau de Couperin | Prélude | 2 | oWe4ggkUXVU wG1hxV-suC0 |
300 | 1918 | Giacomo Puccini | Gianni Schicchi | O mio babbino caro | 0 | LXHQYcFdJsI m-LRnYsTyrk |
301 | 1918 | Lili Boulanger | D’un matin de printemps | | 2 | EsPPkjvgCq8 HnN4XjnL9vM |
302 | 1919 | Edward Elgar | Cellokonzert e-Moll / Cello Concerto in E minor | 1. Satz: Adagio – Moderato / 1st movement: Adagio – Moderato | 1 | tPqBa5Or8XE RRLCzWmryxM |
303 | 1919 | Jean Sibelius | Sinfonie Nr. 5 Es-Dur / Symphony No. 5 in E-flat major | 3. Satz: Allegro molto / 3rd movement: Allegro molto | 2 | f_HAuyfqMu0 hfbj3KE2t_Y | Endfassung, erste Fassung 1915 / Final version, first version 1915
304 | 1920 | Maurice Ravel | La Valse | | 2 | CeomfSaTHzc hE6C9MBZyx4 |
305 | 1920 | Erich Wolfgang Korngold | Die tote Stadt | Glück, das mir verblieb | 2 | IsoGCR7V3Qc r4UzY-Li5t0 |
306 | 1920 | Darius Milhaud | Le bœuf sur le toit | | 2 | q6gc2t6UPB8 8WhjEaWezgw |
307 | 1921 | Sergei Prokofjew / Sergei Prokofiev | Die Liebe zu den drei Orangen / The Love for Three Oranges | Marsch / March | 2 | -T8QXiiPT3A e8xDrQszKmE |
308 | 1923 | Arthur Honegger | Pacific 231 | | 2 | PkQN6x-NZFo UVF5RAeaTTE |
309 | 1923 | Arnold Schönberg / Arnold Schoenberg | Suite für Klavier op. 25 / Suite for Piano, Op. 25 | Präludium / Prelude | 2 | GBWzWLo5G8M xrm9Qwc5kNQ NxbS9jmsEPY | Erste durchgehend zwölftönige Komposition Schönbergs / Schoenberg’s first composition to be twelve-tone throughout
310 | 1924 | George Gershwin | Rhapsody in Blue | | 0 | GbJede-o6gM wrafY5ILDBo |
311 | 1924 | Ottorino Respighi | Pini di Roma | I pini di Villa Borghese | 1 | PGEh9bbqM8w cv5Nrug4ZMU |
312 | 1925 | Alban Berg | Wozzeck | 1. Akt, 3. Szene: Militärmarsch / Act 1, Scene 3: Military March | 2 | 3kxT2Jwi_XA pczMf-EwAGc bVRN-ce4NwI |
313 | 1926 | Giacomo Puccini | Turandot | Nessun dorma | 0 | yb4l2PpNHb4 kDevcQnhet0 |
314 | 1926 | Leoš Janáček | Sinfonietta | 1. Satz: Allegretto (Fanfare) / 1st movement: Allegretto (Fanfare) | 1 | 1aQscaXUm0A sJNLHNBxKYU |
315 | 1928 | Maurice Ravel | Boléro | | 0 | r30D3SW4OVw cmNEvSFWftc |
316 | 1928 | George Gershwin | An American in Paris | | 1 | eoEYxeYHCfI YuS3Vwsl4fo |
317 | 1928 | Kurt Weill | Die Dreigroschenoper / The Threepenny Opera | Die Moritat von Mackie Messer / Mack the Knife | 0 | AZuFkaOJFsQ MC7aAi0Q0qM |
318 | 1928 | Arnold Schönberg / Arnold Schoenberg | Variationen für Orchester op. 31 / Variations for Orchestra, Op. 31 | Introduktion / Introduction | 2 | 1eHDzZdmqBs XgphWd6sbv4 |
319 | 1928 | Béla Bartók | Streichquartett Nr. 4 / String Quartet No. 4 | 5. Satz: Allegro molto / 5th movement: Allegro molto | 2 | CK0TPuifgxs f-RMvKSH8fI |
320 | 1930 | Igor Strawinsky / Igor Stravinsky | Psalmensinfonie / Symphony of Psalms | 1. Satz: Exaudi orationem meam / 1st movement: Exaudi orationem meam | 2 | 0BeRtgg0br0 s8pu9KbNBkE |
321 | 1931 | Maurice Ravel | Klavierkonzert G-Dur / Piano Concerto in G major | 2. Satz: Adagio assai / 2nd movement: Adagio assai | 1 | W1hyEjZros8 o3uFDGCgGf8 |
322 | 1931 | Edgard Varèse | Ionisation | | 2 | l-x68mFeTYk 089iQxeEyY4 |
323 | 1934 | Sergei Rachmaninow / Sergei Rachmaninoff | Rhapsodie über ein Thema von Paganini / Rhapsody on a Theme of Paganini | 18. Variation / Variation 18 | 1 | pGiFVbEWC40 ThTU04p3drM |
324 | 1934 | Sergei Prokofjew / Sergei Prokofiev | Leutnant Kijé / Lieutenant Kijé | Troika | 1 | MlpcA_8F7rY Eu69ToYe6ak |
325 | 1934 | Paul Hindemith | Sinfonie „Mathis der Maler“ / Symphony “Mathis der Maler” | 1. Satz: Engelkonzert / 1st movement: Angelic Concert | 2 | quf5fstdCmM rrq7ElIV-Vc |
326 | 1935 | Alban Berg | Violinkonzert „Dem Andenken eines Engels“ / Violin Concerto “To the Memory of an Angel” | 1. Satz: Andante / 1st movement: Andante | 1 | usBUM-AX0Hs zETUuPFI3Fo |
327 | 1935 | George Gershwin | Porgy and Bess | Summertime | 0 | FNCygIiE-zg GO7qkY7OG2Y PAP_UBHvXwA |
328 | 1936 | Sergei Prokofjew / Sergei Prokofiev | Peter und der Wolf / Peter and the Wolf | Peters Thema / Peter’s Theme | 0 | VKCOc3Jeu1U rroIFbQvpi8 kcZAO8hSdHw |
329 | 1936 | Samuel Barber | Adagio for Strings | | 0 | DYLIf6FGVTI WAoLJ8GbA4Y | Langsamer Satz des Streichquartetts op. 11 / Slow movement of the String Quartet, Op. 11
330 | 1936 | Béla Bartók | Musik für Saiteninstrumente, Schlagzeug und Celesta / Music for Strings, Percussion and Celesta | 3. Satz: Adagio / 3rd movement: Adagio | 1 | pUoJSb9j_74 lX8GO5IZFJQ | Bekannt aus „The Shining“ / Known from “The Shining”
331 | 1936 | Arnold Schönberg / Arnold Schoenberg | Violinkonzert / Violin Concerto | 1. Satz: Poco allegro / 1st movement: Poco allegro | 2 | uWlTfzMpzKs VsKHZxINFHU |
332 | 1937 | Carl Orff | Carmina Burana | O Fortuna | 0 | qg3B97_O9R4 n_U5vG--7v4 VImp5EcN5TQ |
333 | 1937 | Dmitri Schostakowitsch / Dmitri Shostakovich | Sinfonie Nr. 5 d-Moll / Symphony No. 5 in D minor | 4. Satz: Allegro non troppo / 4th movement: Allegro non troppo | 1 | oHTr1JAwVAk KNUfrJgSoPI |
334 | 1938 | Sergei Prokofjew / Sergei Prokofiev | Romeo und Julia / Romeo and Juliet | Tanz der Ritter / Dance of the Knights | 0 | XX6GHiFKovw dIUi8gAC-1w | Komponiert 1935, Uraufführung in Brünn / Composed in 1935, premiered in Brno
335 | 1938 | Heitor Villa-Lobos | Bachianas Brasileiras Nr. 5 / Bachianas Brasileiras No. 5 | Aria (Cantilena) | 1 | JjbjUnwhzx4 kckxPA2EvVc |
336 | 1939 | Joaquín Rodrigo | Concierto de Aranjuez | 2. Satz: Adagio / 2nd movement: Adagio | 0 | bIozwCC-EA4 f4G7FYpxUko |
337 | 1941 | Olivier Messiaen | Quatuor pour la fin du temps | Louange à l’éternité de Jésus | 2 | Y0QqS-QfSxw HZjHl4QMJsQ JbKFu4ngdEI |
338 | 1941 | Dmitri Schostakowitsch / Dmitri Shostakovich | Sinfonie Nr. 7 C-Dur „Leningrader“ / Symphony No. 7 in C major “Leningrad” | 1. Satz: Allegretto / 1st movement: Allegretto | 1 | mNLkvFy_16g raU5ShMipnA |
339 | 1941 | Aram Chatschaturjan / Aram Khachaturian | Maskerade / Masquerade | Walzer / Waltz | 1 | gEr-yDnm704 hnnXe1SDGrE |
340 | 1942 | Aram Chatschaturjan / Aram Khachaturian | Gajaneh / Gayane | Säbeltanz / Sabre Dance | 0 | gNCs7CGva4Q 3GJnBdw5ziE |
341 | 1942 | Aaron Copland | Fanfare for the Common Man | | 1 | T_UiNBnBsQY ZdqjcMmjeaA |
342 | 1942 | Aaron Copland | Rodeo | Hoe-Down | 1 | 4jbfUKfEf64 hBMGsUNRL7k |
343 | 1942 | Arnold Schönberg / Arnold Schoenberg | Klavierkonzert / Piano Concerto | 1. Satz: Andante / 1st movement: Andante | 2 | 04wZEH-OV9k cz5eGg5f28U |
344 | 1943 | Béla Bartók | Konzert für Orchester / Concerto for Orchestra | 5. Satz: Finale / 5th movement: Finale | 2 | KVJbSlednp8 LizRKLiu8uQ |
345 | 1945 | Benjamin Britten | Peter Grimes | Four Sea Interludes: Dawn | 2 | 4HQp9IUGYDg _CGIxr01FVE |
346 | 1945 | Richard Strauss | Metamorphosen | | 2 | 3MS0TSFULH0 LwEFqJezfDg |
347 | 1947 | Arnold Schönberg / Arnold Schoenberg | A Survivor from Warsaw | | 1 | tCP95LIhdRQ M2OZGPFc4ms |
348 | 1948 | Richard Strauss | Vier letzte Lieder / Four Last Songs | Im Abendrot | 1 | 2lXcEs0e7rg WZCWHpgYgGg AXPpXrEQ3Qk |
`;
