# Laporan ayat: al-Bayan wa at-Tabyin (Shamela 10614)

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
| Kutipan tanpa kurung sesudah pengantar (قال تعالى …): persis / mirip | 21 / 0 |
| Kutipan S13 (paragraf badan): tanpa tanda (persis), dan pendek 2–3 kata sesudah pengantar (lafaz langka; bisa diperpanjang melewati beda ejaan) | 122 |
| Kutipan terbelah dua paragraf badan berurutan (X02; aturan mode tanpa tanda, dua rujukan sebagian per pasang) | 0 pasang |
| Kutipan dari patch ayat terverifikasi (X29, ADR-133; `data/patches/*-ayat.yaml`) | 0 |
| **Rujukan ayat** (`passage_ayah_ref`) | **143** di 140 paragraf |
| · sebagian ayat (`partial`) | 103 |
| · lebih dari satu ayat | 25 |
| · lafaz yang sama ada di letak lain (`alt_count` > 0) | 1 |

Gerbang S12: cocok persis ≥ 95% dari bentang `{…}` tervalidasi → – ✓.

## Cek silang penomoran ayat

Teks Imlaei QUL (berkas Kemenag) dibandingkan dengan Tanzil simple-clean per ayat setelah normalisasi: 6 ayat beda ejaan (batas 20): 2:181, 5:31, 8:6, 13:37, 17:32, 39:56. Jumlah ayat per surah sama di Tanzil, terjemahan, transliterasi, dan metadata surah, jadi terjemahan Kemenag tertaut ke nomor ayat yang sama.

## 20 sampel acak untuk diperiksa (T-16)

Buka permalink (situs atau `pnpm dev`), cocokkan kutipan dengan rujukannya, lalu isi kolom **Benar?** (ya / tidak + catatan).

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h32 | `/kitab/al-bayan-wa-at-tabyin/1/32#p171` | QS Al-Ahzab [33]: 19 | persis, tanpa kurung, sebagian ayat | فَإِذا ذَهَبَ الْخَوْفُ سَلَقُوكُمْ بِأَلْسِنَةٍ حِدادٍ |  |
| 2 | j1 h85 | `/kitab/al-bayan-wa-at-tabyin/1/85#p770` | QS Al-An'am [6]: 96 | persis, tanpa kurung, ayat utuh | فالِقُ الْإِصْباحِ وَجَعَلَ اللَّيْلَ سَكَناً وَالشَّمْسَ … |  |
| 3 | j1 h119 | `/kitab/al-bayan-wa-at-tabyin/1/119#p1070` | QS Al-Anfal [8]: 35 | persis, tanpa kurung, sebagian ayat | وَما كانَ صَلاتُهُمْ عِنْدَ الْبَيْتِ إِلَّا … |  |
| 4 | j1 h142 | `/kitab/al-bayan-wa-at-tabyin/1/142#p1318` | QS Al-Waqi'ah [56]: 56 | persis, tanpa kurung, ayat utuh | هذا نُزُلُهُمْ يَوْمَ الدِّينِ |  |
| 5 | j1 h142 | `/kitab/al-bayan-wa-at-tabyin/1/142#p1324` | QS Ghafir [40]: 49 | persis, tanpa kurung, sebagian ayat | وَقالَ الَّذِينَ فِي النَّارِ لِخَزَنَةِ جَهَنَّمَ |  |
| 6 | j1 h194 | `/kitab/al-bayan-wa-at-tabyin/1/194#p2024` | QS Az-Zukhruf [43]: 48 | persis, tanpa kurung, sebagian ayat | وَما نُرِيهِمْ مِنْ آيَةٍ إِلَّا هِيَ … |  |
| 7 | j1 h198 | `/kitab/al-bayan-wa-at-tabyin/1/198#p2097` | QS Al-Jathiyah [45]: 23 | persis, tanpa kurung, sebagian ayat | أَفَرَأَيْتَ مَنِ اتَّخَذَ إِلهَهُ هَواهُ وَأَضَلَّهُ … |  |
| 8 | j1 h226 | `/kitab/al-bayan-wa-at-tabyin/1/226#p2414` | QS Al-Ma'idah [5]: 42 | persis, tanpa kurung, sebagian ayat | سَمَّاعُونَ لِلْكَذِبِ أَكَّالُونَ لِلسُّحْتِ |  |
| 9 | j1 h320 | `/kitab/al-bayan-wa-at-tabyin/1/320#p3406` | QS An-Nisa [4]: 63 | persis, tanpa kurung, sebagian ayat | وَقُلْ لَهُمْ فِي أَنْفُسِهِمْ قَوْلًا بَلِيغاً |  |
| 10 | j2 h216 | `/kitab/al-bayan-wa-at-tabyin/2/216#p5529` | QS Al-Baqarah [2]: 179 | persis, tanpa kurung, sebagian ayat | وَلَكُمْ فِي الْقِصاصِ حَياةٌ يا أُولِي … |  |
| 11 | j2 h225 | `/kitab/al-bayan-wa-at-tabyin/2/225#p5624` | QS An-Nur [24]: 63 | persis, tanpa kurung, sebagian ayat | لا تَجْعَلُوا دُعاءَ الرَّسُولِ بَيْنَكُمْ كَدُعاءِ … |  |
| 12 | j3 h23 | `/kitab/al-bayan-wa-at-tabyin/3/23#p6074` | QS Al-A'raf [7]: 104–107 | persis, tanpa kurung, ayat utuh | وَقالَ مُوسى يا فِرْعَوْنُ إِنِّي رَسُولٌ … |  |
| 13 | j3 h23 | `/kitab/al-bayan-wa-at-tabyin/3/23#p6075` | QS Al-A'raf [7]: 115–116 | persis, tanpa kurung, sebagian ayat | قالُوا يا مُوسى إِمَّا أَنْ تُلْقِيَ … |  |
| 14 | j3 h23 | `/kitab/al-bayan-wa-at-tabyin/3/23#p6079` | QS An-Nazi'at [79]: 30–31 | persis, tanpa kurung, ayat utuh | وَالْأَرْضَ بَعْدَ ذلِكَ دَحاها. أَخْرَجَ مِنْها … |  |
| 15 | j3 h25 | `/kitab/al-bayan-wa-at-tabyin/3/25#p6097` | QS As-Saffat [37]: 146 | persis, tanpa kurung, ayat utuh | وَأَنْبَتْنا عَلَيْهِ شَجَرَةً مِنْ يَقْطِينٍ |  |
| 16 | j3 h62 | `/kitab/al-bayan-wa-at-tabyin/3/62#p6586` | QS Taha [20]: 17 | persis, tanpa kurung, ayat utuh | وَما تِلْكَ بِيَمِينِكَ يا مُوسى |  |
| 17 | j3 h63 | `/kitab/al-bayan-wa-at-tabyin/3/63#p6606` | QS Al-Hujurat [49]: 13 | persis, tanpa kurung, sebagian ayat | وَجَعَلْناكُمْ شُعُوباً وَقَبائِلَ لِتَعارَفُوا إِنَّ أَكْرَمَكُمْ … |  |
| 18 | j3 h103 | `/kitab/al-bayan-wa-at-tabyin/3/103#p7031` | QS Al-Qasas [28]: 58 | persis, tanpa kurung, sebagian ayat | فَتِلْكَ مَساكِنُهُمْ لَمْ تُسْكَنْ مِنْ بَعْدِهِمْ … |  |
| 19 | j3 h109 | `/kitab/al-bayan-wa-at-tabyin/3/109#p7097` | QS Al-Insan [76]: 8 | persis, tanpa kurung, sebagian ayat | ويطعمون الطعام على حبه |  |
| 20 | j3 h268 | `/kitab/al-bayan-wa-at-tabyin/3/268#p9277` | QS An-Nur [24]: 30 | persis, tanpa kurung, sebagian ayat | قُلْ لِلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصارِهِمْ |  |

## Kutipan S13: tanpa tanda + pendek sesudah pengantar (122): 20 sampel acak

Ayat yang tidak dikurung dan tidak didahului frasa pengantar yang dikenali, misalnya karena kurung di sumber salah tempat (`{وقال}`) atau pengantarnya lain (كما قال، لقوله). Dicek agent; boleh ikut diperiksa bersama T-16.

| # | Letak | Permalink | Rujukan | Jenis | Awal kutipan | Benar? |
|---|---|---|---|---|---|---|
| 1 | j1 h31 | `/kitab/al-bayan-wa-at-tabyin/1/31#p163` | QS Ar-Rahman [55]: 1–4 | persis, tanpa tanda, ayat utuh | الرَّحْمنُ عَلَّمَ الْقُرْآنَ. خَلَقَ الْإِنْسانَ عَلَّمَهُ … |  |
| 2 | j1 h34 | `/kitab/al-bayan-wa-at-tabyin/1/34#p212` | QS Az-Zukhruf [43]: 18 | persis, tanpa tanda, sebagian ayat | فِي الْحِلْيَةِ وَهُوَ فِي الْخِصامِ غَيْرُ … |  |
| 3 | j1 h40 | `/kitab/al-bayan-wa-at-tabyin/1/40#p254` | QS Az-Zumar [39]: 20 | persis, tanpa tanda, sebagian ayat | غُرَفٌ مِنْ فَوْقِها غُرَفٌ مَبْنِيَّةٌ |  |
| 4 | j1 h85 | `/kitab/al-bayan-wa-at-tabyin/1/85#p771` | QS Ar-Rahman [55]: 1–5 | persis, tanpa tanda, ayat utuh | الرَّحْمنُ عَلَّمَ الْقُرْآنَ. خَلَقَ الْإِنْسانَ عَلَّمَهُ … |  |
| 5 | j1 h85 | `/kitab/al-bayan-wa-at-tabyin/1/85#p774` | QS Al-Isra [17]: 12 | persis, tanpa tanda, sebagian ayat | وَجَعَلْنَا اللَّيْلَ وَالنَّهارَ آيَتَيْنِ فَمَحَوْنا آيَةَ … |  |
| 6 | j2 h23 | `/kitab/al-bayan-wa-at-tabyin/2/23#p3567` | QS At-Tawbah [9]: 36 | persis, tanpa tanda, sebagian ayat | عدة الشهور عند الله اثنا عشر … |  |
| 7 | j2 h63 | `/kitab/al-bayan-wa-at-tabyin/2/63#p3887` | QS At-Tawbah [9]: 102 | persis, tanpa tanda, sebagian ayat | خَلَطُوا عَمَلًا صالِحاً وَآخَرَ سَيِّئاً |  |
| 8 | j2 h98 | `/kitab/al-bayan-wa-at-tabyin/2/98#p4206` | QS Al-Hajj [22]: 11 | persis, tanpa tanda, sebagian ayat | خسر الدنيا والآخرة، ذلك هو الخسران … |  |
| 9 | j2 h101 | `/kitab/al-bayan-wa-at-tabyin/2/101#p4239` | QS Luqman [31]: 13 | persis, tanpa tanda, sebagian ayat | لقمان لابنه وهو يعظه: يا بني |  |
| 10 | j2 h162 | `/kitab/al-bayan-wa-at-tabyin/2/162#p4904` | QS Al-Kahf [18]: 94 | persis, tanpa tanda, sebagian ayat | يا ذا القرنين إن يأجوج ومأجوج … |  |
| 11 | j2 h201 | `/kitab/al-bayan-wa-at-tabyin/2/201#p5364` | QS Al-Mulk [67]: 3 | persis, tanpa tanda, sebagian ayat | ترى في خلق الرحمن من تفاوت |  |
| 12 | j2 h205 | `/kitab/al-bayan-wa-at-tabyin/2/205#p5404` | QS Al-Qasas [28]: 5 | persis, tanpa tanda, sebagian ayat | وَنُرِيدُ أَنْ نَمُنَّ عَلَى الَّذِينَ |  |
| 13 | j3 h22 | `/kitab/al-bayan-wa-at-tabyin/3/22#p6068` | QS Taha [20]: 63 | persis, tanpa tanda, sebagian ayat | إِنْ هذانِ لَساحِرانِ يُرِيدانِ أَنْ يُخْرِجاكُمْ … |  |
| 14 | j3 h63 | `/kitab/al-bayan-wa-at-tabyin/3/63#p6605` | QS Al-Fath [48]: 29 | persis, tanpa tanda, sebagian ayat | سِيماهُمْ فِي وُجُوهِهِمْ مِنْ أَثَرِ السُّجُودِ |  |
| 15 | j3 h103 | `/kitab/al-bayan-wa-at-tabyin/3/103#p7033` | QS An-Naml [27]: 52 | persis, tanpa tanda, sebagian ayat | فَتِلْكَ بُيُوتُهُمْ خاوِيَةً بِما ظَلَمُوا |  |
| 16 | j3 h115 | `/kitab/al-bayan-wa-at-tabyin/3/115#p7166` | QS Az-Zukhruf [43]: 77 | persis, tanpa tanda, sebagian ayat | يا مالك ليقض علينا ربك |  |
| 17 | j3 h174 | `/kitab/al-bayan-wa-at-tabyin/3/174#p8090` | QS Sad [38]: 86 | persis, tanpa tanda, sebagian ayat | عَلَيْهِ مِنْ أَجْرٍ وَما أَنَا مِنَ … |  |
| 18 | j3 h189 | `/kitab/al-bayan-wa-at-tabyin/3/189#p8275` | QS Al-Anbya [21]: 87 | persis, tanpa tanda, sebagian ayat | في الظلمات أَنْ لا إِلهَ إِلَّا … |  |
| 19 | j3 h290 | `/kitab/al-bayan-wa-at-tabyin/3/290#p9615` | QS Al-Isra [17]: 27 | persis, tanpa tanda, sebagian ayat | إِنَّ الْمُبَذِّرِينَ كانُوا إِخْوانَ الشَّياطِينِ |  |
| 20 | j3 h291 | `/kitab/al-bayan-wa-at-tabyin/3/291#p9619` | QS Al-Anfal [8]: 32 | persis, tanpa tanda, sebagian ayat | قالوا: اللهم إن كان هذا هو … |  |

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
