import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { deleteQuestionAction, updateQuestionAction } from "./actions";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ refresh }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => ({ value: "access" }) }),
}));

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  fetchMock.mockReset();
  refresh.mockReset();
});

it("이미 삭제된 문항이면 목록을 새로 불러온다", async () => {
  fetchMock.mockImplementation(async () =>
    Response.json({ code: "QUESTION_NOT_FOUND" }, { status: 404 }),
  );
  await expect(updateQuestionAction("a", { active: false })).resolves.toBe(
    "gone",
  );
  await expect(deleteQuestionAction("a")).resolves.toBe("gone");
  expect(refresh).toHaveBeenCalledTimes(2);
});

it("다른 오류면 목록을 그대로 두고 이유를 준다", async () => {
  fetchMock.mockImplementation(async () => new Response(null, { status: 503 }));
  await expect(updateQuestionAction("a", { active: false })).resolves.toEqual({
    failure: "잠시 후 다시 시도해 주세요.",
  });
  expect(refresh).not.toHaveBeenCalled();
});
