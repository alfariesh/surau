# Sumber data Surau

Berkas sumber yang dibaca pipeline ingest beserta versi dan sha256-nya. Berkas-berkas ini **tidak** masuk git (`data/raw/` dan drive Shamela pemilik); yang di-commit hanya catatan ini. Ingest memeriksa sha256 OpenITI dan sumber Al-Qur'an, dan gagal bila berbeda dari yang tercatat di sini (`tools/ingest/src/works/ihya.ts`, `tools/ingest/src/quran/source.ts`). Rantai lisensi: [ATTRIBUTION.md](ATTRIBUTION.md).

## OpenITI (dipin ke commit, diunduh 2026-10-16)

Repo `OpenITI/0525AH`, commit `e8dddd44c7998cefce72e4f37fad471634dd9d1e` (rilis 2025.1.9). Disimpan di `data/raw/openiti/`.

| Berkas | Byte | sha256 |
|---|---|---|
| `0505Ghazali.IhyaCulumDin.Shamela0009472-ara1.completed` | 7.968.487 | `e60d73c72033e5ca1be5ac3bf52f5fa5057aa4a3d1c750f26b9301b6b97e8997` |
| `0505Ghazali.IhyaCulumDin.JK000001-ara1` | 9.470.821 | `0780031c3e4a55b65bdf45d7cca890869757cbedaa46a21273e9378428466018` |
| `0505Ghazali.BidayatHidaya.Shamela0012718-ara1` (Bidayat al-Hidayah, diunduh 2026-11-26, X31a) | 145.181 | `15f75e3f926f249e3301143dad2ac4313b086527ac8dbcdf3252486a1f077263` |

Cara mengunduh ulang (dari root repo):

```bash
mkdir -p data/raw/openiti && cd data/raw/openiti
B=https://raw.githubusercontent.com/OpenITI/0525AH/e8dddd44c7998cefce72e4f37fad471634dd9d1e/data/0505Ghazali/0505Ghazali.IhyaCulumDin
curl -fLO "$B/0505Ghazali.IhyaCulumDin.Shamela0009472-ara1.completed"
curl -fLO "$B/0505Ghazali.IhyaCulumDin.JK000001-ara1"
shasum -a 256 0505Ghazali.IhyaCulumDin.*
curl -fLO "https://raw.githubusercontent.com/OpenITI/0525AH/e8dddd44c7998cefce72e4f37fad471634dd9d1e/data/0505Ghazali/0505Ghazali.BidayatHidaya/0505Ghazali.BidayatHidaya.Shamela0012718-ara1"
```

### at-Tibyan fi Adab Hamalat al-Qur'an (X31c, diunduh 2026-11-27)

Repo `OpenITI/0700AH`, commit `6dca5e250b9e4405b93c4a5e73cfffdef5d7fef7` (rilis 2025.1.9). Versi Shamela tanpa catatan kaki pentahqiq (ADR-138).

| Berkas | Byte | sha256 |
|---|---|---|
| `0676Nawawi.Tibyan.Shamela0001969-ara1` | 233.477 | `075cd037b0a57f30be4207118a7685281c08525d5ec99ab5ab4dfed5080ead7f` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0700AH/6dca5e250b9e4405b93c4a5e73cfffdef5d7fef7/data/0676Nawawi/0676Nawawi.Tibyan/0676Nawawi.Tibyan.Shamela0001969-ara1"
```

### al-Ajurrumiyyah (X31d, diunduh 2026-11-27)

Repo `OpenITI/0725AH`, commit `1c14df8ff4ca37622d678a3a7e76f915848f3f88` (rilis 2025.1.9). Versi Shamela tanpa catatan kaki penyunting (ADR-138).

| Berkas | Byte | sha256 |
|---|---|---|
| `0723IbnAjrum.Ajrumiyya.Shamela0011371-ara1` | 21.326 | `1929acb67f85a0812d297fba9009bf570581ab46888f83ff97f0170043ea4020` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0725AH/1c14df8ff4ca37622d678a3a7e76f915848f3f88/data/0723IbnAjrum/0723IbnAjrum.Ajrumiyya/0723IbnAjrum.Ajrumiyya.Shamela0011371-ara1"
```

### al-Munqidz min adh-Dhalal (X32, diunduh 2026-11-28)

Repo `OpenITI/0525AH`, commit `6290621b58e063ed1aa47ffd0a6fc1630191e7cb` (`master` saat diunduh; label rilis 2025.1.9, ADR-152 butir 8). Edisi tanpa catatan kaki.

| Berkas | Byte | sha256 |
|---|---|---|
| `0505Ghazali.Munqidh.Shamela0009246-ara1` | 115.477 | `a9d2ea465cb311b05d0a263035ea51b877f0bd7dc0a53e247531481377b0695a` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0525AH/6290621b58e063ed1aa47ffd0a6fc1630191e7cb/data/0505Ghazali/0505Ghazali.Munqidh/0505Ghazali.Munqidh.Shamela0009246-ara1"
```

### al-Waraqat (X32, diunduh 2026-11-28)

Repo `OpenITI/0500AH`, commit `fff9e21790e2e54f14826322ae49ab7671f12744` (`master` saat diunduh; label rilis 2025.1.9, ADR-152 butir 8). 17 dari 26 penanda halaman berkas ini `PageV00P000`; diisi dari urutannya saat QA (ADR-152 butir 3).

| Berkas | Byte | sha256 |
|---|---|---|
| `0478ImamHaramaynJuwayni.Waraqat.Shamela0006297-ara1` | 18.390 | `1d7f55f4193d849e4d385d2f3359ddb3e500b08e41ed9940102a8d861118e68e` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0500AH/fff9e21790e2e54f14826322ae49ab7671f12744/data/0478ImamHaramaynJuwayni/0478ImamHaramaynJuwayni.Waraqat/0478ImamHaramaynJuwayni.Waraqat.Shamela0006297-ara1"
```

### Rusum Dar al-Khilafah (X32, ADR-152, diunduh 2026-11-28)

Repo `OpenITI/0450AH`, commit `e344cfe20a206c9ded3edfa15d45b4f821a97b8a` (`master` saat diunduh; label rilis 2025.1.9). Versi Shamela tanpa teks catatan kaki maupun mukadimah pentahqiq.

| Berkas | Byte | sha256 |
|---|---|---|
| `0448HilalSabi.RusumDarKhilafa.Shamela0008173-ara1` | 214.162 | `92a822726431d70a364750d07a70e3a2b433c00baec2c54f3fadec67ec0667b4` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0450AH/e344cfe20a206c9ded3edfa15d45b4f821a97b8a/data/0448HilalSabi/0448HilalSabi.RusumDarKhilafa/0448HilalSabi.RusumDarKhilafa.Shamela0008173-ara1"
```

### al-Muqaddimah al-Hadhramiyyah (X32, diunduh 2026-11-28)

Repo `OpenITI/0925AH`, commit `4f0f4562d1e13083c593e3a0ca6a19a3eb33805e` (`master` saat diunduh; label rilis 2025.1.9, ADR-152 butir 8). Edisi tanpa catatan kaki (ADR-138).

| Berkas | Byte | sha256 |
|---|---|---|
| `0918BafadlHadrami.MuqaddimaHadramiyya.Shamela0006125-ara1` | 129.806 | `1f2dee98e31f7a2df79c40b3f7990389e6030fd94fc4eb1a3e9d27536cb27149` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0925AH/4f0f4562d1e13083c593e3a0ca6a19a3eb33805e/data/0918BafadlHadrami/0918BafadlHadrami.MuqaddimaHadramiyya/0918BafadlHadrami.MuqaddimaHadramiyya.Shamela0006125-ara1"
```

### at-Ta'rifat (Gelombang 2, ADR-152, diunduh 2026-11-28)

Repo `OpenITI/0825AH`, commit `2630748a4754b509908048087e569ccc8dd251ce` (`master` saat diunduh; label rilis 2025.1.9, ADR-152 butir 8). Edisi tanpa catatan kaki.

| Berkas | Byte | sha256 |
|---|---|---|
| `0816IbnMuhammadSharifJurjani.Tacrifat.Shamela0007312-ara1` | 516.207 | `7eb469f3a7d27785d456111e02456798dca66e9f256c7c01a2d207c6da19c3fe` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0825AH/2630748a4754b509908048087e569ccc8dd251ce/data/0816IbnMuhammadSharifJurjani/0816IbnMuhammadSharifJurjani.Tacrifat/0816IbnMuhammadSharifJurjani.Tacrifat.Shamela0007312-ara1"
```

### Nihayat az-Zain fi Irsyad al-Mubtadi'in (X32, Gelombang 2, diunduh 2026-11-28)

Repo `OpenITI/1325AH`, commit `27121bbd8fd95b1c755758d0a5b2eecd418d8ba2` (`master` saat diunduh; label rilis 2025.1.9, ADR-152 butir 8). Edisi tanpa catatan kaki. 3 dari 401 penanda halaman berkas ini `PageV00P000`, diisi dari urutannya (`openiti.fillZeroPageMarkers`, ADR-152).

| Berkas | Byte | sha256 |
|---|---|---|
| `1316IbnCumarBantaniJawi.NihayatZayn.Shamela0006146-ara1` | 1.683.243 | `1d894ca61872bfc9d6d6f97b4138fbd70dfb74b0dc23d16d9dffe2a7557c77b9` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/1325AH/27121bbd8fd95b1c755758d0a5b2eecd418d8ba2/data/1316IbnCumarBantaniJawi/1316IbnCumarBantaniJawi.NihayatZayn/1316IbnCumarBantaniJawi.NihayatZayn.Shamela0006146-ara1"

### Nuzhat al-Majalis wa Muntakhab an-Nafa'is (Gelombang 2, ADR-152, diunduh 2026-11-28)

Repo `OpenITI/0900AH`, commit `85f43c6114694bf3631d31b24263aba13a150a3a` (`master` saat diunduh; label rilis 2025.1.9, ADR-152 butir 8). Edisi tanpa catatan kaki.

| Berkas | Byte | sha256 |
|---|---|---|
| `0894CabdRahmanSaffuri.NuzhatMajalis.Shamela0028168-ara1` | 2.345.629 | `9a883aacdb6676173598c87ca644acbfe4ff3c05c0d287058f149d023f0975c7` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0900AH/85f43c6114694bf3631d31b24263aba13a150a3a/data/0894CabdRahmanSaffuri/0894CabdRahmanSaffuri.NuzhatMajalis/0894CabdRahmanSaffuri.NuzhatMajalis.Shamela0028168-ara1"

### al-Mustashfa min 'Ilm al-Ushul (Gelombang 2, ADR-152, diunduh 2026-11-28)

Repo `OpenITI/0525AH`, commit `6290621b58e063ed1aa47ffd0a6fc1630191e7cb` (`master` saat diunduh; label rilis 2025.1.9, ADR-152 butir 8). Edisi tanpa catatan kaki dan tanpa mukadimah pentahqiq.

| Berkas | Byte | sha256 |
|---|---|---|
| `0505Ghazali.Mustasfa.Shamela0005459-ara1` | 1.807.610 | `59cda7d5424b26ab73aa2d7d8130d1fbe28fc465ab6075d759dc782ebe1697ac` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0525AH/6290621b58e063ed1aa47ffd0a6fc1630191e7cb/data/0505Ghazali/0505Ghazali.Mustasfa/0505Ghazali.Mustasfa.Shamela0005459-ara1"

### al-Bayan wa at-Tabyin (Gelombang 2, ADR-152, diunduh 2026-11-28)

Repo `OpenITI/0275AH`, commit `44e1c36738a2bf5c14dafa232a6ae1891e6171cd` (`master` saat diunduh; label rilis 2025.1.9, ADR-152 butir 8). Berkas ini tidak memuat mukadimah umum penyunting edisi Dar al-Hilal (yang juga tidak dimuat Surau, ADR-150).

| Berkas | Byte | sha256 |
|---|---|---|
| `0255Jahiz.BayanWaTabyin.Shamela0010614-ara1.completed` | 1.620.199 | `c0dcb20c30a09648f5ec82ef923d0ba4eff2c53976684e1ad3c14306183e4ea2` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0275AH/44e1c36738a2bf5c14dafa232a6ae1891e6171cd/data/0255Jahiz/0255Jahiz.BayanWaTabyin/0255Jahiz.BayanWaTabyin.Shamela0010614-ara1.completed"

### 'Uyun al-Akhbar (Gelombang 2, ADR-152, diunduh 2026-11-28)

Repo `OpenITI/0300AH`, commit `01a1544130e0236850ef2698923ad01575c5bd7c` (`master` saat diunduh). Berkas dimulai di halaman cetak 37 jilid 1: mukadimah penyunting (halaman 3–37) tidak ada, dan memang tidak dimuat (ADR-150).

| Berkas | Byte | sha256 |
|---|---|---|
| `0276IbnQutaybaDinawari.CuyunAkhbar.Shamela0023790-ara1.completed` | 2.161.456 | `63feaf90aae159bae10e1e371cb1233933f88525599b8fc5af5a11391738bee5` |

```bash
curl -fLO "https://raw.githubusercontent.com/OpenITI/0300AH/01a1544130e0236850ef2698923ad01575c5bd7c/data/0276IbnQutaybaDinawari/0276IbnQutaybaDinawari.CuyunAkhbar/0276IbnQutaybaDinawari.CuyunAkhbar.Shamela0023790-ara1.completed"
```

## Shamela lokal (drive pemilik, hanya-baca, T-09)

Lokasi `/Volumes/Elfariesh/database`. Tidak didistribusikan; dipakai untuk struktur dan diverifikasi terhadap OpenITI (ADR-018).

| Berkas | Byte | sha256 |
|---|---|---|
| `book/472/9472.db` (Ihya) | 11.022.336 | `36e66c5498b74e6d4fd7542108a29327361cf45534794d1c5a878e7bc2b7d586` |
| `book/718/12718.db` (Bidayat al-Hidayah, dicek 2026-11-26) | 196.608 | `c41459f5c9a2f42354ba4fede121e5db5ddccdf94e1132db9805b35c568956ca` |
| `book/969/1969.db` (at-Tibyan, dicek 2026-11-27) | 315.392 | `3455f0e5e215d9ef1621b606d7b4d89e1acfdfa67d747e83523d0ee14ba30124` |
| `book/371/11371.db` (al-Ajurrumiyyah, dicek 2026-11-27) | 40.960 | `c4ac77d505163ba2c5484e77521193a0b6b1c72da5c4ab08e42461087013621e` |
| `book/246/9246.db` (al-Munqidz, dicek 2026-11-28) | 155.648 | `ed96842363e9452c062b74ded000a7e40ecd56f13a9b88831bb11fd424c22cfe` |
| `book/297/6297.db` (al-Waraqat, dicek 2026-11-28) | 40.960 | `fb39324f5ccdfbe6a97102a7ff8e985cf09d92740c5235d212668255ba3e9b95` |
| `book/173/8173.db` (Rusum Dar al-Khilafah, dicek 2026-11-28) | 360.448 | `25b73e7f119c9b4fae7316fe87b1e9e76e24dc8d49f953b5e27c46126cdba16c` |
| `book/125/6125.db` (al-Muqaddimah al-Hadhramiyyah, dicek 2026-11-28) | 225.280 | `799a724bfaaecf4c1bd3f32b2fd042bf7fa967c2f8d221430e2cc32b439dcaf1` |
| `book/312/7312.db` (at-Ta'rifat, dicek 2026-11-28) | 782.336 | `42fc284c431b3d6267e63345f83959248574f42b1b8c265d49397531bdd553b9` |
| `book/146/6146.db` (Nihayat az-Zain, dicek 2026-11-28) | 2.392.064 | `108a60db1f19f6ba43e173791116e6f2716317c1bbc28c506f5aade395c61b1d` |

| `book/168/28168.db` (Nuzhat al-Majalis, dicek 2026-11-28) | 2.449.408 | `1a412b9a8ce33981b25ab08810bd99dfaa74c02a807fc9ef58e1d02391fcf64b` |

| `book/459/5459.db` (al-Mustashfa, dicek 2026-11-28) | 3.403.776 | `82e1a26c0209b50e18dc5e01cb724d51f6bcfb9b2b03a2a5e20bd81b2b2f904c` |

| `book/614/10614.db` (al-Bayan wa at-Tabyin, dicek 2026-11-28) | 2.334.720 | `88ad0793b2fbfd96cf57ed4686e7efd8611d2e4f2b62f42779d2b7e6886d8261` |

| `book/790/23790.db` ('Uyun al-Akhbar, dicek 2026-11-28) | 2.998.272 | `2b7d0ff0616ba936be1188f6ae3d1b373f9679e963c68c59174c85359f75fe94` |
| `update/master/book.sqlite` | 11.882.496 | `acccdb02d46b80e21eab5da4127bf42b46020f5d09e727c477d1095eb8aa8794` |
| `update/master/author.sqlite` | 8.933.376 | `0397cfc1f0c8d6dc61e13c0688e089d33f97aac6be981e3588368f49295a8a54` |

sha256 `9472.db` juga tercatat di `meta.source_hash` korpus dan di [reports/ihya-9472-validasi.md](reports/ihya-9472-validasi.md).

## Al-Qur'an: Tanzil 1.1 (diunduh 2026-10-17, S12)

Teks ayat (CC BY 3.0, hanya verbatim). Disimpan di `data/raw/tanzil/`; sha256 dipin di `tools/ingest/src/quran/source.ts` (ingest gagal bila berbeda). Format XML dipakai karena basmalah pembuka surah ada di atribut `bismillah` terpisah (format teks menempelkannya ke ayat 1).

| Berkas | Byte | sha256 |
|---|---|---|
| `quran-uthmani.xml` (tampilan) | 1.516.178 | `203f0f1bf3158b1e5be4ab9f8f6870e570aab6d9a626fe6192a70b75d4afe0fd` |
| `quran-simple-clean.xml` (pencocokan kutipan) | 926.476 | `140787b7c399b11d54bfa72c237075916084232efa8a4cddf704cc8a2a74b1fe` |

Cara mengunduh ulang (dari root repo; tanpa opsi tanda waqaf/sajdah/tatweel):

```bash
mkdir -p data/raw/tanzil && cd data/raw/tanzil
curl -fsS -o quran-uthmani.xml 'https://tanzil.net/pub/download/index.php?quranType=uthmani&outType=xml&agree=true'
curl -fsS -o quran-simple-clean.xml 'https://tanzil.net/pub/download/index.php?quranType=simple-clean&outType=xml&agree=true'
shasum -a 256 quran-*.xml
```

## Al-Qur'an: terjemahan dan transliterasi Kemenag (salinan pemilik, S12)

Diekstrak pemilik dari dump database Surau lama (tabel Al-Qur'an saja, tanpa data pengguna) ke folder `surau-quran-kemenag` pada 2026-10-17, lalu disalin ke `data/raw/kemenag/`. Asal data: Qur'an Kemenag (https://quran.kemenag.go.id), diimpor operator lama 2026-06-03. Keputusan pemakaian: ADR-040.

| Berkas | Isi yang dipakai | Byte | sha256 |
|---|---|---|---|
| `kemenag-terjemahan-id.json` | terjemahan 6.236 ayat + catatan kaki (678 ayat) | 1.867.230 | `6569af2c35183be2dec884ef2532bbeabf285959b9b8aa2d0b66a0e319aa6154` |
| `kemenag-transliterasi-latin.json` | transliterasi Latin 6.236 ayat | 971.483 | `bb02c07b9bad6b8fa006c4e10307eb043027b6a890f825b445585c93ad2e018e` |
| `surah.json` | nama Latin, jenis wahyu, jumlah ayat 114 surah (metadata QUL) | 68.590 | `2f527c1cfb93465cd1cdc17af54e136b2a4781c47ed7432754e28b17c04b5eec` |
| `quran-arab.json` | hanya nomor juz per ayat + cek silang penomoran (teks Arab QUL di berkas ini **tidak** dipakai) | 3.290.193 | `80d9cc72bece1381102caab7851f503c726f60e8605bf575bb5cf9e8889ba028` |

Tidak dipakai: pengantar surah QUL (`surah-info-id-QUL-bukan-terbukti-kemenag.json`, bukan dari Kemenag).

## Teks lisensi

| Berkas | Sumber | sha256 |
|---|---|---|
| [LICENSE](LICENSE) (bagian setelah garis) | https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.txt, diunduh 2026-10-16 | `e66c269d4819aaab34b49ef5220c4ddab6756f21bb5180761a4eb8561f2b7bbd` |

## Korpus D1 produksi

Versi korpus yang pernah dipasang di produksi (blue-green, ADR-005, ADR-036). Binding aktif: `CORPUS_DB` top-level di `apps/web/wrangler.jsonc`. DB di tabel ini **tidak pernah dihapus atau dimuat ulang** (`corpus:promote` dan `corpus:load` menolaknya); DB berstatus *rollback* adalah tujuan `pnpm run corpus:promote <versi> --switch-only`. Prosedur: [tools/ingest/README.md](../tools/ingest/README.md#korpus-produksi-blue-green).

| Versi | DB D1 (apac) | ID | Dibuat | sha256 build (`data/build/<versi>.sha256`) | `meta.built_at` | QA | Status |
|---|---|---|---|---|---|---|---|
| `kitab-v10` | `surau-corpus-kitab-v10` | `6a051588-755e-4a66-af82-d50583f5d510` | 2026-11-27 (X31, ADR-151; promote dijalankan pemilik, T-38) | `668be33800c5f33961208812fde5bffc7d402d66863173d38d3aed1283f017ec` | 2026-11-27T07:01:19Z | Bidayah 30/30 ([laporan](reports/bidayat-al-hidayah-12718-qa-surau-corpus-kitab-v10.md)), Tibyan 30/30 ([laporan](reports/at-tibyan-1969-qa-surau-corpus-kitab-v10.md)), Ajurrumiyyah 19/19 ([laporan](reports/al-ajurrumiyyah-11371-qa-surau-corpus-kitab-v10.md)) | **aktif** (skema 10, Gelombang 1: Bidayat al-Hidayah, at-Tibyan, al-Ajurrumiyyah; 1.144 paragraf, 1.129 terjemahan Sonnet 5.5, 380 ringkasan, 40 Intisari Bab; tanpa Ihya, ADR-142) |
| `ihya-v9` | `surau-corpus-ihya-v9` | `faf1049e-7d78-41ff-90f4-73af2060d0ae` | 2026-10-27 (X21, ADR-107 dan ADR-109) | `1f00e8a5904d4ba239ab32df3222ac5ebc6551ca2ba0e7f4ab28c67676fcb924` | 2026-10-27T05:07:23Z | 30/30 ([laporan](reports/ihya-9472-qa-surau-corpus-ihya-v9.md)) | rollback (Ihya; tidak tayang sejak ADR-142, rollback ke sini = membuka Ihya lagi) (skema 9: terjemahan ulang terarah: 16.039 dari 16.106 terjemahan Sonnet 5.5 + `translate-passage@5`; +30 rujukan ayat (ADR-107); ringkasan 40+57 dibuat ulang; memuat Intisari pilot Kitab Ilmu (19) dan 6 audio Dengar, tampil atas persetujuan pemilik 2026-10-27) |
| `ihya-v8` | `surau-corpus-ihya-v8` | `2ccac36f-5e00-46a7-91c4-cc785d004d98` | 2026-10-22 (X04 bagian B, #116) | `fe617897ea86ee310e35a643aee391cc56f1f2cf435bf55fa6e010092246ae73` | 2026-10-21T23:50:57Z | 30/30 ([laporan](reports/ihya-9472-qa-surau-corpus-ihya-v8.md)) | rollback (target pertama) (skema 7: + judul daftar isi Indonesia `toc_title_translation` 313 + `subheading_translation` 209, ADR-077; + 5 terjemahan paragraf `translate-passage@4`; teks, ID, daftar isi, ringkasan, dan indeks Arab sama dengan v7) |
| `ihya-v7` | `surau-corpus-ihya-v7` | `91d6fdba-106b-43a7-9565-ee8e850c5046` | 2026-10-20 (#61) | `f09356c6f4cbec04304f2a971b8aaa7fbf853a878b6b92ac9be3a0bbb49be052` | 2026-10-20T14:44:49Z | 30/30 ([laporan](reports/ihya-9472-qa-surau-corpus-ihya-v7.md)) | rollback (skema 6, norm 2: stem Arab tanpa tabrakan kata fungsi dua huruf, ADR-063; isi teks sama dengan v6) |
| `ihya-v6` | `surau-corpus-ihya-v6` | `537103c6-378e-4880-80d6-53b3504948e8` | 2026-10-17 (X02) | `8835320f0654abf24e6b721f675e6ed48efd4ce297aa45a21ed8bec680dfcad9` | 2026-10-17T10:51:23Z | 30/30 ([laporan](reports/ihya-9472-qa-surau-corpus-ihya-v6.md)) | rollback (skema 6, norm 1; + 27 terjemahan koreksi tinjauan dengan prompt v3, QS 54:55 lintas paragraf, ADR-047) |
| `ihya-v5` | `surau-corpus-ihya-v5` | `fb0f9660-69ce-412f-9e5f-7c2150cbf901` | 2026-10-17 (S14) | `52b2da40da3f325f41adf5c3db3273fa03374b50576b2289d562c0941836e2c9` | 2026-10-17T06:25:29Z | 30/30 ([laporan](reports/ihya-9472-qa-surau-corpus-ihya-v5.md)) | rollback (skema 6; sebelum koreksi terjemahan X02) |
| `ihya-v1` | `surau-corpus-ihya-v1` | `41e3033e-3aa0-456c-9d60-b8967f57e89d` | 2026-10-16 (S10) | `2d2d87d732c37e3f8fdc7beda1209965a28d63f6bd2c1ab3f06069668d3caf68` | 2026-10-16T12:55:55Z | 30/30 ([laporan](reports/ihya-9472-qa-surau-corpus-ihya-v1.md)) | rollback (skema 3: pembaca saja; Cari "sedang disiapkan", tanpa ayat/terjemahan; `--switch-only` diizinkan sejak S14, ADR-044) |

Sebelum `ihya-v1`, produksi menunjuk korpus staging dengan pembaca tertutup (ADR-034), jadi `ihya-v1` belum punya target rollback: bila bermasalah, pakai **tutup darurat** (`READER_ENABLED = "0"` lewat PR). Korpus staging tidak pernah menjadi produksi karena isinya dimuat ulang setiap sesi (S11: FTS; S12: `ihya-v3` dengan tabel ayat, skema 5, sha256 build `83d6d0afdd0de139de0153671221a558142fbdef8fa982c86dacb9cda18627b9`). S13 membangun `ihya-v4` (skema 5, + `translation` 16.086 dan `summary` 626 dari hasil batch LLM di `data/build/llm/`, + rujukan ayat mode S13, ADR-042/043) dan memuatnya ke D1 lokal saja. S14 membangun `ihya-v5` (skema 6, + indeks Indonesia `translation_fts`/`summary_fts`, ADR-044), memuatnya ke lokal dan staging, lalu mempromosikannya ke produksi atas izin pemilik (2026-10-17). X02 membangun `ihya-v6` (koreksi 27 terjemahan + pencocok ayat lintas paragraf, ADR-047) dan mempromosikannya atas izin pemilik (2026-10-17). Issue #61 membangun `ihya-v7` (NORM_VERSION 2, indeks FTS Arab dibangun ulang; teks, ID, dan terjemahan sama dengan v6, ADR-063) dan mempromosikannya atas izin pemilik (2026-10-20). X04 bagian B membangun `ihya-v8` (skema 7, judul daftar isi Indonesia, ADR-077) dan mempromosikannya atas izin pemilik (2026-10-22; muatan pertama terputus InternalError Cloudflare, diulang dengan `--reload` ke DB baru yang belum pernah melayani produksi). Membangun ulang `ihya-v4`/`ihya-v5` butuh `data/build/llm/` (hanya di Mac pemilik; jangan dihapus).
