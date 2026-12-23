export const DAY = 60 * 60 * 24;

/** 브라우저의 자바스크립트가 읽을 수 없는 쿠키. maxAge는 초 단위다. */
export function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge,
  } as const;
}
