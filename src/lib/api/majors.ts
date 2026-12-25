import "server-only";
import { apiFetch, bearer, put } from "./client";
import type { AdminMajor } from "./types";

export function getMajors(
  accessToken: string,
): Promise<{ majors: AdminMajor[] }> {
  return apiFetch("/admin/majors", {
    cache: "no-store",
    headers: bearer(accessToken),
  });
}

/** 전공 정보를 통째로 바꾼다. 고치지 않은 값도 같이 보내야 한다. 버전이 다르면 EDIT_CONFLICT를 던진다. */
export function updateMajor(
  accessToken: string,
  majorId: string,
  major: Pick<
    AdminMajor,
    "description" | "detail" | "coreSkills" | "seniorAdvice" | "version"
  >,
): Promise<void> {
  return put(
    `/admin/majors/${encodeURIComponent(majorId)}`,
    major,
    bearer(accessToken),
  );
}
