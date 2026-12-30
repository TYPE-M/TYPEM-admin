"use client";

import { buttonStyles } from "@/components/ui/button";
import { ConflictDialog } from "@/components/ui/conflict-dialog";
import { TextArea } from "@/components/ui/text-area";
import { Toast, useToast } from "@/components/ui/toast";
import type { MajorTexts } from "@/lib/api/types";
import { useDraft } from "@/lib/use-draft";
import { useLeaveWarning } from "@/lib/use-leave-warning";
import { useSave } from "@/lib/use-save";
import { saveMajorAction } from "./actions";
import { isSameTexts } from "./major-texts";

export function MajorForm({
  majorId,
  name,
  saved,
}: {
  majorId: string;
  name: string;
  saved: MajorTexts;
}) {
  const {
    base,
    value: texts,
    dirty,
    change,
    discard,
  } = useDraft(saved, isSameTexts);
  const { toast, showToast, hideToast } = useToast();
  const { save, saving, conflicted, closeConflict } = useSave({
    savedTitle: `${name} 정보를 저장했어요`,
    discard,
    showToast,
  });

  useLeaveWarning(dirty, discard);

  function submit() {
    const next = {
      detail: texts.detail.trim(),
      seniorAdvice: texts.seniorAdvice.trim(),
    };
    save(() => saveMajorAction(majorId, base, next));
  }

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className="flex flex-col gap-8 rounded-lg border border-default bg-surface p-5 shadow-card sm:p-10"
      >
        <div>
          <h2 className="text-heading-3 sm:text-heading-2">전공 정보 수정</h2>
          <p className="text-body-m text-body lg:hidden">{name}</p>
        </div>
        <TextArea
          label="전공 설명"
          value={texts.detail}
          onChange={(detail) => change({ ...texts, detail })}
          disabled={saving}
          className="min-h-35"
          required
          maxLength={1000}
        />
        <TextArea
          label="선배 조언"
          value={texts.seniorAdvice}
          onChange={(seniorAdvice) => change({ ...texts, seniorAdvice })}
          disabled={saving}
          maxLength={21845}
          className="min-h-35"
        />
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={discard}
            disabled={!dirty || saving}
            className={buttonStyles("secondary", "m")}
          >
            취소
          </button>
          <button
            type="submit"
            disabled={!dirty || !texts.detail.trim() || saving}
            className={buttonStyles("primary", "m")}
          >
            {saving ? "저장 중" : "저장"}
          </button>
        </div>
      </form>
      {conflicted && (
        <ConflictDialog
          onReload={() => {
            discard();
            closeConflict();
          }}
          onClose={closeConflict}
        />
      )}
      <Toast toast={toast} onClose={hideToast} />
    </>
  );
}
