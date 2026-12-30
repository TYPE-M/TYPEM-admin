import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { loadRoadmap } from "./load-roadmap";

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));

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
});

it("고치지 않는 단계 번호를 빼고 단계만 준다", async () => {
  fetchMock.mockResolvedValue(
    Response.json({
      version: 1,
      stages: [{ stage: 1, title: "기초", items: [] }],
    }),
  );
  await expect(loadRoadmap("ai")).resolves.toEqual([
    { title: "기초", items: [] },
  ]);
});

it("불러오지 못하면 빈 로드맵과 구분되게 null을 준다", async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 503 }));
  await expect(loadRoadmap("ai")).resolves.toBeNull();
});
