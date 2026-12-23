import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getMajors } from "@/lib/api/majors";
import type { AdminMajor } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";

/** 서버가 정한 순서대로 전공을 준다. 불러오지 못했으면 null */
export const loadMajors = cache(async (): Promise<AdminMajor[] | null> => {
  const accessToken = await readAccessToken();
  if (!accessToken) return null;
  await connection();
  try {
    return (await getMajors(accessToken)).majors;
  } catch (error) {
    console.error("전공 목록을 불러오지 못했습니다.", error);
    return null;
  }
});
