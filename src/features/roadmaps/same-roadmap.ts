import type { RoadmapStage } from "@/lib/api/types";

export function isSameRoadmap(a: RoadmapStage[], b: RoadmapStage[]): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
