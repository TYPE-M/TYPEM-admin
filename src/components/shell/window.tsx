import type { ReactNode } from "react";

/** 모든 화면의 바깥 틀. 크기는 브라우저 창에 맞추고, 넘치는 내용은 안에서 스크롤한다. */
export function Window({ children }: { children: ReactNode }) {
  return (
    <div className="h-dvh p-3 lg:p-7">
      <div className="relative flex h-full flex-col rounded-xl border border-default bg-surface p-3 shadow-window lg:flex-row">
        {children}
      </div>
    </div>
  );
}
