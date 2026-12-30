import type { AdminQuestion } from "@/lib/api/types";

/** 지금 보고 있는 문항이 몇 개고, 그중 몇 개가 검사에 나오는지 알려준다. */
export function QuestionCount({ questions }: { questions: AdminQuestion[] }) {
  const activeCount = questions.filter(({ active }) => active).length;
  return (
    <p role="status" className="text-body-s text-body">
      문항 {questions.length}개 · 사용 중 {activeCount}개
    </p>
  );
}
