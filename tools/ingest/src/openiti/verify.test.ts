import { describe, expect, test } from "vite-plus/test";

import type { ParsedPage } from "../shamela/page.ts";
import { excuseEditorPages, jkTakhrijSegments, tokens } from "./verify.ts";

describe("jkTakhrijSegments", () => {
  test("hanya potongan ` + ` yang dibuka حديث atau menyebut sumbernya", () => {
    const segments = jkTakhrijSegments(
      "كلام المصنف + حديث الصبر ضياء + كلام آخر + وفي رواية أخرجه فلان + ",
    );
    expect(segments).toEqual([tokens("حديث الصبر ضياء"), tokens("وفي رواية أخرجه فلان")]);
  });

  test("tokens: bentuk normal tanpa harakat dan tanpa penanda (١)", () => {
    expect(tokens("الصَّبْرُ ضِيَاءٌ (١)")).toEqual(["الصبر", "ضياء"]);
  });
});

describe("excuseEditorPages (ADR-152 tambahan 'Uyun al-Akhbar)", () => {
  const page = (ids: number[]) => ({ sourcePageIds: ids }) as unknown as ParsedPage;
  const pages = [page([1]), page([2]), page([3, 4])];
  const matan = { ratios: [0, 0, 0], sizes: [], missing: [0, 1, 2], passed: 0 };

  test("hanya halaman yang seluruh page.id-nya teks penyunting yang dikecualikan", () => {
    const out = excuseEditorPages(matan as never, pages, new Set([1, 3]));
    expect(out.missing).toEqual([1, 2]);
    expect(out.missingEditor).toEqual([0]);
    expect(out.passed).toBe(0);
  });

  test("tanpa halaman penyunting: tidak berubah", () => {
    expect(excuseEditorPages(matan as never, pages, new Set())).toBe(matan);
  });
});
