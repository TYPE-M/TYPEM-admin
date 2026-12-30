import { beforeEach, expect, it, vi } from "vitest";
import { ApiError } from "./client";
import { toSaveResult } from "./save-result";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ refresh }));

beforeEach(() => refresh.mockReset());

it("다른 곳에서 먼저 저장했으면 새 내용을 불러온다", () => {
  expect(toSaveResult(new ApiError(409, "EDIT_CONFLICT", ""))).toBe("conflict");
  expect(refresh).toHaveBeenCalledOnce();
});

it("다른 오류면 이유만 주고 고치던 화면을 그대로 둔다", () => {
  expect(toSaveResult(new ApiError(403, "FORBIDDEN", ""))).toEqual({
    failure: "관리자만 고칠 수 있어요.",
  });
  expect(toSaveResult(new TypeError("fetch failed"))).toEqual({
    failure: "잠시 후 다시 시도해 주세요.",
  });
  expect(refresh).not.toHaveBeenCalled();
});
