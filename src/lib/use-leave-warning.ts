import { useEffect, useEffectEvent } from "react";

export function confirmLeave(): boolean {
  return window.confirm("저장하지 않은 내용이 있어요. 저장하지 않고 나갈까요?");
}

/** 물어봐야 하는 곳들. 화면 위에 창이 열려 있으면 나중에 들어온 창만 묻는다. */
let popStateGuards: ((event: PopStateEvent) => void)[] = [];

/** src/instrumentation-client.ts가 뒤로 가기와 앞으로 가기를 Next.js보다 먼저 알려준다. */
export function guardPopState(event: PopStateEvent) {
  popStateGuards.at(-1)?.(event);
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
      // 새 탭에서 열리는 링크는 이 화면을 떠나지 않는다.
      if (leaving.matches("a[target=_blank]")) return;
      if (confirmLeave()) {
        discard();
      } else {
        event.preventDefault();
        event.stopPropagation();
      }
    }

    // 방문 기록의 순서를 모르는 오래된 브라우저에서는 뒤로 갈 때 묻지 않는다.
    const here = window.navigation?.currentEntry?.index;
    function handlePopState(event: PopStateEvent) {
      const current = window.navigation?.currentEntry?.index;
      if (here === undefined || current === undefined) return;
      if (current !== here && confirmLeave()) {
        discard();
        return;
      }
      // 주소는 이미 바뀌어 있다. Next.js가 화면을 옮기지 않게 하고 주소만 되돌린다.
      event.stopImmediatePropagation();
      if (current !== here) window.history.go(here - current);
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    popStateGuards = [...popStateGuards, handlePopState];
    // 링크가 화면을 옮기기 전에 먼저 받는다.
    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      popStateGuards = popStateGuards.filter(
        (guard) => guard !== handlePopState,
      );
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, [dirty]);
}
