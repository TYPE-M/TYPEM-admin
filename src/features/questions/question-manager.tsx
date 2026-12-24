"use client";

import { startTransition, useCallback, useOptimistic, useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { TAB_LIST, tabStyles } from "@/components/ui/tab-styles";
import { Tag } from "@/components/ui/tag";
import { Toast, type ToastMessage } from "@/components/ui/toast";
import { Toggle } from "@/components/ui/toggle";
import type { MajorOption } from "@/features/majors/major-select";
import type { AdminQuestion } from "@/lib/api/types";
import { updateQuestionAction } from "./actions";
import { commonLabel } from "./common-label";
import { DeleteQuestionDialog } from "./delete-question-dialog";
import { MAJOR_TAG_NAMES } from "./major-tag-names";
import { QuestionDialog } from "./question-dialog";

const FILTERS: {
  title: string;
  matches: (question: AdminQuestion) => boolean;
}[] = [
  { title: "전체", matches: () => true },
  { title: "공통", matches: ({ majorId }) => majorId === null },
  {
    title: "일반 전공",
    matches: ({ majorId, track }) => majorId !== null && track === "GENERAL",
  },
  {
    title: "기능반",
    matches: ({ majorId, track }) => majorId !== null && track === "SKILL",
  },
];

export function QuestionManager({
  title,
  description,
  questions,
  majors,
}: {
  title: string;
  description: string;
  questions: AdminQuestion[];
  majors: MajorOption[];
}) {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [editing, setEditing] = useState<AdminQuestion | "new" | null>(null);
  const [deleting, setDeleting] = useState<AdminQuestion | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const closeToast = useCallback(() => setToast(null), []);
  const shown = questions.filter(filter.matches);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={title}
        description={description}
        action={
          <button
            type="button"
            onClick={() => setEditing("new")}
            className={buttonStyles("primary", "m")}
          >
            문항 추가
            <Icon name="plus" />
          </button>
        }
      />
      <div role="group" aria-label="문항 종류" className={TAB_LIST}>
        {FILTERS.map((item) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={item === filter}
            onClick={() => setFilter(item)}
            className={tabStyles(item === filter)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-default bg-surface p-5 shadow-card sm:p-8">
        {shown.length === 0 ? (
          <p className="text-body-m text-body">문항이 없어요.</p>
        ) : (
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
              {shown.map((question) => (
                <QuestionRow
                  key={question.questionId}
                  question={question}
                  target={
                    question.majorId === null
                      ? commonLabel(question.track)
                      : (MAJOR_TAG_NAMES[question.majorId] ??
                        majors.find(
                          (major) => major.majorId === question.majorId,
                        )?.name ??
                        question.majorId)
                  }
                  onEdit={() => setEditing(question)}
                  onDelete={() => setDeleting(question)}
                  onFail={(description) =>
                    setToast({
                      tone: "danger",
                      title: "바꾸지 못했어요",
                      description,
                    })
                  }
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
      {editing && (
        <QuestionDialog
          question={editing === "new" ? undefined : editing}
          majors={majors}
          onSaved={() =>
            setToast({
              tone: "success",
              title:
                editing === "new" ? "문항을 추가했어요" : "문항을 저장했어요",
            })
          }
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <DeleteQuestionDialog
          question={deleting}
          onDeleted={() =>
            setToast({ tone: "success", title: "문항을 삭제했어요" })
          }
          onClose={() => setDeleting(null)}
        />
      )}
      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}

function QuestionRow({
  question,
  target,
  onEdit,
  onDelete,
  onFail,
}: {
  question: AdminQuestion;
  target: string;
  onEdit: () => void;
  onDelete: () => void;
  onFail: (reason: string) => void;
}) {
  const [active, setActive] = useOptimistic(question.active);

  function changeActive(next: boolean) {
    startTransition(async () => {
      setActive(next);
      const reason = await updateQuestionAction(question.questionId, {
        active: next,
      }).catch(() => "인터넷 연결을 확인해 주세요.");
      if (reason) onFail(reason);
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
