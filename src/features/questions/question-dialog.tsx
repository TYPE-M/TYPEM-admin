"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TextArea } from "@/components/ui/text-area";
import { Toggle } from "@/components/ui/toggle";
import type { AdminQuestion, QuestionChanges } from "@/lib/api/types";
import { TRACKS } from "@/lib/tracks";
import { createQuestionAction, updateQuestionAction } from "./actions";
import { commonLabel, type MajorOption } from "./majors";

const MAX_LENGTH = 255;

/** 화면에 나타나면 바로 열린다. question이 없으면 새 문항을 추가한다. */
export function QuestionDialog({
  question,
  majors,
  onSaved,
  onClose,
}: {
  question?: AdminQuestion;
  majors: MajorOption[];
  onSaved: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [text, setText] = useState(question?.text ?? "");
  const [majorId, setMajorId] = useState(question?.majorId ?? "");
  const [active, setActive] = useState(question?.active ?? true);
  const [failure, setFailure] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  // 성향 문항은 서버가 문장만 고칠 수 있게 한다.
  const isCommon = question?.majorId === null;

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  // 한 문장이므로 줄바꿈은 띄어쓰기로 바꾼다.
  const sentence = text.replace(/\s+/g, " ").trim();
  const changes: QuestionChanges = {};
  if (sentence !== question?.text) changes.text = sentence;
  if (question && active !== question.active) changes.active = active;
  const complete = sentence && (isCommon || majorId);
  const changed = Object.keys(changes).length > 0;

  function close() {
    ref.current?.close();
    // close 이벤트는 화면이 그려질 때 오므로 기다리지 않고 바로 알린다.
    onClose();
  }

  function save() {
    startSaving(async () => {
      const request = question
        ? updateQuestionAction(question.questionId, changes)
        : createQuestionAction({ majorId, text: sentence });
      // 네트워크가 끊기면 액션이 값을 주지 못하고 던진다.
      const reason = await request.catch(() => "인터넷 연결을 확인해 주세요.");
      setFailure(reason);
      if (reason) return;
      onSaved();
      close();
    });
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => {
        if (saving) event.preventDefault();
      }}
      className="m-auto w-[560px] max-w-[calc(100vw-32px)] rounded-lg border border-white/95 bg-modal text-title shadow-modal backdrop:bg-white/45 backdrop:backdrop-blur-[8px]"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
        className="flex flex-col gap-8 p-6 sm:p-10"
      >
        <h2
          id={titleId}
          className="text-heading-3 text-brand sm:text-heading-2"
        >
          {question ? "문항 수정" : "문항 추가"}
        </h2>
        <TextArea
          label="문항 내용"
          hint="한 문장으로 적어 주세요."
          value={text}
          onChange={setText}
          disabled={saving}
          required
          maxLength={MAX_LENGTH}
          className="min-h-19.5"
        />
        {isCommon ? (
          <p className="text-body-s text-body">
            {commonLabel(question.track)} 문항이에요. 모든 검사에 나와서 문장만
            고칠 수 있어요.
          </p>
        ) : (
          <MajorSelect
            majors={majors}
            value={majorId}
            onChange={setMajorId}
            disabled={saving || question !== undefined}
            hint={question && "이미 만든 문항의 전공은 바꿀 수 없어요."}
          />
        )}
        {question && !isCommon && (
          <div className="flex items-center justify-between gap-4 text-label-l">
            <span aria-hidden>검사에 사용</span>
            <Toggle
              label="검사에 사용"
              checked={active}
              onChange={setActive}
              disabled={saving}
            />
          </div>
        )}
        {failure && (
          <p role="alert" className="text-body-s text-danger">
            {failure}
          </p>
        )}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={close}
            disabled={saving}
            className={buttonStyles("secondary", "m")}
          >
            취소
          </button>
          <button
            type="submit"
            disabled={!complete || !changed || saving}
            className={buttonStyles("primary", "m")}
          >
            {saving ? "저장 중" : "저장"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

function MajorSelect({
  majors,
  value,
  onChange,
  disabled,
  hint,
}: {
  majors: MajorOption[];
  value: string;
  onChange: (majorId: string) => void;
  disabled: boolean;
  hint?: string;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label-s">
        대상 전공
      </label>
      <div className="relative">
        <select
          id={id}
          aria-describedby={hint && `${id}-hint`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          required
          className="h-14 w-full appearance-none rounded-md border border-default bg-subtle pr-14 pl-4 text-body-s shadow-inset disabled:text-caption"
        >
          <option value="" disabled>
            전공을 골라 주세요
          </option>
          {TRACKS.map(({ track, label }) => (
            <optgroup key={track} label={label}>
              {majors
                .filter((major) => major.track === track)
                .map((major) => (
                  <option key={major.majorId} value={major.majorId}>
                    {major.name}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <Icon
          name="chevron-down"
          className="pointer-events-none absolute top-4 right-4"
        />
      </div>
      {hint && (
        <p id={`${id}-hint`} className="text-caption-m text-caption">
          {hint}
        </p>
      )}
    </div>
  );
}
