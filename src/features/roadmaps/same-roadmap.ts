import type { RoadmapStage } from "@/lib/api/types";

export function isSameRoadmap(a: RoadmapStage[], b: RoadmapStage[]): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/** 저장하려는 로드맵(next)이 서버(current)에 이미 있는지 알려준다. 새 항목은 서버가 id를 정해서 id를 빼고 비교한다. */
export function isAlreadySaved(
  current: RoadmapStage[],
  next: RoadmapStage[],
): boolean {
  const withoutNewIds = current.map((stage, stageIndex) => ({
    ...stage,
    items: stage.items.map((item, itemIndex) =>
      next[stageIndex]?.items[itemIndex]?.itemId === null
        ? { ...item, itemId: null }
        : item,
    ),
  }));
  return isSameRoadmap(withoutNewIds, next);
}
