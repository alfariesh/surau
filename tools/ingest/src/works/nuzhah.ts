// Konfigurasi ingest Nuzhat al-Majalis wa Muntakhab an-Nafa'is, 'Abd ar-Rahman ash-Shafuri (Shamela
// 28168; Gelombang 2, ADR-152). Teks Arab (judul, nama penulis, penerbit) TIDAK ditulis di sini:
// semuanya disalin dari Shamela. Slug `nuzhat-al-majalis` sama dengan daftar "Segera hadir"
// (ADR-115), beku saat tayang.
import { SUMMARY_NOTES, TRANSLATE_NOTES } from "@surau/llm";

import type { WorkConfig } from "./config.ts";

export const NUZHAH: WorkConfig = {
  shamelaBook: 28168,
  // Cetakan 1283 H tanpa tahqiq: tidak ada garis pemisah catatan kaki maupun penanda (١) di 427
  // halaman (diperiksa 2026-11-28), dan tidak ada mukadimah atau daftar isi penerbit di badan.
  footnotes: "none",
  // Halaman Shamela terakhir (page.id 427, juz 2) tanpa nomor cetak; OpenITI juga menandainya
  // PageV00P000. Diberi nomor berikutnya (214); isinya lebih panjang dari satu halaman cetak
  // (±4 halaman) sehingga sitasinya menunjuk awal bagian akhir kitab (ADR-152 tambahan).
  pageNoFill: [{ pageId: 427, juz: 2, page: 214 }],
  // Judul bab yang dipecah Shamela menjadi beberapa baris digabung di bawah baris pertama; satu
  // potongan kalimat badan yang ditandai judul diturunkan (ADR-152 tambahan).
  patch: "data/patches/nuzhat-al-majalis-28168.yaml",
  ids: "data/ids/nuzhat-al-majalis-28168.json",
  reportPrefix: "data/reports/nuzhat-al-majalis-28168",
  llm: {
    dir: "nuzhat-al-majalis",
    intisari: "nuzhat-al-majalis/intisari",
    model: "sonnet",
    // Identitas kitab: prompt dasar menyebut Ihya' (ADR-152 tambahan).
    translateNote: TRANSLATE_NOTES.nuzhah,
    // Identitas kitab untuk ringkasan (ADR-152 tambahan).
    summaryNote: SUMMARY_NOTES.nuzhah,
  },
  expect: {
    pages: 427,
    // Dua jilid: juz 1 halaman cetak 2–215 (214), juz 2 halaman 2–214 (213, termasuk halaman akhir
    // yang dinomori `pageNoFill`).
    volumes: [214, 213],
    titles: 98,
    matanMinPages: 427,
    llmCoverage: 0,
  },
  // Halaman cetak 30 juz 1 (fasl keutamaan basmalah, 3 paragraf badan); kata pencarian mengenai 17
  // paragraf badan kitab ini.
  smoke: { juz: 1, page: 30, search: "البسملة", footnotes: false },
  // Pengarang baru: baris `author` id 9 (isinya dari Shamela author 812).
  author: { id: 9, nameId: "ash-Shafuri", wikidataId: null },
  work: {
    id: 11,
    slug: "nuzhat-al-majalis",
    openitiUri: "0894CabdRahmanSaffuri.NuzhatMajalis",
    titleId: "Nuzhat al-Majalis",
    attributionStatus: "authentic",
    period: "abad ke-9 H",
  },
  edition: {
    id: 11,
    slug: "al-mathbaah-al-kastaliyyah",
    license: "CC BY-NC-SA 4.0",
    attribution:
      "Teks: OpenITI 2025.1.9 (CC BY-NC-SA 4.0), versi Shamela0028168; digitalisasi asal: al-Maktaba al-Shamela; edisi: al-Mathba'ah al-Kastaliyyah, Mesir, 1283 H, 2 jilid",
  },
  openiti: {
    release: "2025.1.9",
    repo: "OpenITI/0900AH",
    commit: "85f43c6114694bf3631d31b24263aba13a150a3a",
    matan: {
      file: "0894CabdRahmanSaffuri.NuzhatMajalis.Shamela0028168-ara1",
      sha256: "9a883aacdb6676173598c87ca644acbfe4ff3c05c0d287058f149d023f0975c7",
    },
    // Penanda pertama (sebelum teks, kosong) dan terakhir (halaman akhir tanpa nomor) PageV00P000;
    // diisi dari urutannya → V01P001 (kosong, tanpa pasangan) dan V02P214 (ADR-152).
    fillZeroPageMarkers: true,
  },
};
