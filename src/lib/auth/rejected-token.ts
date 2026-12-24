import { createHash } from "node:crypto";

/**
 * 이 시간이 지나도 같은 토큰을 보내면 정말 끝난 로그인으로 본다.
 * 그 전에는 다른 서버가 먼저 갱신해서 새 토큰을 보내는 중일 수 있다.
 */
const GRACE_MS = 60_000;

/** 서버가 거절한 refresh 토큰을 쿠키에 적어 둘 값. 토큰은 알아볼 수 없게 바꾼다. */
export function markRejected(refreshToken: string, now = Date.now()): string {
  return `${digest(refreshToken)}.${now}`;
}

/**
 * 이 refresh 토큰이 전에 거절됐는지 알려준다.
 * "recent"면 다시 갱신하지 않고 기다리고, "ended"면 지워도 된다.
 * 그 사이 새 토큰을 받았으면 적어 둔 값과 달라서 null이다.
 */
export function findRejection(
  mark: string | undefined,
  refreshToken: string,
  now = Date.now(),
): "recent" | "ended" | null {
  const [rejected, rejectedAt] = mark?.split(".") ?? [];
  if (rejected !== digest(refreshToken)) return null;
  return now - Number(rejectedAt) < GRACE_MS ? "recent" : "ended";
}

function digest(refreshToken: string): string {
  return createHash("sha256").update(refreshToken).digest("base64url");
}
