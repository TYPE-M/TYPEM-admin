import type { ReactNode } from "react";

/** 모든 화면의 바깥 틀 */
export function Window({ children }: { children: ReactNode }) {
  return (
    <div className="p-3 lg:p-7">
      <div className="flex min-h-[calc(100dvh-24px)] flex-col rounded-xl border border-default bg-surface p-3 shadow-window lg:min-h-[calc(100dvh-56px)] lg:flex-row">
        {children}
      </div>
    </div>
  );
}

/** 창 안쪽의 내용 면 */
export function WindowContent({ children }: { children: ReactNode }) {
  return (
    <main className="min-w-0 flex-1 rounded-lg border border-default bg-well p-5 shadow-well sm:p-8 xl:p-14">
      {children}
    </main>
  );
}
