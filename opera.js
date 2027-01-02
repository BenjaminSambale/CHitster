// Edition "Opera only". The lines have the same format as in pieces.js. Numbers start at 1001 here,
// so that they stay unique. The year is always that of the premiere.
// Operettas and musicals are left out on purpose.

// Operas from pieces.js that are also part of this edition:
const OPERA_FROM_PIECES = '1 6 11 12 18 33 44 46 54 67 70 75 76 98 99 104 121 124 127 131 138 139 141 144 152 155 156 157 162 164 165 167 169 175 177 185 190 193 200 205 208 226 231 237 240 244 252 253 254 262 267 276 283 300 305 307 312 313 327 345';

const OPERA = String.raw`
1001 | 1600 | Jacopo Peri | Euridice | Prolog: Io, che d’alti sospir / Prologue: Io, che d’alti sospir | 2 | C1WSXoKJVJ4 AHZPao1eWxQ | Älteste vollständig erhaltene Oper / The oldest opera to survive complete
1002 | 1607 | Claudio Monteverdi | L’Orfeo | Possente spirto | 2 | 5CZnZwb3u_g ngeurQnM4qM |
1003 | 1625 | Francesca Caccini | La liberazione di Ruggiero | Sinfonia und Prolog / Sinfonia and Prologue | 2 | KQAXxKcfook 6xKzVeOQo3Y | Wohl die erste Oper einer Komponistin / Probably the first opera by a woman
1004 | 1640 | Claudio Monteverdi | Il ritorno d’Ulisse in patria | Di misera regina | 2 | pyYAr6dW69Y fgindMXeATo |
1005 | 1649 | Francesco Cavalli | Giasone | Delizie, contenti | 2 | v9BNCWIFPLY ML9y0HjjtP8 |
1006 | 1651 | Francesco Cavalli | La Calisto | Restino imbalsamate | 2 | 26Knna5OQBI mT0ExJVHb7E |
1007 | 1656 | Antonio Cesti | L’Orontea | Intorno all’idol mio | 2 | 018jT2MLe2U bMc9e5os1ME |
1008 | 1676 | Jean-Baptiste Lully | Atys | Dormons, dormons tous | 2 | Nfkqd-IaTRc dE34aUFxDFI |
1009 | 1686 | Jean-Baptiste Lully | Armide | Passacaille | 2 | tb8YjkJ5azE RK6k0oF8OHM |
1010 | 1692 | Henry Purcell | The Fairy Queen | Hark! The echoing air | 2 | PRlY4Fr_QpQ 9RJ5WlJzmfI | Semi-Oper / Semi-opera
1011 | 1694 | Alessandro Scarlatti | Il Pirro e Demetrio | Le violette | 2 | xbQuYNg1IvM Y6LgkMmekl4 |
1012 | 1709 | Georg Friedrich Händel / George Frideric Handel | Agrippina | Ogni vento | 2 | g4fwTJcTzgM ywyUZ6mnVtw |
1013 | 1722 | Giovanni Bononcini | Griselda | Per la gloria d’adorarvi | 2 | S5RVdMzQ5fY pgDZO-kQx3U |
1014 | 1724 | Antonio Vivaldi | Il Giustino | Vedrò con mio diletto | 1 | zrDaMzFjMps eXT47UktXY8 |
1015 | 1724 | Georg Friedrich Händel / George Frideric Handel | Giulio Cesare in Egitto | V’adoro, pupille | 2 | OasUKwUtq2M 16vqP-EAo4M |
1016 | 1725 | Georg Philipp Telemann | Pimpinone | Wilde Hummel, böser Engel (Duett) / Wilde Hummel, böser Engel (duet) | 2 | P3JV2_7pUBc _0R2ikgHNBs |
1017 | 1725 | Georg Friedrich Händel / George Frideric Handel | Rodelinda | Dove sei, amato bene | 2 | JacfxMyc-os Dyw9YQejLn8 |
1018 | 1727 | Antonio Vivaldi | Orlando furioso | Sol da te, mio dolce amore | 2 | KmQqzRxlt0g mY5nb91Bd3s |
1019 | 1733 | Giovanni Battista Pergolesi | La serva padrona | Stizzoso, mio stizzoso | 1 | I1NsPkfSlG8 rMcObRDmsJQ |
1020 | 1735 | Nicola Porpora | Polifemo | Alto Giove | 1 | MpTT_Iaxmwk CTzMjUAVPZE | Bekannt aus dem Film „Farinelli“ / Known from the film “Farinelli”
1021 | 1735 | Georg Friedrich Händel / George Frideric Handel | Alcina | Tornami a vagheggiar | 1 | 2sLn59APtSE gsqGsRZVxKE |
1022 | 1735 | Georg Friedrich Händel / George Frideric Handel | Ariodante | Scherza infida | 2 | xy7QsSWdHYQ pl16zhlLvxs |
1023 | 1735 | Antonio Vivaldi | Griselda | Agitata da due venti | 2 | i1ORhprWFyM 9dT58kVOK0k |
1024 | 1737 | Jean-Philippe Rameau | Castor et Pollux | Tristes apprêts | 2 | 41iKxm4nerU 0gZXi4uksPU |
1025 | 1745 | Jean-Philippe Rameau | Platée | Aux langueurs d’Apollon | 2 | FfXv9EbbrEc TSLHmxPkBjA |
1026 | 1776 | Christoph Willibald Gluck | Alceste (Pariser Fassung) / Alceste (Paris version) | Divinités du Styx | 2 | 10Pwl1Cm7Tc 3KV9P21t14g | Italienische Fassung Wien 1767 / Italian version, Vienna 1767
1027 | 1777 | Joseph Haydn | Il mondo della luna | Ouvertüre / Overture | 2 | j92aPNmLH-g LNaRoTwgo48 |
1028 | 1779 | Christoph Willibald Gluck | Iphigénie en Tauride | Ô malheureuse Iphigénie | 2 | myzuQmCJ564 B3IaEzrPWYs |
1029 | 1780 | Joseph Bologne, Chevalier de Saint-Georges | L’amant anonyme | Ouvertüre / Overture | 2 | iBbuAS6-YtI qICx2uwdA94 |
1030 | 1781 | Wolfgang Amadeus Mozart | Idomeneo | Ouvertüre / Overture | 2 | fUKrfUzjuQE p5AynFDWhWw |
1031 | 1782 | Wolfgang Amadeus Mozart | Die Entführung aus dem Serail / The Abduction from the Seraglio | Ouvertüre / Overture | 1 | -Nqn5Dfw6hU ej0n7EY0yME |
1032 | 1782 | Wolfgang Amadeus Mozart | Die Entführung aus dem Serail / The Abduction from the Seraglio | O, wie will ich triumphieren | 1 | poPJtUulA70 Th9YWFdIKBY |
1033 | 1784 | André-Ernest-Modeste Grétry | Richard Cœur-de-lion | Je crains de lui parler la nuit | 2 | wk8O1Sd0zdA ztgeMwDixJE | Zitiert in Tschaikowskis „Pique Dame“ / Quoted in Tchaikovsky’s “The Queen of Spades”
1034 | 1786 | Wolfgang Amadeus Mozart | Le nozze di Figaro | Voi che sapete | 0 | JksFWKnou7g dyiDgoHC5Zc |
1035 | 1786 | Wolfgang Amadeus Mozart | Le nozze di Figaro | Non più andrai | 0 | 9hSLTHrI7No 9M2pKUKmWiQ |
1036 | 1787 | Wolfgang Amadeus Mozart | Don Giovanni | Fin ch’han dal vino (Champagnerarie) / Fin ch’han dal vino (Champagne Aria) | 0 | VokUb5vNyNM 6rvQ6iC4NKA |
1037 | 1787 | Wolfgang Amadeus Mozart | Don Giovanni | Madamina, il catalogo è questo | 1 | ZNe1_SUBdkY jRJFKpUSpYw |
1038 | 1788 | Giovanni Paisiello | La molinara | Nel cor più non mi sento | 2 | F1GQn7yaysc NJ0jUcwLuKY |
1039 | 1790 | Wolfgang Amadeus Mozart | Così fan tutte | Come scoglio | 2 | 6vmMECzy9d8 aZl7RzAFYS8 |
1040 | 1791 | Wolfgang Amadeus Mozart | Die Zauberflöte / The Magic Flute | Der Vogelfänger bin ich ja | 0 | P0Onnk0mj2E Uc45Qu_Hryw |
1041 | 1791 | Wolfgang Amadeus Mozart | Die Zauberflöte / The Magic Flute | In diesen heil’gen Hallen | 0 | T49M5IeFoNY hpMIg4q6rgI |
1042 | 1791 | Wolfgang Amadeus Mozart | La clemenza di Tito | Parto, parto | 2 | wQFjdlj0k4c nuVeaKKcZdo |
1043 | 1792 | Domenico Cimarosa | Il matrimonio segreto | Ouvertüre / Overture | 2 | hz7grvpCHpo 7JhdJYUkTOM |
1044 | 1797 | Luigi Cherubini | Médée | Ouvertüre / Overture | 2 | c4rJatsBlRY zZPrg0QuDTc |
1045 | 1806 | Ludwig van Beethoven | Leonoren-Ouvertüre Nr. 3 / Leonore Overture No. 3 | | 1 | 5OibQYjPUqc pYmMqY9nS8I | Für die zweite Fassung des „Fidelio“ / For the second version of “Fidelio”
1046 | 1813 | Gioachino Rossini | Tancredi | Di tanti palpiti | 2 | xP4zv0XBLdg 3FfhrHcDDPs |
1047 | 1813 | Gioachino Rossini | L’italiana in Algeri | Ouvertüre / Overture | 1 | PCDOAScOHYI 03Ey9aWQwME |
1048 | 1814 | Ludwig van Beethoven | Fidelio | Ouvertüre / Overture | 1 | b5yOsSc4PR0 h-cnu-3vWCY | Endfassung, erste Fassung 1805 / Final version, first version 1805
1049 | 1816 | Gioachino Rossini | Il barbiere di Siviglia | Una voce poco fa | 0 | r7VrTrJHLgs c2A0Bp8VxyI |
1050 | 1817 | Gioachino Rossini | La Cenerentola | Nacqui all’affanno … Non più mesta | 1 | tUa5lymsQm4 55z0aU_9iig |
1051 | 1821 | Carl Maria von Weber | Der Freischütz | Ouvertüre / Overture | 0 | w2zBdwF7mgk nqjNp9t2B9E |
1052 | 1823 | Gioachino Rossini | Semiramide | Ouvertüre / Overture | 2 | EG6Dp5FptnU lVDJTK1w9gY |
1053 | 1825 | François-Adrien Boieldieu | La dame blanche | Ouvertüre / Overture | 2 | bCwoMoTfAoM uCTviyU6muA |
1054 | 1826 | Carl Maria von Weber | Oberon | Ouvertüre / Overture | 2 | Yf0FImn2Lz4 ojlWDmeXUOg |
1055 | 1828 | Daniel-François-Esprit Auber | La muette de Portici | Ouvertüre / Overture | 2 | iKgVU0ku4cM hQ1gKn_62zQ | Eine Aufführung löste 1830 die belgische Revolution mit aus / A performance in 1830 helped spark the Belgian Revolution
1056 | 1830 | Vincenzo Bellini | I Capuleti e i Montecchi | Oh! quante volte | 2 | bG-PPcL29Ws hXcpGvJMXWo |
1057 | 1831 | Vincenzo Bellini | La sonnambula | Ah! non credea mirarti | 2 | 9_jV3MmDpmo HK0HudwR5mM |
1058 | 1835 | Vincenzo Bellini | I puritani | A te, o cara | 2 | _GR3_kptNRI SLk_9TJXxbg |
1059 | 1835 | Fromental Halévy | La Juive | Rachel, quand du Seigneur | 2 | ykmpjs8JIxw uSsLr91MvSw |
1060 | 1836 | Giacomo Meyerbeer | Les Huguenots | Nobles seigneurs, salut | 2 | gCkLeb6vj08 HMxNweTZ34M |
1061 | 1836 | Michail Glinka / Mikhail Glinka | Ein Leben für den Zaren / A Life for the Tsar | Slawsja / Slavsya | 2 | GYUxZb1QXhk 206Xdey1pkc |
1062 | 1837 | Albert Lortzing | Zar und Zimmermann | Holzschuhtanz / Clog Dance | 0 | y8vfX2304Ak 3iZbuz5yRx8 |
1063 | 1838 | Hector Berlioz | Benvenuto Cellini | Ouvertüre / Overture | 2 | JqugyPRpy44 Vl2FK0k5jS0 |
1064 | 1840 | Gaetano Donizetti | La fille du régiment | Ah! mes amis | 1 | lPjTsfcgeHM 8TRNOLdpdtc | Neun hohe C / Nine high Cs
1065 | 1842 | Richard Wagner | Rienzi | Ouvertüre / Overture | 2 | pfSDxhB7MaI kJSLxJ2wA_Y |
1066 | 1842 | Albert Lortzing | Der Wildschütz | Fünftausend Taler | 2 | lByMNQvlVBo 3UG3SOsgzOw |
1067 | 1843 | Gaetano Donizetti | Don Pasquale | Com’è gentil | 2 | cSpgW-8iUSc _Ts7c1LcmhA |
1068 | 1843 | Richard Wagner | Der fliegende Holländer / The Flying Dutchman | Steuermann, lass die Wacht | 0 | UUVWMEc-4-I h4_TWpCUjs4 |
1069 | 1844 | Giuseppe Verdi | Ernani | Ernani, involami | 2 | kKvbNvleWrU eqotGqKmmHY |
1070 | 1845 | Richard Wagner | Tannhäuser | O du mein holder Abendstern | 0 | YSxmCXqr0jQ ZBoMsgtQwhQ |
1071 | 1847 | Friedrich von Flotow | Martha | Ach, so fromm | 1 | Gx7xAsGswpk dGXRTOE0ci4 |
1072 | 1849 | Otto Nicolai | Die lustigen Weiber von Windsor / The Merry Wives of Windsor | Ouvertüre / Overture | 0 | LJOSgx5C9I0 V0xcmQfqDsU |
1073 | 1849 | Giacomo Meyerbeer | Le prophète | Krönungsmarsch / Coronation March | 1 | l_s8Yo0Q9II wihYKsMgK2M |
1074 | 1849 | Giuseppe Verdi | Luisa Miller | Quando le sere al placido | 2 | QHkWv1fy4-w IGoaygJZd-s |
1075 | 1850 | Richard Wagner | Lohengrin | In fernem Land | 1 | iK5mB72IRwI bq-FF0qdPx8 |
1076 | 1851 | Giuseppe Verdi | Rigoletto | Caro nome | 1 | Fb5f6MYhvtM vQNW-KuB8_Y |
1077 | 1851 | Giuseppe Verdi | Rigoletto | Bella figlia dell’amore | 0 | TxQEKip8bls 1jiZPNikXxU |
1078 | 1853 | Giuseppe Verdi | Il trovatore | Di quella pira | 0 | SS7QERnB39g O8bJyPF3i30 |
1079 | 1853 | Giuseppe Verdi | La traviata | Sempre libera | 0 | kg0MUuqrYik APb-I9CowlU |
1080 | 1859 | Giuseppe Verdi | Un ballo in maschera | Eri tu | 2 | 68cdB5L1QwI KkmwxqjL3ck |
1081 | 1859 | Charles Gounod | Faust | Ah! je ris (Juwelenarie) / Ah! je ris (Jewel Song) | 0 | ZrSgEZ4Ox0w pVlkaAj2D2Y |
1082 | 1861 | Ferenc Erkel | Bánk bán | Hazám, hazám | 2 | 3WcwyAj6RiI _7dm4bpDwLI |
1083 | 1863 | Hector Berlioz | Les Troyens | Nuit d’ivresse et d’extase infinie | 2 | AV91oa1IPnI cfyG63fQNmg | 1863 nur der zweite Teil aufgeführt / Only the second part was performed in 1863
1084 | 1865 | Richard Wagner | Tristan und Isolde | Mild und leise (Liebestod) | 0 | m3pMihomyag TCekswVW13M |
1085 | 1865 | Giacomo Meyerbeer | L’Africaine | Ô paradis | 2 | pJq83Tg4PKg PscOgqZbEbw |
1086 | 1866 | Ambroise Thomas | Mignon | Connais-tu le pays | 2 | YH-dcFzYI1E UVGylwi7NNc |
1087 | 1867 | Charles Gounod | Roméo et Juliette | Je veux vivre | 1 | nIkYXVUOe_0 0C2J9Hdh0RQ |
1088 | 1867 | Giuseppe Verdi | Don Carlos | Ella giammai m’amò | 1 | bDzLeaVw9k8 of4jF1F1tsw | Uraufführung in Paris auf Französisch / Premiered in Paris, in French
1089 | 1868 | Arrigo Boito | Mefistofele | Prolog: Ave, Signor / Prologue: Ave, Signor | 2 | xik_76WQiq4 99NlBUSMP-Q |
1090 | 1869 | Richard Wagner | Das Rheingold | Vorspiel / Prelude | 1 | tAr18_90sHs BRJdpHEjxOs |
1091 | 1869 | Giuseppe Verdi | La forza del destino | Ouvertüre / Overture | 0 | QvjqrI24SsE nCNUz_ypIAQ | Ouvertüre erst für die Mailänder Fassung 1869, Oper von 1862 / The opera dates from 1862, the overture was written for the Milan version of 1869
1092 | 1870 | Richard Wagner | Die Walküre | Winterstürme wichen dem Wonnemond | 1 | YGgfoJRMy9M aqcdcPLD_Bw |
1093 | 1870 | Antônio Carlos Gomes | Il Guarany | Ouvertüre / Overture | 2 | AgfqY3T0q78 H3abGir6pvE |
1094 | 1871 | Giuseppe Verdi | Aida | Celeste Aida | 0 | 6_-XKotekbA jt2CiHHM6VA |
1095 | 1874 | Modest Mussorgski / Modest Mussorgsky | Boris Godunow / Boris Godunov | Krönungsszene / Coronation Scene | 1 | FYNzyaxZrzE L2aZ_N8mRLg |
1096 | 1875 | Georges Bizet | Carmen | Votre toast (Toréador) | 0 | GoT7ts-2Ick djFBl-m6g6c |
1097 | 1875 | Georges Bizet | Carmen | Vorspiel / Prelude | 0 | b4C_c7hf0ac QXW-8fS0Ubk |
1098 | 1876 | Amilcare Ponchielli | La Gioconda | Tanz der Stunden / Dance of the Hours | 0 | 2oul7U3nNtE k8Jre-QdThI |
1099 | 1876 | Richard Wagner | Siegfried | Nothung! Nothung! | 2 | -9VgIDNSws4 HSrdy9OMkHI |
1100 | 1879 | Peter Tschaikowski / Pyotr Tchaikovsky | Eugen Onegin / Eugene Onegin | Kuda, kuda (Lenskis Arie) / Kuda, kuda (Lensky’s Aria) | 1 | a6yblQ0-JR8 8TkJgrC4TeA SxZEctqrDIU |
1101 | 1879 | Peter Tschaikowski / Pyotr Tchaikovsky | Eugen Onegin / Eugene Onegin | Briefszene der Tatjana / Tatiana’s Letter Scene | 1 | fG3pKbKgRmY ZKVAxOOadKQ |
1102 | 1881 | Jacques Offenbach | Les contes d’Hoffmann | Les oiseaux dans la charmille | 0 | P3C3B0mXJnI SJp4Z2Rt59M |
1103 | 1881 | Jacques Offenbach | Les contes d’Hoffmann | Barcarolle: Belle nuit, ô nuit d’amour | 0 | US8DUf_jxFw cME0HBqN9bE | Melodie schon in den „Rheinnixen“ von 1864 / The melody was first used in “Die Rheinnixen” of 1864
1104 | 1881 | Bedřich Smetana | Libuše | Vorspiel (Fanfare) / Prelude (Fanfare) | 2 | R4AnBR_ZEKA LmQ_gDvoeVk |
1105 | 1882 | Nikolai Rimski-Korsakow / Nikolai Rimsky-Korsakov | Schneeflöckchen / The Snow Maiden | Tanz der Gaukler / Dance of the Tumblers | 2 | A2cdhECd4gM ykZK8Fmg-WY |
1106 | 1884 | Jules Massenet | Manon | Adieu, notre petite table | 2 | 1yUkJBdO8wY Rv2JqS4Rl78 |
1107 | 1886 | Modest Mussorgski / Modest Mussorgsky | Chowanschtschina / Khovanshchina | Vorspiel: Morgendämmerung an der Moskwa / Prelude: Dawn on the Moscow River | 2 | cgj239OQBEQ QiKZyFRZ6ig |
1108 | 1887 | Giuseppe Verdi | Otello | Credo in un Dio crudel | 1 | Jf8iDKLnPuA e3Pf_unejUk |
1109 | 1890 | Alexander Borodin | Fürst Igor / Prince Igor | Polowetzer Tänze / Polovtsian Dances | 0 | 9gn-kJ_IOJU 5yIiHzMN1kQ |
1110 | 1890 | Peter Tschaikowski / Pyotr Tchaikovsky | Pique Dame / The Queen of Spades | Ich liebe Sie (Arie des Jeletzki) / I love you (Yeletsky’s Aria) | 2 | igTWFV7sZ2s UspNTtQk2eY |
1111 | 1891 | Pietro Mascagni | L’amico Fritz | Kirschenduett / Cherry Duet | 2 | ci1T2odJ3WU vBYCCmw6tXA |
1112 | 1892 | Alfredo Catalani | La Wally | Ebben? Ne andrò lontana | 0 | csU_A9f6o6U TyFAuU-AfrI |
1113 | 1892 | Jules Massenet | Werther | Pourquoi me réveiller | 1 | dLgok04UyhY KAGUda25dvc |
1114 | 1892 | Ruggero Leoncavallo | Pagliacci | Prolog: Si può? / Prologue: Si può? | 1 | r2tDQdu3pRs CFHYZUtUsJw |
1115 | 1893 | Giacomo Puccini | Manon Lescaut | Donna non vidi mai | 2 | YKRVillDIv0 hdGUZRwSUpA |
1116 | 1893 | Giuseppe Verdi | Falstaff | Tutto nel mondo è burla | 2 | _AZivcUQz2Y 3WwT-3hUPKA |
1117 | 1893 | Engelbert Humperdinck | Hänsel und Gretel / Hansel and Gretel | Brüderchen, komm tanz mit mir | 0 | u2XdfPpCz9s VKyKuwVgViQ |
1118 | 1896 | Umberto Giordano | Andrea Chénier | La mamma morta | 1 | v6I56N7z-ts xkXAp14I-Sk | Bekannt aus dem Film „Philadelphia“ / Known from the film “Philadelphia”
1119 | 1896 | Giacomo Puccini | La bohème | Quando me’n vo | 0 | c4GYEbcUbMY ENRTZ6xeKtY |
1120 | 1896 | Giacomo Puccini | La bohème | O soave fanciulla | 1 | phY-rNDBHXQ Rxy3FLaEKLU |
1121 | 1897 | Francesco Cilea | L’arlesiana | È la solita storia | 2 | Ej_V0JyFRBI gux-YGtcYgs |
1122 | 1898 | Umberto Giordano | Fedora | Amor ti vieta | 2 | ntKbwCYjrQ8 Fc7aXTASlj8 |
1123 | 1898 | Nikolai Rimski-Korsakow / Nikolai Rimsky-Korsakov | Sadko | Lied des indischen Gastes / Song of the Indian Guest | 2 | 1O6S7YgcnMs CxGFViNm1sE | Nach altem Kalender Ende 1897 / Late 1897 in the old calendar
1124 | 1900 | Giacomo Puccini | Tosca | Vissi d’arte | 0 | WFSDzzxKY8k w7YzVFhxQIM |
1125 | 1900 | Giacomo Puccini | Tosca | Te Deum (Tre sbirri, una carrozza) | 1 | 1GZpn6jhUyg tYXFdfus4Ts |
1126 | 1900 | Gustave Charpentier | Louise | Depuis le jour | 2 | IGPKCBdGlZo kwlUmBqHX5M |
1127 | 1902 | Claude Debussy | Pelléas et Mélisande | Mes longs cheveux descendent | 1 | LAnqPXNCsbE xY4b-B5vnF8 |
1128 | 1902 | Francesco Cilea | Adriana Lecouvreur | Io son l’umile ancella | 2 | _w4h_nrMRKA YirVMJfijUY |
1129 | 1903 | Eugen d’Albert | Tiefland | Vorspiel / Prelude | 2 | AGU1Cyxl4Gc |
1130 | 1904 | Giacomo Puccini | Madama Butterfly | Summchor / Humming Chorus | 0 | gWOIrF6o3ao bMHggqh6Q34 |
1131 | 1904 | Leoš Janáček | Jenůfa | Vorspiel / Prelude | 2 | 6qkqLdW7KHI tYB4tfRPIJo |
1132 | 1906 | Carl Nielsen | Maskarade | Ouvertüre / Overture | 2 | W1OhtyS_9Q8 yliVw1rkMKE |
1133 | 1906 | Ethel Smyth | The Wreckers | Ouvertüre / Overture | 2 | Ic1g9HGnlKc D9MN5wk176E |
1134 | 1909 | Nikolai Rimski-Korsakow / Nikolai Rimsky-Korsakov | Der goldene Hahn / The Golden Cockerel | Hymne an die Sonne / Hymn to the Sun | 2 | ijGugpMQf_0 cJy0KAFRD7Y |
1135 | 1909 | Ermanno Wolf-Ferrari | Il segreto di Susanna | Ouvertüre / Overture | 2 | 9aJbpQ0iQkw r3-8-bT9VyE |
1136 | 1910 | Giacomo Puccini | La fanciulla del West | Ch’ella mi creda | 2 | 3iiz_3WzPkw 67PfQjBXxNg |
1137 | 1911 | Richard Strauss | Der Rosenkavalier | Hab’ mir’s gelobt (Terzett) / Hab’ mir’s gelobt (trio) | 1 | ioEA4V4ZPLw I2vijl-aE4s |
1138 | 1911 | Maurice Ravel | L’heure espagnole | Introduktion / Introduction | 2 | vfgRVGvRccc NHR5aouM8E8 |
1139 | 1912 | Richard Strauss | Ariadne auf Naxos | Es gibt ein Reich | 2 | ySgJuWfNZfA IZm943521XY |
1140 | 1913 | Manuel de Falla | La vida breve | Spanischer Tanz Nr. 1 / Spanish Dance No. 1 | 1 | yJD3vuEyn4I zhmIFyNLFwA |
1141 | 1914 | Igor Strawinsky / Igor Stravinsky | Le rossignol | Einleitung / Introduction | 2 | MXycwcfLAcA ZxdanWDdz2U |
1142 | 1916 | Enrique Granados | Goyescas | Intermezzo | 1 | MXyg7J6cRkM gkWMTDg-Ev0 |
1143 | 1917 | Hans Pfitzner | Palestrina | Vorspiel zum 1. Akt / Prelude to Act 1 | 2 | EXEr-KSMeiw LwrzKntxu2w |
1144 | 1917 | Giacomo Puccini | La rondine | Chi il bel sogno di Doretta | 1 | p1V4M7taJ7k E8pg4rsj1_g |
1145 | 1918 | Béla Bartók | Herzog Blaubarts Burg / Bluebeard’s Castle | Fünfte Tür / The Fifth Door | 1 | cFH-uzQVUyw 5L40t-ftlKA |
1146 | 1918 | Franz Schreker | Die Gezeichneten | Vorspiel / Prelude | 2 | VqAXHxIWGrE sCF0XIhyDI0 |
1147 | 1918 | Giacomo Puccini | Suor Angelica | Senza mamma | 2 | QfvsWzemRJA Y7D9Limb_RU |
1148 | 1920 | Erich Wolfgang Korngold | Die tote Stadt | Mein Sehnen, mein Wähnen | 2 | 25FYfuuREcg h4lYrdXwDtg |
1149 | 1921 | Leoš Janáček | Katja Kabanowa / Káťa Kabanová | Vorspiel / Prelude | 2 | kqOQXg5NnYI |
1150 | 1924 | Leoš Janáček | Das schlaue Füchslein / The Cunning Little Vixen | Vorspiel / Prelude | 2 | 2i-J88FXBNM AeTjt6whthk |
1151 | 1924 | Arnold Schönberg / Arnold Schoenberg | Erwartung | 1. Szene: Hier hinein? / Scene 1: Hier hinein? | 1 | 1Smrt1d1LWw jAaOWFwOQYk | Komponiert schon 1909 / Composed in 1909
1152 | 1925 | Maurice Ravel | L’enfant et les sortilèges | Duo miaulé (Katzenduett) / Duo miaulé (cat duet) | 2 | KIhgRR0S1u0 BwuiYMEHhF0 |
1153 | 1925 | Alban Berg | Wozzeck | Orchesterzwischenspiel d-Moll (3. Akt) / Orchestral Interlude in D minor (Act 3) | 1 | iNxxA7eBdsA rLw8DczgxsY |
1154 | 1926 | Giacomo Puccini | Turandot | In questa reggia | 1 | aBpdLwb4HvY cxwYN3tuBA8 |
1155 | 1926 | Leoš Janáček | Die Sache Makropulos / The Makropulos Affair | Vorspiel / Prelude | 2 | H4RlcoAYRkQ euvVmY5ITD8 |
1156 | 1927 | Igor Strawinsky / Igor Stravinsky | Oedipus Rex | Caedit nos pestis | 2 | PyBVIjxKOJg 1RdNTGp2yYI | Opern-Oratorium / Opera-oratorio
1157 | 1930 | Kurt Weill | Aufstieg und Fall der Stadt Mahagonny / Rise and Fall of the City of Mahagonny | Alabama-Song / Alabama Song | 0 | aeF0ZioTsTg _BiuvcXX0so | Der Song stammt aus dem Songspiel von 1927 / The song comes from the Songspiel of 1927
1158 | 1930 | Dmitri Schostakowitsch / Dmitri Shostakovich | Die Nase / The Nose | Zwischenspiel für Schlagzeug (1. Akt) / Interlude for Percussion (Act 1) | 2 | 5GNvF-eLpVE EYwY9dxhFVs |
1159 | 1933 | Richard Strauss | Arabella | Aber der Richtige | 2 | z61G1VMMxPE pvQYjrxAIF0 |
1160 | 1934 | Dmitri Schostakowitsch / Dmitri Shostakovich | Lady Macbeth von Mzensk / Lady Macbeth of Mtsensk | Passacaglia | 1 | LLo9puiYNqc slyjSkZw9s0 |
1161 | 1935 | George Gershwin | Porgy and Bess | It Ain’t Necessarily So | 0 | 0Z4Igl2qQfo L5NX0u6oxiI |
1162 | 1935 | George Gershwin | Porgy and Bess | Bess, You Is My Woman Now | 1 | s0Eq4WE7Q1s prRezeoDFSA |
1163 | 1937 | Alban Berg | Lulu | Lied der Lulu / Lulu’s Song | 2 | buMtsWuM2h8 cKeCCAj6iSE |
1164 | 1942 | Richard Strauss | Capriccio | Mondscheinmusik / Moonlight Music | 2 | Jj8MstM5uCY wg-gtDpXbm8 |
1165 | 1943 | Carl Orff | Die Kluge | O hätt’ ich meiner Tochter nur geglaubt | 1 | nCKXWGd3FPs J29hCqsRtWA |
1166 | 1945 | Benjamin Britten | Peter Grimes | Now the Great Bear and Pleiades | 2 | W2AwaNEmX80 0Pdf9UUzZEY |
1167 | 1947 | Benjamin Britten | Albert Herring | I hope we’re not too early | 2 | 0GHLkvsYrbo stdZLsrn5zg |
1168 | 1951 | Igor Strawinsky / Igor Stravinsky | The Rake’s Progress | I go to him | 1 | n7vxW0JRMv4 MXVJWVLiIfs |
1169 | 1951 | Benjamin Britten | Billy Budd | Look! Through the port | 2 | g-IL-iX9QZs u5dwssiOn2U |
1170 | 1951 | Gian Carlo Menotti | Amahl and the Night Visitors | Ouvertüre / Overture | 2 | k9ZE3KIlbaw HP2Yz-z2emA | Erste fürs Fernsehen geschriebene Oper / The first opera written for television
`;
