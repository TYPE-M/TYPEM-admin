import { afterEach, expect, it, vi } from "vitest";
import { cookieOptions, DAY } from "./cookies";

afterEach(() => {
  vi.unstubAllEnvs();
});

it("브라우저의 자바스크립트가 읽을 수 없게 한다", () => {
  expect(cookieOptions(DAY)).toMatchObject({
    httpOnly: true,
    sameSite: "lax",
    maxAge: 86_400,
  });
});

it("배포한 곳에서는 https로만 보낸다", () => {
  vi.stubEnv("NODE_ENV", "production");
  expect(cookieOptions(DAY).secure).toBe(true);
});

it("http로 여는 개발 서버에서도 쿠키를 쓸 수 있게 한다", () => {
  vi.stubEnv("NODE_ENV", "development");
  expect(cookieOptions(DAY).secure).toBe(false);
});
