import { useEffect, useEffectEvent, useRef } from "react";

/** 다른 화면으로 옮기면 알려준다. 떠난 화면은 상태를 지닌 채 숨겨져 있다가 돌아오면 그대로 다시 보인다. */
export function useScreenLeave(onLeave: () => void) {
  const handleLeave = useEffectEvent(onLeave);
  const leaving = useRef<number>(undefined);

  useEffect(() => {
    // 개발 모드에서는 effect가 두 번 실행된다. 바로 다시 실행되면 떠난 것이 아니다.
    window.clearTimeout(leaving.current);
    return () => {
      leaving.current = window.setTimeout(() => handleLeave());
    };
  }, []);
}
