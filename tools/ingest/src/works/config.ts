// Bentuk konfigurasi ingest per kitab dan per korpus (X31a, ADR-137). Teks Arab (judul, nama
// penulis, penerbit) TIDAK ditulis di konfigurasi: semuanya disalin dari Shamela.
import type { AttributionStatus } from "@surau/db";
import type { SummaryWorkNote, TranslateWorkNote } from "@surau/llm";

/** Berkas sumber yang dipin sha256-nya (data/SOURCES.md). */
export interface PinnedFile {
  file: string;
  sha256: string;
}

/**
 * Kelas catatan kaki kitab (ADR-138; sama dengan kolom `catatan_kaki` ledger, dicek tes ledger).
 * `classical` = dimuat dan tampil (takhrij al-'Iraqi di Ihya); `modern_editor` = catatan penyunting
 * modern TIDAK dimuat dan penandanya tidak ditautkan; `none` = sumber tanpa catatan kaki (gerbang
 * ingest gagal bila ternyata ada). Kelas `unknown` tidak bisa dibangun (ditahan sampai ditetapkan).
 */
export type FootnoteClass = "classical" | "modern_editor" | "none";

export interface WorkConfig {
  shamelaBook: number;
  footnotes: FootnoteClass;
  /**
   * Halaman Shamela BERURUTAN dengan nomor cetak sama digabung menjadi satu halaman Surau (ADR-139;
   * al-Ajurrumiyyah). Tanpa entri = setiap halaman Shamela satu halaman Surau, dan nomor ganda
   * menggagalkan gerbang "(juz, halaman) unik".
   */
  mergeSamePrintPage?: boolean;
  /**
   * Nomor cetak untuk halaman Shamela yang kolom `page`-nya kosong (ADR-152, Nuzhat al-Majalis:
   * halaman terakhir). Tanpa entri = halaman tanpa nomor menggagalkan ingest.
   */
  pageNoFill?: { pageId: number; juz: number; page: number }[];
  /** Patch daftar isi (path relatif ke root repo); tanpa berkas = tanpa patch. */
  patch?: string;
  /** Daftar kurasi subjudul pembaca (X04, ADR-074): sumber subjudul untuk judul daftar isi Indonesia. */
  subheadings?: string;
  /**
   * Teks badan karya penyunting modern yang tidak dimuat (ADR-150): berkas YAML berisi judul, kunci
   * paragraf, dan halaman yang dibuang beserta `paragraf_id`-nya. Tanpa berkas = semua badan dimuat.
   */
  editorText?: string;
  /** Patch ayat terverifikasi (X29, ADR-133); tanpa berkas = tanpa patch. */
  ayahPatch?: string;
  ids: string;
  reportPrefix: string;
  /**
   * Hasil batch LLM kitab ini, relatif ke folder hasil LLM (`data/build/llm`). Tanpa entri = kitab
   * dibangun tanpa terjemahan/ringkasan/Intisari (gerbang `llmCoverage` harus 0).
   */
  llm?: {
    /** Folder `translation.jsonl` dan kawan-kawan; `.` = akar folder hasil LLM (Ihya). */
    dir: string;
    /** Folder hasil Intisari (X15b); per kitab sejak ADR-137 (pemicu ADR-136 butir 4). */
    intisari: string;
    /**
     * Model terjemahan dan ringkasan untuk unit yang belum pernah disentuh (bawaan Haiku, S13).
     * `sonnet` untuk kitab Gelombang 1 atas keputusan pemilik (X31b; mutu Sonnet di X21, ADR-109).
     */
    model?: "haiku" | "sonnet";
    /**
     * Petunjuk terjemahan khusus kitab ini (ADR-149), ditambahkan di ujung prompt sistem
     * (`translatePromptFor`); versi prompt yang dicatat menjadi `<prompt>+<petunjuk>`. Tanpa entri
     * = prompt bawaan apa adanya. Dipakai `pnpm llm` lewat `buildWork(rows, { translateNote })`.
     */
    translateNote?: TranslateWorkNote;
    /**
     * Petunjuk identitas kitab untuk prompt ringkasan (ADR-152 tambahan): prompt dasar menyebut
     * Ihya' dan al-Ghazali. Dengan petunjuk, ringkasan lama tanpa petunjuk dibuat ulang.
     */
    summaryNote?: SummaryWorkNote;
  };
  /** Metadata audio Intisari (ditulis `pnpm audio manifest`); tanpa entri = tanpa audio. */
  audioManifest?: string;
  expect: {
    pages: number;
    /** Jumlah halaman per juz, urut juz 1..n. Kitab satu jilid: satu angka (ADR-029). */
    volumes: number[];
    titles: number;
    /**
     * Struktur khas Ihya: `title.id` rub' (node akar yang wajib punya `kitabPerRub` anak). Kitab
     * lain tanpa entri = gerbang ini tidak berlaku.
     */
    rub?: number[];
    kitabPerRub?: number;
    /** Gerbang verify-openiti: halaman minimal dengan kemiripan matan ≥ ambang. */
    matanMinPages: number;
    /**
     * Cakupan minimal terjemahan dan ringkasan AI yang dimuat (S13; 0 = tidak diwajibkan). Gagal
     * bila hasil batch di data/build/llm kurang dari ini (mis. file hilang atau sebagian usang).
     */
    llmCoverage: number;
    /**
     * Intisari minimal yang termuat (ADR-137): mencegah regresi senyap seperti di ADR-136, ketika
     * build biasa keluar dengan Intisari 0 tanpa gagal. Tanpa entri = 0.
     */
    minDigests?: number;
  };
  /**
   * Contoh baku smoke query D1 (X31a langkah 8a): satu halaman cetak yang wajib berisi paragraf
   * badan, dan satu kata Arab (kueri pencarian buatan kode, bukan kutipan) yang wajib mengenai
   * paragraf kitab ini. `footnotes` = halaman itu wajib punya catatan kaki dengan penanda tertaut;
   * hanya untuk kitab berkelas catatan kaki `classical` di ledger (ADR-138; dicek tes ledger).
   */
  smoke: { juz: number; page: number; search: string; footnotes: boolean };
  author: { id: number; nameId: string; wikidataId: string | null };
  work: {
    id: number;
    slug: string;
    openitiUri: string;
    titleId: string;
    attributionStatus: AttributionStatus;
    period: string;
  };
  edition: { id: number; slug: string; license: string; attribution: string };
  /**
   * Pindaian edisi cetak, HANYA ditautkan (ADR-018; dipakai daftar QA manusia S10). Halaman cetak
   * `p` jilid `j` = `${details}/${volumes[j-1].file}/page/n${p + volumes[j-1].leafOffset}/mode/1up`.
   */
  scan?: { details: string; volumes: { file: string; leafOffset: number }[] };
  openiti: {
    release: string;
    /** Repo GitHub OpenITI per abad wafat (mis. `OpenITI/0700AH`); sama dengan ledger. */
    repo: string;
    commit: string;
    /** Versi pembanding matan (dasar lisensi). */
    matan: PinnedFile;
    /** Versi pembanding takhrij (hanya Ihya: JK). Tanpa entri = catatan kaki tidak dibandingkan. */
    takhrij?: PinnedFile;
    /**
     * Penanda halaman `PageV00P000` di berkas matan diisi dari urutannya (`fillZeroPageMarkers`,
     * ADR-152). Hanya untuk berkas yang konversinya kehilangan nomor halaman (al-Waraqat).
     */
    fillZeroPageMarkers?: boolean;
  };
}

/** Satu build korpus D1: beberapa kitab dalam satu basis data (X31a, ADR-137). */
export interface CorpusConfig {
  /** `meta.corpus_version` dan nama DB produksi `surau-corpus-<version>` (pola promote). */
  version: string;
  /** Nama file .sqlite di data/build. */
  output: string;
  works: readonly WorkConfig[];
}
