import type { ToastMessage } from "@/components/ui/toast";

/** 문항 관리 화면에서 띄우는 알림 */
export const QUESTION_TOASTS = {
  added: { tone: "success", title: "문항을 추가했어요" },
  saved: { tone: "success", title: "문항을 저장했어요" },
  deleted: { tone: "success", title: "문항을 삭제했어요" },
  gone: {
    tone: "danger",
    title: "이미 삭제된 문항이에요",
    description: "목록을 새로 불러왔어요.",
  },
  failed: (reason: string): ToastMessage => ({
    tone: "danger",
    title: "바꾸지 못했어요",
    description: reason,
  }),
} satisfies Record<string, ToastMessage | ((reason: string) => ToastMessage)>;
