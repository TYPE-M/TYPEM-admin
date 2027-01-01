import type { ReactNode } from "react";

/** 내용을 불러오는 동안 대신 보여주는 자리. SkeletonBox를 내용과 같은 모양으로 놓는다. */
export function Skeleton({
  label,
  className,
  children,
}: {
  /** 화면 읽기 프로그램에 알려주는 말 */
  label: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div
      role="status"
      aria-label={label}
      className={`animate-pulse motion-reduce:animate-none ${className}`}
    >
      {children}
    </div>
  );
}

export function SkeletonBox({ className }: { className: string }) {
  return <div className={`rounded-lg bg-disabled ${className}`} />;
}
