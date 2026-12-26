import "server-only";
import { cache } from "react";
import { getQuestions } from "@/lib/api/questions";
import type { AdminQuestion } from "@/lib/api/types";
import { loadWithToken } from "@/lib/auth/load-with-token";

/** 꺼진 문항까지 모두 준다. 불러오지 못했으면 null */
export const loadQuestions = cache(
  (): Promise<AdminQuestion[] | null> =>
    loadWithToken(
      async (accessToken) => (await getQuestions(accessToken)).questions,
    ),
);
