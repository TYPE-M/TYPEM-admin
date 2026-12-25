import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { refresh } from "./auth";
import { apiFetch, TIMEOUT_MS } from "./client";
import { getMajors } from "./majors";
import { deleteQuestion } from "./questions";

vi.mock("server-only", () => ({}));

const timeout = vi.spyOn(AbortSignal, "timeout");

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  timeout.mockReset();
});

it("서버가 응답하지 않으면 정한 시간 뒤에 실패한다", async () => {
  const stopped = new AbortController();
  timeout.mockReturnValue(stopped.signal);
  // 실제 fetch처럼 signal이 끝날 때만 실패한다.
  vi.stubGlobal(
    "fetch",
    (_url: string, { signal }: { signal: AbortSignal }) =>
      new Promise((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason));
      }),
  );

  const request = apiFetch("/admin/majors");
  stopped.abort(new DOMException("", "TimeoutError"));
  await expect(request).rejects.toMatchObject({ name: "TimeoutError" });
});

it("저장하거나 토큰을 바꾸는 요청은 더 오래 기다린다", async () => {
  vi.stubGlobal("fetch", async () => Response.json({}));

  await getMajors("access");
  await refresh("refresh");
  await deleteQuestion("access", "question");
  expect(timeout.mock.calls.flat()).toEqual([
    TIMEOUT_MS.read,
    TIMEOUT_MS.write,
    TIMEOUT_MS.write,
  ]);
});
