# Laporan validasi ingest: al-Bayan wa at-Tabyin (Shamela 10614)

> Dibuat otomatis oleh `pnpm ingest korpus` (`tools/ingest`, S07). Jangan disunting tangan.
> Tanpa teks kitab: hanya angka, ID judul Shamela (`t<title.id>`), dan rujukan juz/halaman cetak.

- Sumber: Shamela `book/614/10614.db`, sha256 `88ad0793b2fbfd96cf57ed4686e7efd8611d2e4f2b62f42779d2b7e6886d8261`
- Patch daftar isi: `data/patches/al-bayan-wa-at-tabyin-10614.yaml` · peta ID: `data/ids/al-bayan-wa-at-tabyin-10614.json`
- Korpus: `kitab-v11` · NORM_VERSION 2

## Invarian (ingest gagal bila ada yang ✗)

| Invarian | Hasil | Rincian |
|---|---|---|
| Jumlah halaman | ✓ | 863 (harapan 863) |
| Halaman per juz | ✓ | 314/241/308 (harapan 314/241/308) |
| (juz, halaman) unik | ✓ | 0 ganda |
| Jumlah judul sumber | ✓ | 198 (harapan 198) |
| Daftar isi utuh (tanpa judul yatim, siklus, atau patch gagal) | ✓ | 0 masalah |
| Urutan halaman daftar isi monoton | ✓ | ya |
| Paragraf tidak kosong dan muat satu statement D1 | ✓ | 0 kosong; terpanjang 2756 byte (batas 90000) |
| Penanda (١) tidak hilang saat takhrij dipisah | ✓ | ya |
| Integritas lintas tabel (edisi halaman/node = edisi paragraf; penanda badan → catatan kaki halaman sama) | ✓ | 0 paragraf beda edisi atau tanpa node; 0 footnote_ref salah arah |
| Kelas catatan kaki none dipatuhi (ADR-138) | ✓ | 0 catatan di sumber; 0 paragraf catatan dan 0 footnote_ref dimuat |
| Matan = OpenITI (≥0,95 per halaman) | ✓ | 842/863 halaman (gerbang ≥842); 21 halaman tidak ada di OpenITI (0 dimuat; sisanya teks penyunting yang dibuang, ADR-150) |
| Sumber Qur'an utuh (ayat = jumlah per surah; terjemahan + transliterasi tiap ayat; penomoran QUL = Tanzil) | ✓ | 114 surah, 6236/6236 ayat, 12472 baris terjemahan/transliterasi; 6 ayat beda teks QUL vs Tanzil (batas 20) |
| Rujukan ayat sah (offset di dalam teks tanpa spasi tepi, tidak tumpang tindih, ayat ada) | ✓ | 143 rujukan; 0 tidak sah |
| Kutipan exact ada di teks ayat rujukannya (ayat utuh = sama persis) | ✓ | 143 rujukan exact; 0 tidak sesuai |
| Kutipan {…} tervalidasi cocok persis ≥95% | ✓ | 0/0 (100,0%); mirip 0, tidak cocok 0 |
| Terjemahan AI: setiap kutipan ayat diisi terjemahan Kemenag (tidak diterjemahkan model) | ✓ | 0 terjemahan berisi ayat; 0 bermasalah |
| Terjemahan AI: cakupan paragraf badan ≥ 0% | ✓ | 0/9730 (0,00%); usang 0, tidak sah 0, ditolak tinjauan 0, terblokir (rujukan ayat tak bisa ditandai) 0 |
| Ringkasan AI: cakupan bagian × 2 bahasa ≥ 0% | ✓ | 0/386 (0,00%); usang 0, tidak sah 0 |
| Judul daftar isi Indonesia (terjemahan AI): cakupan node + subjudul ≥ 0% | ✓ | 0/194 (0,00%): node 0, subjudul 0; belum ada n1300003, n1300004, n1300005, n1300006, n1300007, n1300008, n1300009, n1300010 … |
| Revisi terjemahan manusia (X08): status tinjauan = asal tinjauannya | ✓ | 0 revisi berlaku |
| Intisari: kutipan cocok sidik dan tanpa ayat, gagasan berjangkar, indeks hanya gagasan tampil (X15b) | ✓ | 0/193 node, 0 gagasan, 0 kutipan (0 memakai terjemahan paragraf, 0 ditahan), 0 istilah glosarium, 0 abstrak menggantikan ringkasan |
| Teks badan penyunting tidak dimuat (ADR-150) | ✓ | 100 paragraf, 4 node, 21 halaman dibuang (2 bagian, data/patches/al-bayan-wa-at-tabyin-10614-pentahqiq.yaml); 0 baris masih merujuknya |

## Daftar isi

- 198 node (198 judul Shamela + node patch); 18 node ditandai `patched`.
- Judul tanpa span di teks (dimulai di awal `title.page`): –.
- Judul yang span-nya di halaman lain dari `title.page`: –.
- Judul yang dimulai di tengah paragraf (paragraf itu ikut node baru): 1.

## Paragraf

- Badan: 9.833 paragraf; panjang (karakter) min 1 · median 57 · p90 199 · p99 550 · maks 1.523.
- Catatan kaki: 0 paragraf; panjang (karakter) min 0 · median 0 · p90 0 · p99 0 · maks 0.
  - 0 dari bagian bawah halaman (setelah `_________`), 0 takhrij menempel yang dipotong dari badan.
  - 0 catatan memanjang lebih dari satu baris (baris dipisah `\n`).
- Tag HTML tak dikenal (dibiarkan sebagai teks): –.

## Penanda catatan kaki (١)

- 1 penanda di badan teks; 0 tertaut ke catatan bernomor sama (`footnote_ref`).
- Penanda yatim (tanpa catatan): 1 (j2 h148 (1)).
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

### Label jilid Shamela (3 paragraf, 3 node)

Title 1, 103, dan 160 hanya label jilid ("juz pertama/kedua/ketiga") dari Shamela. Semua bab dinaikkan ke tingkat teratas lewat patch daftar isi, sehingga node ini hanya berisi label itu.

Paragraf: 130000001, 130003417, 130005898
Node: 1300001, 1300103, 1300160

### Mukadimah umum penyunting (97 paragraf, 1 node)

"Muqaddimah 'Ammah" penyunting modern edisi Dar al-Hilal (halaman cetak 5–25 jilid 1): kajian tentang al-Jahiz dan kitab ini, cara penyunting membagi bab dan memberi judul, bertanda catatan kakinya sendiri. Teks al-Jahiz baru dimulai di halaman cetak 27.

Paragraf: 130000002, 130000003, 130000004, 130000005, 130000006, 130000007, 130000008, 130000009, 130000010, 130000011, 130000012, 130000013, 130000014, 130000015, 130000016, 130000017, 130000018, 130000019, 130000020, 130000021, 130000022, 130000023, 130000024, 130000025, 130000026, 130000027, 130000028, 130000029, 130000030, 130000031, 130000032, 130000033, 130000034, 130000035, 130000036, 130000037, 130000038, 130000039, 130000040, 130000041, 130000042, 130000043, 130000044, 130000045, 130000046, 130000047, 130000048, 130000049, 130000050, 130000051, 130000052, 130000053, 130000054, 130000055, 130000056, 130000057, 130000058, 130000059, 130000060, 130000061, 130000062, 130000063, 130000064, 130000065, 130000066, 130000067, 130000068, 130000069, 130000070, 130000071, 130000072, 130000073, 130000074, 130000075, 130000076, 130000077, 130000078, 130000079, 130000080, 130000081, 130000082, 130000083, 130000084, 130000085, 130000086, 130000087, 130000088, 130000089, 130000090, 130000091, 130000092, 130000093, 130000094, 130000095, 130000096, 130000097, 130000098
Node: 1300002
