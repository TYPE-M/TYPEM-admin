import "server-only";
import { apiFetch, bearer, put } from "./client";
import type { RoadmapStage } from "./types";

export function getRoadmap(
  majorId: string,
): Promise<{ stages: RoadmapStage[] }> {
  return apiFetch(`/majors/${encodeURIComponent(majorId)}/roadmap`, {
    cache: "no-store",
  });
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
