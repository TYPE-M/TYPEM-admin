import { useEffect, useEffectEvent } from "react";

/** 브라우저의 뒤로 가기나 앞으로 가기를 누르면 알려준다. */
export function useHistoryMove(onMove: () => void) {
  const handleMove = useEffectEvent(onMove);

  useEffect(() => {
    const listener = () => handleMove();
    window.addEventListener("popstate", listener);
    return () => window.removeEventListener("popstate", listener);
  }, []);
}
