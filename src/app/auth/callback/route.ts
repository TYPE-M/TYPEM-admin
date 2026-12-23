import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { takeLoginState } from "@/features/auth/login-state";
import { login } from "@/lib/api/auth";
import { saveSession } from "@/lib/auth/session";
import { ROUTES } from "@/lib/routes";

/** DataGSM에서 로그인을 마치거나 취소하면 돌아오는 주소. DataGSM에 등록되어 있다. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const startedHere = await takeLoginState(params.get("state"));
  if (params.get("error") === "access_denied") {
    redirect(ROUTES.loginFailed("cancelled"));
  }
  const code = params.get("code");
  if (!startedHere || !code) redirect(ROUTES.loginFailed("error"));

  const tokens = await login(code).catch((error) => {
    console.error("로그인하지 못했습니다.", error);
    return null;
  });
  if (!tokens) redirect(ROUTES.loginFailed("error"));
  await saveSession(tokens);
  redirect(ROUTES.home);
}
