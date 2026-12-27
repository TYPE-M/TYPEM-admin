import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/client";
import { loadWithToken } from "./load-with-token";

const session = vi.hoisted(() => ({ readAccessToken: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: (path: string) => {
    throw new Error(`이동: ${path}`);
  },
}));
vi.mock("./session", () => session);

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  session.readAccessToken.mockResolvedValue("token");
});

afterEach(() => {
  vi.restoreAllMocks();
});

function fail(status: number) {
  return async () => {
    throw new ApiError(status, "CODE", "이유");
  };
}

it("토큰을 넘겨서 불러온 값을 준다", async () => {
  await expect(loadWithToken(async (token) => [token])).resolves.toEqual([
    "token",
  ]);
});

it("토큰이 없으면 요청하지 않고 로그인 화면으로 보낸다", async () => {
  session.readAccessToken.mockResolvedValue(undefined);
  const load = vi.fn();
  await expect(loadWithToken(load)).rejects.toThrow("이동: /login");
  expect(load).not.toHaveBeenCalled();
});

it("서버가 토큰을 거절하면 로그인 화면으로 보낸다", async () => {
  await expect(loadWithToken(fail(401))).rejects.toThrow("이동: /login");
});

it("서버 오류는 로그인이 끝난 것으로 보지 않는다", async () => {
  await expect(loadWithToken(fail(500))).resolves.toBeNull();
});
