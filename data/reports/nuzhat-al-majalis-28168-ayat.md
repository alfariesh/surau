# Laporan ayat: Nuzhat al-Majalis (Shamela 28168)

> Dibuat otomatis oleh `pnpm ingest korpus` (`tools/ingest/src/quran`, S12). Jangan disunting tangan.
> Tanpa teks kitab panjang: rujukan juz/halaman, permalink paragraf, rujukan surah:ayat, dan ≤6 kata awal kutipan.

- Korpus: `kitab-v12` · NORM_VERSION 2
- Sumber Qur'an: `kemenag-id` Terjemahan Al-Qur'an Kementerian Agama RI quran.kemenag.go.id, salinan 2026-06-03 (sha256 `6569af2c3518…`); `kemenag-latin` Transliterasi Latin Al-Qur'an Kementerian Agama RI quran.kemenag.go.id, salinan 2026-06-03 (sha256 `bb02c07b9bad…`); `tanzil-simple-clean` Tanzil Quran Text (Simple Clean) 1.1 (sha256 `140787b7c399…`); `tanzil-uthmani` Tanzil Quran Text (Uthmani) 1.1 (sha256 `203f0f1bf315…`)
- Ambang: `{…}` mirip = skor penjajaran **huruf** ≥ 0,93 (alif/waw/ya/hamzah dan ه/ت = setengah biaya); tanpa kurung: jangkar 3 kata persis, minimal 4 kata, skornya = porsi **kata** yang sama persis (metrik berbeda, jadi bisa < 0,93). Aturan lengkap: ADR-040. Mode S13 (paragraf badan, selalu dari lafaz di mushaf): tanpa tanda = ≥ 5 kata sama persis, atau ≥ 4 kata tepat sesudah pengantar ayat (تعالى، عز وجل، قرأ، {وقال} …), lafaz satu-satunya di mushaf kecuali sesudah pengantar; pendek = 2–3 kata langka sesudah قال تعالى, diperpanjang melewati beda ejaan. ADR-042.

## Ringkasan

| | Jumlah |
|---|---|
| Bentang `{…}` di teks | 0 |
| Disaring sebelum pencocokan (1 kata: 0; 2 kata tanpa pengantar: 0) | 0 |
| **Tervalidasi** (dicocokkan ke mushaf) | **0** |
| · cocok persis (`exact`) | 0 (–) |
| · mirip, beda ejaan (`similar`) | 0 (–) |
| · tidak cocok: tidak ditautkan (bisa ayat berejaan jauh berbeda; dibiarkan, tidak ditebak) | 0 (–) |
| Kutipan tanpa kurung sesudah pengantar (قال تعالى …): persis / mirip | 235 / 8 |
| Kutipan S13 (paragraf badan): tanpa tanda (persis), dan pendek 2–3 kata sesudah pengantar (lafaz langka; bisa diperpanjang melewati beda ejaan) | 494 |
| Kutipan terbelah dua paragraf badan berurutan (X02; aturan mode tanpa tanda, dua rujukan sebagian per pasang) | 2 pasang |
| Kutipan dari patch ayat terverifikasi (X29, ADR-133; `data/patches/*-ayat.yaml`) | 0 |
| **Rujukan ayat** (`passage_ayah_ref`) | **741** di 347 paragraf |
| · sebagian ayat (`partial`) | 580 |
| · lebih dari satu ayat | 46 |
| · lafaz yang sama ada di letak lain (`alt_count` > 0) | 9 |

Gerbang S12: cocok persis ≥ 95% dari bentang `{…}` tervalidasi → – ✓.

## Cek silang penomoran ayat

Teks Imlaei QUL (berkas Kemenag) dibandingkan dengan Tanzil simple-clean per ayat setelah normalisasi: 6 ayat beda ejaan (batas 20): 2:181, 5:31, 8:6, 13:37, 17:32, 39:56. Jumlah ayat per surah sama di Tanzil, terjemahan, transliterasi, dan metadata surah, jadi terjemahan Kemenag tertaut ke nomor ayat yang sama.

## 20 sampel acak untuk diperiksa (T-16)

Buka permalink (situs atau `pnpm dev`), cocokkan kutipan dengan rujukannya, lalu isi kolom **Benar?** (ya / tidak + catatan).

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h10 | `/kitab/nuzhat-al-majalis/1/10#p24` | QS Al-Anfal [8]: 2 | persis, tanpa kurung, sebagian ayat | إنما المؤمنون الذين إذا ذكر الله … |  |
| 2 | j1 h17 | `/kitab/nuzhat-al-majalis/1/17#p37` | QS Sad [38]: 22 | persis, tanpa kurung, sebagian ayat | فاحكم بيننا بالحق ولا تشطط |  |
| 3 | j1 h36 | `/kitab/nuzhat-al-majalis/1/36#p78` | QS Al-Qalam [68]: 42 | persis, tanpa kurung, sebagian ayat | يوم يكشف عن ساق |  |
| 4 | j1 h83 | `/kitab/nuzhat-al-majalis/1/83#p188` | QS Ghafir [40]: 60 | persis, tanpa kurung, sebagian ayat | إن الذين يستكبرون عن عبادتي |  |
| 5 | j1 h102 | `/kitab/nuzhat-al-majalis/1/102#p223` | QS Yusuf [12]: 24 | persis, tanpa kurung, sebagian ayat | لولا أن رأى برهان ربه |  |
| 6 | j1 h113 | `/kitab/nuzhat-al-majalis/1/113#p246` | QS Al-Furqan [25]: 1 | persis, tanpa kurung, ayat utuh | تبارك الذي نزل الفرقان على عبده … |  |
| 7 | j1 h142 | `/kitab/nuzhat-al-majalis/1/142#p310` | QS At-Tawbah [9]: 75 | persis, tanpa kurung, sebagian ayat | ومنهم من عاهد الله لئن أتانا … |  |
| 8 | j1 h153 | `/kitab/nuzhat-al-majalis/1/153#p337` | QS An-Nur [24]: 27 | persis, tanpa kurung, sebagian ayat | لا تدخلوا بيوتا غير بيوتكم حتى … |  |
| 9 | j1 h184 | `/kitab/nuzhat-al-majalis/1/184#p406` | QS Al-Hajj [22]: 27 | persis, tanpa kurung, sebagian ayat | وأذن في الناس بالحج |  |
| 10 | j1 h188 | `/kitab/nuzhat-al-majalis/1/188#p414` | QS Al-A'raf [7]: 33 | persis, tanpa kurung, sebagian ayat | قل إنما حرم ربي الفواحش ما … |  |
| 11 | j1 h203 | `/kitab/nuzhat-al-majalis/1/203#p453` | QS Taha [20]: 44 | persis, tanpa kurung, sebagian ayat | فقولا له قولا لينا |  |
| 12 | j1 h204 | `/kitab/nuzhat-al-majalis/1/204#p456` | QS Ali 'Imran [3]: 159 | persis, tanpa kurung, sebagian ayat | ولو كنت فظا غليظ القلب لانفضوا … |  |
| 13 | j2 h4 | `/kitab/nuzhat-al-majalis/2/4#p485` | QS As-Saffat [37]: 54–55 | persis, tanpa kurung, sebagian ayat | هل أنتم مطلعون فاطلع فرآه في … |  |
| 14 | j2 h24 | `/kitab/nuzhat-al-majalis/2/24#p543` | QS Al-Baqarah [2]: 260 | persis, tanpa kurung, sebagian ayat | فخذ أربعة من الطير |  |
| 15 | j2 h60 | `/kitab/nuzhat-al-majalis/2/60#p644` | QS Qaf [50]: 37 | persis, tanpa kurung, sebagian ayat | إن في ذلك لذكرى لمن كان … |  |
| 16 | j2 h125 | `/kitab/nuzhat-al-majalis/2/125#p878` | QS Al-Isra [17]: 60 | persis, tanpa kurung, sebagian ayat | وما جعلنا الرؤيا التي أريناك إلا … |  |
| 17 | j2 h127 | `/kitab/nuzhat-al-majalis/2/127#p901` | QS Ali 'Imran [3]: 144 | persis, tanpa kurung, sebagian ayat | وما محمد إلا رسول قد خلت … |  |
| 18 | j2 h146 | `/kitab/nuzhat-al-majalis/2/146#p960` | QS An-Naml [27]: 59 | persis, tanpa kurung, sebagian ayat | وسلام على عباده الذين اصطفى |  |
| 19 | j2 h162 | `/kitab/nuzhat-al-majalis/2/162#p997` | QS An-Nisa [4]: 11 | mirip (kata persis 0,8), tanpa kurung, sebagian ayat | للذكر مثل حظ الأنثين فإن |  |
| 20 | j2 h196 | `/kitab/nuzhat-al-majalis/2/196#p1078` | QS Ali 'Imran [3]: 45 | persis, tanpa kurung, sebagian ayat | إذ قالت الملائكة يا مريم إن … |  |

## Kutipan S13: tanpa tanda + pendek sesudah pengantar (494): 20 sampel acak

Ayat yang tidak dikurung dan tidak didahului frasa pengantar yang dikenali, misalnya karena kurung di sumber salah tempat (`{وقال}`) atau pengantarnya lain (كما قال، لقوله). Dicek agent; boleh ikut diperiksa bersama T-16.

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h22 | `/kitab/nuzhat-al-majalis/1/22#p45` | QS Ar-Ra'd [13]: 13 | persis, tanpa tanda, sebagian ayat | الرعد بحمده والملائكة من خيفته |  |
| 2 | j1 h42 | `/kitab/nuzhat-al-majalis/1/42#p88` | QS Al-Ikhlas [112]: 1 | persis, tanpa tanda, ayat utuh | قل هو الله أحد |  |
| 3 | j1 h43 | `/kitab/nuzhat-al-majalis/1/43#p90` | QS Al-Ikhlas [112]: 1 | persis, tanpa tanda, ayat utuh | قل هو الله أحد |  |
| 4 | j1 h44 | `/kitab/nuzhat-al-majalis/1/44#p91` | QS Al-Ikhlas [112]: 1 | persis, tanpa tanda, ayat utuh | قل هو الله أحد |  |
| 5 | j1 h46 | `/kitab/nuzhat-al-majalis/1/46#p98` | QS An-Nisa [4]: 64 | persis, tanpa tanda, sebagian ayat | فاستغفروا الله واستغفر لهم الرسول لوجدوا … |  |
| 6 | j1 h88 | `/kitab/nuzhat-al-majalis/1/88#p196` | QS Ali 'Imran [3]: 9 | persis, tanpa tanda, sebagian ayat | الناس ليوم لا ريب فيه |  |
| 7 | j1 h94 | `/kitab/nuzhat-al-majalis/1/94#p208` | QS Yusuf [12]: 67 | persis, tanpa tanda, sebagian ayat | لا تدخلوا من باب واحد |  |
| 8 | j1 h175 | `/kitab/nuzhat-al-majalis/1/175#p384` | QS Al-Ma'idah [5]: 112 | persis, tanpa tanda, sebagian ayat | هل يستطيع ربك أن ينزل علينا … |  |
| 9 | j1 h175 | `/kitab/nuzhat-al-majalis/1/175#p385` | QS Maryam [19]: 85 | persis, tanpa tanda, ayat utuh | يوم نحشر المتقين إلى الرحمن وفدا |  |
| 10 | j1 h190 | `/kitab/nuzhat-al-majalis/1/190#p419` | QS Al-Ahzab [33]: 56 | persis, tanpa tanda, sebagian ayat | إن الله وملائكته يصلون على النبي |  |
| 11 | j1 h204 | `/kitab/nuzhat-al-majalis/1/204#p455` | QS Yunus [10]: 90 | persis, tanpa tanda, sebagian ayat | بنو إسرائيل وأنا من المسلمين |  |
| 12 | j1 h209 | `/kitab/nuzhat-al-majalis/1/209#p466` | QS Ali 'Imran [3]: 31 | persis, tanpa tanda, sebagian ayat | قل إن كنتم تحبون الله فاتبعوني … |  |
| 13 | j2 h37 | `/kitab/nuzhat-al-majalis/2/37#p581` | QS Al-Baqarah [2]: 30 | persis, tanpa tanda, sebagian ayat | إني جاعل في الأرض خليفة |  |
| 14 | j2 h97 | `/kitab/nuzhat-al-majalis/2/97#p764` | QS An-Najm [53]: 11 | persis, tanpa tanda, ayat utuh | ما كذب الفؤاد ما رأى |  |
| 15 | j2 h124 | `/kitab/nuzhat-al-majalis/2/124#p876` | QS Ya-Sin [36]: 82 | persis, tanpa tanda, sebagian ayat | إذا أراد شيئا أن يقول له … |  |
| 16 | j2 h127 | `/kitab/nuzhat-al-majalis/2/127#p901` | QS An-Nasr [110]: 1 | persis, tanpa tanda, ayat utuh | إذا جاء نصر الله والفتح |  |
| 17 | j2 h174 | `/kitab/nuzhat-al-majalis/2/174#p1026` | QS Maryam [19]: 71 | persis, tanpa tanda, sebagian ayat | وإن منكم إلا واردها |  |
| 18 | j2 h183 | `/kitab/nuzhat-al-majalis/2/183#p1050` | QS Fussilat [41]: 30 | persis, tanpa tanda, sebagian ayat | تخافوا ولا تحزنوا وأبشروا بالجنة التي … |  |
| 19 | j2 h205 | `/kitab/nuzhat-al-majalis/2/205#p1098` | QS At-Tawbah [9]: 51 | persis, tanpa tanda, sebagian ayat | لن يصيبنا إلا ما كتب الله … |  |
| 20 | j2 h214 | `/kitab/nuzhat-al-majalis/2/214#p1116` | QS Al-Waqi'ah [56]: 29 | persis, pendek sesudah pengantar, ayat utuh | وطلح منضود |  |

## Kutipan terbelah dua paragraf (X02, 4 bentang, semua)

Satu kutipan yang mulai di ujung paragraf dan berlanjut di awal paragraf berikutnya (dua bentang per pasang). Diperiksa agent; boleh ikut diperiksa bersama T-16.

| Letak | Permalink | Rujukan | Jenis | Awal kutipan |
|---|---|---|---|---|
| j2 h140 | `/kitab/nuzhat-al-majalis/2/140#p945` | QS Al-Hashr [59]: 23 | persis, terbelah dua paragraf, sebagian ayat | الملك القدوس السلام المؤمن |
| j2 h141 | `/kitab/nuzhat-al-majalis/2/141#p946` | QS Al-Hashr [59]: 23 | persis, terbelah dua paragraf, sebagian ayat | المهيمن العزيز الجبار |
| j2 h203 | `/kitab/nuzhat-al-majalis/2/203#p1092` | QS An-Nisa [4]: 118 | persis, terbelah dua paragraf, sebagian ayat | لأتخذن من |
| j2 h204 | `/kitab/nuzhat-al-majalis/2/204#p1093` | QS An-Nisa [4]: 118 | persis, terbelah dua paragraf, sebagian ayat | عبادك نصيبا مفروضا |

## Cocok mirip (`similar`, 11)

| Letak | Permalink | Rujukan | Jenis | Awal kutipan |
|---|---|---|---|---|
| j1 h7 | `/kitab/nuzhat-al-majalis/1/7#p15` | QS Al-Mulk [67]: 16 | mirip (kata persis 0,875), tanpa kurung, sebagian ayat | أأمنتم من في الماء أن يخسف … |
| j1 h8 | `/kitab/nuzhat-al-majalis/1/8#p16` | QS Al-An'am [6]: 3 | mirip (kata persis 0,889), tanpa kurung, sebagian ayat | وهو الله في السموات وفي الأرض … |
| j1 h12 | `/kitab/nuzhat-al-majalis/1/12#p27` | QS Al-Isra [17]: 44 | mirip (kata persis 0,905), pendek sesudah pengantar, ayat utuh | تسبح له السموات السبع والأرض ومن … |
| j1 h87 | `/kitab/nuzhat-al-majalis/1/87#p194` | QS Ali 'Imran [3]: 173 | mirip (kata persis 0,941), tanpa kurung, ayat utuh | الذين قال لهم الناس إن الناس … |
| j1 h100 | `/kitab/nuzhat-al-majalis/1/100#p220` | QS Al-Ma'idah [5]: 93 | mirip (kata persis 0,952), tanpa kurung, sebagian ayat | ليس على الذين آمنوا وعملوا الصالحات … |
| j2 h46 | `/kitab/nuzhat-al-majalis/2/46#p610` | QS An-Nahl [16]: 90 | mirip (kata persis 0,8), tanpa kurung, sebagian ayat | إن الله يأمر بالعمل والإحسان |
| j2 h73 | `/kitab/nuzhat-al-majalis/2/73#p676` | QS At-Tawbah [9]: 128 | mirip (kata persis 0,929), tanpa kurung, ayat utuh | لقد جاءكم رسول من أنفسكم عزيز … |
| j2 h100 | `/kitab/nuzhat-al-majalis/2/100#p783` | QS Az-Zumar [39]: 46 | mirip (kata persis 0,857), pendek sesudah pengantar, sebagian ayat | اللهم فاطر السموات والأرض عالم الغيب … |
| j2 h162 | `/kitab/nuzhat-al-majalis/2/162#p997` | QS An-Nisa [4]: 11 | mirip (kata persis 0,8), tanpa kurung, sebagian ayat | للذكر مثل حظ الأنثين فإن |
| j2 h162 | `/kitab/nuzhat-al-majalis/2/162#p997` | QS An-Nisa [4]: 11 | mirip (kata persis 0,8), tanpa kurung, sebagian ayat | للذكر مثل حظ الأنثين فإن |
| j2 h174 | `/kitab/nuzhat-al-majalis/2/174#p1026` | QS An-Nisa [4]: 20 | mirip (kata persis 0,857), pendek sesudah pengantar, sebagian ayat | وآتيتم إحداهن قنطار فلا تأخذوا منه … |

## Bentang `{…}` tervalidasi yang tidak cocok (0)

| Letak | Permalink | Kata | Alasan | Awal bentang |
|---|---|---|---|---|
