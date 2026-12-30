import { startTransition, useOptimistic } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { Toggle } from "@/components/ui/toggle";
import type { AdminQuestion } from "@/lib/api/types";
import { catchOffline } from "@/lib/request-failure";
import { updateQuestionAction } from "./actions";

export function QuestionRow({
  question,
  target,
  onEdit,
  onDelete,
  onGone,
  onFail,
}: {
  question: AdminQuestion;
  /** 대상 전공의 이름 */
  target: string;
  onEdit: () => void;
  onDelete: () => void;
  /** 다른 곳에서 이미 삭제된 문항일 때 */
  onGone: () => void;
  onFail: (reason: string) => void;
}) {
  const [active, setActive] = useOptimistic(question.active);

  function changeActive(next: boolean) {
    startTransition(async () => {
      setActive(next);
      const result = await catchOffline(
        updateQuestionAction(question.questionId, { active: next }),
      );
      if (result === "gone") onGone();
      else if (typeof result === "object") onFail(result.failure);
    });
  }

  return (
    <tr className="flex flex-wrap items-center gap-x-2 gap-y-4 border-b border-default py-4 last:border-b-0 lg:table-row">
      <td className="w-full text-body-s lg:w-auto lg:py-2">{question.text}</td>
      <td className="mr-auto lg:pl-6">
        <Tag>{target}</Tag>
      </td>
      <td className="lg:pl-6">
        {question.majorId === null ? (
          <span className="text-caption-m whitespace-nowrap text-body">
            항상 사용
          </span>
        ) : (
          <Toggle
            label={`검사에 사용: ${question.text}`}
            checked={active}
            onChange={changeActive}
          />
        )}
      </td>
      <td className="lg:py-4 lg:pl-6">
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={`수정: ${question.text}`}
            onClick={onEdit}
            className={buttonStyles("secondary", "s")}
          >
            수정
          </button>
          {/* 성향 문항은 개수가 정해져 있어 지울 수 없다. */}
          {question.majorId !== null && (
            <button
              type="button"
              aria-label={`삭제: ${question.text}`}
              onClick={onDelete}
              className={buttonStyles("secondary", "s")}
            >
              삭제
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
