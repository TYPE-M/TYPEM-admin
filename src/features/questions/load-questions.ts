import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getQuestions } from "@/lib/api/questions";
import type { AdminQuestion } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";

/** 꺼진 문항까지 모두 준다. 불러오지 못했으면 null */
export const loadQuestions = cache(
  async (): Promise<AdminQuestion[] | null> => {
    const accessToken = await readAccessToken();
    if (!accessToken) return null;
    await connection();
    try {
      return (await getQuestions(accessToken)).questions;
    } catch (error) {
      console.error("문항을 불러오지 못했습니다.", error);
      return null;
    }
  },
);
