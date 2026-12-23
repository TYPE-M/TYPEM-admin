"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { updateMajor } from "@/lib/api/majors";
import type { MajorTexts } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";

/** 저장했으면 null, 실패했으면 이유를 준다. 관리자인지는 TYPEM-server가 확인한다. */
export async function saveMajorAction(
  majorId: string,
  { detail, seniorAdvice }: MajorTexts,
): Promise<string | null> {
  const accessToken = await readAccessToken();
  if (!accessToken) return failureReason(401);
  try {
    await updateMajor(accessToken, majorId, { detail, seniorAdvice });
  } catch (error) {
    console.error("전공 정보를 저장하지 못했습니다.", error);
    return failureReason(error instanceof ApiError ? error.status : 0);
  }
  // 목록의 수정한 날짜도 새로 가져온다.
  refresh();
  return null;
}

function failureReason(status: number): string {
  if (status === 400) return "내용이 너무 길거나 잘못됐어요.";
  if (status === 401) return "로그인이 끝났어요. 새 탭에서 로그인해 주세요.";
  if (status === 403) return "관리자만 고칠 수 있어요.";
  return "잠시 후 다시 시도해 주세요.";
}
