"use client";

import { useCallback, useState } from "react";
import { useScreenLeave } from "@/lib/use-screen-leave";

const TONES = {
  success: "border-success bg-success text-success",
  danger: "border-danger bg-danger text-danger",
};

export type ToastMessage = {
  tone: keyof typeof TONES;
  title: string;
  description?: string;
};

type ToastState = {
  /** 띄울 때마다 1씩 늘어난다. */
  id: number;
  message: ToastMessage | null;
};

/** 같은 알림을 다시 띄워도 처음부터 움직이도록 띄울 때마다 새 id를 준다. */
export function useToast() {
  const [toast, setToast] = useState<ToastState>({ id: 0, message: null });
  const showToast = useCallback(
    (message: ToastMessage) => setToast(({ id }) => ({ id: id + 1, message })),
    [],
  );
  const hideToast = useCallback(
    () => setToast(({ id }) => ({ id, message: null })),
    [],
  );
  return { toast, showToast, hideToast };
}

/** 오른쪽에서 나와 3초 동안 보였다가 다시 오른쪽으로 들어가는 알림. 아래에 있는 버튼을 가리지 않도록 클릭을 받지 않는다. */
export function Toast({
  toast: { id, message },
  onClose,
}: {
  /** useToast가 준 값 */
  toast: ToastState;
  onClose: () => void;
}) {
  // 돌아왔을 때 지난 알림이 다시 보이지 않게 한다.
  useScreenLeave(onClose);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-20 sm:left-auto sm:w-140 lg:right-18 lg:bottom-18"
    >
      {message && (
        <div
          key={id}
          onAnimationEnd={onClose}
          className={`flex animate-toast flex-col gap-1 rounded-md border px-6 py-5 shadow-raised motion-reduce:animate-toast-fade ${TONES[message.tone]}`}
        >
          <p className="text-title-m">{message.title}</p>
          {message.description && (
            <p className="text-caption-m text-body">{message.description}</p>
          )}
        </div>
      )}
    </div>
  );
}
