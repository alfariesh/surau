# Laporan ayat: Nihayat az-Zain fi Irsyad al-Mubtadi'in (Shamela 6146)

> Dibuat otomatis oleh `pnpm ingest korpus` (`tools/ingest/src/quran`, S12). Jangan disunting tangan.
> Tanpa teks kitab panjang: rujukan juz/halaman, permalink paragraf, rujukan surah:ayat, dan ≤6 kata awal kutipan.

- Korpus: `kitab-v11` · NORM_VERSION 2
- Sumber Qur'an: `kemenag-id` Terjemahan Al-Qur'an Kementerian Agama RI quran.kemenag.go.id, salinan 2026-06-03 (sha256 `6569af2c3518…`); `kemenag-latin` Transliterasi Latin Al-Qur'an Kementerian Agama RI quran.kemenag.go.id, salinan 2026-06-03 (sha256 `bb02c07b9bad…`); `tanzil-simple-clean` Tanzil Quran Text (Simple Clean) 1.1 (sha256 `140787b7c399…`); `tanzil-uthmani` Tanzil Quran Text (Uthmani) 1.1 (sha256 `203f0f1bf315…`)
- Ambang: `{…}` mirip = skor penjajaran **huruf** ≥ 0,93 (alif/waw/ya/hamzah dan ه/ت = setengah biaya); tanpa kurung: jangkar 3 kata persis, minimal 4 kata, skornya = porsi **kata** yang sama persis (metrik berbeda, jadi bisa < 0,93). Aturan lengkap: ADR-040. Mode S13 (paragraf badan, selalu dari lafaz di mushaf): tanpa tanda = ≥ 5 kata sama persis, atau ≥ 4 kata tepat sesudah pengantar ayat (تعالى، عز وجل، قرأ، {وقال} …), lafaz satu-satunya di mushaf kecuali sesudah pengantar; pendek = 2–3 kata langka sesudah قال تعالى, diperpanjang melewati beda ejaan. ADR-042.

## Ringkasan

| | Jumlah |
|---|---|
| Bentang `{…}` di teks | 173 |
| Disaring sebelum pencocokan (1 kata: 18; 2 kata tanpa pengantar: 11) | 29 |
| **Tervalidasi** (dicocokkan ke mushaf) | **144** |
| · cocok persis (`exact`) | 143 (99,3%) |
| · mirip, beda ejaan (`similar`) | 1 (0,7%) |
| · tidak cocok: tidak ditautkan (bisa ayat berejaan jauh berbeda; dibiarkan, tidak ditebak) | 0 (0,0%) |
| Kutipan tanpa kurung sesudah pengantar (قال تعالى …): persis / mirip | 0 / 0 |
| Kutipan S13 (paragraf badan): tanpa tanda (persis), dan pendek 2–3 kata sesudah pengantar (lafaz langka; bisa diperpanjang melewati beda ejaan) | 19 |
| Kutipan terbelah dua paragraf badan berurutan (X02; aturan mode tanpa tanda, dua rujukan sebagian per pasang) | 0 pasang |
| Kutipan dari patch ayat terverifikasi (X29, ADR-133; `data/patches/*-ayat.yaml`) | 0 |
| **Rujukan ayat** (`passage_ayah_ref`) | **163** di 112 paragraf |
| · sebagian ayat (`partial`) | 128 |
| · lebih dari satu ayat | 7 |
| · lafaz yang sama ada di letak lain (`alt_count` > 0) | 21 |

Gerbang S12: cocok persis ≥ 95% dari bentang `{…}` tervalidasi → 99,3% ✓.

## Cek silang penomoran ayat

Teks Imlaei QUL (berkas Kemenag) dibandingkan dengan Tanzil simple-clean per ayat setelah normalisasi: 6 ayat beda ejaan (batas 20): 2:181, 5:31, 8:6, 13:37, 17:32, 39:56. Jumlah ayat per surah sama di Tanzil, terjemahan, transliterasi, dan metadata surah, jadi terjemahan Kemenag tertaut ke nomor ayat yang sama.

## 20 sampel acak untuk diperiksa (T-16)

Buka permalink (situs atau `pnpm dev`), cocokkan kutipan dengan rujukannya, lalu isi kolom **Benar?** (ya / tidak + catatan).

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h77 | `/kitab/nihayat-az-zain/1/77#p886` | QS Al-Baqarah [2]: 163 | persis, {…}, ayat utuh | وإلهكم إِلَه وَاحِد لَا إِلَه إِلَّا … |  |
| 2 | j1 h77 | `/kitab/nihayat-az-zain/1/77#p886` | QS Ali 'Imran [3]: 26 | persis, {…}, sebagian ayat | قل اللَّهُمَّ مَالك الْملك |  |
| 3 | j1 h78 | `/kitab/nihayat-az-zain/1/78#p887` | QS Al-Ahzab [33]: 56 | persis, {…}, ayat utuh | إِن الله وَمَلَائِكَته يصلونَ على النَّبِي … |  |
| 4 | j1 h87 | `/kitab/nihayat-az-zain/1/87#p988` | QS An-Naml [27]: 25 | persis, {…}, sebagian ayat | أَلا يسجدوا لله |  |
| 5 | j1 h87 | `/kitab/nihayat-az-zain/1/87#p997` | QS Al-Hijr [15]: 98 | persis, {…}, ayat utuh | فسبح بِحَمْد رَبك وَكن من الساجدين |  |
| 6 | j1 h100 | `/kitab/nihayat-az-zain/1/100#p1161` | QS Ali 'Imran [3]: 64 | persis, {…}, sebagian ayat, +5 letak lain | قل يَا أهل الْكتاب |  |
| 7 | j1 h102 | `/kitab/nihayat-az-zain/1/102#p1190` | QS Al-A'la [87]: 1 | persis, {…}, ayat utuh | سبح اسْم رَبك الْأَعْلَى |  |
| 8 | j1 h107 | `/kitab/nihayat-az-zain/1/107#p1239` | QS Al-Ikhlas [112]: 1 | persis, {…}, ayat utuh | قل هُوَ الله أحد |  |
| 9 | j1 h108 | `/kitab/nihayat-az-zain/1/108#p1250` | QS Al-A'la [87]: 1 | persis, {…}, ayat utuh | سبح اسْم رَبك الْأَعْلَى |  |
| 10 | j1 h109 | `/kitab/nihayat-az-zain/1/109#p1258` | QS Ash-Sharh [94]: 4 | persis, {…}, ayat utuh | ورفعنا لَك ذكرك |  |
| 11 | j1 h145 | `/kitab/nihayat-az-zain/1/145#p1571` | QS Al-Hashr [59]: 22 | persis, {…}, sebagian ayat, +1 letak lain | هُوَ الله الَّذِي لَا إِلَه إِلَّا … |  |
| 12 | j1 h153 | `/kitab/nihayat-az-zain/1/153#p1617` | QS Al-Ahzab [33]: 22 | persis, {…}, sebagian ayat | هَذَا مَا وعدنا الله وَرَسُوله وَصدق … |  |
| 13 | j1 h164 | `/kitab/nihayat-az-zain/1/164#p1722` | QS Ya-Sin [36]: 1–2 | persis, {…}, ayat utuh | يس وَالْقُرْآن الْحَكِيم |  |
| 14 | j1 h183 | `/kitab/nihayat-az-zain/1/183#p1901` | QS Ali 'Imran [3]: 92 | persis, {…}, sebagian ayat | لن تنالوا الْبر حَتَّى تنفقوا مِمَّا … |  |
| 15 | j1 h283 | `/kitab/nihayat-az-zain/1/283#p2685` | QS An-Nisa [4]: 176 | persis, {…}, sebagian ayat | فَإِن كَانَتَا اثْنَتَيْنِ فَلَهُمَا الثُّلُثَانِ مِمَّا … |  |
| 16 | j1 h299 | `/kitab/nihayat-az-zain/1/299#p2822` | QS Ali 'Imran [3]: 102 | persis, {…}, ayat utuh | يَا أَيهَا الَّذين آمنُوا اتَّقوا الله … |  |
| 17 | j1 h299 | `/kitab/nihayat-az-zain/1/299#p2822` | QS An-Nisa [4]: 1 | persis, {…}, sebagian ayat | يَا أَيهَا النَّاس اتَّقوا ربكُم الَّذِي … |  |
| 18 | j1 h313 | `/kitab/nihayat-az-zain/1/313#p2911` | QS An-Nisa [4]: 25 | persis, {…}, sebagian ayat | ذَلِك لمن خشِي الْعَنَت مِنْكُم |  |
| 19 | j1 h348 | `/kitab/nihayat-az-zain/1/348#p3138` | QS Al-Anbya [21]: 80 | persis, {…}, sebagian ayat | لتحصنكم من بأسكم |  |
| 20 | j1 h384 | `/kitab/nihayat-az-zain/1/384#p3387` | QS At-Talaq [65]: 2 | persis, {…}, sebagian ayat | وَأشْهدُوا ذَوي عدل مِنْكُم |  |

## Kutipan S13: tanpa tanda + pendek sesudah pengantar (19): 20 sampel acak

Ayat yang tidak dikurung dan tidak didahului frasa pengantar yang dikenali, misalnya karena kurung di sumber salah tempat (`{وقال}`) atau pengantarnya lain (كما قال، لقوله). Dicek agent; boleh ikut diperiksa bersama T-16.

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h4 | `/kitab/nihayat-az-zain/1/4#p17` | QS Al-A'raf [7]: 43 | persis, tanpa tanda, sebagian ayat | الْحَمد لله الَّذِي هدَانَا لهَذَا |  |
| 2 | j1 h4 | `/kitab/nihayat-az-zain/1/4#p17` | QS Al-A'raf [7]: 43 | persis, tanpa tanda, sebagian ayat | وَمَا كُنَّا لنهتدي لَوْلَا أَن هدَانَا … |  |
| 3 | j1 h20 | `/kitab/nihayat-az-zain/1/20#p168` | QS Al-Mu'minun [23]: 97–98 | persis, tanpa tanda, sebagian ayat | رب أعوذ بك من همزات الشَّيَاطِين … |  |
| 4 | j1 h23 | `/kitab/nihayat-az-zain/1/23#p213` | QS Ali 'Imran [3]: 106 | persis, tanpa tanda, sebagian ayat | يَوْم تبيض وُجُوه وَتسود وُجُوه |  |
| 5 | j1 h23 | `/kitab/nihayat-az-zain/1/23#p213` | QS Az-Zumar [39]: 18 | persis, tanpa tanda, sebagian ayat | الَّذين يَسْتَمِعُون القَوْل فيتبعون أحْسنه |  |
| 6 | j1 h24 | `/kitab/nihayat-az-zain/1/24#p218` | QS Al-Anbya [21]: 87 | persis, tanpa tanda, sebagian ayat | أَن لَا إِلَه إِلَّا أَنْت |  |
| 7 | j1 h62 | `/kitab/nihayat-az-zain/1/62#p667` | QS Al-An'am [6]: 162–163 | persis, tanpa tanda, sebagian ayat | إِن صَلَاتي ونسكي ومحياي ومماتي لله … |  |
| 8 | j1 h77 | `/kitab/nihayat-az-zain/1/77#p884` | QS Ghafir [40]: 14 | persis, tanpa tanda, sebagian ayat | الله مُخلصين لَهُ الدّين وَلَو كره … |  |
| 9 | j1 h101 | `/kitab/nihayat-az-zain/1/101#p1174` | QS As-Saffat [37]: 180–182 | persis, tanpa tanda, ayat utuh | سُبْحَانَ رَبك رب الْعِزَّة عَمَّا يصفونَ … |  |
| 10 | j1 h103 | `/kitab/nihayat-az-zain/1/103#p1205` | QS At-Tur [52]: 2–4 | persis, tanpa tanda, ayat utuh | وَكتاب مسطور فِي رق منشور وَالْبَيْت … |  |
| 11 | j1 h109 | `/kitab/nihayat-az-zain/1/109#p1257` | QS Ghafir [40]: 14 | persis, tanpa tanda, sebagian ayat | مُخلصين لَهُ الدّين وَلَو كره الْكَافِرُونَ |  |
| 12 | j1 h112 | `/kitab/nihayat-az-zain/1/112#p1283` | QS Nuh [71]: 10–12 | persis, tanpa tanda, sebagian ayat | اسْتَغْفرُوا ربكُم إِنَّه كَانَ غفارًا يُرْسل … |  |
| 13 | j1 h113 | `/kitab/nihayat-az-zain/1/113#p1298` | QS Ar-Ra'd [13]: 13 | persis, tanpa tanda, sebagian ayat | الرَّعْد بِحَمْدِهِ وَالْمَلَائِكَة من خيفته |  |
| 14 | j1 h157 | `/kitab/nihayat-az-zain/1/157#p1663` | QS Al-Anbya [21]: 87 | persis, tanpa tanda, sebagian ayat | أَن لَا إِلَه إِلَّا أَنْت |  |
| 15 | j1 h190 | `/kitab/nihayat-az-zain/1/190#p1963` | QS Al-Mujadila [58]: 4 | persis, tanpa tanda, sebagian ayat | لم يسْتَطع فإطعام سِتِّينَ مِسْكينا |  |
| 16 | j1 h204 | `/kitab/nihayat-az-zain/1/204#p2083` | QS Al-Baqarah [2]: 201 | persis, tanpa tanda, sebagian ayat | آتنا فِي الدُّنْيَا حَسَنَة وَفِي الْآخِرَة … |  |
| 17 | j1 h220 | `/kitab/nihayat-az-zain/1/220#p2233` | QS Al-Hashr [59]: 10 | persis, tanpa tanda, sebagian ayat | وَلِإِخْوَانِنَا الَّذين سبقُونَا بِالْإِيمَان وَلَا تجْعَل … |  |
| 18 | j1 h299 | `/kitab/nihayat-az-zain/1/299#p2821` | QS Al-A'raf [7]: 186 | persis, tanpa tanda, sebagian ayat | يضلل الله فَلَا هادي لَهُ |  |
| 19 | j1 h392 | `/kitab/nihayat-az-zain/1/392#p3438` | QS Al-Hashr [59]: 22 | persis, tanpa tanda, sebagian ayat | الَّذِي لَا إِلَه إِلَّا هُوَ عَالم … |  |

## Kutipan terbelah dua paragraf (X02, 0 bentang, semua)

Satu kutipan yang mulai di ujung paragraf dan berlanjut di awal paragraf berikutnya (dua bentang per pasang). Diperiksa agent; boleh ikut diperiksa bersama T-16.

| Letak | Permalink | Rujukan | Jenis | Awal kutipan |
|---|---|---|---|---|

## Cocok mirip (`similar`, 1)

| Letak | Permalink | Rujukan | Jenis | Awal kutipan |
|---|---|---|---|---|
| j1 h220 | `/kitab/nihayat-az-zain/1/220#p2232` | QS An-Nisa [4]: 64 | mirip (huruf 0,993), {…}, sebagian ayat | وَلَو أَنهم إِذْ ظلمُوا أنفسهم جاؤوك … |

## Bentang `{…}` tervalidasi yang tidak cocok (0)

| Letak | Permalink | Kata | Alasan | Awal bentang |
|---|---|---|---|---|
