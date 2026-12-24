import { useEffect, useEffectEvent } from "react";

export function confirmLeave(): boolean {
  return window.confirm("저장하지 않은 내용이 있어요. 저장하지 않고 나갈까요?");
}

/**
 * 저장하지 않은 내용이 있을 때 다른 화면으로 가려고 하면 먼저 물어본다.
 * 링크가 아닌데 화면을 옮기는 버튼에는 data-leaves를 붙인다.
 */
export function useLeaveWarning(dirty: boolean, onDiscard: () => void) {
  const discard = useEffectEvent(onDiscard);

  useEffect(() => {
    if (!dirty) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
    }

    function handleClick(event: MouseEvent) {
      const opensNewTab = event.ctrlKey || event.metaKey || event.shiftKey;
      const leaving =
        event.target instanceof Element &&
        event.target.closest("a, [data-leaves]");
      if (!leaving) return;
      if (leaving.matches("a") && opensNewTab) return;
      if (confirmLeave()) {
        discard();
      } else {
        event.preventDefault();
        event.stopPropagation();
      }
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    // 링크가 화면을 옮기기 전에 먼저 받는다.
    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, [dirty]);
}
