// Fixture: baris korpus buatan (kata Arab karangan). Tanpa API.
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { MODELS } from "@surau/llm";
import { describe, expect, test } from "vite-plus/test";

import type { CorpusRows } from "../rows.ts";
import { pendingRequests, readAccepted, rebuild, spentUsd } from "./batch.ts";
import { packRequests, recordSession } from "./session.ts";
import { readBatches } from "./store.ts";
import { buildWork } from "./work.ts";

const passage = (seq: number, text: string) => ({
  id: 10_000_000 + seq,
  edition_id: 1,
  page_id: 100_001,
  toc_node_id: 100_001,
  kind: "body",
  ord: seq,
  text_raw: text,
});
const work = buildWork({
  page: [{ id: 100_001, edition_id: 1, seq: 1, juz: 1, page_no: 1, source_page_id: null }],
  toc_node: [
    {
      id: 100_001,
      edition_id: 1,
      parent_id: null,
      ord: 1,
      level: 1,
      title_ar: "باب",
      start_page_id: 100_001,
      source_title_id: null,
      patched: 0,
    },
  ],
  passage: [passage(1, "نص مصنوع أول"), passage(2, "نص مصنوع ثان")],
  footnote_ref: [],
  passage_ayah_ref: [],
} as unknown as CorpusRows);
const empty = { translations: new Map(), r1: new Map(), final: new Map(), failures: [] };
const reqs = pendingRequests(work, empty, 1, undefined, MODELS.sonnet).filter(
  (r) => r.kind === "translation",
);
const now = new Date("2026-12-08T00:00:00Z");

describe("hasil sesi Claude (ADR-153)", () => {
  test("dinilai validator batch yang sama, biaya 0, impor ulang tidak menggandakan", () => {
    const dir = mkdtempSync(join(tmpdir(), "surau-sesi-"));
    const out = [
      { custom_id: "passage-10000001", teks: "Teks buatan yang pertama." },
      { custom_id: "passage-10000002", teks: "نص مصنوع ثان" },
    ];
    expect(recordSession(dir, reqs, out, now)?.id).toMatch(/^sesi_[0-9a-f]{24}$/);
    expect(recordSession(dir, reqs, out, now)).toBeNull();
    rebuild(dir, work);
    const acc = readAccepted(dir);
    expect([...acc.translations.keys()]).toEqual([10_000_001]);
    expect(acc.translations.get(10_000_001)?.batch_id).toMatch(/^sesi_/);
    expect(acc.failures.map((f) => f.custom_id)).toEqual(["passage-10000002"]);
    expect(readBatches(dir)).toHaveLength(1);
    expect(spentUsd(dir)).toBe(0);
  });

  test("butir asing atau ganda ditolak tanpa mencatat apa pun", () => {
    const dir = mkdtempSync(join(tmpdir(), "surau-sesi-"));
    const one = { custom_id: "passage-10000001", teks: "Teks." };
    expect(() => recordSession(dir, reqs, [{ ...one, custom_id: "passage-9" }], now)).toThrow(
      /bukan dari paket/,
    );
    expect(() => recordSession(dir, reqs, [one, one], now)).toThrow(/ganda/);
    expect(readBatches(dir)).toHaveLength(0);
  });

  test("paket dibatasi huruf sumber dan tidak mencampur jenis", () => {
    const all = pendingRequests(work, empty, 1, undefined, MODELS.sonnet);
    const packs = packRequests(all, 1);
    expect(packs.flat()).toEqual(all);
    expect(packs.every((p) => p.length === 1)).toBe(true);
    for (const p of packRequests(all, 1_000_000))
      expect(new Set(p.map((r) => r.kind)).size).toBe(1);
  });
});
