"use server";

import { refresh } from "next/cache";
import { failureReason } from "@/lib/api/failure-reason";
import { getMajors, updateMajor } from "@/lib/api/majors";
import type { MajorTexts } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";
import { isSameTexts, readTexts } from "./major-texts";

/**
 * 고치기 시작할 때의 글(base)이 서버에 그대로 있을 때만 저장한다. 그 사이 바뀌었으면 conflict를 준다.
 * 관리자인지는 TYPEM-server가 확인한다.
 */
export async function saveMajorAction(
  majorId: string,
  base: MajorTexts,
  next: MajorTexts,
): Promise<"saved" | "conflict" | { failure: string }> {
  const accessToken = (await readAccessToken()) ?? "";
  try {
    // 이 화면에서 고치지 않는 값은 지금 서버에 있는 그대로 돌려보낸다.
    const { majors } = await getMajors(accessToken);
    const major = majors.find((item) => item.majorId === majorId);
    if (!major) return { failure: "없는 전공이에요." };
    if (!isSameTexts(readTexts(major), base)) {
      refresh();
      return "conflict";
    }
    await updateMajor(accessToken, majorId, {
      description: major.description,
      coreSkills: major.coreSkills,
      detail: next.detail,
      seniorAdvice: next.seniorAdvice || null,
    });
  } catch (error) {
    console.error("전공 정보를 저장하지 못했습니다.", error);
    return { failure: failureReason(error) };
  }
  // 목록의 수정한 날짜도 새로 가져온다.
  refresh();
  return "saved";
}
