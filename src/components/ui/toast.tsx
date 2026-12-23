"use client";

import { useEffect } from "react";

const TONES = {
  success: "border-success bg-success text-success",
  danger: "border-danger bg-danger text-danger",
};

const VISIBLE_MS = 6000;

export type ToastMessage = {
  tone: keyof typeof TONES;
  title: string;
  description?: string;
};

/** 잠시 보였다가 사라지는 알림. 아래에 있는 버튼을 가리지 않도록 클릭을 받지 않는다. */
export function Toast({
  message,
  onClose,
}: {
  message: ToastMessage | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-20 sm:left-auto sm:w-[560px] lg:right-18 lg:bottom-18"
    >
      {message && (
        <div
          className={`flex flex-col gap-1 rounded-md border px-6 py-5 shadow-raised ${TONES[message.tone]}`}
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
