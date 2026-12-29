import type { NextConfig } from "next";

/** 다른 사이트가 이 화면을 몰래 끼워 넣고 누르게 하지 못하게 막는다. */
const FRAME_HEADERS = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  // 위 설정을 모르는 오래된 브라우저에서 쓴다.
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  // Docker 이미지에 실행에 필요한 파일만 담는다.
  output: "standalone",
  headers: async () => [{ source: "/:path*", headers: FRAME_HEADERS }],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
