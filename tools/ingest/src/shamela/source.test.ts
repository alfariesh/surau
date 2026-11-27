import { mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

import { describe, expect, test } from "vite-plus/test";

import { bookDbPath, parseImprint, readShamelaBook } from "./source.ts";

/** Kitab Shamela buatan (teks Latin): halaman 2 bernomor, halaman 3 tanpa nomor cetak. */
function fakeShamela(): string {
  const root = mkdtempSync(join(tmpdir(), "shamela-"));
  mkdirSync(join(root, "book", "005"), { recursive: true });
  mkdirSync(join(root, "update", "master"), { recursive: true });
  const book = new DatabaseSync(join(root, "book", "005", "5.db"));
  book.exec(`CREATE TABLE page(id INTEGER PRIMARY KEY, content TEXT, part TEXT, page TEXT);
    CREATE TABLE title(id INTEGER PRIMARY KEY, content TEXT, page TEXT, parent TEXT);
    INSERT INTO page VALUES (1, 'a', '2', '7'), (2, 'b', '2', '8'), (3, 'c', '2', NULL);
    INSERT INTO title VALUES (1, 't', '1', '0');`);
  book.close();
  const master = new DatabaseSync(join(root, "update", "master", "book.sqlite"));
  master.exec(`CREATE TABLE book(id INTEGER, name TEXT, author TEXT, bibliography TEXT);
    INSERT INTO book VALUES (5, 'k', '9', NULL);`);
  master.close();
  const author = new DatabaseSync(join(root, "update", "master", "author.sqlite"));
  author.exec(`CREATE TABLE author(id INTEGER, name TEXT, death_number TEXT);
    INSERT INTO author VALUES (9, 'p', '894');`);
  author.close();
  return root;
}

describe("sumber Shamela", () => {
  test("lokasi file kitab: book/{id % 1000, 3 digit}/{id}.db", () => {
    expect(bookDbPath("/data", 9472)).toBe("/data/book/472/9472.db");
    expect(bookDbPath("/data", 5)).toBe("/data/book/005/5.db");
  });

  test("parseImprint: penerbit - kota, tanpa kota, atau tanpa baris penerbit", () => {
    expect(parseImprint("الكتاب: س\rالناشر: دار التجربة - مدينة\r")).toEqual({
      publisher: "دار التجربة",
      city: "مدينة",
    });
    expect(parseImprint("الناشر: دار بلا مدينة")).toEqual({ publisher: "دار بلا مدينة", city: null });
    expect(parseImprint("الكتاب: س")).toEqual({ publisher: null, city: null });
  });

  test("parseImprint: kota + negara dipertahankan, kotak pos dan telepon (berangka) dilewati", () => {
    expect(parseImprint("الناشر: دار التجربة - مدينة - بلد - ص ب: ١٢٣ / ٤ - تلفون: 567")).toEqual({
      publisher: "دار التجربة",
      city: "مدينة - بلد",
    });
  });

  test("pageNoFill: halaman tanpa nomor cetak wajib ditetapkan, tidak menimpa yang bernomor", () => {
    const root = fakeShamela();
    expect(() => readShamelaBook(root, 5)).toThrow(/tanpa nomor halaman cetak/);
    const src = readShamelaBook(root, 5, [{ pageId: 3, juz: 2, page: 9 }]);
    expect(src.pages.map((p) => [p.juz, p.pageNo])).toEqual([
      [2, 7],
      [2, 8],
      [2, 9],
    ]);
    expect(() => readShamelaBook(root, 5, [{ pageId: 2, juz: 2, page: 9 }])).toThrow(/ditolak/);
    expect(() => readShamelaBook(root, 5, [{ pageId: 3, juz: 1, page: 9 }])).toThrow(/juz/);
    expect(() =>
      readShamelaBook(root, 5, [
        { pageId: 3, juz: 2, page: 9 },
        { pageId: 4, juz: 2, page: 10 },
      ]),
    ).toThrow(/tidak ada/);
  });
});
