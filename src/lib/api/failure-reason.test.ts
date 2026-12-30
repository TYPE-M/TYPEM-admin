import { expect, it, vi } from "vitest";
import { ApiError } from "./client";
import { failureReason } from "./failure-reason";

vi.mock("server-only", () => ({}));

it.each([
  [400, "내용이 너무 길거나 잘못됐어요."],
  [401, "로그인이 끝났어요. 새 탭에서 로그인해 주세요."],
  [403, "관리자만 고칠 수 있어요."],
  [500, "잠시 후 다시 시도해 주세요."],
])("서버가 %i로 답하면 할 일을 알려준다", (status, reason) => {
  expect(failureReason(new ApiError(status, "CODE", "서버 메시지"))).toBe(
    reason,
  );
});

it("서버에 연결하지 못했으면 다시 시도하라고 알려준다", () => {
  expect(failureReason(new TypeError("fetch failed"))).toBe(
    "잠시 후 다시 시도해 주세요.",
  );
});
