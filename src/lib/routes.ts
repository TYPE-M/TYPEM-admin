/** 로그인하지 못한 이유를 로그인 화면에 알리는 주소 값 */
export const LOGIN_PARAM = "failed";
export type LoginFailure = "cancelled" | "error";

export const ROUTES = {
  home: "/",
  login: "/login",
  loginFailed: (failure: LoginFailure) => `/login?${LOGIN_PARAM}=${failure}`,
  startLogin: "/login/start",
  questions: "/questions",
  majors: "/majors",
  major: (majorId: string) => `/majors/${encodeURIComponent(majorId)}`,
  roadmaps: "/roadmaps",
  roadmap: (majorId: string) => `/roadmaps/${encodeURIComponent(majorId)}`,
};
