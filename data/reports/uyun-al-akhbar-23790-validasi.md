# Laporan validasi ingest: 'Uyun al-Akhbar (Shamela 23790)

> Dibuat otomatis oleh `pnpm ingest korpus` (`tools/ingest`, S07). Jangan disunting tangan.
> Tanpa teks kitab: hanya angka, ID judul Shamela (`t<title.id>`), dan rujukan juz/halaman cetak.

- Sumber: Shamela `book/790/23790.db`, sha256 `2b7d0ff0616ba936be1188f6ae3d1b373f9679e963c68c59174c85359f75fe94`
- Patch daftar isi: `data/patches/uyun-al-akhbar-23790.yaml` · peta ID: `data/ids/uyun-al-akhbar-23790.json`
- Korpus: `kitab-v11` · NORM_VERSION 2

## Invarian (ingest gagal bila ada yang ✗)

| Invarian | Hasil | Rincian |
|---|---|---|
| Jumlah halaman | ✓ | 1325 (harapan 1325) |
| Halaman per juz | ✓ | 461/403/320/141 (harapan 461/403/320/141) |
| (juz, halaman) unik | ✓ | 0 ganda |
| Jumlah judul sumber | ✓ | 308 (harapan 308) |
| Daftar isi utuh (tanpa judul yatim, siklus, atau patch gagal) | ✓ | 0 masalah |
| Urutan halaman daftar isi monoton | ✓ | ya |
| Paragraf tidak kosong dan muat satu statement D1 | ✓ | 0 kosong; terpanjang 2906 byte (batas 90000) |
| Penanda (١) tidak hilang saat takhrij dipisah | ✓ | ya |
| Integritas lintas tabel (edisi halaman/node = edisi paragraf; penanda badan → catatan kaki halaman sama) | ✓ | 0 paragraf beda edisi atau tanpa node; 0 footnote_ref salah arah |
| Kelas catatan kaki none dipatuhi (ADR-138) | ✓ | 0 catatan di sumber; 0 paragraf catatan dan 0 footnote_ref dimuat |
| Matan = OpenITI (≥0,95 per halaman) | ✓ | 1290/1325 halaman (gerbang ≥1290); 0 halaman tidak ada di OpenITI |
| Sumber Qur'an utuh (ayat = jumlah per surah; terjemahan + transliterasi tiap ayat; penomoran QUL = Tanzil) | ✓ | 114 surah, 6236/6236 ayat, 12472 baris terjemahan/transliterasi; 6 ayat beda teks QUL vs Tanzil (batas 20) |
| Rujukan ayat sah (offset di dalam teks tanpa spasi tepi, tidak tumpang tindih, ayat ada) | ✓ | 115 rujukan; 0 tidak sah |
| Kutipan exact ada di teks ayat rujukannya (ayat utuh = sama persis) | ✓ | 115 rujukan exact; 0 tidak sesuai |
| Kutipan {…} tervalidasi cocok persis ≥95% | ✓ | 0/0 (100,0%); mirip 0, tidak cocok 0 |
| Terjemahan AI: setiap kutipan ayat diisi terjemahan Kemenag (tidak diterjemahkan model) | ✓ | 0 terjemahan berisi ayat; 0 bermasalah |
| Terjemahan AI: cakupan paragraf badan ≥ 0% | ✓ | 0/11250 (0,00%); usang 0, tidak sah 0, ditolak tinjauan 0, terblokir (rujukan ayat tak bisa ditandai) 0 |
| Ringkasan AI: cakupan bagian × 2 bahasa ≥ 0% | ✓ | 0/590 (0,00%); usang 0, tidak sah 0 |
| Judul daftar isi Indonesia (terjemahan AI): cakupan node + subjudul ≥ 0% | ✓ | 0/303 (0,00%): node 0, subjudul 0; belum ada n1400003, n1400004, n1400005, n1400006, n1400007, n1400008, n1400009, n1400010 … |
| Revisi terjemahan manusia (X08): status tinjauan = asal tinjauannya | ✓ | 0 revisi berlaku |
| Intisari: kutipan cocok sidik dan tanpa ayat, gagasan berjangkar, indeks hanya gagasan tampil (X15b) | ✓ | 0/294 node, 0 gagasan, 0 kutipan (0 memakai terjemahan paragraf, 0 ditahan), 0 istilah glosarium, 0 abstrak menggantikan ringkasan |
| Teks badan penyunting tidak dimuat (ADR-150) | ✓ | 153 paragraf, 5 node, 35 halaman dibuang (2 bagian, data/patches/uyun-al-akhbar-23790-pentahqiq.yaml); 0 baris masih merujuknya |
| ID paragraf rilis stabil (ADR-059) | ✓ | 11283 ID lama ada dengan teks sama |

## Daftar isi

- 308 node (308 judul Shamela + node patch); 12 node ditandai `patched`.
- Judul tanpa span di teks (dimulai di awal `title.page`): t34 (j1 h231), t40 (j1 h265), t141 (j2 h252), t142 (j2 h253), t143 (j2 h254), t144 (j2 h254), t145 (j2 h255), t146 (j2 h255), t147 (j2 h256), t148 (j2 h256), t149 (j2 h257), t150 (j2 h259), t151 (j2 h260), t153 (j2 h261), t154 (j2 h262), t157 (j2 h265), t158 (j2 h266), t159 (j2 h267), t160 (j2 h267), t161 (j2 h268), t164 (j2 h269), t165 (j2 h270), t166 (j2 h271), t167 (j2 h272), t168 (j2 h273), t169 (j2 h273), t173 (j2 h275), t174 (j2 h276), t175 (j2 h277), t176 (j2 h278), t191 (j2 h360), t193 (j2 h364), t194 (j2 h364), t196 (j2 h365), t263 (j3 h309).
- Judul yang span-nya di halaman lain dari `title.page`: –.
- Judul yang dimulai di tengah paragraf (paragraf itu ikut node baru): 1.

## Paragraf

- Badan: 11.436 paragraf; panjang (karakter) min 1 · median 59 · p90 249 · p99 687 · maks 1.608.
- Catatan kaki: 0 paragraf; panjang (karakter) min 0 · median 0 · p90 0 · p99 0 · maks 0.
  - 0 dari bagian bawah halaman (setelah `_________`), 0 takhrij menempel yang dipotong dari badan.
  - 0 catatan memanjang lebih dari satu baris (baris dipisah `\n`).
- Tag HTML tak dikenal (dibiarkan sebagai teks): –.

## Penanda catatan kaki (١)

- 6 penanda di badan teks; 0 tertaut ke catatan bernomor sama (`footnote_ref`).
- Penanda yatim (tanpa catatan): 6 (j2 h321 (1), j3 h198 (3), j3 h268 (5), j4 h30 (2), j4 h122 (1), j4 h126 (5)).
- Penanda di dalam takhrij menempel (ikut terpotong, tidak ditautkan): 0. Penanda pembuka takhrij tetap di matan.
- Catatan bawah halaman yang tidak dirujuk penanda matan (ditandai `footnote_orphan`): 0; 0 di antaranya karena penandanya ada di dalam takhrij menempel.

## Takhrij yang menempel ke matan (`//`)

- 0 halaman memuat `//` di badan teks.
- Takhrij sesudah `//`: 0 · sebelum `//`: 0 · tidak dikenali (paragraf tidak dipecah, `inline_unsplit`): 0 (–).
- Akhir takhrij "sesudah `//`" tidak ditandai di sumber (juga tidak di OpenITI), jadi dipotong sampai akhir paragraf. 0 potongan ≥400 karakter kemungkinan ikut membawa matan lanjutan: –.
- Semua potongan ditandai `takhrij_inline` di `passage_needs_review` untuk ditinjau manusia.

## Ditandai perlu ditinjau (`passage_needs_review`)

| Alasan | Paragraf |
|---|---|
| **paragraf unik** | **0** |

## Teks badan penyunting tidak dimuat (ADR-150)

### Label jilid Shamela (7 paragraf, 4 node)

Title 1, 77, 210, dan 273 hanya label jilid cetakan ("juz pertama" sampai "juz keempat"). Sepuluh kitab dan mukadimah penulis dinaikkan ke tingkat teratas lewat patch daftar isi, sehingga node ini hanya berisi label itu dan basmalah pembuka jilid cetakan (jilid 1, 3, 4; jilid 2 tanpa basmalah), bukan bagian kitab mana pun.

Paragraf: 140000001, 140000002, 140003727, 140006701, 140006702, 140009961, 140009962
Node: 1400001, 1400077, 1400210, 1400273

### Mukadimah penyunting (146 paragraf, 1 node)

Title 2 "al-Muqaddimah" (halaman cetak 3–37 jilid 1): pengantar penyunting modern tentang kitab dan biografi Ibnu Qutaibah dengan rujukan Brockelmann dan az-Zirikli, ditutup tanda tangan Dr. Yusuf 'Ali Thawil (Beirut, 1985). Karya penyunting modern; tidak ada di berkas OpenITI.

Paragraf: 140000003, 140000004, 140000005, 140000006, 140000007, 140000008, 140000009, 140000010, 140000011, 140000012, 140000013, 140000014, 140000015, 140000016, 140000017, 140000018, 140000019, 140000020, 140000021, 140000022, 140000023, 140000024, 140000025, 140000026, 140000027, 140000028, 140000029, 140000030, 140000031, 140000032, 140000033, 140000034, 140000035, 140000036, 140000037, 140000038, 140000039, 140000040, 140000041, 140000042, 140000043, 140000044, 140000045, 140000046, 140000047, 140000048, 140000049, 140000050, 140000051, 140000052, 140000053, 140000054, 140000055, 140000056, 140000057, 140000058, 140000059, 140000060, 140000061, 140000062, 140000063, 140000064, 140000065, 140000066, 140000067, 140000068, 140000069, 140000070, 140000071, 140000072, 140000073, 140000074, 140000075, 140000076, 140000077, 140000078, 140000079, 140000080, 140000081, 140000082, 140000083, 140000084, 140000085, 140000086, 140000087, 140000088, 140000089, 140000090, 140000091, 140000092, 140000093, 140000094, 140000095, 140000096, 140000097, 140000098, 140000099, 140000100, 140000101, 140000102, 140000103, 140000104, 140000105, 140000106, 140000107, 140000108, 140000109, 140000110, 140000111, 140000112, 140000113, 140000114, 140000115, 140000116, 140000117, 140000118, 140000119, 140000120, 140000121, 140000122, 140000123, 140000124, 140000125, 140000126, 140000127, 140000128, 140000129, 140000130, 140000131, 140000132, 140000133, 140000134, 140000135, 140000136, 140000137, 140000138, 140000139, 140000140, 140000141, 140000142, 140000143, 140000144, 140000145, 140000146, 140000147, 140000148
Node: 1400002
