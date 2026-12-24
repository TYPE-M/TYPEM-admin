import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { config, proxy } from "./proxy";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ cookies: vi.fn() }));

const MINUTE = 60_000;
const fetchMock = vi.fn<typeof fetch>();

function open(cookies: Record<string, string>) {
  const cookie = Object.entries(cookies)
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
  return proxy(new NextRequest("http://web.test/", { headers: { cookie } }));
}

const rejected = async () =>
  Response.json({ code: "INVALID_REFRESH_TOKEN" }, { status: 401 });

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  fetchMock.mockReset();
});

it("거절된 토큰은 다시 보내지 않고, 1분이 지나면 쿠키를 지운다", async () => {
  fetchMock.mockImplementation(rejected);
  const first = await open({ typem_admin_refresh: "a" });
  // 다른 요청이 저장한 새 토큰을 지우지 않도록 처음에는 적어 두기만 한다.
  expect(first.cookies.get("typem_admin_refresh")).toBeUndefined();
  const mark = first.cookies.get("typem_admin_rejected")!.value;

  vi.advanceTimersByTime(MINUTE / 2);
  const second = await open({
    typem_admin_refresh: "a",
    typem_admin_rejected: mark,
  });
  expect(second.cookies.getAll()).toEqual([]);

  vi.advanceTimersByTime(MINUTE);
  const third = await open({
    typem_admin_refresh: "a",
    typem_admin_rejected: mark,
  });
  expect(third.cookies.get("typem_admin_refresh")?.value).toBe("");
  expect(third.cookies.get("typem_admin_access")?.value).toBe("");
  expect(fetchMock).toHaveBeenCalledOnce();
});

it("그 사이 새 토큰을 받았으면 새 토큰으로 갱신한다", async () => {
  fetchMock.mockImplementation(rejected);
  const first = await open({ typem_admin_refresh: "b" });
  const mark = first.cookies.get("typem_admin_rejected")!.value;

  vi.advanceTimersByTime(2 * MINUTE);
  fetchMock.mockImplementation(async () =>
    Response.json({ accessToken: "access", refreshToken: "d" }),
  );
  const response = await open({
    typem_admin_refresh: "c",
    typem_admin_rejected: mark,
  });
  expect(response.cookies.get("typem_admin_refresh")?.value).toBe("d");
});

it("일시적인 오류면 쿠키를 그대로 두고 다음에 다시 갱신한다", async () => {
  fetchMock.mockImplementation(async () => new Response(null, { status: 503 }));
  expect((await open({ typem_admin_refresh: "e" })).cookies.getAll()).toEqual(
    [],
  );

  vi.advanceTimersByTime(MINUTE);
  await open({ typem_admin_refresh: "e" });
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

it("늦게 온 응답을 기다리는 동안 같은 토큰을 다시 보내지 않는다", async () => {
  let respond: (response: Response) => void = () => {};
  fetchMock.mockReturnValue(
    new Promise((resolve) => {
      respond = resolve;
    }),
  );
  const first = open({ typem_admin_refresh: "f" });
  vi.advanceTimersByTime(MINUTE / 3);
  const second = open({ typem_admin_refresh: "f" });
  respond(Response.json({ accessToken: "access", refreshToken: "g" }));

  for (const response of await Promise.all([first, second])) {
    expect(response.cookies.get("typem_admin_refresh")?.value).toBe("g");
  }
  expect(fetchMock).toHaveBeenCalledOnce();
});

it("로그인하고 돌아온 요청에서는 쿠키를 바꾸지 않는다", () => {
  const matches = (url: string) =>
    unstable_doesMiddlewareMatch({
      config,
      url,
      cookies: { typem_admin_refresh: "a" },
    });
  expect(matches("/auth/callback?code=a&state=b")).toBe(false);
  expect(matches("/")).toBe(true);
  expect(matches("/questions")).toBe(true);
});
