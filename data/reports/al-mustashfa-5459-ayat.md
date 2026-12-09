# Laporan ayat: al-Mustashfa min 'Ilm al-Ushul (Shamela 5459)

> Dibuat otomatis oleh `pnpm ingest korpus` (`tools/ingest/src/quran`, S12). Jangan disunting tangan.
> Tanpa teks kitab panjang: rujukan juz/halaman, permalink paragraf, rujukan surah:ayat, dan ≤6 kata awal kutipan.

- Korpus: `kitab-v12` · NORM_VERSION 2
- Sumber Qur'an: `kemenag-id` Terjemahan Al-Qur'an Kementerian Agama RI quran.kemenag.go.id, salinan 2026-06-03 (sha256 `6569af2c3518…`); `kemenag-latin` Transliterasi Latin Al-Qur'an Kementerian Agama RI quran.kemenag.go.id, salinan 2026-06-03 (sha256 `bb02c07b9bad…`); `tanzil-simple-clean` Tanzil Quran Text (Simple Clean) 1.1 (sha256 `140787b7c399…`); `tanzil-uthmani` Tanzil Quran Text (Uthmani) 1.1 (sha256 `203f0f1bf315…`)
- Ambang: `{…}` mirip = skor penjajaran **huruf** ≥ 0,93 (alif/waw/ya/hamzah dan ه/ت = setengah biaya); tanpa kurung: jangkar 3 kata persis, minimal 4 kata, skornya = porsi **kata** yang sama persis (metrik berbeda, jadi bisa < 0,93). Aturan lengkap: ADR-040. Mode S13 (paragraf badan, selalu dari lafaz di mushaf): tanpa tanda = ≥ 5 kata sama persis, atau ≥ 4 kata tepat sesudah pengantar ayat (تعالى، عز وجل، قرأ، {وقال} …), lafaz satu-satunya di mushaf kecuali sesudah pengantar; pendek = 2–3 kata langka sesudah قال تعالى, diperpanjang melewati beda ejaan. ADR-042.

## Ringkasan

| | Jumlah |
|---|---|
| Bentang `{…}` di teks | 611 |
| Disaring sebelum pencocokan (1 kata: 17; 2 kata tanpa pengantar: 33) | 50 |
| **Tervalidasi** (dicocokkan ke mushaf) | **561** |
| · cocok persis (`exact`) | 555 (98,9%) |
| · mirip, beda ejaan (`similar`) | 5 (0,9%) |
| · tidak cocok: tidak ditautkan (bisa ayat berejaan jauh berbeda; dibiarkan, tidak ditebak) | 1 (0,2%) |
| Kutipan tanpa kurung sesudah pengantar (قال تعالى …): persis / mirip | 3 / 0 |
| Kutipan S13 (paragraf badan): tanpa tanda (persis), dan pendek 2–3 kata sesudah pengantar (lafaz langka; bisa diperpanjang melewati beda ejaan) | 16 |
| Kutipan terbelah dua paragraf badan berurutan (X02; aturan mode tanpa tanda, dua rujukan sebagian per pasang) | 0 pasang |
| Kutipan dari patch ayat terverifikasi (X29, ADR-133; `data/patches/*-ayat.yaml`) | 34 |
| **Rujukan ayat** (`passage_ayah_ref`) | **613** di 301 paragraf |
| · sebagian ayat (`partial`) | 568 |
| · lebih dari satu ayat | 1 |
| · lafaz yang sama ada di letak lain (`alt_count` > 0) | 79 |

Gerbang S12: cocok persis ≥ 95% dari bentang `{…}` tervalidasi → 98,9% ✓.

## Cek silang penomoran ayat

Teks Imlaei QUL (berkas Kemenag) dibandingkan dengan Tanzil simple-clean per ayat setelah normalisasi: 6 ayat beda ejaan (batas 20): 2:181, 5:31, 8:6, 13:37, 17:32, 39:56. Jumlah ayat per surah sama di Tanzil, terjemahan, transliterasi, dan metadata surah, jadi terjemahan Kemenag tertaut ke nomor ayat yang sama.

## 20 sampel acak untuk diperiksa (T-16)

Buka permalink (situs atau `pnpm dev`), cocokkan kutipan dengan rujukannya, lalu isi kolom **Benar?** (ya / tidak + catatan).

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h84 | `/kitab/al-mustashfa/1/84#p633` | QS An-Nisa [4]: 43 | persis, {…}, sebagian ayat, +1 letak lain | أَوْ جَاءَ أَحَدٌ مِنْكُمْ مِنْ الْغَائِطِ |  |
| 2 | j1 h86 | `/kitab/al-mustashfa/1/86#p650` | QS Al-An'am [6]: 18 | persis, {…}, sebagian ayat, +1 letak lain | وَهُوَ الْقَاهِرُ فَوْقَ عِبَادِهِ |  |
| 3 | j1 h96 | `/kitab/al-mustashfa/1/96#p769` | QS Al-Baqarah [2]: 185 | persis, {…}, sebagian ayat | يُرِيدُ اللَّهُ بِكُمْ الْيُسْرَ وَلَا يُرِيدُ … |  |
| 4 | j1 h172 | `/kitab/al-mustashfa/1/172#p1479` | QS Az-Zumar [39]: 55 | persis, {…}, sebagian ayat | وَاتَّبَعُوا أَحْسَنَ مَا أُنْزِلَ إلَيْكُمْ مِنْ … |  |
| 5 | j1 h186 | `/kitab/al-mustashfa/1/186#p1597` | QS Al-Ahqaf [46]: 25 | persis, {…}, sebagian ayat | تُدَمِّرُ كُلَّ شَيْءٍ بِأَمْرِ رَبِّهَا |  |
| 6 | j1 h193 | `/kitab/al-mustashfa/1/193#p1656` | QS Al-Baqarah [2]: 67 | persis, {…}, sebagian ayat | إنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تَذْبَحُوا بَقَرَةً |  |
| 7 | j1 h204 | `/kitab/al-mustashfa/1/204#p1761` | QS Fussilat [41]: 40 | persis, {…}, sebagian ayat | اعْمَلُوا مَا شِئْتُمْ |  |
| 8 | j1 h211 | `/kitab/al-mustashfa/1/211#p1801` | QS An-Nisa [4]: 77 | persis, {…}, sebagian ayat, +11 letak lain | وَآتُوا الزَّكَاةَ |  |
| 9 | j1 h222 | `/kitab/al-mustashfa/1/222#p1887` | QS Al-Baqarah [2]: 278 | persis, {…}, sebagian ayat | وَذَرُوا مَا بَقِيَ مِنْ الرِّبَا |  |
| 10 | j1 h225 | `/kitab/al-mustashfa/1/225#p1909` | QS Sad [38]: 62 | persis, {…}, sebagian ayat | مَا لَنَا لَا نَرَى رِجَالًا |  |
| 11 | j1 h229 | `/kitab/al-mustashfa/1/229#p1933` | QS Al-An'am [6]: 82 | persis, {…}, sebagian ayat | الَّذِينَ آمَنُوا وَلَمْ يَلْبِسُوا إيمَانَهُمْ بِظُلْمٍ |  |
| 12 | j1 h234 | `/kitab/al-mustashfa/1/234#p1954` | QS At-Tawbah [9]: 5 | persis, {…}, sebagian ayat | فاُقْتُلُوا الْمُشْرِكِينَ |  |
| 13 | j1 h240 | `/kitab/al-mustashfa/1/240#p2006` | QS Al-Baqarah [2]: 228 | persis, {…}, sebagian ayat | وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ |  |
| 14 | j1 h244 | `/kitab/al-mustashfa/1/244#p2037` | QS Ash-Shu'ara [26]: 15 | persis, {…}, sebagian ayat | إنَّا مَعَكُمْ مُسْتَمِعُونَ |  |
| 15 | j1 h254 | `/kitab/al-mustashfa/1/254#p2122` | QS An-Nisa [4]: 23 | persis, {…}, sebagian ayat | وَأَنْ تَجْمَعُوا بَيْنَ الْأُخْتَيْنِ |  |
| 16 | j1 h276 | `/kitab/al-mustashfa/1/276#p2303` | QS An-Nur [24]: 63 | persis, {…}, sebagian ayat | فَلْيَحْذَرْ الَّذِينَ يُخَالِفُونَ عَنْ أَمْرِهِ |  |
| 17 | j1 h276 | `/kitab/al-mustashfa/1/276#p2303` | QS Al-Hashr [59]: 7 | persis, {…}, sebagian ayat | وَمَا آتَاكُمْ الرَّسُولُ فَخُذُوهُ |  |
| 18 | j1 h293 | `/kitab/al-mustashfa/1/293#p2439` | QS An-Nisa [4]: 83 | persis, {…}, sebagian ayat | لَعَلِمَهُ الَّذِينَ يَسْتَنْبِطُونَهُ مِنْهُمْ |  |
| 19 | j1 h296 | `/kitab/al-mustashfa/1/296#p2465` | QS Al-An'am [6]: 159 | persis, {…}, sebagian ayat | إنَّ الَّذِينَ فَرَّقُوا دِينَهُمْ وَكَانُوا شِيَعًا … |  |
| 20 | j1 h366 | `/kitab/al-mustashfa/1/366#p3085` | QS An-Nisa [4]: 3 | persis, {…}, sebagian ayat | أَوْ مَا مَلَكَتْ أَيْمَانُكُمْ |  |

## Kutipan S13: tanpa tanda + pendek sesudah pengantar (16): 20 sampel acak

Ayat yang tidak dikurung dan tidak didahului frasa pengantar yang dikenali, misalnya karena kurung di sumber salah tempat (`{وقال}`) atau pengantarnya lain (كما قال، لقوله). Dicek agent; boleh ikut diperiksa bersama T-16.

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h71 | `/kitab/al-mustashfa/1/71#p527` | QS Al-Baqarah [2]: 286 | persis, tanpa tanda, sebagian ayat | تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ |  |
| 2 | j1 h77 | `/kitab/al-mustashfa/1/77#p588` | QS Al-Baqarah [2]: 185 | persis, tanpa tanda, sebagian ayat | كَانَ مَرِيضًا أَوْ عَلَى سَفَرٍ |  |
| 3 | j1 h81 | `/kitab/al-mustashfa/1/81#p610` | QS Al-Isra [17]: 99 | persis, tanpa tanda, sebagian ayat | قَادِرٌ عَلَى أَنْ يَخْلُقَ |  |
| 4 | j1 h93 | `/kitab/al-mustashfa/1/93#p733` | QS As-Saffat [37]: 102 | persis, tanpa tanda, sebagian ayat | إنِّي أَرَى فِي الْمَنَامِ أَنِّي أَذْبَحُكَ |  |
| 5 | j1 h99 | `/kitab/al-mustashfa/1/99#p810` | QS Al-Ma'idah [5]: 38 | persis, tanpa tanda, sebagian ayat | نَكَالًا مِنْ اللَّهِ وَاَللَّهُ عَزِيزٌ حَكِيمٌ |  |
| 6 | j1 h103 | `/kitab/al-mustashfa/1/103#p854` | QS An-Najm [53]: 3–4 | persis, tanpa tanda, sebagian ayat | يَنْطِقُ عَنْ الْهَوَى إنْ هُوَ إلَّا … |  |
| 7 | j1 h186 | `/kitab/al-mustashfa/1/186#p1605` | QS An-Nisa [4]: 23 | persis, pendek sesudah pengantar, sebagian ayat | حُرِّمَتْ عَلَيْكُمْ أُمَّهَاتُكُمْ |  |
| 8 | j1 h188 | `/kitab/al-mustashfa/1/188#p1619` | QS Al-An'am [6]: 121 | persis, tanpa tanda, sebagian ayat | لَمْ يَذْكُرْ اسْمَ اللَّهِ عَلَيْهِ |  |
| 9 | j1 h199 | `/kitab/al-mustashfa/1/199#p1715` | QS Al-Mujadila [58]: 4 | persis, pendek sesudah pengantar, sebagian ayat | فَإِطْعَامُ سِتِّينَ مِسْكِينًا |  |
| 10 | j1 h201 | `/kitab/al-mustashfa/1/201#p1734` | QS Al-Anfal [8]: 41 | persis, tanpa tanda, sebagian ayat | فَأَنَّ لِلَّهِ خُمُسَهُ وَلِلرَّسُولِ وَلِذِي الْقُرْبَى |  |
| 11 | j1 h206 | `/kitab/al-mustashfa/1/206#p1772` | QS Ali 'Imran [3]: 97 | persis, tanpa tanda, sebagian ayat | فَإِنَّ اللَّهَ غَنِيٌّ عَنْ الْعَالَمِينَ |  |
| 12 | j1 h206 | `/kitab/al-mustashfa/1/206#p1772` | QS Al-'Ankabut [29]: 6 | persis, tanpa tanda, sebagian ayat | وَمَنْ جَاهَدَ فَإِنَّمَا يُجَاهِدُ لِنَفْسِهِ |  |
| 13 | j1 h264 | `/kitab/al-mustashfa/1/264#p2204` | QS Al-Baqarah [2]: 187 | persis, tanpa tanda, sebagian ayat | الْخَيْطُ الْأَبْيَضُ مِنْ الْخَيْطِ الْأَسْوَدِ مِنْ … |  |
| 14 | j1 h289 | `/kitab/al-mustashfa/1/289#p2407` | QS An-Najm [53]: 28 | persis, tanpa tanda, sebagian ayat | وَإِنَّ الظَّنَّ لَا يُغْنِي مَنْ الْحَقِّ … |  |
| 15 | j1 h360 | `/kitab/al-mustashfa/1/360#p3040` | QS An-Nisa [4]: 82 | persis, tanpa tanda, sebagian ayat | وَلَوْ كَانَ مِنْ عِنْدِ غَيْرِ اللَّهِ … |  |
| 16 | j1 h372 | `/kitab/al-mustashfa/1/372#p3137` | QS Az-Zukhruf [43]: 22 | persis, tanpa tanda, sebagian ayat | قَالُوا: إنَّا وَجَدْنَا آبَاءَنَا عَلَى أُمَّةٍ |  |

## Kutipan terbelah dua paragraf (X02, 0 bentang, semua)

Satu kutipan yang mulai di ujung paragraf dan berlanjut di awal paragraf berikutnya (dua bentang per pasang). Diperiksa agent; boleh ikut diperiksa bersama T-16.

| Letak | Permalink | Rujukan | Jenis | Awal kutipan |
|---|---|---|---|---|

## Cocok mirip (`similar`, 5)

| Letak | Permalink | Rujukan | Jenis | Awal kutipan |
|---|---|---|---|---|
| j1 h88 | `/kitab/al-mustashfa/1/88#p680` | QS Ar-Ra'd [13]: 39 | mirip (huruf 0,975), {…}, sebagian ayat | يَمْحُوا اللَّهُ مَا يَشَاءُ وَيُثْبِتُ |
| j1 h88 | `/kitab/al-mustashfa/1/88#p683` | QS Ar-Ra'd [13]: 39 | mirip (huruf 0,975), {…}, sebagian ayat | يَمْحُوا اللَّهُ مَا يَشَاءُ وَيُثْبِتُ |
| j1 h184 | `/kitab/al-mustashfa/1/184#p1588` | QS Al-Isra [17]: 32 | mirip (huruf 0,964), {…}, sebagian ayat | وَلَا تَقْرَبُوا الزِّنَا |
| j1 h244 | `/kitab/al-mustashfa/1/244#p2037` | QS Al-Anbya [21]: 78 | mirip (huruf 0,981), {…}, sebagian ayat | وَدَاوُد وَسُلَيْمَانَ إذْ يَحْكُمَانِ فِي الْحَرْثِ |
| j1 h359 | `/kitab/al-mustashfa/1/359#p3030` | QS Al-Anbya [21]: 78 | mirip (huruf 0,992), {…}, ayat utuh | وَدَاوُدَ وَسُلَيْمَانَ إِذْ يَحْكُمَانِ فِي الْحَرْثِ … |

## Bentang `{…}` tervalidasi yang tidak cocok (1)

| Letak | Permalink | Kata | Alasan | Awal bentang |
|---|---|---|---|---|
| j1 h210 | `/kitab/al-mustashfa/1/210#p1799` | 3 | 2–3 kata, tidak persis (cocok mirip tidak dicoba) | وَلَا تَقْرَبُوا الزِّنَا |
