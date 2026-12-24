import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { saveMajorAction } from "./actions";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ refresh }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => ({ value: "access" }) }),
}));

const fetchMock = vi.fn<typeof fetch>();
const MAJOR = {
  majorId: "ai",
  description: "한 줄 소개",
  detail: "설명",
  coreSkills: ["Python"],
  seniorAdvice: null,
};

const findSave = () =>
  fetchMock.mock.calls.find(([, init]) => init?.method === "PUT");

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockImplementation(async (_url, init) =>
    init?.method === "PUT"
      ? new Response()
      : Response.json({ majors: [MAJOR] }),
  );
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  fetchMock.mockReset();
  refresh.mockReset();
});

it("그 사이 바뀌지 않았으면 고치지 않은 값과 함께 저장한다", async () => {
  const base = { detail: "설명", seniorAdvice: "" };
  await expect(
    saveMajorAction("ai", base, { ...base, detail: "새 설명" }),
  ).resolves.toBe("saved");
  expect(JSON.parse(findSave()?.[1]?.body as string)).toEqual({
    description: "한 줄 소개",
    detail: "새 설명",
    coreSkills: ["Python"],
    seniorAdvice: null,
  });
});

it("다른 관리자가 먼저 고쳤으면 저장하지 않고 새 내용을 불러온다", async () => {
  const base = { detail: "예전 설명", seniorAdvice: "" };
  await expect(
    saveMajorAction("ai", base, { ...base, seniorAdvice: "조언" }),
  ).resolves.toBe("conflict");
  expect(findSave()).toBeUndefined();
  expect(refresh).toHaveBeenCalledOnce();
});

it("지난번 저장의 응답만 받지 못했으면 다시 저장하지 않고 저장한 것으로 본다", async () => {
  const base = { detail: "예전 설명", seniorAdvice: "" };
  await expect(
    saveMajorAction("ai", base, { ...base, detail: "설명" }),
  ).resolves.toBe("saved");
  expect(findSave()).toBeUndefined();
  expect(refresh).toHaveBeenCalledOnce();
});
