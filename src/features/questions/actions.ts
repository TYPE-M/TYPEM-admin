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
import type { Failure } from "@/lib/request-failure";

/** gone은 다른 곳에서 이미 삭제된 문항이라는 뜻이다. */
export type QuestionResult = "saved" | "gone" | Failure;

/** 관리자인지는 TYPEM-server가 확인한다. */
export async function createQuestionAction(question: {
  majorId: string;
  text: string;
}): Promise<QuestionResult> {
  return save((accessToken) => createQuestion(accessToken, question));
}

export async function updateQuestionAction(
  questionId: string,
  changes: QuestionChanges,
): Promise<QuestionResult> {
  return save((accessToken) =>
    updateQuestion(accessToken, questionId, changes),
  );
}

export async function deleteQuestionAction(
  questionId: string,
): Promise<QuestionResult> {
  return save((accessToken) => deleteQuestion(accessToken, questionId));
}

async function save(
  request: (accessToken: string) => Promise<void>,
): Promise<QuestionResult> {
  try {
    await request((await readAccessToken()) ?? "");
  } catch (error) {
    console.error("문항을 저장하지 못했습니다.", error);
    if (error instanceof ApiError && error.code === "QUESTION_NOT_FOUND") {
      // 목록에 남아 있는 문항을 없앤다.
      refresh();
      return "gone";
    }
    if (error instanceof ApiError && error.status === 409) {
      return {
        failure:
          "검사에 쓰는 문항이 모자라게 돼요. 전공마다 2개, 일반 전공과 기능반은 각각 20개 이상 켜져 있어야 해요.",
      };
    }
    return { failure: failureReason(error) };
  }
  refresh();
  return "saved";
}
