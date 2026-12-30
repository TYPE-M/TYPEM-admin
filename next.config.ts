import type { NextConfig } from "next";

/** 모든 응답에 붙이는 보안 헤더 */
const SECURITY_HEADERS = [
  // 다른 사이트가 이 화면을 몰래 끼워 넣고 누르게 하지 못하게 막는다.
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  // 위 설정을 모르는 오래된 브라우저에서 쓴다.
  { key: "X-Frame-Options", value: "DENY" },
  // 브라우저가 파일 형식을 짐작해서 글이나 이미지를 코드로 실행하지 않게 한다.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // 다른 사이트로 갈 때 보고 있던 화면의 전체 주소를 알리지 않는다.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // 쓰지 않는 기능은 끼어든 코드도 쓰지 못하게 꺼 둔다.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** 백엔드는 밖에서 접속할 주소가 없어서, API 문서(Swagger)만 이 주소로 보여 준다. */
const API_BASE_URL = process.env.API_BASE_URL || "http://server:8080";
const API_DOCS_PATHS = ["/swagger-ui/:path*", "/v3/api-docs/:path*"];

const nextConfig: NextConfig = {
  // Docker 이미지에 실행에 필요한 파일만 담는다.
  output: "standalone",
  // 어떤 프레임워크를 쓰는지 알리지 않는다.
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: SECURITY_HEADERS }],
  // 이 주소는 빌드할 때 정해진다.
  rewrites: async () =>
    API_DOCS_PATHS.map((path) => ({
      source: path,
      destination: `${API_BASE_URL}${path}`,
    })),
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
