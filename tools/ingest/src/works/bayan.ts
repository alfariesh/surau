// Konfigurasi ingest al-Bayan wa at-Tabyin, al-Jahiz (Shamela 10614; Gelombang 2, ADR-152).
// Teks Arab (judul, nama penulis, penerbit) TIDAK ditulis di sini: semuanya disalin dari Shamela.
// Slug `al-bayan-wa-at-tabyin` baru, beku saat tayang. Status ledger `staging`: belum ikut korpus
// bawaan (`CORPUS.works`) sampai terjemahan dan Intisari Bab selesai.
import { SUMMARY_NOTES, TRANSLATE_NOTES } from "@surau/llm";

import type { WorkConfig } from "./config.ts";

export const BAYAN: WorkConfig = {
  shamelaBook: 10614,
  // Edisi digital ini tanpa teks catatan kaki (diperiksa 2026-11-28: tidak ada garis pemisah
  // catatan di 863 halaman). Penanda «١» di badan adalah sisa catatan penyunting Dar al-Hilal yang
  // tidak didigitalkan; tetap di `text_raw` sebagai teks biasa tanpa tautan (pola Rusum).
  footnotes: "none",
  // Tiga label jilid Shamela (title 1, 103, 160) menaungi semua bab; bab dinaikkan ke tingkat
  // teratas (pola at-Ta'rifat, ADR-152).
  patch: "data/patches/al-bayan-wa-at-tabyin-10614.yaml",
  // Label jilid dan mukadimah umum penyunting modern (title 2, page.id 1–21): tidak dimuat (ADR-150).
  editorText: "data/patches/al-bayan-wa-at-tabyin-10614-pentahqiq.yaml",
  ids: "data/ids/al-bayan-wa-at-tabyin-10614.json",
  reportPrefix: "data/reports/al-bayan-wa-at-tabyin-10614",
  llm: {
    dir: "al-bayan-wa-at-tabyin",
    intisari: "al-bayan-wa-at-tabyin/intisari",
    model: "sonnet",
    // Identitas kitab: prompt dasar menyebut Ihya' (ADR-152 tambahan).
    translateNote: TRANSLATE_NOTES.bayan,
    // Identitas kitab untuk ringkasan (ADR-152 tambahan).
    summaryNote: SUMMARY_NOTES.bayan,
  },
  expect: {
    // Angka sumber Shamela (sebelum bagian penyunting dibuang, ADR-150).
    pages: 863,
    // Tiga jilid (kolom `part` Shamela 1–3); halaman cetak per jilid unik.
    volumes: [314, 241, 308],
    titles: 198,
    // 842 = semua halaman yang dimuat. 21 halaman sisanya (page.id 1–21, halaman cetak 5–25 jilid 1)
    // adalah mukadimah umum penyunting yang tidak dimuat (ADR-150) dan memang tidak ada di berkas
    // OpenITI (0 token pembanding); semua 842 halaman teks al-Jahiz ≥ 0,95 (ADR-152 tambahan).
    matanMinPages: 842,
    // Batch terjemahan + ringkasan Sonnet belum selesai: gerbang cakupan belum diwajibkan.
    llmCoverage: 0,
  },
  // Halaman cetak 27 jilid 1 (awal teks al-Jahiz, bab cacat bayan); kata pencarian buatan kode.
  smoke: { juz: 1, page: 27, search: "البلاغة", footnotes: false },
  // Pengarang baru: baris `author` id 10 (isinya dari Shamela author 787).
  author: { id: 10, nameId: "al-Jahiz", wikidataId: null },
  work: {
    id: 13,
    slug: "al-bayan-wa-at-tabyin",
    openitiUri: "0255Jahiz.BayanWaTabyin",
    titleId: "al-Bayan wa at-Tabyin",
    attributionStatus: "authentic",
    period: "abad ke-3 H",
  },
  edition: {
    id: 13,
    slug: "dar-wa-maktabat-al-hilal",
    license: "CC BY-NC-SA 4.0",
    attribution:
      "Teks: OpenITI 2025.1.9 (CC BY-NC-SA 4.0), versi Shamela0010614; digitalisasi asal: al-Maktaba al-Shamela; edisi: Dar wa Maktabat al-Hilal, Beirut, 1423 H, 3 jilid; mukadimah umum penyunting tidak disertakan",
  },
  openiti: {
    release: "2025.1.9",
    repo: "OpenITI/0275AH",
    commit: "44e1c36738a2bf5c14dafa232a6ae1891e6171cd",
    matan: {
      file: "0255Jahiz.BayanWaTabyin.Shamela0010614-ara1.completed",
      sha256: "c0dcb20c30a09648f5ec82ef923d0ba4eff2c53976684e1ad3c14306183e4ea2",
    },
  },
};
