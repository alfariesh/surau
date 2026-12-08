// Konfigurasi ingest 'Uyun al-Akhbar, Ibnu Qutaibah ad-Dinawari (Shamela 23790; Gelombang 2,
// ADR-152). Teks Arab (judul, nama penulis, penerbit) TIDAK ditulis di sini: semuanya disalin dari
// Shamela. Slug `uyun-al-akhbar` baru, beku saat tayang.
import { SUMMARY_NOTES, TRANSLATE_NOTES } from "@surau/llm";

import type { WorkConfig } from "./config.ts";

export const UYUN: WorkConfig = {
  shamelaBook: 23790,
  // Edisi ini tanpa teks catatan kaki (diperiksa 2026-11-28: tidak ada garis pemisah catatan).
  // Penanda «١» di badan adalah sisa catatan penyunting cetakan yang tidak didigitalkan; tetap di
  // `text_raw` sebagai teks biasa (pola Rusum).
  footnotes: "none",
  // Empat label jilid Shamela menaungi sepuluh "kitab"; mukadimah penulis dan kesepuluh kitab
  // dinaikkan ke tingkat teratas (pola at-Ta'rifat).
  patch: "data/patches/uyun-al-akhbar-23790.yaml",
  // Label jilid dan mukadimah penyunting (Dr. Yusuf 'Ali Thawil, 1985): tidak dimuat (ADR-150).
  editorText: "data/patches/uyun-al-akhbar-23790-pentahqiq.yaml",
  ids: "data/ids/uyun-al-akhbar-23790.json",
  reportPrefix: "data/reports/uyun-al-akhbar-23790",
  llm: {
    dir: "uyun-al-akhbar",
    intisari: "uyun-al-akhbar/intisari",
    model: "sonnet",
    // Identitas kitab: prompt dasar menyebut Ihya' (ADR-152 tambahan).
    translateNote: TRANSLATE_NOTES.uyun,
    // Identitas kitab untuk ringkasan (ADR-152 tambahan).
    summaryNote: SUMMARY_NOTES.uyun,
  },
  expect: {
    // Angka sumber Shamela (halaman 1–35 dan judul 1, 2, 77, 210, 273 dibuang, ADR-150).
    pages: 1325,
    // Empat jilid; halaman cetak 3–468, 3–405, 3–322, 3–143.
    volumes: [461, 403, 320, 141],
    titles: 308,
    matanMinPages: 1290,
    // Batch terjemahan dan ringkasan belum ada (status staging).
    llmCoverage: 0,
  },
  // Halaman cetak 53 jilid 1 (awal Kitab as-Sultan); kata pencarian mengenai paragraf badan.
  smoke: { juz: 1, page: 53, search: "السلطان", footnotes: false },
  // Pengarang baru: baris `author` id 11.
  author: { id: 11, nameId: "Ibnu Qutaibah ad-Dinawari", wikidataId: null },
  work: {
    id: 14,
    slug: "uyun-al-akhbar",
    openitiUri: "0276IbnQutaybaDinawari.CuyunAkhbar",
    titleId: "'Uyun al-Akhbar",
    attributionStatus: "authentic",
    period: "abad ke-3 H",
  },
  edition: {
    id: 14,
    slug: "dar-al-kutub-al-ilmiyyah",
    license: "CC BY-NC-SA 4.0",
    attribution:
      "Teks: OpenITI (CC BY-NC-SA 4.0), versi Shamela0023790; digitalisasi asal: al-Maktaba al-Shamela; edisi: Dar al-Kutub al-'Ilmiyyah, Beirut, 1418 H, 4 jilid; mukadimah penyunting tidak disertakan",
  },
  openiti: {
    release: "master 01a1544",
    repo: "OpenITI/0300AH",
    commit: "01a1544130e0236850ef2698923ad01575c5bd7c",
    matan: {
      file: "0276IbnQutaybaDinawari.CuyunAkhbar.Shamela0023790-ara1.completed",
      sha256: "63feaf90aae159bae10e1e371cb1233933f88525599b8fc5af5a11391738bee5",
    },
  },
};
