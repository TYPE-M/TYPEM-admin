"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { failureReason } from "@/lib/api/failure-reason";
import {
  createQuestion,
  deleteQuestion,
  updateQuestion,
} from "@/lib/api/questions";
import type { QuestionChanges } from "@/lib/api/types";
import { readAccessToken } from "@/lib/auth/session";

/** 아래 액션들은 저장했으면 null, 실패했으면 이유를 준다. 관리자인지는 TYPEM-server가 확인한다. */
export async function createQuestionAction(question: {
  majorId: string;
  text: string;
}): Promise<string | null> {
  return save((accessToken) => createQuestion(accessToken, question));
}

export async function updateQuestionAction(
  questionId: string,
  changes: QuestionChanges,
): Promise<string | null> {
  return save((accessToken) =>
    updateQuestion(accessToken, questionId, changes),
  );
}

export async function deleteQuestionAction(
  questionId: string,
): Promise<string | null> {
  return save((accessToken) => deleteQuestion(accessToken, questionId));
}

async function save(
  request: (accessToken: string) => Promise<void>,
): Promise<string | null> {
  try {
    await request((await readAccessToken()) ?? "");
  } catch (error) {
    console.error("문항을 저장하지 못했습니다.", error);
    if (error instanceof ApiError && error.status === 409) {
      return "검사에 쓰는 문항이 모자라게 돼요. 전공마다 2개, 일반 전공과 기능반은 각각 20개 이상 켜져 있어야 해요.";
    }
    return failureReason(error);
  }
  refresh();
  return null;
}
