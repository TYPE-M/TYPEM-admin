import { NextResponse, type NextRequest } from "next/server";
import { refresh } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import type { Tokens } from "@/lib/api/types";
import { findRejection, markRejected } from "@/lib/auth/rejected-token";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  REJECTED_COOKIE,
  SESSION_COOKIE_OPTIONS,
} from "@/lib/auth/session";
import { needsRefresh } from "@/lib/auth/token";

/** 화면을 그리는 동안에는 쿠키를 바꿀 수 없어서, 그 전에 토큰을 갱신한다. */
export async function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!refreshToken || !needsRefresh(accessToken)) return NextResponse.next();

  const mark = request.cookies.get(REJECTED_COOKIE)?.value;
  const rejection = findRejection(mark, refreshToken);
  if (rejection === "recent") return NextResponse.next();
  if (rejection === "ended") return endSession(request);

  const refreshed = await refreshOnce(refreshToken);
  if (refreshed === "failed") return NextResponse.next();
  if (refreshed === "rejected") {
    // 다른 서버가 먼저 갱신해서 거절됐을 수도 있다. 쿠키를 바로 지우면 그 새 토큰까지 지울 수 있다.
    const response = NextResponse.next();
    response.cookies.set(
      REJECTED_COOKIE,
      markRejected(refreshToken),
      SESSION_COOKIE_OPTIONS,
    );
    return response;
  }
  return saveTokens(request, refreshed);
}

function saveTokens(request: NextRequest, tokens: Tokens) {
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

function endSession(request: NextRequest) {
  const names = [ACCESS_COOKIE, REFRESH_COOKIE, REJECTED_COOKIE];
  names.forEach((name) => request.cookies.delete(name));
  const response = NextResponse.next({ request });
  names.forEach((name) => response.cookies.delete(name));
  return response;
}

/** rejected는 서버가 거절한 토큰이라 다시 보내도 소용없다는 뜻이다. failed는 일시적인 오류다. */
type Refreshed = Tokens | "rejected" | "failed";

const REUSE_MS = 10_000;
const refreshing = new Map<string, Promise<Refreshed>>();

/** refresh 토큰은 한 번만 쓸 수 있어서, 같은 토큰으로 겹친 요청은 결과를 같이 쓴다. */
function refreshOnce(refreshToken: string): Promise<Refreshed> {
  const running = refreshing.get(refreshToken);
  if (running) return running;
  const started = refresh(refreshToken).catch((error) => {
    if (error instanceof ApiError && error.code === "INVALID_REFRESH_TOKEN") {
      return "rejected";
    }
    console.error("토큰을 갱신하지 못했습니다.", error);
    return "failed";
  });
  refreshing.set(refreshToken, started);
  // 응답이 늦어도 같은 토큰을 또 보내지 않도록, 끝난 뒤부터 센다.
  void started.then(() =>
    setTimeout(() => refreshing.delete(refreshToken), REUSE_MS),
  );
  return started;
}

// 로그인하고 돌아오는 /auth/callback은 새 토큰을 저장하므로, 여기서 같은 쿠키를 바꾸지 않는다.
export const config = {
  matcher: [
    {
      source:
        "/((?!auth/callback|_next/static|_next/image|favicon.ico|icon.svg).*)",
      has: [{ type: "cookie", key: "typem_admin_refresh" }],
    },
  ],
};
