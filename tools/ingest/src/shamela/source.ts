// Membaca satu kitab Shamela (ekspor desktop Shamela 4) secara hanya-baca:
// book/{id % 1000}/{id}.db (tabel page, title) + update/master/{book,author}.sqlite (metadata).
// Struktur dan jebakannya: docs/03-sumber-data.md. Baris divalidasi Zod di batas sistem ini.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { openReadOnly } from "../sqlite.ts";

// page.part dan page.page bertipe TEXT di Shamela: dicek berupa angka, lalu di-cast.
const digits = z.string().regex(/^\d+$/, "harus berupa angka");

const pageRow = z.object({
  id: z.number().int().positive(),
  // Kitab satu jilid di Shamela mengosongkan `part` (NULL atau ""): dibaca sebagai juz 1 (ADR-029).
  // Gerbang "Halaman per juz" di ingest tetap menangkap kitab berjilid yang `part`-nya hilang.
  part: z.union([digits, z.literal(""), z.null()]),
  // Halaman tanpa nomor cetak (NULL) hanya boleh bila nomornya ditetapkan konfigurasi
  // (`pageNoFill`, ADR-152 Nuzhat al-Majalis); selain itu galat.
  page: z.union([digits, z.null()]),
  content: z.string().nullable(),
});

const titleRow = z.object({
  id: z.number().int().positive(),
  content: z.string(),
  page: digits,
  parent: digits,
});

const bookRow = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  author: digits,
  bibliography: z.string().nullable(),
});

const authorRow = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  death_number: z.string().nullable(),
});

export interface ShamelaPage {
  id: number;
  juz: number;
  pageNo: number;
  content: string;
}

export interface ShamelaTitle {
  id: number;
  content: string;
  /** `page.id` (BUKAN halaman cetak). */
  page: number;
  /** `title.id` induk, 0 = akar. */
  parent: number;
}

export interface ShamelaBook {
  id: number;
  name: string;
  authorId: number;
  bibliography: string;
}

export interface ShamelaAuthor {
  id: number;
  name: string;
  deathHijri: number | null;
}

export interface ShamelaSource {
  book: ShamelaBook;
  author: ShamelaAuthor;
  pages: ShamelaPage[];
  titles: ShamelaTitle[];
  /** sha256 file `{id}.db` (heksadesimal). */
  sha256: string;
}

/** Lokasi file kitab: `book/{id % 1000, 3 digit}/{id}.db`. */
export function bookDbPath(root: string, bookId: number): string {
  return join(root, "book", String(bookId % 1000).padStart(3, "0"), `${bookId}.db`);
}

function sha256File(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

/**
 * Nomor cetak untuk halaman Shamela yang kolom `page`-nya kosong (NULL), per `page.id`. Hanya untuk
 * halaman yang memang tanpa nomor; halaman bernomor yang disebut di sini = galat (tidak menimpa).
 */
export interface PageNoFill {
  pageId: number;
  juz: number;
  page: number;
}

/** Baca kitab + metadata Shamela. Baris yang ditandai terhapus (`is_deleted` ≠ 0) dilewati. */
export function readShamelaBook(
  root: string,
  bookId: number,
  pageNoFill: readonly PageNoFill[] = [],
): ShamelaSource {
  const fills = new Map(pageNoFill.map((f) => [f.pageId, f]));
  const used = new Set<number>();
  const path = bookDbPath(root, bookId);
  const db = openReadOnly(path);
  let pages: ShamelaPage[];
  let titles: ShamelaTitle[];
  // Sebagian berkas Shamela (mis. 12718, 11371) tidak punya kolom `is_deleted`: tanpa kolom itu
  // semua baris dianggap aktif.
  const live = (table: string): string =>
    db
      .prepare(`SELECT name FROM pragma_table_info('${table}')`)
      .all()
      .some((c) => c.name === "is_deleted")
      ? "WHERE coalesce(is_deleted, '0') = '0'"
      : "";
  try {
    pages = db
      .prepare(`SELECT id, part, page, content FROM page ${live("page")} ORDER BY id`)
      .all()
      .map((r) => {
        const p = pageRow.parse(r);
        const juz = p.part === null || p.part === "" ? 1 : Number(p.part);
        const fill = fills.get(p.id);
        if (fill !== undefined) {
          if (p.page !== null) {
            throw new Error(
              `Shamela ${bookId} page.id ${p.id}: bernomor ${p.page}, pageNoFill ditolak`,
            );
          }
          if (fill.juz !== juz) {
            throw new Error(
              `Shamela ${bookId} page.id ${p.id}: juz ${juz}, pageNoFill juz ${fill.juz}`,
            );
          }
          used.add(p.id);
          return { id: p.id, juz, pageNo: fill.page, content: p.content ?? "" };
        }
        if (p.page === null) {
          throw new Error(
            `Shamela ${bookId} page.id ${p.id}: tanpa nomor halaman cetak (pageNoFill)`,
          );
        }
        return { id: p.id, juz, pageNo: Number(p.page), content: p.content ?? "" };
      });
    titles = db
      .prepare(`SELECT id, content, page, parent FROM title ${live("title")} ORDER BY id`)
      .all()
      .map((r) => {
        const t = titleRow.parse(r);
        return { id: t.id, content: t.content, page: Number(t.page), parent: Number(t.parent) };
      });
  } finally {
    db.close();
  }
  const unused = pageNoFill.filter((f) => !used.has(f.pageId));
  if (unused.length > 0) {
    throw new Error(
      `Shamela ${bookId}: pageNoFill untuk page.id yang tidak ada: ${unused.map((f) => f.pageId).join(", ")}`,
    );
  }

  const master = join(root, "update", "master");
  const bookDb = openReadOnly(join(master, "book.sqlite"));
  let book: ShamelaBook;
  try {
    const b = bookRow.parse(
      bookDb.prepare("SELECT id, name, author, bibliography FROM book WHERE id = ?").get(bookId),
    );
    book = {
      id: b.id,
      name: b.name,
      authorId: Number(b.author),
      bibliography: b.bibliography ?? "",
    };
  } finally {
    bookDb.close();
  }
  const authorDb = openReadOnly(join(master, "author.sqlite"));
  let author: ShamelaAuthor;
  try {
    const a = authorRow.parse(
      authorDb.prepare("SELECT id, name, death_number FROM author WHERE id = ?").get(book.authorId),
    );
    const death = a.death_number !== null && /^\d+$/.test(a.death_number);
    author = { id: a.id, name: a.name, deathHijri: death ? Number(a.death_number) : null };
  } finally {
    authorDb.close();
  }

  return { book, author, pages, titles, sha256: sha256File(path) };
}

export interface Imprint {
  publisher: string | null;
  city: string | null;
}

/**
 * Penerbit dan kota dari baris `الناشر: <penerbit> - <kota>[ - <negara>]` di `book.bibliography`
 * (dipisah `\r`). Teksnya disalin dari sumber; `null` bila baris itu tidak ada. Potongan sesudah
 * penerbit yang berisi angka (kotak pos, telepon; mis. at-Tibyan, X31c) bukan tempat terbit, jadi
 * dilewati.
 */
export function parseImprint(bibliography: string): Imprint {
  const line = bibliography
    .split(/\r\n?|\n/)
    .map((l) => l.trim())
    .find((l) => l.startsWith("الناشر:"));
  if (line === undefined) return { publisher: null, city: null };
  const [first = "", ...rest] = line
    .slice("الناشر:".length)
    .split(" - ")
    .map((s) => s.trim());
  const place = rest.filter((s) => s !== "" && !/[0-9\u0660-\u0669]/.test(s));
  return { publisher: first || null, city: place.length === 0 ? null : place.join(" - ") };
}
