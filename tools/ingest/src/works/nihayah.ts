// Konfigurasi ingest Nihayat az-Zain fi Irsyad al-Mubtadi'in, Syaikh Nawawi al-Bantani al-Jawi
// (Shamela 6146; Gelombang 2, ADR-152). Teks Arab (judul, nama penulis, penerbit) TIDAK ditulis di
// sini: semuanya disalin dari Shamela. Slug `nihayat-az-zain` sama dengan daftar "Segera hadir"
// (ADR-115), beku saat tayang.
import { SUMMARY_NOTES, TRANSLATE_NOTES } from "@surau/llm";

import type { WorkConfig } from "./config.ts";

export const NIHAYAH: WorkConfig = {
  shamelaBook: 6146,
  // Edisi ini tanpa catatan kaki (diperiksa 2026-11-28: tidak ada garis pemisah catatan). Kitab ini
  // syarah Qurrat al-'Ain: lafaz matan ditandai kurung biasa di dalam paragraf syarah, tidak dipisah
  // (ADR-152, tambahan Nihayat az-Zain). Tidak ada teks badan penyunting modern.
  footnotes: "none",
  ids: "data/ids/nihayat-az-zain-6146.json",
  reportPrefix: "data/reports/nihayat-az-zain-6146",
  // Folder kerja LLM per kitab (ADR-137 butir 8); Sonnet seperti Gelombang 1.
  llm: {
    dir: "nihayat-az-zain",
    intisari: "nihayat-az-zain/intisari",
    model: "sonnet",
    // Identitas kitab: prompt dasar menyebut Ihya' (ADR-152 tambahan).
    translateNote: TRANSLATE_NOTES.nihayah,
    // Identitas kitab untuk ringkasan (ADR-152 tambahan).
    summaryNote: SUMMARY_NOTES.nihayah,
  },
  expect: {
    pages: 400,
    // Satu jilid (kolom `part` Shamela kosong → juz 1, ADR-029); halaman cetak 3–402, unik
    // ("ترقيم الكتاب موافق للمطبوع" di bibliografi Shamela).
    volumes: [400],
    titles: 71,
    matanMinPages: 400,
    llmCoverage: 0,
  },
  // Halaman cetak 100 (bab shalat nafl, 13 paragraf badan); kata pencarian mengenai paragraf badan
  // kitab ini (22 paragraf).
  smoke: { juz: 1, page: 100, search: "الوتر", footnotes: false },
  // Pengarang baru: baris `author` id 8 (isinya dari Shamela author 1326).
  author: { id: 8, nameId: "Nawawi al-Bantani", wikidataId: null },
  work: {
    id: 10,
    slug: "nihayat-az-zain",
    openitiUri: "1316IbnCumarBantaniJawi.NihayatZayn",
    titleId: "Nihayat az-Zain fi Irsyad al-Mubtadi'in",
    attributionStatus: "authentic",
    period: "abad ke-14 H",
  },
  edition: {
    id: 10,
    slug: "dar-al-fikr",
    license: "CC BY-NC-SA 4.0",
    attribution:
      "Teks: OpenITI 2025.1.9 (CC BY-NC-SA 4.0), versi Shamela0006146; digitalisasi asal: al-Maktaba al-Shamela; edisi: Dar al-Fikr, Beirut, cetakan pertama",
  },
  openiti: {
    release: "2025.1.9",
    repo: "OpenITI/1325AH",
    commit: "27121bbd8fd95b1c755758d0a5b2eecd418d8ba2",
    // 3 dari 401 penanda halaman berkas ini PageV00P000 (sebelum halaman cetak 3, dan di tempat
    // halaman 92 dan 301); diisi dari urutannya (ADR-152 butir 3).
    fillZeroPageMarkers: true,
    matan: {
      file: "1316IbnCumarBantaniJawi.NihayatZayn.Shamela0006146-ara1",
      sha256: "1d894ca61872bfc9d6d6f97b4138fbd70dfb74b0dc23d16d9dffe2a7557c77b9",
    },
  },
};
