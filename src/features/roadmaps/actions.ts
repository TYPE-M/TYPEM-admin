"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { failureReason } from "@/lib/api/failure-reason";
import { getRoadmap, updateRoadmap } from "@/lib/api/roadmaps";
import type { RoadmapStage } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";
import type { Failure } from "@/lib/request-failure";
import { isAlreadySaved, isSameRoadmap } from "./same-roadmap";

/**
 * 고치기 시작할 때의 로드맵(base)이 서버에 그대로 있을 때만 저장한다. 그 사이 바뀌었으면 conflict를 준다.
 * 관리자인지는 TYPEM-server가 확인한다.
 */
export async function saveRoadmapAction(
  majorId: string,
  base: RoadmapStage[],
  stages: RoadmapStage[],
): Promise<"saved" | "conflict" | Failure> {
  try {
    const current = await getRoadmap(majorId);
    if (isSameRoadmap(current.stages, base)) {
      // 확인한 뒤 저장하기 전에 바뀌는 경우는 서버가 버전으로 막는다.
      await updateRoadmap((await readAccessToken()) ?? "", majorId, {
        version: current.version,
        stages,
      });
    } else if (!isAlreadySaved(current.stages, stages)) {
      // 그대로 덮어쓰면 다른 관리자가 추가한 항목이 학생들의 체크 기록과 함께 지워진다.
      refresh();
      return "conflict";
    }
    // 지난번에 저장은 됐는데 응답만 받지 못했으면 다시 보내지 않고 저장한 것으로 본다.
  } catch (error) {
    console.error("로드맵을 저장하지 못했습니다.", error);
    if (error instanceof ApiError && error.code === "EDIT_CONFLICT") {
      refresh();
      return "conflict";
    }
    return { failure: failureReason(error) };
  }
  // 새 항목의 id를 받아야 다음에 저장할 때 체크 기록이 남는다.
  refresh();
  return "saved";
}
