# Laporan verify-openiti: Nihayat az-Zain fi Irsyad al-Mubtadi'in (Shamela 6146)

> Dibuat otomatis oleh `pnpm ingest:verify` / `pnpm ingest korpus` (`tools/ingest`, S07, ADR-018). Jangan disunting tangan.
> Tanpa teks kitab: hanya angka dan rujukan juz/halaman cetak.

- OpenITI rilis 2025.1.9, repo `OpenITI/1325AH` commit `27121bbd8fd95b1c755758d0a5b2eecd418d8ba2`.
- Matan: `1316IbnCumarBantaniJawi.NihayatZayn.Shamela0006146-ara1` (sha256 `1d894ca61872bfc9d6d6f97b4138fbd70dfb74b0dc23d16d9dffe2a7557c77b9`, cocok).
- Takhrij: tidak ada versi pembanding; catatan kaki tidak dinilai.
- Pembanding: teks badan halaman Shamela (sebelum takhrij `//` dipisah) vs teks halaman OpenITI yang sama (penanda `PageVxxPyyy` di akhir halaman), keduanya `normalizeArabic` (NORM_VERSION 2). Kemiripan = 2·LCS token / (jumlah token kedua sisi).

## Gerbang matan

**LOLOS**: 400 dari 400 halaman ≥0,95 (gerbang ≥400).

- Sebaran kemiripan: min 1,000 · p1 1,000 · median 1,000.
- Halaman di bawah ambang: –.
- Halaman Shamela tanpa pasangan di OpenITI: 0.
