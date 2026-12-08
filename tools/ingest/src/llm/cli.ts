// CLI kerja LLM S13 (dari root: `pnpm llm <perintah>`). Semua perintah membaca baris korpus yang
// dibangun ulang dari sumber (drive Shamela, T-09), jadi unit kerjanya sama persis dengan yang dipakai
// ingest. Kunci API dibaca dari `.env` (T-11) hanya oleh perintah yang memanggil API; nilainya tidak
// pernah dicetak.
//   tokens [--n 200]          ukur token Arab Claude (count_tokens, gratis) → laporan + faktor
//   mcp-tokens [--url URL] [--n 25]  ukur token hasil tool MCP yang sedang berjalan (count_tokens,
//                             gratis; S16) → data/reports/mcp-token.md
//   sample [--confirm]        uji kecil lewat API biasa: 20 paragraf + 5 bagian (berbayar, ±$0,05;
//                             tanpa --confirm hanya ringkasan)
//   plan [--round 1|2]        susun semua request + count_tokens (gratis) + estimasi biaya
//   submit --round 1|2 [--kind translation|summary-r1|summary-r2] [--limit N] [--budget USD] [--confirm]
//                             kirim batch (berbayar; tanpa --confirm hanya ringkasan; --confirm wajib
//                             bersama --budget, yang juga menghitung batch yang belum di-collect);
//                             bertahap dengan --kind/--limit
//   status                    status batch yang sudah dikirim
//   reconcile [--id BATCH]    cocokkan pengiriman yang terputus dengan daftar batch di server (gratis,
//                             #63): dicatat bila ada, dilepas bila tidak ada; --id bila ambigu
//   wait                      tunggu semua batch terbuka selesai (poll tiap menit)
//   collect                   unduh hasil batch yang selesai, lalu nilai ulang semua hasil mentah
//   rejudge                   nilai ulang semua hasil mentah dengan aturan/sumber saat ini (gratis)
//   retry [--budget USD] [--confirm]  kirim ulang yang gagal (refusal/percobaan terakhir →
//                             Sonnet 5.5; ringkasan dua kali Sonnet); --budget seperti submit
//   terjemah-ulang            ringkasan pilihan terjemahan ulang terarah per jilid (X21; gratis)
//   report                    tulis laporan data/reports/ihya-9472-terjemahan.md + sampel QA
//   judul [--budget USD] [--limit N] [--confirm]  judul daftar isi Indonesia (X04 bagian B): node + subjudul kurasi,
//                             Sonnet 5.5 lewat API biasa (berbayar; tanpa --confirm hanya rencana +
//                             hitung token gratis; --confirm wajib bersama --budget = pagu TOTAL)
//   intisari <perintah> …     Intisari (X15b, ADR-098): lihat src/llm/digest-cli.ts
//   glosarium [--budget USD] [--confirm]  definisi glosarium berkunci untuk Intisari (Sonnet 5.5,
//                             API biasa; tanpa --confirm hanya rencana + hitung token gratis)
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

import { createAnthropic } from "@surau/llm";
import type Anthropic from "@anthropic-ai/sdk";

import { expectedRows } from "../pipeline.ts";
import type { PipelinePaths } from "../pipeline.ts";
import { QURAN_EXPECT, QURAN_FILES } from "../quran/source.ts";
import type { CorpusRows } from "../rows.ts";
import { WORKS, workBySlug } from "../works/index.ts";
import type { WorkConfig } from "../works/index.ts";
import {
  runCollect,
  runPlan,
  runRejudge,
  runReconcile,
  runRetry,
  runStatus,
  runSubmit,
  runWait,
} from "./batch.ts";
import { runReport } from "./report.ts";
import { runRetranslateInfo } from "./retranslate-info.ts";
import { readSubheadings, runTitleJob, titleUnits } from "./titles.ts";
import { runSample } from "./sample.ts";
import { runSessionExport, runSessionImport } from "./session.ts";
import { batchKind } from "./store.ts";
import { z } from "zod";
import { runMcpTokens } from "./mcp-tokens.ts";
import { runTokens } from "./tokens.ts";
import { INTISARI_USAGE, runIntisari } from "./digest-cli.ts";
import { runGlossaryJob } from "./digest-glossary.ts";
import { digestDir } from "./digest-store.ts";

const repo = resolve(import.meta.dirname, "../../../..");

export interface LlmContext {
  repo: string;
  /** Kitab yang dikerjakan (`--karya`, X31b): baris, folder kerja, dan laporan per kitab. */
  work: WorkConfig;
  /** Folder kerja LLM kitab ini: `data/build/llm/<WorkConfig.llm.dir>`. */
  dir: string;
  rows: () => CorpusRows;
  client: () => Anthropic;
}

/** Kitab dari `--karya`; wajib (Ihya diarsipkan, ADR-142) dan harus punya `WorkConfig.llm`. */
function workOf(slug: string | undefined): WorkConfig {
  if (slug === undefined) {
    throw new Error(
      `--karya <slug> wajib (X31b). Pilihan: ${WORKS.filter((w) => w.llm !== undefined)
        .map((w) => w.work.slug)
        .join(", ")}`,
    );
  }
  const work = workBySlug(slug);
  if (work.llm === undefined)
    throw new Error(`Kitab ${slug} belum punya folder kerja LLM (WorkConfig.llm)`);
  return work;
}

function context(shamelaArg: string | undefined, kitab: string | undefined): LlmContext {
  const work = workOf(kitab);
  let rows: CorpusRows | null = null;
  let client: Anthropic | null = null;
  return {
    repo,
    work,
    dir: join(repo, "data/build/llm", work.llm!.dir),
    rows: () => {
      if (rows !== null) return rows;
      const shamela = resolve(
        shamelaArg ?? process.env.SURAU_SHAMELA_ROOT ?? "/Volumes/Elfariesh/database",
      );
      if (!existsSync(join(shamela, "book"))) {
        throw new Error(`Data Shamela tidak ditemukan di ${shamela}. Pasang drive Shamela (T-09).`);
      }
      const paths: PipelinePaths = {
        repo,
        shamela,
        openiti: join(repo, "data/raw/openiti"),
        build: join(repo, "data/build"),
        migrations: join(repo, "packages/db/migrations/corpus"),
        quran: { root: join(repo, "data/raw"), files: QURAN_FILES, expect: QURAN_EXPECT },
      };
      rows = expectedRows(work, paths);
      return rows;
    },
    client: () => {
      if (client !== null) return client;
      // Kunci sudah di environment (mis. `node --env-file=<checkout utama>/.env` dari worktree):
      // dipakai tanpa membaca .env repo ini.
      if (!process.env.ANTHROPIC_API_KEY) {
        const env = join(repo, ".env");
        if (!existsSync(env))
          throw new Error("File .env tidak ada. Kerjakan T-11 (kunci surau-dev).");
        process.loadEnvFile(env);
      }
      const key = process.env.ANTHROPIC_API_KEY;
      if (key === undefined || key === "") {
        throw new Error(".env tidak memuat ANTHROPIC_API_KEY. Ulangi langkah 3 T-11.");
      }
      client = createAnthropic(key);
      return client;
    },
  };
}

async function main(argv: string[]): Promise<number> {
  const { positionals, values } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      shamela: { type: "string" },
      n: { type: "string" },
      round: { type: "string" },
      kind: { type: "string" },
      limit: { type: "string" },
      budget: { type: "string" },
      confirm: { type: "boolean", default: false },
      url: { type: "string" },
      id: { type: "string" },
      // Kitab yang dikerjakan (slug, X31b). Beda dari `--kitab` Intisari (toc_node_id kitab Ihya).
      karya: { type: "string" },
      // Intisari (X15b)
      from: { type: "string" },
      kitab: { type: "string" },
      stage: { type: "string" },
      lang: { type: "string" },
      banding: { type: "boolean", default: false },
      // Sesi Claude (ADR-153)
      huruf: { type: "string" },
      judul: { type: "boolean", default: false },
    },
  });
  const ctx = context(values.shamela, values.karya);
  // Validasi di batas CLI (KONVENSI): nilai salah ditolak, bukan diam-diam diganti.
  const round = z.enum(["1", "2"]).default("1").transform(Number).parse(values.round) as 1 | 2;
  const positiveInt = z.coerce.number().int().positive();
  switch (positionals[0]) {
    case "tokens":
      return runTokens(ctx, positiveInt.parse(values.n ?? 200));
    case "mcp-tokens":
      return runMcpTokens(
        ctx,
        z.url().parse(values.url ?? "http://localhost:3006/mcp"),
        positiveInt.parse(values.n ?? 25),
      );
    case "sample":
      return runSample(ctx, values.confirm);
    case "plan":
      return runPlan(ctx, round);
    case "submit": {
      const kind = batchKind.optional().parse(values.kind);
      const limit = positiveInt.optional().parse(values.limit);
      const budget = z.coerce.number().positive().optional().parse(values.budget);
      return runSubmit(ctx, round, values.confirm, {
        ...(kind === undefined ? {} : { kind }),
        ...(limit === undefined ? {} : { limit }),
        ...(budget === undefined ? {} : { budget }),
      });
    }
    case "wait":
      return runWait(ctx);
    case "status":
      return runStatus(ctx);
    case "reconcile":
      return runReconcile(ctx, values.id);
    case "collect":
      return runCollect(ctx);
    case "rejudge":
      return runRejudge(ctx);
    case "sesi-bahan":
      return runSessionExport(ctx, round, {
        chars: positiveInt.parse(values.huruf ?? 12_000),
        titles: values.judul,
      });
    case "sesi-impor":
      return runSessionImport(ctx, z.string().min(1).parse(values.from));
    case "retry": {
      const budget = z.coerce.number().positive().optional().parse(values.budget);
      return runRetry(ctx, values.confirm, budget === undefined ? {} : { budget });
    }
    case "report":
      return runReport(ctx);
    case "terjemah-ulang":
      return runRetranslateInfo(ctx);
    case "judul": {
      const budget = z.coerce.number().positive().max(5).optional().parse(values.budget);
      const units = titleUnits(ctx.rows(), readSubheadings(repo, ctx.work), ctx.work.edition.id);
      const limit = positiveInt.optional().parse(values.limit);
      const pending = await runTitleJob(units, ctx.dir, ctx.client, {
        confirm: values.confirm,
        ...(budget === undefined ? {} : { budget }),
        ...(limit === undefined ? {} : { maxRequests: limit }),
      });
      return pending > 0 && values.confirm ? 1 : 0;
    }
    case "intisari":
      return runIntisari(ctx, {
        command: positionals[1],
        from: values.from,
        kitab: values.kitab,
        stage: values.stage,
        lang: values.lang,
        budget: values.budget,
        limit: values.limit,
        id: values.id,
        confirm: values.confirm,
        compare: values.banding,
      });
    case "glosarium": {
      const budget = z.coerce.number().positive().max(1).optional().parse(values.budget);
      const pending = await runGlossaryJob(digestDir(repo), ctx.client, {
        confirm: values.confirm,
        ...(budget === undefined ? {} : { budget }),
      });
      return pending > 0 && values.confirm ? 1 : 0;
    }
    default:
      console.error(
        "Pakai: pnpm llm tokens|mcp-tokens|sample|plan|submit|status|reconcile|wait|collect|rejudge|retry|report|terjemah-ulang|judul|glosarium|sesi-bahan|sesi-impor [--round 1|2] [--kind …] [--limit N] [--budget USD] [--confirm]",
      );
      console.error(INTISARI_USAGE);
      return 2;
  }
}

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
