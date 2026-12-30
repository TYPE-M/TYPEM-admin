import type { MajorOption } from "@/features/majors/major-select";
import type { AdminQuestion } from "@/lib/api/types";
import { QuestionRow } from "./question-row";
import { getTargetName } from "./question-target";

/** 좁은 화면에서는 표 대신 문항마다 여러 줄로 쌓아서 보여준다. */
export function QuestionTable({
  questions,
  majors,
  onEdit,
  onDelete,
  onGone,
  onFail,
}: {
  questions: AdminQuestion[];
  majors: MajorOption[];
  onEdit: (question: AdminQuestion) => void;
  onDelete: (question: AdminQuestion) => void;
  /** 다른 곳에서 이미 삭제된 문항일 때 */
  onGone: () => void;
  onFail: (reason: string) => void;
}) {
  return (
    <table className="block w-full lg:table">
      <thead className="hidden border-b-2 border-default text-left text-label-s lg:table-header-group">
        <tr>
          <th className="py-4 font-medium">문항 내용</th>
          <th className="w-46 py-4 pl-6 font-medium">대상 전공</th>
          <th className="w-26 py-4 pl-6 font-medium">사용</th>
          <th className="w-37 py-4 pl-6 font-medium">관리</th>
        </tr>
      </thead>
      <tbody className="block lg:table-row-group">
        {questions.map((question) => (
          <QuestionRow
            key={question.questionId}
            question={question}
            target={getTargetName(question, majors)}
            onEdit={() => onEdit(question)}
            onDelete={() => onDelete(question)}
            onGone={onGone}
            onFail={onFail}
          />
        ))}
      </tbody>
    </table>
  );
}
