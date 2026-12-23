import "server-only";
import { connection } from "next/server";
import { getRoadmap } from "@/lib/api/roadmaps";
import type { RoadmapStage } from "@/lib/api/types";

/** 불러오지 못했으면 null */
export async function loadRoadmap(
  majorId: string,
): Promise<RoadmapStage[] | null> {
  await connection();
  try {
    const { stages } = await getRoadmap(majorId);
    return stages.map(({ title, items }) => ({ title, items }));
  } catch (error) {
    console.error("로드맵을 불러오지 못했습니다.", error);
    return null;
  }
}
