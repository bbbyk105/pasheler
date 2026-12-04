// next.config.ts

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 変換した画像を 31 日持つ（既定の 4 時間だと、期限が切れるたびに変換し直し、Vercel の Image Transformations を使う）。
    // 再デプロイでは消えないので、public/ の画像を差し替えるときはファイル名を変える
    minimumCacheTTL: 2678400,
    // 外の画像はブログ（microCMS）だけ。どのホストでも通すと、よその画像の変換にもこのサイトの枠が使われる
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.microcms-assets.io",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
