import type { ReactNode } from "react";
import { buttonStyles } from "./button";

/** 창 아래에 놓는 버튼. 왼쪽의 닫는 버튼은 여기에 있고, 할 일을 하는 버튼만 children으로 받는다. */
export function DialogButtons({
  cancelLabel = "취소",
  disabled = false,
  onCancel,
  children,
}: {
  cancelLabel?: string;
  /** 저장하는 동안 닫지 못하게 한다. */
  disabled?: boolean;
  onCancel: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex justify-end gap-3">
      <button
        type="button"
        onClick={onCancel}
        disabled={disabled}
        className={buttonStyles("secondary", "m")}
      >
        {cancelLabel}
      </button>
      {children}
    </div>
  );
}
