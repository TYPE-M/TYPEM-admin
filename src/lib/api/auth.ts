import "server-only";
import { apiFetch, bearer, post } from "./client";
import type { MyInfo, Tokens } from "./types";

// 학생용 웹과 돌아올 주소가 달라서, 어느 웹의 로그인인지 서버에 알린다.
const CLIENT = "ADMIN";

/** state는 DataGSM에서 돌아왔을 때 받은 값과 비교한다. */
export function getAuthorizeUrl(): Promise<{ url: string; state: string }> {
  return apiFetch(`/auth/datagsm/authorize-url?client=${CLIENT}`, {
    cache: "no-store",
  });
}

export function login(code: string): Promise<Tokens> {
  return post("/auth/datagsm/callback", { code, client: CLIENT });
}

/** 보낸 refresh 토큰은 더 쓸 수 없다. */
export function refresh(refreshToken: string): Promise<Tokens> {
  return post("/auth/refresh", { refreshToken });
}

export function logout(accessToken: string, refreshToken: string) {
  return post<void>("/auth/logout", { refreshToken }, bearer(accessToken));
}

export function getMyInfo(accessToken: string): Promise<MyInfo> {
  return apiFetch("/users/me", {
    cache: "no-store",
    headers: bearer(accessToken),
  });
}
