import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getMyInfo } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import type { MyInfo } from "@/lib/api/types";
import { readAccessToken } from "./session";

/** 로그인한 사용자를 준다. 로그인하지 않았으면 null, 서버 오류면 "failed" */
export const loadViewer = cache(async (): Promise<MyInfo | null | "failed"> => {
  // 미리 렌더링할 때 cookies()가 던지는 신호를 잡지 않도록 try 밖에서 읽는다.
  const accessToken = await readAccessToken();
  if (!accessToken) return null;
  // 미리 불러올 때는 요청하지 않고, 실제로 화면을 열 때까지 기다린다.
  await connection();
  try {
    return await getMyInfo(accessToken);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    console.error("내 정보를 불러오지 못했습니다.", error);
    return "failed";
  }
});
