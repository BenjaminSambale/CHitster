// Edition "Piano only": solo pieces and pieces for two pianists, no concertos and no chamber music.
// The lines have the same format as in pieces.js. Numbers start at 2001 here.
// Harpsichord works are included, but in recordings on the piano.

// Piano pieces from pieces.js that are also part of this edition:
const PIANO_FROM_PIECES = '22 28 47 48 63 73 83 84 88 94 101 106 117 119 125 126 129 130 132 133 134 136 137 147 148 149 151 154 158 181 217 225 227 230 235 250 257 264 271 272 275 279 282 285 294 299 309';

const PIANO = String.raw`
2001 | 1733 | Georg Friedrich Händel / George Frideric Handel | Suite d-Moll HWV 437 / Suite in D minor, HWV 437 | Sarabande | 0 | mj3D_Vyb114 Ab61sB462UY | Erstdruck 1733, wohl viel früher komponiert. Bekannt aus „Barry Lyndon“ / First published in 1733, probably composed much earlier. Known from “Barry Lyndon”
2002 | 1720 | Georg Friedrich Händel / George Frideric Handel | Suite Nr. 5 E-Dur / Suite No. 5 in E major | Air und Variationen („The Harmonious Blacksmith“) / Air and Variations (“The Harmonious Blacksmith”) | 1 | bNzVz5byPqk h1IxYlNGbeo | Erstdruck 1720 / First published in 1720
2003 | ~1720 | Johann Sebastian Bach | Chromatische Fantasie und Fuge d-Moll / Chromatic Fantasia and Fugue in D minor | Fantasie / Fantasia | 2 | vXiFUhwzY0E RehxBshvvAE |
2004 | 1722 | François Couperin | Troisième livre de pièces de clavecin | Le tic-toc-choc | 2 | lh8XnnmpOFE wPWMlozkn58 | Erstdruck 1722 / First published in 1722
2005 | 1723 | Johann Sebastian Bach | Inventionen und Sinfonien / Inventions and Sinfonias | Invention Nr. 8 F-Dur / Invention No. 8 in F major | 1 | M6Majq8p89M FcIqoovAUgs |
2006 | ~1723 | Johann Sebastian Bach | Französische Suite Nr. 5 G-Dur / French Suite No. 5 in G major | Gigue | 2 | AcXH_PopobA 4_m0QdFpY6E |
2007 | 1724 | Jean-Philippe Rameau | Pièces de clavecin | Le rappel des oiseaux | 2 | NqP8sR0u49w 4pjR6V3mzGI |
2008 | 1725 | Christian Petzold | Menuett G-Dur / Minuet in G major | | 0 | 9W6RrBBZOQo LPpfXF4RYXA | Im Notenbüchlein für Anna Magdalena Bach, lange Bach zugeschrieben / From the Notebook for Anna Magdalena Bach, long attributed to Bach
2009 | ~1728 | Jean-Philippe Rameau | Nouvelles suites de pièces de clavecin | Gavotte et six doubles | 2 | cw65rMV2MNw Jr2j95tW5To |
2010 | 1735 | Johann Sebastian Bach | Italienisches Konzert F-Dur / Italian Concerto in F major | 3. Satz: Presto / 3rd movement: Presto | 1 | rbPpllHJyos fJSIi3AW-hA | Erstdruck 1735 / First published in 1735
2011 | 1735 | Louis-Claude Daquin | Le coucou | | 1 | 3ZdWqsxIlP8 ALmnG7i05LE | Erstdruck 1735 / First published in 1735
2012 | 1739 | Domenico Scarlatti | Essercizi per gravicembalo | Sonate g-Moll K. 30 („Katzenfuge“) / Sonata in G minor, K. 30 (“Cat’s Fugue”) | 2 | wTUSrIEsnGg N1-xjCCBQjI | Erstdruck London 1739 / First published in London in 1739
2013 | 1742 | Johann Sebastian Bach | Das Wohltemperierte Klavier II / The Well-Tempered Clavier, Book II | Präludium f-Moll / Prelude in F minor | 2 | YAxIw6ASxKo VOasuCftiUI |
2014 | 1754 | Pietro Domenico Paradies | Sonate Nr. 6 A-Dur / Sonata No. 6 in A major | Toccata | 2 | HweIn68qT-k d5b8dPhT2dA | Erstdruck 1754 / First published in 1754
2015 | ~1766 | Carl Philipp Emanuel Bach | Solfeggietto c-Moll / Solfeggietto in C minor | | 1 | z43_5wyqcc0 qhaix_WJv9k |
2016 | 1778 | Wolfgang Amadeus Mozart | Klaviersonate Nr. 8 a-Moll / Piano Sonata No. 8 in A minor | 1. Satz: Allegro maestoso / 1st movement: Allegro maestoso | 1 | ePXvvybs4HE xvMoRyOIanw |
2017 | 1780 | Joseph Haydn | Klaviersonate D-Dur Hob. XVI:37 / Piano Sonata in D major, Hob. XVI:37 | 1. Satz: Allegro con brio / 1st movement: Allegro con brio | 2 | e7DMLKcZZBY jeAFotj-wls | Erstdruck 1780 / First published in 1780
2018 | ~1781 | Wolfgang Amadeus Mozart | Variationen über „Ah, vous dirai-je, maman“ / Variations on “Ah, vous dirai-je, maman” | | 0 | d3O-gIqJ0Tc 7FU189_fW7Q |
2019 | ~1782 | Wolfgang Amadeus Mozart | Fantasie d-Moll / Fantasia in D minor | | 1 | DtqksS6pyV0 vn9Sffjo4WU |
2020 | 1785 | Wolfgang Amadeus Mozart | Fantasie c-Moll / Fantasia in C minor | | 2 | ueuYhoHkr5g GSbj5hkn18g |
2021 | 1787 | Wolfgang Amadeus Mozart | Rondo a-Moll / Rondo in A minor | | 2 | 7nVrJ3K6q-A 5ozrQpOGrlE |
2022 | 1793 | Joseph Haydn | Andante con variazioni f-Moll / Andante con variazioni in F minor | | 2 | qjXBJiByRYQ FVrJJVpC2eA |
2023 | 1794 | Joseph Haydn | Klaviersonate Es-Dur Hob. XVI:52 / Piano Sonata in E-flat major, Hob. XVI:52 | 1. Satz: Allegro / 1st movement: Allegro | 2 | SvPzGqZhcJk Zpmwx8MVz_w |
2024 | 1795 | Ludwig van Beethoven | Klaviersonate Nr. 1 f-Moll / Piano Sonata No. 1 in F minor | 1. Satz: Allegro / 1st movement: Allegro | 2 | 20rEfW9sf1o 7tvCjO8ZdJU |
2025 | ~1795 | Ludwig van Beethoven | Rondo a capriccio („Die Wut über den verlorenen Groschen“) / Rondo a capriccio (“Rage Over a Lost Penny”) | | 0 | 6mf3ACbsq6M h9vhk-cNwv4 |
2026 | 1796 | Ludwig van Beethoven | Menuett G-Dur WoO 10 Nr. 2 / Minuet in G major, WoO 10 No. 2 | | 0 | ji12S3EmKZs 2xCc5ZHj3mc |
2027 | 1797 | Muzio Clementi | Sonatine C-Dur op. 36 Nr. 1 / Sonatina in C major, Op. 36 No. 1 | 1. Satz: Allegro / 1st movement: Allegro | 0 | axNkwfGcAz4 ZCdK5mIxrpg |
2028 | 1801 | Ludwig van Beethoven | Klaviersonate Nr. 14 cis-Moll „Mondschein“ / Piano Sonata No. 14 in C-sharp minor “Moonlight” | 3. Satz: Presto agitato / 3rd movement: Presto agitato | 0 | EJMjkaMxEFg JyO8iFLFqec |
2029 | 1801 | Ludwig van Beethoven | Klaviersonate Nr. 12 As-Dur / Piano Sonata No. 12 in A-flat major | 3. Satz: Trauermarsch / 3rd movement: Funeral March | 2 | Xz32x4UzVn8 CgymXjaMF1o |
2030 | 1802 | Ludwig van Beethoven | Klaviersonate Nr. 17 d-Moll „Der Sturm“ / Piano Sonata No. 17 in D minor “Tempest” | 3. Satz: Allegretto / 3rd movement: Allegretto | 0 | G9MlGeLtOnU HSnya10u02Y |
2031 | ~1805 | Ludwig van Beethoven | Klaviersonate Nr. 23 f-Moll „Appassionata“ / Piano Sonata No. 23 in F minor “Appassionata” | 3. Satz: Allegro ma non troppo / 3rd movement: Allegro ma non troppo | 0 | jMu3bwZ94e8 Zbx2HGX9iRE |
2032 | 1810 | Ludwig van Beethoven | Klaviersonate Nr. 26 Es-Dur „Les Adieux“ / Piano Sonata No. 26 in E-flat major “Les Adieux” | 1. Satz: Das Lebewohl / 1st movement: Das Lebewohl | 2 | 1XnGHysWg5A jyspHWM8AZ4 |
2033 | 1812 | John Field | Nocturne Nr. 1 Es-Dur / Nocturne No. 1 in E-flat major | | 2 | 2YJXgmLXTew vZ8JxiP5S3U | Erstdruck 1812 / First published in 1812
2034 | ~1818 | Franz Schubert | Militärmarsch Nr. 1 D-Dur (vierhändig) / Military March No. 1 in D major (four hands) | | 0 | YBzreDVXpbE lo_lD4DMVMs |
2035 | 1819 | Carl Maria von Weber | Aufforderung zum Tanz (Klavierfassung) / Invitation to the Dance (piano version) | | 0 | te9iH8h_pkc PNNQpgw9B7U |
2036 | 1820 | Ludwig van Beethoven | Klaviersonate Nr. 30 E-Dur / Piano Sonata No. 30 in E major | 1. Satz: Vivace ma non troppo / 1st movement: Vivace ma non troppo | 2 | 8Qqr7U0vImk y4H_Bp3K6n4 |
2037 | 1821 | Ludwig van Beethoven | Klaviersonate Nr. 31 As-Dur / Piano Sonata No. 31 in A-flat major | 1. Satz: Moderato cantabile / 1st movement: Moderato cantabile | 2 | q9iVIOE3abI FoaMO5NXLts |
2038 | 1822 | Franz Schubert | Wanderer-Fantasie C-Dur / Wanderer Fantasy in C major | 1. Satz: Allegro con fuoco / 1st movement: Allegro con fuoco | 1 | l03tRdPgrHo t_VRpWKsegM |
2039 | 1823 | Franz Schubert | Moment musical Nr. 3 f-Moll / Moment musical No. 3 in F minor | | 0 | XNbw8pqWXo8 6wPpQcYX6bY |
2040 | 1823 | Ludwig van Beethoven | Diabelli-Variationen / Diabelli Variations | Thema / Theme | 2 | dSqHevoZUkc 94H8CsNo_a0 |
2041 | 1827 | Franz Schubert | Impromptu Es-Dur op. 90 Nr. 2 / Impromptu in E-flat major, Op. 90 No. 2 | | 0 | iDuir7-dJd0 zj_7gQK9kls |
2042 | 1827 | Franz Schubert | Impromptu As-Dur op. 90 Nr. 4 / Impromptu in A-flat major, Op. 90 No. 4 | | 1 | WbtzTNgJXNE Xms2oRZtjnM |
2043 | 1828 | Franz Schubert | Klaviersonate B-Dur D 960 / Piano Sonata in B-flat major, D 960 | 1. Satz: Molto moderato / 1st movement: Molto moderato | 1 | Z1kRFDA7orU VNgYgyUR_PU |
2044 | 1828 | Franz Schubert | Klaviersonate A-Dur D 959 / Piano Sonata in A major, D 959 | 2. Satz: Andantino / 2nd movement: Andantino | 2 | AwLMMBmn-Sw fubKC4TNi2g |
2045 | 1830 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Rondo capriccioso | | 2 | 6KMgg-_MO1w OtDJ4icLgwE |
2046 | 1830 | Frédéric Chopin | Nocturne cis-Moll op. posth. / Nocturne in C-sharp minor, Op. posth. | | 0 | aALwtr2ZlKM 6xQ0QnbpTi4 | Bekannt aus „Der Pianist“ / Known from “The Pianist”
2047 | 1830 | Frédéric Chopin | Etüde Ges-Dur op. 10 Nr. 5 („Schwarze Tasten“) / Étude in G-flat major, Op. 10 No. 5 (“Black Keys”) | | 1 | RdKb100Wvis 8tcnuRsfgUQ |
2048 | 1831 | Robert Schumann | Papillons | Introduktion und Nr. 1 / Introduction and No. 1 | 2 | MaokRw1K0tM 2vtxd36zciM |
2049 | 1832 | Frédéric Chopin | Etüde E-Dur op. 10 Nr. 3 / Étude in E major, Op. 10 No. 3 | | 0 | 8KopXqfZVXI DDxOSzG5UII |
2050 | 1833 | Frédéric Chopin | Grande valse brillante Es-Dur op. 18 / Grande valse brillante in E-flat major, Op. 18 | | 0 | -3AXXAkaxJg LG-E4PVGQSI |
2051 | 1833 | Frédéric Chopin | Mazurka a-Moll op. 17 Nr. 4 / Mazurka in A minor, Op. 17 No. 4 | | 2 | idbaPu1gDPg vmLvpJySb50 |
2052 | 1835 | Robert Schumann | Carnaval | Préambule | 2 | gc1eycBIMTM i2_U43SAO7s |
2053 | 1836 | Frédéric Chopin | Etüde As-Dur op. 25 Nr. 1 („Äolsharfe“) / Étude in A-flat major, Op. 25 No. 1 (“Aeolian Harp”) | | 1 | ggSD_trvwNs 7MxFWmr8Wck |
2054 | 1836 | Frédéric Chopin | Etüde a-Moll op. 25 Nr. 11 („Winterwind“) / Étude in A minor, Op. 25 No. 11 (“Winter Wind”) | | 1 | eSFBU9kn1ds gorpeIwu7hg |
2055 | 1836 | Clara Schumann | Soirées musicales | Notturno F-Dur / Notturno in F major | 2 | 4pNAnS5Po4g c-5kH-HaxpA |
2056 | 1837 | Robert Schumann | Fantasiestücke op. 12 / Fantasiestücke, Op. 12 | Aufschwung | 1 | 0gwqfg9tjf4 BP2EkdW6JFA |
2057 | 1837 | Frédéric Chopin | Scherzo Nr. 2 b-Moll / Scherzo No. 2 in B-flat minor | | 1 | 3nPS6tGPJ24 s5B_dJo-igU |
2058 | 1838 | Robert Schumann | Kinderszenen | Von fremden Ländern und Menschen / Of Foreign Lands and Peoples | 0 | T34Wxq0SLNA cMfhJ15oUkk |
2059 | 1838 | Robert Schumann | Kreisleriana | Nr. 1: Äußerst bewegt / No. 1: Äußerst bewegt | 2 | T_cKFmT9nzM hglxQoHnbV4 |
2060 | 1838 | Frédéric Chopin | Polonaise A-Dur op. 40 Nr. 1 („Militaire“) / Polonaise in A major, Op. 40 No. 1 (“Military”) | | 0 | F_e9WGmZf7k hbnunexhlXM |
2061 | 1839 | Frédéric Chopin | Préludes op. 28 / Préludes, Op. 28 | Prélude e-Moll / Prelude in E minor | 0 | gco_v-jm_68 YSkoPEVQ4VE |
2062 | 1841 | Frédéric Chopin | Nocturne c-Moll op. 48 Nr. 1 / Nocturne in C minor, Op. 48 No. 1 | | 1 | 2GCUvYuB5gY KVrZftB476Q |
2063 | 1841 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Variations sérieuses | | 2 | E-OxpNvw2-M T2pMmhhH4cI |
2064 | 1842 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Lieder ohne Worte / Songs Without Words | Frühlingslied / Spring Song | 0 | hJMB3S3aCJ4 6LdXmjhJItU |
2065 | 1842 | Frédéric Chopin | Ballade Nr. 4 f-Moll / Ballade No. 4 in F minor | | 2 | A3Wriv-QEtE GciMZoWSYzA |
2066 | 1844 | Frédéric Chopin | Berceuse Des-Dur / Berceuse in D-flat major | | 2 | aYD-8N6PmpU GRc4CvB-SWo |
2067 | 1845 | Felix Mendelssohn Bartholdy / Felix Mendelssohn | Lieder ohne Worte / Songs Without Words | Spinnerlied / Spinning Song | 1 | CKeOwHBnq20 hxlPF6sKQdw |
2068 | 1846 | Frédéric Chopin | Barcarolle Fis-Dur / Barcarolle in F-sharp major | | 2 | h19WVxSpask eVA-bgNe27M |
2069 | 1847 | Frédéric Chopin | Walzer cis-Moll op. 64 Nr. 2 / Waltz in C-sharp minor, Op. 64 No. 2 | | 0 | fiP3c2H3IHQ SUT_0c2QVzo |
2070 | 1848 | Robert Schumann | Album für die Jugend / Album for the Young | Wilder Reiter / The Wild Horseman | 0 | ZAPheuQBqTM US500dP0B_o |
2071 | 1849 | Robert Schumann | Waldszenen | Vogel als Prophet / The Prophet Bird | 2 | Jm4FiK3S0CE dJsXllPwz3U |
2072 | ~1849 | Franz Liszt | Trois études de concert | Un sospiro | 1 | po_a1SmZKLs L42sbnQxEmw |
2073 | 1850 | Franz Liszt | Consolation Nr. 3 Des-Dur / Consolation No. 3 in D-flat major | | 1 | tSqGEmbzAJo i4eE2ufZYb4 |
2074 | 1852 | Franz Liszt | Études d’exécution transcendante | Feux follets | 2 | Yi5-ZAnaC2Y XRh1Jk_2Msk |
2075 | 1853 | Johannes Brahms | Klaviersonate Nr. 3 f-Moll / Piano Sonata No. 3 in F minor | 1. Satz: Allegro maestoso / 1st movement: Allegro maestoso | 2 | Ul1kUMJg7Fw Rnm4gEATvn4 |
2076 | 1856 | Tekla Bądarzewska | Gebet einer Jungfrau / A Maiden’s Prayer | | 0 | _PqHxWCd4ZY zyRZZw-JpV8 |
2077 | 1857 | Charles-Valentin Alkan | Douze études op. 39 / Douze études, Op. 39 | Le festin d’Ésope | 2 | 9YoiKee9Fv0 1OZU3EF4lXE |
2078 | 1859 | Franz Liszt | Rigoletto-Paraphrase / Rigoletto Paraphrase | | 2 | KwkgaWCYJyU o_8g7MauG2E |
2079 | 1861 | Johannes Brahms | Variationen und Fuge über ein Thema von Händel / Variations and Fugue on a Theme by Handel | Aria | 2 | XKOCv8avH5Y lM-yHgNlruc |
2080 | ~1862 | Franz Liszt | Mephisto-Walzer Nr. 1 / Mephisto Waltz No. 1 | | 2 | A0_BRd2YaC0 6f4lGeUdbC0 |
2081 | 1865 | Johannes Brahms | Walzer As-Dur op. 39 Nr. 15 / Waltz in A-flat major, Op. 39 No. 15 | | 0 | QSWDUcuiihQ nisjhLuDp_0 |
2082 | 1867 | Edvard Grieg | Lyrische Stücke op. 12 / Lyric Pieces, Op. 12 | Arietta | 1 | Kyef1LaK6XM IVELJCAhtdA |
2083 | 1869 | Mili Balakirew / Mily Balakirev | Islamej / Islamey | | 2 | 4SJuJzGB3O4 8jmMkl74aoA |
2084 | 1869 | Johannes Brahms | Ungarischer Tanz Nr. 5 (vierhändig) / Hungarian Dance No. 5 (four hands) | | 0 | l9VeCGOmMMg zWXhtZsKVtI |
2085 | 1874 | Modest Mussorgski / Modest Mussorgsky | Bilder einer Ausstellung (Klavierfassung) / Pictures at an Exhibition (piano version) | Das große Tor von Kiew / The Great Gate of Kiev | 0 | LTd67sAH8Ik vB03mVsjTAI |
2086 | 1874 | Modest Mussorgski / Modest Mussorgsky | Bilder einer Ausstellung (Klavierfassung) / Pictures at an Exhibition (piano version) | Ballett der unausgeschlüpften Küken / Ballet of the Unhatched Chicks | 1 | WhKIhJ4KdNU -LCPBOZwZsk |
2087 | 1876 | Peter Tschaikowski / Pyotr Tchaikovsky | Die Jahreszeiten / The Seasons | Juni: Barkarole / June: Barcarolle | 1 | 36fl16yY_P8 4tTwS4qaSBE |
2088 | 1877 | Franz Liszt | Années de pèlerinage III | Les jeux d’eaux à la Villa d’Este | 2 | 48rrrmtMgCU MoI69wHsMJ4 |
2089 | 1878 | Antonín Dvořák | Slawischer Tanz g-Moll op. 46 Nr. 8 (vierhändig) / Slavonic Dance in G minor, Op. 46 No. 8 (four hands) | | 1 | ZwqsC6qiN34 qCrFdqO9-7U |
2090 | 1879 | Johannes Brahms | Rhapsodie g-Moll op. 79 Nr. 2 / Rhapsody in G minor, Op. 79 No. 2 | | 1 | 6_BxZ4HiCoM CCWoHEJyQ9E |
2091 | 1881 | Franz Liszt | Nuages gris | | 2 | LICZuL6fmqE f3fER2BqF-U |
2092 | 1884 | César Franck | Prélude, choral et fugue | Prélude | 2 | GfuC0QnsYS0 eqHuLzfDhmU |
2093 | 1886 | Edvard Grieg | Lyrische Stücke op. 43 / Lyric Pieces, Op. 43 | An den Frühling / To Spring | 1 | yLZVRT_hZKw 2WpD53FgClU |
2094 | 1886 | Isaac Albéniz | Suite española | Sevilla | 1 | Vm7XS5X9_2w D56mDf0iWhQ |
2095 | 1886 | Cécile Chaminade | Études de concert op. 35 / Études de concert, Op. 35 | Automne | 2 | 1rWexHpAKJ0 6Qnb2QnVTP8 |
2096 | 1890 | Claude Debussy | Rêverie | | 1 | VKGRssiqKV0 OhZJtxPEBHs |
2097 | 1890 | Isaac Albéniz | España op. 165 / España, Op. 165 | Tango | 1 | A_YPINMiKRE lcg-wpTRT-4 |
2098 | ~1890 | Enrique Granados | Danzas españolas | Andaluza | 1 | PjHB--zWgXs zGmNvj0BtR8 |
2099 | 1891 | Edvard Grieg | Lyrische Stücke op. 54 / Lyric Pieces, Op. 54 | Zug der Zwerge / March of the Trolls | 1 | 6BZGhArpzMA 53BYTyUo8EQ |
2100 | 1892 | Johannes Brahms | Intermezzo Es-Dur op. 117 Nr. 1 / Intermezzo in E-flat major, Op. 117 No. 1 | | 2 | rKnNHtfcew0 g5Ao5cbSzq4 |
2101 | 1892 | Isaac Albéniz | Asturias (Klavierfassung) / Asturias (piano version) | | 0 | CQruHcDza9c 4Jr3S5nmFpI |
2102 | 1893 | Ferruccio Busoni | Chaconne d-Moll nach Bach / Chaconne in D minor after Bach | | 2 | Fu-9frVpssg ixGv5CQky8s | Bachs Original für Violine stammt von 1720 / Bach’s original for violin dates from 1720
2103 | 1894 | Antonín Dvořák | Humoreske Ges-Dur op. 101 Nr. 7 (Klavierfassung) / Humoresque in G-flat major, Op. 101 No. 7 (piano version) | | 0 | uMVGQvIYnW8 dr5hpNs_Ukw |
2104 | 1894 | Alexander Skrjabin / Alexander Scriabin | Etüde dis-Moll op. 8 Nr. 12 / Étude in D-sharp minor, Op. 8 No. 12 | | 1 | ofMGYo_V0-w PJ8eS5RIJGc |
2105 | 1896 | Christian Sinding | Frühlingsrauschen / Rustle of Spring | | 0 | OjgmnJLsvpw r4tRpD1jN5c |
2106 | 1896 | Edvard Grieg | Lyrische Stücke op. 65 / Lyric Pieces, Op. 65 | Hochzeitstag auf Troldhaugen / Wedding Day at Troldhaugen | 0 | c1TQGOYFRe0 jwcO5wfRZZA |
2107 | 1896 | Gabriel Fauré | Dolly (vierhändig) / Dolly (four hands) | Berceuse | 1 | r1jUmqel1Is C1J8Gpx-r0Y | Die Berceuse selbst schon 1893 / The Berceuse itself dates from 1893
2108 | 1896 | Edward MacDowell | Woodland Sketches | To a Wild Rose | 2 | UZWW733c2FM rNf_T-ekj2I |
2109 | 1896 | Sergei Rachmaninow / Sergei Rachmaninoff | Moment musical e-Moll op. 16 Nr. 4 / Moment musical in E minor, Op. 16 No. 4 | | 2 | GJjtl5qux8I Lu1mRcuyCR8 |
2110 | 1899 | Scott Joplin | Maple Leaf Rag | | 0 | s_nBSSXiG9w EfuYXzrfQD4 |
2111 | 1901 | Sergei Rachmaninow / Sergei Rachmaninoff | Prélude g-Moll op. 23 Nr. 5 / Prelude in G minor, Op. 23 No. 5 | | 0 | dS1OGYTkolA BJLBZ5R4kjc |
2112 | 1902 | Scott Joplin | The Entertainer | | 0 | EQlPq4z2gBc e01ulR5KMWI | Bekannt aus „Der Clou“ / Known from “The Sting”
2113 | 1903 | Claude Debussy | Estampes | Jardins sous la pluie | 2 | xZ1gvXmBses UWMtChk8bu4 |
2114 | 1904 | Claude Debussy | L’isle joyeuse | | 2 | M1tKvJ68WRs BlBOwrozz2w |
2115 | 1905 | Claude Debussy | Images I | Reflets dans l’eau | 1 | 8Fd1F67vjOg VC13CAdrOiM |
2116 | 1905 | Maurice Ravel | Sonatine | 1. Satz: Modéré / 1st movement: Modéré | 1 | YXquhQxnHks 1ijoMklWit8 |
2117 | 1905 | Maurice Ravel | Miroirs | Alborada del gracioso | 2 | nz58NLTJtwE jnRKVGYdPlM |
2118 | 1907 | Alexander Skrjabin / Alexander Scriabin | Klaviersonate Nr. 5 / Piano Sonata No. 5 | | 2 | sWKNmHjbDWU fs01VZSsVLA |
2119 | 1908 | Claude Debussy | Children’s Corner | Doctor Gradus ad Parnassum | 1 | o5wjsZRBVEI KRRTVEYurXw |
2120 | 1908 | Maurice Ravel | Gaspard de la nuit | Scarbo | 2 | wf1V394pPh8 B8yVNknIncU |
2121 | 1908 | Béla Bartók | Zehn leichte Klavierstücke / Ten Easy Pieces | Abend auf dem Lande / Evening in the Country | 2 | sfE9rfFMxHQ 7e8n9tMnLtY |
2122 | 1909 | Ernesto Nazareth | Odeon | | 2 | 7YFm7H6EXo4 C3sJe-88q38 |
2123 | 1910 | Claude Debussy | Préludes I | La cathédrale engloutie | 1 | YIAm3AvG5ok -pR8oCeF0KM |
2124 | 1910 | Maurice Ravel | Ma mère l’Oye (vierhändig) / Ma mère l’Oye (four hands) | Laideronnette, impératrice des pagodes | 1 | 88vOWqt_dK4 G0immwM9BI4 |
2125 | 1910 | Sergei Rachmaninow / Sergei Rachmaninoff | Prélude gis-Moll op. 32 Nr. 12 / Prelude in G-sharp minor, Op. 32 No. 12 | | 1 | 13UlKWgwdZI C_sbdqkiOCk |
2126 | 1911 | Arnold Schönberg / Arnold Schoenberg | Sechs kleine Klavierstücke op. 19 / Six Little Piano Pieces, Op. 19 | Nr. 1: Leicht, zart / No. 1: Leicht, zart | 2 | 75xdtmLk54g hCvH6IgePDI |
2127 | 1911 | Enrique Granados | Goyescas (Klaviersuite) / Goyescas (piano suite) | Quejas, o la maja y el ruiseñor | 2 | NjTi23owzZ0 ylAHmltiBg4 |
2128 | 1912 | Leoš Janáček | Im Nebel / In the Mists | 1. Andante | 2 | Y9Lb8mjk8KA Uzw4uC8spJo |
2129 | 1912 | Sergei Prokofjew / Sergei Prokofiev | Toccata d-Moll op. 11 / Toccata in D minor, Op. 11 | | 2 | PgWUO7vLOEc XYFpfFsbshk |
2130 | 1913 | Claude Debussy | Préludes II | Feux d’artifice | 2 | uPimmWessL8 kPdnJ8zM_Gg |
2131 | 1913 | Erik Satie | Embryons desséchés | d’Edriophthalma | 2 | F0VIxtrK1OU FYgcQjyFd4k | Zitiert Chopins Trauermarsch als „Mazurka von Schubert“ / Quotes Chopin’s funeral march as a “mazurka by Schubert”
2132 | 1914 | Alexander Skrjabin / Alexander Scriabin | Vers la flamme | | 2 | 2D_fKQdwgY8 kXxYNoTx54k |
2133 | 1914 | Lili Boulanger | D’un vieux jardin | | 2 | yD5Mm4RQq1o qq25uKm8erk |
2134 | 1917 | Sergei Prokofjew / Sergei Prokofiev | Visions fugitives | Nr. 1: Lentamente / No. 1: Lentamente | 2 | piggLtJ3gYo zUYm7zBt2xo |
2135 | 1917 | Sergei Rachmaninow / Sergei Rachmaninoff | Études-tableaux op. 39 / Études-tableaux, Op. 39 | Nr. 6 a-Moll / No. 6 in A minor | 2 | 4dEq5Ekn3ZE HgsflFtC_g4 |
2136 | 1918 | Francis Poulenc | Mouvements perpétuels | Nr. 1: Assez modéré / No. 1: Assez modéré | 1 | 6FF3Kr-yVUU m0llELtWCVc |
2137 | 1918 | Heitor Villa-Lobos | A prole do bebê I | O Polichinelo | 2 | lyhoJgiDFzw DbhIiXDa2bk |
2138 | 1919 | Manuel de Falla | Fantasía bætica | | 2 | OmUEWOSHevk 8M5tyuys0Hg |
2139 | 1921 | Igor Strawinsky / Igor Stravinsky | Trois mouvements de Pétrouchka | Danse russe | 1 | 2FGUX5YFFhA Ez6SEaTo040 |
2140 | 1922 | Paul Hindemith | Suite „1922“ / Suite “1922” | Shimmy | 2 | 4s0-lMrBG6k iuw2XEqh2D8 |
2141 | 1925 | Henry Cowell | The Banshee | | 2 | ei8AREoc_a0 4MnA-dUY3cY | Wird direkt auf den Saiten des Flügels gespielt / Played directly on the strings of the grand piano
2142 | 1926 | Béla Bartók | Im Freien / Out of Doors | Klänge der Nacht / The Night’s Music | 2 | m-zFgKVty-0 PGWDayuH3Pc |
2143 | 1926 | George Gershwin | Drei Préludes / Three Preludes | Nr. 1: Allegro ben ritmato e deciso / No. 1: Allegro ben ritmato e deciso | 1 | 2beGOKffFps 87AJ6iggYaQ |
2144 | 1929 | Arnold Schönberg / Arnold Schoenberg | Klavierstück op. 33a / Piano Piece, Op. 33a | | 2 | GEYvXVHkdvg gfDrsI1D6hQ |
2145 | 1929 | Olivier Messiaen | Préludes | La colombe | 2 | R5WoCJRAvo0 bgMpcC0FKQA |
2146 | 1932 | Aram Chatschaturjan / Aram Khachaturian | Toccata es-Moll / Toccata in E-flat minor | | 2 | j62LXFV4oF8 IyHO-9SyY1M |
2147 | 1933 | Dmitri Schostakowitsch / Dmitri Shostakovich | 24 Präludien op. 34 / 24 Preludes, Op. 34 | Nr. 1 C-Dur / No. 1 in C major | 2 | 6gtoFtPAfes 5kyyAnJkVWY |
2148 | 1936 | Anton Webern | Variationen op. 27 / Variations, Op. 27 | 1. Satz: Sehr mäßig / 1st movement: Sehr mäßig | 2 | kkObwpabXak GBpUajJ7uTs |
2149 | 1937 | Darius Milhaud | Scaramouche (zwei Klaviere) / Scaramouche (two pianos) | Brazileira | 1 | 1Rfer5BJArU d9AhyJnp-7I |
2150 | 1937 | Alberto Ginastera | Danzas argentinas | Danza de la moza donosa | 2 | 2wuBmvZNhGs 7pzutYGm0v8 |
2151 | 1937 | Sergei Prokofjew / Sergei Prokofiev | Zehn Stücke aus „Romeo und Julia“ / Ten Pieces from “Romeo and Juliet” | Montagues und Capulets / Montagues and Capulets | 0 | Hl1a9pW95pw 0ChERXO_H5Q |
2152 | 1939 | Béla Bartók | Mikrokosmos | Tanz in bulgarischem Rhythmus Nr. 6 / Dance in Bulgarian Rhythm No. 6 | 2 | 4BSNx6xAt20 Ei0-21fcuO4 |
2153 | 1942 | Sergei Prokofjew / Sergei Prokofiev | Klaviersonate Nr. 7 B-Dur / Piano Sonata No. 7 in B-flat major | 3. Satz: Precipitato / 3rd movement: Precipitato | 1 | 8xKnuGdAKzo rjkTOxaqfHI |
2154 | 1942 | Paul Hindemith | Ludus tonalis | Praeludium | 2 | 8L5s4-qspZg E146opNv600 |
2155 | 1944 | Olivier Messiaen | Vingt regards sur l’Enfant-Jésus | Regard du Père | 2 | JgWEb6k3iik weWfAN5_VjE |
2156 | 1948 | John Cage | Sonatas and Interludes | Sonata V | 2 | uAImmOqNzzs 18v8somOTzs | Für präpariertes Klavier / For prepared piano
2157 | 1948 | John Cage | In a Landscape | | 2 | OI4mJXBzfS0 Apv2T-ogClA |
2158 | 1949 | Samuel Barber | Klaviersonate es-Moll / Piano Sonata in E-flat minor | 4. Satz: Fuga / 4th movement: Fuga | 2 | 65zOnDBjm_E 0M76Z6_ev1E |
2159 | 1951 | Dmitri Schostakowitsch / Dmitri Shostakovich | 24 Präludien und Fugen op. 87 / 24 Preludes and Fugues, Op. 87 | Präludium Nr. 1 C-Dur / Prelude No. 1 in C major | 1 | h5YrAWuYHu8 vfPrpT3B7cY |
`;
