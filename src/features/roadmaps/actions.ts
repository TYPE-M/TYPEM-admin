"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { failureReason } from "@/lib/api/failure-reason";
import { updateRoadmap } from "@/lib/api/roadmaps";
import type { RoadmapStage } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";

/** 저장했으면 null, 실패했으면 이유를 준다. 관리자인지는 TYPEM-server가 확인한다. */
export async function saveRoadmapAction(
  majorId: string,
  stages: RoadmapStage[],
): Promise<string | null> {
  try {
    await updateRoadmap((await readAccessToken()) ?? "", majorId, stages);
  } catch (error) {
    console.error("로드맵을 저장하지 못했습니다.", error);
    if (error instanceof ApiError && error.code === "ROADMAP_ITEM_NOT_FOUND") {
      return "다른 사람이 먼저 항목을 지웠어요. 새로고침한 뒤 다시 고쳐 주세요.";
    }
    return failureReason(error);
  }
  // 새 항목의 id를 받아야 다음에 저장할 때 체크 기록이 남는다.
  refresh();
  return null;
}
