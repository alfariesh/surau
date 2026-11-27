# Laporan ayat: 'Uyun al-Akhbar (Shamela 23790)

> Dibuat otomatis oleh `pnpm ingest korpus` (`tools/ingest/src/quran`, S12). Jangan disunting tangan.
> Tanpa teks kitab panjang: rujukan juz/halaman, permalink paragraf, rujukan surah:ayat, dan ≤6 kata awal kutipan.

- Korpus: `kitab-v11` · NORM_VERSION 2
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
| Kutipan tanpa kurung sesudah pengantar (قال تعالى …): persis / mirip | 23 / 0 |
| Kutipan S13 (paragraf badan): tanpa tanda (persis), dan pendek 2–3 kata sesudah pengantar (lafaz langka; bisa diperpanjang melewati beda ejaan) | 92 |
| Kutipan terbelah dua paragraf badan berurutan (X02; aturan mode tanpa tanda, dua rujukan sebagian per pasang) | 0 pasang |
| Kutipan dari patch ayat terverifikasi (X29, ADR-133; `data/patches/*-ayat.yaml`) | 0 |
| **Rujukan ayat** (`passage_ayah_ref`) | **115** di 113 paragraf |
| · sebagian ayat (`partial`) | 89 |
| · lebih dari satu ayat | 9 |
| · lafaz yang sama ada di letak lain (`alt_count` > 0) | 1 |

Gerbang S12: cocok persis ≥ 95% dari bentang `{…}` tervalidasi → – ✓.

## Cek silang penomoran ayat

Teks Imlaei QUL (berkas Kemenag) dibandingkan dengan Tanzil simple-clean per ayat setelah normalisasi: 6 ayat beda ejaan (batas 20): 2:181, 5:31, 8:6, 13:37, 17:32, 39:56. Jumlah ayat per surah sama di Tanzil, terjemahan, transliterasi, dan metadata surah, jadi terjemahan Kemenag tertaut ke nomor ayat yang sama.

## 20 sampel acak untuk diperiksa (T-16)

Buka permalink (situs atau `pnpm dev`), cocokkan kutipan dengan rujukannya, lalu isi kolom **Benar?** (ya / tidak + catatan).

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h55 | `/kitab/uyun-al-akhbar/1/55#p210` | QS Ar-Ra'd [13]: 11 | persis, tanpa kurung, sebagian ayat | لَهُ مُعَقِّباتٌ مِنْ بَيْنِ يَدَيْهِ وَمِنْ … |  |
| 2 | j1 h58 | `/kitab/uyun-al-akhbar/1/58#p230` | QS Hud [11]: 3 | persis, tanpa kurung, sebagian ayat | وَيُؤْتِ كُلَّ ذِي فَضْلٍ فَضْلَهُ |  |
| 3 | j1 h59 | `/kitab/uyun-al-akhbar/1/59#p232` | QS An-Nisa [4]: 18 | persis, tanpa kurung, ayat utuh | وَلَيْسَتِ التَّوْبَةُ لِلَّذِينَ يَعْمَلُونَ السَّيِّئاتِ حَتَّى … |  |
| 4 | j1 h144 | `/kitab/uyun-al-akhbar/1/144#p927` | QS An-Naml [27]: 52 | persis, tanpa kurung, sebagian ayat | فَتِلْكَ بُيُوتُهُمْ خاوِيَةً بِما ظَلَمُوا |  |
| 5 | j1 h186 | `/kitab/uyun-al-akhbar/1/186#p1304` | QS Al-Anfal [8]: 45–46 | persis, tanpa kurung, sebagian ayat | يا أَيُّهَا الَّذِينَ آمَنُوا إِذا لَقِيتُمْ … |  |
| 6 | j1 h190 | `/kitab/uyun-al-akhbar/1/190#p1323` | QS Yunus [10]: 23 | persis, tanpa kurung, sebagian ayat | يا أَيُّهَا النَّاسُ إِنَّما بَغْيُكُمْ عَلى … |  |
| 7 | j1 h190 | `/kitab/uyun-al-akhbar/1/190#p1326` | QS Al-Fath [48]: 10 | persis, tanpa kurung, sebagian ayat | فَمَنْ نَكَثَ فَإِنَّما يَنْكُثُ عَلى نَفْسِهِ |  |
| 8 | j1 h293 | `/kitab/uyun-al-akhbar/1/293#p2089` | QS At-Tawbah [9]: 6 | persis, tanpa kurung, sebagian ayat | وَإِنْ أَحَدٌ مِنَ الْمُشْرِكِينَ اسْتَجارَكَ فَأَجِرْهُ … |  |
| 9 | j1 h394 | `/kitab/uyun-al-akhbar/1/394#p3047` | QS Ya-Sin [36]: 70 | persis, tanpa kurung, sebagian ayat | لِيُنْذِرَ مَنْ كانَ حَيًّا |  |
| 10 | j1 h453 | `/kitab/uyun-al-akhbar/1/453#p3580` | QS Al-Isra [17]: 29 | persis, tanpa kurung, sebagian ayat | وَلا تَجْعَلْ يَدَكَ مَغْلُولَةً إِلى عُنُقِكَ … |  |
| 11 | j1 h453 | `/kitab/uyun-al-akhbar/1/453#p3581` | QS Al-Furqan [25]: 67 | persis, tanpa kurung, ayat utuh | وَالَّذِينَ إِذا أَنْفَقُوا لَمْ يُسْرِفُوا وَلَمْ … |  |
| 12 | j2 h34 | `/kitab/uyun-al-akhbar/2/34#p4055` | QS Al-Kahf [18]: 73 | persis, tanpa kurung, sebagian ayat | لا تُؤاخِذْنِي بِما نَسِيتُ |  |
| 13 | j2 h76 | `/kitab/uyun-al-akhbar/2/76#p4364` | QS An-Nahl [16]: 66 | persis, tanpa kurung, ayat utuh | وَإِنَّ لَكُمْ فِي الْأَنْعامِ لَعِبْرَةً نُسْقِيكُمْ … |  |
| 14 | j2 h81 | `/kitab/uyun-al-akhbar/2/81#p4395` | QS Al-Ahqaf [46]: 15 | persis, tanpa kurung, sebagian ayat | وَحَمْلُهُ وَفِصالُهُ ثَلاثُونَ شَهْراً |  |
| 15 | j2 h149 | `/kitab/uyun-al-akhbar/2/149#p4795` | QS Al-A'raf [7]: 146 | persis, tanpa kurung, sebagian ayat | سَأَصْرِفُ عَنْ آياتِيَ الَّذِينَ يَتَكَبَّرُونَ فِي … |  |
| 16 | j2 h367 | `/kitab/uyun-al-akhbar/2/367#p6452` | QS Al-Kahf [18]: 49 | persis, tanpa kurung, sebagian ayat | لا يُغادِرُ صَغِيرَةً وَلا كَبِيرَةً إِلَّا … |  |
| 17 | j3 h24 | `/kitab/uyun-al-akhbar/3/24#p6927` | QS An-Nahl [16]: 90 | persis, tanpa kurung, sebagian ayat | إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسانِ |  |
| 18 | j3 h196 | `/kitab/uyun-al-akhbar/3/196#p8838` | QS Saba [34]: 39 | persis, tanpa kurung, sebagian ayat | وَما أَنْفَقْتُمْ مِنْ شَيْءٍ فَهُوَ يُخْلِفُهُ … |  |
| 19 | j3 h226 | `/kitab/uyun-al-akhbar/3/226#p9171` | QS Al-Baqarah [2]: 172 | persis, tanpa kurung, sebagian ayat | يا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِنْ … |  |
| 20 | j4 h106 | `/kitab/uyun-al-akhbar/4/106#p11063` | QS Yusuf [12]: 52 | persis, tanpa kurung, sebagian ayat | ذلِكَ لِيَعْلَمَ أَنِّي لَمْ أَخُنْهُ بِالْغَيْبِ |  |

## Kutipan S13: tanpa tanda + pendek sesudah pengantar (92): 20 sampel acak

Ayat yang tidak dikurung dan tidak didahului frasa pengantar yang dikenali, misalnya karena kurung di sumber salah tempat (`{وقال}`) atau pengantarnya lain (كما قال، لقوله). Dicek agent; boleh ikut diperiksa bersama T-16.

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h111 | `/kitab/uyun-al-akhbar/1/111#p657` | QS Taha [20]: 87 | persis, tanpa tanda, sebagian ayat | وَلكِنَّا حُمِّلْنا أَوْزاراً مِنْ زِينَةِ الْقَوْمِ |  |
| 2 | j1 h190 | `/kitab/uyun-al-akhbar/1/190#p1321` | QS At-Tawbah [9]: 25 | persis, tanpa tanda, sebagian ayat | وَيَوْمَ حُنَيْنٍ إِذْ أَعْجَبَتْكُمْ كَثْرَتُكُمْ |  |
| 3 | j1 h190 | `/kitab/uyun-al-akhbar/1/190#p1325` | QS Fatir [35]: 43 | persis, tanpa tanda, sebagian ayat | وَلا يَحِيقُ الْمَكْرُ السَّيِّئُ إِلَّا بِأَهْلِهِ |  |
| 4 | j1 h221 | `/kitab/uyun-al-akhbar/1/221#p1502` | QS Az-Zumar [39]: 67 | persis, tanpa tanda, ayat utuh | وَما قَدَرُوا اللَّهَ حَقَّ قَدْرِهِ وَالْأَرْضُ … |  |
| 5 | j1 h221 | `/kitab/uyun-al-akhbar/1/221#p1503` | QS Hud [11]: 41 | persis, tanpa tanda, sebagian ayat | بِسْمِ اللَّهِ مَجْراها وَمُرْساها إِنَّ رَبِّي … |  |
| 6 | j1 h430 | `/kitab/uyun-al-akhbar/1/430#p3368` | QS Al-Qalam [68]: 10 | persis, tanpa tanda, ayat utuh | ولا تطع كلّ حلّاف مهين |  |
| 7 | j2 h30 | `/kitab/uyun-al-akhbar/2/30#p4020` | QS Al-Qalam [68]: 10–11 | persis, tanpa tanda, ayat utuh | وَلا تُطِعْ كُلَّ حَلَّافٍ مَهِينٍ هَمَّازٍ … |  |
| 8 | j2 h175 | `/kitab/uyun-al-akhbar/2/175#p5017` | QS Al-Baqarah [2]: 221 | persis, tanpa tanda, sebagian ayat | وَلا تُنْكِحُوا الْمُشْرِكِينَ حَتَّى يُؤْمِنُوا |  |
| 9 | j2 h176 | `/kitab/uyun-al-akhbar/2/176#p5027` | QS Al-'Adiyat [100]: 11 | persis, tanpa tanda, ayat utuh | إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ |  |
| 10 | j2 h230 | `/kitab/uyun-al-akhbar/2/230#p5521` | QS Al-Ma'idah [5]: 33 | persis, tanpa tanda, sebagian ayat | إِنَّما جَزاءُ الَّذِينَ يُحارِبُونَ اللَّهَ وَرَسُولَهُ |  |
| 11 | j2 h266 | `/kitab/uyun-al-akhbar/2/266#p5749` | QS Sad [38]: 35 | persis, tanpa tanda, sebagian ayat | رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكاً … |  |
| 12 | j2 h274 | `/kitab/uyun-al-akhbar/2/274#p5788` | QS Al-Ma'idah [5]: 3 | persis, tanpa tanda, sebagian ayat | الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ … |  |
| 13 | j2 h334 | `/kitab/uyun-al-akhbar/2/334#p6186` | QS Al-Anbya [21]: 87 | persis, tanpa tanda, sebagian ayat | أن لا إله إلا أنت |  |
| 14 | j2 h388 | `/kitab/uyun-al-akhbar/2/388#p6546` | QS Taha [20]: 118–119 | persis, tanpa tanda, sebagian ayat | إِنَّ لَكَ أَلَّا تَجُوعَ فِيها وَلا … |  |
| 15 | j3 h83 | `/kitab/uyun-al-akhbar/3/83#p7545` | QS Al-Baqarah [2]: 216 | persis, tanpa tanda, sebagian ayat | وَعَسى أَنْ تَكْرَهُوا شَيْئاً وَهُوَ خَيْرٌ … |  |
| 16 | j3 h151 | `/kitab/uyun-al-akhbar/3/151#p8296` | QS Yusuf [12]: 92 | persis, tanpa tanda, sebagian ayat | لا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ يَغْفِرُ اللَّهُ … |  |
| 17 | j3 h206 | `/kitab/uyun-al-akhbar/3/206#p8958` | QS Hud [11]: 6 | persis, tanpa tanda, sebagian ayat | وَما مِنْ دَابَّةٍ فِي الْأَرْضِ إِلَّا … |  |
| 18 | j3 h207 | `/kitab/uyun-al-akhbar/3/207#p8967` | QS An-Nahl [16]: 97 | persis, pendek sesudah pengantar, sebagian ayat | فَلَنُحْيِيَنَّهُ حَياةً طَيِّبَةً |  |
| 19 | j4 h120 | `/kitab/uyun-al-akhbar/4/120#p11193` | QS Al-Ahqaf [46]: 35 | persis, tanpa tanda, sebagian ayat | كَأَنَّهُمْ يَوْمَ يَرَوْنَ ما يُوعَدُونَ لَمْ … |  |
| 20 | j4 h132 | `/kitab/uyun-al-akhbar/4/132#p11292` | QS Az-Zukhruf [43]: 67 | persis, tanpa tanda, ayat utuh | الْأَخِلَّاءُ يَوْمَئِذٍ بَعْضُهُمْ لِبَعْضٍ عَدُوٌّ إِلَّا … |  |

## Kutipan terbelah dua paragraf (X02, 0 bentang, semua)

Satu kutipan yang mulai di ujung paragraf dan berlanjut di awal paragraf berikutnya (dua bentang per pasang). Diperiksa agent; boleh ikut diperiksa bersama T-16.

| Letak | Permalink | Rujukan | Jenis | Awal kutipan |
|---|---|---|---|---|

## Cocok mirip (`similar`, 0)

| Letak | Permalink | Rujukan | Jenis | Awal kutipan |
|---|---|---|---|---|

## Bentang `{…}` tervalidasi yang tidak cocok (0)

| Letak | Permalink | Kata | Alasan | Awal bentang |
|---|---|---|---|---|
