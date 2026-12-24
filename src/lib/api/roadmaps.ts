import "server-only";
import { apiFetch, bearer, put } from "./client";
import type { RoadmapStage } from "./types";

export async function getRoadmap(majorId: string): Promise<RoadmapStage[]> {
  const { stages } = await apiFetch<{ stages: RoadmapStage[] }>(
    `/majors/${encodeURIComponent(majorId)}/roadmap`,
    { cache: "no-store" },
  );
  // 고치지 않는 단계 번호는 뺀다.
  return stages.map(({ title, items }) => ({ title, items }));
}

/** 로드맵을 통째로 바꾼다. 빠진 항목은 학생들의 체크 기록과 함께 지워진다. */
export function updateRoadmap(
  accessToken: string,
  majorId: string,
  stages: RoadmapStage[],
): Promise<void> {
  return put(
    `/admin/majors/${encodeURIComponent(majorId)}/roadmap`,
    { stages },
    bearer(accessToken),
  );
}
