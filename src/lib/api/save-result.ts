import "server-only";
import { refresh } from "next/cache";
import type { Failure } from "@/lib/request-failure";
import { ApiError } from "./client";
import { failureReason } from "./failure-reason";

/** conflict는 고치는 사이 다른 곳에서 먼저 저장했다는 뜻이다. */
export type SaveResult = "saved" | "conflict" | Failure;

/** 저장하다 난 오류를 결과로 바꾼다. 다른 곳에서 먼저 저장했으면 새 내용도 불러온다. */
export function toSaveResult(error: unknown): SaveResult {
  if (error instanceof ApiError && error.code === "EDIT_CONFLICT") {
    refresh();
    return "conflict";
  }
  return { failure: failureReason(error) };
}
