// Vercel（Hobby）の使用量が上限に近づいた原因（2026-11-26 に確認）を戻さないためのテスト。
// - ISR の再生成は、そのたびに関数の CPU（Fluid Active CPU）を使う。force-dynamic はアクセスのたびに描画する
// - 画像の変換（Image Transformations）は、キャッシュの期限が切れるたびにやり直しで数えられる
// - remotePatterns をどのホストでも通すと、よその画像の変換にもこのサイトの枠が使われる
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(__dirname, "..");
const ONE_HOUR = 60 * 60;
const THIRTY_ONE_DAYS = 60 * 60 * 24 * 31;
const nextConfig = readFileSync(join(root, "next.config.ts"), "utf8");

function routeFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return routeFiles(p);
    return /^(page|layout|sitemap)\.tsx?$/.test(e.name) ? [p] : [];
  });
}

const pages = routeFiles(join(root, "app")).map((file) => ({
  file: relative(root, file),
  source: readFileSync(file, "utf8"),
}));

describe("Vercel の使用量", () => {
  it("ISR の再生成は 1 時間以上あける", () => {
    const short = pages
      .map(({ file, source }) => {
        const m = source.match(/export const revalidate = (\d+)/);
        return m ? { file, seconds: Number(m[1]) } : null;
      })
      .filter((r) => r !== null && r.seconds < ONE_HOUR);
    expect(short).toEqual([]);
  });

  it("ページを force-dynamic にしない（アクセスのたびにサーバーで描画する）", () => {
    const dynamic = pages
      .filter(({ source }) => /export const dynamic = ["']force-dynamic["']/.test(source))
      .map(({ file }) => file);
    expect(dynamic).toEqual([]);
  });

  it("[slug] などの動的なパスのページは generateStaticParams を持つ（無いとアクセスのたびに描画する）", () => {
    const missing = pages
      .filter(({ file }) => /\[[^\]]+\]/.test(file) && file.endsWith("page.tsx"))
      .filter(({ source }) => !/export (async )?function generateStaticParams/.test(source))
      .map(({ file }) => file);
    expect(missing).toEqual([]);
  });

  it("最適化した画像のキャッシュを 31 日持つ（既定の 4 時間だと、期限が切れるたびに変換し直す）", () => {
    const m = nextConfig.match(/minimumCacheTTL:\s*(\d+)/);
    expect(m, "next.config.ts に images.minimumCacheTTL がない").not.toBeNull();
    expect(Number(m![1])).toBeGreaterThanOrEqual(THIRTY_ONE_DAYS);
  });

  it("よそのホストの画像は最適化しない（microCMS だけ）", () => {
    const hosts = [...nextConfig.matchAll(/hostname:\s*["']([^"']+)["']/g)].map((m) => m[1]);
    expect(hosts).toEqual(["images.microcms-assets.io"]);
  });
});
