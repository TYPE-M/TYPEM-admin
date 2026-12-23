import { describe, expect, it } from "vitest";
import { needsRefresh } from "./token";

const NOW = 1_800_000_000_000;
const MINUTE = 60 * 1000;

function jwt(payload: object) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `header.${encoded}.signature`;
}

const expiresIn = (ms: number) => jwt({ exp: (NOW + ms) / 1000 });

describe("needsRefresh", () => {
  it("만료까지 넉넉하면 그대로 쓴다", () => {
    expect(needsRefresh(expiresIn(6 * MINUTE), NOW)).toBe(false);
  });

  it("곧 만료되거나 이미 만료됐으면 새로 받는다", () => {
    expect(needsRefresh(expiresIn(4 * MINUTE), NOW)).toBe(true);
    expect(needsRefresh(expiresIn(-MINUTE), NOW)).toBe(true);
  });

  it("토큰이 없거나 읽을 수 없으면 새로 받는다", () => {
    expect(needsRefresh(undefined, NOW)).toBe(true);
    expect(needsRefresh("broken", NOW)).toBe(true);
    expect(needsRefresh(jwt({}), NOW)).toBe(true);
  });
});
