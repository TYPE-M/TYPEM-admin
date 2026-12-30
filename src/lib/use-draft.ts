import { useState } from "react";

/**
 * 저장하기 전까지 고친 내용을 들고 있는다. 고친 것이 없으면 서버에 있는 내용(saved)을 그대로 보여준다.
 * base는 고치기 시작할 때 서버에 있던 내용이다. 그 사이 다른 곳에서 바뀌었는지 확인할 때 쓴다.
 */
export function useDraft<T>(saved: T, isSame: (a: T, b: T) => boolean) {
  const [draft, setDraft] = useState<{ base: T; value: T } | null>(null);
  const dirty = draft !== null && !isSame(draft.value, draft.base);
  const { base, value } = dirty ? draft : { base: saved, value: saved };
  return {
    base,
    value,
    /** 저장하지 않은 내용이 있는지 */
    dirty,
    change: (next: T) => setDraft({ base, value: next }),
    discard: () => setDraft(null),
  };
}
