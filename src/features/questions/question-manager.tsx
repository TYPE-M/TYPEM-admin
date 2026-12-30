"use client";

import { useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { TAB_LIST, tabStyles } from "@/components/ui/tab-styles";
import { Toast, useToast } from "@/components/ui/toast";
import type { MajorOption } from "@/features/majors/major-select";
import type { AdminQuestion } from "@/lib/api/types";
import { DeleteQuestionDialog } from "./delete-question-dialog";
import { QuestionDialog } from "./question-dialog";
import { QUESTION_KINDS } from "./question-kinds";
import { QuestionRow } from "./question-row";
import { getTargetName } from "./question-target";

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
  const [kind, setKind] = useState(QUESTION_KINDS[0]);
  const [editing, setEditing] = useState<AdminQuestion | "new" | null>(null);
  const [deleting, setDeleting] = useState<AdminQuestion | null>(null);
  const { toast, showToast, hideToast } = useToast();
  const shown = questions.filter(kind.matches);
  const showGone = () =>
    showToast({
      tone: "danger",
      title: "이미 삭제된 문항이에요",
      description: "목록을 새로 불러왔어요.",
    });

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
        {QUESTION_KINDS.map((item) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={item === kind}
            onClick={() => setKind(item)}
            className={tabStyles(item === kind)}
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
                  target={getTargetName(question, majors)}
                  onEdit={() => setEditing(question)}
                  onDelete={() => setDeleting(question)}
                  onGone={showGone}
                  onFail={(description) =>
                    showToast({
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
            showToast({
              tone: "success",
              title:
                editing === "new" ? "문항을 추가했어요" : "문항을 저장했어요",
            })
          }
          onGone={showGone}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <DeleteQuestionDialog
          question={deleting}
          onDeleted={() =>
            showToast({ tone: "success", title: "문항을 삭제했어요" })
          }
          onGone={showGone}
          onClose={() => setDeleting(null)}
        />
      )}
      <Toast toast={toast} onClose={hideToast} />
    </div>
  );
}
