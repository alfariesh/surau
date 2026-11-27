# Laporan verify-openiti: al-Bayan wa at-Tabyin (Shamela 10614)

> Dibuat otomatis oleh `pnpm ingest:verify` / `pnpm ingest korpus` (`tools/ingest`, S07, ADR-018). Jangan disunting tangan.
> Tanpa teks kitab: hanya angka dan rujukan juz/halaman cetak.

- OpenITI rilis 2025.1.9, repo `OpenITI/0275AH` commit `44e1c36738a2bf5c14dafa232a6ae1891e6171cd`.
- Matan: `0255Jahiz.BayanWaTabyin.Shamela0010614-ara1.completed` (sha256 `c0dcb20c30a09648f5ec82ef923d0ba4eff2c53976684e1ad3c14306183e4ea2`, cocok).
- Takhrij: tidak ada versi pembanding; catatan kaki tidak dinilai.
- Pembanding: teks badan halaman Shamela (sebelum takhrij `//` dipisah) vs teks halaman OpenITI yang sama (penanda `PageVxxPyyy` di akhir halaman), keduanya `normalizeArabic` (NORM_VERSION 2). Kemiripan = 2·LCS token / (jumlah token kedua sisi).

## Gerbang matan

**GAGAL**: 842 dari 863 halaman ≥0,95 (gerbang ≥842).

- Sebaran kemiripan: min 0,000 · p1 0,000 · median 1,000.
- Halaman di bawah ambang: j1 h5 (0,000; 156 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h6 (0,000; 260 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h7 (0,000; 250 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h8 (0,000; 258 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h9 (0,000; 239 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h10 (0,000; 230 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h11 (0,000; 231 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h12 (0,000; 206 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h13 (0,000; 270 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h14 (0,000; 248 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h15 (0,000; 234 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h16 (0,000; 209 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h17 (0,000; 249 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h18 (0,000; 237 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h19 (0,000; 250 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h20 (0,000; 247 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h21 (0,000; 236 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h22 (0,000; 246 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h23 (0,000; 264 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h24 (0,000; 229 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI), j1 h25 (0,000; 67 token Shamela, 0 token OpenITI; 0% token Shamela termuat berurutan di OpenITI).
- Halaman Shamela tanpa pasangan di OpenITI: 21.
