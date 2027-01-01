import type { MajorOption } from "@/features/majors/major-select";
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

/** 전공 이름 옆에 그 전공의 문항 수를 붙인다. */
export function withQuestionCount(
  majors: MajorOption[],
  questions: FilteredQuestion[],
): MajorOption[] {
  return majors.map((major) => {
    const count = questions.filter(
      ({ majorId }) => majorId === major.majorId,
    ).length;
    return { ...major, name: `${major.name} (${count})` };
  });
}

/** 문장에 찾는 말이 들어 있는 문항만 준다. 띄어쓰기와 영어 대소문자는 가리지 않는다. */
export function searchQuestions<T extends Pick<AdminQuestion, "text">>(
  questions: T[],
  query: string,
): T[] {
  const wanted = simplify(query);
  return questions.filter(({ text }) => simplify(text).includes(wanted));
}

function simplify(text: string): string {
  return text.replace(/\s+/g, "").toLowerCase();
}
