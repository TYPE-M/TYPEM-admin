"use client";

import { useCallback, useEffect, useId, useState, useTransition } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Toast, type ToastMessage } from "@/components/ui/toast";
import type { MajorTexts } from "@/lib/api/types";
import { saveMajorAction } from "./actions";
import { useLeaveWarning } from "./use-leave-warning";

export function MajorForm({
  majorId,
  name,
  saved,
}: {
  majorId: string;
  name: string;
  saved: MajorTexts;
}) {
  const [texts, setTexts] = useState(saved);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [saving, startSaving] = useTransition();
  const closeToast = useCallback(() => setToast(null), []);
  // 화면을 옮겨도 상태가 남아서, 돌아왔을 때 지난 알림이 다시 보이지 않게 한다.
  useEffect(() => closeToast, [closeToast]);

  const dirty =
    texts.detail !== saved.detail || texts.seniorAdvice !== saved.seniorAdvice;
  const reset = () => setTexts(saved);
  useLeaveWarning(dirty, reset);

  function save() {
    const next = {
      detail: texts.detail.trim(),
      seniorAdvice: texts.seniorAdvice.trim(),
    };
    startSaving(async () => {
      // 네트워크가 끊기면 액션이 값을 주지 못하고 던진다.
      const failure = await saveMajorAction(majorId, next).catch(
        () => "인터넷 연결을 확인해 주세요.",
      );
      if (failure) {
        setToast({
          tone: "danger",
          title: "저장하지 못했어요",
          description: failure,
        });
        return;
      }
      setTexts(next);
      setToast({ tone: "success", title: `${name} 정보를 저장했어요` });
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
          onChange={(detail) => setTexts({ ...texts, detail })}
          disabled={saving}
          required
        />
        <TextArea
          label="선배 조언"
          value={texts.seniorAdvice}
          onChange={(seniorAdvice) => setTexts({ ...texts, seniorAdvice })}
          disabled={saving}
        />
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={reset}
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
      <Toast message={toast} onClose={closeToast} />
    </>
  );
}

function TextArea({
  label,
  value,
  onChange,
  disabled,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  required?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label-s">
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        required={required}
        className="field-sizing-content min-h-35 w-full resize-none rounded-md border border-default bg-subtle p-4 text-body-s shadow-inset"
      />
    </div>
  );
}
