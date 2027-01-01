"use client";

import { useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { CARD } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { SearchField } from "@/components/ui/search-field";
import { Toast, useToast } from "@/components/ui/toast";
import type { MajorOption } from "@/features/majors/major-select";
import type { AdminQuestion } from "@/lib/api/types";
import { DeleteQuestionDialog } from "./delete-question-dialog";
import { QuestionDialog } from "./question-dialog";
import { QuestionCount } from "./question-count";
import {
  filterQuestions,
  searchQuestions,
  withQuestionCount,
} from "./question-filter";
import { QuestionKindTabs } from "./question-kind-tabs";
import { QUESTION_KINDS, type QuestionKind } from "./question-kinds";
import { QuestionMajorFilter } from "./question-major-filter";
import { QuestionTable } from "./question-table";
import { QUESTION_TOASTS } from "./question-toasts";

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
  const [majorId, setMajorId] = useState("");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<AdminQuestion | "new" | null>(null);
  const [deleting, setDeleting] = useState<AdminQuestion | null>(null);
  const { toast, showToast, hideToast } = useToast();
  const shown = searchQuestions(
    filterQuestions(questions, kind, majorId),
    query,
  );

  function selectKind(next: QuestionKind) {
    setKind(next);
    // 새 탭에 없는 전공이 골라져 있으면 목록이 비어 보인다.
    setMajorId("");
  }

  const showGone = () => showToast(QUESTION_TOASTS.gone);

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
      <QuestionKindTabs selected={kind} onSelect={selectKind} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex w-full flex-wrap gap-4 sm:w-auto">
          <QuestionMajorFilter
            kind={kind}
            majors={withQuestionCount(majors, questions)}
            majorId={majorId}
            onChange={setMajorId}
          />
          <div className="w-full sm:w-70">
            <SearchField
              label="문항 내용으로 찾기"
              value={query}
              onChange={setQuery}
            />
          </div>
        </div>
        <QuestionCount questions={shown} />
      </div>
      <div className={`${CARD} p-5 sm:p-8`}>
        {shown.length === 0 ? (
          <p className="text-body-m text-body">
            {query.trim()
              ? "찾는 말이 들어 있는 문항이 없어요."
              : "문항이 없어요."}
          </p>
        ) : (
          <QuestionTable
            questions={shown}
            majors={majors}
            onEdit={setEditing}
            onDelete={setDeleting}
            onGone={showGone}
            onFail={(reason) => showToast(QUESTION_TOASTS.failed(reason))}
          />
        )}
      </div>
      {editing && (
        <QuestionDialog
          question={editing === "new" ? undefined : editing}
          majors={majors}
          defaultMajorId={majorId}
          onSaved={() => {
            if (editing !== "new") {
              showToast(QUESTION_TOASTS.saved);
              return;
            }
            showToast(QUESTION_TOASTS.added);
            // 찾던 말이 없는 새 문항도 목록에 보이게 한다.
            setQuery("");
          }}
          onGone={showGone}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <DeleteQuestionDialog
          question={deleting}
          onDeleted={() => showToast(QUESTION_TOASTS.deleted)}
          onGone={showGone}
          onClose={() => setDeleting(null)}
        />
      )}
      <Toast toast={toast} onClose={hideToast} />
    </div>
  );
}
