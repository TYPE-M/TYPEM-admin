"use client";

import { useEffect, useState, useTransition } from "react";
import { buttonStyles } from "@/components/ui/button";
import { ConflictDialog } from "@/components/ui/conflict-dialog";
import { TextArea } from "@/components/ui/text-area";
import { Toast, useToast } from "@/components/ui/toast";
import type { MajorTexts } from "@/lib/api/types";
import { saveMajorAction } from "./actions";
import { isSameTexts } from "./major-texts";
import { useLeaveWarning } from "@/lib/use-leave-warning";

export function MajorForm({
  majorId,
  name,
  saved,
}: {
  majorId: string;
  name: string;
  saved: MajorTexts;
}) {
  // 고친 것이 없으면 null. base는 고치기 시작할 때 서버에 있던 글이다.
  const [draft, setDraft] = useState<{
    base: MajorTexts;
    texts: MajorTexts;
  } | null>(null);
  const [conflicted, setConflicted] = useState(false);
  const { toast, showToast, hideToast } = useToast();
  const [saving, startSaving] = useTransition();
  // 화면을 옮겨도 상태가 남아서, 돌아왔을 때 지난 알림이 다시 보이지 않게 한다.
  useEffect(() => hideToast, [hideToast]);

  const dirty = draft !== null && !isSameTexts(draft.texts, draft.base);
  const { base, texts } = dirty ? draft : { base: saved, texts: saved };
  const change = (changed: Partial<MajorTexts>) =>
    setDraft({ base, texts: { ...texts, ...changed } });
  const discard = () => setDraft(null);
  useLeaveWarning(dirty, discard);

  function save() {
    const next = {
      detail: texts.detail.trim(),
      seniorAdvice: texts.seniorAdvice.trim(),
    };
    startSaving(async () => {
      // 네트워크가 끊기면 액션이 값을 주지 못하고 던진다.
      const result = await saveMajorAction(majorId, base, next).catch(() => ({
        failure: "인터넷 연결을 확인해 주세요.",
      }));
      if (result === "conflict") {
        setConflicted(true);
        return;
      }
      if (typeof result === "object") {
        showToast({
          tone: "danger",
          title: "저장하지 못했어요",
          description: result.failure,
        });
        return;
      }
      // 새로 가져온 글과 함께 바뀌어야 고치기 전 글이 잠깐 보이지 않는다.
      startSaving(discard);
      showToast({ tone: "success", title: `${name} 정보를 저장했어요` });
    });
  }

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save();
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
          onChange={(detail) => change({ detail })}
          disabled={saving}
          className="min-h-35"
          required
          maxLength={1000}
        />
        <TextArea
          label="선배 조언"
          value={texts.seniorAdvice}
          onChange={(seniorAdvice) => change({ seniorAdvice })}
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
            setConflicted(false);
          }}
          onClose={() => setConflicted(false)}
        />
      )}
      <Toast toast={toast} onClose={hideToast} />
    </>
  );
}
