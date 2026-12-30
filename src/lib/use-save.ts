import { useState, useTransition } from "react";
import type { ToastMessage } from "@/components/ui/toast";
import type { SaveResult } from "@/lib/api/save-result";
import { catchOffline } from "@/lib/request-failure";

/** 고친 내용을 저장하고, 결과를 알림이나 충돌 안내로 알려준다. */
export function useSave({
  savedTitle,
  discard,
  showToast,
}: {
  /** 저장했을 때 띄우는 알림의 제목 */
  savedTitle: string;
  /** 고친 내용을 버리고 서버에 있는 내용을 보여준다. */
  discard: () => void;
  showToast: (message: ToastMessage) => void;
}) {
  const [saving, startSaving] = useTransition();
  const [conflicted, setConflicted] = useState(false);

  function save(request: () => Promise<SaveResult>) {
    startSaving(async () => {
      const result = await catchOffline(request());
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
      // 새로 가져온 내용과 함께 바뀌어야 고치기 전 내용이 잠깐 보이지 않는다.
      startSaving(discard);
      showToast({ tone: "success", title: savedTitle });
    });
  }

  return {
    save,
    saving,
    /** 다른 곳에서 먼저 저장해서 저장하지 않았는지 */
    conflicted,
    closeConflict: () => setConflicted(false),
  };
}
