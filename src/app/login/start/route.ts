import { redirect } from "next/navigation";
import { connection } from "next/server";
import { saveLoginState } from "@/features/auth/login-state";
import { getAuthorizeUrl } from "@/lib/api/auth";
import { ROUTES } from "@/lib/routes";

/** DataGSM 로그인 화면으로 보낸다. */
export async function GET() {
  await connection();
  const authorize = await getAuthorizeUrl().catch((error) => {
    console.error("DataGSM 로그인 주소를 받지 못했습니다.", error);
    return null;
  });
  if (!authorize) redirect(ROUTES.loginFailed("error"));
  await saveLoginState(authorize.state);
  redirect(authorize.url);
}
