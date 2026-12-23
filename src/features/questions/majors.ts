import type { AdminMajor, Track } from "@/lib/api/types";

export type MajorOption = Pick<AdminMajor, "majorId" | "name" | "track">;

/** 일반 전공과 기능반 중 무엇이 맞는지 알아보는 공통 문항의 이름 */
export function commonLabel(track: Track): string {
  return track === "GENERAL" ? "공통 · 일반 전공" : "공통 · 기능반";
}
