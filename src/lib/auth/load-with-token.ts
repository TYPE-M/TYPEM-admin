import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { ApiError } from "@/lib/api/client";
import { ROUTES } from "@/lib/routes";
import { readAccessToken } from "./session";

/**
 * 관리자 데이터를 불러온다. 로그인이 끝났으면 로그인 화면으로 보내고, 서버 오류면 null을 준다.
 * 레이아웃은 화면을 옮길 때 로그인을 다시 확인하지 않아서 데이터를 불러올 때 확인한다.
 */
export async function loadWithToken<T>(
  load: (accessToken: string) => Promise<T>,
): Promise<T | null> {
  // 미리 렌더링할 때 cookies()가 던지는 신호를 잡지 않도록 try 밖에서 읽는다.
  const accessToken = await readAccessToken();
  if (!accessToken) redirect(ROUTES.login);
  // 미리 불러올 때는 요청하지 않고, 실제로 화면을 열 때까지 기다린다.
  await connection();
  try {
    return await load(accessToken);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(ROUTES.login);
    }
    console.error("관리자 데이터를 불러오지 못했습니다.", error);
    return null;
  }
}
