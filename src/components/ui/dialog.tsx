"use client";

import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { useScreenLeave } from "@/lib/use-screen-leave";

/** 화면에 나타나면 바로 열리고, 사라지면 닫힌다. */
export function Dialog({
  title,
  locked = false,
  onClose,
  children,
}: {
  title: string;
  /** Esc를 누르거나 화면을 옮겨도 닫히지 않게 한다. */
  locked?: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    // 사라지기 전에 닫아야 창을 연 버튼으로 초점이 돌아간다.
    return () => dialog?.close();
  }, []);

  // 돌아왔을 때 창이 다시 열려 있지 않게 한다.
  useScreenLeave(() => {
    if (!locked) onClose();
  });

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // 여닫는 것은 이 컴포넌트를 쓰는 쪽이 정한다.
        event.preventDefault();
        if (!locked) onClose();
      }}
      className="m-auto w-140 max-w-[calc(100vw-32px)] rounded-lg border border-white/95 bg-modal text-title shadow-modal backdrop:bg-white/45 backdrop:backdrop-blur-[8px]"
    >
      <div className="flex flex-col gap-8 p-6 sm:p-10">
        <h2
          id={titleId}
          className="text-heading-3 text-brand sm:text-heading-2"
        >
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
