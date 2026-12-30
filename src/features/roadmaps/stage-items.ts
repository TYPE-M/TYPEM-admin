import type { RoadmapItem, RoadmapStage } from "@/lib/api/types";

/** 한 단계의 항목만 바꾼다. 다른 단계는 그대로 둔다. */
export function replaceItems(
  stages: RoadmapStage[],
  stage: RoadmapStage,
  items: RoadmapItem[],
): RoadmapStage[] {
  return stages.map((item) => (item === stage ? { ...item, items } : item));
}

/** 새 항목은 맨 아래에 넣고, 고친 항목은 원래 자리에 넣는다. */
export function putItem(
  items: RoadmapItem[],
  position: number | "new",
  next: RoadmapItem,
): RoadmapItem[] {
  return position === "new"
    ? [...items, next]
    : items.map((item, index) => (index === position ? next : item));
}

export function removeItem(
  items: RoadmapItem[],
  position: number,
): RoadmapItem[] {
  return items.filter((_, index) => index !== position);
}
