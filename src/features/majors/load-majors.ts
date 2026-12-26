import "server-only";
import { cache } from "react";
import { getMajors } from "@/lib/api/majors";
import type { AdminMajor } from "@/lib/api/types";
import { loadWithToken } from "@/lib/auth/load-with-token";

/** 서버가 정한 순서대로 전공을 준다. 불러오지 못했으면 null */
export const loadMajors = cache(
  (): Promise<AdminMajor[] | null> =>
    loadWithToken(async (accessToken) => (await getMajors(accessToken)).majors),
);
