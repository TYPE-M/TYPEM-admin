import "server-only";
import { ApiError } from "./client";

/** 저장하지 못한 이유를 관리자에게 보여줄 문장으로 바꾼다. */
export function failureReason(error: unknown): string {
  const status = error instanceof ApiError ? error.status : 0;
  if (status === 400) return "내용이 너무 길거나 잘못됐어요.";
  if (status === 401) return "로그인이 끝났어요. 새 탭에서 로그인해 주세요.";
  if (status === 403) return "관리자만 고칠 수 있어요.";
  return "잠시 후 다시 시도해 주세요.";
}
