import "server-only";
import { apiFetch, bearer, patch, post } from "./client";
import type { AdminQuestion, QuestionChanges } from "./types";

export function getQuestions(
  accessToken: string,
): Promise<{ questions: AdminQuestion[] }> {
  return apiFetch("/admin/questions", {
    cache: "no-store",
    headers: bearer(accessToken),
  });
}

/** 켜진 상태로 추가된다. */
export function createQuestion(
  accessToken: string,
  question: { majorId: string; text: string },
): Promise<void> {
  return post("/admin/questions", question, bearer(accessToken));
}

export function updateQuestion(
  accessToken: string,
  questionId: string,
  changes: QuestionChanges,
): Promise<void> {
  return patch(
    `/admin/questions/${encodeURIComponent(questionId)}`,
    changes,
    bearer(accessToken),
  );
}

export function deleteQuestion(
  accessToken: string,
  questionId: string,
): Promise<void> {
  return apiFetch(`/admin/questions/${encodeURIComponent(questionId)}`, {
    method: "DELETE",
    headers: bearer(accessToken),
  });
}
