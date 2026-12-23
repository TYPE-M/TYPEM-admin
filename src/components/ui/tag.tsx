import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-tag px-3 py-1 text-caption-s text-body shadow-inset">
      {children}
    </span>
  );
}
