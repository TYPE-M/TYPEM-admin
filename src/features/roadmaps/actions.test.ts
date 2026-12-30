import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { RoadmapStage } from "@/lib/api/types";
import { saveRoadmapAction } from "./actions";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ refresh }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => ({ value: "access" }) }),
}));

const fetchMock = vi.fn<typeof fetch>();

const roadmap = (...texts: string[]): RoadmapStage[] => [
  {
    title: "기초",
    items: texts.map((text) => ({ itemId: text, text, resource: null })),
  },
];

/** 서버에 있는 로드맵과, 저장 요청에 줄 응답을 정한다. */
function serve(stages: RoadmapStage[], saved = new Response()) {
  fetchMock.mockImplementation(async (_url, init) =>
    init?.method === "PUT"
      ? saved
      : Response.json({
          version: 7,
          stages: stages.map((stage, index) => ({
            stage: index + 1,
            ...stage,
          })),
        }),
  );
}

const findSaves = () =>
  fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT");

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

it("그 사이 바뀌지 않았으면 읽은 버전과 함께 저장한다", async () => {
  serve(roadmap("a"));
  await expect(
    saveRoadmapAction("ai", roadmap("a"), roadmap("a", "b")),
  ).resolves.toBe("saved");
  expect(findSaves()).toHaveLength(1);
  expect(JSON.parse(findSaves()[0]?.[1]?.body as string)).toEqual({
    version: 7,
    stages: roadmap("a", "b"),
  });
});

it("다른 관리자가 항목을 추가했으면 저장하지 않고 새 내용을 불러온다", async () => {
  serve(roadmap("a", "c"));
  await expect(
    saveRoadmapAction("ai", roadmap("a"), roadmap("a", "b")),
  ).resolves.toBe("conflict");
  expect(findSaves()).toHaveLength(0);
  expect(refresh).toHaveBeenCalledOnce();
});

it("지난번 저장의 응답만 받지 못했으면 다시 저장하지 않고 저장한 것으로 본다", async () => {
  serve(roadmap("a", "b"));
  const next = roadmap("a", "b").map((stage) => ({
    ...stage,
    items: stage.items.map((item) =>
      item.text === "b" ? { ...item, itemId: null } : item,
    ),
  }));
  await expect(saveRoadmapAction("ai", roadmap("a"), next)).resolves.toBe(
    "saved",
  );
  expect(findSaves()).toHaveLength(0);
  // 새 항목의 id를 받아야 한다.
  expect(refresh).toHaveBeenCalledOnce();
});

it("내용이 같아도 원래 있던 항목이 다른 항목으로 바뀌었으면 저장하지 않는다", async () => {
  serve(
    roadmap("a").map((stage) => ({
      ...stage,
      items: stage.items.map((item) => ({ ...item, itemId: "new" })),
    })),
  );
  await expect(
    saveRoadmapAction("ai", roadmap("a", "b"), roadmap("a")),
  ).resolves.toBe("conflict");
  expect(findSaves()).toHaveLength(0);
});

it("확인한 직후에 다른 관리자가 저장했으면 새 내용을 불러온다", async () => {
  serve(
    roadmap("a"),
    Response.json({ code: "EDIT_CONFLICT" }, { status: 409 }),
  );
  await expect(
    saveRoadmapAction("ai", roadmap("a"), roadmap("a", "b")),
  ).resolves.toBe("conflict");
  expect(refresh).toHaveBeenCalledOnce();
});
