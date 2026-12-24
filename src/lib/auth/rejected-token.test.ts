import { expect, it } from "vitest";
import { findRejection, markRejected } from "./rejected-token";

const NOW = Date.UTC(2026, 0, 1);
const MINUTE = 60_000;

it("거절된 토큰은 처음 1분 동안 기다렸다가 지운다", () => {
  const mark = markRejected("old", NOW);
  expect(findRejection(mark, "old", NOW + 1_000)).toBe("recent");
  expect(findRejection(mark, "old", NOW + MINUTE)).toBe("ended");
});

it("그 사이 받은 새 토큰은 거절된 것으로 보지 않는다", () => {
  const mark = markRejected("old", NOW);
  expect(findRejection(mark, "new", NOW + 10 * MINUTE)).toBeNull();
});

it("적어 둔 값이 없으면 거절된 적이 없다", () => {
  expect(findRejection(undefined, "old", NOW)).toBeNull();
});

it("쿠키에 토큰을 그대로 적지 않는다", () => {
  expect(markRejected("secret-token", NOW)).not.toContain("secret-token");
});
