import type { AdminQuestion } from "@/lib/api/types";
import type { QuestionKind } from "./question-kinds";

type FilteredQuestion = Pick<AdminQuestion, "majorId" | "track">;

/** 고른 종류와 전공에 맞는 문항만 원래 순서대로 준다. majorId가 비어 있으면 전공을 가리지 않는다. */
export function filterQuestions<T extends FilteredQuestion>(
  questions: T[],
  kind: QuestionKind,
  majorId: string,
): T[] {
  return questions.filter(
    (question) =>
      kind.matches(question) && (!majorId || question.majorId === majorId),
  );
}
