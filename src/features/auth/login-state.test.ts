import { beforeEach, expect, it, vi } from "vitest";
import { saveLoginState, takeLoginState } from "./login-state";

const jar = vi.hoisted(() => new Map<string, string>());
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => jar.has(name) && { value: jar.get(name) },
    set: (name: string, value: string) => jar.set(name, value),
    delete: (name: string) => jar.delete(name),
  }),
}));

beforeEach(() => jar.clear());

it("이 브라우저가 시작한 로그인만 받아들인다", async () => {
  await saveLoginState("mine");
  await expect(takeLoginState("mine")).resolves.toBe(true);
});

it("다른 사람이 만든 주소로 들어오면 거절한다", async () => {
  await saveLoginState("mine");
  await expect(takeLoginState("forged")).resolves.toBe(false);
});

it("시작한 적이 없으면 state가 비어 있어도 거절한다", async () => {
  await expect(takeLoginState(null)).resolves.toBe(false);
  await expect(takeLoginState("")).resolves.toBe(false);
});

it("한 번 쓴 state는 다시 쓸 수 없다", async () => {
  await saveLoginState("mine");
  await takeLoginState("mine");
  await expect(takeLoginState("mine")).resolves.toBe(false);
});
