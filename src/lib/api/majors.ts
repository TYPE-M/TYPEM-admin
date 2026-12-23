import "server-only";
import { apiFetch, bearer, patch } from "./client";
import type { AdminMajor, MajorTexts } from "./types";

export function getMajors(
  accessToken: string,
): Promise<{ majors: AdminMajor[] }> {
  return apiFetch("/admin/majors", {
    cache: "no-store",
    headers: bearer(accessToken),
  });
}

export function updateMajor(
  accessToken: string,
  majorId: string,
  texts: MajorTexts,
): Promise<void> {
  return patch(
    `/admin/majors/${encodeURIComponent(majorId)}`,
    texts,
    bearer(accessToken),
  );
}
