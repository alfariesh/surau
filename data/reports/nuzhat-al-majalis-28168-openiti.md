# Laporan verify-openiti: Nuzhat al-Majalis (Shamela 28168)

> Dibuat otomatis oleh `pnpm ingest:verify` / `pnpm ingest korpus` (`tools/ingest`, S07, ADR-018). Jangan disunting tangan.
> Tanpa teks kitab: hanya angka dan rujukan juz/halaman cetak.

- OpenITI rilis 2025.1.9, repo `OpenITI/0900AH` commit `85f43c6114694bf3631d31b24263aba13a150a3a`.
- Matan: `0894CabdRahmanSaffuri.NuzhatMajalis.Shamela0028168-ara1` (sha256 `9a883aacdb6676173598c87ca644acbfe4ff3c05c0d287058f149d023f0975c7`, cocok).
- Takhrij: tidak ada versi pembanding; catatan kaki tidak dinilai.
- Pembanding: teks badan halaman Shamela (sebelum takhrij `//` dipisah) vs teks halaman OpenITI yang sama (penanda `PageVxxPyyy` di akhir halaman), keduanya `normalizeArabic` (NORM_VERSION 2). Kemiripan = 2·LCS token / (jumlah token kedua sisi).

## Gerbang matan

**LOLOS**: 427 dari 427 halaman ≥0,95 (gerbang ≥427).

- Sebaran kemiripan: min 1,000 · p1 1,000 · median 1,000.
- Halaman di bawah ambang: –.
- Halaman Shamela tanpa pasangan di OpenITI: 0.
