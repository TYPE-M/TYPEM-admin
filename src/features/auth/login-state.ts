import "server-only";
import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookies";

const STATE_COOKIE = "typem_admin_login_state";
const TEN_MINUTES = 60 * 10;

export async function saveLoginState(state: string) {
  (await cookies()).set(STATE_COOKIE, state, cookieOptions(TEN_MINUTES));
}

/** 이 브라우저가 시작한 로그인인지 확인한다. 한 번 확인한 state는 다시 쓸 수 없다. */
export async function takeLoginState(state: string | null): Promise<boolean> {
  const store = await cookies();
  const saved = store.get(STATE_COOKIE)?.value;
  store.delete(STATE_COOKIE);
  return !!saved && saved === state;
}
