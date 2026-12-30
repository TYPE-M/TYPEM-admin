"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { failureReason } from "@/lib/api/failure-reason";
import { getMajors, updateMajor } from "@/lib/api/majors";
import type { MajorTexts } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";
import type { Failure } from "@/lib/request-failure";
import { isSameTexts, readTexts } from "./major-texts";

/**
 * 고치기 시작할 때의 글(base)이 서버에 그대로 있을 때만 저장한다. 그 사이 바뀌었으면 conflict를 준다.
 * 관리자인지는 TYPEM-server가 확인한다.
 */
export async function saveMajorAction(
  majorId: string,
  base: MajorTexts,
  next: MajorTexts,
): Promise<"saved" | "conflict" | Failure> {
  const accessToken = (await readAccessToken()) ?? "";
  try {
    // 이 화면에서 고치지 않는 값은 지금 서버에 있는 그대로 돌려보낸다.
    const { majors } = await getMajors(accessToken);
    const major = majors.find((item) => item.majorId === majorId);
    if (!major) return { failure: "없는 전공이에요." };
    const current = readTexts(major);
    if (isSameTexts(current, base)) {
      await updateMajor(accessToken, majorId, {
        description: major.description,
        coreSkills: major.coreSkills,
        detail: next.detail,
        seniorAdvice: next.seniorAdvice || null,
        // 확인한 뒤 저장하기 전에 바뀌는 경우는 서버가 버전으로 막는다.
        version: major.version,
      });
    } else if (!isSameTexts(current, next)) {
      refresh();
      return "conflict";
    }
    // 지난번에 저장은 됐는데 응답만 받지 못했으면 다시 보내지 않고 저장한 것으로 본다.
  } catch (error) {
    console.error("전공 정보를 저장하지 못했습니다.", error);
    if (error instanceof ApiError && error.code === "EDIT_CONFLICT") {
      refresh();
      return "conflict";
    }
    return { failure: failureReason(error) };
  }
  // 목록의 수정한 날짜도 새로 가져온다.
  refresh();
  return "saved";
}
