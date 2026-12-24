import type { AdminMajor, MajorTexts } from "@/lib/api/types";

/** 관리자가 고치는 글만 꺼낸다. 없는 글은 빈 글로 본다. */
export function readTexts({
  detail,
  seniorAdvice,
}: Pick<AdminMajor, "detail" | "seniorAdvice">): MajorTexts {
  return { detail: detail ?? "", seniorAdvice: seniorAdvice ?? "" };
}

export function isSameTexts(a: MajorTexts, b: MajorTexts): boolean {
  return a.detail === b.detail && a.seniorAdvice === b.seniorAdvice;
}
