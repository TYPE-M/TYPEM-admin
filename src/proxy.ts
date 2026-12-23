import { NextResponse, type NextRequest } from "next/server";
import { refresh } from "@/lib/api/auth";
import type { Tokens } from "@/lib/api/types";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  SESSION_COOKIE_OPTIONS,
} from "@/lib/auth/session";
import { needsRefresh } from "@/lib/auth/token";

/** 화면을 그리는 동안에는 쿠키를 바꿀 수 없어서, 그 전에 토큰을 갱신한다. */
export async function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!refreshToken || !needsRefresh(accessToken)) return NextResponse.next();

  const tokens = await refreshOnce(refreshToken);
  // 다른 서버가 먼저 갱신했을 수도 있어서, 실패해도 쿠키를 지우지 않는다.
  if (!tokens) return NextResponse.next();

  request.cookies.set(ACCESS_COOKIE, tokens.accessToken);
  request.cookies.set(REFRESH_COOKIE, tokens.refreshToken);
  const response = NextResponse.next({ request });
  response.cookies.set(
    ACCESS_COOKIE,
    tokens.accessToken,
    SESSION_COOKIE_OPTIONS,
  );
  response.cookies.set(
    REFRESH_COOKIE,
    tokens.refreshToken,
    SESSION_COOKIE_OPTIONS,
  );
  return response;
}

const REUSE_MS = 10_000;
const refreshing = new Map<string, Promise<Tokens | null>>();

/** refresh 토큰은 한 번만 쓸 수 있어서, 같은 토큰으로 겹친 요청은 결과를 같이 쓴다. */
function refreshOnce(refreshToken: string): Promise<Tokens | null> {
  const running = refreshing.get(refreshToken);
  if (running) return running;
  const started = refresh(refreshToken).catch((error) => {
    console.error("토큰을 갱신하지 못했습니다.", error);
    return null;
  });
  refreshing.set(refreshToken, started);
  setTimeout(() => refreshing.delete(refreshToken), REUSE_MS);
  return started;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/static|_next/image|favicon.ico|icon.svg).*)",
      has: [{ type: "cookie", key: "typem_admin_refresh" }],
    },
  ],
};
