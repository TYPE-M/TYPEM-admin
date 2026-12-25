import "server-only";
import { apiFetch, bearer, put } from "./client";
import type { Roadmap } from "./types";

export async function getRoadmap(majorId: string): Promise<Roadmap> {
  const { version, stages } = await apiFetch<Roadmap>(
    `/majors/${encodeURIComponent(majorId)}/roadmap`,
    { cache: "no-store" },
  );
  // 고치지 않는 단계 번호는 뺀다.
  return {
    version,
    stages: stages.map(({ title, items }) => ({ title, items })),
  };
}

/** 로드맵을 통째로 바꾼다. 빠진 항목은 학생들의 체크 기록과 함께 지워진다. 버전이 다르면 EDIT_CONFLICT를 던진다. */
export function updateRoadmap(
  accessToken: string,
  majorId: string,
  roadmap: Roadmap,
): Promise<void> {
  return put(
    `/admin/majors/${encodeURIComponent(majorId)}/roadmap`,
    roadmap,
    bearer(accessToken),
  );
}
