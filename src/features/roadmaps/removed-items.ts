import type { RoadmapItem, RoadmapStage } from "@/lib/api/types";

/** 저장하면 서버에서 지워지는 항목 */
export function findRemovedItems(
  saved: RoadmapStage[],
  next: RoadmapStage[],
): RoadmapItem[] {
  const kept = new Set(
    next.flatMap(({ items }) => items.map(({ itemId }) => itemId)),
  );
  return saved
    .flatMap(({ items }) => items)
    .filter(({ itemId }) => !kept.has(itemId));
}
