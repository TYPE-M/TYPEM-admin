"use client";

import { useState, useTransition } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import type { AdminQuestion } from "@/lib/api/types";
import { deleteQuestionAction } from "./actions";

export function DeleteQuestionDialog({
  question,
  onDeleted,
  onGone,
  onClose,
}: {
  question: AdminQuestion;
  onDeleted: () => void;
  /** 다른 곳에서 이미 삭제된 문항일 때 */
  onGone: () => void;
  onClose: () => void;
}) {
  const [failure, setFailure] = useState<string | null>(null);
  const [deleting, startDeleting] = useTransition();

  function remove() {
    startDeleting(async () => {
      // 네트워크가 끊기면 액션이 값을 주지 못하고 던진다.
      const result = await deleteQuestionAction(question.questionId).catch(
        () => ({ failure: "인터넷 연결을 확인해 주세요." }),
      );
      if (typeof result === "object") {
        setFailure(result.failure);
        return;
      }
      if (result === "gone") onGone();
      else onDeleted();
      onClose();
    });
  }

  return (
    <Dialog title="문항을 삭제할까요?" locked={deleting} onClose={onClose}>
      <p className="rounded-md bg-subtle px-4 py-3 text-body-s wrap-anywhere shadow-inset">
        {question.text}
      </p>
      <p className="text-body-s text-body">
        삭제한 문항은 되돌릴 수 없어요. 잠시 빼 두려면 사용을 꺼 주세요.
      </p>
      {failure && (
        <p role="alert" className="text-body-s text-danger">
          {failure}
        </p>
      )}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          disabled={deleting}
          className={buttonStyles("secondary", "m")}
        >
          취소
        </button>
        <button
          type="button"
          onClick={remove}
          disabled={deleting}
          className={buttonStyles("danger", "m")}
        >
          {deleting ? "삭제 중" : "삭제"}
        </button>
      </div>
    </Dialog>
  );
}
