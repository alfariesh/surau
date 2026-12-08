// Terjemahan, ringkasan, dan judul lewat sesi Claude (langganan) tanpa Batch API (ADR-153).
//   pnpm llm sesi-bahan --karya K [--round 1|2] [--huruf N] → paket kerja di <dir>/sesi/r<round>/
//   pnpm llm sesi-bahan --karya K --judul                   → paket judul di <dir>/sesi/judul/
//   pnpm llm sesi-impor --karya K --from <berkas|folder>    → nilai dan simpan hasil paket
// Bahan = request yang sama dengan batch (prompt sistem, isi pengguna, ayat bertanda), jadi model sesi
// tidak melihat atau menulis apa pun di luar yang dilihat batch. Hasilnya disimpan sebagai "batch"
// lokal ber-ID `sesi_…` (biaya 0) di requests/ + results/, lalu dinilai `rebuild` yang sama: validator,
// sidik sumber, dan versi prompt tidak dilonggarkan. Tanpa API.
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";

import {
  MODELS,
  TOC_TITLE_LANG,
  TOC_TITLE_PROMPT,
  buildTocTitleRequest,
  emptyTotals,
  judgeTocTitles,
} from "@surau/llm";
import type { MessageCreateParamsNonStreaming } from "@anthropic-ai/sdk/resources/messages";
import { z } from "zod";

import {
  pendingRequests,
  plannedRequest,
  printRebuild,
  r1Request,
  r2Request,
  readAccepted,
  reviewProtected,
  translationRequest,
  unresolved,
  withoutReviewed,
  workOf,
} from "./batch.ts";
import type { PlannedRequest } from "./batch.ts";
import type { LlmContext } from "./cli.ts";
import { parseCustomId } from "./work.ts";
import { loadRetranslation } from "./retranslate.ts";
import { loadRevisions } from "./revisions.ts";
import {
  appendJsonl,
  readBatches,
  readJsonl,
  writeBatches,
  writeJsonl,
  writeText,
} from "./store.ts";
import type { BatchKind, BatchRecord } from "./store.ts";
import {
  TITLES_FILE,
  TITLE_RUNS_FILE,
  acceptedTitle,
  currentTitles,
  readSubheadings,
  titleGroups,
  titleRun,
  titleUnits,
} from "./titles.ts";

/** Keluaran satu paket: terjemahan/ringkasan per custom_id, atau judul per kunci (`n…`/`p…`). */
export const sessionOutput = z.array(
  z.strictObject({ custom_id: z.string().min(1), teks: z.string() }),
);
export type SessionOutput = z.infer<typeof sessionOutput>;

const PACK_FILE = /^paket-\d+\.json$/;

const usage = {
  input_tokens: 0,
  output_tokens: 0,
  cache_read_input_tokens: 0,
  cache_creation_input_tokens: 0,
  cache_creation: null,
};

/** Paket ≤ `chars` huruf sumber (satu request yang lebih panjang = paket sendiri), urutan dijaga. */
export function packRequests(reqs: readonly PlannedRequest[], chars: number): PlannedRequest[][] {
  const out: PlannedRequest[][] = [];
  let size = 0;
  let key = "";
  for (const r of reqs) {
    const k = `${r.kind}:${r.prompt_version}`;
    if (out.length === 0 || k !== key || size + r.source_chars > chars) {
      out.push([]);
      size = 0;
      key = k;
    }
    out.at(-1)!.push(r);
    size += r.source_chars;
  }
  return out;
}

const systemText = (p: MessageCreateParamsNonStreaming): string =>
  typeof p.system === "string" ? p.system : (p.system ?? []).map((b) => b.text).join("\n\n");

const userText = (p: MessageCreateParamsNonStreaming): string =>
  p.messages
    .map((m) =>
      typeof m.content === "string"
        ? m.content
        : m.content.map((b) => (b.type === "text" ? b.text : "")).join("\n"),
    )
    .join("\n");

/**
 * Folder paket dikosongkan (bahan selalu dibuat ulang, nomornya berganti). Ditolak selama masih ada
 * keluaran yang belum diimpor: nomornya merujuk paket lama.
 */
function freshDir(dir: string): void {
  mkdirSync(join(dir, "keluaran"), { recursive: true });
  const waiting = readdirSync(join(dir, "keluaran")).filter((f) => PACK_FILE.test(f));
  if (waiting.length > 0)
    throw new Error(
      `${waiting.length} keluaran belum diimpor di ${dir}/keluaran. Jalankan sesi-impor dulu.`,
    );
  for (const f of readdirSync(dir)) {
    if (/^(paket|petunjuk)-/.test(f)) rmSync(join(dir, f));
  }
}

const number = (i: number) => String(i + 1).padStart(4, "0");

export function runSessionExport(
  ctx: LlmContext,
  round: 1 | 2,
  opts: { chars: number; titles: boolean },
): number {
  if (opts.titles) return exportTitles(ctx);
  const all = workOf(ctx);
  const acc = readAccepted(ctx.dir);
  const work = withoutReviewed(all, reviewProtected(ctx.rows(), all, acc, loadRevisions(ctx.repo)));
  const retranslate = loadRetranslation(ctx.repo, ctx.rows());
  const reqs = new Map(
    pendingRequests(work, acc, round, retranslate, MODELS.sonnet).map((r) => [r.custom_id, r]),
  );
  // Yang pernah ditolak validator ikut, dengan alasan terakhirnya (batch memakai `retry`).
  const last = new Map(acc.failures.map((f) => [f.custom_id, f]));
  for (const id of unresolved(work, acc, retranslate).keys()) {
    const p = parseCustomId(id);
    if (p === null || reqs.has(id)) continue;
    const r =
      p.kind === "passage"
        ? round === 1
          ? translationRequest(work, p.passageId, MODELS.sonnet)
          : null
        : p.round !== round
          ? null
          : round === 1
            ? r1Request(work, id, MODELS.sonnet)
            : r2Request(work, acc, p.tocNodeId, p.lang, MODELS.sonnet);
    if (r !== null) reqs.set(id, r);
  }
  const dir = join(ctx.dir, "sesi", `r${round}`);
  freshDir(dir);
  const list = [...reqs.values()].map((r) => ({
    ...r,
    params: { ...r.params, model: MODELS.sonnet },
  }));
  const packs = packRequests(list, opts.chars);
  for (const [i, pack] of packs.entries()) {
    const first = pack[0]!;
    const guide = `petunjuk-${first.prompt_version.replaceAll(/[^\w@.-]/g, "_")}.md`;
    if (!existsSync(join(dir, guide))) writeText(join(dir, guide), systemText(first.params));
    writeJsonl(join(dir, `paket-${number(i)}.requests.jsonl`), pack);
    writeText(
      join(dir, `paket-${number(i)}.json`),
      `${JSON.stringify(
        {
          jenis: first.kind,
          petunjuk: guide,
          keluaran: `keluaran/paket-${number(i)}.json`,
          butir: pack.map((r) => {
            const f = last.get(r.custom_id);
            return {
              custom_id: r.custom_id,
              isi: userText(r.params),
              ...(f === undefined || f.source_sha256 !== r.source_sha256
                ? {}
                : { ditolak: `${f.reason}: ${f.details.join("; ")}` }),
            };
          }),
        },
        null,
        1,
      )}\n`,
    );
  }
  const kinds = new Map<BatchKind, number>();
  for (const r of list) kinds.set(r.kind, (kinds.get(r.kind) ?? 0) + 1);
  console.info(
    `Putaran ${round}: ${list.length} butir (${[...kinds].map(([k, n]) => `${k} ${n}`).join(", ") || "tidak ada"}) dalam ${packs.length} paket → ${dir}`,
  );
  return 0;
}

function pendingTitles(ctx: LlmContext) {
  const units = titleUnits(ctx.rows(), readSubheadings(ctx.repo, ctx.work), ctx.work.edition.id);
  const current = currentTitles(units, readJsonl(join(ctx.dir, TITLES_FILE), acceptedTitle));
  return units.filter((u) => !current.has(u.id));
}

function exportTitles(ctx: LlmContext): number {
  const pending = pendingTitles(ctx);
  const dir = join(ctx.dir, "sesi", "judul");
  freshDir(dir);
  const groups = titleGroups(pending);
  for (const [i, g] of groups.entries()) {
    const req = buildTocTitleRequest(g.path, g.units, MODELS.sonnet);
    writeText(join(dir, "petunjuk-judul.md"), systemText(req));
    writeText(
      join(dir, `paket-${number(i)}.json`),
      `${JSON.stringify(
        {
          jenis: "judul",
          petunjuk: "petunjuk-judul.md",
          keluaran: `keluaran/paket-${number(i)}.json`,
          kunci: g.units.map((u) => u.id),
          isi: userText(req),
        },
        null,
        1,
      )}\n`,
    );
  }
  console.info(`Judul: ${pending.length} tertunda dalam ${groups.length} paket → ${dir}`);
  return 0;
}

/**
 * Catat keluaran satu paket sebagai batch lokal. ID dari isi: mengimpor berkas yang sama dua kali
 * tidak menggandakan catatan. Butir yang tidak diminta paket ditolak seluruhnya (salah berkas).
 */
export function recordSession(
  dir: string,
  planned: readonly PlannedRequest[],
  output: SessionOutput,
  now: Date,
): BatchRecord | null {
  const byId = new Map(planned.map((r) => [r.custom_id, r]));
  const foreign = output.filter((o) => !byId.has(o.custom_id));
  if (foreign.length > 0)
    throw new Error(
      `custom_id bukan dari paket ini: ${foreign.map((o) => o.custom_id).join(", ")}`,
    );
  if (new Set(output.map((o) => o.custom_id)).size !== output.length)
    throw new Error("custom_id ganda di keluaran");
  if (output.length === 0) return null;
  const used = output.map((o) => byId.get(o.custom_id)!);
  const id = `sesi_${createHash("sha256")
    .update(JSON.stringify([used.map((r) => [r.prompt_version, r.source_sha256]), output]))
    .digest("hex")
    .slice(0, 24)}`;
  const batches = readBatches(dir);
  if (batches.some((b) => b.id === id)) return null;
  const at = now.toISOString();
  writeJsonl(join(dir, "requests", `${id}.jsonl`), used);
  writeJsonl(
    join(dir, "results", `${id}.jsonl`),
    output.map((o) => ({
      custom_id: o.custom_id,
      result: {
        type: "succeeded",
        message: {
          id: `${id}_${o.custom_id}`,
          type: "message",
          role: "assistant",
          model: MODELS.sonnet,
          content: [{ type: "text", text: o.teks }],
          stop_reason: "end_turn",
          stop_sequence: null,
          usage,
        },
      },
    })),
  );
  const rec: BatchRecord = {
    name: `${String(batches.length + 1).padStart(2, "0")}-sesi-${used[0]!.kind}`,
    id,
    kind: used[0]!.kind,
    model: MODELS.sonnet,
    prompt_version: used[0]!.prompt_version,
    requests: used.length,
    created_at: at,
    ended_at: at,
    collected_at: at,
    usage: { ...emptyTotals(), requests: used.length },
    outcome: null,
  };
  writeBatches(dir, [...batches, rec]);
  return rec;
}

export function runSessionImport(ctx: LlmContext, from: string): number {
  const path = resolve(from);
  const files = statSync(path).isDirectory()
    ? readdirSync(path)
        .filter((f) => PACK_FILE.test(f))
        .toSorted()
        .map((f) => join(path, f))
    : [path];
  let recorded = 0;
  let bad = 0;
  for (const file of files) {
    try {
      const output = sessionOutput.parse(JSON.parse(readFileSync(file, "utf8")));
      const group = resolve(file, "../..");
      const name = basename(file, ".json");
      const done = () => renameSync(file, join(dirname(file), `impor-${Date.now()}-${name}.json`));
      if (basename(group) === "judul") {
        importTitles(ctx, output);
        done();
        continue;
      }
      const requests = join(group, `${name}.requests.jsonl`);
      if (!existsSync(requests)) throw new Error(`paket asal tidak ada: ${requests}`);
      const planned = readJsonl(requests, plannedRequest);
      const rec = recordSession(ctx.dir, planned, output, new Date());
      if (rec !== null) recorded++;
      if (output.length < planned.length)
        console.warn(`${file}: ${planned.length - output.length} butir belum ada di keluaran`);
      done();
    } catch (error) {
      bad++;
      console.error(`${file}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (recorded > 0) printRebuild(ctx.dir, workOf(ctx), ctx.repo);
  const acc = readAccepted(ctx.dir);
  console.info(
    `Berkas ${files.length}, tercatat baru ${recorded}, rusak ${bad}. Lolos sekarang: terjemahan ${acc.translations.size}, ringkasan ${acc.final.size}.`,
  );
  return bad > 0 ? 1 : 0;
}

function importTitles(ctx: LlmContext, output: SessionOutput): void {
  const byKey = new Map(pendingTitles(ctx).map((u) => [u.id, u]));
  const rows = output.filter((o) => byKey.has(o.custom_id));
  const keys = rows.map((o) => o.custom_id);
  if (keys.length === 0) return;
  const judged = judgeTocTitles(
    {
      stop_reason: "end_turn",
      content: [
        {
          type: "text",
          text: JSON.stringify({
            judul: rows.map((o) => ({ id: o.custom_id, indonesia: o.teks })),
          }),
          citations: null,
        },
      ],
    },
    keys,
  );
  const at = new Date().toISOString();
  const common = { model: MODELS.sonnet, prompt_version: TOC_TITLE_PROMPT.id };
  appendJsonl(
    join(ctx.dir, TITLES_FILE),
    [...judged.accepted].map(([key, text]) => {
      const u = byKey.get(key)!;
      return acceptedTitle.parse({
        key,
        target: u.target,
        target_id: u.targetId,
        lang: TOC_TITLE_LANG,
        text,
        ...common,
        created_at: at,
        source_sha256: u.sourceSha256,
      });
    }),
  );
  appendJsonl(join(ctx.dir, TITLE_RUNS_FILE), [
    titleRun.parse({
      at,
      ...common,
      request_id: `sesi_${at}`,
      keys,
      stop_reason: "end_turn",
      usage,
      cost_usd: 0,
      accepted: judged.accepted.size,
      rejected: Object.fromEntries(judged.rejected),
      problems: judged.problems,
    }),
  ]);
  console.info(`Judul: ${judged.accepted.size}/${keys.length} lolos`);
  for (const [k, why] of judged.rejected) console.info(`  ditolak ${k}: ${why}`);
}
