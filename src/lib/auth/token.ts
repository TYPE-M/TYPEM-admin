const REFRESH_BEFORE_MS = 5 * 60 * 1000;

/**
 * access 토큰을 새로 받아야 하는지 알려준다.
 * 만료되기 전에 미리 바꿔야, 갱신이 실패하거나 겹쳐도 로그인이 풀려 보이지 않는다.
 */
export function needsRefresh(
  accessToken: string | undefined,
  now = Date.now(),
): boolean {
  const expiresAt = accessToken && readExpiry(accessToken);
  return !expiresAt || expiresAt - now < REFRESH_BEFORE_MS;
}

/** 서명은 확인하지 않는다. 토큰이 올바른지는 TYPEM-server가 판단한다. */
function readExpiry(jwt: string): number | null {
  try {
    const [, payload = ""] = jwt.split(".");
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof exp === "number" ? exp * 1000 : null;
  } catch {
    return null;
  }
}
