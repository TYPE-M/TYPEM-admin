"use client";

import { useState, useTransition } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { TextArea } from "@/components/ui/text-area";
import { Toggle } from "@/components/ui/toggle";
import { MajorSelect, type MajorOption } from "@/features/majors/major-select";
import type { AdminQuestion, QuestionChanges } from "@/lib/api/types";
import { useLeaveWarning } from "@/lib/use-leave-warning";
import { createQuestionAction, updateQuestionAction } from "./actions";
import { commonLabel } from "./common-label";

const MAX_LENGTH = 255;

/** question이 없으면 새 문항을 추가한다. */
export function QuestionDialog({
  question,
  majors,
  defaultMajorId = "",
  onSaved,
  onGone,
  onClose,
}: {
  question?: AdminQuestion;
  majors: MajorOption[];
  /** 새 문항을 추가할 때 미리 골라 둘 전공 */
  defaultMajorId?: string;
  onSaved: () => void;
  /** 다른 곳에서 이미 삭제된 문항일 때 */
  onGone: () => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(question?.text ?? "");
  const [majorId, setMajorId] = useState(question?.majorId ?? defaultMajorId);
  const [active, setActive] = useState(question?.active ?? true);
  const [failure, setFailure] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  // 성향 문항은 서버가 문장만 고칠 수 있게 한다.
  const isCommon = question?.majorId === null;

  // 한 문장이므로 줄바꿈은 띄어쓰기로 바꾼다.
  const sentence = text.replace(/\s+/g, " ").trim();
  const changes: QuestionChanges = {};
  if (sentence !== question?.text) changes.text = sentence;
  if (question && active !== question.active) changes.active = active;
  const complete = sentence && (isCommon || majorId);
  const changed = Object.keys(changes).length > 0;
  const dirty = question
    ? changed
    : sentence !== "" || majorId !== defaultMajorId;
  useLeaveWarning(dirty && !saving, onClose);

  function save() {
    startSaving(async () => {
      const request = question
        ? updateQuestionAction(question.questionId, changes)
        : createQuestionAction({ majorId, text: sentence });
      // 네트워크가 끊기면 액션이 값을 주지 못하고 던진다.
      const result = await request.catch(() => ({
        failure: "인터넷 연결을 확인해 주세요.",
      }));
      if (typeof result === "object") {
        setFailure(result.failure);
        return;
      }
      if (result === "gone") onGone();
      else onSaved();
      onClose();
    });
  }

  return (
    <Dialog
      title={question ? "문항 수정" : "문항 추가"}
      locked={saving}
      onClose={onClose}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
        className="flex flex-col gap-8"
      >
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
            label="대상 전공"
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
            onClick={onClose}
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
    </Dialog>
  );
}
