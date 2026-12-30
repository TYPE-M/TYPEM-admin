import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/client";
import { loadViewer } from "./viewer";

const session = vi.hoisted(() => ({ readAccessToken: vi.fn() }));
const auth = vi.hoisted(() => ({ getMyInfo: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("./session", () => session);
vi.mock("@/lib/api/auth", () => auth);

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  session.readAccessToken.mockResolvedValue("token");
});

afterEach(() => {
  vi.restoreAllMocks();
  auth.getMyInfo.mockReset();
});

it("로그인했으면 내 정보를 준다", async () => {
  const info = { name: null, role: "ADMIN" };
  auth.getMyInfo.mockResolvedValue(info);
  await expect(loadViewer()).resolves.toEqual(info);
  expect(auth.getMyInfo).toHaveBeenCalledWith("token");
});

it("토큰이 없으면 요청하지 않고 null을 준다", async () => {
  session.readAccessToken.mockResolvedValue(undefined);
  await expect(loadViewer()).resolves.toBeNull();
  expect(auth.getMyInfo).not.toHaveBeenCalled();
});

it("서버가 토큰을 거절하면 로그인하지 않은 것으로 본다", async () => {
  auth.getMyInfo.mockRejectedValue(new ApiError(401, "CODE", ""));
  await expect(loadViewer()).resolves.toBeNull();
});

it("서버 오류는 로그인하지 않은 것과 구분한다", async () => {
  auth.getMyInfo.mockRejectedValue(new ApiError(500, "CODE", ""));
  await expect(loadViewer()).resolves.toBe("failed");
});
