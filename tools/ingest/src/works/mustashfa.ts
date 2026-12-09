// Konfigurasi ingest al-Mustashfa min 'Ilm al-Ushul, al-Ghazali (Shamela 5459; Gelombang 2, ADR-152).
// Teks Arab (judul, nama penulis, penerbit) TIDAK ditulis di sini: semuanya disalin dari Shamela.
// Slug `al-mustashfa` baru (beku saat tayang, ADR-029).
import { SUMMARY_NOTES, TRANSLATE_NOTES } from "@surau/llm";

import type { WorkConfig } from "./config.ts";

export const MUSTASHFA: WorkConfig = {
  shamelaBook: 5459,
  // Edisi digital ini tanpa catatan kaki dan tanpa mukadimah/indeks pentahqiq (diperiksa
  // 2026-11-28: tidak ada garis pemisah catatan di 381 halaman; page.id 1 = khutbah penulis,
  // halaman terakhir = penutup penulis).
  footnotes: "none",
  ids: "data/ids/al-mustashfa-5459.json",
  // Kutipan ayat bertanda kurung kurawal yang terlewat pencocok: 34 entri di 27 paragraf, dicek kode
  // terhadap mushaf dan sitasi [surah: ayat] cetakan. Hanya untuk terjemahan per paragraf (ADR-154).
  ayahPatch: "data/patches/al-mustashfa-5459-ayat.yaml",
  reportPrefix: "data/reports/al-mustashfa-5459",
  // Folder kerja LLM per kitab (ADR-137 butir 8); Sonnet seperti Gelombang 1.
  llm: {
    dir: "al-mustashfa",
    intisari: "al-mustashfa/intisari",
    model: "sonnet",
    // Prompt dasar menyebut Ihya': petunjuk ini menetapkan al-Mustashfa (ADR-152 tambahan).
    translateNote: TRANSLATE_NOTES.mustashfa,
    summaryNote: SUMMARY_NOTES.mustashfa,
  },
  expect: {
    pages: 381,
    // Satu jilid (kolom `part` Shamela kosong → juz 1, ADR-029); halaman cetak 3–383, unik.
    volumes: [381],
    titles: 294,
    matanMinPages: 381,
    // Batch terjemahan + ringkasan belum selesai; dinaikkan ke 0,99 sesudahnya.
    llmCoverage: 0,
  },
  // Halaman cetak 180 (awal quthb ketiga); kata pencarian mengenai paragraf badan kitab ini.
  smoke: { juz: 1, page: 180, search: "الاستصحاب", footnotes: false },
  // Pengarang sama dengan Ihya, Bidayah, dan al-Munqidz: baris `author` id 1 dipakai bersama.
  author: { id: 1, nameId: "Abu Hamid al-Ghazali", wikidataId: null },
  work: {
    id: 12,
    slug: "al-mustashfa",
    openitiUri: "0505Ghazali.Mustasfa",
    titleId: "al-Mustashfa min 'Ilm al-Ushul",
    attributionStatus: "authentic",
    period: "abad ke-5 H",
  },
  edition: {
    id: 12,
    slug: "dar-al-kutub-al-ilmiyyah",
    license: "CC BY-NC-SA 4.0",
    attribution:
      "Teks: OpenITI 2025.1.9 (CC BY-NC-SA 4.0), versi Shamela0005459; digitalisasi asal: al-Maktaba al-Shamela; edisi: Dar al-Kutub al-'Ilmiyyah, cetakan pertama 1413 H / 1993 M, tahqiq Muhammad 'Abd as-Salam 'Abd asy-Syafi",
  },
  openiti: {
    release: "2025.1.9",
    repo: "OpenITI/0525AH",
    commit: "6290621b58e063ed1aa47ffd0a6fc1630191e7cb",
    matan: {
      file: "0505Ghazali.Mustasfa.Shamela0005459-ara1",
      sha256: "59cda7d5424b26ab73aa2d7d8130d1fbe28fc465ab6075d759dc782ebe1697ac",
    },
  },
};
