"use server";

import { redirect } from "next/navigation";
import { logout } from "@/lib/api/auth";
import {
  clearSession,
  readAccessToken,
  readRefreshToken,
} from "@/lib/auth/session";
import { ROUTES } from "@/lib/routes";

export async function logoutAction(): Promise<void> {
  const accessToken = await readAccessToken();
  const refreshToken = await readRefreshToken();
  if (accessToken && refreshToken) {
    // 서버에 알리지 못해도 이 브라우저에서는 로그아웃한다.
    await logout(accessToken, refreshToken).catch((error) => {
      console.error("refresh 토큰을 폐기하지 못했습니다.", error);
    });
  }
  await clearSession();
  redirect(ROUTES.login);
}
