import type { ReactNode } from "react";

/** 창 안쪽의 내용 면. 사이드바는 그대로 있고 여기만 스크롤된다. */
export function WindowContent({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-0 min-w-0 flex-1 scroll-area rounded-lg border border-default bg-well p-5 shadow-well sm:p-8 xl:p-14">
      {children}
    </main>
  );
}
